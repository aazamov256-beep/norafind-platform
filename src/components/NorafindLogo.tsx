import React from 'react';

interface NorafindLogoProps {
  variant?: 'icon' | 'full';
  className?: string;
}

export const NorafindLogo: React.FC<NorafindLogoProps> = ({
  variant = 'full',
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Circular emblem matching uploaded NORAFIND logo */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-11 w-11 shrink-0"
        aria-label="NORAFIND Logo"
      >
        <circle cx="60" cy="60" r="56" fill="#FFFFFF" stroke="#20804B" strokeWidth="4.5" />
        {/* Handle collar & grip */}
        <path d="M77 75 L84 82" stroke="#E2A42E" strokeWidth="7" strokeLinecap="round" />
        <path d="M84 82 L96 94" stroke="#20804B" strokeWidth="10" strokeLinecap="round" />
        {/* Lens */}
        <circle cx="57" cy="55" r="26" fill="#FFFFFF" stroke="#20804B" strokeWidth="5" />
        {/* Inner top-left reflection arc */}
        <path
          d="M40 48 A20 20 0 0 1 58 36"
          stroke="#7EC4EB"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Location pin */}
        <path
          d="M57 38 C48.5 38 42 44.5 42 53 C42 63.5 57 74 57 74 C57 74 72 63.5 72 53 C72 44.5 65.5 38 57 38 Z"
          fill="#E2A42E"
        />
        <path
          d="M57 42 C51 42 46 47 46 53 C46 61 57 71 57 71 C57 71 68 61 68 53 C68 47 63 42 57 42 Z"
          fill="#20804B"
        />
        <circle cx="57" cy="52" r="7.5" fill="#7EC4EB" />
        <circle cx="57" cy="52" r="3.5" fill="#FFFFFF" />
        {/* Sweeping light-blue orbital swoosh */}
        <path
          d="M31 61 C36 69 53 64 78 40 C61 56 42 64 35 56 C33 54 32 52 33 49 C29 53 28 58 31 61 Z"
          fill="#7EC4EB"
        />
      </svg>

      {variant === 'full' && (
        <div className="leading-none">
          <div className="font-display text-xl font-extrabold tracking-tight">
            <span className="text-[#0C2340]">NORA</span>
            <span className="text-[#20804B]">FIND</span>
          </div>
          <div className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#20804B]">
            TRAVEL AGENCY FINDER
          </div>
        </div>
      )}
    </div>
  );
};
