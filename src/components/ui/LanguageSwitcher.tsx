import React from 'react';
import { motion } from 'framer-motion';
import { Locale, useLocale } from '@/context/LocaleContext';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  className?: string;
  compact?: boolean;
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
];

/**
 * Modern segmented-control language switcher matching the height and visual precision
 * of the WhatsApp button across LTR and RTL layouts.
 */
export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className,
  compact = false,
}) => {
  const { locale, setLocale } = useLocale();

  return (
    <div
      dir="ltr"
      role="group"
      aria-label="Language selector"
      className={cn(
        'relative inline-flex items-center rounded-full border border-espresso/15 bg-ivory-warm/90 p-1 shadow-sm',
        compact ? 'h-9' : 'h-10',
        className
      )}
    >
      {LOCALES.map(({ code, label }) => {
        const isActive = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={isActive}
            className={cn(
              'relative z-10 inline-flex items-center justify-center rounded-full px-3 text-[11px] font-medium tracking-[0.12em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze',
              compact ? 'h-7 px-2.5 text-[10px]' : 'h-8 px-3',
              isActive ? 'text-ivory' : 'text-espresso-muted hover:text-espresso'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={compact ? 'mobileLocaleActive' : 'desktopLocaleActive'}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-espresso shadow-sm -z-10"
              />
            )}
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
};
