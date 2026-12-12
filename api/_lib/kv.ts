import { Redis } from '@upstash/redis';

export interface KeyValueStore {
  get<T = string>(key: string): Promise<T | null>;
  set(key: string, value: unknown, ttlSeconds?: number): Promise<void>;
  del(key: string): Promise<void>;
  incr(key: string, ttlSeconds?: number): Promise<number>;
  sadd(key: string, member: string): Promise<number>;
  srem(key: string, member: string): Promise<number>;
  smembers(key: string): Promise<string[]>;
  /**
   * Atomically updates `key` to `nextValue` ONLY if `nextValue` is strictly greater than
   * the currently stored integer value (or if the key does not exist).
   * Returns true if accepted and updated, false if rejected (replay or stale).
   */
  compareAndSetMax(key: string, nextValue: number): Promise<boolean>;
}

const COMPARE_AND_SET_MAX_LUA = `
local current = tonumber(redis.call('GET', KEYS[1]) or '-1')
local candidate = tonumber(ARGV[1])
if candidate <= current then
  return 0
end
redis.call('SET', KEYS[1], ARGV[1])
return 1
`;

export class UpstashKvStore implements KeyValueStore {
  private redis: Redis;

  constructor(url: string, token: string) {
    this.redis = new Redis({ url, token });
  }

  async get<T = string>(key: string): Promise<T | null> {
    const val = await this.redis.get<T>(key);
    return val ?? null;
  }

  async set(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
    if (ttlSeconds && ttlSeconds > 0) {
      await this.redis.set(key, value, { ex: Math.ceil(ttlSeconds) });
    } else {
      await this.redis.set(key, value);
    }
  }

  async del(key: string): Promise<void> {
    await this.redis.del(key);
  }

  async incr(key: string, ttlSeconds?: number): Promise<number> {
    const count = await this.redis.incr(key);
    if (count === 1 && ttlSeconds && ttlSeconds > 0) {
      await this.redis.expire(key, Math.ceil(ttlSeconds));
    }
    return count;
  }

  async sadd(key: string, member: string): Promise<number> {
    return await this.redis.sadd(key, member);
  }

  async srem(key: string, member: string): Promise<number> {
    return await this.redis.srem(key, member);
  }

  async smembers(key: string): Promise<string[]> {
    return await this.redis.smembers(key);
  }

  async compareAndSetMax(key: string, nextValue: number): Promise<boolean> {
    const res = await this.redis.eval(COMPARE_AND_SET_MAX_LUA, [key], [String(nextValue)]);
    return Number(res) === 1;
  }
}

interface MemEntry {
  value: unknown;
  expiresAt: number | null;
}

/**
 * In-memory KeyValueStore for Vitest unit tests.
 */
export class MemoryKvStore implements KeyValueStore {
  private data = new Map<string, MemEntry>();
  private sets = new Map<string, Set<string>>();
  private nowFn: () => number;

  constructor(nowFn: () => number = () => Date.now()) {
    this.nowFn = nowFn;
  }

  private isExpired(entry: MemEntry | undefined): boolean {
    if (!entry) return true;
    if (entry.expiresAt !== null && this.nowFn() >= entry.expiresAt) {
      return true;
    }
    return false;
  }

  async get<T = string>(key: string): Promise<T | null> {
    const entry = this.data.get(key);
    if (this.isExpired(entry)) {
      this.data.delete(key);
      return null;
    }
    return (entry?.value as T) ?? null;
  }

  async set(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
    const expiresAt = ttlSeconds && ttlSeconds > 0 ? this.nowFn() + ttlSeconds * 1000 : null;
    this.data.set(key, { value, expiresAt });
  }

  async del(key: string): Promise<void> {
    this.data.delete(key);
    this.sets.delete(key);
  }

  async incr(key: string, ttlSeconds?: number): Promise<number> {
    const existing = await this.get<number>(key);
    const next = (typeof existing === 'number' ? existing : Number(existing ?? 0)) + 1;
    const prevEntry = this.data.get(key);
    const expiresAt =
      prevEntry && !this.isExpired(prevEntry)
        ? prevEntry.expiresAt
        : ttlSeconds && ttlSeconds > 0
          ? this.nowFn() + ttlSeconds * 1000
          : null;
    this.data.set(key, { value: next, expiresAt });
    return next;
  }

  async sadd(key: string, member: string): Promise<number> {
    let set = this.sets.get(key);
    if (!set) {
      set = new Set();
      this.sets.set(key, set);
    }
    if (set.has(member)) return 0;
    set.add(member);
    return 1;
  }

  async srem(key: string, member: string): Promise<number> {
    const set = this.sets.get(key);
    if (!set || !set.has(member)) return 0;
    set.delete(member);
    return 1;
  }

  async smembers(key: string): Promise<string[]> {
    const set = this.sets.get(key);
    return set ? Array.from(set) : [];
  }

  async compareAndSetMax(key: string, nextValue: number): Promise<boolean> {
    const currentRaw = await this.get<number | string>(key);
    const current = currentRaw === null ? -1 : Number(currentRaw);
    if (nextValue <= current) return false;
    await this.set(key, nextValue);
    return true;
  }
}

export class KvConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'KvConfigError';
  }
}

function cleanEnv(value: string | undefined): string {
  if (!value) return '';
  return value.trim().replace(/^["']|["']$/g, '').trim();
}

function resolveKvCredentials(): { url: string; token: string } {
  const url = cleanEnv(
    process.env.KV_REST_API_URL ||
      process.env.UPSTASH_REDIS_REST_URL ||
      process.env.STORAGE_REST_API_URL
  );
  const token = cleanEnv(
    process.env.KV_REST_API_TOKEN ||
      process.env.UPSTASH_REDIS_REST_TOKEN ||
      process.env.STORAGE_REST_API_TOKEN
  );
  return { url, token };
}

export function isKvConfigured(): boolean {
  const { url, token } = resolveKvCredentials();
  return Boolean(url && token);
}

let cachedStore: KeyValueStore | null = null;

export function getKvStore(): KeyValueStore {
  if (cachedStore) return cachedStore;

  const { url, token } = resolveKvCredentials();

  if (!url || !token) {
    throw new KvConfigError(
      'Database is not connected yet. Connect Upstash Redis / Vercel KV in Vercel Storage (KV_REST_API_URL & KV_REST_API_TOKEN or UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN) and redeploy.'
    );
  }

  cachedStore = new UpstashKvStore(url, token);
  return cachedStore;
}
