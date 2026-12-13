import { describe, expect, it } from 'vitest';
import {
  computeCostPercentageRange,
  DEFAULT_HEALING_SECTION,
  DEFAULT_HERO,
  DEFAULT_HOSPITAL_TRUST,
  DEFAULT_MEET_ALOK,
  DEFAULT_PRICING,
  DEFAULT_START_FORM,
  DEFAULT_STEP_4,
  getCostWarnings,
  hasDisplayableCostNumbers,
  isPlaceholderWhatsApp,
  isValidPublishedCost,
  renderWhatsAppPrefillMessage,
  siteContentSchema,
  validateForPublish,
  type SiteContent,
} from '../src/lib/contentSchema';
import { buildWhatsAppLink, DEFAULT_CONTENT } from '../src/config/siteConfig';
import { fetchPublishedContent } from '../scripts/fetch-content.mjs';

function makeValidPublishableContent(): SiteContent {
  return {
    ...DEFAULT_CONTENT,
    cost: {
      ...DEFAULT_CONTENT.cost,
      usLow: 30000,
      usHigh: 50000,
      usSourceName: 'Hospital Transparency Benchmark',
      usSourceUrl: 'https://example.org/us-benchmark',
      usDate: '2026-06-01',
      bengaluruLow: 3000,
      bengaluruHigh: 5500,
      bengaluruSourceName: 'Bengaluru Billing Desk Survey',
      bengaluruSourceUrl: 'https://example.org/blr-benchmark',
      bengaluruDate: '2026-06-01',
      fxRate: 84,
      fxSource: 'Reserve Bank of India',
      fxDate: '2026-06-01',
      flightsLow: 1500,
      flightsHigh: 2400,
      flightsOrigin: 'Nairobi / London',
      flightsDate: '2026-06-01',
      writtenPricingConfirmed: true,
    },
    accreditation: {
      entries: [
        {
          id: 'h1',
          displayName: 'Hospital A',
          accreditor: 'NABH',
          accreditationNumber: 'H-2024-001',
          area: 'South Bengaluru',
          dateVerified: '2026-06-01',
          publicListUrl: 'https://www.nabh.co/frmViewAccreditedHosp.aspx',
        },
      ],
    },
    benchmarkDetails: {
      cases: [
        {
          id: 'c1',
          label: 'Option A',
          hospitalAndSurgeonFeeUsd: 4800,
          implantAndProtocol: 'FDA-approved cruciate-retaining knee implant',
          inpatientNights: '4 nights private single room',
          exclusions: 'Extra ICU nights, pre-existing cardiac workups',
        },
      ],
    },
    faq: {
      lastReviewed: '2026-06-01',
      items: DEFAULT_CONTENT.faq.items.map((item) => ({
        ...item,
        lastReviewed: '2026-06-01',
      })),
    },
    ownerNote: {
      show: true,
      text: 'Write from anywhere and I will explain the next step in plain language.',
    },
  };
}

describe('Cost percentage range calculation', () => {
  it('computes rounded low and high ratios from ranges', () => {
    const valid = makeValidPublishableContent();
    const res = computeCostPercentageRange(valid.cost);
    // low = 3000 / 50000 = 6%, high = 5500 / 30000 = 18.33% -> 18%
    expect(res).not.toBeNull();
    expect(res?.lowPercent).toBe(6);
    expect(res?.highPercent).toBe(18);
    expect(res?.sentence).toBe(
      'Treatment in Bengaluru usually costs much less than in the US or UK. Here are simple examples.'
    );
  });

  it('handles equal low and high boundary values', () => {
    const valid = makeValidPublishableContent();
    valid.cost.usLow = 40000;
    valid.cost.usHigh = 40000;
    valid.cost.bengaluruLow = 5000;
    valid.cost.bengaluruHigh = 5000;
    const res = computeCostPercentageRange(valid.cost);
    expect(res?.lowPercent).toBe(13);
    expect(res?.highPercent).toBe(13);
  });

  it('displays price estimates summary when numbers exist without citations, and returns null when numbers are missing', () => {
    expect(hasDisplayableCostNumbers(DEFAULT_CONTENT.cost)).toBe(true);
    expect(isValidPublishedCost(DEFAULT_CONTENT.cost)).toBe(false);
    expect(computeCostPercentageRange(DEFAULT_CONTENT.cost)?.lowPercent).toBe(6);
    expect(computeCostPercentageRange(DEFAULT_CONTENT.cost)?.highPercent).toBe(18);

    const missingNumbers = { ...DEFAULT_CONTENT.cost, usLow: null, usHigh: null };
    expect(hasDisplayableCostNumbers(missingNumbers)).toBe(false);
    expect(computeCostPercentageRange(missingNumbers)).toBeNull();
  });
});

