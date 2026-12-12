import crypto from 'node:crypto';
import { put } from '@vercel/blob';
import { z } from 'zod';
import { getKvStore, type KeyValueStore } from '../_lib/kv.js';
import { inspectImageBuffer } from '../_lib/crypto.js';
import {
  appendAuditLog,
  requireAdminSession,
  requireWriteCsrfHeader,
} from '../_lib/auth.js';
import { getDraftContent, saveDraftContent } from '../_lib/contentStore.js';
import { readJsonBody, sendJson, type ApiRequest, type ApiResponse } from '../_lib/http.js';

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_DIMENSION = 1600;

const uploadPhotoSchema = z.object({
  slot: z.enum(['hero', 'advisor']),
  dataBase64: z.string().min(16),
  alt: z.string().trim().max(240),
});

const removePhotoSchema = z.object({
  slot: z.enum(['hero', 'advisor']),
});

export async function handlePhoto(
  req: ApiRequest,
  res: ApiResponse,
  kv: KeyValueStore,
  opts?: { sessionSecret?: string }
): Promise<void> {
  const auth = await requireAdminSession(req, res, kv, opts?.sessionSecret);
  if (!auth) return;
  if (!requireWriteCsrfHeader(req, res)) return;

  if (req.method === 'DELETE') {
    const rawBody = await readJsonBody(req);
    const parsed = removePhotoSchema.safeParse(rawBody ?? {});
    if (!parsed.success) {
      sendJson(res, 400, { error: 'Invalid photo slot.' });
      return;
    }

    const draft = await getDraftContent(kv);
    const nextDraft = {
      ...draft,
      photos: {
        ...draft.photos,
        [parsed.data.slot]:
          parsed.data.slot === 'hero'
            ? { url: '/images/hero-placeholder.jpg', alt: draft.photos.hero.alt }
            : { url: '', alt: '' },
      },
    };
    await saveDraftContent(kv, nextDraft);
    await appendAuditLog(kv, {
      action: `photo_remove_${parsed.data.slot}`,
      factor: 'session',
      ip: auth.ip,
    });

    sendJson(res, 200, { ok: true, photos: nextDraft.photos });
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const rawBody = await readJsonBody(req, 8 * 1024 * 1024);
  const parsed = uploadPhotoSchema.safeParse(rawBody ?? {});
  if (!parsed.success) {
    sendJson(res, 400, { error: 'Invalid photo payload.' });
    return;
  }

  const strippedBase64 = parsed.data.dataBase64.replace(/^data:[^;]+;base64,/, '');
  const buffer = Buffer.from(strippedBase64, 'base64');

  if (buffer.length === 0 || buffer.length > MAX_BYTES) {
    sendJson(res, 400, { error: 'Photo must be 5 MB or smaller.' });
    return;
  }

  const inspected = inspectImageBuffer(buffer);
  if (!inspected) {
    sendJson(res, 400, { error: 'Only valid JPG, PNG, or WebP images are accepted.' });
    return;
  }

  if (inspected.width > MAX_DIMENSION || inspected.height > MAX_DIMENSION) {
    sendJson(res, 400, {
      error: `Image dimensions (${inspected.width}x${inspected.height}) exceed ${MAX_DIMENSION}px on the longest side. Please resize before uploading.`,
    });
    return;
  }

  const filename = `banyansutra/${parsed.data.slot}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${inspected.ext}`;
  const blob = await put(filename, buffer, {
    access: 'public',
    contentType: inspected.mime,
    addRandomSuffix: false,
  });

  const draft = await getDraftContent(kv);
  const nextDraft = {
    ...draft,
    photos: {
      ...draft.photos,
      [parsed.data.slot]: {
        url: blob.url,
        alt: parsed.data.alt,
      },
    },
  };
  await saveDraftContent(kv, nextDraft);
  await appendAuditLog(kv, {
    action: `photo_upload_${parsed.data.slot}`,
    factor: 'session',
    ip: auth.ip,
  });

  sendJson(res, 200, { ok: true, url: blob.url, photos: nextDraft.photos });
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    await handlePhoto(req, res, getKvStore());
  } catch {
    sendJson(res, 500, { error: 'Photo upload failed.' });
  }
}
