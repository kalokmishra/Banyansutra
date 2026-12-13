import crypto from 'node:crypto';
import type { KeyValueStore } from './kv.js';
import {
  siteContentSchema,
  validateForPublish,
  type SiteContent,
} from '../../src/lib/contentSchema.js';
import { DEFAULT_CONTENT } from '../../src/config/siteConfig.js';

export const CONTENT_KEYS = {
  draft: 'banyansutra:draft',
  published: 'banyansutra:published',
  history: 'banyansutra:history',
};

export interface PublishedVersion {
  versionId: string;
  publishedAt: string;
  changedKeys: string[];
  content: SiteContent;
}

const SECTION_KEYS: Array<keyof SiteContent> = [
  'cost',
  'accreditation',
  'benchmarkDetails',
  'faq',
  'advisor',
  'ownerNote',
  'hero',
  'contact',
  'photos',
  'meetAlok',
  'startForm',
  'step4',
  'hospitalTrust',
  'healingSection',
  'pricing',
];

export function computeChangedSections(
  previous: SiteContent | null,
  next: SiteContent
): string[] {
  if (!previous) return [...SECTION_KEYS];
  const changed: string[] = [];
  for (const key of SECTION_KEYS) {
    if (JSON.stringify(previous[key]) !== JSON.stringify(next[key])) {
      changed.push(key);
    }
  }
  return changed;
}

export async function getPublishedContent(kv: KeyValueStore): Promise<SiteContent> {
  const raw = await kv.get<unknown>(CONTENT_KEYS.published);
  const parsed = siteContentSchema.safeParse(raw);
  return parsed.success ? parsed.data : DEFAULT_CONTENT;
}

export async function getDraftContent(kv: KeyValueStore): Promise<SiteContent> {
  const raw = await kv.get<unknown>(CONTENT_KEYS.draft);
  const parsed = siteContentSchema.safeParse(raw);
  if (parsed.success) return parsed.data;
  return getPublishedContent(kv);
}

export async function saveDraftContent(
  kv: KeyValueStore,
  nextDraft: SiteContent
): Promise<SiteContent> {
  const validated = siteContentSchema.parse(nextDraft);
  await kv.set(CONTENT_KEYS.draft, validated);
  return validated;
}

export async function getPublishedHistory(kv: KeyValueStore): Promise<PublishedVersion[]> {
  const list = await kv.get<PublishedVersion[]>(CONTENT_KEYS.history);
  return Array.isArray(list) ? list.slice(0, 10) : [];
}

export async function triggerVercelDeployHook(hookUrl?: string): Promise<boolean> {
  if (!hookUrl) return false;
  let parsed: URL;
  try {
    parsed = new URL(hookUrl);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:' || parsed.hostname !== 'api.vercel.com') {
    throw new Error('Deploy hook URL must use https://api.vercel.com');
  }
  const res = await fetch(parsed.toString(), { method: 'POST' });
  return res.ok;
}

export async function publishCurrentDraft(
  kv: KeyValueStore,
  deployHookUrl?: string
): Promise<{
  ok: boolean;
  errors?: string[];
  version?: PublishedVersion;
  deployTriggered?: boolean;
}> {
  const draft = await getDraftContent(kv);
  const check = validateForPublish(draft);
  if (!check.valid) {
    return { ok: false, errors: check.errors };
  }

  const currentPublished = await kv.get<SiteContent>(CONTENT_KEYS.published);
  const changedKeys = computeChangedSections(currentPublished, draft);
  const nowIso = new Date().toISOString();

  const updatedChangeLog = [
    {
      timestamp: nowIso,
      summary: changedKeys.length > 0 ? `Published: ${changedKeys.join(', ')}` : 'Published update',
      changedKeys,
    },
    ...(draft.changeLog ?? []),
  ].slice(0, 50);

  const publishedDoc: SiteContent = {
    ...draft,
    changeLog: updatedChangeLog,
  };

  const version: PublishedVersion = {
    versionId: `v-${nowIso.slice(0, 10)}-${crypto.randomBytes(3).toString('hex')}`,
    publishedAt: nowIso,
    changedKeys,
    content: publishedDoc,
  };

  const history = await getPublishedHistory(kv);
  const nextHistory = [version, ...history].slice(0, 10);

  await Promise.all([
    kv.set(CONTENT_KEYS.published, publishedDoc),
    kv.set(CONTENT_KEYS.draft, publishedDoc),
    kv.set(CONTENT_KEYS.history, nextHistory),
  ]);

  let deployTriggered = false;
  if (deployHookUrl) {
    deployTriggered = await triggerVercelDeployHook(deployHookUrl);
  }

  return { ok: true, version, deployTriggered };
}

export async function revertToPublishedVersion(
  kv: KeyValueStore,
  versionId: string,
  deployHookUrl?: string
): Promise<{
  ok: boolean;
  error?: string;
  version?: PublishedVersion;
  deployTriggered?: boolean;
}> {
  const history = await getPublishedHistory(kv);
  const target = history.find((v) => v.versionId === versionId);
  if (!target) {
    return { ok: false, error: 'Version not found in publish history.' };
  }

  const parsed = siteContentSchema.safeParse(target.content);
  if (!parsed.success) {
    return { ok: false, error: 'Stored version failed schema validation.' };
  }

  const currentPublished = await kv.get<SiteContent>(CONTENT_KEYS.published);
  const changedKeys = computeChangedSections(currentPublished, parsed.data);
  const nowIso = new Date().toISOString();

  const revertedVersion: PublishedVersion = {
    versionId: `v-${nowIso.slice(0, 10)}-${crypto.randomBytes(3).toString('hex')}`,
    publishedAt: nowIso,
    changedKeys,
    content: parsed.data,
  };

  const nextHistory = [revertedVersion, ...history].slice(0, 10);

  await Promise.all([
    kv.set(CONTENT_KEYS.published, parsed.data),
    kv.set(CONTENT_KEYS.draft, parsed.data),
    kv.set(CONTENT_KEYS.history, nextHistory),
  ]);

  let deployTriggered = false;
  if (deployHookUrl) {
    deployTriggered = await triggerVercelDeployHook(deployHookUrl);
  }

  return { ok: true, version: revertedVersion, deployTriggered };
}
