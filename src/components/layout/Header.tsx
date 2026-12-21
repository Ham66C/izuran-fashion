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
          scrolled || location.pathname !== '/'
            ? 'bg-cream/95 backdrop-blur-md border-b border-jute/25 py-3 shadow-sm'
            : 'bg-gradient-to-b from-cream/90 via-cream/65 to-transparent py-5'
        )}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" aria-label="IZURAN Home" className="shrink-0">
            <IzuranLogo compact={scrolled} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {navItems.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleSectionLink(item.hash)}
                className="text-[11px] uppercase tracking-[0.2em] text-charcoal/85 hover:text-forest transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-terracotta hover:after:w-full after:transition-all"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Locale Switcher */}
            <div className="hidden sm:flex items-center border border-jute/35 bg-cream/70 px-1 py-0.5 text-[10px] tracking-[0.16em]">
              {(['en', 'fr', 'ar'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={cn(
                    'px-1.5 py-0.5 uppercase transition-colors',
                    locale === code
                      ? 'bg-forest text-cream font-medium'
                      : 'text-charcoal-muted hover:text-charcoal'
                  )}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Admin Link */}
            <Link
              to="/admin"
              title="Atelier Admin Dashboard"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-charcoal-muted hover:text-forest border border-transparent hover:border-jute/40 transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>

            {/* WhatsApp CTA */}
            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-forest text-cream text-[10px] uppercase tracking-[0.18em] hover:bg-forest-deep transition-colors"
              title={
                waUrl
                  ? 'Contact Atelier on WhatsApp'
                  : 'Configure WhatsApp Number in Admin Settings'
              }
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.nav.whatsapp}</span>
            </button>

            {/* Bag Button */}
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label="Open Atelier Selection Bag"
              className="relative w-10 h-10 flex items-center justify-center border border-jute/40 bg-cream/80 hover:border-forest text-charcoal hover:text-forest transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalBagCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-terracotta text-cream text-[10px] font-semibold flex items-center justify-center">
                  {totalBagCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Menu"
              className="lg:hidden w-10 h-10 flex items-center justify-center border border-jute/40 bg-cream/80 text-charcoal"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Custom Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-charcoal/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 right-0 bottom-0 w-[86vw] max-w-sm bg-cream border-l border-jute/30 flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-jute/25">
                  <IzuranLogo compact />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close Menu"
                    className="w-10 h-10 flex items-center justify-center border border-jute/35 text-charcoal"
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
                      className="flex items-baseline justify-between text-left py-1 border-b border-jute/15 group"
                    >
                      <span className="font-serif text-3xl text-charcoal group-hover:text-forest transition-colors">
                        {item.label}
                      </span>
                      <span className="text-[10px] tracking-[0.22em] text-jute-dark">
                        0{idx + 1}
                      </span>
                    </button>
                  ))}
                  <Link
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-2 text-xs uppercase tracking-[0.2em] text-charcoal-muted hover:text-forest"
                  >
                    <span>{t.nav.admin}</span>
                    <SlidersHorizontal className="w-4 h-4" />
                  </Link>
                </nav>
              </div>

              <div className="space-y-4 pt-6 border-t border-jute/25">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal-muted">
                    Language
                  </span>
                  <div className="flex items-center gap-1 border border-jute/35 p-0.5">
                    {(['en', 'fr', 'ar'] as Locale[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLocale(code)}
                        className={cn(
                          'px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]',
                          locale === code ? 'bg-forest text-cream' : 'text-charcoal-muted'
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
                  className="w-full py-3.5 bg-forest text-cream text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2"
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
