import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Instagram, Layers, Shield, Sparkles } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { JacketRail } from '@/components/showroom/JacketRail';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { IzuranMark } from '@/components/brand/IzuranLogo';
import { cn, formatPrice } from '@/lib/utils';

export const HomePage: React.FC = () => {
  const { products, collections, settings, t } = useStore();
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>('all');
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '12%']);
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.05]);

  const originalHeroProduct = useMemo(
    () => products.find((p) => p.slug === 'the-original') ?? products[0],
    [products]
  );

  const filteredProducts = useMemo(() => {
    if (selectedCollectionId === 'all') return products;
    return products.filter((p) => p.collectionId === selectedCollectionId);
  }, [products, selectedCollectionId]);

  const limitedProducts = useMemo(
    () => products.filter((p) => p.isLimitedEdition),
    [products]
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-cream text-charcoal">
      {/* ========================================================
          HERO SECTION — IMMERSIVE EDITORIAL
         ======================================================== */}
      <section
        ref={heroRef}
        className="relative min-h-[96vh] pt-24 pb-16 lg:pt-28 lg:pb-20 flex items-center overflow-hidden bg-woven-grain"
      >
        {/* Warm architectural shadow wash */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 74% 38%, rgba(197, 167, 125, 0.24), transparent 55%), linear-gradient(125deg, #F7F3EB 0%, #EFE9DC 55%, #E7DDCB 100%)',
          }}
        />

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-7 order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-terracotta font-medium">
                <span className="w-8 h-[1px] bg-terracotta" />
                <span>{t.hero.eyebrow}</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] leading-[0.95] tracking-tight text-charcoal font-normal">
                  {t.hero.headline}
                </h1>
                <p className="font-serif italic text-2xl sm:text-3xl text-forest/90">
                  {t.hero.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-charcoal-muted max-w-lg leading-relaxed">
                {t.hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => scrollToSection('showroom-rail')}
                >
                  <span>{t.hero.exploreCta}</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => scrollToSection('heritage')}
                >
                  {t.hero.storyCta}
                </Button>
              </div>

              {/* Architectural Atelier Metrics */}
              <div className="pt-8 mt-4 border-t border-jute/35 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-charcoal">100%</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal-soft mt-1">
                    Natural Jute & Wool
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-charcoal">06</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal-soft mt-1">
                    Original Silhouettes
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-charcoal">Atlas</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal-soft mt-1">
                    Handwoven Motifs
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Primary Hero Visual — Signature Beige Amazigh Jacket */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 order-1 lg:order-2"
            >
              <div className="relative max-w-xl mx-auto lg:ml-auto">
                {/* Architectural offset border frame */}
                <div className="hidden sm:block absolute -inset-4 border border-jute/45 translate-x-3 translate-y-3 pointer-events-none" />

                <Link
                  to={originalHeroProduct ? `/product/${originalHeroProduct.slug}` : '#showroom-rail'}
                  className="group relative block aspect-[4/5] overflow-hidden bg-cream-200 shadow-garment border border-jute/35"
                >
                  <motion.img
                    style={{ y: heroImageY, scale: heroImageScale }}
                    src={originalHeroProduct?.mainImage ?? '/images/jackets/model-01-front.jpg'}
                    alt="IZURAN Model 01 — The Original Beige Amazigh Woven Jacket"
                    className="w-full h-full object-cover object-center"
                  />

                  {/* Subtle architectural caption placard */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 bg-cream/92 backdrop-blur-md border border-jute/35 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-terracotta font-medium">
                        {originalHeroProduct?.modelCode ?? 'MODEL 01'} · SIGNATURE PIECE
                      </p>
                      <p className="font-serif text-xl sm:text-2xl text-charcoal">
                        {originalHeroProduct?.name ?? 'The Original'}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-charcoal">
                        {originalHeroProduct
                          ? formatPrice(originalHeroProduct.price, settings.currency)
                          : ''}
                      </span>
                      <span className="w-9 h-9 bg-forest text-cream flex items-center justify-center group-hover:bg-terracotta transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SIGNATURE INTERACTIVE 3D JACKET WALL (JacketRail)
         ======================================================== */}
      <JacketRail products={products} />

      {/* ========================================================
          SECTION — THE COLLECTION (EDITORIAL GRID)
         ======================================================== */}
      <section id="collection-grid" className="py-24 md:py-32 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-terracotta font-medium">
              {t.collection.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mt-2">
              {t.collection.title}
            </h2>
          </div>

          {/* Collection Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCollectionId('all')}
              className={cn(
                'px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors',
                selectedCollectionId === 'all'
                  ? 'bg-forest text-cream border-forest'
                  : 'bg-transparent text-charcoal-muted border-jute/40 hover:border-charcoal'
              )}
            >
              {t.collection.all}
            </button>
            {collections.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setSelectedCollectionId(col.id)}
                className={cn(
                  'px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors',
                  selectedCollectionId === col.id
                    ? 'bg-forest text-cream border-forest'
                    : 'bg-transparent text-charcoal-muted border-jute/40 hover:border-charcoal'
                )}
              >
                {col.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {filteredProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
              className="group"
            >
              <Link to={`/product/${product.slug}`} className="block">
                <div className="relative aspect-[3/4] overflow-hidden bg-cream-200 border border-jute/30">
                  <img
                    src={product.mainImage}
                    alt={`${product.modelCode} — ${product.name}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 bg-cream/92 backdrop-blur-sm text-[10px] uppercase tracking-[0.2em] text-charcoal border border-jute/35">
                      {product.modelCode}
                    </span>
                    {product.isLimitedEdition && (
                      <Badge variant="terracotta" className="text-[9px]">
                        Limited
                      </Badge>
                    )}
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-charcoal/75 backdrop-blur-sm text-[9px] uppercase tracking-[0.18em] text-cream">
                      {product.mediaStatus === 'reference'
                        ? 'Signature Reference'
                        : product.mediaStatus === 'prototype'
                          ? 'Concept Prototype'
                          : 'Atelier Shoot'}
                    </span>
                    <span className="w-9 h-9 bg-cream text-charcoal flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl sm:text-3xl text-charcoal group-hover:text-forest transition-colors">
                      {product.name}
                    </h3>
                    <span className="text-sm font-medium text-charcoal">
                      {formatPrice(product.price, settings.currency)}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal-muted line-clamp-2">{product.subtitle}</p>
                  <div className="pt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-charcoal-soft">
                    <span>{product.availableSizes.join(' · ')}</span>
                    <span className="text-forest group-hover:text-terracotta transition-colors">
                      Inspect →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ========================================================
          SECTION — OUR HERITAGE
         ======================================================== */}
      <section
        id="heritage"
        className="py-24 md:py-32 bg-cream-200/70 border-y border-jute/25"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-terracotta font-medium">
                <IzuranMark className="w-6 h-6 text-forest" />
                <span>{t.heritage.eyebrow}</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.05]">
                {t.heritage.title}
              </h2>

              <p className="text-base text-charcoal/85 leading-relaxed">{t.heritage.body1}</p>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                {t.heritage.body2}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-5 bg-cream border border-jute/30 space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-terracotta font-medium">
                    High Atlas Cooperatives
                  </p>
                  <p className="text-xs text-charcoal-muted leading-relaxed">
                    Geometric wool and cotton bands are loomed by Moroccan master weavers using
                    ancestral diamond and stepped motifs.
                  </p>
                </div>
                <div className="p-5 bg-cream border border-jute/30 space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-forest font-medium">
                    Contemporary Streetwear Cut
                  </p>
                  <p className="text-xs text-charcoal-muted leading-relaxed">
                    Architectural shoulders, structured collars, and raw-textured jute silhouettes
                    designed for Paris, London, New York, and Marrakech.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 aspect-[3/4] overflow-hidden border border-jute/35 shadow-editorial bg-cream">
                <img
                  src="/images/details/craft-embroidery.jpg"
                  alt="Authentic Moroccan Amazigh handwoven embroidery on natural burlap-jute"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-5 space-y-4">
                <div className="aspect-[4/3] overflow-hidden border border-jute/35 shadow-editorial bg-cream">
                  <img
                    src="/images/details/collar-pocket.jpg"
                    alt="Collar and pocket Amazigh woven detail on natural jute jacket"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 bg-forest text-cream space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-jute-light">
                    Tamazight Origin
                  </p>
                  <p className="font-serif italic text-xl leading-snug">
                    “Izuran” — Roots that anchor modern craft to living Moroccan memory.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION — THE DETAILS (CRAFTSMANSHIP CLOSE-UPS)
         ======================================================== */}
      <section id="craftsmanship" className="py-24 md:py-32 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-14">
          <p className="text-[11px] uppercase tracking-[0.26em] text-terracotta font-medium">
            {t.details.eyebrow}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mt-2">
            {t.details.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="aspect-[4/3] overflow-hidden border border-jute/35 bg-cream-200">
              <img
                src="/images/details/craft-embroidery.jpg"
                alt="Handwoven Amazigh geometric motif stitched onto raw jute"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-forest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>01 · Textile Patterns</span>
            </div>
            <h3 className="font-serif text-2xl text-charcoal">Ancestral Amazigh Geometry</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              Terracotta, burnt ochre, charcoal, and bone-white diamond motifs hand-applied to
              collars, sleeves, and pockets for tactile visual rhythm.
            </p>
          </div>

          <div className="space-y-4">
            <div className="aspect-[4/3] overflow-hidden border border-jute/35 bg-cream-200">
              <img
                src="/images/details/collar-pocket.jpg"
                alt="Four-pocket architecture and decorative Amazigh collar"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-forest">
              <Layers className="w-3.5 h-3.5" />
              <span>02 · Pocket & Collar Architecture</span>
            </div>
            <h3 className="font-serif text-2xl text-charcoal">Structured Four-Pocket Form</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              Deep sculpted utility pockets with reinforced stitched flaps, crisp collar lines,
              and balanced geometric placement across every silhouette.
            </p>
          </div>

          <div className="space-y-4">
            <div className="aspect-[4/3] overflow-hidden border border-jute/35 bg-cream-200">
              <img
                src="/images/jackets/model-01-front.jpg"
                alt="Natural raw burlap-jute fabric grain and hardware finishing"
                loading="lazy"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-forest">
              <Shield className="w-3.5 h-3.5" />
              <span>03 · Natural Jute & Finishing</span>
            </div>
            <h3 className="font-serif text-2xl text-charcoal">Raw Burlap-Inspired Weave</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              Heavyweight breathable natural jute-cotton shell lined in soft brushed twill,
              finished with oxidized metal zippers and horn closures.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION — WORN DIFFERENTLY (EDITORIAL GALLERY)
         ======================================================== */}
      <section className="py-24 bg-cream-200/50 border-y border-jute/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-terracotta font-medium">
                {t.worn.eyebrow}
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mt-2">
                {t.worn.title}
              </h2>
            </div>
            <p className="text-xs text-charcoal-muted max-w-md leading-relaxed">
              Architectural silhouettes conceived to move effortlessly between sunlit Moroccan
              stone courtyards and international urban capitals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <Link
              to="/product/the-original"
              className="md:col-span-5 group relative aspect-[3/4] overflow-hidden border border-jute/35 bg-cream"
            >
              <img
                src="/images/jackets/model-01-front.jpg"
                alt="Model 01 — The Original"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-charcoal/80 to-transparent text-cream">
                <p className="text-[10px] uppercase tracking-[0.22em] text-jute-light">
                  Study I · Marrakech Sunlight
                </p>
                <p className="font-serif text-2xl mt-0.5">The Original in Raw Jute</p>
              </div>
            </Link>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Link
                to="/product/atlas-noir"
                className="group relative aspect-[3/4] overflow-hidden border border-jute/35 bg-cream"
              >
                <img
                  src="/images/jackets/model-02-front.jpg"
                  alt="Model 02 — Atlas Noir"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-charcoal/80 to-transparent text-cream">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-jute-light">
                    Study II · Concept Prototype
                  </p>
                  <p className="font-serif text-xl">Atlas Noir</p>
                </div>
              </Link>

              <Link
                to="/product/limited-craft"
                className="group relative aspect-[3/4] overflow-hidden border border-jute/35 bg-cream"
              >
                <img
                  src="/images/jackets/model-06-front.jpg"
                  alt="Model 06 — Limited Craft"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-charcoal/80 to-transparent text-cream">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-jute-light">
                    Study III · Concept Prototype
                  </p>
                  <p className="font-serif text-xl">Limited Craft</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION — LIMITED EDITION
         ======================================================== */}
      <section className="py-24 md:py-28 bg-forest text-cream">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.26em] text-jute-light font-medium">
                {t.limited.eyebrow}
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl leading-tight">
                {t.limited.title}
              </h2>
              <p className="text-sm sm:text-base text-cream/80 leading-relaxed">
                {t.limited.body}
              </p>
              <Button
                variant="outlineLight"
                size="lg"
                onClick={() => scrollToSection('showroom-rail')}
              >
                Inspect Limited Pieces
              </Button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {limitedProducts.slice(0, 4).map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  className="group block bg-forest-deep/60 border border-cream/15 p-3 hover:border-jute transition-colors"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-charcoal">
                    <img
                      src={item.mainImage}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-jute-light mt-3">
                    {item.modelCode}
                  </p>
                  <p className="font-serif text-lg text-cream truncate">{item.name}</p>
                  {item.limitedQuantity && item.limitedQuantity > 0 && (
                    <p className="text-[10px] uppercase tracking-[0.16em] text-terracotta-light mt-0.5">
                      Edition of {item.limitedQuantity}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION — THE ORDERING PROCESS (01 → 05)
         ======================================================== */}
      <section id="ordering-process" className="py-24 md:py-32 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[11px] uppercase tracking-[0.26em] text-terracotta font-medium">
            {t.process.eyebrow}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mt-2">
            {t.process.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {t.process.steps.map((step) => (
            <div
              key={step.num}
              className="p-6 bg-cream-200/55 border border-jute/30 flex flex-col justify-between space-y-5"
            >
              <span className="font-serif text-4xl text-jute-dark/80">{step.num}</span>
              <div className="space-y-2">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-charcoal">
                  {step.title}
                </h3>
                <p className="text-xs text-charcoal-muted leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          SECTION — INSTAGRAM / SOCIAL GALLERY
         ======================================================== */}
      <section className="pb-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-terracotta font-medium">
              ATELIER JOURNAL
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mt-1">
              Follow {settings.instagramHandle}
            </h2>
          </div>
          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-forest hover:text-terracotta transition-colors"
          >
            <Instagram className="w-4 h-4" />
            <span>Open Instagram</span>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {settings.socialGallery.map((post) => (
            <a
              key={post.id}
              href={post.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden bg-cream-200 border border-jute/30"
            >
              <img
                src={post.imageUrl}
                alt={post.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-forest/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 flex flex-col justify-between text-cream">
                <span className="text-[9px] uppercase tracking-[0.2em] text-jute-light">
                  {post.tag}
                </span>
                <p className="text-[11px] leading-snug line-clamp-3">{post.caption}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
