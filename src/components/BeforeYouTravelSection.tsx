export function BeforeYouTravelSection() {
  return (
    <section
      id="before-you-travel"
      aria-labelledby="before-you-travel-heading"
      className="scroll-mt-20 border-b border-[var(--sand)]"
    >
      <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 md:py-[72px]">
        <div className="max-w-[820px] mx-auto space-y-6">
          <h2
            id="before-you-travel-heading"
            className="font-serif font-medium text-[30px] md:text-[40px] leading-[1.18] tracking-[-0.015em] text-[var(--green)]"
          >
            Before you travel checklist
          </h2>

          <div className="space-y-4">
            <div className="rounded-[20px] border border-[var(--sand)] bg-white p-6 md:p-7 space-y-3">
              <h3 className="font-serif font-medium text-[21px] md:text-[23px] leading-[1.25] text-[var(--green)]">
                If something goes wrong after treatment
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-[var(--ink)]">
                We help you go back to hospital. We help you contact your travel insurance. We send
                your family a WhatsApp update every day until you are stable. We are not doctors.
                Treatment is by the hospital.
              </p>
              <p className="text-[15.5px] leading-[1.6] text-[var(--muted)]">
                Please take travel + medical insurance that covers treatment in India. Without
                insurance, extra hospital days are paid by you to the hospital directly.
              </p>
              <p className="text-[15.5px] leading-[1.6] text-[var(--muted)]">
                Visa depends on current government rules. Flight and insurance are booked by you. We
                help with papers.
              </p>
            </div>

            <div className="rounded-[20px] border border-[var(--sand)] bg-white p-6 md:p-7 space-y-2.5">
              <h3 className="font-serif font-medium text-[21px] md:text-[23px] leading-[1.25] text-[var(--green)]">
                What if hospital says I cannot have surgery?
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-[var(--ink)]">
                We will share the hospital&apos;s reason in writing. We do not push you to travel.
                If you want, we can ask a second hospital for an opinion.
              </p>
            </div>

            <div className="rounded-[20px] border border-[var(--sand)] bg-white p-6 md:p-7 space-y-2.5">
              <h3 className="font-serif font-medium text-[21px] md:text-[23px] leading-[1.25] text-[var(--green)]">
                After you go home
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-[var(--ink)]">
                After you go home, we help you share your hospital papers with your physio at home.
                Hospital gives hospital papers after treatment + physio plan + X-ray after surgery
                in English, for your physio at home.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