describe('Zod schemas and publish validation', () => {
  it('accepts valid complete publishable content', () => {
    const doc = makeValidPublishableContent();
    expect(siteContentSchema.safeParse(doc).success).toBe(true);
    expect(validateForPublish(doc)).toEqual({ valid: true, errors: [] });
  });

  it('allows publishing price estimates without confirmed sources or FX rate', () => {
    expect(validateForPublish(DEFAULT_CONTENT)).toEqual({ valid: true, errors: [] });
  });

  it('backfills defaults when parsing legacy KV records without new hero, meetAlok, startForm, step4, hospitalTrust, or healingSection fields', async () => {
    const legacyRecord = {
      ...DEFAULT_CONTENT,
      hero: {
        eyebrow: DEFAULT_HERO.eyebrow,
        heading: DEFAULT_HERO.heading,
        subline: DEFAULT_HERO.subline,
      },
    } as Record<string, unknown>;
    delete legacyRecord.meetAlok;
    delete legacyRecord.startForm;
    delete legacyRecord.step4;
    delete legacyRecord.hospitalTrust;
    delete legacyRecord.healingSection;
    delete legacyRecord.pricing;

    const parsed = siteContentSchema.safeParse(legacyRecord);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.hero.hero_brand_line).toBe(
        'BanyanSutra — Treatment in India, Planned For You'
      );
      expect(parsed.data.hero.hero_healing_line).toBe(DEFAULT_HERO.hero_healing_line);
      expect(parsed.data.hero.hero_subtext).toBe(DEFAULT_HERO.hero_subtext);
      expect(parsed.data.hero.hero_no_fee_line).toBe(DEFAULT_HERO.hero_no_fee_line);
      expect(parsed.data.hero.hero_hospital_line).toBe(DEFAULT_HERO.hero_hospital_line);
      expect(parsed.data.cost.cost_section_title).toBe('What it costs your family');
      expect(parsed.data.cost.cost_section_subtitle).toBe(
        'Treatment in Bengaluru usually costs much less than in the US or UK. Here are simple examples.'
      );
      expect(parsed.data.meetAlok.alok_headline).toBe(DEFAULT_MEET_ALOK.alok_headline);
      expect(parsed.data.startForm.form_title).toBe(DEFAULT_START_FORM.form_title);
      expect(parsed.data.startForm.form_treatment_label).toBe('What treatment do you need?');
      expect(parsed.data.startForm.form_phone_placeholder).toBe(
        'e.g. +254 700 000 000 (Kenya) or +44 7700 900123 (UK)'
      );
      expect(parsed.data.startForm.whatsapp_prefill_presence).toBe(
        DEFAULT_START_FORM.whatsapp_prefill_presence
      );
      expect(parsed.data.step4.step4_title).toBe('Arrive, heal, and fly home with support');
      expect(parsed.data.step4.step4_items).toEqual(DEFAULT_STEP_4.step4_items);
      expect(parsed.data.hospitalTrust.hospital_section_title).toBe(
        DEFAULT_HOSPITAL_TRUST.hospital_section_title
      );
      expect(parsed.data.hospitalTrust.hospital_logos).toEqual([]);
      expect(parsed.data.healingSection.healing_section_title).toBe(
        DEFAULT_HEALING_SECTION.healing_section_title
      );
      expect(parsed.data.healingSection.healing_section_image.url).toBe('');
      expect(parsed.data.pricing.pricing_card1_title).toBe(DEFAULT_PRICING.pricing_card1_title);
      expect(parsed.data.pricing.pricing_card2_title).toBe(DEFAULT_PRICING.pricing_card2_title);
      expect(parsed.data.pricing.presence_modal_title).toBe(DEFAULT_PRICING.presence_modal_title);
    }

    const fetched = await fetchPublishedContent({
      reader: async () => legacyRecord,
    });
    expect(fetched.source).toBe('store');
    expect((fetched.content as SiteContent).hero.hero_brand_line).toBe(
      'BanyanSutra — Treatment in India, Planned For You'
    );
    expect((fetched.content as SiteContent).step4.step4_items).toHaveLength(5);
    expect((fetched.content as SiteContent).hospitalTrust.hospital_logos).toEqual([]);
    expect((fetched.content as SiteContent).healingSection.healing_card_1_icon).toBe('🌿');
    expect((fetched.content as SiteContent).pricing.pricing_card2_items).toHaveLength(7);
    expect((fetched.content as SiteContent).startForm.whatsapp_prefill_presence).toContain(
      'Banyan Presence'
    );
  });

  it('rejects invalid step4 bullet count or unsafe hospital logo URLs', () => {
    const badStep4 = makeValidPublishableContent();
    badStep4.step4 = {
      ...badStep4.step4,
      step4_items: ['Only one item'],
    };
    expect(siteContentSchema.safeParse(badStep4).success).toBe(false);

    const badLogo = makeValidPublishableContent();
    badLogo.hospitalTrust = {
      ...badLogo.hospitalTrust,
      hospital_logos: [{ id: 'l1', url: 'javascript:alert(1)', alt: 'Bad' }],
    };
    expect(siteContentSchema.safeParse(badLogo).success).toBe(false);
  });

  it('rejects low > high, non-integer dollars, and future dates', () => {
    const doc = makeValidPublishableContent();
    doc.cost.usLow = 60000;
    doc.cost.usHigh = 40000;
    expect(siteContentSchema.safeParse(doc).success).toBe(false);

    const decDoc = makeValidPublishableContent();
    decDoc.cost.bengaluruLow = 3500.5;
    expect(siteContentSchema.safeParse(decDoc).success).toBe(false);

    const futureDoc = makeValidPublishableContent();
    futureDoc.cost.usDate = '2099-01-01';
    expect(siteContentSchema.safeParse(futureDoc).success).toBe(false);
  });

  it('blocks publishing when exchange rate is outside 50-150 INR/USD', () => {
    const lowFx = makeValidPublishableContent();
    lowFx.cost.fxRate = 40;
    expect(validateForPublish(lowFx).valid).toBe(false);

    const highFx = makeValidPublishableContent();
    highFx.cost.fxRate = 180;
    expect(validateForPublish(highFx).valid).toBe(false);
  });

  it('emits warnings when US or Bengaluru figures fall outside typical bands', () => {
    const doc = makeValidPublishableContent();
    doc.cost.usLow = 2000;
    doc.cost.bengaluruHigh = 45000;
    const warnings = getCostWarnings(doc.cost);
    expect(warnings.length).toBeGreaterThanOrEqual(2);
  });

  it('rejects HTML or >400 chars in ownerNote and invalid WhatsApp numbers', () => {
    const htmlNote = makeValidPublishableContent();
    htmlNote.ownerNote.text = 'Hello <script>alert(1)</script>';
    expect(siteContentSchema.safeParse(htmlNote).success).toBe(false);

    const longNote = makeValidPublishableContent();
    longNote.ownerNote.text = 'a'.repeat(401);
    expect(siteContentSchema.safeParse(longNote).success).toBe(false);

    const badPhone = makeValidPublishableContent();
    badPhone.contact.whatsappNumber = '+91 78146';
    expect(siteContentSchema.safeParse(badPhone).success).toBe(false);

    expect(isPlaceholderWhatsApp(`91${'9'.repeat(10)}`)).toBe(true);
    expect(isPlaceholderWhatsApp('9999912345')).toBe(true);
    expect(isPlaceholderWhatsApp('917814681855')).toBe(false);
  });

  it('enforces Bengaluru area allowlist and verified date on accreditation entries', () => {
    const badArea = makeValidPublishableContent();
    // @ts-expect-error testing invalid street locality
    badArea.accreditation.entries[0].area = 'MG Road';
    expect(siteContentSchema.safeParse(badArea).success).toBe(false);

    const missingDate = makeValidPublishableContent();
    missingDate.accreditation.entries[0].dateVerified = '';
    expect(validateForPublish(missingDate).valid).toBe(false);
  });
});

