import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  MessageCircle,
  Move,
  RotateCcw,
  RotateCw,
  Ruler,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ALL_SIZES, IZURAN_CONFIG, JACKETS, JacketSize } from '@/data/jackets';
import { buildJacketOrderWhatsAppUrl } from '@/lib/whatsapp';
import { useLocale } from '@/context/LocaleContext';
import { cn, formatPrice } from '@/lib/utils';
import { SizeGuideModal } from '@/components/product/SizeGuideModal';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLocale();

  const jacket = useMemo(
    () => JACKETS.find((j) => j.slug === slug) ?? JACKETS[0],
    [slug]
  );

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
  }, [jacket.id]);

  const has360 = Boolean(jacket.sequence360 && jacket.sequence360.length >= 6);
  const activeView = jacket.views[activeViewIdx] ?? jacket.views[0];
  const displaySrc =
    has360 && activeViewIdx === -1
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
    const url = buildJacketOrderWhatsAppUrl(jacket, selectedSize, window.location.href);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen pt-24 pb-28 sm:pb-24 bg-ivory text-espresso">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/#jacket-rail"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-espresso-muted hover:text-terracotta transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.detail.backToRail}</span>
          </Link>
          <span className="text-[10px] uppercase tracking-[0.24em] text-espresso-soft">
            {jacket.collection} · No. {jacket.code}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT: Clean Large Photography Stage */}
          <div className="lg:col-span-7 space-y-5">
            <div className="relative bg-ivory-warm/70 p-4 sm:p-8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-[0.22em] text-espresso-soft">
                  {activeView?.label ?? '360° Inspection'}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    disabled={zoom <= 1}
                    onClick={() => {
                      const next = Math.max(1, Number((zoom - 0.5).toFixed(2)));
                      setZoom(next);
                      if (next === 1) setPan({ x: 0, y: 0 });
                    }}
                    className="w-8 h-8 flex items-center justify-center border border-sand-dark/45 bg-ivory disabled:opacity-35 hover:border-espresso"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    disabled={zoom >= 2.5}
                    onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                    className="w-8 h-8 flex items-center justify-center border border-sand-dark/45 bg-ivory disabled:opacity-35 hover:border-espresso"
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
                      className="w-8 h-8 flex items-center justify-center border border-sand-dark/45 bg-ivory hover:border-espresso"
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
                onDoubleClick={() => {
                  if (zoom > 1) {
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                  } else {
                    setZoom(2);
                  }
                }}
                className={cn(
                  'relative w-full h-[52vh] sm:h-[64vh] overflow-hidden flex items-center justify-center touch-none select-none',
                  has360 && activeViewIdx === -1
                    ? 'cursor-ew-resize'
                    : zoom > 1
                      ? 'cursor-grab active:cursor-grabbing'
                      : 'cursor-zoom-in'
                )}
              >
                <img
                  src={displaySrc}
                  alt={`${jacket.name} — ${activeView?.label ?? 'View'}`}
                  draggable={false}
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    transition: isDragging
                      ? 'none'
                      : 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="max-h-full max-w-full object-contain"
                />
                {zoom > 1 && (
                  <div className="absolute bottom-3 left-3 px-3 py-1 bg-ivory/90 border border-sand-dark/30 text-[10px] uppercase tracking-[0.18em] flex items-center gap-1.5">
                    <Move className="w-3 h-3" />
                    <span>Drag to inspect · {zoom.toFixed(1)}×</span>
                  </div>
                )}
              </div>
            </div>

            {/* Genuine Available Views */}
            <div className="flex flex-wrap items-center gap-2.5">
              {has360 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveViewIdx(-1);
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                  }}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-4 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors',
                    activeViewIdx === -1
                      ? 'bg-espresso text-ivory border-espresso'
                      : 'bg-ivory border-sand-dark/45 text-espresso-muted hover:border-espresso'
                  )}
                >
                  <RotateCw className="w-3 h-3" />
                  <span>360° Drag</span>
                </button>
              )}

              {jacket.views.map((view, idx) => (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => {
                    setActiveViewIdx(idx);
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                  }}
                  className={cn(
                    'px-4 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors',
                    activeViewIdx === idx
                      ? 'bg-espresso text-ivory border-espresso'
                      : 'bg-ivory border-sand-dark/45 text-espresso-muted hover:border-espresso'
                  )}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Minimal Product Details & WhatsApp Ordering */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div className="space-y-2 pb-6 border-b border-sand/70">
              <p className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium">
                {jacket.collection} · No. {jacket.code}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl text-espresso font-light leading-tight">
                {jacket.name}
              </h1>
              <p className="font-serif text-3xl text-espresso-muted pt-1">
                {formatPrice(jacket.price, IZURAN_CONFIG.currency)}
              </p>
            </div>

            <p className="text-sm sm:text-base text-espresso-muted leading-relaxed">
              {jacket.description}
            </p>

            {/* Size Selection */}
            <div className="space-y-3">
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
                        'h-12 text-xs tracking-[0.14em] border transition-colors',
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

            {/* Desktop WhatsApp Order CTA */}
            <button
              type="button"
              onClick={handleOrderWhatsApp}
              className="w-full py-4 bg-espresso text-ivory hover:bg-terracotta text-xs uppercase tracking-[0.22em] font-medium flex items-center justify-center gap-2.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.detail.orderWhatsapp}</span>
            </button>

            {/* Material & Craft Notes */}
            <div className="space-y-4 pt-6 border-t border-sand/70 text-xs text-espresso-muted">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-espresso font-medium mb-1">
                  {t.detail.fabric}
                </p>
                <p className="leading-relaxed">{jacket.fabric}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-espresso font-medium mb-1">
                  {t.detail.craftsmanship}
                </p>
                <p className="leading-relaxed">{jacket.craftsmanship}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-espresso font-medium mb-1">
                  Delivery
                </p>
                <p className="leading-relaxed">{IZURAN_CONFIG.shippingNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile WhatsApp Order Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-ivory/95 backdrop-blur-md border-t border-sand px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <p className="font-serif text-lg text-espresso leading-none">{jacket.name}</p>
          <p className="text-xs text-espresso-muted mt-0.5">
            {formatPrice(jacket.price, IZURAN_CONFIG.currency)}
            {selectedSize ? ` · Size ${selectedSize}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={handleOrderWhatsApp}
          className="px-5 py-3 bg-espresso text-ivory text-[10px] uppercase tracking-[0.2em] font-medium inline-flex items-center gap-2"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Order</span>
        </button>
      </div>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
};
