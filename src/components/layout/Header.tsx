import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { IzuranLogo } from '@/components/brand/IzuranLogo';
import { useStore } from '@/context/StoreContext';
import { buildGeneralInquiryUrl } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';
import { Locale } from '@/types/brand';

export const Header: React.FC = () => {
  const { settings, bag, setIsBagOpen, locale, setLocale, t } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const totalBagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const waUrl = buildGeneralInquiryUrl(settings);
  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionLink = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { label: t.nav.collections, hash: '#showroom-rail' },
    { label: t.nav.shop, hash: '#collection-grid' },
    { label: t.nav.heritage, hash: '#heritage' },
    { label: t.nav.craftsmanship, hash: '#craftsmanship' },
    { label: t.nav.contact, hash: '#footer-contact' },
  ];

  const handleWhatsAppClick = () => {
    if (waUrl) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } else {
      navigate('/admin?tab=settings');
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-500',
          isAdminRoute
            ? 'bg-ivory/95 backdrop-blur-md border-b border-jute/30 py-3 text-charcoal'
            : scrolled
              ? 'bg-obsidian/90 backdrop-blur-md border-b border-bronze/20 py-3 text-ivory'
              : 'bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-transparent py-5 text-ivory'
        )}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <Link to="/" aria-label="IZURAN Home" className="shrink-0">
            <IzuranLogo compact={scrolled} variant={isAdminRoute ? 'dark' : 'light'} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {navItems.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleSectionLink(item.hash)}
                className={cn(
                  'text-[10px] uppercase tracking-[0.24em] transition-colors relative py-1 after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-bronze hover:after:w-full after:transition-all',
                  isAdminRoute
                    ? 'text-charcoal/80 hover:text-charcoal'
                    : 'text-ivory/80 hover:text-bronze-light'
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Locale Switcher */}
            <div
              className={cn(
                'hidden sm:flex items-center border px-1 py-0.5 text-[10px] tracking-[0.16em]',
                isAdminRoute
                  ? 'border-jute/40 bg-cream/80'
                  : 'border-bronze/30 bg-obsidian/50'
              )}
            >
              {(['en', 'fr', 'ar'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={cn(
                    'px-1.5 py-0.5 uppercase transition-colors',
                    locale === code
                      ? 'bg-bronze text-obsidian font-semibold'
                      : isAdminRoute
                        ? 'text-charcoal-muted hover:text-charcoal'
                        : 'text-stone-muted hover:text-ivory'
                  )}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Admin Link */}
            <Link
              to="/admin"
              title="Atelier Admin Studio"
              className={cn(
                'hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-[10px] uppercase tracking-[0.2em] border border-transparent transition-colors',
                isAdminRoute
                  ? 'text-charcoal border-charcoal/20'
                  : 'text-stone-muted hover:text-bronze-light hover:border-bronze/30'
              )}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>

            {/* WhatsApp CTA */}
            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-bronze text-obsidian hover:bg-bronze-light text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.nav.whatsapp}</span>
            </button>

            {/* Bag Button */}
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label="Open Atelier Selection Bag"
              className={cn(
                'relative w-10 h-10 flex items-center justify-center border transition-colors',
                isAdminRoute
                  ? 'border-charcoal/25 text-charcoal hover:border-charcoal'
                  : 'border-bronze/35 text-ivory hover:border-bronze-light hover:text-bronze-light bg-obsidian/40'
              )}
            >
              <ShoppingBag className="w-4 h-4" />
              {totalBagCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-copper text-ivory text-[10px] font-semibold flex items-center justify-center">
                  {totalBagCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Menu"
              className={cn(
                'lg:hidden w-10 h-10 flex items-center justify-center border',
                isAdminRoute
                  ? 'border-charcoal/25 text-charcoal'
                  : 'border-bronze/35 text-ivory bg-obsidian/50'
              )}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Custom Dark Architectural Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-obsidian/75 backdrop-blur-md lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 right-0 bottom-0 w-[86vw] max-w-sm bg-espresso border-l border-bronze/25 text-ivory flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-bronze/20">
                  <IzuranLogo compact variant="light" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close Menu"
                    className="w-10 h-10 flex items-center justify-center border border-bronze/30 text-ivory"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-5">
                  {navItems.map((item, idx) => (
                    <button
                      key={item.hash}
                      type="button"
                      onClick={() => handleSectionLink(item.hash)}
                      className="flex items-baseline justify-between text-left py-1.5 border-b border-bronze/15 group"
                    >
                      <span className="font-serif text-3xl text-ivory group-hover:text-bronze-light transition-colors font-light">
                        {item.label}
                      </span>
                      <span className="text-[10px] tracking-[0.24em] text-bronze">
                        0{idx + 1}
                      </span>
                    </button>
                  ))}
                  <Link
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-2 text-xs uppercase tracking-[0.22em] text-stone-muted hover:text-bronze-light"
                  >
                    <span>{t.nav.admin}</span>
                    <SlidersHorizontal className="w-4 h-4" />
                  </Link>
                </nav>
              </div>

              <div className="space-y-4 pt-6 border-t border-bronze/20">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-stone-muted">
                    Language
                  </span>
                  <div className="flex items-center gap-1 border border-bronze/30 p-0.5">
                    {(['en', 'fr', 'ar'] as Locale[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLocale(code)}
                        className={cn(
                          'px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]',
                          locale === code ? 'bg-bronze text-obsidian font-semibold' : 'text-stone-muted'
                        )}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppClick}
                  className="w-full py-3.5 bg-ivory text-obsidian text-xs uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.nav.whatsapp} Concierge</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
