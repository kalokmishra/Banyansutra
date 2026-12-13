import type { ImgHTMLAttributes, SVGProps } from 'react';
import type { StepIconKey } from '../config/siteConfig';

/**
 * BanyanSutra Brand Emblem:
 * Fine-line banyan tree canopy with descending aerial roots in Deep Banyan Green (#14532D),
 * interwoven at the trunk and base with a continuous flowing terracotta sutra loop (#B5562F).
 */
export function BanyanSutraLogoMark({
  className = 'w-10 h-10',
  alt = '',
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src="/images/brand/banyansutra-emblem.png"
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      decoding="async"
      className={`object-contain select-none ${className}`}
      {...props}
    />
  );
}

/**
 * Subtle decorative banyan leaf and aerial roots linework for the hero background.
 */
export function BanyanBackgroundMotif({
  className = '',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M40 165C95 95 190 62 295 76C348 83 386 112 406 146"
        stroke="#14532D"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M115 112C108 188 104 268 98 362M186 84C182 172 176 266 172 378M268 82C274 166 280 258 286 356M336 102C342 172 348 242 356 320"
        stroke="#14532D"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="2 5"
      />
      <path
        d="M272 198C242 152 254 92 312 68C322 126 306 176 272 198Z"
        stroke="#14532D"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M272 198L302 108"
        stroke="#14532D"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M142 264C188 242 246 244 298 274C334 294 366 304 398 296"
        stroke="#B5562F"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

const STEP_ICON_PATHS: Record<StepIconKey, string> = {
  scans: '/images/icons/support.png',
  estimates: '/images/icons/estimates.png',
  surgeon: '/images/icons/surgeon.png',
};

export function StepIcon({
  icon,
  className = 'w-11 h-11',
}: {
  icon: StepIconKey;
  className?: string;
}) {
  if (icon === 'scans') {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`select-none ${className}`}
      >
        {/* Document outline with folded top-right corner */}
        <path
          d="M12 7H29L36 14V39C36 40.1046 35.1046 41 34 41H12C10.8954 41 10 40.1046 10 39V9C10 7.89543 10.8954 7 12 7Z"
          stroke="#14532D"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29 7V14H36"
          stroke="#14532D"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Medical scan film frame */}
        <rect
          x="15"
          y="16"
          width="16"
          height="11"
          rx="2"
          stroke="#14532D"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle Bengaluru Terracotta medical scan accent */}
        <path
          d="M23 18.8V24.2M20.3 21.5H25.7"
          stroke="#9A3412"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Itemized report lines */}
        <path
          d="M15 32H16.5"
          stroke="#9A3412"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M20 32H31"
          stroke="#14532D"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M15 36H16.5"
          stroke="#9A3412"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M20 36H27.5"
          stroke="#14532D"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <img
      src={STEP_ICON_PATHS[icon]}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`object-contain select-none ${className}`}
    />
  );
}

export type JourneyAccentIconKey = 'visa' | 'arrival' | 'recovery';

const JOURNEY_ICON_PATHS: Record<JourneyAccentIconKey, string> = {
  visa: '/images/icons/visa.png',
  arrival: '/images/icons/arrival.png',
  recovery: '/images/icons/recovery.png',
};

export function JourneyAccentIcon({
  icon,
  className = 'w-8 h-8',
}: {
  icon: JourneyAccentIconKey;
  className?: string;
}) {
  return (
    <img
      src={JOURNEY_ICON_PATHS[icon]}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`object-contain select-none ${className}`}
    />
  );
}
