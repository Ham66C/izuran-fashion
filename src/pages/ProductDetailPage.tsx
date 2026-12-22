import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Minus,
  Move,
  Plus,
  RotateCcw,
  Ruler,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ALL_SIZES, IZURAN_CONFIG, JACKETS, JacketSize } from '@/data/jackets';
import { buildJacketOrderWhatsAppUrl } from '@/lib/whatsapp';
import { useLocale } from '@/context/LocaleContext';
import { cn, formatPrice } from '@/lib/utils';
import { SizeGuideModal } from '@/components/product/SizeGuideModal';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useLocale();

  const jacket = useMemo(
    () => JACKETS.find((j) => j.slug === slug) ?? JACKETS[0],
    [slug]
  );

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

  useEffect(() => {
    setActiveViewIdx(0);
    setSelectedSize(null);
    setQuantity(1);
    setSizeError(false);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [jacket.id]);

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
      window.location.href,
      locale
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const totalPrice = formatPrice(jacket.price * quantity, IZURAN_CONFIG.currency);

  return (
    <div className="min-h-screen pt-24 pb-28 sm:pb-24 bg-ivory text-espresso">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            to="/#jacket-rail"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-espresso-muted hover:text-terracotta transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>{t.detail.backToRail}</span>
          </Link>
          <span className="text-[10px] uppercase tracking-[0.22em] text-espresso-soft">
            {jacket.collectionLabel[locale]} · {jacket.code}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT: Clean Large Photography Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative bg-ivory-warm/70 p-4 sm:p-8">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-ivory border border-sand-dark/40 text-[10px] uppercase tracking-[0.16em] text-espresso-muted">
                    {jacket.mediaType === 'reference'
                      ? t.detail.referenceBadge
                      : t.detail.conceptBadge}
                  </span>
                  {hasMultipleViews && (
                    <span className="text-[11px] text-espresso-soft">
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
                    className="w-9 h-9 rounded-full flex items-center justify-center border border-espresso/20 bg-ivory disabled:opacity-35 hover:border-espresso"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    disabled={zoom >= 2.5}
                    onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                    className="w-9 h-9 rounded-full flex items-center justify-center border border-espresso/20 bg-ivory disabled:opacity-35 hover:border-espresso"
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
                      className="w-9 h-9 rounded-full flex items-center justify-center border border-espresso/20 bg-ivory hover:border-espresso"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={cn(
                  'relative w-full h-[50svh] sm:h-[62vh] overflow-hidden flex items-center justify-center select-none',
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

                {hasMultipleViews && zoom === 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => goView(activeViewIdx - 1)}
                      aria-label="Previous photo"
                      className="absolute start-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ivory/90 border border-espresso/15 flex items-center justify-center text-espresso hover:bg-espresso hover:text-ivory transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goView(activeViewIdx + 1)}
                      aria-label="Next photo"
                      className="absolute end-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ivory/90 border border-espresso/15 flex items-center justify-center text-espresso hover:bg-espresso hover:text-ivory transition-colors"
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
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
              {views.map((view, idx) => {
                const isActive = idx === activeViewIdx;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => goView(idx)}
                    className={cn(
                      'shrink-0 w-20 sm:w-24 aspect-[4/5] overflow-hidden border transition-all bg-ivory',
                      isActive
                        ? 'border-espresso ring-1 ring-espresso'
                        : 'border-sand-dark/45 opacity-75 hover:opacity-100'
                    )}
                  >
                    <img
                      src={view.src}
                      alt={view.label[locale]}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Minimal Product Details & WhatsApp Ordering */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-2 pb-6 border-b border-sand/70">
              <p className="text-[10px] uppercase tracking-[0.24em] text-terracotta font-medium">
                {jacket.collectionLabel[locale]} · {jacket.code}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl text-espresso font-light leading-tight">
                {jacket.name}
              </h1>
              <p className="font-serif text-3xl text-espresso-muted pt-1">
                {formatPrice(jacket.price, IZURAN_CONFIG.currency)}
              </p>
            </div>

            <p className="text-sm sm:text-base text-espresso-muted leading-relaxed">
              {jacket.description[locale]}
            </p>

            {/* Size Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.2em] text-espresso font-medium">
                  {t.detail.selectSize}
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[11px] text-espresso-muted hover:text-terracotta underline underline-offset-4"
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
                        'h-12 rounded-md text-xs font-medium tracking-[0.1em] border transition-all',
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

            {/* Quantity */}
            <div className="flex items-center justify-between py-3 border-y border-sand/60">
              <span className="text-[11px] uppercase tracking-[0.2em] text-espresso font-medium">
                {t.detail.quantity}
              </span>
              <div className="inline-flex items-center rounded-full border border-espresso/20 bg-ivory-soft p-0.5">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-espresso hover:bg-ivory-warm"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-espresso hover:bg-ivory-warm"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Desktop WhatsApp Order CTA */}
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

            {/* Material & Craft Notes */}
            <div className="space-y-4 pt-5 border-t border-sand/70 text-xs text-espresso-muted">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-espresso font-medium mb-1">
                  {t.detail.colorway}
                </p>
                <p>{jacket.colorway[locale]}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-espresso font-medium mb-1">
                  {t.detail.fabric}
                </p>
                <p className="leading-relaxed">{jacket.fabric[locale]}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-espresso font-medium mb-1">
                  {t.detail.craftsmanship}
                </p>
                <p className="leading-relaxed">{jacket.craftsmanship[locale]}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-espresso font-medium mb-1">
                  {t.detail.delivery}
                </p>
                <p className="leading-relaxed">{t.footer.shipping}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile WhatsApp Order Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-ivory/95 backdrop-blur-md border-t border-sand px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-serif text-lg text-espresso leading-none truncate">{jacket.name}</p>
          <p className="text-xs text-espresso-muted mt-0.5">
            {totalPrice}
            {selectedSize ? ` · ${selectedSize}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={handleOrderWhatsApp}
          className="btn-primary h-11 px-5 shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>{t.nav.whatsapp}</span>
        </button>
      </div>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
};

export default ProductDetailPage;
