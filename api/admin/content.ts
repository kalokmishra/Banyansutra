import { z } from 'zod';
import { getKvStore, type KeyValueStore } from '../_lib/kv.js';
import {
  appendAuditLog,
  getAuditLog,
  requireAdminSession,
  requireWriteCsrfHeader,
} from '../_lib/auth.js';
import {
  computeChangedSections,
  getDraftContent,
  getPublishedContent,
  getPublishedHistory,
  saveDraftContent,
} from '../_lib/contentStore.js';
import { siteContentSchema } from '../../src/lib/contentSchema.js';
import { readJsonBody, sendJson, type ApiRequest, type ApiResponse } from '../_lib/http.js';

const updateDraftBodySchema = z.object({
  draft: siteContentSchema,
});

export async function handleContent(
  req: ApiRequest,
  res: ApiResponse,
  kv: KeyValueStore,
  opts?: { sessionSecret?: string }
): Promise<void> {
  const auth = await requireAdminSession(req, res, kv, opts?.sessionSecret);
  if (!auth) return;

  if (req.method === 'GET') {
    const [draft, published, history, auditLog] = await Promise.all([
      getDraftContent(kv),
      getPublishedContent(kv),
      getPublishedHistory(kv),
      getAuditLog(kv, 100),
    ]);
    sendJson(res, 200, { draft, published, history, auditLog });
    return;
  }

  if (req.method === 'PUT') {
    if (!requireWriteCsrfHeader(req, res)) return;
    const rawBody = await readJsonBody(req);
    const parsed = updateDraftBodySchema.safeParse(rawBody);
    if (!parsed.success) {
      sendJson(res, 400, {
        error: 'Validation failed.',
        details: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
      });
      return;
    }

    const currentDraft = await getDraftContent(kv);
    const saved = await saveDraftContent(kv, parsed.data.draft);
    const changedKeys = computeChangedSections(currentDraft, saved);

    await appendAuditLog(kv, {
      action: 'save_draft',
      factor: 'session',
      ip: auth.ip,
      detail: changedKeys.length > 0 ? changedKeys.join(', ') : 'no diff',
    });

    sendJson(res, 200, { ok: true, draft: saved, changedKeys });
    return;
  }

  sendJson(res, 405, { error: 'Method not allowed.' });
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  try {
    await handleContent(req, res, getKvStore());
  } catch {
    sendJson(res, 500, { error: 'Unable to load or save content.' });
  }
}
