import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Product } from '@/types/brand';
import { useStore } from '@/context/StoreContext';
import { cn, formatPrice } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface JacketRailProps {
  products: Product[];
}

/**
 * Custom brushed-brass hook + sculpted Moroccan walnut atelier hanger
 */
const AtelierHanger: React.FC<{ isHovered: boolean }> = ({ isHovered }) => (
  <svg
    viewBox="0 0 220 74"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[74%] mx-auto -mb-5 relative z-20 pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="brassHook" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E6CFA8" />
        <stop offset="45%" stopColor="#B8935B" />
        <stop offset="100%" stopColor="#6F532A" />
      </linearGradient>
      <linearGradient id="walnutWood" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4A3728" />
        <stop offset="55%" stopColor="#2D2017" />
        <stop offset="100%" stopColor="#1B130E" />
      </linearGradient>
    </defs>

    {/* Brass rail collar ring */}
    <ellipse cx="110" cy="8" rx="9" ry="5" stroke="url(#brassHook)" strokeWidth="2.8" />
    {/* Hook stem */}
    <path
      d="M110 12V28"
      stroke="url(#brassHook)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Brass collar ferrule */}
    <rect x="105" y="25" width="10" height="7" rx="2" fill="url(#brassHook)" />

    {/* Contoured sculpted wooden shoulder bar */}
    <path
      d="M110 31C84 32 48 45 14 64C10 66.5 12 72 18 71C48 64 82 54 110 54C138 54 172 64 202 71C208 72 210 66.5 206 64C172 45 136 32 110 31Z"
      fill="url(#walnutWood)"
      style={{
        filter: isHovered
          ? 'drop-shadow(0 8px 12px rgba(24, 61, 48, 0.25))'
          : 'drop-shadow(0 4px 8px rgba(36, 35, 31, 0.22))',
      }}
    />
    {/* Subtle brass inlay plate at center of hanger */}
    <rect x="98" y="40" width="24" height="5" rx="1" fill="url(#brassHook)" opacity="0.85" />
  </svg>
);

interface HangingJacketProps {
  product: Product;
  collectionName: string;
  currency: string;
  index: number;
  hoveredId: string | null;
  onHoverStart: (id: string) => void;
  onHoverEnd: () => void;
  viewDetailsLabel: string;
}

