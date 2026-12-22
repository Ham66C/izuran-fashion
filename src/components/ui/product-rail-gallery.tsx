import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  Minus,
  Move,
  Plus,
  RotateCcw,
  Ruler,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ALL_SIZES,
  COLLECTIONS,
  CollectionKey,
  IZURAN_CONFIG,
  JacketProduct,
  JacketSize,
} from '@/data/jackets';
import { buildJacketOrderWhatsAppUrl } from '@/lib/whatsapp';
import { useLocale } from '@/context/LocaleContext';
import { cn, formatPrice } from '@/lib/utils';
import { SizeGuideModal } from '@/components/product/SizeGuideModal';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export interface ClothingRailHeroProps {
  products: JacketProduct[];
  className?: string;
}

/**
 * Realistic boutique coat hanger with subtle layered transparency:
 * - Brushed-chrome hook remains clearly connected to the top horizontal metal rail
 * - Sculpted dark-walnut wooden shoulders use graduated semi-transparency behind the
 *   collar and shoulders so the jacket stays visually dominant while appearing naturally suspended.
 */
const HangerHookAndNeck: React.FC = () => {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg
      viewBox="0 0 260 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[70%] max-w-[205px] mx-auto -mb-[28px] sm:-mb-[32px] relative z-0 pointer-events-none select-none overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-chrome`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#857E75" />
          <stop offset="34%" stopColor="#F5F1E9" />
          <stop offset="62%" stopColor="#C4BCB0" />
          <stop offset="100%" stopColor="#544D44" />
        </linearGradient>
        <linearGradient id={`${uid}-brass`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7A5D34" />
          <stop offset="40%" stopColor="#E6CE9E" />
          <stop offset="72%" stopColor="#B59461" />
          <stop offset="100%" stopColor="#5B4423" />
        </linearGradient>
        {/* Graduated semi-transparent walnut wood — softly visible at neckline, tapering subtly toward outer shoulders */}
        <linearGradient id={`${uid}-wood`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6B4F3A" stopOpacity="0.52" />
          <stop offset="42%" stopColor="#463122" stopOpacity="0.44" />
          <stop offset="82%" stopColor="#2B1C13" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#1B110B" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={`${uid}-fade`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
        </linearGradient>
        <mask id={`${uid}-mask`}>
          <rect x="0" y="40" width="260" height="60" fill={`url(#${uid}-fade)`} />
        </mask>
        <linearGradient id={`${uid}-bevel`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8A684E" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#DFBE9C" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#8A684E" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Contact shadow where hook wraps directly over the top horizontal metal rail */}
      <ellipse cx="130" cy="14" rx="10" ry="3" fill="#1A1410" opacity="0.32" />

      {/* Curved metal hook — stays crisp and visibly connected to the top rail */}
      <g opacity="0.92">
        <path
          d="M120 17C120 7.5 125 3.5 130.5 3.5C136.5 3.5 140.5 8 140.5 14C140.5 20 135.5 23.5 130 27.5V43"
          stroke="#1A1410"
          strokeOpacity="0.2"
          strokeWidth="5"
          strokeLinecap="round"
          transform="translate(1.1 1.3)"
        />
        <path
          d="M120 17C120 7.5 125 3.5 130.5 3.5C136.5 3.5 140.5 8 140.5 14C140.5 20 135.5 23.5 130 27.5V43"
          stroke={`url(#${uid}-chrome)`}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M121.5 13.5C122 8.2 126 5.2 130.5 5.2C135 5.2 138 8.2 138.4 12.5"
          stroke="#FFFFFF"
          strokeOpacity="0.62"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>

      {/* Machined brass collar ferrule — subtle natural presence */}
      <rect x="125" y="39" width="10" height="9" rx="1.8" fill={`url(#${uid}-brass)`} opacity="0.72" />

      {/* Semi-transparent sculpted walnut wooden shoulders tucked naturally behind collar */}
      <g mask={`url(#${uid}-mask)`}>
        <path
          d="M130 47C102 47.6 60 62 20 84.5C15.5 87 17.5 94 25 92.5C60 84.5 96 73.5 130 73.5C164 73.5 200 84.5 235 92.5C242.5 94 244.5 87 240 84.5C200 62 158 47.6 130 47Z"
          fill={`url(#${uid}-wood)`}
        />
        <path
          d="M25 85C63 63.5 103 49.8 130 49.4C157 49.8 197 63.5 235 85"
          stroke={`url(#${uid}-bevel)`}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <rect
          x="117"
          y="56.5"
          width="26"
          height="5"
          rx="1"
          fill={`url(#${uid}-brass)`}
          opacity="0.48"
        />
      </g>
    </svg>
  );
};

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
  const { locale } = useLocale();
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
      rawSwing.set(index % 2 === 0 ? 2.5 : -2.5);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    rawSwing.set(-relX * 7);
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
        y: isLifted ? -24 : isHovered ? 6 : 0,
        scale: isLifted ? 1.04 : isHovered ? 1.055 : 1,
        opacity: isLifted ? 0.25 : isSiblingHovered ? 0.74 : 1,
      }}
      transition={{ type: 'spring', stiffness: 210, damping: 22 }}
      className={cn(
        'relative flex-shrink-0 snap-center w-[74vw] sm:w-[285px] md:w-[295px] lg:w-[305px] pt-0 select-none',
        isHovered ? 'z-30' : 'z-10'
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(jacket)}
        aria-label={`Inspect ${jacket.name}`}
        className="group w-full text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze rounded-sm cursor-pointer"
      >
        <HangerHookAndNeck />

        {/* Real Transparent WEBP Jacket Photograph — naturally suspended from hanger */}
        <div className="relative px-2 z-10">
          <img
            src={jacket.cutoutImage}
            alt={`${jacket.name} — IZURAN`}
            width={600}
            height={750}
            loading={index < 2 ? 'eager' : 'lazy'}
            draggable={false}
            className={cn(
              'w-full h-[310px] sm:h-[350px] md:h-[375px] object-contain object-top mx-auto transition-all duration-500 relative z-10',
              isHovered
                ? 'drop-shadow-[0_30px_30px_rgba(36,29,24,0.28)]'
                : 'drop-shadow-[0_20px_22px_rgba(36,29,24,0.18)]'
            )}
          />
        </div>

        {/* Clean Unobstructed Product Label below hem */}
        <div className="mt-6 px-2 space-y-1">
          <p className="text-[10px] uppercase tracking-[0.22em] text-espresso-soft">
            {jacket.code} · {jacket.collectionLabel[locale]}
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl text-espresso group-hover:text-terracotta transition-colors">
            {jacket.name}
          </h3>
          <p className="text-xs font-medium tracking-[0.1em] text-espresso-muted">
            {formatPrice(jacket.price, IZURAN_CONFIG.currency)}
          </p>
        </div>
      </button>
    </motion.div>
  );
};

