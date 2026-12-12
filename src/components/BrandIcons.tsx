import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/** Authentic WhatsApp vector emblem */
export function WhatsAppMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20.5 11.8a8.5 8.5 0 0 1-12.56 7.46L3.5 20.5l1.28-4.3A8.5 8.5 0 1 1 20.5 11.8Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 8.7c-.22-.48-.44-.49-.66-.5h-.56c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.06 3.3 5.1 4.49 2.52.99 3.04.8 3.59.75.55-.05 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.35-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.62-.92-2.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Precision 1.25px architectural handset */
export function HairlinePhone(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6.2 3.75h3.1l1.45 4.1-2.1 1.55a12.4 12.4 0 0 0 5.95 5.95l1.55-2.1 4.1 1.45v3.1c0 1.08-.88 1.95-1.96 1.95C10.55 19.75 4.25 13.45 4.25 5.7c0-1.08.87-1.95 1.95-1.95Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/** Precision 1.25px architectural envelope */
export function HairlineMail(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="5.5" width="18" height="13" stroke="currentColor" strokeWidth="1.25" />
      <path d="M3.5 6.2 12 12.8l8.5-6.6" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

/** Precision architectural location marker */
export function HairlineLocation(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 20.5s6.5-5.6 6.5-10.75a6.5 6.5 0 1 0-13 0C5.5 14.9 12 20.5 12 20.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="12" cy="9.75" r="2" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

/** Elongated Swiss editorial right arrow */
export function HairlineArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3 10h13.5m0 0-4.5-4.5M16.5 10 12 14.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Elongated Swiss editorial left arrow */
export function HairlineArrowLeft(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M17 10H3.5m0 0L8 5.5M3.5 10 8 14.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Elongated Swiss diagonal north-east arrow */
export function HairlineArrowDiag(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5.5 14.5 14.5 5.5m0 0H7.5m7 0v7"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Minimalist editorial search lens */
export function HairlineSearch(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <circle cx="8.75" cy="8.75" r="5.5" stroke="currentColor" strokeWidth="1.25" />
      <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
    </svg>
  );
}

/** Asymmetric architectural 2-line menu icon */
export function HairlineMenu(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4 8.5h16M9 15.5h11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

/** Razor-thin architectural close cross */
export function HairlineClose(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
    </svg>
  );
}

/** Precision compass dial mark for UAE Readiness Check */
export function HairlineCompass(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="m15.4 8.6-2.2 4.6-4.6 2.2 2.2-4.6 4.6-2.2Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/** Architectural plus/minus toggle for disclosures */
export function HairlineToggle({ open, className }: { open: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={className}>
      <path d="M3 9h12" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
      <path
        d="M9 3v12"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        className={`origin-center transition-transform duration-200 ${open ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100'}`}
      />
    </svg>
  );
}

/** Minimalist circular reset stroke */
export function HairlineReset(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.5 10a5.5 5.5 0 1 0 1.4-3.7L4 8m0-3.5V8h3.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}
