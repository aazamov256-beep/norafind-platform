import React from 'react';

const FLAKES = [
  { left: '3%', delay: '0s', duration: '9s', size: 'text-xs', opacity: 'opacity-45' },
  { left: '9%', delay: '1.8s', duration: '11s', size: 'text-sm', opacity: 'opacity-30' },
  { left: '16%', delay: '0.6s', duration: '8.5s', size: 'text-[10px]', opacity: 'opacity-55' },
  { left: '23%', delay: '3.2s', duration: '12s', size: 'text-base', opacity: 'opacity-25' },
  { left: '31%', delay: '1.2s', duration: '9.5s', size: 'text-xs', opacity: 'opacity-45' },
  { left: '39%', delay: '2.7s', duration: '10.5s', size: 'text-sm', opacity: 'opacity-35' },
  { left: '47%', delay: '0.4s', duration: '8.8s', size: 'text-xs', opacity: 'opacity-50' },
  { left: '54%', delay: '2.1s', duration: '11.5s', size: 'text-[11px]', opacity: 'opacity-40' },
  { left: '62%', delay: '1.4s', duration: '9.2s', size: 'text-sm', opacity: 'opacity-30' },
  { left: '70%', delay: '3.8s', duration: '10s', size: 'text-xs', opacity: 'opacity-45' },
  { left: '78%', delay: '0.9s', duration: '8.4s', size: 'text-[10px]', opacity: 'opacity-55' },
  { left: '85%', delay: '2.4s', duration: '11s', size: 'text-sm', opacity: 'opacity-35' },
  { left: '92%', delay: '1.6s', duration: '9.8s', size: 'text-xs', opacity: 'opacity-45' },
  { left: '97%', delay: '3.1s', duration: '10.2s', size: 'text-[11px]', opacity: 'opacity-40' },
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
          className={`snow-flake absolute -top-6 ${
            i % 3 === 0 ? 'text-amber-200' : 'text-white'
          } ${f.size} ${f.opacity}`}
        >
          {i % 4 === 0 ? '✦' : '❄'}
        </span>
      ))}
    </div>
  );
};
