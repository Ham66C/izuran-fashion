import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ExternalLink } from 'lucide-react';
import { ALL_SIZES, IZURAN_CONFIG, JACKETS, JacketProduct, JacketSize } from '@/data/jackets';
import { ClothingRailHero, RailGarment } from '@/components/ui/product-rail-gallery';
import { useLocale } from '@/context/LocaleContext';
import { buildGeneralWhatsAppUrl, buildJacketOrderWhatsAppUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { cn, formatPrice } from '@/lib/utils';

const RailDetailOrderControls: React.FC<{
  jacket: JacketProduct;
  onClose: () => void;
}> = ({ jacket, onClose }) => {
  const { locale, t } = useLocale();
  const [selectedSize, setSelectedSize] = useState<JacketSize | null>(null);
  const [sizeError, setSizeError] = useState(false);

  const handleOrder = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    const url = buildJacketOrderWhatsAppUrl(
      jacket,
      selectedSize,
      1,
      `${window.location.origin}/jacket/${jacket.slug}`,
      locale
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-3.5 text-start">
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.2em] text-espresso font-medium">
          {t.detail.selectSize}
        </span>
        <span className="font-serif text-xl text-espresso">
          {formatPrice(jacket.price, IZURAN_CONFIG.currency)}
        </span>
      </div>

      <div className="grid grid-cols-6 gap-1.5" dir="ltr">
        {ALL_SIZES.map((size) => {
          const available = jacket.sizes.includes(size);
          const active = selectedSize === size;
          return (
            <button
              key={size}
              type="button"
              disabled={!available}
              onClick={() => {
                setSelectedSize(size);
                setSizeError(false);
              }}
              className={cn(
                'h-10 rounded-md text-xs font-medium border transition-all',
                active
                  ? 'bg-espresso text-ivory border-espresso'
                  : available
                    ? 'bg-ivory border-espresso/20 text-espresso hover:border-espresso'
                    : 'bg-ivory-warm/50 border-sand/40 text-espresso-soft/40 line-through cursor-not-allowed'
              )}
            >
              {size}
            </button>
          );
        })}
      </div>

      {sizeError && <p className="text-xs text-terracotta font-medium">{t.detail.sizeRequired}</p>}

      <button type="button" onClick={handleOrder} className="btn-primary w-full h-11">
        <WhatsAppIcon className="w-4 h-4" />
        <span>{t.detail.orderWhatsapp}</span>
      </button>

      <Link
        to={`/jacket/${jacket.slug}`}
        onClick={onClose}
        className="w-full py-1.5 text-[10px] uppercase tracking-[0.18em] text-espresso-soft hover:text-espresso flex items-center justify-center gap-1.5 transition-colors"
      >
        <span>{t.detail.openFullPage}</span>
        <ExternalLink className="w-3 h-3" />
      </Link>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const { locale, t } = useLocale();
  const originalJacket = JACKETS[0];
  const waUrl = buildGeneralWhatsAppUrl(locale);

  const railItems: RailGarment[] = useMemo(
    () =>
      JACKETS.map((jacket) => ({
        id: jacket.id,
        name: jacket.name,
        kind: 'jacket',
        tag: formatPrice(jacket.price, IZURAN_CONFIG.currency),
        description: jacket.tagline[locale],
        image: jacket.cutoutImage,
        details: [
          jacket.collectionLabel[locale],
          jacket.colorway[locale],
          jacket.sizes.join(' · '),
        ],
      })),
    [locale]
  );

  const railLabels = useMemo(
    () =>
      locale === 'ar'
        ? { front: 'الأمام', back: 'الخلف', close: 'إغلاق', show: 'عرض' }
        : locale === 'fr'
          ? { front: 'Face', back: 'Dos', close: 'Fermer', show: 'Voir' }
          : { front: 'Front', back: 'Back', close: 'Close', show: 'Show' },
    [locale]
  );

  const scrollToRail = () => {
    const el = document.getElementById('jacket-rail');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-ivory text-espresso">
      {/* ============================================================
          EDITORIAL HERO — REAL ISOLATED JACKET PHOTOGRAPHY
         ============================================================ */}
      <section className="relative min-h-[90svh] pt-24 pb-16 sm:pt-28 sm:pb-20 flex items-center overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 60% at 72% 48%, rgba(216, 197, 165, 0.42), transparent 68%), linear-gradient(180deg, #FAF7F2 0%, #F4EFE6 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6 order-2 lg:order-1"
            >
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-terracotta font-medium">
                {t.hero.eyebrow}
              </p>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-espresso font-light">
                {t.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-espresso-muted max-w-lg leading-relaxed">
                {t.hero.statement}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={scrollToRail}
                  className="btn-primary w-full sm:w-auto"
                >
                  <span>{t.hero.exploreCta}</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full sm:w-auto"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{t.hero.whatsappCta}</span>
                </a>
              </div>

              <div className="pt-6 border-t border-sand/70 flex flex-wrap items-center gap-x-8 gap-y-2 text-[10px] uppercase tracking-[0.2em] text-espresso-soft">
                <span>
                  {originalJacket.code} · {originalJacket.name}
                </span>
                <span>{formatPrice(originalJacket.price, IZURAN_CONFIG.currency)}</span>
                <span>{t.hero.atelierTag}</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center"
            >
              <div className="relative w-full max-w-[420px] lg:max-w-[500px] flex items-center justify-center">
                <img
                  src="/images/hero/original-hero.webp"
                  alt="IZURAN Original Moroccan Amazigh Beige Woven Jute Jacket"
                  width={900}
                  height={1100}
                  fetchPriority="high"
                  className="w-full h-auto max-h-[56svh] sm:max-h-[70vh] object-contain drop-shadow-[0_30px_38px_rgba(36,29,24,0.2)]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          JACKETS PRODUCTS SECTION — EXACT ClothingRailHero INTEGRATION
          Preserving the existing Warm Ivory background unchanged
         ============================================================ */}
      <div
        id="jacket-rail"
        className="relative py-12 sm:py-16 bg-gradient-to-b from-ivory via-ivory-warm/55 to-ivory border-y border-sand/50 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 42% at 50% 10%, rgba(216, 197, 165, 0.35), transparent 70%)',
          }}
        />
        <ClothingRailHero
          items={railItems}
          hanger="wood"
          autoplay
          eyebrow={t.rail.eyebrow}
          heading={t.rail.title}
          caption={t.rail.hint}
          labels={railLabels}
          className="bg-transparent"
          renderDetailAction={(item, _idx, close) => {
            const matched = JACKETS.find((j) => j.id === item.id);
            if (!matched) return null;
            return <RailDetailOrderControls jacket={matched} onClose={close} />;
          }}
        />
      </div>

      {/* ============================================================
          OUR STORY & MOROCCAN AMAZIGH CRAFTSMANSHIP
         ============================================================ */}
      <section
        id="our-story"
        className="py-20 sm:py-32 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium">
              {t.story.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso font-light leading-[1.08]">
              {t.story.title}
            </h2>
            <p className="text-base text-espresso/85 leading-relaxed">{t.story.p1}</p>
            <p className="text-sm sm:text-base text-espresso-muted leading-relaxed">{t.story.p2}</p>

            <div className="pt-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{t.story.cta}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-end">
            <div className="col-span-7 overflow-hidden">
              <img
                src="/images/jackets/original/detail-02.webp"
                alt="Handwoven Amazigh geometric motif stitched on natural burlap-jute"
                width={800}
                height={600}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover shadow-soft"
              />
            </div>
            <div className="col-span-5 overflow-hidden">
              <img
                src="/images/jackets/original/detail-01.webp"
                alt="Structured collar and pocket construction with Amazigh woven trim"
                width={640}
                height={800}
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
