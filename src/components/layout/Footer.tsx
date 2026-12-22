import React from 'react';
import { Instagram, Mail, MapPin } from 'lucide-react';
import { IzuranLogo } from '@/components/brand/IzuranLogo';
import { IZURAN_CONFIG } from '@/data/jackets';
import { useLocale } from '@/context/LocaleContext';
import { buildGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export const Footer: React.FC = () => {
  const { locale, t } = useLocale();
  const waUrl = buildGeneralWhatsAppUrl(locale);

  return (
    <footer id="contact" className="bg-espresso text-ivory border-t border-bronze/25">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-ivory/15">
          <div className="md:col-span-5 space-y-4">
            <IzuranLogo variant="light" showSubtext />
            <p className="text-sm text-ivory/75 max-w-sm leading-relaxed">{t.footer.tagline}</p>
            <p className="inline-flex items-center gap-2 text-xs text-sand">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{t.footer.location}</span>
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-[10px] uppercase tracking-[0.24em] text-sand">
              {t.footer.navigation}
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <a href="/#jacket-rail" className="hover:text-ivory transition-colors">
                  {t.footer.railLink}
                </a>
              </li>
              <li>
                <a href="/#our-story" className="hover:text-ivory transition-colors">
                  {t.footer.storyLink}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-[10px] uppercase tracking-[0.24em] text-sand">
              {t.footer.concierge}
            </h3>
            <div className="space-y-2.5 text-sm text-ivory/80">
              <a
                href={`mailto:${IZURAN_CONFIG.contactEmail}`}
                className="flex items-center gap-2 hover:text-ivory transition-colors"
              >
                <Mail className="w-4 h-4 text-bronze-light shrink-0" />
                <span dir="ltr">{IZURAN_CONFIG.contactEmail}</span>
              </a>
              <a
                href={IZURAN_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-ivory transition-colors"
              >
                <Instagram className="w-4 h-4 text-bronze-light shrink-0" />
                <span dir="ltr">{IZURAN_CONFIG.instagramHandle}</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 mt-2 rounded-full px-5 h-11 bg-ivory/10 hover:bg-terracotta border border-ivory/25 text-[11px] uppercase tracking-[0.18em] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{t.hero.whatsappCta}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ivory/55">
          <p>
            © {new Date().getFullYear()} {IZURAN_CONFIG.brandName}. {t.footer.rights}
          </p>
          <p>{t.footer.shipping}</p>
        </div>
      </div>
    </footer>
  );
};
