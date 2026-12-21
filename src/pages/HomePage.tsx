import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Layers, Shield, Sparkles } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { AtelierHero3D } from '@/components/hero/AtelierHero3D';
import { JacketRail } from '@/components/showroom/JacketRail';
import { IzuranMark } from '@/components/brand/IzuranLogo';
import { cn, formatPrice } from '@/lib/utils';

export const HomePage: React.FC = () => {
  const { products, collections, settings, t } = useStore();
  const [selectedArchiveIndex, setSelectedArchiveIndex] = useState(0);

  const featuredArchivePiece = products[selectedArchiveIndex] ?? products[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-obsidian text-ivory pb-16 md:pb-0">
      {/* ============================================================
          CHAPTER 01 — CINEMATIC 3D ATELIER HERO
         ============================================================ */}
      <AtelierHero3D onExplore={() => scrollToSection('showroom-rail')} />

      {/* ============================================================
          CHAPTER 02 — SIGNATURE 3D HANGING JACKET EXHIBITION
         ============================================================ */}
      <JacketRail products={products} />

      {/* ============================================================
          CHAPTER 03 — ARCHITECTURAL ARCHIVE INDEX (WARM IVORY CONTRAST)
          Replaces conventional e-commerce product card grids with an
          interactive museum index & floating full-height silhouette stage.
         ============================================================ */}
      <section
        id="collection-grid"
        className="relative py-24 md:py-36 bg-ivory text-charcoal bg-ivory-grain overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-copper font-semibold">
                THE ATELIER ARCHIVE · EDITION I & II
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal font-light mt-2 leading-[1.02]">
                Six Sculptural Silhouettes
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-charcoal-muted max-w-md leading-relaxed">
              Every silhouette is conceived as a complete architectural garment — front, back,
              sleeves, and collar — uniting natural woven jute with ancestral Moroccan motifs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Interactive Typographic Index (Zero boxy cards) */}
            <div className="lg:col-span-6 divide-y divide-charcoal/15 border-y border-charcoal/15">
              {products.map((product, idx) => {
                const isActive = idx === selectedArchiveIndex;
                const colName =
                  collections.find((c) => c.id === product.collectionId)?.name ?? 'Atlas Origins';

                return (
                  <div
                    key={product.id}
                    onMouseEnter={() => setSelectedArchiveIndex(idx)}
                    onClick={() => setSelectedArchiveIndex(idx)}
                    className={cn(
                      'group py-5 sm:py-6 cursor-pointer transition-all duration-300 flex items-center justify-between gap-4',
                      isActive ? 'pl-3 sm:pl-5 border-l-2 border-l-copper' : 'hover:pl-2'
                    )}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em]">
                        <span className={cn(isActive ? 'text-copper font-semibold' : 'text-charcoal-soft')}>
                          {product.modelCode}
                        </span>
                        <span className="text-charcoal/25">/</span>
                        <span className="text-charcoal-soft">{colName}</span>
                        {product.isLimitedEdition && (
                          <span className="text-[9px] text-copper uppercase tracking-[0.2em]">
                            · Limited
                          </span>
                        )}
                      </div>
                      <h3
                        className={cn(
                          'font-serif text-3xl sm:text-4xl transition-colors truncate',
                          isActive ? 'text-charcoal font-medium' : 'text-charcoal/60 group-hover:text-charcoal'
                        )}
                      >
                        {product.name}
                      </h3>
                      {isActive && (
                        <p className="text-xs text-charcoal-muted pt-0.5 line-clamp-1">
                          {product.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-serif text-xl sm:text-2xl text-charcoal">
                        {formatPrice(product.price, settings.currency)}
                      </span>
                      <Link
                        to={`/product/${product.slug}`}
                        aria-label={`Inspect ${product.name} in 360°`}
                        className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center border transition-all',
                          isActive
                            ? 'bg-obsidian text-ivory border-obsidian'
                            : 'border-charcoal/25 text-charcoal/60 group-hover:border-charcoal group-hover:text-charcoal'
                        )}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Floating Borderless Editorial Silhouette Stage */}
            {featuredArchivePiece && (
              <div className="lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={featuredArchivePiece.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative max-w-lg mx-auto"
                  >
                    <Link
                      to={`/product/${featuredArchivePiece.slug}`}
                      className="group block relative"
                    >
                      {/* Floating silhouette presentation with soft floor shadow, no boxy frame */}
                      <div className="relative aspect-[3/4] overflow-hidden shadow-editorial">
                        <img
                          src={featuredArchivePiece.mainImage}
                          alt={`${featuredArchivePiece.modelCode} — ${featuredArchivePiece.name}`}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-transparent" />

                        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-ivory">
                          <div>
                            <p className="text-[9px] uppercase tracking-[0.26em] text-bronze-light">
                              {featuredArchivePiece.mediaStatus === 'reference'
                                ? 'Signature Reference Piece'
                                : featuredArchivePiece.mediaStatus === 'prototype'
                                  ? 'Atelier Concept Prototype'
                                  : 'Production Shoot'}
                            </p>
                            <p className="font-serif text-2xl mt-0.5">
                              {featuredArchivePiece.name}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-ivory text-obsidian text-[10px] uppercase tracking-[0.2em] font-semibold">
                            <span>Inspect 360°</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 04 — OUR HERITAGE & TEXTILE CRAFTSMANSHIP (DARK ESPRESSO)
         ============================================================ */}
      <section
        id="heritage"
        className="relative py-24 md:py-36 bg-espresso text-ivory border-y border-bronze/20 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-bronze-light">
                <IzuranMark className="w-6 h-6 text-bronze-light" />
                <span>{t.heritage.eyebrow}</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory font-light leading-[1.03]">
                {t.heritage.title}
              </h2>

              <p className="text-base text-stone/85 leading-relaxed">{t.heritage.body1}</p>
              <p className="text-sm text-stone-muted leading-relaxed">{t.heritage.body2}</p>

              {/* Craft Pillars */}
              <div id="craftsmanship" className="pt-6 space-y-4 border-t border-bronze/20">
                <div className="flex items-start gap-4">
                  <Sparkles className="w-4 h-4 text-copper shrink-0 mt-1" />
                  <div>
                    <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-ivory font-semibold">
                      Ancestral Amazigh Geometry
                    </h3>
                    <p className="text-xs text-stone-muted mt-1 leading-relaxed">
                      Stepped lozenges and chevrons hand-loomed in terracotta, burnt ochre, bone,
                      and obsidian wool-cotton.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Layers className="w-4 h-4 text-copper shrink-0 mt-1" />
                  <div>
                    <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-ivory font-semibold">
                      Architectural Jute & Four-Pocket Tailoring
                    </h3>
                    <p className="text-xs text-stone-muted mt-1 leading-relaxed">
                      Coarse tactile burlap-inspired exterior shells lined in breathable brushed
                      twill for structured contemporary drape.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Shield className="w-4 h-4 text-copper shrink-0 mt-1" />
                  <div>
                    <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-ivory font-semibold">
                      Small-Batch Marrakech Finishing
                    </h3>
                    <p className="text-xs text-stone-muted mt-1 leading-relaxed">
                      Every edition is cut and finished in controlled atelier runs — never mass
                      manufactured.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Layered Editorial Macro Craft Diptych */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-5 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75 }}
                className="col-span-7 aspect-[3/4] overflow-hidden shadow-garment"
              >
                <img
                  src="/images/details/craft-embroidery.jpg"
                  alt="Macro view of authentic Moroccan Amazigh handwoven embroidery on raw jute"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: 0.1 }}
                className="col-span-5 space-y-5"
              >
                <div className="aspect-[4/3] overflow-hidden shadow-editorial">
                  <img
                    src="/images/details/collar-pocket.jpg"
                    alt="Macro view of decorative Amazigh collar and chest pocket detail"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 bg-obsidian border border-bronze/25 space-y-2">
                  <p className="text-[9px] uppercase tracking-[0.28em] text-bronze-light">
                    TAMAZIGHT · ⵉⵣⵓⵔⴰⵏ
                  </p>
                  <p className="font-serif italic text-2xl text-ivory leading-snug">
                    “Roots that anchor modern silhouette to living Atlas craft.”
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 05 — THE ATELIER ACQUISITION PROCESS (01 → 05)
         ============================================================ */}
      <section
        id="ordering-process"
        className="py-24 md:py-32 bg-obsidian text-ivory border-b border-bronze/15"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-copper font-semibold">
                {t.process.eyebrow}
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-ivory font-light mt-2">
                {t.process.title}
              </h2>
            </div>
            <p className="text-xs text-stone-muted max-w-sm leading-relaxed">
              Direct atelier acquisition via WhatsApp Concierge with personalized sizing guidance
              and tracked worldwide express delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {t.process.steps.map((step) => (
              <div
                key={step.num}
                className="pt-6 border-t border-bronze/30 flex flex-col justify-between space-y-5"
              >
                <span className="font-serif text-4xl text-bronze/75 font-light">{step.num}</span>
                <div className="space-y-2">
                  <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory">
                    {step.title}
                  </h3>
                  <p className="text-xs text-stone-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 06 — ATELIER JOURNAL / SOCIAL STRIP
         ============================================================ */}
      <section className="py-20 bg-obsidian text-ivory">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-bronze-light">
                ATELIER DISPATCH
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-ivory font-light mt-1">
                {settings.instagramHandle}
              </h2>
            </div>
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-bronze-light hover:text-ivory transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow on Instagram</span>
            </a>
          </div>

          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {settings.socialGallery.map((post) => (
              <a
                key={post.id}
                href={post.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex-shrink-0 w-56 sm:w-64 aspect-[4/5] overflow-hidden bg-espresso"
              >
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                  <span className="text-[9px] uppercase tracking-[0.24em] text-bronze-light">
                    {post.tag}
                  </span>
                  <p className="text-[11px] text-ivory/90 line-clamp-2 mt-1">{post.caption}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
