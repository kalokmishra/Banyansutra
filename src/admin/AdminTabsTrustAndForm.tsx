import { useState, type ChangeEvent } from 'react';
import {
  renderWhatsAppPrefillMessage,
  type SiteContent,
} from '../lib/contentSchema';
import {
  removeAdminPhoto,
  resizeImageFileToBase64,
  uploadAdminPhoto,
} from './adminApi';

interface TabProps {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}

const inputCls =
  'w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[var(--sand)] bg-[var(--bg)] text-[15px] text-[var(--ink)]';
const labelCls = 'block text-[14px] font-medium text-[var(--ink)] mb-1';

export function MeetAlokTab({ draft, onChange }: TabProps) {
  const { meetAlok } = draft;
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const updateMeetAlok = (patch: Partial<SiteContent['meetAlok']>) =>
    onChange({ ...draft, meetAlok: { ...meetAlok, ...patch } });

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setStatus('');
    setBusy(true);
    try {
      const dataBase64 = await resizeImageFileToBase64(file);
      const res = await uploadAdminPhoto({
        slot: 'alok',
        dataBase64,
        alt: meetAlok.alok_photo.alt || `${meetAlok.alok_name}, based in Bengaluru`,
      });
      if (!res.ok || !res.data.meetAlok) {
        setStatus(res.data.error || 'Upload failed.');
      } else {
        updateMeetAlok({ alok_photo: res.data.meetAlok.alok_photo });
        setStatus('alok_photo uploaded to Vercel Blob.');
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async () => {
    setStatus('');
    setBusy(true);
    try {
      const res = await removeAdminPhoto('alok');
      if (!res.ok || !res.data.meetAlok) {
        setStatus(res.data.error || 'Could not remove photo.');
      } else {
        updateMeetAlok({ alok_photo: res.data.meetAlok.alok_photo });
        setStatus('Photo removed. Initial placeholder will be shown.');
      }
    } finally {
      setBusy(false);
    }
  };

  const initial = meetAlok.alok_name.trim().charAt(0).toUpperCase() || 'A';

  return (
    <div className="space-y-6">
      <div className="rounded-[16px] border border-[var(--sand)] bg-[var(--bg)]/60 p-5 space-y-4">
        <h3 className="font-serif text-[20px] font-medium text-[var(--green)]">
          Profile photo (alok_photo)
        </h3>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="w-[120px] h-[120px] rounded-full overflow-hidden border border-[var(--sand)] bg-[var(--sand)]/55 shrink-0 flex items-center justify-center">
            {meetAlok.alok_photo.url ? (
              <img
                src={meetAlok.alok_photo.url}
                alt={meetAlok.alok_photo.alt || meetAlok.alok_name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-serif font-medium text-[44px] leading-none text-[var(--green)]">
                {initial}
              </span>
            )}
          </div>

          <div className="flex-1 w-full space-y-3">
            <div>
              <label htmlFor="alok-photo-alt" className={labelCls}>
                Photo alt text
              </label>
              <input
                id="alok-photo-alt"
                type="text"
                value={meetAlok.alok_photo.alt}
                onChange={(e) =>
                  updateMeetAlok({
                    alok_photo: { ...meetAlok.alok_photo, alt: e.target.value },
                  })
                }
                className={inputCls}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center min-h-[44px] px-5 py-2 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[14.5px] font-medium cursor-pointer">
                <span>{busy ? 'Uploading…' : 'Upload alok_photo (JPG, PNG, WebP)'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleUpload}
                  className="sr-only"
                />
              </label>

              {meetAlok.alok_photo.url && (
                <button
                  type="button"
                  onClick={handleRemove}
                  disabled={busy}
                  className="min-h-[44px] px-4 py-2 rounded-full border border-[var(--sand)] bg-white text-[14px] text-[var(--ink)] hover:bg-[var(--sand)]/30 cursor-pointer"
                >
                  Remove photo
                </button>
              )}
            </div>

            {status && (
              <p aria-live="polite" className="text-[14px] font-medium text-[var(--green)]">
                {status}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="alok-name" className={labelCls}>
            Name (alok_name)
          </label>
          <input
            id="alok-name"
            type="text"
            maxLength={80}
            value={meetAlok.alok_name}
            onChange={(e) => updateMeetAlok({ alok_name: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="alok-subtext" className={labelCls}>
            Subtext (alok_subtext)
          </label>
          <input
            id="alok-subtext"
            type="text"
            maxLength={160}
            value={meetAlok.alok_subtext}
            onChange={(e) => updateMeetAlok({ alok_subtext: e.target.value })}
            className={inputCls}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="alok-headline" className={labelCls}>
            Headline (alok_headline)
          </label>
          <input
            id="alok-headline"
            type="text"
            maxLength={160}
            value={meetAlok.alok_headline}
            onChange={(e) => updateMeetAlok({ alok_headline: e.target.value })}
            className={inputCls}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="alok-bio" className={labelCls}>
            Bio (alok_bio) — {meetAlok.alok_bio.length}/600
          </label>
          <textarea
            id="alok-bio"
            rows={4}
            maxLength={600}
            value={meetAlok.alok_bio}
            onChange={(e) => updateMeetAlok({ alok_bio: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>
    </div>
  );
}

export function StartFormTab({ draft, onChange }: TabProps) {
  const { startForm } = draft;
  const updateStartForm = (patch: Partial<SiteContent['startForm']>) =>
    onChange({ ...draft, startForm: { ...startForm, ...patch } });

  const sampleMessage = renderWhatsAppPrefillMessage(
    startForm.whatsapp_prefill_template,
    'Total knee replacement',
    '+44 7700 900123'
  );

  return (
    <div className="space-y-5">
      <p className="text-[14.5px] text-[var(--muted)]">
        Controls the 2-field &quot;Send my scans&quot; form (Treatment + WhatsApp number) and the pre-filled WhatsApp message.
      </p>

      <div>
        <label htmlFor="form-title" className={labelCls}>
          Form title (form_title)
        </label>
        <input
          id="form-title"
          type="text"
          maxLength={120}
          value={startForm.form_title}
          onChange={(e) => updateStartForm({ form_title: e.target.value })}
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="form-subtitle" className={labelCls}>
          Form subtitle (form_subtitle)
        </label>
        <input
          id="form-subtitle"
          type="text"
          maxLength={260}
          value={startForm.form_subtitle}
          onChange={(e) => updateStartForm({ form_subtitle: e.target.value })}
          className={inputCls}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="form-treatment-label" className={labelCls}>
            Treatment dropdown label (form_treatment_label)
          </label>
          <input
            id="form-treatment-label"
            type="text"
            maxLength={140}
            value={startForm.form_treatment_label}
            onChange={(e) => updateStartForm({ form_treatment_label: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="form-phone-placeholder" className={labelCls}>
            WhatsApp placeholder example (form_phone_placeholder)
          </label>
          <input
            id="form-phone-placeholder"
            type="text"
            maxLength={160}
            value={startForm.form_phone_placeholder}
            onChange={(e) => updateStartForm({ form_phone_placeholder: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label htmlFor="wa-prefill-template" className={labelCls}>
          WhatsApp pre-fill template (whatsapp_prefill_template)
        </label>
        <textarea
          id="wa-prefill-template"
          rows={4}
          maxLength={800}
          value={startForm.whatsapp_prefill_template}
          onChange={(e) =>
            updateStartForm({ whatsapp_prefill_template: e.target.value })
          }
          className={inputCls}
        />
        <p className="mt-1 text-[13px] text-[var(--muted)]">
          Use <code className="font-mono">[Procedure]</code> and{' '}
          <code className="font-mono">[number]</code> placeholders to insert the visitor&apos;s selected treatment and WhatsApp number.
        </p>
      </div>

      <div className="rounded-[14px] border border-[var(--sand)] bg-[var(--sand)]/25 p-4 space-y-1.5">
        <p className="text-[13px] font-medium text-[var(--green)]">
          Live pre-filled WhatsApp preview
        </p>
        <p className="text-[14px] text-[var(--ink)] whitespace-pre-line break-words">
          {sampleMessage}
        </p>
      </div>

      <div className="pt-3 border-t border-[var(--sand)]">
        <label htmlFor="wa-prefill-presence" className={labelCls}>
          WhatsApp prefill when user clicks &quot;Add Banyan Presence&quot; (whatsapp_prefill_presence)
        </label>
        <textarea
          id="wa-prefill-presence"
          rows={3}
          maxLength={800}
          value={startForm.whatsapp_prefill_presence}
          onChange={(e) =>
            updateStartForm({ whatsapp_prefill_presence: e.target.value })
          }
          className={inputCls}
        />
      </div>
    </div>
  );
}

export function Step4Tab({ draft, onChange }: TabProps) {
  const { step4 } = draft;

  const updateItem = (index: number, value: string) => {
    const nextItems = step4.step4_items.map((item, i) => (i === index ? value : item));
    onChange({ ...draft, step4: { ...step4, step4_items: nextItems } });
  };

  return (
    <div className="space-y-5">
      <p className="text-[14.5px] text-[var(--muted)]">
        Controls Step 4 (&quot;What happens in Bengaluru?&quot;) in the journey section. Keep each bullet short so it fits in 1–2 lines on mobile.
      </p>

      <div>
        <label htmlFor="step4-title" className={labelCls}>
          Step 4 card title (step4_title)
        </label>
        <input
          id="step4-title"
          type="text"
          maxLength={160}
          value={step4.step4_title}
          onChange={(e) =>
            onChange({ ...draft, step4: { ...step4, step4_title: e.target.value } })
          }
          className={inputCls}
        />
      </div>

      <fieldset className="space-y-3 pt-2 border-t border-[var(--sand)]">
        <legend className="font-serif text-[19px] font-medium text-[var(--green)] mb-2">
          5 bullet items (step4_items)
        </legend>

        {step4.step4_items.map((item, idx) => (
          <div key={idx}>
            <label htmlFor={`step4-item-${idx}`} className={labelCls}>
              Bullet {idx + 1}
            </label>
            <input
              id={`step4-item-${idx}`}
              type="text"
              maxLength={140}
              value={item}
              onChange={(e) => updateItem(idx, e.target.value)}
              className={inputCls}
            />
          </div>
        ))}
      </fieldset>
    </div>
  );
}

export function HospitalTrustTab({ draft, onChange }: TabProps) {
  const { hospitalTrust } = draft;
  const [logoAlt, setLogoAlt] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const updateHospitalTrust = (patch: Partial<SiteContent['hospitalTrust']>) =>
    onChange({ ...draft, hospitalTrust: { ...hospitalTrust, ...patch } });

  const handleUploadLogo = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setStatus('');
    setBusy(true);
    try {
      const dataBase64 = await resizeImageFileToBase64(file);
      const res = await uploadAdminPhoto({
        slot: 'hospitalLogo',
        dataBase64,
        alt: logoAlt.trim() || file.name.replace(/\.[^.]+$/, ''),
      });
      if (!res.ok || !res.data.hospitalTrust) {
        setStatus(res.data.error || 'Logo upload failed.');
      } else {
        updateHospitalTrust({
          hospital_logos: res.data.hospitalTrust.hospital_logos,
        });
        setLogoAlt('');
        setStatus('Hospital logo uploaded.');
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Logo upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveLogo = async (logoId: string) => {
    setStatus('');
    setBusy(true);
    try {
      const res = await removeAdminPhoto('hospitalLogo', logoId);
      if (!res.ok || !res.data.hospitalTrust) {
        setStatus(res.data.error || 'Could not remove logo.');
      } else {
        updateHospitalTrust({
          hospital_logos: res.data.hospitalTrust.hospital_logos,
        });
        setStatus('Hospital logo removed.');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-[14.5px] text-[var(--muted)]">
        Controls the &quot;Where estimates come from&quot; section. When no logos are uploaded, the logo row stays completely hidden on the public website.
      </p>

      <div>
        <label htmlFor="hospital-section-title" className={labelCls}>
          Section title (hospital_section_title)
        </label>
        <input
          id="hospital-section-title"
          type="text"
          maxLength={160}
          value={hospitalTrust.hospital_section_title}
          onChange={(e) =>
            updateHospitalTrust({ hospital_section_title: e.target.value })
          }
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="hospital-section-text" className={labelCls}>
          Section text (hospital_section_text) — {hospitalTrust.hospital_section_text.length}/600
        </label>
        <textarea
          id="hospital-section-text"
          rows={4}
          maxLength={600}
          value={hospitalTrust.hospital_section_text}
          onChange={(e) =>
            updateHospitalTrust({ hospital_section_text: e.target.value })
          }
          className={inputCls}
        />
      </div>

      <div className="rounded-[16px] border border-[var(--sand)] bg-[var(--bg)]/60 p-5 space-y-4">
        <h3 className="font-serif text-[20px] font-medium text-[var(--green)]">
          Hospital logos (hospital_logos)
        </h3>
        <p className="text-[13.5px] text-[var(--muted)]">
          Optional. Only upload logos for hospitals with confirmed formal partnerships. Uploaded logos appear in a muted grayscale row.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
          <div>
            <label htmlFor="new-logo-alt" className={labelCls}>
              Logo label / alt text (before uploading)
            </label>
            <input
              id="new-logo-alt"
              type="text"
              placeholder="e.g. Partner Hospital Name"
              value={logoAlt}
              onChange={(e) => setLogoAlt(e.target.value)}
              className={inputCls}
            />
          </div>

          <div>
            <label className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[14.5px] font-medium cursor-pointer">
              <span>{busy ? 'Uploading…' : 'Upload hospital logo'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleUploadLogo}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        {status && (
          <p aria-live="polite" className="text-[14px] font-medium text-[var(--green)]">
            {status}
          </p>
        )}

        {hospitalTrust.hospital_logos.length === 0 ? (
          <p className="text-[14px] text-[var(--muted)]">
            No logos uploaded — logo row is hidden on the public page.
          </p>
        ) : (
          <ul className="space-y-3 pt-2">
            {hospitalTrust.hospital_logos.map((logo, idx) => (
              <li
                key={logo.id}
                className="rounded-[12px] border border-[var(--sand)] bg-white p-3.5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="w-[120px] h-12 rounded-[8px] border border-[var(--sand)] bg-[var(--bg)] flex items-center justify-center p-2 shrink-0">
                  <img
                    src={logo.url}
                    alt={logo.alt}
                    className="max-h-9 w-auto object-contain grayscale opacity-80"
                  />
                </div>
                <div className="flex-1">
                  <label htmlFor={`logo-alt-${logo.id}`} className={labelCls}>
                    Logo {idx + 1} alt text
                  </label>
                  <input
                    id={`logo-alt-${logo.id}`}
                    type="text"
                    value={logo.alt}
                    onChange={(e) => {
                      const nextLogos = hospitalTrust.hospital_logos.map((item) =>
                        item.id === logo.id ? { ...item, alt: e.target.value } : item
                      );
                      updateHospitalTrust({ hospital_logos: nextLogos });
                    }}
                    className={inputCls}
                  />
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleRemoveLogo(logo.id)}
                  className="min-h-[44px] px-3 text-[13.5px] text-[var(--accent-hover)] underline cursor-pointer shrink-0"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
