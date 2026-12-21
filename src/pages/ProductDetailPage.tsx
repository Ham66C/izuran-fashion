import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Camera,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ALL_SIZES, GallerySlotKey, JacketSize } from '@/types/brand';
import { cn, formatPrice } from '@/lib/utils';
import { buildOrderWhatsAppUrl } from '@/lib/whatsapp';
import { ProductViewer360 } from '@/components/product/ProductViewer360';
import { SizeGuideModal } from '@/components/product/SizeGuideModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const GALLERY_SLOTS: { key: GallerySlotKey; label: string }[] = [
  { key: 'front', label: '01 · Front View' },
  { key: 'back', label: '02 · Back View' },
  { key: 'leftSide', label: '03 · Left Side' },
  { key: 'rightSide', label: '04 · Right Side' },
  { key: 'collar', label: '05 · Collar Close-Up' },
  { key: 'pockets', label: '06 · Pocket Details' },
  { key: 'embroidery', label: '07 · Amazigh Embroidery' },
  { key: 'fabricTexture', label: '08 · Fabric Texture' },
  { key: 'modelWorn', label: '09 · Worn by Model' },
];

const AVAILABILITY_LABEL: Record<string, string> = {
  in_stock: 'In Stock · Ready to Ship',
  made_to_order: 'Atelier Made-to-Order (5–8 Days)',
  limited: 'Limited Atelier Release',
  sold_out: 'Currently Sold Out',
};

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products, collections, settings, t, addToBag, registerOrder } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug) ?? products[0],
    [products, slug]
  );

  const collection = collections.find((c) => c.id === product?.collectionId);

  const [selectedSize, setSelectedSize] = useState<JacketSize | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [activeSlot, setActiveSlot] = useState<GallerySlotKey>('front');
  const [fallbackOrderModal, setFallbackOrderModal] = useState<{
    message: string;
    copied: boolean;
  } | null>(null);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 px-6 text-center">
        <p className="font-serif text-3xl">Piece not found</p>
        <Link to="/" className="text-xs uppercase tracking-[0.2em] underline mt-4 inline-block">
          Return to Showroom
        </Link>
      </div>
    );
  }

  const activeImageUrl = product.gallery[activeSlot] || product.mainImage;
  const activeImageLabel =
    GALLERY_SLOTS.find((s) => s.key === activeSlot)?.label ?? '01 · Front View';

  const handleOrderWhatsApp = async () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);

    await registerOrder({
      productId: product.id,
      productName: product.name,
      modelCode: product.modelCode,
      size: selectedSize,
      quantity,
      unitPrice: product.price,
      totalPrice: product.price * quantity,
      currency: settings.currency,
    });

    const result = buildOrderWhatsAppUrl({
      product,
      size: selectedSize,
      quantity,
      productUrl: window.location.href,
      settings,
    });

    if (result.url) {
      window.open(result.url, '_blank', 'noopener,noreferrer');
    } else {
      setFallbackOrderModal({ message: result.message, copied: false });
    }
  };

  const handleAddToSelection = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToBag(product.id, selectedSize, quantity);
  };

  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen pt-24 pb-24 bg-cream">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            to="/#showroom-rail"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal-muted hover:text-forest transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.product.backToCollection}</span>
          </Link>
          <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal-soft">
            {collection?.name ?? 'Atlas Origins'} · {product.modelCode}
          </span>
        </div>

        {/* Main 2-Column Editorial Product Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-start">
          {/* LEFT: 360° / 3D Viewer + 9-View Real Photography Gallery */}
          <div className="lg:col-span-7 space-y-8">
            <ProductViewer360
              product={product}
              activeImageUrl={activeImageUrl}
              activeImageLabel={activeImageLabel}
            />

            {/* 9-Position Editorial Photography Gallery */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-sans text-[11px] uppercase tracking-[0.24em] text-charcoal-muted">
                  Atelier Photography Archive (9 Angles & Details)
                </h2>
                <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal-soft">
                  {Object.values(product.gallery).filter(Boolean).length} / 9 Uploaded
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-3">
                {GALLERY_SLOTS.map((slot) => {
                  const url = product.gallery[slot.key];
                  const isActive = activeSlot === slot.key && Boolean(url);

                  if (url) {
                    return (
                      <button
                        key={slot.key}
                        type="button"
                        onClick={() => setActiveSlot(slot.key)}
                        className={cn(
                          'group relative aspect-[4/3] overflow-hidden border text-left transition-all bg-cream-200',
                          isActive
                            ? 'border-forest ring-1 ring-forest'
                            : 'border-jute/35 hover:border-charcoal'
                        )}
                      >
                        <img
                          src={url}
                          alt={`${product.name} — ${slot.label}`}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-charcoal/80 to-transparent">
                          <span className="text-[9px] uppercase tracking-[0.16em] text-cream block truncate">
                            {slot.label}
                          </span>
                        </div>
                      </button>
                    );
                  }

                  return (
                    <div
                      key={slot.key}
                      className="aspect-[4/3] border border-dashed border-jute/45 bg-cream-200/40 p-3 flex flex-col items-center justify-center text-center"
                    >
                      <Camera className="w-4 h-4 text-jute-dark/60 mb-1.5" />
                      <span className="text-[9px] uppercase tracking-[0.16em] text-charcoal-muted leading-tight">
                        {slot.label}
                      </span>
                      <span className="text-[8px] uppercase tracking-[0.14em] text-charcoal-soft mt-1">
                        Awaiting Shoot
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Product Details & WhatsApp Ordering */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-7"
          >
            {/* Header Metadata */}
            <div className="space-y-3 border-b border-jute/25 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">{product.modelCode}</Badge>
                {product.isLimitedEdition && <Badge variant="terracotta">Limited Edition</Badge>}
                {product.limitedQuantity && product.limitedQuantity > 0 && (
                  <Badge variant="outline">{product.limitedQuantity} Pieces Numbered</Badge>
                )}
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.05]">
                {product.name}
              </h1>
              <p className="text-sm text-charcoal-muted">{product.subtitle}</p>

              <div className="pt-2 flex items-baseline justify-between gap-4">
                <span className="font-serif text-3xl text-charcoal">
                  {formatPrice(product.price, settings.currency)}
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-forest font-medium">
                  {AVAILABILITY_LABEL[product.availabilityStatus]}
                </span>
              </div>
            </div>

            {/* Editorial Description */}
            <p className="text-sm text-charcoal/85 leading-relaxed">{product.description}</p>

            {/* Colorway */}
            <div className="flex items-center justify-between text-xs py-3 border-y border-jute/20">
              <span className="uppercase tracking-[0.2em] text-charcoal-soft">Colorway</span>
              <span className="text-charcoal font-medium">{product.colorway}</span>
            </div>

            {/* Size Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.22em] text-charcoal font-medium">
                  {t.product.selectSize}
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-charcoal-muted hover:text-terracotta underline underline-offset-4 transition-colors"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>{t.product.sizeGuide}</span>
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {ALL_SIZES.map((size) => {
                  const isAvailable = product.availableSizes.includes(size);
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                      className={cn(
                        'h-12 text-xs font-medium tracking-[0.14em] border transition-all',
                        isSelected
                          ? 'bg-forest text-cream border-forest'
                          : isAvailable
                            ? 'bg-cream border-jute/45 text-charcoal hover:border-charcoal'
                            : 'bg-cream-200/40 border-jute/20 text-charcoal-soft/40 line-through cursor-not-allowed'
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {sizeError && (
                <p className="text-xs text-terracotta font-medium">{t.product.sizeRequired}</p>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.22em] text-charcoal font-medium">
                {t.product.quantity}
              </span>
              <div className="inline-flex items-center border border-jute/45 bg-cream">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-cream-200"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-cream-200"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Primary WhatsApp Order + Bag CTA */}
            <div className="space-y-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                className="w-full py-4 text-xs"
                onClick={handleOrderWhatsApp}
                disabled={product.availabilityStatus === 'sold_out'}
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.product.orderWhatsapp}</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={handleAddToSelection}
                disabled={product.availabilityStatus === 'sold_out'}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Save to Atelier Selection</span>
              </Button>
            </div>

            {/* Craftsmanship & Shipping Accordion-Style Cards */}
            <div className="space-y-4 pt-4 border-t border-jute/25">
              <div className="p-4 bg-cream-200/55 border border-jute/25 space-y-2">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-forest font-medium">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t.product.fabricCraft}</span>
                </div>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {product.fabricComposition}
                </p>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {product.craftsmanshipNotes}
                </p>
              </div>

              <div className="p-4 bg-cream-200/55 border border-jute/25 space-y-2">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-forest font-medium">
                  <Truck className="w-4 h-4" />
                  <span>{t.product.shipping}</span>
                </div>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {product.shippingNotes || settings.shippingSummary}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Pieces */}
        <section className="mt-24 pt-16 border-t border-jute/25">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-terracotta">
                Continue Exploring
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mt-1">
                Other Atelier Silhouettes
              </h2>
            </div>
            <Link
              to="/#collection-grid"
              className="text-xs uppercase tracking-[0.2em] text-charcoal-muted hover:text-forest underline underline-offset-4"
            >
              View Full Collection
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {relatedProducts.map((item) => (
              <Link key={item.id} to={`/product/${item.slug}`} className="group block">
                <div className="aspect-[3/4] overflow-hidden bg-cream-200 border border-jute/30">
                  <img
                    src={item.mainImage}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal-soft">
                      {item.modelCode}
                    </p>
                    <h3 className="font-serif text-2xl text-charcoal group-hover:text-forest">
                      {item.name}
                    </h3>
                  </div>
                  <span className="text-sm font-medium text-charcoal">
                    {formatPrice(item.price, settings.currency)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      {/* Fallback Modal when WhatsApp Number hasn't been configured in Admin yet */}
      {fallbackOrderModal && (
        <div
          onClick={() => setFallbackOrderModal(null)}
          className="fixed inset-0 z-[80] bg-charcoal/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-cream border border-jute/40 shadow-editorial p-6 sm:p-8 space-y-5"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-terracotta">
                Order Logged · WhatsApp Configuration Required
              </p>
              <h3 className="font-serif text-3xl text-charcoal mt-1">
                Ready for WhatsApp Concierge
              </h3>
              <p className="text-xs text-charcoal-muted mt-2 leading-relaxed">
                Your order inquiry has been saved in the Atelier Admin Dashboard. No business
                WhatsApp number is configured yet — set your real number in Admin Settings to
                enable one-click WhatsApp launch, or copy the pre-filled message below.
              </p>
            </div>

            <pre className="p-4 bg-cream-200 border border-jute/30 text-xs text-charcoal whitespace-pre-wrap font-sans leading-relaxed">
              {fallbackOrderModal.message}
            </pre>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(fallbackOrderModal.message);
                  setFallbackOrderModal((prev) => (prev ? { ...prev, copied: true } : null));
                }}
              >
                {fallbackOrderModal.copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Message</span>
                  </>
                )}
              </Button>
              <Link to="/admin?tab=settings">
                <Button variant="primary" size="sm">
                  Configure WhatsApp Number
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
