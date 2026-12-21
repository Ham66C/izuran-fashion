import React, { Suspense, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Hand, Rotate3d } from 'lucide-react';
import { Product } from '@/types/brand';
import { useStore } from '@/context/StoreContext';
import { ProceduralJacket3D } from '@/components/three/ProceduralJacket3D';
import { cn, formatPrice } from '@/lib/utils';

interface JacketRailProps {
  products: Product[];
}

const RAIL_SPACING = 2.35;

interface RailGarmentNodeProps {
  product: Product;
  index: number;
  xPos: number;
  isHovered: boolean;
  isLifting: boolean;
  anyLifting: boolean;
  onHover: (idx: number | null) => void;
  onLiftSelect: (product: Product, idx: number) => void;
}

/**
 * Individual physical 3D jacket suspended from the horizontal bronze showroom rail
 * with spring-damped pendulum swing, forward hover pull, and physical lift-off animation.
 */
const RailGarmentNode: React.FC<RailGarmentNodeProps> = ({
  product,
  index,
  xPos,
  isHovered,
  isLifting,
  anyLifting,
  onHover,
  onLiftSelect,
}) => {
  const pivotRef = useRef<THREE.Group>(null);
  const swingVelocity = useRef(0);
  const swingAngle = useRef(0);
  const prevHover = useRef(false);

  useFrame(({ clock }, rawDelta) => {
    if (!pivotRef.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();

    // Give a gentle physical pendulum kick when cursor enters
    if (isHovered && !prevHover.current) {
      swingVelocity.current += index % 2 === 0 ? 1.35 : -1.35;
    }
    prevHover.current = isHovered;

    // Harmonic spring pendulum physics
    const ambientTarget = Math.sin(t * 0.95 + index * 1.3) * 0.018;
    const stiffness = 18;
    const damping = 3.2;
    const force = -stiffness * (swingAngle.current - ambientTarget) - damping * swingVelocity.current;
    swingVelocity.current += force * dt;
    swingAngle.current += swingVelocity.current * dt;

    // Target spatial coordinates (normal vs hovered vs physical lift-off toward camera)
    const targetY = isLifting ? 0.34 : isHovered ? 0.06 : 0;
    const targetZ = isLifting ? 2.25 : isHovered ? 0.55 : anyLifting ? -0.55 : 0;
    const targetScale = isLifting ? 1.18 : isHovered ? 1.06 : anyLifting ? 0.92 : 1.0;

    pivotRef.current.position.y = THREE.MathUtils.lerp(pivotRef.current.position.y, targetY, 0.09);
    pivotRef.current.position.z = THREE.MathUtils.lerp(pivotRef.current.position.z, targetZ, 0.09);

    const nextS = THREE.MathUtils.lerp(pivotRef.current.scale.x, targetScale, 0.09);
    pivotRef.current.scale.setScalar(nextS);

    if (isLifting) {
      // Physical lift-off: smoothly spin 360° toward the visitor
      pivotRef.current.rotation.y += dt * 2.4;
      pivotRef.current.rotation.z = THREE.MathUtils.lerp(pivotRef.current.rotation.z, 0, 0.12);
    } else {
      const targetRotY = isHovered ? Math.sin(t * 1.2) * 0.24 : 0;
      pivotRef.current.rotation.y = THREE.MathUtils.lerp(pivotRef.current.rotation.y, targetRotY, 0.08);
      pivotRef.current.rotation.z = swingAngle.current;
    }
  });

  return (
    <group position={[xPos, 1.32, 0]}>
      {/* Pivot placed directly at the hanger hook contact point on the rail */}
      <group
        ref={pivotRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHover(index);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
          onHover(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onLiftSelect(product, index);
        }}
      >
        {/* Offset garment downward so hanger hook rests directly on the bronze rail */}
        <group position={[0, -1.32, 0]}>
          <ProceduralJacket3D
            slug={product.slug}
            model3dUrl={product.model3dUrl}
            showHanger={!isLifting}
            scale={0.96}
          />
        </group>
      </group>
    </group>
  );
};

interface ShowroomSceneProps {
  products: Product[];
  focusIndex: number;
  hoveredIndex: number | null;
  liftingIndex: number | null;
  onHover: (idx: number | null) => void;
  onLiftSelect: (product: Product, idx: number) => void;
}

const ShowroomScene: React.FC<ShowroomSceneProps> = ({
  products,
  focusIndex,
  hoveredIndex,
  liftingIndex,
  onHover,
  onLiftSelect,
}) => {
  const { camera, size } = useThree();
  const isCompact = size.width < 768;

  const totalWidth = Math.max((products.length - 1) * RAIL_SPACING, RAIL_SPACING);
  const startX = -totalWidth / 2;

  const targetCamX = startX + focusIndex * RAIL_SPACING;

  useFrame(() => {
    // Smooth architectural rail tracking camera
    const desiredX = liftingIndex !== null ? startX + liftingIndex * RAIL_SPACING : targetCamX;
    const desiredZ = liftingIndex !== null ? 4.35 : isCompact ? 4.55 : 5.15;
    const desiredY = liftingIndex !== null ? 0.25 : 0.18;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, desiredX, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, desiredY, 0.08);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, desiredZ, 0.08);
    camera.lookAt(camera.position.x, 0.08, 0);
  });

  const railLength = totalWidth + 5.2;

  return (
    <>
      <ambientLight intensity={0.46} color="#F4EFE6" />
      {/* Dynamic spotlight following the focused/hovered garment */}
      <spotLight
        position={[targetCamX, 5.2, 4.2]}
        angle={0.55}
        penumbra={0.85}
        intensity={2.6}
        color="#FFF3E0"
        castShadow
      />
      <directionalLight position={[-4, 3, 3]} intensity={0.75} color="#D6B583" />
      <directionalLight position={[4, 2, -3]} intensity={0.65} color="#C1633F" />

      {/* CONTINUOUS LUXURY METALLIC BRONZE RAIL */}
      <group position={[0, 1.32, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.036, 0.036, railLength, 24]} />
          <meshStandardMaterial color="#C8A870" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Architectural ceiling suspension drop-rods */}
        {[-railLength * 0.42, 0, railLength * 0.42].map((rx, idx) => (
          <group key={`rod-${idx}`} position={[rx, 0, 0]}>
            <mesh position={[0, 1.4, 0]}>
              <cylinderGeometry args={[0.014, 0.014, 2.8, 12]} />
              <meshStandardMaterial color="#8A6D40" metalness={0.85} roughness={0.3} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.055, 0.055, 0.09, 16]} />
              <meshStandardMaterial color="#2A241E" metalness={0.7} roughness={0.35} />
            </mesh>
          </group>
        ))}
      </group>

      {/* SUSPENDED 3D GARMENTS */}
      {products.map((product, idx) => (
        <RailGarmentNode
          key={product.id}
          product={product}
          index={idx}
          xPos={startX + idx * RAIL_SPACING}
          isHovered={hoveredIndex === idx}
          isLifting={liftingIndex === idx}
          anyLifting={liftingIndex !== null}
          onHover={onHover}
          onLiftSelect={onLiftSelect}
        />
      ))}

      <Environment preset="studio" environmentIntensity={0.52} />
      <ContactShadows
        position={[0, -1.18, 0]}
        opacity={0.55}
        scale={railLength + 4}
        blur={2.6}
        far={3}
        color="#000000"
      />
    </>
  );
};

