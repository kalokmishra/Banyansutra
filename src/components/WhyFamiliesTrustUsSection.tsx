const TRUST_POINTS = [
  {
    number: '1',
    title: 'Approved hospitals only',
    description:
      'We request estimates only from NABH / JCI-approved hospitals in Bengaluru.',
  },
  {
    number: '2',
    title: 'Talk to surgeon first',
    description: 'Video call with surgeon before you book a flight.',
  },
  {
    number: '3',
    title: 'Written estimate from hospital',
    description: 'No hidden charges. You pay hospital directly.',
  },
  {
    number: '4',
    title: 'One person with you',
    description:
      'I am with you from airport to leaving hospital, if you choose Banyan Presence.',
  },
];

export function WhyFamiliesTrustUsSection() {
  return (
    <section
      id="why-families-trust-us"
      aria-labelledby="why-trust-heading"
      className="scroll-mt-20 border-b border-[var(--sand)]"
    >
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-10 md:py-14">
        <div className="rounded-[20px] border border-[var(--sand)] bg-white p-6 sm:p-8 md:p-9">
          <h2
            id="why-trust-heading"
            className="font-serif font-medium text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.015em] text-[var(--green)]"
          >
            Why families trust us
          </h2>

          <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {TRUST_POINTS.map((point) => (
              <li
                key={point.number}
                className="flex items-start gap-3.5 rounded-[14px] border border-[var(--sand)]/80 bg-[var(--bg)]/60 p-4 sm:p-5"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--green)] text-white font-mono text-[13px] font-medium shrink-0 mt-0.5">
                  {point.number}
                </span>
                <p className="text-[15.5px] leading-[1.55] text-[var(--ink)]">
                  <span className="font-semibold text-[var(--green)]">{point.title}</span>
                  {' — '}
                  <span className="text-[var(--muted)]">{point.description}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
