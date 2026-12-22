import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { JACKETS, IZURAN_CONFIG } from '@/data/jackets';
import { ClothingRailHero } from '@/components/ui/product-rail-gallery';
import { useLocale } from '@/context/LocaleContext';
import { buildGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { formatPrice } from '@/lib/utils';

export const HomePage: React.FC = () => {
  const { t } = useLocale();
  const originalJacket = JACKETS[0];
  const waUrl = buildGeneralWhatsAppUrl();

  const scrollToRail = () => {
    const el = document.getElementById('jacket-rail');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-ivory text-espresso">
      {/* ============================================================
          EDITORIAL HERO — REAL ISOLATED JACKET PHOTOGRAPHY
         ============================================================ */}
      <section className="relative min-h-[92svh] pt-24 pb-16 sm:pt-28 sm:pb-20 flex items-center overflow-hidden">
        {/* Soft sunlit Warm Ivory & Natural Sand studio backdrop */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 60% at 72% 48%, rgba(216, 197, 165, 0.42), transparent 68%), linear-gradient(180deg, #FAF7F2 0%, #F4EFE6 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Brand Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6 order-2 lg:order-1"
            >
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-terracotta font-medium">
                {t.hero.eyebrow}
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-espresso font-light">
                {t.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-espresso-muted max-w-lg leading-relaxed">
                {t.hero.statement}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={scrollToRail}
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-espresso text-ivory hover:bg-terracotta text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
                >
                  <span>{t.hero.exploreCta}</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-4 border border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.hero.whatsappCta}</span>
                </a>
              </div>

              <div className="pt-6 border-t border-sand/70 flex flex-wrap items-center gap-x-8 gap-y-2 text-[10px] uppercase tracking-[0.22em] text-espresso-soft">
                <span>No. 01 · {originalJacket.name}</span>
                <span>{formatPrice(originalJacket.price, IZURAN_CONFIG.currency)}</span>
                <span>Marrakech Atelier</span>
              </div>
            </motion.div>

            {/* Isolated Real WEBP Jacket Photograph — NO box, NO card, NO 3D mannequin */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center"
            >
              <div className="relative w-full max-w-[460px] lg:max-w-[520px] flex items-center justify-center">
                <img
                  src="/images/hero/original-hero.webp"
                  alt="IZURAN Original Moroccan Amazigh Beige Woven Jute Jacket"
                  className="w-full h-auto max-h-[62vh] sm:max-h-[72vh] object-contain drop-shadow-[0_30px_38px_rgba(36,29,24,0.2)]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          MAIN JACKET SHOWROOM — PHOTOGRAPHY-BASED HANGING RAIL
         ============================================================ */}
      <ClothingRailHero products={JACKETS} />

      {/* ============================================================
          OUR STORY & MOROCCAN AMAZIGH CRAFTSMANSHIP
         ============================================================ */}
      <section
        id="our-story"
        className="py-24 sm:py-32 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[10px] uppercase tracking-[0.3em] text-terracotta font-medium">
              {t.story.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso font-light leading-[1.06]">
              {t.story.title}
            </h2>
            <p className="text-base text-espresso/85 leading-relaxed">{t.story.p1}</p>
            <p className="text-sm sm:text-base text-espresso-muted leading-relaxed">{t.story.p2}</p>

            <div className="pt-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-espresso border-b border-espresso pb-1.5 hover:text-terracotta hover:border-terracotta transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Speak with our Marrakech Atelier</span>
              </a>
            </div>
          </div>

          {/* Authentic Macro Craft WEBP Diptych */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-5 items-end">
            <div className="col-span-7 overflow-hidden">
              <img
                src="/images/jackets/original/detail-02.webp"
                alt="Handwoven Amazigh geometric motif stitched on natural burlap-jute"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover shadow-soft"
              />
            </div>
            <div className="col-span-5 overflow-hidden">
              <img
                src="/images/jackets/original/detail-01.webp"
                alt="Structured collar and pocket construction with Amazigh woven trim"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover shadow-soft"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
