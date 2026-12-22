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
 * Photorealistic luxury boutique coat hanger:
 * - Curved brushed-chrome swivel hook wrapping cleanly OVER the top rail pole
 * - Machined brass collar ferrule
 * - Broad, sculpted dark-walnut wooden coat hanger shoulders with natural wood sheen & brass neck plaque
 */
const SculptedHanger: React.FC<{ lifted?: boolean }> = ({ lifted = false }) => (
  <svg
    viewBox="0 0 260 98"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[68%] max-w-[205px] mx-auto -mb-11 sm:-mb-12 relative z-10 pointer-events-none select-none overflow-visible"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="rackChromeHook" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#8F8A82" />
        <stop offset="32%" stopColor="#F5F1E9" />
        <stop offset="58%" stopColor="#C8C0B4" />
        <stop offset="100%" stopColor="#5C554C" />
      </linearGradient>
      <linearGradient id="rackBrassFerrule" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#7C5E34" />
        <stop offset="40%" stopColor="#E6CE9E" />
        <stop offset="72%" stopColor="#B59461" />
        <stop offset="100%" stopColor="#5E4625" />
      </linearGradient>
      <linearGradient id="walnutCoatBody" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#6E513B" />
        <stop offset="34%" stopColor="#4A3424" />
        <stop offset="75%" stopColor="#2F1F15" />
        <stop offset="100%" stopColor="#1D130C" />
      </linearGradient>
      <linearGradient id="walnutTopBevel" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#8A684E" stopOpacity="0.25" />
        <stop offset="35%" stopColor="#C49E7C" stopOpacity="0.55" />
        <stop offset="50%" stopColor="#E2C3A3" stopOpacity="0.65" />
        <stop offset="65%" stopColor="#C49E7C" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#8A684E" stopOpacity="0.25" />
      </linearGradient>
    </defs>

    {/* Metal-on-metal contact shadow where hook rests over the rail bar */}
    <ellipse cx="130" cy="12" rx="11" ry="3.2" fill="#1A1410" opacity="0.32" />

    {/* Curved steel/chrome swivel hook wrapping cleanly over the top rail bar */}
    <path
      d="M119 15C119 6 124.5 2 130.5 2C137 2 141.5 6.8 141.5 13C141.5 19.2 136 22.8 130 26.8V41"
      stroke="#1A1410"
      strokeOpacity="0.24"
      strokeWidth="5.4"
      strokeLinecap="round"
      transform="translate(1.2 1.4)"
    />
    <path
      d="M119 15C119 6 124.5 2 130.5 2C137 2 141.5 6.8 141.5 13C141.5 19.2 136 22.8 130 26.8V41"
      stroke="url(#rackChromeHook)"
      strokeWidth="4.4"
      strokeLinecap="round"
    />
    {/* Specular highlight line on hook */}
    <path
      d="M120.5 12C121 6.5 125.5 3.6 130.5 3.6C135.2 3.6 138.8 7 139.2 11.5"
      stroke="#FFFFFF"
      strokeOpacity="0.65"
      strokeWidth="1"
      strokeLinecap="round"
    />

    {/* Machined brass collar ferrule */}
    <rect x="124.5" y="36" width="11" height="9.5" rx="2" fill="url(#rackBrassFerrule)" />
    <line x1="125" y1="39.5" x2="135" y2="39.5" stroke="#3D2B15" strokeOpacity="0.35" strokeWidth="0.8" />

    {/* Broad sculpted dark-walnut wooden coat hanger body */}
    <path
      d="M130 44.5C101 45.2 58 60.5 16 83.5C11 86.2 13 94 21 92.5C58 84 95 72.5 130 72.5C165 72.5 202 84 239 92.5C247 94 249 86.2 244 83.5C202 60.5 159 45.2 130 44.5Z"
      fill="url(#walnutCoatBody)"
      style={{
        filter: lifted
          ? 'drop-shadow(0 14px 18px rgba(36, 29, 24, 0.34))'
          : 'drop-shadow(0 6px 10px rgba(36, 29, 24, 0.24))',
      }}
    />

    {/* Contoured top bevel highlight along wooden shoulders */}
    <path
      d="M21 84.2C61 62.2 102 47.6 130 47.2C158 47.6 199 62.2 239 84.2"
      stroke="url(#walnutTopBevel)"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* Subtle lower arch shadow lip for 3D wood thickness */}
    <path
      d="M24 89.5C60 81.2 96 70.5 130 70.5C164 70.5 200 81.2 236 89.5"
      stroke="#140C07"
      strokeOpacity="0.55"
      strokeWidth="1.6"
      strokeLinecap="round"
    />

    {/* Brushed brass boutique nameplate at hanger center */}
    <rect x="116" y="54.5" width="28" height="5.5" rx="1.2" fill="url(#rackBrassFerrule)" />
    <circle cx="119.2" cy="57.25" r="0.8" fill="#3D2B15" opacity="0.65" />
    <circle cx="140.8" cy="57.25" r="0.8" fill="#3D2B15" opacity="0.65" />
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
        <SculptedHanger lifted={isHovered || isLifted} />

        {/* Real Transparent WEBP Jacket Photograph — naturally draped on sculpted hanger */}
        <div className="relative px-2">
          <img
            src={jacket.cutoutImage}
            alt={`${jacket.name} — IZURAN`}
            width={600}
            height={750}
            loading={index < 2 ? 'eager' : 'lazy'}
            draggable={false}
            className={cn(
              'w-full h-[310px] sm:h-[350px] md:h-[375px] object-contain mx-auto transition-all duration-500 relative z-10',
              isHovered
                ? 'drop-shadow-[0_32px_34px_rgba(36,29,24,0.32)]'
                : 'drop-shadow-[0_22px_24px_rgba(36,29,24,0.20)]'
            )}
          />
          {/* Soft physical floor contact shadow beneath hanging hem */}
          <div
            aria-hidden="true"
            className={cn(
              'mx-auto mt-1 h-3 rounded-full bg-espresso/15 blur-md transition-all duration-500 pointer-events-none',
              isHovered ? 'w-[52%] opacity-65 scale-95' : 'w-[60%] opacity-45'
            )}
          />
        </div>

        {/* Minimal Floating Garment Label */}
        <div className="mt-4 px-2 space-y-1">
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

      {/* Realistic Physical Boutique Metal Clothing Rack Structure */}
      <div className="relative max-w-[1440px] mx-auto px-2 sm:px-6 lg:px-10">
        {/* Freestanding Metal Garment Rack Frame (Uprights + Elbow Joints + Crossbar + Weighted Floor Base) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-3 sm:inset-x-8 lg:inset-x-12 top-0 bottom-[86px] z-0">
          {/* Top Horizontal Cylindrical Brushed-Bronze / Dark-Steel Rail Pole */}
          <div className="absolute inset-x-[6px] top-[9px] h-[14px] rounded-full shadow-[0_6px_14px_rgba(36,29,24,0.26)]"
            style={{
              background:
                'linear-gradient(180deg, #F1E2C6 0%, #CFAF7A 26%, #9E7B47 56%, #5B4323 84%, #352613 100%)',
            }}
          />
          {/* Subtle fine brushed metallic grain highlight on top bar */}
          <div
            className="absolute inset-x-[16px] top-[11px] h-[3px] rounded-full opacity-65"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, #FFF8EA 25%, #FFF8EA 75%, transparent 100%)',
            }}
          />
          {/* Underside cast wall shadow of the top crossbar */}
          <div className="absolute inset-x-[10px] top-[23px] h-6 bg-gradient-to-b from-espresso/15 to-transparent blur-[2px]" />

          {/* Left Machined Corner Elbow Joint + Vertical Metal Upright Pole + Floor Foot */}
          <div className="absolute start-0 top-[9px] bottom-0 w-[13px]">
            {/* Corner machined collar */}
            <div
              className="w-[16px] h-[18px] -ms-[1.5px] rounded-t-md shadow-sm"
              style={{
                background: 'linear-gradient(90deg, #4B371D 0%, #CFAF7A 42%, #8A6A3B 78%, #3B2B16 100%)',
              }}
            />
            {/* Vertical tubular upright pole */}
            <div
              className="w-[12px] h-full shadow-[4px_0_12px_rgba(36,29,24,0.16)]"
              style={{
                background: 'linear-gradient(90deg, #4B371D 0%, #E7D2AC 32%, #A6834E 65%, #3B2B16 100%)',
              }}
            />
            {/* Weighted boutique T-foot base */}
            <div
              className="absolute -bottom-[6px] -start-[14px] w-[42px] h-[8px] rounded-full shadow-[0_6px_12px_rgba(36,29,24,0.35)]"
              style={{
                background: 'linear-gradient(180deg, #CFAF7A 0%, #5B4323 70%, #24190D 100%)',
              }}
            />
          </div>

          {/* Right Machined Corner Elbow Joint + Vertical Metal Upright Pole + Floor Foot */}
          <div className="absolute end-0 top-[9px] bottom-0 w-[13px]">
            <div
              className="w-[16px] h-[18px] -ms-[1.5px] rounded-t-md shadow-sm"
              style={{
                background: 'linear-gradient(90deg, #4B371D 0%, #CFAF7A 42%, #8A6A3B 78%, #3B2B16 100%)',
              }}
            />
            <div
              className="w-[12px] h-full shadow-[-4px_0_12px_rgba(36,29,24,0.16)]"
              style={{
                background: 'linear-gradient(90deg, #4B371D 0%, #E7D2AC 32%, #A6834E 65%, #3B2B16 100%)',
              }}
            />
            <div
              className="absolute -bottom-[6px] -end-[14px] w-[42px] h-[8px] rounded-full shadow-[0_6px_12px_rgba(36,29,24,0.35)]"
              style={{
                background: 'linear-gradient(180deg, #CFAF7A 0%, #5B4323 70%, #24190D 100%)',
              }}
            />
          </div>

          {/* Rear Lower Horizontal Stabilizer Bar (adds real physical rack depth behind hems) */}
          <div
            className="absolute inset-x-[10px] bottom-[10px] h-[7px] rounded-full opacity-80 shadow-sm"
            style={{
              background: 'linear-gradient(180deg, #D9BE8F 0%, #8C6E41 55%, #4A361C 100%)',
            }}
          />
          {/* Soft Boutique Floor Ambient Shadow spanning under the entire rack */}
          <div className="absolute inset-x-4 -bottom-[14px] h-5 rounded-full bg-espresso/12 blur-lg" />
        </div>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="relative z-10 flex items-start gap-4 sm:gap-8 lg:gap-10 overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 sm:px-14 lg:px-16 pb-10 pt-0.5 cursor-grab active:cursor-grabbing"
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
