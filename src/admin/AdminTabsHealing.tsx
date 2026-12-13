import { useState, type ChangeEvent } from 'react';
import type { SiteContent } from '../lib/contentSchema';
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

const CALM_HEALING_ICONS = [
  { value: '🌿', label: '🌿 Leaf (Recovery)' },
  { value: '👨‍👩‍👧', label: '👨‍👩‍👧 Family' },
  { value: '💪', label: '💪 Strength' },
  { value: '🏡', label: '🏡 Home / Stay' },
  { value: '☀️', label: '☀️ Warmth / Calm' },
  { value: '🫖', label: '🫖 Chai / Comfort' },
  { value: '🤝', label: '🤝 Support' },
  { value: '✈️', label: '✈️ Flight Home' },
  { value: '🤍', label: '🤍 Care' },
  { value: '🌱', label: '🌱 Renewal' },
];

export function HeroHealingTab({ draft, onChange }: TabProps) {
  const { hero } = draft;
  const updateHero = (patch: Partial<SiteContent['hero']>) =>
    onChange({ ...draft, hero: { ...hero, ...patch } });

  return (
    <div className="space-y-5">
      <p className="text-[14.5px] text-[var(--muted)]">
        Controls the top Hero heading, healing line, and subtext. Use exact capitalisation:{' '}
        <span className="font-medium text-[var(--ink)]">BanyanSutra</span>.
      </p>

      <div>
        <label htmlFor="hero-subtext" className={labelCls}>
          Audience eyebrow line (hero_subtext)
        </label>
        <input
          id="hero-subtext"
          type="text"
          maxLength={180}
          value={hero.hero_subtext}
          onChange={(e) =>
            updateHero({ hero_subtext: e.target.value, eyebrow: e.target.value })
          }
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="hero-brand-line" className={labelCls}>
          Main H1 brand line (hero_brand_line)
        </label>
        <input
          id="hero-brand-line"
          type="text"
          maxLength={160}
          value={hero.hero_brand_line}
          onChange={(e) => updateHero({ hero_brand_line: e.target.value })}
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="hero-healing-line" className={labelCls}>
          Healing line below H1 (hero_healing_line) — {hero.hero_healing_line.length}/320
        </label>
        <textarea
          id="hero-healing-line"
          rows={3}
          maxLength={320}
          value={hero.hero_healing_line}
          onChange={(e) => updateHero({ hero_healing_line: e.target.value })}
          className={inputCls}
        />
        <p className="mt-1 text-[13px] text-[var(--muted)]">
          Shown in calm italic serif right below the main heading. Keep concise so it fits within 3 lines on mobile.
        </p>
      </div>

      <div className="pt-3 border-t border-[var(--sand)] space-y-4">
        <div>
          <label htmlFor="hero-subline" className={labelCls}>
            Supporting paragraph (hero.subline) — {hero.subline.length}/400
          </label>
          <textarea
            id="hero-subline"
            rows={3}
            maxLength={400}
            value={hero.subline}
            onChange={(e) => updateHero({ subline: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="hero-no-fee-line" className={labelCls}>
            Free planning note below buttons (hero_no_fee_line)
          </label>
          <input
            id="hero-no-fee-line"
            type="text"
            maxLength={200}
            value={hero.hero_no_fee_line}
            onChange={(e) => updateHero({ hero_no_fee_line: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="hero-hospital-line" className={labelCls}>
            Approved hospitals line (hero_hospital_line)
          </label>
          <input
            id="hero-hospital-line"
            type="text"
            maxLength={240}
            value={hero.hero_hospital_line}
            onChange={(e) => updateHero({ hero_hospital_line: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>
    </div>
  );
}

export function HealingSectionTab({ draft, onChange }: TabProps) {
  const { healingSection } = draft;
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const updateHealing = (patch: Partial<SiteContent['healingSection']>) =>
    onChange({ ...draft, healingSection: { ...healingSection, ...patch } });

  const handleUploadBanner = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setStatus('');
    setBusy(true);
    try {
      const dataBase64 = await resizeImageFileToBase64(file);
      const res = await uploadAdminPhoto({
        slot: 'healingBanner',
        dataBase64,
        alt:
          healingSection.healing_section_image.alt ||
          healingSection.healing_section_title,
      });
      if (!res.ok || !res.data.healingSection) {
        setStatus(res.data.error || 'Banner upload failed.');
      } else {
        updateHealing({
          healing_section_image: res.data.healingSection.healing_section_image,
        });
        setStatus('healing_section_image uploaded.');
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Banner upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveBanner = async () => {
    setStatus('');
    setBusy(true);
    try {
      const res = await removeAdminPhoto('healingBanner');
      if (!res.ok || !res.data.healingSection) {
        setStatus(res.data.error || 'Could not remove banner.');
      } else {
        updateHealing({
          healing_section_image: res.data.healingSection.healing_section_image,
        });
        setStatus('Banner removed. Image area will stay hidden on the public page.');
      }
    } finally {
      setBusy(false);
    }
  };

  const cards = [
    {
      num: 1,
      titleKey: 'healing_card_1_title' as const,
      textKey: 'healing_card_1_text' as const,
      iconKey: 'healing_card_1_icon' as const,
    },
    {
      num: 2,
      titleKey: 'healing_card_2_title' as const,
      textKey: 'healing_card_2_text' as const,
      iconKey: 'healing_card_2_icon' as const,
    },
    {
      num: 3,
      titleKey: 'healing_card_3_title' as const,
      textKey: 'healing_card_3_text' as const,
      iconKey: 'healing_card_3_icon' as const,
    },
  ];

  return (
    <div className="space-y-6">
      <p className="text-[14.5px] text-[var(--muted)]">
        Controls the &quot;Healing, Not Just Treatment&quot; section directly below &quot;Where estimates come from&quot;. Avoid clinical outcome claims.
      </p>

      <div>
        <label htmlFor="healing-title" className={labelCls}>
          Section title (healing_section_title)
        </label>
        <input
          id="healing-title"
          type="text"
          maxLength={160}
          value={healingSection.healing_section_title}
          onChange={(e) =>
            updateHealing({ healing_section_title: e.target.value })
          }
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="healing-subtitle" className={labelCls}>
          Section subtitle (healing_section_subtitle) — {healingSection.healing_section_subtitle.length}/320
        </label>
        <textarea
          id="healing-subtitle"
          rows={3}
          maxLength={320}
          value={healingSection.healing_section_subtitle}
          onChange={(e) =>
            updateHealing({ healing_section_subtitle: e.target.value })
          }
          className={inputCls}
        />
      </div>

      <div className="rounded-[16px] border border-[var(--sand)] bg-[var(--bg)]/60 p-5 space-y-4">
        <h3 className="font-serif text-[20px] font-medium text-[var(--green)]">
          Optional banner image (healing_section_image)
        </h3>
        <p className="text-[13.5px] text-[var(--muted)]">
          If uploaded (e.g. Banyan tree, calm garden, or family having chai), shown as a wide banner above the 3 cards. If empty, the image area is hidden completely.
        </p>

        <div>
          <label htmlFor="healing-banner-alt" className={labelCls}>
            Banner alt text
          </label>
          <input
            id="healing-banner-alt"
            type="text"
            value={healingSection.healing_section_image.alt}
            onChange={(e) =>
              updateHealing({
                healing_section_image: {
                  ...healingSection.healing_section_image,
                  alt: e.target.value,
                },
              })
            }
            className={inputCls}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center min-h-[44px] px-5 py-2 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[14.5px] font-medium cursor-pointer">
            <span>{busy ? 'Uploading…' : 'Upload banner image (JPG, PNG, WebP)'}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleUploadBanner}
              className="sr-only"
            />
          </label>

          {healingSection.healing_section_image.url && (
            <button
              type="button"
              onClick={handleRemoveBanner}
              disabled={busy}
              className="min-h-[44px] px-4 py-2 rounded-full border border-[var(--sand)] bg-white text-[14px] text-[var(--ink)] hover:bg-[var(--sand)]/30 cursor-pointer"
            >
              Remove banner
            </button>
          )}
        </div>

        {status && (
          <p aria-live="polite" className="text-[14px] font-medium text-[var(--green)]">
            {status}
          </p>
        )}

        {healingSection.healing_section_image.url && (
          <div className="rounded-[14px] overflow-hidden border border-[var(--sand)] aspect-[21/8] max-h-[220px] max-w-[520px]">
            <img
              src={healingSection.healing_section_image.url}
              alt={healingSection.healing_section_image.alt}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      <div className="space-y-4">
        {cards.map((card) => {
          const currentIcon = healingSection[card.iconKey];
          const isPreset = CALM_HEALING_ICONS.some((opt) => opt.value === currentIcon);
          return (
            <div
              key={card.num}
              className="rounded-[16px] border border-[var(--sand)] bg-[var(--bg)]/50 p-5 space-y-4"
            >
              <h3 className="font-serif text-[19px] font-medium text-[var(--green)]">
                Card {card.num}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor={`healing-icon-${card.num}`} className={labelCls}>
                    Icon ({card.iconKey})
                  </label>
                  <select
                    id={`healing-icon-${card.num}`}
                    value={isPreset ? currentIcon : CALM_HEALING_ICONS[0].value}
                    onChange={(e) => updateHealing({ [card.iconKey]: e.target.value })}
                    className={inputCls}
                  >
                    {CALM_HEALING_ICONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor={`healing-title-${card.num}`} className={labelCls}>
                    Card title ({card.titleKey})
                  </label>
                  <input
                    id={`healing-title-${card.num}`}
                    type="text"
                    maxLength={120}
                    value={healingSection[card.titleKey]}
                    onChange={(e) => updateHealing({ [card.titleKey]: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor={`healing-text-${card.num}`} className={labelCls}>
                    Card text ({card.textKey})
                  </label>
                  <textarea
                    id={`healing-text-${card.num}`}
                    rows={2}
                    maxLength={320}
                    value={healingSection[card.textKey]}
                    onChange={(e) => updateHealing({ [card.textKey]: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
