import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { IzuranLogo } from '@/components/brand/IzuranLogo';
import { useStore } from '@/context/StoreContext';
import { buildGeneralInquiryUrl } from '@/lib/whatsapp';

export const Footer: React.FC = () => {
  const { settings, collections } = useStore();
  const waUrl = buildGeneralInquiryUrl(settings);

  return (
    <footer id="footer-contact" className="bg-forest text-cream border-t border-jute/20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <IzuranLogo variant="light" showSubtext />
            <p className="text-sm text-cream/75 leading-relaxed max-w-sm">
              Independent Moroccan fashion house uniting natural woven jute textiles and
              authentic Amazigh craftsmanship with contemporary architectural outerwear.
            </p>
            <div className="flex items-center gap-2 text-xs text-jute-light">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{settings.atelierLocation}</span>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-jute-light">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              {collections.map((c) => (
                <li key={c.id}>
                  <a href="/#collection-grid" className="hover:text-cream transition-colors">
                    {c.name}
                  </a>
                </li>
              ))}
              <li>
                <a href="/#showroom-rail" className="hover:text-cream transition-colors">
                  Hanging Showroom
                </a>
              </li>
            </ul>
          </div>

          {/* House & Policies */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-jute-light">
              Maison & Care
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <a href="/#heritage" className="hover:text-cream transition-colors">
                  Our Story & Heritage
                </a>
              </li>
              <li>
                <a href="/#craftsmanship" className="hover:text-cream transition-colors">
                  Craftsmanship & Materials
                </a>
              </li>
              <li>
                <a href="/#ordering-process" className="hover:text-cream transition-colors">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <Link to="/admin" className="hover:text-cream transition-colors">
                  Atelier Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-jute-light">
              Atelier Concierge
            </h3>
            <div className="space-y-3 text-sm text-cream/80">
              <a
                href={`mailto:${settings.contactEmail}`}
                className="flex items-center gap-2.5 hover:text-cream transition-colors"
              >
                <Mail className="w-4 h-4 text-jute-light" />
                <span>{settings.contactEmail}</span>
              </a>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-cream transition-colors"
              >
                <Instagram className="w-4 h-4 text-jute-light" />
                <span>{settings.instagramHandle}</span>
              </a>
              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 mt-2 bg-cream/10 hover:bg-terracotta border border-cream/20 text-xs uppercase tracking-[0.18em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Atelier</span>
                </a>
              ) : (
                <Link
                  to="/admin?tab=settings"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 mt-2 bg-cream/10 hover:bg-cream/20 border border-cream/20 text-xs uppercase tracking-[0.16em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Set WhatsApp Number</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Shipping & Privacy bar */}
        <div className="mt-14 pt-8 border-t border-cream/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-cream/60">
          <p>
            © {new Date().getFullYear()} {settings.brandName} Atelier Marrakech. All rights
            reserved.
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