const HangingJacketItem: React.FC<HangingJacketProps> = ({
  product,
  collectionName,
  currency,
  index,
  hoveredId,
  onHoverStart,
  onHoverEnd,
  viewDetailsLabel,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const isHovered = hoveredId === product.id;
  const isSiblingHovered = hoveredId !== null && !isHovered;

  // Pendulum swing angle & subtle 3D perspective tilt driven by cursor velocity/position
  const rawSwing = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const swingZ = useSpring(rawSwing, { stiffness: 120, damping: 12, mass: 1.3 });
  const rotateY = useSpring(rawRotateY, { stiffness: 160, damping: 18, mass: 0.9 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    // Natural pendulum reaction: nudging from left swings bottom right, and slight 3D turn
    rawSwing.set(-relX * 7.5);
    rawRotateY.set(relX * 14);
  };

  const handleMouseEnter = () => {
    onHoverStart(product.id);
    if (!prefersReducedMotion) {
      rawSwing.set(index % 2 === 0 ? 2.4 : -2.4);
    }
  };

  const handleMouseLeave = () => {
    onHoverEnd();
    rawSwing.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transformOrigin: '50% 6px',
        rotateZ: prefersReducedMotion ? 0 : swingZ,
        perspective: 1100,
      }}
      className={cn(
        'relative flex-shrink-0 snap-center w-[76vw] sm:w-[300px] md:w-[310px] lg:w-[320px] pt-1 transition-opacity duration-500',
        isHovered ? 'z-30' : 'z-10',
        isSiblingHovered ? 'opacity-75' : 'opacity-100'
      )}
    >
      {/* Subtle ambient pendulum sway when idle */}
      <motion.div
        animate={
          prefersReducedMotion || isHovered
            ? { rotate: 0 }
            : { rotate: [0, index % 2 === 0 ? 0.75 : -0.75, 0] }
        }
        transition={{
          duration: 5.5 + (index % 3) * 1.1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformOrigin: '50% 6px' }}
      >
        <Link
          to={`/product/${product.slug}`}
          className="group block focus:outline-none"
          aria-label={`Inspect ${product.name}`}
        >
          {/* Realistic Hanger hooking over the horizontal metallic rail */}
          <AtelierHanger isHovered={isHovered} />

          {/* Hanging Garment Frame */}
          <motion.div
            animate={{
              scale: isHovered ? 1.045 : 1,
              y: isHovered ? 8 : 0,
            }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            style={{ rotateY: prefersReducedMotion ? 0 : rotateY }}
            className="relative"
          >
            {/* Realistic cast wall shadow behind hanging jacket */}
            <div
              className={cn(
                'absolute inset-x-6 top-6 bottom-2 rounded-sm transition-all duration-500 pointer-events-none',
                isHovered
                  ? 'bg-charcoal/25 blur-2xl translate-y-6 scale-95'
                  : 'bg-charcoal/15 blur-xl translate-y-3 scale-90'
              )}
            />

            {/* Garment Image Container */}
            <div className="relative aspect-[3/4] overflow-hidden bg-cream-200 border border-jute/30 shadow-garment">
              <img
                src={product.mainImage}
                alt={`${product.modelCode} — ${product.name}`}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle top studio vignette under hanger */}
              <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-charcoal/20 to-transparent pointer-events-none" />

              {/* Top badges */}
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
                <span className="px-2 py-0.5 bg-cream/90 backdrop-blur-sm text-[10px] tracking-[0.2em] uppercase text-charcoal font-medium border border-jute/30">
                  {product.modelCode}
                </span>
                {product.isLimitedEdition && (
                  <Badge variant="terracotta" className="text-[9px] py-0.5 px-2">
                    Limited Edition
                  </Badge>
                )}
              </div>

              {/* Bottom prototype / reference disclosure + View Details overlay */}
              <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-transparent flex items-end justify-between gap-2">
                <span className="text-[9px] uppercase tracking-[0.18em] text-cream/85">
                  {product.mediaStatus === 'reference'
                    ? 'Signature Reference'
                    : product.mediaStatus === 'prototype'
                      ? 'Atelier Concept'
                      : 'Atelier Shoot'}
                </span>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 px-2.5 py-1 bg-cream text-charcoal text-[10px] uppercase tracking-[0.16em] font-medium transition-all duration-300',
                    isHovered ? 'opacity-100 translate-y-0' : 'opacity-90 sm:opacity-0 sm:translate-y-2'
                  )}
                >
                  {viewDetailsLabel}
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Museum Placard Metadata below hanging piece */}
            <div className="mt-4 px-1 text-center">
              <p className="text-[10px] uppercase tracking-[0.22em] text-charcoal-soft">
                {collectionName}
              </p>
              <h3 className="font-serif text-2xl text-charcoal mt-0.5 group-hover:text-forest transition-colors">
                {product.name}
              </h3>
              <p className="text-xs text-charcoal-muted line-clamp-1 mt-0.5">
                {product.subtitle}
              </p>
              <div className="mt-2 inline-flex items-center gap-2">
                <span className="text-sm font-medium tracking-wider text-charcoal">
                  {formatPrice(product.price, currency)}
                </span>
                {product.limitedQuantity && product.limitedQuantity > 0 && (
                  <span className="text-[10px] uppercase tracking-[0.16em] text-terracotta">
                    · {product.limitedQuantity} pcs
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export const JacketRail: React.FC<JacketRailProps> = ({ products }) => {
  const { collections, settings, t } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const getCollectionName = (collectionId: string) =>
    collections.find((c) => c.id === collectionId)?.name ?? 'Atlas Origins';

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const step = Math.min(scrollRef.current.clientWidth * 0.72, 420);
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const el = scrollRef.current;
    const itemWidth = el.scrollWidth / Math.max(products.length, 1);
    const idx = Math.round(el.scrollLeft / itemWidth);
    setActiveIndex(Math.max(0, Math.min(products.length - 1, idx)));
  };

  return (
    <section
      id="showroom-rail"
      className="relative py-20 md:py-28 bg-gradient-to-b from-cream via-cream-200/60 to-cream overflow-hidden border-y border-jute/25"
    >
      {/* Subtle architectural gallery light beams */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 10%, rgba(197, 167, 125, 0.25), transparent 70%)',
        }}
      />

      {/* Section Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-terracotta font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.rail.eyebrow}</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal mt-3 font-normal tracking-tight">
              {t.rail.title}
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted max-w-xl mt-3 leading-relaxed">
              {t.rail.subtitle}
            </p>
          </div>

          {/* Rail Controls */}
          <div className="flex items-center gap-3">
            <span className="hidden lg:inline-block text-[11px] uppercase tracking-[0.2em] text-charcoal-soft mr-2">
              {t.rail.hint}
            </span>
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              aria-label="Scroll rail left"
              className="w-11 h-11 rounded-full border border-charcoal/20 bg-cream/80 hover:bg-forest hover:text-cream hover:border-forest flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              aria-label="Scroll rail right"
              className="w-11 h-11 rounded-full border border-charcoal/20 bg-cream/80 hover:bg-forest hover:text-cream hover:border-forest flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Metallic Horizontal Showroom Rail */}
      <div className="relative">
        {/* Wall-mounted Metallic Rail Bar */}
        <div className="absolute left-0 right-0 top-[11px] z-10 pointer-events-none">
          {/* Left & right architectural brackets */}
          <div className="hidden sm:block absolute left-4 top-[-6px] w-3 h-6 bg-gradient-to-b from-charcoal to-charcoal-muted rounded-sm shadow" />
          <div className="hidden sm:block absolute right-4 top-[-6px] w-3 h-6 bg-gradient-to-b from-charcoal to-charcoal-muted rounded-sm shadow" />

          {/* Main brushed bronze/steel cylinder bar */}
          <div
            className="h-[10px] w-full shadow-md"
            style={{
              background:
                'linear-gradient(180deg, #E8D5B5 0%, #B89763 32%, #6E5530 72%, #3D2E1A 100%)',
            }}
          />
          {/* Underside soft wall shadow of the rail */}
          <div className="h-5 w-full bg-gradient-to-b from-charcoal/15 to-transparent" />
        </div>

        {/* Scrollable / Swipeable Hanging Garments Track */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex items-start gap-6 sm:gap-8 lg:gap-10 overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 sm:px-10 lg:px-16 pb-10 pt-0.5 cursor-grab active:cursor-grabbing"
        >
          {products.map((product, idx) => (
            <HangingJacketItem
              key={product.id}
              product={product}
              collectionName={getCollectionName(product.collectionId)}
              currency={settings.currency}
              index={idx}
              hoveredId={hoveredId}
              onHoverStart={setHoveredId}
              onHoverEnd={() => setHoveredId(null)}
              viewDetailsLabel={t.rail.viewDetails}
            />
          ))}
        </div>
      </div>

      {/* Mobile & Desktop Quick Index Indicator */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mt-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {products.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              aria-label={`Focus ${p.name}`}
              onClick={() => {
                if (!scrollRef.current) return;
                const target = scrollRef.current.children[idx] as HTMLElement | undefined;
                target?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
              }}
              className={cn(
                'h-1.5 transition-all duration-300 rounded-full',
                idx === activeIndex ? 'w-8 bg-forest' : 'w-2 bg-jute/60 hover:bg-jute-dark'
              )}
            />
          ))}
        </div>
        <span className="text-[11px] uppercase tracking-[0.22em] text-charcoal-muted">
          {String(activeIndex + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
        </span>
      </div>
    </section>
  );
};
