import React, { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Center, useGLTF } from '@react-three/drei';
import {
  getAmazighBandTexture,
  getJuteWeaveTextures,
  getTifinaghEmblemTexture,
} from './juteTextures';

export type JacketDesignId =
  | 'the-original'
  | 'atlas-noir'
  | 'sahara-edition'
  | 'tifinagh-signature'
  | 'raw-heritage'
  | 'limited-craft';

interface ProceduralJacket3DProps {
  slug: string;
  model3dUrl?: string;
  showHanger?: boolean;
  /** Gentle ambient airflow motion */
  ambientMotion?: boolean;
  /** Scale multiplier */
  scale?: number;
}

const LoadedGLBModel: React.FC<{ url: string }> = ({ url }) => {
  const { scene } = useGLTF(url);
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
};

/**
 * Sculpted 3D Brushed-Bronze & Dark-Walnut Luxury Atelier Hanger
 */
export const AtelierHanger3D: React.FC<{ yOffset?: number }> = ({ yOffset = 0.88 }) => {
  const hookCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.16, 0),
      new THREE.Vector3(0, 0.28, 0),
      new THREE.Vector3(0.06, 0.37, 0),
      new THREE.Vector3(0.0, 0.45, 0),
      new THREE.Vector3(-0.07, 0.40, 0),
    ]);
  }, []);

  const shoulderCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.56, -0.05, 0.02),
      new THREE.Vector3(-0.28, 0.09, 0.01),
      new THREE.Vector3(0, 0.14, 0),
      new THREE.Vector3(0.28, 0.09, 0.01),
      new THREE.Vector3(0.56, -0.05, 0.02),
    ]);
  }, []);

  const hookGeo = useMemo(() => new THREE.TubeGeometry(hookCurve, 28, 0.016, 10, false), [hookCurve]);
  const barGeo = useMemo(
    () => new THREE.TubeGeometry(shoulderCurve, 32, 0.036, 12, false),
    [shoulderCurve]
  );

  return (
    <group position={[0, yOffset, 0]}>
      {/* Brushed bronze hook */}
      <mesh geometry={hookGeo} castShadow>
        <meshStandardMaterial color="#C8A870" metalness={0.88} roughness={0.22} />
      </mesh>
      {/* Brass swivel ferrule */}
      <mesh position={[0, 0.16, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.032, 0.06, 16]} />
        <meshStandardMaterial color="#B59461" metalness={0.85} roughness={0.28} />
      </mesh>
      {/* Contoured dark walnut wooden hanger bar */}
      <mesh geometry={barGeo} castShadow>
        <meshStandardMaterial color="#2C1F16" roughness={0.55} metalness={0.08} />
      </mesh>
    </group>
  );
};

/**
 * Builds an anatomical, sculpted 3D torso geometry with chest fullness, subtle waist taper,
 * natural drape folds, and consistent 360-degree front/side/back volume.
 */
