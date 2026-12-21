import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { IzuranMark } from '@/components/brand/IzuranLogo';
import { useStore } from '@/context/StoreContext';
import { buildGeneralInquiryUrl } from '@/lib/whatsapp';

/**
 * Custom architectural Amazigh geometric frieze SVG for the editorial footer
 */
const AmazighFooterFrieze: React.FC = () => (
  <svg
    viewBox="0 0 1200 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-10 sm:h-12 opacity-30"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <line x1="0" y1="32" x2="1200" y2="32" stroke="#B59461" strokeWidth="0.7" />
    {Array.from({ length: 15 }).map((_, i) => {
      const cx = 40 + i * 80;
      return (
        <g key={i}>
          <path
            d={`M${cx} 8 L${cx + 24} 32 L${cx} 56 L${cx - 24} 32 Z`}
            stroke="#B59461"
            strokeWidth="0.9"
          />
          <path
            d={`M${cx} 20 L${cx + 12} 32 L${cx} 44 L${cx - 12} 32 Z`}
            stroke="#C1633F"
            strokeWidth="0.9"
          />
          <circle cx={cx} cy={32} r="2" fill="#B59461" />
        </g>
      );
    })}
  </svg>
);

export const Footer: React.FC = () => {
  const { settings, collections } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const waUrl = buildGeneralInquiryUrl(settings);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const saved = JSON.parse(localStorage.getItem('izuran_newsletter') || '[]') as string[];
    if (!saved.includes(email.trim())) {
      saved.push(email.trim());
      localStorage.setItem('izuran_newsletter', JSON.stringify(saved));
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="footer-contact"
      className="relative bg-obsidian text-ivory border-t border-bronze/25 overflow-hidden pb-20 md:pb-0"
    >
      {/* Subtle architectural top frieze */}
      <div className="border-b border-bronze/15 py-4 px-5">
        <AmazighFooterFrieze />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-12">
        {/* Asymmetric Editorial Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 pb-16 border-b border-bronze/20">
          {/* Newsletter & Maison Manifesto */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-3">
              <IzuranMark className="w-8 h-8 text-bronze-light" />
              <span className="text-[10px] uppercase tracking-[0.34em] text-bronze-light">
                ATLAS ATELIER · MARRAKECH
              </span>
            </div>

            <p className="font-serif text-2xl sm:text-3xl text-ivory/95 font-light leading-snug max-w-md">
              Private previews of limited-edition handwoven silhouettes and Marrakech studio
              releases.
            </p>

            {/* Newsletter Subscription */}
            <form onSubmit={handleSubscribe} className="max-w-md space-y-2.5">
              <div className="flex items-stretch border border-bronze/35 bg-espresso focus-within:border-bronze-light transition-colors">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  placeholder="Enter your email for atelier releases"
                  className="flex-1 bg-transparent px-4 py-3.5 text-xs text-ivory placeholder:text-stone-muted focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 bg-ivory text-obsidian hover:bg-bronze-light text-[10px] uppercase tracking-[0.22em] font-semibold transition-colors shrink-0"
                >
                  {subscribed ? <Check className="w-4 h-4" /> : 'Join'}
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-bronze-light">
                  Thank you — you are on the IZURAN private release ledger.
                </p>
              )}
            </form>
          </div>

          {/* Navigation & Atelier Links */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10">
            <div className="space-y-4">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.28em] text-bronze">
                Exhibitions
              </h3>
              <ul className="space-y-3 text-xs text-stone/80">
                <li>
                  <a href="/#showroom-rail" className="hover:text-ivory transition-colors">
                    3D Hanging Rail
                  </a>
                </li>
                {collections.map((c) => (
                  <li key={c.id}>
                    <a href="/#collection-grid" className="hover:text-ivory transition-colors">
                      {c.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/#heritage" className="hover:text-ivory transition-colors">
                    Our Heritage
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.28em] text-bronze">
                Maison & Care
              </h3>
              <ul className="space-y-3 text-xs text-stone/80">
                <li>
                  <a href="/#craftsmanship" className="hover:text-ivory transition-colors">
                    Craftsmanship
                  </a>
                </li>
                <li>
                  <a href="/#ordering-process" className="hover:text-ivory transition-colors">
                    Ordering & Shipping
                  </a>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-bronze-light transition-colors">
                    Atelier Admin Studio
                  </Link>
                </li>
              </ul>
              <p className="text-[11px] text-stone-muted leading-relaxed pt-2">
                {settings.shippingSummary}
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-4">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.28em] text-bronze">
                Concierge
              </h3>
              <div className="space-y-3 text-xs text-stone/85">
                <p className="flex items-start gap-2 text-stone-muted">
                  <MapPin className="w-3.5 h-3.5 text-bronze shrink-0 mt-0.5" />
                  <span>{settings.atelierLocation}</span>
                </p>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-center gap-2 hover:text-ivory transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-bronze shrink-0" />
                  <span className="truncate">{settings.contactEmail}</span>
                </a>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-ivory transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-bronze shrink-0" />
                  <span>{settings.instagramHandle}</span>
                </a>

                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 mt-2 bg-espresso border border-bronze/40 hover:border-bronze-light text-[10px] uppercase tracking-[0.2em] text-ivory transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-copper" />
                    <span>WhatsApp Concierge</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ) : (
                  <Link
                    to="/admin?tab=settings"
                    className="inline-flex items-center gap-2 px-4 py-2.5 mt-2 bg-espresso border border-bronze/40 hover:border-bronze-light text-[10px] uppercase tracking-[0.18em] text-bronze-light transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-copper" />
                    <span>Set WhatsApp Number</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Editorial Display Wordmark */}
        <div className="py-10 sm:py-14 flex flex-col items-center justify-center text-center select-none">
          <span className="font-serif text-[18vw] sm:text-[13vw] lg:text-[11rem] leading-[0.82] tracking-[0.22em] text-ivory/[0.08] font-light uppercase">
            IZURAN
          </span>
        </div>

        {/* Bottom Legal & Returns Bar */}
        <div className="pt-6 border-t border-bronze/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-stone-muted">
          <p>
            © {new Date().getFullYear()} {settings.brandName} — Moroccan Amazigh Fashion Atelier.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span>{settings.returnsPolicy}</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
