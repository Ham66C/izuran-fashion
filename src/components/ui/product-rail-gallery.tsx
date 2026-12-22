import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Move,
  RotateCcw,
  RotateCw,
  Ruler,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ALL_SIZES, IZURAN_CONFIG, JacketProduct, JacketSize } from '@/data/jackets';
import { buildJacketOrderWhatsAppUrl } from '@/lib/whatsapp';
import { useLocale } from '@/context/LocaleContext';
import { cn, formatPrice } from '@/lib/utils';
import { SizeGuideModal } from '@/components/product/SizeGuideModal';

export interface ClothingRailHeroProps {
  products: JacketProduct[];
  className?: string;
}

/**
 * Realistic sculpted dark-walnut & brushed-bronze atelier garment hanger
 */
const SculptedHanger: React.FC<{ lifted?: boolean }> = ({ lifted = false }) => (
  <svg
    viewBox="0 0 240 86"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[62%] max-w-[190px] mx-auto -mb-8 sm:-mb-9 relative z-10 pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="railBronzeHook" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E4CBA0" />
        <stop offset="48%" stopColor="#B59461" />
        <stop offset="100%" stopColor="#72562E" />
      </linearGradient>
      <linearGradient id="walnutHanger" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#5C4433" />
        <stop offset="50%" stopColor="#3B2A1E" />
        <stop offset="100%" stopColor="#241911" />
      </linearGradient>
    </defs>

    {/* Curved bronze hook looping over the horizontal rail */}
    <path
      d="M111 14C111 6.5 117 3 122 3C128.5 3 132 7.5 132 13C132 18.5 126.5 21.5 120 25V36"
      stroke="url(#railBronzeHook)"
      strokeWidth="3.8"
      strokeLinecap="round"
    />
    {/* Brass collar ferrule */}
    <rect x="115" y="33" width="10" height="8" rx="2" fill="url(#railBronzeHook)" />

    {/* Contoured sculpted wooden shoulder bar */}
    <path
      d="M120 40C90 41 52 56 16 76C12 78.5 14 84 20 83C54 75 88 64 120 64C152 64 186 75 220 83C226 84 228 78.5 224 76C188 56 150 41 120 40Z"
      fill="url(#walnutHanger)"
      style={{
        filter: lifted
          ? 'drop-shadow(0 12px 16px rgba(36, 29, 24, 0.28))'
          : 'drop-shadow(0 4px 8px rgba(36, 29, 24, 0.18))',
      }}
    />
    {/* Subtle brass inlay plate */}
    <rect x="108" y="49" width="24" height="4.5" rx="1" fill="url(#railBronzeHook)" opacity="0.82" />
  </svg>
);

interface HangingGarmentProps {
  jacket: JacketProduct;
  index: number;
  hoveredId: string | null;
  liftedId: string | null;
  onHoverStart: (id: string) => void;
  onHoverEnd: () => void;
  onSelect: (jacket: JacketProduct) => void;
}

