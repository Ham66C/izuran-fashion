import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { buildGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  const { locale, t } = useLocale();
  const waUrl = buildGeneralWhatsAppUrl(locale);

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.hero.whatsappCta}
      className="hidden sm:inline-flex fixed bottom-6 end-6 z-40 items-center gap-2.5 px-5 h-12 rounded-full bg-espresso text-ivory shadow-atelier border border-bronze/40 hover:bg-[#1E3B2E] hover:-translate-y-0.5 transition-all duration-300"
    >
      <WhatsAppIcon className="w-4 h-4" />
      <span className="text-[11px] uppercase tracking-[0.18em] font-medium">{t.nav.whatsapp}</span>
    </a>
  );
};
