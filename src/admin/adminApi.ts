import type { SiteContent } from '../lib/contentSchema';

export interface PublishedVersionSummary {
  versionId: string;
  publishedAt: string;
  changedKeys: string[];
  content: SiteContent;
}

export interface AuditEntry {
  timestamp: string;
  action: string;
  factor: string;
  ip: string;
  detail?: string;
}

export interface AdminContentPayload {
  draft: SiteContent;
  published: SiteContent;
  history: PublishedVersionSummary[];
  auditLog: AuditEntry[];
  recoveryCodesRemaining: number;
}

async function apiRequest<T>(
  path: string,
  options: RequestInit & { isWrite?: boolean } = {}
): Promise<{ ok: boolean; status: number; data: T }> {
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string> | undefined),
  };
  if (options.isWrite) {
    headers['X-Requested-With'] = 'admin';
  }
  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(path, {
    ...options,
    credentials: 'same-origin',
    headers,
  });

  let data = {} as T;
  try {
    data = (await res.json()) as T;
  } catch {
    // Non-JSON response fallback
  }
  return { ok: res.ok, status: res.status, data };
}

export function checkSession() {
  return apiRequest<{ authenticated: boolean; recoveryCodesRemaining: number }>(
    '/api/admin/session'
  );
}

export function loginAdmin(payload: {
  passphrase: string;
  totp?: string;
  recoveryCode?: string;
}) {
  return apiRequest<{ ok?: boolean; recoveryCodesRemaining?: number; error?: string }>(
    '/api/admin/login',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
}

export function logoutAdmin() {
  return apiRequest<{ ok?: boolean }>('/api/admin/logout', {
    method: 'POST',
    isWrite: true,
  });
}

export function logoutAllAdmin() {
  return apiRequest<{ ok?: boolean }>('/api/admin/logout-all', {
    method: 'POST',
    isWrite: true,
  });
}

export function fetchAdminContent() {
  return apiRequest<AdminContentPayload & { error?: string }>('/api/admin/content');
}

export function saveAdminDraft(draft: SiteContent, totp?: string) {
  return apiRequest<{
    ok?: boolean;
    draft?: SiteContent;
    changedKeys?: string[];
    error?: string;
    details?: string[];
    requiresTotp?: boolean;
  }>('/api/admin/content', {
    method: 'PUT',
    isWrite: true,
    body: JSON.stringify({ draft, totp: totp?.trim() || undefined }),
  });
}

export function publishAdminDraft(totp: string) {
  return apiRequest<{
    ok?: boolean;
    version?: PublishedVersionSummary;
    deployTriggered?: boolean;
    error?: string;
    details?: string[];
  }>('/api/admin/publish', {
    method: 'POST',
    isWrite: true,
    body: JSON.stringify({ totp: totp.trim() }),
  });
}

export function revertAdminVersion(versionId: string, totp: string) {
  return apiRequest<{
    ok?: boolean;
    version?: PublishedVersionSummary;
    deployTriggered?: boolean;
    error?: string;
  }>('/api/admin/revert', {
    method: 'POST',
    isWrite: true,
    body: JSON.stringify({ versionId, totp: totp.trim() }),
  });
}

export function uploadAdminPhoto(payload: {
  slot: 'hero' | 'advisor';
  dataBase64: string;
  alt: string;
  totp?: string;
}) {
  return apiRequest<{
    ok?: boolean;
    url?: string;
    photos?: SiteContent['photos'];
    error?: string;
  }>('/api/admin/photo', {
    method: 'POST',
    isWrite: true,
    body: JSON.stringify(payload),
  });
}

export function removeAdminPhoto(slot: 'hero' | 'advisor', totp?: string) {
  return apiRequest<{
    ok?: boolean;
    photos?: SiteContent['photos'];
    error?: string;
  }>('/api/admin/photo', {
    method: 'DELETE',
    isWrite: true,
    body: JSON.stringify({ slot, totp: totp?.trim() || undefined }),
  });
}

/**
 * Resizes a JPG, PNG, or WebP File to at most 1600px on the longest side in-browser
 * before uploading to /api/admin/photo.
 */
export async function resizeImageFileToBase64(file: File): Promise<string> {
  const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
  if (!allowedTypes.has(file.type)) {
    throw new Error('Please choose a JPG, PNG, or WebP image.');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('File must be 5 MB or smaller.');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read image file.'));
      el.src = objectUrl;
    });

    const maxSide = 1600;
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Unable to prepare image canvas.');
    ctx.drawImage(img, 0, 0, width, height);

    const mime = file.type === 'image/png' ? 'image/png' : file.type === 'image/webp' ? 'image/webp' : 'image/jpeg';
    return canvas.toDataURL(mime, 0.88);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
