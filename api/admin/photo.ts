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
  slot: z.enum(['hero', 'advisor', 'alok', 'hospitalLogo', 'healingBanner']),
  dataBase64: z.string().min(16),
  alt: z.string().trim().max(240),
});

const removePhotoSchema = z.object({
  slot: z.enum(['hero', 'advisor', 'alok', 'hospitalLogo', 'healingBanner']),
  logoId: z.string().trim().min(1).max(60).optional(),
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
    let nextDraft = draft;

    if (parsed.data.slot === 'alok') {
      nextDraft = {
        ...draft,
        meetAlok: {
          ...draft.meetAlok,
          alok_photo: { url: '', alt: draft.meetAlok.alok_photo.alt },
        },
      };
    } else if (parsed.data.slot === 'hospitalLogo') {
      if (!parsed.data.logoId) {
        sendJson(res, 400, { error: 'Missing logoId.' });
        return;
      }
      nextDraft = {
        ...draft,
        hospitalTrust: {
          ...draft.hospitalTrust,
          hospital_logos: draft.hospitalTrust.hospital_logos.filter(
            (logo) => logo.id !== parsed.data.logoId
          ),
        },
      };
    } else if (parsed.data.slot === 'healingBanner') {
      nextDraft = {
        ...draft,
        healingSection: {
          ...draft.healingSection,
          healing_section_image: {
            url: '',
            alt: draft.healingSection.healing_section_image.alt,
          },
        },
      };
    } else {
      nextDraft = {
        ...draft,
        photos: {
          ...draft.photos,
          [parsed.data.slot]:
            parsed.data.slot === 'hero'
              ? { url: '/images/hero-placeholder.jpg', alt: draft.photos.hero.alt }
              : { url: '', alt: '' },
        },
      };
    }

    await saveDraftContent(kv, nextDraft);
    await appendAuditLog(kv, {
      action: `photo_remove_${parsed.data.slot}`,
      factor: 'session',
      ip: auth.ip,
    });

    sendJson(res, 200, {
      ok: true,
      photos: nextDraft.photos,
      meetAlok: nextDraft.meetAlok,
      hospitalTrust: nextDraft.hospitalTrust,
      healingSection: nextDraft.healingSection,
    });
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

  const draft = await getDraftContent(kv);
  if (
    parsed.data.slot === 'hospitalLogo' &&
    draft.hospitalTrust.hospital_logos.length >= 12
  ) {
    sendJson(res, 400, { error: 'You can upload up to 12 hospital logos.' });
    return;
  }

  const filename = `banyansutra/${parsed.data.slot}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${inspected.ext}`;
  const blob = await put(filename, buffer, {
    access: 'public',
    contentType: inspected.mime,
    addRandomSuffix: false,
  });

  let nextDraft = draft;
  if (parsed.data.slot === 'alok') {
    nextDraft = {
      ...draft,
      meetAlok: {
        ...draft.meetAlok,
        alok_photo: {
          url: blob.url,
          alt: parsed.data.alt || `${draft.meetAlok.alok_name}, planning help desk in Bengaluru`,
        },
      },
    };
  } else if (parsed.data.slot === 'hospitalLogo') {
    const logoId = `logo-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
    nextDraft = {
      ...draft,
      hospitalTrust: {
        ...draft.hospitalTrust,
        hospital_logos: [
          ...draft.hospitalTrust.hospital_logos,
          {
            id: logoId,
            url: blob.url,
            alt: parsed.data.alt || 'Partner hospital logo',
          },
        ],
      },
    };
  } else if (parsed.data.slot === 'healingBanner') {
    nextDraft = {
      ...draft,
      healingSection: {
        ...draft.healingSection,
        healing_section_image: {
          url: blob.url,
          alt: parsed.data.alt || draft.healingSection.healing_section_title,
        },
      },
    };
  } else {
    nextDraft = {
      ...draft,
      photos: {
        ...draft.photos,
        [parsed.data.slot]: {
          url: blob.url,
          alt: parsed.data.alt,
        },
      },
    };
  }

  await saveDraftContent(kv, nextDraft);
  await appendAuditLog(kv, {
    action: `photo_upload_${parsed.data.slot}`,
    factor: 'session',
    ip: auth.ip,
  });

  sendJson(res, 200, {
    ok: true,
    url: blob.url,
    photos: nextDraft.photos,
    meetAlok: nextDraft.meetAlok,
    hospitalTrust: nextDraft.hospitalTrust,
    healingSection: nextDraft.healingSection,
  });
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    await handlePhoto(req, res, getKvStore());
  } catch {
    sendJson(res, 500, { error: 'Photo upload failed.' });
  }
}
