import type { ReactNode } from 'react';
import type { Country } from '../data';

/** Small flag at text height. SVG only, so Windows does not fall back to letter pairs. */
export default function Flag({ code }: { code: Country | string }) {
  const body = FLAGS[code];
  if (!body) return null;
  return (
    <svg className="flag" viewBox="0 0 18 12" aria-hidden="true" focusable="false">
      {body}
    </svg>
  );
}

const FLAGS: Record<string, ReactNode> = {
  US: (
    <>
      <rect width="18" height="12" fill="#bf0a30" />
      <rect y="1.3" width="18" height="0.9" fill="#fff" />
      <rect y="3.1" width="18" height="0.9" fill="#fff" />
      <rect y="4.9" width="18" height="0.9" fill="#fff" />
      <rect y="6.7" width="18" height="0.9" fill="#fff" />
      <rect y="8.5" width="18" height="0.9" fill="#fff" />
      <rect y="10.3" width="18" height="0.9" fill="#fff" />
      <rect width="7.6" height="6.5" fill="#002868" />
    </>
  ),
  CN: (
    <>
      <rect width="18" height="12" fill="#de2910" />
      <polygon points="3.2,1.4 3.6,2.6 4.9,2.6 3.9,3.3 4.3,4.5 3.2,3.8 2.1,4.5 2.5,3.3 1.5,2.6 2.8,2.6" fill="#ffde00" />
    </>
  ),
  JP: (
    <>
      <rect width="18" height="12" fill="#fff" />
      <circle cx="9" cy="6" r="3.2" fill="#bc002d" />
    </>
  ),
  KR: (
    <>
      <rect width="18" height="12" fill="#fff" />
      <path d="M9 3.2a2.8 2.8 0 0 1 0 5.6 1.4 1.4 0 0 1 0-2.8 1.4 1.4 0 0 0 0-2.8z" fill="#cd2e3a" />
      <path d="M9 8.8a2.8 2.8 0 0 1 0-5.6 1.4 1.4 0 0 1 0 2.8 1.4 1.4 0 0 0 0 2.8z" fill="#0047a0" />
    </>
  ),
  BR: (
    <>
      <rect width="18" height="12" fill="#009c3b" />
      <polygon points="9,1.4 16.2,6 9,10.6 1.8,6" fill="#ffdf00" />
      <circle cx="9" cy="6" r="2.2" fill="#002776" />
    </>
  ),
  DE: (
    <>
      <rect width="18" height="4" fill="#000" />
      <rect y="4" width="18" height="4" fill="#dd0000" />
      <rect y="8" width="18" height="4" fill="#ffce00" />
    </>
  ),
  NL: (
    <>
      <rect width="18" height="4" fill="#ae1c28" />
      <rect y="4" width="18" height="4" fill="#fff" />
      <rect y="8" width="18" height="4" fill="#21468b" />
    </>
  ),
  CA: (
    <>
      <rect width="18" height="12" fill="#fff" />
      <rect width="4.5" height="12" fill="#ff0000" />
      <rect x="13.5" width="4.5" height="12" fill="#ff0000" />
      <polygon points="9,2.4 9.8,4.6 12.1,4.6 10.2,5.9 10.9,8.1 9,6.8 7.1,8.1 7.8,5.9 5.9,4.6 8.2,4.6" fill="#ff0000" />
    </>
  ),
  CH: (
    <>
      <rect width="18" height="12" fill="#ff0000" />
      <rect x="7.4" y="2.2" width="3.2" height="7.6" fill="#fff" />
      <rect x="5.2" y="4.4" width="7.6" height="3.2" fill="#fff" />
    </>
  ),
  AT: (
    <>
      <rect width="18" height="4" fill="#ed2939" />
      <rect y="4" width="18" height="4" fill="#fff" />
      <rect y="8" width="18" height="4" fill="#ed2939" />
    </>
  ),
  GB: (
    <>
      <rect width="18" height="12" fill="#012169" />
      <path d="M0 0 L18 12 M18 0 L0 12" stroke="#fff" strokeWidth="2.4" />
      <path d="M0 0 L18 12 M18 0 L0 12" stroke="#c8102e" strokeWidth="1.2" />
      <rect x="7.2" width="3.6" height="12" fill="#fff" />
      <rect y="4.2" width="18" height="3.6" fill="#fff" />
      <rect x="7.8" width="2.4" height="12" fill="#c8102e" />
      <rect y="4.8" width="18" height="2.4" fill="#c8102e" />
    </>
  ),
  IT: (
    <>
      <rect width="6" height="12" fill="#009246" />
      <rect x="6" width="6" height="12" fill="#fff" />
      <rect x="12" width="6" height="12" fill="#ce2b37" />
    </>
  ),
  IM: (
    <>
      <rect width="18" height="12" fill="#cf142b" />
      <g fill="#f6d36b" transform="translate(9 6)">
        <path d="M0-3.1c1.1.2 1.8 1 1.8 2 0 .6-.4 1-.9 1-.6 0-1-.5-1-1.1 0-.6.3-1.2.1-1.9z" />
        <path d="M2.7 1.5c-.4 1-1.3 1.7-2.3 1.8-.6.1-1-.3-.9-.8.1-.6.7-.8 1.2-1 .7-.3 1.3-.8 2-1.5z" />
        <path d="M-2.7 1.5c.4 1 1.3 1.7 2.3 1.8.6.1 1-.3.9-.8-.1-.6-.7-.8-1.2-1-.7-.3-1.3-.8-2-1.5z" />
      </g>
    </>
  ),
};
