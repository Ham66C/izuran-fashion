import React, { Suspense, useRef } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Rotate3d } from 'lucide-react';
import { ProceduralJacket3D } from '@/components/three/ProceduralJacket3D';
import { useStore } from '@/context/StoreContext';

const HeroSuspendedGarment: React.FC<{ slug: string; model3dUrl?: string }> = ({
  slug,
  model3dUrl,
}) => {
  const rigRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!rigRef.current) return;
    const t = clock.getElapsedTime();
    // Regal slow architectural exhibition turn + gentle cursor responsiveness
    const targetRotY = Math.sin(t * 0.32) * 0.42 + pointer.x * 0.35;
    const targetRotZ = Math.sin(t * 0.75) * 0.025 - pointer.x * 0.04;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, 0.05);
    rigRef.current.rotation.z = THREE.MathUtils.lerp(rigRef.current.rotation.z, targetRotZ, 0.06);
    rigRef.current.position.y = Math.sin(t * 0.85) * 0.035;
  });

  return (
    <group>
      {/* Architectural vertical bronze suspension rod descending from gallery ceiling */}
      <mesh position={[0, 2.35, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 2.2, 12]} />
        <meshStandardMaterial color="#B59461" metalness={0.9} roughness={0.22} />
      </mesh>
      {/* Bronze ceiling ring mount */}
      <mesh position={[0, 1.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.045, 0.01, 12, 24]} />
        <meshStandardMaterial color="#C8A870" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Suspended 3D Jacket */}
      <group ref={rigRef} position={[0, 0.02, 0]}>
        <ProceduralJacket3D slug={slug} model3dUrl={model3dUrl} showHanger scale={1.12} />
      </group>
    </group>
  );
};

/**
 * Subtle animated Amazigh geometric vector architecture in the gallery backdrop
 */
const AmazighGeometricBackdrop: React.FC = () => (
  <motion.svg
    viewBox="0 0 1200 800"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 0.09, scale: 1 }}
    transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
    className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
    aria-hidden="true"
  >
    <path d="M600 60 L980 400 L600 740 L220 400 Z" stroke="#B59461" strokeWidth="1" />
    <path d="M600 150 L880 400 L600 650 L320 400 Z" stroke="#C1633F" strokeWidth="0.9" />
    <line x1="600" y1="0" x2="600" y2="800" stroke="#B59461" strokeWidth="0.6" strokeDasharray="4 8" />
    <line x1="0" y1="400" x2="1200" y2="400" stroke="#B59461" strokeWidth="0.5" strokeDasharray="4 10" />
    <path
      d="M80 120 H140 V180 M1120 120 H1060 V180 M80 680 H140 V620 M1120 680 H1060 V620"
      stroke="#B59461"
      strokeWidth="1"
    />
  </motion.svg>
);

export const AtelierHero3D: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  const { products } = useStore();
  const heroPiece = products.find((p) => p.slug === 'the-original') ?? products[0];

  return (
    <section className="relative min-h-[100svh] w-full bg-obsidian text-ivory overflow-hidden flex flex-col justify-between pt-20 pb-10">
      {/* Architectural radial museum spotlighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 62% 58% at 64% 46%, rgba(181, 148, 97, 0.16) 0%, rgba(193, 99, 63, 0.05) 38%, rgba(17, 16, 14, 0.96) 76%)',
        }}
      />
      <div className="absolute inset-0 bg-atelier-grain pointer-events-none" />
      <AmazighGeometricBackdrop />

      {/* Full-Bleed Integrated 3D Garment Scene (Desktop right-balanced, Mobile centered) */}
      <div className="absolute inset-0 lg:left-[26%] z-10">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.12, 3.85], fov: 36 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.48} color="#F4EFE6" />
          <spotLight
            position={[2.5, 5.2, 4.2]}
            angle={0.42}
            penumbra={0.85}
            intensity={2.4}
            color="#FFF4E4"
            castShadow
          />
          <directionalLight position={[-3.5, 1.8, 2.2]} intensity={0.85} color="#D8B685" />
          <pointLight position={[0, -0.8, -2.6]} intensity={1.1} color="#C1633F" />

          <Suspense fallback={null}>
            <HeroSuspendedGarment
              slug={heroPiece?.slug ?? 'the-original'}
              model3dUrl={heroPiece?.model3dUrl}
            />
            <Environment preset="studio" environmentIntensity={0.55} />
            <ContactShadows
              position={[0, -1.25, 0]}
              opacity={0.55}
              scale={4.8}
              blur={2.8}
              far={2.6}
              color="#000000"
            />
          </Suspense>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI * 0.36}
            maxPolarAngle={Math.PI * 0.62}
            rotateSpeed={0.55}
          />
        </Canvas>
      </div>

      {/* Editorial Foreground Typography Overlay */}
      <div className="relative z-20 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 flex-1 flex items-end lg:items-center pointer-events-none">
        <div className="w-full lg:w-[52%] pb-6 lg:pb-0 space-y-6 sm:space-y-8 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-bronze-light font-medium"
          >
            <span className="w-10 h-[1px] bg-bronze" />
            <span>IZURAN — MOROCCAN ATELIER</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl xl:text-[5.5rem] leading-[0.94] tracking-tight text-ivory font-light"
          >
            BEYOND TRADITION.
            <span className="block italic text-bronze-light font-normal mt-1">
              BEYOND ORDINARY.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base text-stone/80 max-w-md leading-relaxed"
          >
            Contemporary silhouettes, shaped by Moroccan heritage. Hand-loomed Amazigh
            textiles engineered into sculptural natural-jute outerwear.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-ivory text-obsidian text-[11px] uppercase tracking-[0.24em] font-semibold hover:bg-bronze-light transition-colors duration-300"
            >
              <span>EXPLORE THE COLLECTION</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
            </button>

            {heroPiece && (
              <Link
                to={`/product/${heroPiece.slug}`}
                className="inline-flex items-center gap-2.5 px-6 py-4 border border-bronze/40 text-ivory/90 hover:border-bronze-light hover:text-bronze-light text-[11px] uppercase tracking-[0.22em] transition-colors backdrop-blur-sm bg-obsidian/40"
              >
                <span>Inspect {heroPiece.modelCode}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </motion.div>
        </div>
      </div>

      {/* Bottom Interactive Atelier Telemetry Bar */}
      <div className="relative z-20 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-bronze/15 text-[10px] uppercase tracking-[0.24em] text-stone-muted">
        <div className="flex items-center gap-2.5 text-bronze-light/90">
          <Rotate3d className="w-4 h-4" />
          <span>Drag suspended piece to rotate · Interactive 3D Prototype</span>
        </div>
        <div className="hidden sm:flex items-center gap-8">
          <span>Marrakech · High Atlas</span>
          <span>06 Sculptural Editions</span>
        </div>
      </div>
    </section>
  );
};
