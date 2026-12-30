import React from 'react';

const FLAKES = [
  { left: '5%', delay: '0s', duration: '9s', size: 'text-xs', opacity: 'opacity-40' },
  { left: '14%', delay: '2s', duration: '11s', size: 'text-sm', opacity: 'opacity-30' },
  { left: '24%', delay: '1s', duration: '8s', size: 'text-[10px]', opacity: 'opacity-50' },
  { left: '35%', delay: '3.5s', duration: '12s', size: 'text-sm', opacity: 'opacity-25' },
  { left: '47%', delay: '0.5s', duration: '10s', size: 'text-xs', opacity: 'opacity-45' },
  { left: '58%', delay: '2.5s', duration: '9.5s', size: 'text-[11px]', opacity: 'opacity-35' },
  { left: '68%', delay: '1.5s', duration: '11.5s', size: 'text-sm', opacity: 'opacity-30' },
  { left: '79%', delay: '4s', duration: '8.5s', size: 'text-xs', opacity: 'opacity-45' },
  { left: '88%', delay: '0.8s', duration: '10.5s', size: 'text-xs', opacity: 'opacity-35' },
  { left: '95%', delay: '3s', duration: '9s', size: 'text-[10px]', opacity: 'opacity-50' },
];

export const Snowfall: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {FLAKES.map((f, i) => (
        <span
          key={i}
          style={{
            left: f.left,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
          className={`snow-flake absolute -top-6 text-amber-100 ${f.size} ${f.opacity}`}
        >
          ❄
        </span>
      ))}
    </div>
  );
};
