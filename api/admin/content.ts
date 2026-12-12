import { z } from 'zod';
import { getKvStore, type KeyValueStore } from '../_lib/kv.js';
import {
  appendAuditLog,
  consumeTotpCode,
  getAuditLog,
  getRecoveryCodesRemaining,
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
  totp: z.string().max(16).optional(),
});

export async function handleContent(
  req: ApiRequest,
  res: ApiResponse,
  kv: KeyValueStore,
  opts?: { sessionSecret?: string; totpSecret?: string }
): Promise<void> {
  const auth = await requireAdminSession(req, res, kv, opts?.sessionSecret);
  if (!auth) return;

  if (req.method === 'GET') {
    const [draft, published, history, auditLog, recoveryCodesRemaining] = await Promise.all([
      getDraftContent(kv),
      getPublishedContent(kv),
      getPublishedHistory(kv),
      getAuditLog(kv, 100),
      getRecoveryCodesRemaining(kv),
    ]);
    sendJson(res, 200, {
      draft,
      published,
      history,
      auditLog,
      recoveryCodesRemaining,
    });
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
    const nextDraft = parsed.data.draft;

    // Sensitive edits require a fresh TOTP code: WhatsApp number, advisor photo, or FAQ
    const whatsappChanged =
      currentDraft.contact.whatsappNumber !== nextDraft.contact.whatsappNumber;
    const advisorPhotoChanged =
      JSON.stringify(currentDraft.photos.advisor) !== JSON.stringify(nextDraft.photos.advisor);
    const faqChanged = JSON.stringify(currentDraft.faq) !== JSON.stringify(nextDraft.faq);

    const requiresFreshTotp = whatsappChanged || advisorPhotoChanged || faqChanged;
    if (requiresFreshTotp) {
      const totpSecret = opts?.totpSecret ?? process.env.ADMIN_TOTP_SECRET ?? '';
      const totpOk = parsed.data.totp
        ? await consumeTotpCode(kv, parsed.data.totp, totpSecret)
        : false;
      if (!totpOk) {
        sendJson(res, 403, {
          error: 'A fresh six-digit authenticator code is required to change WhatsApp, advisor photo, or FAQ.',
          requiresTotp: true,
        });
        return;
      }
    }

    const saved = await saveDraftContent(kv, nextDraft);
    const changedKeys = computeChangedSections(currentDraft, saved);

    await appendAuditLog(kv, {
      action: 'save_draft',
      factor: requiresFreshTotp ? 'session+totp' : 'session',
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