const HangingGarment: React.FC<HangingGarmentProps> = ({
  jacket,
  index,
  hoveredId,
  liftedId,
  onHoverStart,
  onHoverEnd,
  onSelect,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const itemRef = useRef<HTMLDivElement>(null);

  const isHovered = hoveredId === jacket.id;
  const isLifted = liftedId === jacket.id;
  const isSiblingHovered = hoveredId !== null && !isHovered;

  const rawSwing = useMotionValue(0);
  const swingZ = useSpring(rawSwing, { stiffness: 135, damping: 13, mass: 1.2 });

  const handleMouseEnter = () => {
    onHoverStart(jacket.id);
    if (!prefersReducedMotion) {
      rawSwing.set(index % 2 === 0 ? 2.6 : -2.6);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    rawSwing.set(-relX * 7.5);
  };

  const handleMouseLeave = () => {
    onHoverEnd();
    rawSwing.set(0);
  };

  return (
    <motion.div
      ref={itemRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformOrigin: '50% 10px',
        rotateZ: prefersReducedMotion ? 0 : swingZ,
      }}
      animate={{
        y: isLifted ? -28 : isHovered ? 6 : 0,
        scale: isLifted ? 1.04 : isHovered ? 1.06 : 1,
        opacity: isLifted ? 0.25 : isSiblingHovered ? 0.72 : 1,
      }}
      transition={{ type: 'spring', stiffness: 210, damping: 22 }}
      className={cn(
        'relative flex-shrink-0 snap-center w-[74vw] sm:w-[290px] md:w-[300px] lg:w-[310px] pt-0 select-none',
        isHovered ? 'z-30' : 'z-10'
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(jacket)}
        aria-label={`Lift and inspect ${jacket.name}`}
        className="group w-full text-center focus:outline-none cursor-pointer"
      >
        {/* Sculpted hanger resting directly on the horizontal metallic rail */}
        <SculptedHanger lifted={isHovered || isLifted} />

        {/* Real Transparent WEBP Jacket Photograph — NO box, NO card, NO background container */}
        <div className="relative px-2">
          <img
            src={jacket.cutoutImage}
            alt={`${jacket.name} — Moroccan Amazigh Jacket`}
            loading={index < 2 ? 'eager' : 'lazy'}
            draggable={false}
            className={cn(
              'w-full h-[330px] sm:h-[360px] md:h-[380px] object-contain mx-auto transition-all duration-500',
              isHovered
                ? 'drop-shadow-[0_28px_32px_rgba(36,29,24,0.28)]'
                : 'drop-shadow-[0_18px_22px_rgba(36,29,24,0.16)]'
            )}
          />
        </div>

        {/* Minimal Floating Garment Label below hem */}
        <div className="mt-5 px-2 space-y-1">
          <p className="text-[10px] uppercase tracking-[0.26em] text-espresso-soft">
            No. {jacket.code} · {jacket.collection}
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl text-espresso group-hover:text-terracotta transition-colors">
            {jacket.name}
          </h3>
          <p className="text-xs font-medium tracking-[0.12em] text-espresso-muted">
            {formatPrice(jacket.price, IZURAN_CONFIG.currency)}
          </p>
        </div>
      </button>
    </motion.div>
  );
};

/**
 * Clean, distraction-free Product Inspection Overlay opened when a jacket is lifted from the rail.
 * Supports multi-frame photographic 360° scrubbing when real angle sequences exist, or smooth
 * view switching + optical zoom inspection across all authentic available photographs.
 */
const JacketInspectionModal: React.FC<{
  jacket: JacketProduct | null;
  onClose: () => void;
}> = ({ jacket, onClose }) => {
  const { t } = useLocale();
  const [activeViewIdx, setActiveViewIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<JacketSize | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [frame360, setFrame360] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0, frame: 0 });

  useEffect(() => {
    setActiveViewIdx(0);
    setSelectedSize(null);
    setSizeError(false);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setFrame360(0);
  }, [jacket?.id]);

  useEffect(() => {
    if (!jacket) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [jacket, onClose]);

  if (!jacket) return null;

  const has360 = Boolean(jacket.sequence360 && jacket.sequence360.length >= 6);
  const activeView = jacket.views[activeViewIdx] ?? jacket.views[0];
  const displaySrc = has360 && activeViewIdx === -1
    ? jacket.sequence360![frame360]
    : activeView?.src ?? jacket.frontImage;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      frame: frame360,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;

    if (has360 && activeViewIdx === -1 && jacket.sequence360) {
      const total = jacket.sequence360.length;
      const deltaFrames = Math.round(dx / 18);
      setFrame360((((dragStart.current.frame + deltaFrames) % total) + total) % total);
    } else if (zoom > 1) {
      const limit = (zoom - 1) * 180;
      setPan({
        x: Math.max(-limit, Math.min(limit, dragStart.current.panX + dx)),
        y: Math.max(-limit, Math.min(limit, dragStart.current.panY + dy)),
      });
    }
  };

  const handlePointerUp = () => setIsDragging(false);

  const handleOrderWhatsApp = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    const url = buildJacketOrderWhatsAppUrl(
      jacket,
      selectedSize,
      `${window.location.origin}/jacket/${jacket.slug}`
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[70] bg-espresso/55 backdrop-blur-sm flex items-center justify-center p-0 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-6xl min-h-screen sm:min-h-0 sm:max-h-[92vh] bg-ivory text-espresso shadow-atelier overflow-y-auto grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Close & Return to Rail */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Return jacket to rail"
            className="absolute top-4 right-4 z-30 inline-flex items-center gap-2 px-3.5 py-2 bg-ivory/90 backdrop-blur-sm border border-sand-dark/40 text-[10px] uppercase tracking-[0.2em] text-espresso hover:border-espresso transition-colors"
          >
            <span className="hidden sm:inline">{t.detail.backToRail}</span>
            <X className="w-4 h-4" />
          </button>

          {/* LEFT: Large Photography Inspection Stage */}
          <div className="lg:col-span-7 bg-ivory-warm/75 flex flex-col justify-between p-5 sm:p-8">
            <div className="flex items-center justify-between gap-2 pb-3">
              <span className="text-[10px] uppercase tracking-[0.24em] text-espresso-soft">
                No. {jacket.code} · {activeView?.label ?? '360° View'}
              </span>
              <div className="flex items-center gap-1 pr-20 sm:pr-0">
                <button
                  type="button"
                  aria-label="Zoom out"
                  disabled={zoom <= 1}
                  onClick={() => {
                    const next = Math.max(1, Number((zoom - 0.5).toFixed(2)));
                    setZoom(next);
                    if (next === 1) setPan({ x: 0, y: 0 });
                  }}
                  className="w-8 h-8 flex items-center justify-center border border-sand-dark/40 bg-ivory text-espresso disabled:opacity-35 hover:border-espresso"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Zoom in"
                  disabled={zoom >= 2.5}
                  onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                  className="w-8 h-8 flex items-center justify-center border border-sand-dark/40 bg-ivory text-espresso disabled:opacity-35 hover:border-espresso"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    aria-label="Reset zoom"
                    onClick={() => {
                      setZoom(1);
                      setPan({ x: 0, y: 0 });
                    }}
                    className="w-8 h-8 flex items-center justify-center border border-sand-dark/40 bg-ivory text-espresso hover:border-espresso"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Image Canvas */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onDoubleClick={() => {
                if (zoom > 1) {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                } else {
                  setZoom(2);
                }
              }}
              className={cn(
                'relative w-full h-[46vh] sm:h-[56vh] overflow-hidden flex items-center justify-center touch-none select-none',
                has360 && activeViewIdx === -1
                  ? 'cursor-ew-resize'
                  : zoom > 1
                    ? 'cursor-grab active:cursor-grabbing'
                    : 'cursor-zoom-in'
              )}
            >
              <img
                src={displaySrc}
                alt={`${jacket.name} — ${activeView?.label ?? 'Inspection'}`}
                draggable={false}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transition: isDragging ? 'none' : 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="max-h-full max-w-full object-contain"
              />

              {zoom > 1 && (
                <div className="absolute bottom-3 left-3 px-3 py-1 bg-ivory/90 text-[10px] uppercase tracking-[0.18em] text-espresso flex items-center gap-1.5 border border-sand-dark/30">
                  <Move className="w-3 h-3" />
                  <span>Drag to inspect weave · {zoom.toFixed(1)}×</span>
                </div>
              )}
            </div>

            {/* Genuine Available Views Switcher */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
              {has360 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveViewIdx(-1);
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                  }}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors',
                    activeViewIdx === -1
                      ? 'bg-espresso text-ivory border-espresso'
                      : 'bg-ivory text-espresso-muted border-sand-dark/40 hover:border-espresso'
                  )}
                >
                  <RotateCw className="w-3 h-3" />
                  <span>360° Drag</span>
                </button>
              )}
              {jacket.views.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setActiveViewIdx(idx);
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                  }}
                  className={cn(
                    'px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors',
                    activeViewIdx === idx
                      ? 'bg-espresso text-ivory border-espresso'
                      : 'bg-ivory text-espresso-muted border-sand-dark/40 hover:border-espresso'
                  )}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Clean Product Details & WhatsApp Ordering */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="space-y-1.5 pr-16">
                <p className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium">
                  {jacket.collection} · No. {jacket.code}
                </p>
                <h2 className="font-serif text-4xl text-espresso leading-tight">{jacket.name}</h2>
                <p className="font-serif text-2xl text-espresso-muted pt-1">
                  {formatPrice(jacket.price, IZURAN_CONFIG.currency)}
                </p>
              </div>

              <p className="text-sm text-espresso-muted leading-relaxed">{jacket.description}</p>

              {/* Size Selector */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-espresso font-medium">
                    {t.detail.selectSize}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-espresso-muted hover:text-terracotta underline underline-offset-4"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>{t.detail.sizeGuide}</span>
                  </button>
                </div>

                <div className="grid grid-cols-6 gap-2">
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
                          'h-11 text-xs tracking-[0.14em] border transition-colors',
                          active
                            ? 'bg-espresso text-ivory border-espresso font-semibold'
                            : available
                              ? 'bg-ivory border-sand-dark/50 text-espresso hover:border-espresso'
                              : 'bg-ivory-warm/50 border-sand/40 text-espresso-soft/40 line-through cursor-not-allowed'
                        )}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {sizeError && (
                  <p className="text-xs text-terracotta font-medium">{t.detail.sizeRequired}</p>
                )}
              </div>

              {/* Material & Craft Notes */}
              <div className="space-y-3 pt-4 border-t border-sand/60 text-xs text-espresso-muted">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-espresso font-medium mb-0.5">
                    {t.detail.fabric}
                  </span>
                  <p className="leading-relaxed">{jacket.fabric}</p>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-espresso font-medium mb-0.5">
                    {t.detail.craftsmanship}
                  </span>
                  <p className="leading-relaxed">{jacket.craftsmanship}</p>
                </div>
              </div>
            </div>

            {/* Primary WhatsApp Order Action */}
            <div className="space-y-3 pt-4 border-t border-sand/60">
              <button
                type="button"
                onClick={handleOrderWhatsApp}
                className="w-full py-4 bg-espresso text-ivory hover:bg-terracotta text-xs uppercase tracking-[0.22em] font-medium flex items-center justify-center gap-2.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.detail.orderWhatsapp}</span>
              </button>

              <Link
                to={`/jacket/${jacket.slug}`}
                onClick={onClose}
                className="w-full py-2.5 text-[10px] uppercase tracking-[0.2em] text-espresso-soft hover:text-espresso flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Open Full Jacket Page</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </>
  );
};

