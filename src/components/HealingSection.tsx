import { useState } from 'react';
import { publishedContent } from '../config/siteConfig';

export function HealingSection() {
  const [imgError, setImgError] = useState(false);
  const {
    healing_section_title,
    healing_section_subtitle,
    healing_section_image,
    healing_card_1_title,
    healing_card_1_text,
    healing_card_1_icon,
    healing_card_2_title,
    healing_card_2_text,
    healing_card_2_icon,
    healing_card_3_title,
    healing_card_3_text,
    healing_card_3_icon,
  } = publishedContent.healingSection;

  const hasBanner = Boolean(healing_section_image.url.trim()) && !imgError;

  const cards = [
    {
      id: 'healing-1',
      icon: healing_card_1_icon || '🌿',
      title: healing_card_1_title,
      text: healing_card_1_text,
    },
    {
      id: 'healing-2',
      icon: healing_card_2_icon || '👨‍👩‍👧',
      title: healing_card_2_title,
      text: healing_card_2_text,
    },
    {
      id: 'healing-3',
      icon: healing_card_3_icon || '💪',
      title: healing_card_3_title,
      text: healing_card_3_text,
    },
  ];

  return (
    <section
      id="healing"
      aria-labelledby="healing-heading"
      className="scroll-mt-20 border-b border-[var(--sand)]"
    >
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 md:py-[72px]">
        <div className="max-w-[680px] mx-auto text-center space-y-3.5">
          <h2
            id="healing-heading"
            className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--green)]"
          >
            {healing_section_title}
          </h2>

          <p className="text-[17px] md:text-[18px] leading-[1.6] text-[var(--muted)]">
            {healing_section_subtitle}
          </p>
        </div>

        {hasBanner && (
          <div className="mt-8 md:mt-10 rounded-[20px] overflow-hidden border border-[var(--sand)] bg-[var(--sand)]/35 aspect-[16/9] sm:aspect-[21/8] max-h-[340px] w-full">
            <img
              src={healing_section_image.url}
              alt={healing_section_image.alt || healing_section_title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <ul className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {cards.map((card) => (
            <li
              key={card.id}
              className="rounded-[20px] border border-[var(--sand)] bg-white p-6 md:p-7 flex flex-col gap-4"
            >
              <span
                aria-hidden="true"
                className="w-14 h-14 rounded-2xl bg-[var(--bg)] border border-[var(--sand)] inline-flex items-center justify-center text-[26px] leading-none shrink-0"
              >
                {card.icon}
              </span>

              <h3 className="font-serif font-medium text-[22px] leading-[1.25] text-[var(--ink)]">
                {card.title}
              </h3>

              <p className="text-[16px] leading-[1.6] text-[var(--muted)]">
                {card.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