function createSculptedTorsoGeometry(oversized = false, cropped = false): THREE.BufferGeometry {
  const height = cropped ? 1.32 : 1.52;
  const radialSegs = 48;
  const heightSegs = 28;
  const geo = new THREE.CylinderGeometry(1, 1, height, radialSegs, heightSegs, false);
  const pos = geo.attributes.position;

  const widthMul = oversized ? 0.64 : 0.56;
  const depthMul = oversized ? 0.25 : 0.22;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const t = (y + height / 2) / height; // 0 = bottom hem, 1 = shoulder top
    const angle = Math.atan2(z, x);

    // Silhouette taper: wider at shoulders, subtle waist definition, slight flare at hem
    let profileW = widthMul;
    let profileD = depthMul;

    if (t > 0.82) {
      // Shoulder slope rounding into neck
      const shoulderT = (t - 0.82) / 0.18;
      profileW *= 1 - shoulderT * 0.22;
      profileD *= 1 - shoulderT * 0.18;
    } else if (t > 0.35 && t <= 0.82) {
      // Chest to waist subtle tailored contour
      const waistDip = Math.sin(((t - 0.35) / 0.47) * Math.PI);
      profileW *= oversized ? 1.0 : 0.96 + waistDip * 0.04;
    } else {
      // Hemline natural drape
      profileW *= oversized ? 0.94 + t * 0.16 : 1.02 - t * 0.04;
    }

    // Subtle organic vertical fabric drape ripples (stronger near hem)
    const foldAmp = (1 - t * 0.65) * 0.014;
    const folds = Math.sin(angle * 6) * foldAmp + Math.cos(angle * 10) * (foldAmp * 0.45);

    // Flatten slightly at center-front placket & center-back spine
    const nx = Math.cos(angle) * (profileW + folds);
    const nz = Math.sin(angle) * (profileD + folds * 0.8);

    pos.setXYZ(i, nx, y, nz);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds naturally draped curved left/right tailored jacket sleeves with shoulder cap & wrist taper.
 */
function createSleeveGeometry(side: -1 | 1, oversized = false): THREE.BufferGeometry {
  const spread = oversized ? 0.12 : 0.05;
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * (oversized ? 0.56 : 0.49), 0.57, -0.01),
    new THREE.Vector3(side * (0.68 + spread), 0.26, 0.02),
    new THREE.Vector3(side * (0.74 + spread), -0.14, 0.06),
    new THREE.Vector3(side * (0.76 + spread), -0.56, 0.08),
  ]);

  const segments = 26;
  const radial = 20;
  const geo = new THREE.TubeGeometry(curve, segments, oversized ? 0.175 : 0.15, radial, false);
  const pos = geo.attributes.position;

  // Taper radius gently from shoulder down to wrist cuff
  for (let s = 0; s <= segments; s++) {
    const t = s / segments;
    const center = curve.getPointAt(t);
    const taper = 1.08 - t * 0.28;
    for (let r = 0; r <= radial; r++) {
      const idx = s * (radial + 1) + r;
      const vx = pos.getX(idx) - center.x;
      const vy = pos.getY(idx) - center.y;
      const vz = pos.getZ(idx) - center.z;
      pos.setXYZ(idx, center.x + vx * taper, center.y + vy * taper, center.z + vz * taper);
    }
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Coherent, multi-part 3D designer jacket with distinct architecture per IZURAN model.
 */
const SculptedJacketMesh: React.FC<{ slug: string; ambientMotion: boolean }> = ({
  slug,
  ambientMotion,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  const design = useMemo(() => {
    switch (slug) {
      case 'atlas-noir':
        return {
          id: 'atlas-noir' as const,
          baseHex: '#25221E',
          darkHex: '#151311',
          lightHex: '#3B352E',
          sleeveHex: '#25221E',
          sleeveDark: '#151311',
          sleeveLight: '#3B352E',
          liningHex: '#161412',
          bandVariant: 'noir' as const,
          oversized: false,
          cropped: false,
          collarStyle: 'stand' as const,
          hardwareColor: '#3A352F',
        };
      case 'sahara-edition':
        return {
          id: 'sahara-edition' as const,
          baseHex: '#DECDB1',
          darkHex: '#BFA783',
          lightHex: '#F3E9D7',
          sleeveHex: '#DECDB1',
          sleeveDark: '#BFA783',
          sleeveLight: '#F3E9D7',
          liningHex: '#8C7554',
          bandVariant: 'sahara' as const,
          oversized: false,
          cropped: false,
          collarStyle: 'mandarin' as const,
          hardwareColor: '#5B432C',
        };
      case 'tifinagh-signature':
        return {
          id: 'tifinagh-signature' as const,
          baseHex: '#32372F',
          darkHex: '#1F231D',
          lightHex: '#4B5246',
          sleeveHex: '#32372F',
          sleeveDark: '#1F231D',
          sleeveLight: '#4B5246',
          liningHex: '#1A1C18',
          bandVariant: 'original' as const,
          oversized: true,
          cropped: false,
          collarStyle: 'shirt' as const,
          hardwareColor: '#B59461',
        };
      case 'raw-heritage':
        return {
          id: 'raw-heritage' as const,
          baseHex: '#C9AD82',
          darkHex: '#9E7F53',
          lightHex: '#E5CFA8',
          sleeveHex: '#C9AD82',
          sleeveDark: '#9E7F53',
          sleeveLight: '#E5CFA8',
          liningHex: '#4A3828',
          bandVariant: 'kilim' as const,
          oversized: true,
          cropped: true,
          collarStyle: 'storm' as const,
          hardwareColor: '#8C6B42',
        };
      case 'limited-craft':
        return {
          id: 'limited-craft' as const,
          baseHex: '#C5A276',
          darkHex: '#9A764A',
          lightHex: '#E3C8A0',
          sleeveHex: '#2B2520',
          sleeveDark: '#191512',
          sleeveLight: '#423931',
          liningHex: '#1D1815',
          bandVariant: 'tapestry' as const,
          oversized: false,
          cropped: false,
          collarStyle: 'lapel' as const,
          hardwareColor: '#3E2E22',
        };
      case 'the-original':
      default:
        return {
          id: 'the-original' as const,
          baseHex: '#CCA97C',
          darkHex: '#A27E51',
          lightHex: '#E7CEA8',
          sleeveHex: '#CCA97C',
          sleeveDark: '#A27E51',
          sleeveLight: '#E7CEA8',
          liningHex: '#4C3B28',
          bandVariant: 'original' as const,
          oversized: false,
          cropped: false,
          collarStyle: 'shirt' as const,
          hardwareColor: '#3F342A',
        };
    }
  }, [slug]);

  const torsoGeo = useMemo(
    () => createSculptedTorsoGeometry(design.oversized, design.cropped),
    [design.oversized, design.cropped]
  );
  const leftSleeveGeo = useMemo(() => createSleeveGeometry(-1, design.oversized), [design.oversized]);
  const rightSleeveGeo = useMemo(() => createSleeveGeometry(1, design.oversized), [design.oversized]);

  const bodyTex = useMemo(
    () => getJuteWeaveTextures(design.baseHex, design.darkHex, design.lightHex, 5, 6),
    [design]
  );
  const sleeveTex = useMemo(
    () => getJuteWeaveTextures(design.sleeveHex, design.sleeveDark, design.sleeveLight, 3, 5),
    [design]
  );
  const rawJuteAccentTex = useMemo(
    () => getJuteWeaveTextures('#CBB084', '#9E8256', '#E5CFA9', 4, 2),
    []
  );
  const bandTex = useMemo(
    () => getAmazighBandTexture(design.bandVariant, 3, 1),
    [design.bandVariant]
  );
  const bandTexWide = useMemo(
    () => getAmazighBandTexture(design.bandVariant, 4, 1),
    [design.bandVariant]
  );
  const tifinaghTex = useMemo(() => getTifinaghEmblemTexture(), []);

  useFrame(({ clock }) => {
    if (!ambientMotion || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.z = Math.sin(t * 0.9) * 0.015;
    groupRef.current.position.y = Math.sin(t * 1.1) * 0.018;
  });

  const torsoTopY = design.cropped ? 0.66 : 0.76;
  const torsoBottomY = design.cropped ? -0.66 : -0.76;

  return (
    <group ref={groupRef}>
      {/* MAIN SCULPTED TORSO */}
      <mesh geometry={torsoGeo} castShadow receiveShadow>
        <meshStandardMaterial
          map={bodyTex.map}
          bumpMap={bodyTex.bumpMap}
          bumpScale={0.025}
          roughness={0.88}
          metalness={0.02}
        />
      </mesh>

      {/* INTERIOR NECK LINING OPENING */}
      <mesh position={[0, torsoTopY - 0.01, -0.01]} rotation={[0.12, 0, 0]}>
        <cylinderGeometry args={[0.21, 0.23, 0.08, 28]} />
        <meshStandardMaterial color={design.liningHex} roughness={0.92} />
      </mesh>

      {/* LEFT & RIGHT TAILORED SLEEVES */}
      <mesh geometry={leftSleeveGeo} castShadow receiveShadow>
        <meshStandardMaterial
          map={sleeveTex.map}
          bumpMap={sleeveTex.bumpMap}
          bumpScale={0.022}
          roughness={0.86}
        />
      </mesh>
      <mesh geometry={rightSleeveGeo} castShadow receiveShadow>
        <meshStandardMaterial
          map={sleeveTex.map}
          bumpMap={sleeveTex.bumpMap}
          bumpScale={0.022}
          roughness={0.86}
        />
      </mesh>

      {/* SHOULDER CAP DOMES (seamless armhole transition) */}
      {([-1, 1] as const).map((side) => (
        <mesh
          key={`cap-${side}`}
          position={[side * (design.oversized ? 0.56 : 0.49), 0.58, -0.01]}
          scale={[1.05, 0.95, 1.0]}
          castShadow
        >
          <sphereGeometry args={[design.oversized ? 0.185 : 0.16, 20, 16]} />
          <meshStandardMaterial
            map={sleeveTex.map}
            bumpMap={sleeveTex.bumpMap}
            bumpScale={0.02}
            roughness={0.86}
          />
        </mesh>
      ))}

      {/* WRIST CUFFS */}
      {([-1, 1] as const).map((side) => {
        const cuffX = side * (design.oversized ? 0.88 : 0.81);
        return (
          <mesh
            key={`cuff-${side}`}
            position={[cuffX, -0.56, 0.08]}
            rotation={[0.04, 0, side * 0.05]}
            castShadow
          >
            <cylinderGeometry args={[0.128, 0.122, 0.13, 22]} />
            <meshStandardMaterial
              map={design.id === 'atlas-noir' ? rawJuteAccentTex.map : sleeveTex.map}
              bumpMap={design.id === 'atlas-noir' ? rawJuteAccentTex.bumpMap : sleeveTex.bumpMap}
              bumpScale={0.022}
              roughness={0.85}
            />
          </mesh>
        );
      })}

      {/* CENTER FRONT PLACKET / ZIPPER */}
      <mesh position={[0, -0.02, design.oversized ? 0.252 : 0.222]} castShadow>
        <boxGeometry args={[0.026, design.cropped ? 1.28 : 1.46, 0.018]} />
        <meshStandardMaterial
          color={design.hardwareColor}
          metalness={design.id === 'sahara-edition' ? 0.15 : 0.65}
          roughness={0.42}
        />
      </mesh>

      {/* ========================================================
          COLLAR ARCHITECTURE (DISTINCT PER MODEL)
         ======================================================== */}
      {design.collarStyle === 'shirt' && (
        <group position={[0, torsoTopY + 0.04, 0]}>
          {/* Back neck collar stand */}
          <mesh position={[0, 0.03, -0.04]} rotation={[0.14, 0, 0]} castShadow>
            <cylinderGeometry args={[0.25, 0.27, 0.16, 28, 1, true, Math.PI * 0.35, Math.PI * 1.3]} />
            <meshStandardMaterial
              map={design.id === 'the-original' ? bandTex : bodyTex.map}
              side={THREE.DoubleSide}
              roughness={0.84}
            />
          </mesh>
          {/* Left & Right folded collar wings */}
          {([-1, 1] as const).map((side) => (
            <mesh
              key={`collar-wing-${side}`}
              position={[side * 0.17, -0.02, 0.15]}
              rotation={[0.38, side * 0.42, -side * 0.32]}
              castShadow
            >
              <boxGeometry args={[0.22, 0.15, 0.028]} />
              <meshStandardMaterial
                map={design.id === 'the-original' ? bandTex : bodyTex.map}
                roughness={0.82}
              />
            </mesh>
          ))}
        </group>
      )}

      {(design.collarStyle === 'stand' || design.collarStyle === 'mandarin') && (
        <mesh position={[0, torsoTopY + 0.06, -0.01]} castShadow>
          <cylinderGeometry
            args={[0.225, 0.245, design.collarStyle === 'stand' ? 0.14 : 0.1, 28, 1, true, Math.PI * 0.15, Math.PI * 1.7]}
          />
          <meshStandardMaterial
            map={bodyTex.map}
            bumpMap={bodyTex.bumpMap}
            bumpScale={0.018}
            side={THREE.DoubleSide}
            roughness={0.86}
          />
        </mesh>
      )}

      {design.collarStyle === 'storm' && (
        <mesh position={[0, torsoTopY + 0.07, -0.02]} castShadow>
          <cylinderGeometry args={[0.27, 0.29, 0.19, 28, 1, true, Math.PI * 0.25, Math.PI * 1.5]} />
          <meshStandardMaterial map={bandTex} side={THREE.DoubleSide} roughness={0.85} />
        </mesh>
      )}

      {design.collarStyle === 'lapel' && (
        <group position={[0, torsoTopY - 0.12, 0.19]}>
          {([-1, 1] as const).map((side) => (
            <mesh
              key={`lapel-${side}`}
              position={[side * 0.13, 0.04, 0.04]}
              rotation={[0.08, side * 0.24, -side * 0.28]}
              castShadow
            >
              <boxGeometry args={[0.16, 0.44, 0.03]} />
              <meshStandardMaterial
                map={sleeveTex.map}
                bumpMap={sleeveTex.bumpMap}
                bumpScale={0.015}
                roughness={0.78}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* ========================================================
          MODEL-SPECIFIC FRONT, SLEEVE & BACK ARCHITECTURAL DETAILS
         ======================================================== */}

      {/* MODEL 01 — THE ORIGINAL */}
      {design.id === 'the-original' && (
        <>
          {/* 2 Upper Chest Flap Pockets + vertical woven tape */}
          {([-1, 1] as const).map((side) => (
            <group key={`m1-up-${side}`} position={[side * 0.25, 0.22, 0.215]}>
              <mesh castShadow>
                <boxGeometry args={[0.24, 0.26, 0.045]} />
                <meshStandardMaterial map={bodyTex.map} bumpMap={bodyTex.bumpMap} bumpScale={0.02} roughness={0.88} />
              </mesh>
              {/* Amazigh decorative flap */}
              <mesh position={[0, 0.095, 0.024]} castShadow>
                <boxGeometry args={[0.25, 0.09, 0.022]} />
                <meshStandardMaterial map={bandTex} roughness={0.82} />
              </mesh>
              {/* Vertical woven strip */}
              <mesh position={[0, -0.03, 0.025]}>
                <boxGeometry args={[0.06, 0.18, 0.012]} />
                <meshStandardMaterial map={bandTex} roughness={0.82} />
              </mesh>
            </group>
          ))}

          {/* 2 Lower Patch Pockets with Amazigh top trim + diamond center */}
          {([-1, 1] as const).map((side) => (
            <group key={`m1-low-${side}`} position={[side * 0.27, -0.34, 0.215]}>
              <mesh castShadow>
                <boxGeometry args={[0.27, 0.34, 0.045]} />
                <meshStandardMaterial map={bodyTex.map} bumpMap={bodyTex.bumpMap} bumpScale={0.02} roughness={0.88} />
              </mesh>
              <mesh position={[0, 0.125, 0.025]}>
                <boxGeometry args={[0.275, 0.085, 0.015]} />
                <meshStandardMaterial map={bandTex} roughness={0.82} />
              </mesh>
              {/* Diamond emblem on lower pocket */}
              <mesh position={[0, -0.04, 0.028]} rotation={[0, 0, Math.PI / 4]}>
                <boxGeometry args={[0.085, 0.085, 0.012]} />
                <meshStandardMaterial color="#C85124" roughness={0.8} />
              </mesh>
              <mesh position={[0, -0.04, 0.035]} rotation={[0, 0, Math.PI / 4]}>
                <boxGeometry args={[0.045, 0.045, 0.01]} />
                <meshStandardMaterial color="#F3EAD8" roughness={0.8} />
              </mesh>
            </group>
          ))}

          {/* 360° Amazigh Upper Sleeve Armbands */}
          {([-1, 1] as const).map((side) => (
            <mesh
              key={`m1-armband-${side}`}
              position={[side * 0.72, 0.26, 0.02]}
              rotation={[0.05, 0, -side * 0.18]}
              castShadow
            >
              <cylinderGeometry args={[0.163, 0.158, 0.14, 24]} />
              <meshStandardMaterial map={bandTex} roughness={0.82} />
            </mesh>
          ))}

          {/* COHERENT BACK DESIGN: Amazigh Geometric Back Yoke Band */}
          <mesh position={[0, 0.36, -0.215]} castShadow>
            <boxGeometry args={[0.88, 0.13, 0.026]} />
            <meshStandardMaterial map={bandTexWide} roughness={0.82} />
          </mesh>
          {/* Back center diamond medallion */}
          <mesh position={[0, -0.05, -0.222]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.16, 0.16, 0.018]} />
            <meshStandardMaterial color="#C85124" roughness={0.82} />
          </mesh>
          <mesh position={[0, -0.05, -0.23]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.085, 0.085, 0.015]} />
            <meshStandardMaterial color="#F3EAD8" roughness={0.82} />
          </mesh>
        </>
      )}

      {/* MODEL 02 — ATLAS NOIR */}
      {design.id === 'atlas-noir' && (
        <>
          {/* Raw Natural Jute 360° Lower Hem Panel */}
          <mesh position={[0, torsoBottomY + 0.14, 0]} scale={[0.575, 1, 0.232]}>
            <cylinderGeometry args={[1, 1.02, 0.26, 40, 1, true]} />
            <meshStandardMaterial
              map={rawJuteAccentTex.map}
              bumpMap={rawJuteAccentTex.bumpMap}
              bumpScale={0.025}
              roughness={0.88}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Angled Welt Chest Pockets */}
          {([-1, 1] as const).map((side) => (
            <mesh
              key={`m2-welt-${side}`}
              position={[side * 0.26, 0.2, 0.225]}
              rotation={[0, 0, side * 0.16]}
              castShadow
            >
              <boxGeometry args={[0.24, 0.045, 0.03]} />
              <meshStandardMaterial map={bandTex} roughness={0.82} />
            </mesh>
          ))}
          {/* Subtle Front & Back Shoulder Yoke Embroidery */}
          <mesh position={[0, 0.52, 0.205]}>
            <boxGeometry args={[0.84, 0.065, 0.02]} />
            <meshStandardMaterial map={bandTexWide} roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.46, -0.215]}>
            <boxGeometry args={[0.88, 0.085, 0.022]} />
            <meshStandardMaterial map={bandTexWide} roughness={0.82} />
          </mesh>
        </>
      )}

      {/* MODEL 03 — SAHARA ARCHIVE */}
      {design.id === 'sahara-edition' && (
        <>
          {/* Horn buttons down front placket */}
          {[0.48, 0.22, -0.04, -0.3, -0.54].map((by, idx) => (
            <mesh key={`horn-${idx}`} position={[0, by, 0.238]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.026, 0.026, 0.016, 16]} />
              <meshStandardMaterial color="#3A281B" roughness={0.4} metalness={0.1} />
            </mesh>
          ))}
          {/* Vertical Amazigh woven placket tape */}
          <mesh position={[0.065, -0.02, 0.222]}>
            <boxGeometry args={[0.055, 1.42, 0.016]} />
            <meshStandardMaterial map={bandTex} roughness={0.84} />
          </mesh>
          {/* Asymmetric Architectural Pockets */}
          <mesh position={[-0.27, 0.24, 0.215]} castShadow>
            <boxGeometry args={[0.22, 0.3, 0.04]} />
            <meshStandardMaterial map={bodyTex.map} bumpMap={bodyTex.bumpMap} bumpScale={0.02} roughness={0.88} />
          </mesh>
          <mesh position={[0.26, -0.34, 0.215]} castShadow>
            <boxGeometry args={[0.29, 0.32, 0.042]} />
            <meshStandardMaterial map={bodyTex.map} bumpMap={bodyTex.bumpMap} bumpScale={0.02} roughness={0.88} />
          </mesh>
          <mesh position={[-0.26, -0.4, 0.215]} castShadow>
            <boxGeometry args={[0.25, 0.24, 0.042]} />
            <meshStandardMaterial map={bodyTex.map} bumpMap={bodyTex.bumpMap} bumpScale={0.02} roughness={0.88} />
          </mesh>
          {/* Asymmetric Diagonal Woven Back Yoke */}
          <mesh position={[0, 0.34, -0.216]} rotation={[0, 0, -0.14]}>
            <boxGeometry args={[0.88, 0.1, 0.022]} />
            <meshStandardMaterial map={bandTexWide} roughness={0.84} />
          </mesh>
        </>
      )}

      {/* MODEL 04 — TIFINAGH SIGNATURE */}
      {design.id === 'tifinagh-signature' && (
        <>
          {/* Brushed Bronze Snap Buttons */}
          {[0.46, 0.18, -0.1, -0.38].map((by, idx) => (
            <mesh key={`snap-${idx}`} position={[0, by, 0.262]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.024, 0.024, 0.015, 16]} />
              <meshStandardMaterial color="#C8A870" metalness={0.85} roughness={0.25} />
            </mesh>
          ))}
          {/* Chest Embroidered Tifinagh Emblem */}
          <mesh position={[0.28, 0.26, 0.258]}>
            <planeGeometry args={[0.22, 0.22]} />
            <meshStandardMaterial map={tifinaghTex} transparent roughness={0.75} />
          </mesh>
          {/* Oversized Back Tifinagh Spine Emblem */}
          <mesh position={[0, 0.1, -0.258]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.56, 0.56]} />
            <meshStandardMaterial map={tifinaghTex} transparent roughness={0.75} />
          </mesh>
          {/* Asymmetric Utility Chest Pocket */}
          <mesh position={[-0.28, 0.18, 0.245]} castShadow>
            <boxGeometry args={[0.26, 0.28, 0.045]} />
            <meshStandardMaterial map={rawJuteAccentTex.map} roughness={0.86} />
          </mesh>
        </>
      )}

      {/* MODEL 05 — RAW HERITAGE */}
      {design.id === 'raw-heritage' && (
        <>
          {/* Bold Kilim Woven Shoulder Yoke wrapping Front & Back */}
          <mesh position={[0, 0.44, 0]} scale={[0.635, 1, 0.258]}>
            <cylinderGeometry args={[0.92, 1.0, 0.32, 40, 1, true]} />
            <meshStandardMaterial map={bandTexWide} side={THREE.DoubleSide} roughness={0.85} />
          </mesh>
          {/* Lower Forearm Kilim Panels */}
          {([-1, 1] as const).map((side) => (
            <mesh
              key={`m5-forearm-${side}`}
              position={[side * 0.85, -0.28, 0.07]}
              rotation={[0.05, 0, side * 0.06]}
            >
              <cylinderGeometry args={[0.155, 0.142, 0.26, 22]} />
              <meshStandardMaterial map={bandTex} roughness={0.85} />
            </mesh>
          ))}
          {/* Cinched Cropped Waistband */}
          <mesh position={[0, torsoBottomY + 0.07, 0]} scale={[0.595, 1, 0.242]}>
            <cylinderGeometry args={[1, 0.96, 0.14, 40, 1, true]} />
            <meshStandardMaterial color="#231E1A" side={THREE.DoubleSide} roughness={0.9} />
          </mesh>
        </>
      )}

      {/* MODEL 06 — ATLAS EXPERIMENTAL */}
      {design.id === 'limited-craft' && (
        <>
          {/* Full Wrap-Around Woven Tapestry Bodice Accent Band */}
          <mesh position={[0, -0.06, 0]} scale={[0.57, 1, 0.228]}>
            <cylinderGeometry args={[1, 1, 0.62, 40, 1, true]} />
            <meshStandardMaterial map={bandTexWide} side={THREE.DoubleSide} roughness={0.82} />
          </mesh>
          {/* Asymmetrical Sculptural Wool Pocket Flaps */}
          <mesh position={[-0.26, -0.24, 0.23]} rotation={[0, 0, -0.08]} castShadow>
            <boxGeometry args={[0.26, 0.1, 0.035]} />
            <meshStandardMaterial map={sleeveTex.map} roughness={0.78} />
          </mesh>
          <mesh position={[0.26, -0.32, 0.23]} rotation={[0, 0, 0.08]} castShadow>
            <boxGeometry args={[0.26, 0.1, 0.035]} />
            <meshStandardMaterial map={sleeveTex.map} roughness={0.78} />
          </mesh>
          {/* Dark Horn Blazer Closures */}
          {[0.08, -0.18].map((by, idx) => (
            <mesh key={`m6-btn-${idx}`} position={[0, by, 0.238]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.018, 16]} />
              <meshStandardMaterial color="#1E1712" roughness={0.35} />
            </mesh>
          ))}
        </>
      )}
    </group>
  );
};

export const ProceduralJacket3D: React.FC<ProceduralJacket3DProps> = ({
  slug,
  model3dUrl,
  showHanger = true,
  ambientMotion = false,
  scale = 1,
}) => {
  return (
    <group scale={scale}>
      {showHanger && <AtelierHanger3D />}
      {model3dUrl ? (
        <Suspense fallback={<SculptedJacketMesh slug={slug} ambientMotion={ambientMotion} />}>
          <LoadedGLBModel url={model3dUrl} />
        </Suspense>
      ) : (
        <SculptedJacketMesh slug={slug} ambientMotion={ambientMotion} />
      )}
    </group>
  );
};