/**
 * ClothingRailHero — Signature Photography-Based Hanging Jacket Showroom
 */
export const ClothingRailHero: React.FC<ClothingRailHeroProps> = ({ products, className }) => {
  const { t } = useLocale();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedJacket, setSelectedJacket] = useState<JacketProduct | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollRail = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    const step = Math.min(scrollRef.current.clientWidth * 0.72, 420);
    scrollRef.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const el = scrollRef.current;
    const itemW = el.scrollWidth / Math.max(products.length, 1);
    const idx = Math.round(el.scrollLeft / itemW);
    setActiveIndex(Math.max(0, Math.min(products.length - 1, idx)));
  };

  return (
    <section
      id="jacket-rail"
      className={cn(
        'relative py-20 sm:py-28 bg-gradient-to-b from-ivory via-ivory-warm/55 to-ivory overflow-hidden border-y border-sand/50',
        className
      )}
    >
      {/* Subtle sunlit wall gallery glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 42% at 50% 10%, rgba(216, 197, 165, 0.35), transparent 70%)',
        }}
      />

      {/* Section Header */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-12 sm:mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-terracotta font-medium">
              {t.rail.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-light tracking-tight">
              {t.rail.title}
            </h2>
            <p className="text-sm text-espresso-muted max-w-xl leading-relaxed">
              {t.rail.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline-block text-[10px] uppercase tracking-[0.22em] text-espresso-soft mr-2">
              {t.rail.hint}
            </span>
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll rail left"
              className="w-11 h-11 rounded-full border border-espresso/20 bg-ivory/80 hover:bg-espresso hover:text-ivory flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll rail right"
              className="w-11 h-11 rounded-full border border-espresso/20 bg-ivory/80 hover:bg-espresso hover:text-ivory flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Physical Brushed-Bronze Horizontal Clothing Rail */}
      <div className="relative">
        {/* Ceiling Drop-Rods */}
        <div className="hidden md:block absolute left-[12%] -top-12 h-16 w-[2px] bg-gradient-to-b from-bronze/20 via-bronze/75 to-bronze-dark pointer-events-none z-10" />
        <div className="hidden md:block absolute right-[12%] -top-12 h-16 w-[2px] bg-gradient-to-b from-bronze/20 via-bronze/75 to-bronze-dark pointer-events-none z-10" />

        {/* Horizontal Metallic Rail Bar */}
        <div className="absolute left-0 right-0 top-[10px] z-10 pointer-events-none">
          <div
            className="h-[11px] w-full shadow-md"
            style={{
              background:
                'linear-gradient(180deg, #EBD7B4 0%, #C29F68 35%, #7D6035 72%, #47361C 100%)',
            }}
          />
          <div className="h-5 w-full bg-gradient-to-b from-espresso/12 to-transparent" />
        </div>

        {/* Hanging Transparent WEBP Jackets Track */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex items-start gap-4 sm:gap-8 lg:gap-10 overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 sm:px-12 lg:px-16 pb-10 pt-0.5 cursor-grab active:cursor-grabbing"
        >
          {products.map((jacket, idx) => (
            <HangingGarment
              key={jacket.id}
              jacket={jacket}
              index={idx}
              hoveredId={hoveredId}
              liftedId={selectedJacket?.id ?? null}
              onHoverStart={setHoveredId}
              onHoverEnd={() => setHoveredId(null)}
              onSelect={setSelectedJacket}
            />
          ))}
        </div>
      </div>

      {/* Rail Progress Indicator */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mt-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {products.map((j, idx) => (
            <button
              key={j.id}
              type="button"
              aria-label={`Jump to ${j.name}`}
              onClick={() => {
                if (!scrollRef.current) return;
                const el = scrollRef.current.children[idx] as HTMLElement | undefined;
                el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
              }}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                idx === activeIndex ? 'w-8 bg-espresso' : 'w-2 bg-sand-dark/60 hover:bg-bronze'
              )}
            />
          ))}
        </div>
        <span className="text-[10px] uppercase tracking-[0.24em] text-espresso-soft">
          {String(activeIndex + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
        </span>
      </div>

      {/* Lifted Jacket Inspection Overlay */}
      <AnimatePresence>
        {selectedJacket && (
          <JacketInspectionModal
            jacket={selectedJacket}
            onClose={() => setSelectedJacket(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ClothingRailHero;
