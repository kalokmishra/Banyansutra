import type { SVGProps } from 'react';
import type { StepIconKey } from '../config/siteConfig';

/**
 * BanyanSutra Brand Emblem:
 * Symmetrical fine-line banyan tree canopy with descending aerial roots in Deep Banyan Green (#14532D),
 * interwoven at the trunk and base with a continuous flowing thread loop in terracotta (#B5562F).
 */
export function BanyanSutraLogoMark({
  className = 'w-9 h-9',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M8.5 20.5C6.5 18.2 7.5 14.2 10.8 13.5C11.4 9.8 14.8 7.5 18.2 8.4C19.6 6.2 24.4 6.2 25.8 8.4C29.2 7.5 32.6 9.8 33.2 13.5C36.5 14.2 37.5 18.2 35.5 20.5"
        stroke="#14532D"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 18.5C15.2 16 18.6 15.2 22 15.2C25.4 15.2 28.8 16 31.5 18.5"
        stroke="#14532D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M22 15.2V34.5"
        stroke="#14532D"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      <path
        d="M22 22.5L16.5 17.5M22 22.5L27.5 17.5"
        stroke="#14532D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M11 19.8C10.8 24.2 10.6 28.2 10.2 32.5M15.8 18.8C15.5 23.2 15.2 27.6 15 33.2M28.2 18.8C28.5 23.2 28.8 27.6 29 33.2M33 19.8C33.2 24.2 33.4 28.2 33.8 32.5"
        stroke="#14532D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M6.5 34.8C10.5 34.8 13.8 31.2 18.2 28.6C20.5 27.2 23.5 27.2 25.8 28.6C30.2 31.2 33.5 34.8 37.5 34.8C39.2 34.8 39.2 37.5 36.2 37.8C30.4 38.4 26.2 35.6 22 33.4C17.8 35.6 13.6 38.4 7.8 37.8C4.8 37.5 4.8 34.8 6.5 34.8Z"
        stroke="#B5562F"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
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

function SendScansIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <rect x="6" y="5" width="18" height="24" rx="3" stroke="#14532D" strokeWidth="1.9" />
      <path d="M10.5 13H19.5M10.5 17.5H17.5M10.5 22H15" stroke="#14532D" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="25.5" cy="24.5" r="6" fill="#FAF9F6" stroke="#B5562F" strokeWidth="1.9" />
      <path d="M23.5 24.5H27.5M26 22.5L28 24.5L26 26.5" stroke="#B5562F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WrittenEstimatesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path
        d="M7 6.5C7 5.67 7.67 5 8.5 5H21L26.5 10.5V17.5"
        stroke="#14532D"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M20.5 5V11H26.5" stroke="#14532D" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 6.5V29.5C7 30.33 7.67 31 8.5 31H17" stroke="#14532D" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M11 15H19M11 19.5H17.5M11 24H15" stroke="#14532D" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="25.5" cy="25.5" r="6" stroke="#B5562F" strokeWidth="1.9" />
      <path d="M23 25.6L24.8 27.4L28.2 23.7" stroke="#B5562F" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SurgeonCallIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <rect x="4.5" y="6.5" width="27" height="18.5" rx="3" stroke="#14532D" strokeWidth="1.9" />
      <path d="M14 29.5H22M18 25V29.5" stroke="#14532D" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="13.5" cy="13.5" r="2.5" stroke="#14532D" strokeWidth="1.8" />
      <path d="M9 21.5C9.6 19 11.3 17.8 13.5 17.8C15.7 17.8 17.4 19 18 21.5" stroke="#14532D" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20.5 16H22.2L23.5 13L25.2 19L26.7 16H28.5" stroke="#B5562F" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StepIcon({
  icon,
  className = 'w-9 h-9',
}: {
  icon: StepIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'scans':
      return <SendScansIcon className={className} />;
    case 'estimates':
      return <WrittenEstimatesIcon className={className} />;
    case 'surgeon':
      return <SurgeonCallIcon className={className} />;
  }
}
