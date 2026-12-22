import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { IzuranLogo } from '@/components/brand/IzuranLogo';
import { useLocale } from '@/context/LocaleContext';
import { buildGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { cn } from '@/lib/utils';

export const Header: React.FC = () => {
  const { locale, t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const waUrl = buildGeneralWhatsAppUrl(locale);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const goToSection = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }
    const el = document.getElementById(hash.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: t.nav.collections, hash: '#jacket-rail' },
    { label: t.nav.jackets, hash: '#jacket-rail' },
    { label: t.nav.story, hash: '#our-story' },
    { label: t.nav.contact, hash: '#contact' },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md border-b border-sand/60 py-3'
            : 'bg-ivory/80 backdrop-blur-sm py-4 sm:py-5'
        )}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-3">
          <Link to="/" aria-label="IZURAN Home" className="shrink-0">
            <IzuranLogo compact={scrolled} variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
            {navLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => goToSection(item.hash)}
                className="text-[11px] uppercase tracking-[0.2em] text-espresso/80 hover:text-terracotta transition-colors py-1"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Polished Segmented Language Switcher + WhatsApp Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher className="hidden sm:inline-flex" />

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.whatsappCta}
              className="btn-whatsapp px-3.5 sm:px-5"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.whatsapp}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center border border-espresso/20 bg-ivory-soft text-espresso hover:bg-espresso hover:text-ivory transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Clean Responsive Mobile Drawer (RTL-aware) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[60] bg-espresso/45 backdrop-blur-sm lg:hidden"
          >
            <motion.aside
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 end-0 bottom-0 w-[84vw] max-w-xs bg-ivory border-s border-sand flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-sand/60">
                  <IzuranLogo compact variant="dark" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-espresso/20 text-espresso hover:bg-espresso hover:text-ivory transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-4">
                  {navLinks.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => goToSection(item.hash)}
                      className="text-start font-serif text-3xl text-espresso hover:text-terracotta transition-colors py-1.5 border-b border-sand/40"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="space-y-5 pt-6 border-t border-sand/60">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-espresso-soft">
                    {t.nav.language}
                  </span>
                  <LanguageSwitcher compact />
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full h-12"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{t.hero.whatsappCta}</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
