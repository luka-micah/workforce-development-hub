import { useState } from 'react';
import { BRAND_IDENTITY } from '../data/brochureContent';

const LOGO_URL = '/assets/aistudio/logo_86c2e611.jpeg';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-10 sm:h-11' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="font-display text-base font-bold tracking-tight text-[#0E2949] whitespace-nowrap">
        {BRAND_IDENTITY.wordmark}
      </span>
    );
  }

  return (
    <span
      className={`relative block aspect-[2.95/1] shrink-0 overflow-hidden ${className}`}
    >
      <img
        src={LOGO_URL}
        alt={BRAND_IDENTITY.legalName}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="pointer-events-none absolute max-w-none mix-blend-multiply select-none"
        style={{
          width: '127.8%',
          height: '212.4%',
          left: '-13.9%',
          top: '-56.2%',
        }}
      />
    </span>
  );
}
