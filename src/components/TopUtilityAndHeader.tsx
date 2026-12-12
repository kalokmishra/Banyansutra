import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BanyanSutraLogoMark } from './BanyanSutraIcons';

interface TopUtilityAndHeaderProps {
  onRequestEstimateClick: () => void;
}

export function TopUtilityAndHeader({ onRequestEstimateClick }: TopUtilityAndHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Thin Top Utility Bar in Deep Banyan Green */}
      <div className="bg-[#14532D] text-white border-b border-[#0F3F22]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-2 flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] tracking-[0.05em] leading-snug text-white/95">
            {siteConfig.brand.utilityBarText}
          </p>
          <span className="hidden lg:inline-block font-mono text-[11px] tracking-[0.03em] text-white/80 whitespace-nowrap shrink-0">
            {siteConfig.brand.deskHours}
          </span>
        </div>
      </div>

      {/* Main Editorial Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E2DC]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Brand Lockup: Custom Inline SVG BanyanSutra Emblem + Serif Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-[4px]"
          >
            <BanyanSutraLogoMark className="w-10 h-10 shrink-0" />
            <div className="flex flex-col justify-center">
              <span className="font-serif text-[23px] sm:text-[25px] font-medium leading-none tracking-[-0.02em] text-[#111827] whitespace-nowrap">
                {siteConfig.brand.name}
              </span>
              <span className="text-[11px] font-medium text-[#4B5563] mt-1 leading-none whitespace-nowrap">
                {siteConfig.brand.subLabel}
              </span>
            </div>
          </a>

          {/* Primary Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#4B5563]"
          >
            {siteConfig.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#111827] underline-offset-4 hover:underline decoration-[#9A3412]/45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-[2px]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Primary Header Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onRequestEstimateClick}
              className="hidden sm:inline-flex items-center justify-center bg-[#14532D] hover:bg-[#0F3F22] text-white text-[13px] font-medium px-4 py-2.5 rounded-[6px] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
            >
              Request Estimates
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#111827] border border-[#E5E2DC] bg-white rounded-[6px] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E5E2DC] bg-[#FFFFFF]">
            <nav className="max-w-[1240px] mx-auto px-5 py-4 flex flex-col divide-y divide-[#E5E2DC]">
              {siteConfig.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="py-3 text-[15px] font-medium text-[#111827] hover:text-[#14532D] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onRequestEstimateClick();
                  }}
                  className="w-full bg-[#14532D] hover:bg-[#0F3F22] text-white text-[14px] font-medium px-4 py-3 rounded-[6px] transition-colors cursor-pointer"
                >
                  Request Unedited Estimates
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