/**
 * Fully responsive mobile-first Product Inspection Experience:
 * - Mobile: Full-screen dedicated scrollable view with sticky top close bar, swipeable gallery,
 *   uncropped photography, complete details, and sticky bottom WhatsApp Order bar.
 * - Desktop: Centered luxury gallery modal with large photo + thumbnails & clean detail panel.
 * - Locks body scroll cleanly and restores original scroll position on close.
 */
const JacketInspectionModal: React.FC<{
  jacket: JacketProduct | null;
  onClose: () => void;
}> = ({ jacket, onClose }) => {
  const { locale, t } = useLocale();
  const [activeViewIdx, setActiveViewIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<JacketSize | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const swipeStartX = useRef<number | null>(null);

  // Lock background page scroll & restore exact scrollY on close
  useEffect(() => {
    if (!jacket) return;
    const savedScrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      window.scrollTo(0, savedScrollY);
    };
  }, [jacket, onClose]);

  useEffect(() => {
    setActiveViewIdx(0);
    setSelectedSize(null);
    setQuantity(1);
    setSizeError(false);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [jacket?.id]);

  if (!jacket) return null;

  const views = jacket.views;
  const activeView = views[activeViewIdx] ?? views[0];
  const hasMultipleViews = views.length > 1;

  const goView = (nextIdx: number) => {
    const safe = ((nextIdx % views.length) + views.length) % views.length;
    setActiveViewIdx(safe);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom > 1) {
      setIsDragging(true);
      dragStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (hasMultipleViews) {
      swipeStartX.current = e.clientX;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || zoom <= 1) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    const limit = (zoom - 1) * 180;
    setPan({
      x: Math.max(-limit, Math.min(limit, dragStart.current.panX + dx)),
      y: Math.max(-limit, Math.min(limit, dragStart.current.panY + dy)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      return;
    }
    if (swipeStartX.current !== null && hasMultipleViews) {
      const dx = e.clientX - swipeStartX.current;
      swipeStartX.current = null;
      if (Math.abs(dx) > 45) {
        goView(activeViewIdx + (dx < 0 ? 1 : -1));
      }
    }
  };

  const handleOrderWhatsApp = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    const url = buildJacketOrderWhatsAppUrl(
      jacket,
      selectedSize,
      quantity,
      `${window.location.origin}/jacket/${jacket.slug}`,
      locale
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const totalPrice = formatPrice(jacket.price * quantity, IZURAN_CONFIG.currency);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[70] bg-espresso/60 backdrop-blur-sm flex items-stretch lg:items-center justify-center lg:p-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={jacket.name}
          className="relative w-full h-[100dvh] lg:h-auto lg:max-h-[90vh] lg:max-w-6xl bg-ivory text-espresso shadow-atelier flex flex-col lg:grid lg:grid-cols-12 overflow-hidden"
        >
          {/* MOBILE STICKY TOP HEADER — Always accessible Close button + Name */}
          <div className="lg:hidden shrink-0 h-14 px-4 bg-ivory/95 backdrop-blur-md border-b border-sand/70 flex items-center justify-between gap-3 z-30">
            <div className="min-w-0">
              <p className="font-serif text-xl text-espresso truncate leading-tight">
                {jacket.name}
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-espresso-soft truncate">
                {jacket.collectionLabel[locale]} · {formatPrice(jacket.price, IZURAN_CONFIG.currency)}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.detail.backToRail}
              className="w-10 h-10 shrink-0 rounded-full border border-espresso/20 bg-ivory-soft flex items-center justify-center text-espresso hover:bg-espresso hover:text-ivory transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* DESKTOP CLOSE BUTTON */}
          <button
            type="button"
            onClick={onClose}
            aria-label={t.detail.backToRail}
            className="hidden lg:inline-flex absolute top-5 end-5 z-30 items-center gap-2 rounded-full px-4 h-10 bg-ivory/95 backdrop-blur-sm border border-espresso/20 text-[10px] uppercase tracking-[0.18em] text-espresso hover:bg-espresso hover:text-ivory transition-colors"
          >
            <span>{t.detail.backToRail}</span>
            <X className="w-3.5 h-3.5" />
          </button>

          {/* SINGLE SCROLLABLE BODY ON MOBILE / SPLIT PANELS ON DESKTOP */}
          <div className="flex-1 overflow-y-auto overscroll-contain lg:contents">
            {/* LEFT PANEL: PHOTOGRAPHY GALLERY */}
            <div className="lg:col-span-7 bg-ivory-warm/75 p-4 sm:p-6 lg:p-8 flex flex-col justify-between lg:overflow-y-auto">
              {/* Top Gallery Bar: Transparency Badge + Counter + Zoom */}
              <div className="flex items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-full bg-ivory border border-sand-dark/40 text-[10px] uppercase tracking-[0.16em] text-espresso-muted">
                    {jacket.mediaType === 'reference'
                      ? t.detail.referenceBadge
                      : t.detail.conceptBadge}
                  </span>
                  {hasMultipleViews && (
                    <span className="text-[11px] font-medium text-espresso-soft">
                      {activeViewIdx + 1} / {views.length}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    disabled={zoom <= 1}
                    onClick={() => {
                      const next = Math.max(1, Number((zoom - 0.5).toFixed(2)));
                      setZoom(next);
                      if (next === 1) setPan({ x: 0, y: 0 });
                    }}
                    className="w-9 h-9 rounded-full flex items-center justify-center border border-espresso/20 bg-ivory text-espresso disabled:opacity-35 hover:border-espresso transition-colors"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    disabled={zoom >= 2.5}
                    onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                    className="w-9 h-9 rounded-full flex items-center justify-center border border-espresso/20 bg-ivory text-espresso disabled:opacity-35 hover:border-espresso transition-colors"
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
                      className="w-9 h-9 rounded-full flex items-center justify-center border border-espresso/20 bg-ivory text-espresso hover:border-espresso transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Main Uncropped Photo Stage */}
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={cn(
                  'relative w-full h-[44svh] sm:h-[50svh] lg:h-[54vh] overflow-hidden flex items-center justify-center select-none',
                  zoom > 1 ? 'cursor-grab active:cursor-grabbing touch-none' : 'touch-pan-y'
                )}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeView.id}
                    src={activeView.src}
                    alt={`${jacket.name} — ${activeView.label[locale]}`}
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.2 }}
                    draggable={false}
                    style={{
                      transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                      transition: isDragging
                        ? 'none'
                        : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className="max-h-full max-w-full object-contain"
                  />
                </AnimatePresence>

                {/* Prev / Next Overlay Arrows when multiple photos exist */}
                {hasMultipleViews && zoom === 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => goView(activeViewIdx - 1)}
                      aria-label="Previous photo"
                      className="absolute start-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-ivory/90 border border-espresso/15 flex items-center justify-center text-espresso hover:bg-espresso hover:text-ivory transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goView(activeViewIdx + 1)}
                      aria-label="Next photo"
                      className="absolute end-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-ivory/90 border border-espresso/15 flex items-center justify-center text-espresso hover:bg-espresso hover:text-ivory transition-colors"
                    >
                      <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                    </button>
                  </>
                )}

                {zoom > 1 && (
                  <div className="absolute bottom-3 start-3 px-3 py-1 rounded-full bg-ivory/95 border border-sand-dark/35 text-[10px] uppercase tracking-[0.14em] flex items-center gap-1.5">
                    <Move className="w-3 h-3" />
                    <span>
                      {t.detail.dragToInspect} · {zoom.toFixed(1)}×
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnail Navigation Strip (Dedicated to THIS jacket only) */}
              <div className="pt-4">
                <div className="flex items-center justify-center gap-2.5 overflow-x-auto no-scrollbar py-1">
                  {views.map((view, idx) => {
                    const isActive = idx === activeViewIdx;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => goView(idx)}
                        className={cn(
                          'group relative shrink-0 w-16 sm:w-20 aspect-[4/5] overflow-hidden border transition-all bg-ivory',
                          isActive
                            ? 'border-espresso ring-1 ring-espresso'
                            : 'border-sand-dark/45 opacity-75 hover:opacity-100 hover:border-espresso/60'
                        )}
                      >
                        <img
                          src={view.src}
                          alt={view.label[locale]}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <span className="sr-only">{view.label[locale]}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-center text-[10px] uppercase tracking-[0.18em] text-espresso-soft mt-2">
                  {activeView.label[locale]}
                </p>
              </div>
            </div>

            {/* RIGHT PANEL: PRODUCT INFORMATION & ORDERING */}
            <div className="lg:col-span-5 p-5 sm:p-8 lg:p-9 lg:overflow-y-auto flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="hidden lg:block space-y-1.5 pe-28">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-terracotta font-medium">
                    {jacket.collectionLabel[locale]} · {jacket.code}
                  </p>
                  <h2 className="font-serif text-4xl text-espresso leading-tight">{jacket.name}</h2>
                  <p className="font-serif text-2xl text-espresso-muted pt-0.5">
                    {formatPrice(jacket.price, IZURAN_CONFIG.currency)}
                  </p>
                </div>

                <p className="text-sm text-espresso-muted leading-relaxed">
                  {jacket.description[locale]}
                </p>

                {/* Size Selector */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-espresso font-medium">
                      {t.detail.selectSize}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      className="inline-flex items-center gap-1.5 text-[11px] text-espresso-muted hover:text-terracotta underline underline-offset-4 transition-colors"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>{t.detail.sizeGuide}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-6 gap-2" dir="ltr">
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
                            'h-11 rounded-md text-xs font-medium tracking-[0.1em] border transition-all',
                            active
                              ? 'bg-espresso text-ivory border-espresso shadow-sm'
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

                  {sizeError && (
                    <p className="text-xs text-terracotta font-medium">{t.detail.sizeRequired}</p>
                  )}
                </div>

                {/* Quantity Selector */}
                <div className="flex items-center justify-between py-3 border-y border-sand/60">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-espresso font-medium">
                    {t.detail.quantity}
                  </span>
                  <div className="inline-flex items-center rounded-full border border-espresso/20 bg-ivory-soft p-0.5">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-espresso hover:bg-ivory-warm transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-medium text-espresso">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-espresso hover:bg-ivory-warm transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Fabric, Craftsmanship & Colorway */}
                <div className="space-y-3 text-xs text-espresso-muted">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-espresso font-medium mb-0.5">
                      {t.detail.colorway}
                    </span>
                    <p>{jacket.colorway[locale]}</p>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-espresso font-medium mb-0.5">
                      {t.detail.fabric}
                    </span>
                    <p className="leading-relaxed">{jacket.fabric[locale]}</p>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-espresso font-medium mb-0.5">
                      {t.detail.craftsmanship}
                    </span>
                    <p className="leading-relaxed">{jacket.craftsmanship[locale]}</p>
                  </div>
                </div>
              </div>

              {/* Desktop WhatsApp Order CTA */}
              <div className="hidden lg:block space-y-3 pt-4 border-t border-sand/60">
                <button
                  type="button"
                  onClick={handleOrderWhatsApp}
                  className="btn-primary w-full h-12"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>
                    {t.detail.orderWhatsapp} · {totalPrice}
                  </span>
                </button>

                <Link
                  to={`/jacket/${jacket.slug}`}
                  onClick={onClose}
                  className="w-full py-2 text-[10px] uppercase tracking-[0.18em] text-espresso-soft hover:text-espresso flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{t.detail.openFullPage}</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>

          {/* MOBILE STICKY BOTTOM WHATSAPP ORDER BAR */}
          <div className="lg:hidden shrink-0 bg-ivory/95 backdrop-blur-md border-t border-sand px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center justify-between gap-3 z-30">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-espresso">{totalPrice}</p>
              <p className="text-[11px] text-espresso-muted truncate">
                {selectedSize ? `${t.sizeGuide.size}: ${selectedSize} · ×${quantity}` : t.detail.selectSize}
              </p>
            </div>
            <button
              type="button"
              onClick={handleOrderWhatsApp}
              className="btn-primary h-11 px-5 shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{t.detail.orderWhatsapp}</span>
            </button>
          </div>
        </motion.div>
      </motion.div>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </>
  );
};

export const ClothingRailHero: React.FC<ClothingRailHeroProps> = ({ products, className }) => {
  const { locale, isRtl, t } = useLocale();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeCollection, setActiveCollection] = useState<'all' | CollectionKey>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedJacket, setSelectedJacket] = useState<JacketProduct | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleProducts = useMemo(() => {
    if (activeCollection === 'all') return products;
    return products.filter((p) => p.collectionKey === activeCollection);
  }, [products, activeCollection]);

  const scrollRail = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    const step = Math.min(scrollRef.current.clientWidth * 0.72, 400);
    const signedDir = isRtl ? -dir : dir;
    scrollRef.current.scrollBy({ left: signedDir * step, behavior: 'smooth' });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const el = scrollRef.current;
    const itemW = el.scrollWidth / Math.max(visibleProducts.length, 1);
    const idx = Math.round(Math.abs(el.scrollLeft) / itemW);
    setActiveIndex(Math.max(0, Math.min(visibleProducts.length - 1, idx)));
  };

  return (
    <section
      id="jacket-rail"
      className={cn(
        'relative py-20 sm:py-28 bg-gradient-to-b from-ivory via-ivory-warm/55 to-ivory overflow-hidden border-y border-sand/50',
        className
      )}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 42% at 50% 10%, rgba(216, 197, 165, 0.35), transparent 70%)',
        }}
      />

      {/* Header + Collection Filters */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-10 sm:mb-14 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <p className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium">
              {t.rail.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso font-light tracking-tight">
              {t.rail.title}
            </h2>
            <p className="text-sm text-espresso-muted max-w-xl leading-relaxed">
              {t.rail.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden lg:inline-block text-[10px] uppercase tracking-[0.2em] text-espresso-soft me-2">
              {t.rail.hint}
            </span>
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll rail previous"
              className="w-11 h-11 rounded-full border border-espresso/20 bg-ivory/90 hover:bg-espresso hover:text-ivory flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll rail next"
              className="w-11 h-11 rounded-full border border-espresso/20 bg-ivory/90 hover:bg-espresso hover:text-ivory flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Minimal Collection Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => {
              setActiveCollection('all');
              setActiveIndex(0);
            }}
            className={cn(
              'shrink-0 h-9 px-4 rounded-full text-[11px] uppercase tracking-[0.16em] border transition-all',
              activeCollection === 'all'
                ? 'bg-espresso text-ivory border-espresso shadow-sm'
                : 'bg-ivory/80 text-espresso-muted border-espresso/15 hover:border-espresso/50 hover:text-espresso'
            )}
          >
            {t.rail.allCollections} ({products.length})
          </button>
          {COLLECTIONS.map((col) => {
            const count = products.filter((p) => p.collectionKey === col.key).length;
            if (count === 0) return null;
            const isActive = activeCollection === col.key;
            return (
              <button
                key={col.key}
                type="button"
                onClick={() => {
                  setActiveCollection(col.key);
                  setActiveIndex(0);
                }}
                className={cn(
                  'shrink-0 h-9 px-4 rounded-full text-[11px] uppercase tracking-[0.16em] border transition-all',
                  isActive
                    ? 'bg-espresso text-ivory border-espresso shadow-sm'
                    : 'bg-ivory/80 text-espresso-muted border-espresso/15 hover:border-espresso/50 hover:text-espresso'
                )}
              >
                {col.label[locale]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Single Top Horizontal Brushed-Bronze Metal Clothing Rail — NO side poles, NO bottom bars, NO feet */}
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[10px] z-0">
          {/* Cylindrical brushed-bronze horizontal clothing rail */}
          <div
            className="h-[13px] w-full shadow-[0_5px_12px_rgba(36,29,24,0.22)]"
            style={{
              background:
                'linear-gradient(180deg, #F1E2C6 0%, #CFAF7A 28%, #9E7B47 58%, #5B4323 86%, #352613 100%)',
            }}
          />
          {/* Subtle top specular metal reflection */}
          <div
            className="absolute inset-x-0 top-[2px] h-[2.5px] opacity-65"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, #FFF8EA 20%, #FFF8EA 80%, transparent 100%)',
            }}
          />
          {/* Soft underside shadow cast onto wall */}
          <div className="h-5 w-full bg-gradient-to-b from-espresso/12 to-transparent" />
        </div>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="relative z-10 flex items-start gap-5 sm:gap-8 lg:gap-10 overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 sm:px-12 lg:px-16 pb-12 pt-0 cursor-grab active:cursor-grabbing"
        >
          {visibleProducts.map((jacket, idx) => (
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
          {visibleProducts.map((j, idx) => (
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
        <span className="text-[10px] uppercase tracking-[0.22em] text-espresso-soft" dir="ltr">
          {String(activeIndex + 1).padStart(2, '0')} / {String(visibleProducts.length).padStart(2, '0')}
        </span>
      </div>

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
