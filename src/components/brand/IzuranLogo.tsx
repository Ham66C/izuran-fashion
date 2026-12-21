import React from 'react';
import { cn } from '@/lib/utils';

interface IzuranLogoProps {
  className?: string;
  showSubtext?: boolean;
  variant?: 'dark' | 'light';
  compact?: boolean;
}

/**
 * Original minimalist Amazigh geometric emblem (inspired by Atlas lozenge & Yaz axis)
 * engineered for woven neck labels, brass hangtags, packaging, and digital branding.
 */
export const IzuranMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn('w-8 h-8', className)}
    aria-hidden="true"
  >
    {/* Outer stepped architectural diamond */}
    <path
      d="M20 2.5L36.5 20L20 37.5L3.5 20L20 2.5Z"
      stroke="currentColor"
      strokeWidth="1.35"
    />
    {/* Inner lozenge */}
    <path
      d="M20 9.5L29.5 20L20 30.5L10.5 20L20 9.5Z"
      stroke="currentColor"
      strokeWidth="1.15"
    />
    {/* Central Yaz-inspired vertical spine & horizontal balance */}
    <path
      d="M20 6V34M13.5 20H26.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="square"
    />
    {/* Center terracotta / accent diamond core */}
    <path d="M20 16.5L23.5 20L20 23.5L16.5 20L20 16.5Z" fill="#A84D32" />
  </svg>
);

export const IzuranLogo: React.FC<IzuranLogoProps> = ({
  className,
  showSubtext = false,
  variant = 'dark',
  compact = false,
}) => {
  const colorClass = variant === 'light' ? 'text-cream' : 'text-charcoal';
  const mutedClass = variant === 'light' ? 'text-jute-light/80' : 'text-charcoal-muted';

  return (
    <div className={cn('inline-flex items-center gap-3 select-none', colorClass, className)}>
      <IzuranMark className={compact ? 'w-7 h-7' : 'w-9 h-9'} />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif tracking-[0.28em] font-medium uppercase',
            compact ? 'text-lg' : 'text-xl md:text-2xl'
          )}
        >
          IZURAN
        </span>
        {showSubtext && (
          <span className={cn('text-[9px] tracking-[0.32em] uppercase mt-1 font-sans', mutedClass)}>
            ATLAS ATELIER · MARRAKECH
          </span>
        )}
      </div>
    </div>
  );
};
