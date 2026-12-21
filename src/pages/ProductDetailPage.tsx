import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Camera,
  Check,
  Copy,
  Layers,
  MessageCircle,
  Minus,
  Plus,
  Rotate3d,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ALL_SIZES, GallerySlotKey, JacketSize } from '@/types/brand';
import { cn, formatPrice } from '@/lib/utils';
import { buildOrderWhatsAppUrl } from '@/lib/whatsapp';
import { ProceduralJacket3D } from '@/components/three/ProceduralJacket3D';
import { SizeGuideModal } from '@/components/product/SizeGuideModal';

type StageTab = '3d' | 'details' | 'photography';
type AnglePreset = 'front' | 'left' | 'back' | 'right' | 'auto';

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

const ANGLE_RADIANS: Record<Exclude<AnglePreset, 'auto'>, number> = {
  front: 0,
  left: Math.PI / 2,
  back: Math.PI,
  right: -Math.PI / 2,
};

const InspectionGarmentStage: React.FC<{
  slug: string;
  model3dUrl?: string;
  anglePreset: AnglePreset;
  zoom: number;
}> = ({ slug, model3dUrl, anglePreset, zoom }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ camera }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const targetZ = 3.55 / zoom;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);

    if (!groupRef.current) return;
    if (anglePreset === 'auto') {
      groupRef.current.rotation.y += dt * 0.45;
    } else {
      const targetRot = ANGLE_RADIANS[anglePreset];
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRot,
        0.1
      );
    }
  });

  return (
    <group ref={groupRef}>
      <ProceduralJacket3D slug={slug} model3dUrl={model3dUrl} showHanger={false} scale={1.15} />
    </group>
  );
};

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products, collections, settings, t, addToBag, registerOrder } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug) ?? products[0],
    [products, slug]
  );
  const collection = collections.find((c) => c.id === product?.collectionId);

  const [stageTab, setStageTab] = useState<StageTab>('3d');
  const [anglePreset, setAnglePreset] = useState<AnglePreset>('front');
  const [zoom, setZoom] = useState(1);
  const [activePhotoSlot, setActivePhotoSlot] = useState<GallerySlotKey>('front');

  const [selectedSize, setSelectedSize] = useState<JacketSize | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [fallbackOrderModal, setFallbackOrderModal] = useState<{
    message: string;
    copied: boolean;
  } | null>(null);

  useEffect(() => {
    setStageTab('3d');
    setAnglePreset('front');
    setZoom(1);
    setActivePhotoSlot('front');
    setSelectedSize(null);
    setQuantity(1);
    setSizeError(false);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 px-6 text-center bg-obsidian text-ivory">
        <p className="font-serif text-3xl">Piece not found</p>
        <Link to="/" className="text-xs uppercase tracking-[0.2em] underline mt-4 inline-block text-bronze-light">
          Return to Atelier
        </Link>
      </div>
    );
  }

  const uploadedPhotosCount = Object.values(product.gallery).filter(Boolean).length;
  const activePhotoUrl = product.gallery[activePhotoSlot] || product.mainImage;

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

  const otherPieces = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-obsidian text-ivory pb-28 md:pb-20">
      {/* ============================================================
          FULL-SCREEN IMMERSIVE 3D / DETAILS / PHOTOGRAPHY STAGE
         ============================================================ */}
      <section className="relative min-h-[82svh] pt-20 flex flex-col justify-between border-b border-bronze/20 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 58% at 50% 48%, rgba(181, 148, 97, 0.16), rgba(17, 16, 14, 0.98) 76%)',
          }}
        />
        <div className="absolute inset-0 bg-atelier-grain pointer-events-none" />

        {/* Top Stage Bar: Back + Mode Switcher (3D VIEW / DETAILS / PHOTOGRAPHY) */}
        <div className="relative z-20 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pt-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#showroom-rail"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-stone-muted hover:text-bronze-light transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Hanging Rail</span>
          </Link>

          {/* 3-Mode Stage Switcher */}
          <div className="inline-flex items-center border border-bronze/30 bg-obsidian/80 backdrop-blur-md p-1">
            {(
              [
                { id: '3d', label: '3D View', icon: Rotate3d },
                { id: 'details', label: 'Details', icon: Sparkles },
                { id: 'photography', label: 'Photography', icon: Camera },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStageTab(tab.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors',
                    stageTab === tab.id
                      ? 'bg-ivory text-obsidian font-semibold'
                      : 'text-stone-muted hover:text-ivory'
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden md:inline-block text-[10px] uppercase tracking-[0.22em] text-bronze-light/80">
            {product.model3dUrl ? 'Uploaded .GLB 3D Asset' : '3D Atelier Prototype · 360°'}
          </span>
        </div>

        {/* STAGE VIEWPORT */}
        <div className="relative z-10 flex-1 flex items-center justify-center w-full min-h-[54vh] sm:min-h-[60vh]">
          {stageTab === '3d' && (
            <div className="relative w-full h-[58vh] sm:h-[64vh] max-h-[720px]">
              <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [0, 0.12, 3.55], fov: 36 }}
                gl={{ antialias: true, alpha: true }}
              >
                <ambientLight intensity={0.5} color="#F4EFE6" />
                <spotLight
                  position={[3, 5, 4]}
                  angle={0.45}
                  penumbra={0.85}
                  intensity={2.4}
                  color="#FFF4E4"
                  castShadow
                />
                <directionalLight position={[-3.5, 2, 2.5]} intensity={0.85} color="#D8B685" />
                <directionalLight position={[0, 2, -4]} intensity={0.95} color="#E6CFA8" />

                <Suspense fallback={null}>
                  <InspectionGarmentStage
                    slug={product.slug}
                    model3dUrl={product.model3dUrl}
                    anglePreset={anglePreset}
                    zoom={zoom}
                  />
                  <Environment preset="studio" environmentIntensity={0.55} />
                  <ContactShadows
                    position={[0, -1.2, 0]}
                    opacity={0.55}
                    scale={5}
                    blur={2.8}
                    far={2.6}
                    color="#000000"
                  />
                </Suspense>

                <OrbitControls
                  enablePan={false}
                  minDistance={1.9}
                  maxDistance={5.2}
                  rotateSpeed={0.75}
                />
              </Canvas>

              {/* Floating Angle Presets & Zoom Controls */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-wrap items-center justify-center gap-2 px-4 w-full max-w-2xl">
                <div className="inline-flex items-center border border-bronze/30 bg-obsidian/80 backdrop-blur-md p-1">
                  {(['front', 'left', 'back', 'right', 'auto'] as AnglePreset[]).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAnglePreset(preset)}
                      className={cn(
                        'px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] transition-colors',
                        anglePreset === preset
                          ? 'bg-bronze text-obsidian font-semibold'
                          : 'text-stone-muted hover:text-ivory'
                      )}
                    >
                      {preset === 'auto' ? '360° Spin' : preset}
                    </button>
                  ))}
                </div>

                <div className="inline-flex items-center border border-bronze/30 bg-obsidian/80 backdrop-blur-md p-1 gap-1">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.25).toFixed(2))))}
                    className="w-8 h-8 flex items-center justify-center text-stone-muted hover:text-ivory"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => setZoom((z) => Math.min(1.85, Number((z + 0.25).toFixed(2))))}
                    className="w-8 h-8 flex items-center justify-center text-stone-muted hover:text-ivory"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {stageTab === 'details' && (
            <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className="aspect-[4/5] overflow-hidden border border-bronze/25 bg-espresso">
                  <img
                    src="/images/details/craft-embroidery.jpg"
                    alt="Amazigh handwoven embroidery detail"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden border border-bronze/25 bg-espresso mt-6">
                  <img
                    src="/images/details/collar-pocket.jpg"
                    alt="Structured collar and pocket construction"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 space-y-6">
                <p className="text-[10px] uppercase tracking-[0.28em] text-copper">
                  ARCHITECTURAL CONSTRUCTION & TEXTILES
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-ivory font-light">
                  {product.name} — Material Study
                </h2>
                <div className="space-y-4 text-sm text-stone/85 leading-relaxed">
                  <div className="p-5 bg-espresso/80 border border-bronze/20 space-y-1.5">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-bronze-light">
                      Fabric Composition
                    </p>
                    <p>{product.fabricComposition}</p>
                  </div>
                  <div className="p-5 bg-espresso/80 border border-bronze/20 space-y-1.5">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-bronze-light">
                      Craftsmanship & Weaving
                    </p>
                    <p>{product.craftsmanshipNotes}</p>
                  </div>
                  <div className="p-5 bg-espresso/80 border border-bronze/20 space-y-1.5">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-bronze-light">
                      Colorway
                    </p>
                    <p>{product.colorway}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {stageTab === 'photography' && (
            <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/5] max-h-[600px] mx-auto overflow-hidden border border-bronze/25 bg-espresso">
                  <img
                    src={activePhotoUrl}
                    alt={`${product.name} studio photograph`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-obsidian/80 backdrop-blur-md border border-bronze/30 text-[9px] uppercase tracking-[0.2em] text-bronze-light">
                    {product.mediaStatus === 'reference'
                      ? 'Signature Reference Piece'
                      : product.mediaStatus === 'prototype'
                        ? 'Atelier Concept Prototype'
                        : 'Production Photograph'}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-bronze-light">
                    Real Product Photography Archive ({uploadedPhotosCount}/9 Uploaded)
                  </p>
                  <Link
                    to="/admin"
                    className="text-[10px] uppercase tracking-[0.18em] text-copper hover:underline"
                  >
                    Upload Photos in Admin
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {GALLERY_SLOTS.map((slot) => {
                    const url = product.gallery[slot.key];
                    const isActive = activePhotoSlot === slot.key && Boolean(url);
                    if (url) {
                      return (
                        <button
                          key={slot.key}
                          type="button"
                          onClick={() => setActivePhotoSlot(slot.key)}
                          className={cn(
                            'relative aspect-[4/3] overflow-hidden border bg-espresso transition-all',
                            isActive
                              ? 'border-bronze ring-1 ring-bronze'
                              : 'border-bronze/25 hover:border-ivory/60'
                          )}
                        >
                          <img
                            src={url}
                            alt={slot.label}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-obsidian/90 to-transparent text-[8px] uppercase tracking-[0.15em] text-ivory text-left truncate">
                            {slot.label}
                          </span>
                        </button>
                      );
                    }
                    return (
                      <div
                        key={slot.key}
                        className="aspect-[4/3] border border-dashed border-bronze/25 bg-espresso/40 p-2 flex flex-col items-center justify-center text-center"
                      >
                        <Camera className="w-3.5 h-3.5 text-stone-muted/60 mb-1" />
                        <span className="text-[8px] uppercase tracking-[0.14em] text-stone-muted">
                          {slot.label}
                        </span>
                        <span className="text-[7px] uppercase tracking-[0.12em] text-stone-muted/60 mt-0.5">
                          Awaiting Shoot
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================
          ARCHITECTURAL SPECIFICATION & WHATSAPP ORDERING CONSOLE
         ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left: Garment Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.26em]">
              <span className="text-copper font-semibold">{product.modelCode}</span>
              <span className="text-stone-muted">·</span>
              <span className="text-bronze-light">{collection?.name ?? 'Atlas Origins'}</span>
              {product.isLimitedEdition && (
                <span className="px-2.5 py-0.5 border border-copper/60 text-copper-light">
                  Limited Edition
                </span>
              )}
              {product.limitedQuantity && product.limitedQuantity > 0 && (
                <span className="px-2.5 py-0.5 border border-bronze/40 text-bronze-light">
                  {product.limitedQuantity} Numbered Pieces
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-bronze/20 pb-6">
              <div>
                <h1 className="font-serif text-4xl sm:text-6xl text-ivory font-light leading-none">
                  {product.name}
                </h1>
                <p className="text-sm text-stone-muted mt-2">{product.subtitle}</p>
              </div>
              <div className="text-right">
                <p className="font-serif text-3xl sm:text-4xl text-bronze-light">
                  {formatPrice(product.price, settings.currency)}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-muted mt-1">
                  {AVAILABILITY_LABEL[product.availabilityStatus]}
                </p>
              </div>
            </div>

            <p className="text-base text-stone/85 leading-relaxed max-w-2xl">
              {product.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 bg-espresso border border-bronze/20 space-y-2">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-bronze-light">
                  <ShieldCheck className="w-4 h-4 text-copper" />
                  <span>{t.product.fabricCraft}</span>
                </div>
                <p className="text-xs text-stone-muted leading-relaxed">
                  {product.fabricComposition}
                </p>
              </div>
              <div className="p-5 bg-espresso border border-bronze/20 space-y-2">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-bronze-light">
                  <Truck className="w-4 h-4 text-copper" />
                  <span>{t.product.shipping}</span>
                </div>
                <p className="text-xs text-stone-muted leading-relaxed">
                  {product.shippingNotes || settings.shippingSummary}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Size Selector & Direct WhatsApp Concierge */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-espresso border border-bronze/25 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.22em] text-ivory font-medium">
                  {t.product.selectSize}
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-bronze-light hover:text-ivory underline underline-offset-4"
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
                          ? 'bg-ivory text-obsidian border-ivory font-semibold'
                          : isAvailable
                            ? 'bg-obsidian/60 border-bronze/30 text-ivory hover:border-bronze-light'
                            : 'bg-obsidian/20 border-bronze/10 text-stone-muted/35 line-through cursor-not-allowed'
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {sizeError && (
                <p className="text-xs text-copper-light font-medium">{t.product.sizeRequired}</p>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-between py-3 border-y border-bronze/20">
              <span className="text-[11px] uppercase tracking-[0.22em] text-stone-muted">
                {t.product.quantity}
              </span>
              <div className="inline-flex items-center border border-bronze/35 bg-obsidian/60">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-ivory hover:bg-bronze/20"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium text-ivory">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="w-10 h-10 flex items-center justify-center text-ivory hover:bg-bronze/20"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleOrderWhatsApp}
                disabled={product.availabilityStatus === 'sold_out'}
                className="w-full py-4 bg-ivory text-obsidian hover:bg-bronze-light disabled:opacity-40 text-xs uppercase tracking-[0.24em] font-semibold flex items-center justify-center gap-2.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.product.orderWhatsapp}</span>
              </button>

              <button
                type="button"
                onClick={handleAddToSelection}
                disabled={product.availabilityStatus === 'sold_out'}
                className="w-full py-3.5 border border-bronze/40 text-ivory hover:border-bronze-light hover:text-bronze-light disabled:opacity-40 text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Atelier Selection</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Continue Exploring — Minimal Horizontal Architectural Strip (No boxy cards) */}
        <div className="mt-24 pt-14 border-t border-bronze/20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-copper">
                CONTINUE THE EXHIBITION
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-ivory font-light mt-1">
                Other Suspended Silhouettes
              </h2>
            </div>
            <Link
              to="/#showroom-rail"
              className="text-[11px] uppercase tracking-[0.2em] text-bronze-light hover:text-ivory underline underline-offset-4"
            >
              Return to Rail
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {otherPieces.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.slug}`}
                className="group block border-t border-bronze/25 pt-4 hover:border-bronze-light transition-colors"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-stone-muted">
                  <span className="text-copper">{item.modelCode}</span>
                  <span>{formatPrice(item.price, settings.currency)}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-ivory group-hover:text-bronze-light mt-1 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-stone-muted line-clamp-1 mt-1">{item.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      {/* Fallback Modal when WhatsApp number is not yet configured in Admin */}
      {fallbackOrderModal && (
        <div
          onClick={() => setFallbackOrderModal(null)}
          className="fixed inset-0 z-[80] bg-obsidian/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-espresso border border-bronze/40 shadow-editorial p-6 sm:p-8 space-y-5 text-ivory"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-copper">
                Order Logged · WhatsApp Configuration Required
              </p>
              <h3 className="font-serif text-3xl mt-1">Ready for WhatsApp Concierge</h3>
              <p className="text-xs text-stone-muted mt-2 leading-relaxed">
                Your order inquiry has been saved in the Atelier Admin Dashboard. Configure your
                real WhatsApp Business number in Admin Settings to enable instant WhatsApp launch,
                or copy the pre-filled message below.
              </p>
            </div>

            <pre className="p-4 bg-obsidian border border-bronze/25 text-xs text-ivory whitespace-pre-wrap font-sans leading-relaxed">
              {fallbackOrderModal.message}
            </pre>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(fallbackOrderModal.message);
                  setFallbackOrderModal((prev) => (prev ? { ...prev, copied: true } : null));
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-bronze/40 text-xs uppercase tracking-[0.18em] text-ivory hover:border-ivory"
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
              </button>
              <Link
                to="/admin?tab=settings"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-ivory text-obsidian text-xs uppercase tracking-[0.18em] font-semibold"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Configure WhatsApp</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
