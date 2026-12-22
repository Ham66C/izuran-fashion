import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import { IzuranLogo } from '@/components/brand/IzuranLogo';
import { Locale, useLocale } from '@/context/LocaleContext';
import { buildGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

export const Header: React.FC = () => {
  const { locale, setLocale, t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const waUrl = buildGeneralWhatsAppUrl();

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
            : 'bg-ivory/75 backdrop-blur-sm py-4 sm:py-5'
        )}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <Link to="/" aria-label="IZURAN Home" className="shrink-0">
            <IzuranLogo compact={scrolled} variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-9" aria-label="Primary">
            {navLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => goToSection(item.hash)}
                className="text-[11px] uppercase tracking-[0.22em] text-espresso/80 hover:text-terracotta transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Language + WhatsApp */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="hidden sm:flex items-center border border-sand-dark/45 bg-ivory-soft px-1 py-0.5 text-[10px] tracking-[0.16em]">
              {(['en', 'fr', 'ar'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={cn(
                    'px-1.5 py-0.5 uppercase transition-colors',
                    locale === code
                      ? 'bg-espresso text-ivory font-medium'
                      : 'text-espresso-soft hover:text-espresso'
                  )}
                >
                  {code}
                </button>
              ))}
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.nav.whatsapp}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-espresso text-ivory hover:bg-terracotta text-[10px] uppercase tracking-[0.2em] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden w-9 h-9 flex items-center justify-center border border-sand-dark/50 text-espresso"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Clean Compact Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[60] bg-espresso/40 backdrop-blur-sm md:hidden"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 right-0 bottom-0 w-[82vw] max-w-xs bg-ivory border-l border-sand flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-sand/60">
                  <IzuranLogo compact variant="dark" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="w-9 h-9 flex items-center justify-center border border-sand-dark/50 text-espresso"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-5">
                  {navLinks.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => goToSection(item.hash)}
                      className="text-left font-serif text-3xl text-espresso hover:text-terracotta transition-colors py-1 border-b border-sand/40"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 pt-6 border-t border-sand/60">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-espresso-soft">
                    Language
                  </span>
                  <div className="flex items-center gap-1 border border-sand-dark/50 p-0.5">
                    {(['en', 'fr', 'ar'] as Locale[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLocale(code)}
                        className={cn(
                          'px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]',
                          locale === code ? 'bg-espresso text-ivory' : 'text-espresso-soft'
                        )}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-espresso text-ivory text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.nav.whatsapp}</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