describe('WhatsApp link builder & build-time fallback', () => {
  it('interpolates [Procedure] and [number] into the pre-filled WhatsApp template', () => {
    const msg = renderWhatsAppPrefillMessage(
      DEFAULT_START_FORM.whatsapp_prefill_template,
      'Total knee replacement',
      '+44 7700 900123'
    );
    expect(msg).toBe(
      'Hi Alok, I want estimates for Total knee replacement. My WhatsApp is +44 7700 900123. Could you also tell me: 1) Where are you writing from? 2) How many family members will travel? 3) Preferred timeline?'
    );
  });

  it('encodes WhatsApp messages cleanly', () => {
    const url = buildWhatsAppLink("Hello Alok, I'd like to send my scans & reports.", '917814681855');
    expect(url).toBe(
      "https://wa.me/917814681855?text=Hello%20Alok%2C%20I'd%20like%20to%20send%20my%20scans%20%26%20reports."
    );
  });

  it('falls back to safe price estimate defaults when store is unreachable', async () => {
    const { content, source } = await fetchPublishedContent({
      reader: async () => {
        throw new Error('ECONNREFUSED');
      },
    });
    expect(source).toBe('defaults');
    expect(hasDisplayableCostNumbers(content.cost as SiteContent['cost'])).toBe(true);
    expect(isValidPublishedCost(content.cost as SiteContent['cost'])).toBe(false);
    expect(computeCostPercentageRange(content.cost as SiteContent['cost'])?.lowPercent).toBe(6);
  });
});
