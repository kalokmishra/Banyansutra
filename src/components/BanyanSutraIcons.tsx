import type { SVGProps } from 'react';

export type JourneyIconKey =
  | 'estimate'
  | 'consult'
  | 'visa'
  | 'arrival'
  | 'advocacy'
  | 'recovery';

/**
 * BanyanSutra Brand Emblem:
 * Symmetrical fine-line banyan tree canopy with descending aerial roots in Deep Banyan Green (#14532D),
 * interwoven at the trunk and base with a single continuous flowing thread loop in Bengaluru Terracotta (#9A3412).
 */
export function BanyanSutraLogoMark({
  className = 'w-10 h-10',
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
      {/* Symmetrical Banyan Canopy (Deep Banyan Green #14532D) */}
      <path
        d="M8.5 20.5C6.5 18.2 7.5 14.2 10.8 13.5C11.4 9.8 14.8 7.5 18.2 8.4C19.6 6.2 24.4 6.2 25.8 8.4C29.2 7.5 32.6 9.8 33.2 13.5C36.5 14.2 37.5 18.2 35.5 20.5"
        stroke="#14532D"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner Canopy Arch & Branching Crown */}
      <path
        d="M12.5 18.5C15.2 16 18.6 15.2 22 15.2C25.4 15.2 28.8 16 31.5 18.5"
        stroke="#14532D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Central Trunk & Symmetrical Main Boughs */}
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
      {/* Descending Symmetrical Aerial Roots */}
      <path
        d="M11 19.8C10.8 24.2 10.6 28.2 10.2 32.5"
        stroke="#14532D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M15.8 18.8C15.5 23.2 15.2 27.6 15 33.2"
        stroke="#14532D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M28.2 18.8C28.5 23.2 28.8 27.6 29 33.2"
        stroke="#14532D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M33 19.8C33.2 24.2 33.4 28.2 33.8 32.5"
        stroke="#14532D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Continuous Flowing Sutra Thread Loop interwoven at trunk and base (Bengaluru Terracotta #9A3412) */}
      <path
        d="M6.5 34.8C10.5 34.8 13.8 31.2 18.2 28.6C20.5 27.2 23.5 27.2 25.8 28.6C30.2 31.2 33.5 34.8 37.5 34.8C39.2 34.8 39.2 37.5 36.2 37.8C30.4 38.4 26.2 35.6 22 33.4C17.8 35.6 13.6 38.4 7.8 37.8C4.8 37.5 4.8 34.8 6.5 34.8Z"
        stroke="#9A3412"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 1) Unedited Estimate: Itemized medical sheet with a verified checkmark seal.
 */
function UneditedEstimateIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <path
        d="M7 5.5C7 4.67 7.67 4 8.5 4H21.5L27 9.5V17.5"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 4V10H27"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 5.5V29.5C7 30.33 7.67 31 8.5 31H17.5"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Itemized billing lines */}
      <path
        d="M11.5 14H19.5M11.5 18.5H18M11.5 23H15.5"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Verified Checkmark Seal in Terracotta */}
      <circle
        cx="25.5"
        cy="25.5"
        r="6.5"
        stroke="#9A3412"
        strokeWidth="2"
      />
      <path
        d="M22.8 25.6L24.7 27.5L28.4 23.6"
        stroke="#9A3412"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 2) Surgeon Video Consult: Screen with doctor silhouette and stethoscope wave.
 */
function SurgeonConsultIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Monitor frame */}
      <rect
        x="4"
        y="6"
        width="28"
        height="19"
        rx="2.5"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stand */}
      <path
        d="M14 30H22M18 25V30"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Doctor silhouette inside screen */}
      <circle
        cx="13.5"
        cy="13"
        r="2.6"
        stroke="#14532D"
        strokeWidth="2"
      />
      <path
        d="M8.8 21.5C9.4 18.8 11.2 17.6 13.5 17.6C15.8 17.6 17.6 18.8 18.2 21.5"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Stethoscope / clinical pulse wave in Terracotta */}
      <path
        d="M19.8 16H21.8L23.2 12.8L25.2 19L26.8 16H28.5"
        stroke="#9A3412"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 3) Medical Visa & Invitation: Open passport with medical cross stamp and flight arc.
 */
function MedicalVisaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Open passport spread */}
      <path
        d="M4.5 14C7.5 12.8 13.5 12.8 18 14.8C22.5 12.8 28.5 12.8 31.5 14V29.5C28.5 28.3 22.5 28.3 18 30.3C13.5 28.3 7.5 28.3 4.5 29.5V14Z"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 14.8V30.3"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Left passport bio lines */}
      <path
        d="M8.5 19H14M8.5 23.2H13"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Medical Cross Stamp on right page in Terracotta */}
      <path
        d="M24.8 18.6V24.6M21.8 21.6H27.8"
        stroke="#9A3412"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Flight Arc over passport in Terracotta */}
      <path
        d="M8.5 9.8C13.2 5.4 22.2 5.2 27.5 9.2"
        stroke="#9A3412"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M25.2 6.2L27.9 9.3L24.2 10.1"
        stroke="#9A3412"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 4) Airport Arrival & Shelter: Sedan beneath a curved banyan canopy roof.
 */
function AirportArrivalIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Curved banyan canopy shelter arch */}
      <path
        d="M4.5 13.5C8.5 6.8 27.5 6.8 31.5 13.5"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Descending aerial root thread accent in Terracotta */}
      <path
        d="M8.5 10.5V16.5M27.5 10.5V16.5"
        stroke="#9A3412"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Sedan silhouette */}
      <path
        d="M9.5 22.5L12 17.5H24L26.5 22.5"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 22.5H29C29.8 22.5 30.5 23.2 30.5 24V27.5H5.5V24C5.5 23.2 6.2 22.5 7 22.5Z"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Wheels */}
      <circle cx="11.5" cy="28" r="2.2" stroke="#14532D" strokeWidth="2" fill="#FAF9F6" />
      <circle cx="24.5" cy="28" r="2.2" stroke="#14532D" strokeWidth="2" fill="#FAF9F6" />
    </svg>
  );
}

/**
 * 5) Beside-You Advocacy: Two clasped hands beside a heart shield.
 */
function BesideYouAdvocacyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Protective Shield */}
      <path
        d="M23.5 6.5L31 9.5V16.2C31 21.2 27.8 25.1 23.5 26.8C19.2 25.1 16 21.2 16 16.2V9.5L23.5 6.5Z"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Heart inside Shield in Terracotta */}
      <path
        d="M23.5 19.8C23.5 19.8 20.1 17.6 20.1 15.1C20.1 13.9 21 13.1 22.1 13.1C22.8 13.1 23.3 13.5 23.5 14C23.7 13.5 24.2 13.1 24.9 13.1C26 13.1 26.9 13.9 26.9 15.1C26.9 17.6 23.5 19.8 23.5 19.8Z"
        stroke="#9A3412"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Clasped Supportive Hands */}
      <path
        d="M4.5 25.5L9.5 21.5C10.8 20.5 12.6 20.6 13.8 21.6L16.5 24C17.4 24.8 17.4 26.1 16.5 26.9L13.5 29.5C12.3 30.5 10.5 30.6 9.2 29.6L4.5 26"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 25.2L15 27.2"
        stroke="#9A3412"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 6) Restorative Recovery Stay: Peaceful Bengaluru veranda home framed by a banyan leaf.
 */
function RestorativeRecoveryIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Peaceful Bengaluru Veranda Home */}
      <path
        d="M5 17.5L16 8.5L27 17.5"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Veranda pillars & floor */}
      <path
        d="M8.5 16V29.5M23.5 16V29.5M5.5 29.5H27"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arched veranda doorway */}
      <path
        d="M13 29.5V22.5C13 20.8 14.3 19.5 16 19.5C17.7 19.5 19 20.8 19 22.5V29.5"
        stroke="#14532D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Banyan Leaf framing right side in Terracotta */}
      <path
        d="M27.5 24.5C25.5 20.2 26.8 14.5 31.8 12.2C32.4 17.4 30.8 22.2 27.5 24.5Z"
        stroke="#9A3412"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 24.5L30.2 17.2"
        stroke="#9A3412"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function JourneyStepIcon({
  iconKey,
  className = 'w-9 h-9',
}: {
  iconKey: JourneyIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'estimate':
      return <UneditedEstimateIcon className={className} />;
    case 'consult':
      return <SurgeonConsultIcon className={className} />;
    case 'visa':
      return <MedicalVisaIcon className={className} />;
    case 'arrival':
      return <AirportArrivalIcon className={className} />;
    case 'advocacy':
      return <BesideYouAdvocacyIcon className={className} />;
    case 'recovery':
      return <RestorativeRecoveryIcon className={className} />;
  }
}