export const JacketRail: React.FC<JacketRailProps> = ({ products }) => {
  const { collections, settings } = useStore();
  const navigate = useNavigate();

  const [focusIndex, setFocusIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [liftingIndex, setLiftingIndex] = useState<number | null>(null);

  const dragRef = useRef<{ active: boolean; startX: number }>({ active: false, startX: 0 });

  const activeIdx = hoveredIndex ?? focusIndex;
  const activeProduct = products[activeIdx] ?? products[0];
  const activeCollection =
    collections.find((c) => c.id === activeProduct?.collectionId)?.name ?? 'Atlas Origins';

  const stepRail = (dir: -1 | 1) => {
    setFocusIndex((prev) => Math.max(0, Math.min(products.length - 1, prev + dir)));
  };

  const handleLiftSelect = (product: Product, idx: number) => {
    if (liftingIndex !== null) return;
    setFocusIndex(idx);
    setLiftingIndex(idx);
    // Let the visitor experience the physical lift-off & 360° turn before entering full-screen inspection
    setTimeout(() => {
      document.body.style.cursor = 'auto';
      navigate(`/product/${product.slug}`);
    }, 820);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, startX: e.clientX };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.active = false;
    if (Math.abs(dx) > 42) {
      stepRail(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="showroom-rail"
      className="relative w-full bg-espresso-deep text-ivory border-y border-bronze/20 overflow-hidden"
    >
      {/* Subtle architectural museum backdrop lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 12%, rgba(181, 148, 97, 0.16), transparent 68%), linear-gradient(180deg, #11100E 0%, #1B1713 55%, #11100E 100%)',
        }}
      />

      {/* Top Showroom Header */}
      <div className="relative z-20 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.32em] text-bronze-light">
            <Rotate3d className="w-3.5 h-3.5 text-copper" />
            <span>SIGNATURE 3D HANGING EXHIBITION</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory font-light mt-2 tracking-tight">
            The Atelier Rail
          </h2>
          <p className="text-xs sm:text-sm text-stone-muted max-w-lg mt-2 leading-relaxed">
            Six sculptural silhouettes suspended in architectural space. Hover to swing and draw
            a garment forward — click any piece to lift it from the rail into 360° inspection.
          </p>
        </div>

        {/* Rail Navigation Controls */}
        <div className="flex items-center gap-3">
          <span className="hidden lg:inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-stone-muted mr-2">
            <Hand className="w-3.5 h-3.5 text-bronze" />
            <span>Swipe or use arrows · Click jacket to lift</span>
          </span>
          <button
            type="button"
            onClick={() => stepRail(-1)}
            disabled={focusIndex === 0}
            aria-label="Previous hanging jacket"
            className="w-11 h-11 rounded-full border border-bronze/35 bg-obsidian/60 hover:bg-bronze hover:text-obsidian disabled:opacity-30 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => stepRail(1)}
            disabled={focusIndex >= products.length - 1}
            aria-label="Next hanging jacket"
            className="w-11 h-11 rounded-full border border-bronze/35 bg-obsidian/60 hover:bg-bronze hover:text-obsidian disabled:opacity-30 flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* FULL-BLEED 3D HANGING RAIL STAGE (ZERO RECTANGULAR CARDS) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative w-full h-[58vh] min-h-[430px] sm:h-[64vh] lg:h-[68vh] max-h-[740px] touch-pan-y select-none"
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.18, 5.15], fov: 36 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <ShowroomScene
              products={products}
              focusIndex={focusIndex}
              hoveredIndex={hoveredIndex}
              liftingIndex={liftingIndex}
              onHover={setHoveredIndex}
              onLiftSelect={handleLiftSelect}
            />
          </Suspense>
        </Canvas>

        {/* Lift-off cinematic status badge */}
        <AnimatePresence>
          {liftingIndex !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute top-6 left-1/2 -translate-x-1/2 z-30 px-5 py-2.5 bg-obsidian/85 backdrop-blur-md border border-bronze/50 text-[10px] uppercase tracking-[0.28em] text-bronze-light"
            >
              Lifting {products[liftingIndex]?.name} from rail — Entering 360° Atelier View...
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FLOATING ARCHITECTURAL GARMENT PLACARD (NO BOXED CARD GRID) */}
      {activeProduct && (
        <div className="relative z-20 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20">
          <div className="pt-6 border-t border-bronze/20 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="space-y-1.5"
              >
                <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.26em]">
                  <span className="text-copper font-semibold">{activeProduct.modelCode}</span>
                  <span className="text-stone-muted">·</span>
                  <span className="text-bronze-light">{activeCollection}</span>
                  {activeProduct.isLimitedEdition && (
                    <span className="px-2 py-0.5 border border-copper/60 text-copper-light text-[9px]">
                      Limited Edition
                    </span>
                  )}
                  <span className="text-stone-muted/75">
                    · {activeProduct.model3dUrl ? '3D GLB Model' : '3D Atelier Prototype'}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline gap-4">
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory font-light">
                    {activeProduct.name}
                  </h3>
                  <span className="font-serif text-2xl text-bronze-light">
                    {formatPrice(activeProduct.price, settings.currency)}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-muted max-w-xl">
                  {activeProduct.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-4">
              {/* Direct Silhouette Selector Strip */}
              <div className="flex items-center gap-1.5">
                {products.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setFocusIndex(idx)}
                    aria-label={`Focus ${p.name}`}
                    className={cn(
                      'h-8 px-2.5 text-[10px] uppercase tracking-[0.18em] border transition-all',
                      idx === activeIdx
                        ? 'border-bronze bg-bronze text-obsidian font-semibold'
                        : 'border-bronze/25 text-stone-muted hover:border-bronze/60 hover:text-ivory'
                    )}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleLiftSelect(activeProduct, activeIdx)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-ivory text-obsidian hover:bg-bronze-light text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors"
              >
                <span>Lift & Inspect 360°</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
