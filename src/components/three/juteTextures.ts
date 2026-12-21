import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

/**
 * Generates a realistic woven burlap / jute albedo + bump texture pair.
 */
export function getJuteWeaveTextures(
  baseHex: string,
  threadDarkHex: string,
  threadLightHex: string,
  repeatX = 4,
  repeatY = 4
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const key = `jute_${baseHex}_${threadDarkHex}_${threadLightHex}_${repeatX}_${repeatY}`;
  const bumpKey = `${key}_bump`;

  if (textureCache.has(key) && textureCache.has(bumpKey)) {
    return {
      map: textureCache.get(key)!,
      bumpMap: textureCache.get(bumpKey)!,
    };
  }

  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  const [bCanvas, bCtx] = makeCanvas(size, size);

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const step = 8;
  // Seeded pseudo-random for deterministic fabric slubs
  let seed = baseHex.split('').reduce((acc, c) => acc + c.charCodeAt(0), 17);
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const over = ((x / step) + (y / step)) % 2 === 0;
      const jitter = (rand() - 0.5) * 0.25;

      // Horizontal weft thread
      ctx.fillStyle = over ? threadLightHex : threadDarkHex;
      ctx.globalAlpha = 0.28 + Math.abs(jitter) * 0.25;
      ctx.fillRect(x, y + 1, step, step - 3);

      // Vertical warp thread
      ctx.fillStyle = over ? threadDarkHex : threadLightHex;
      ctx.globalAlpha = 0.22 + Math.abs(jitter) * 0.22;
      ctx.fillRect(x + 1, y, step - 3, step);

      // Subtle micro-slub highlights
      if (rand() > 0.84) {
        ctx.fillStyle = threadLightHex;
        ctx.globalAlpha = 0.35;
        ctx.fillRect(x, y + 2, step * 2, 2);
      }

      // Bump map weave elevation
      bCtx.fillStyle = over ? '#C8C8C8' : '#4A4A4A';
      bCtx.fillRect(x + 1, y + 1, step - 2, step - 2);
    }
  }
  ctx.globalAlpha = 1;

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.anisotropy = 4;

  textureCache.set(key, map);
  textureCache.set(bumpKey, bumpMap);
  return { map, bumpMap };
}

/**
 * Generates an authentic Moroccan Amazigh geometric woven band texture
 * (terracotta, burnt orange, obsidian black, bone cream, ochre diamonds & chevrons).
 */
export function getAmazighBandTexture(
  variant: 'original' | 'noir' | 'sahara' | 'kilim' | 'tapestry' = 'original',
  repeatX = 3,
  repeatY = 1
): THREE.CanvasTexture {
  const key = `amazigh_${variant}_${repeatX}_${repeatY}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const w = 512;
  const h = 128;
  const [canvas, ctx] = makeCanvas(w, h);

  const palettes = {
    original: {
      bg: '#1D1916',
      border: '#C95124',
      primary: '#E0722B',
      secondary: '#F3EAD8',
      accent: '#A84122',
    },
    noir: {
      bg: '#1A1816',
      border: '#8F462A',
      primary: '#C7A97B',
      secondary: '#EAE1D2',
      accent: '#B5532E',
    },
    sahara: {
      bg: '#D5C3A6',
      border: '#A96B38',
      primary: '#7D4B27',
      secondary: '#F8F3E8',
      accent: '#2B241E',
    },
    kilim: {
      bg: '#9B3E22',
      border: '#1B1917',
      primary: '#E59B3E',
      secondary: '#F5EDE0',
      accent: '#231F1C',
    },
    tapestry: {
      bg: '#2A221C',
      border: '#C46233',
      primary: '#D79E52',
      secondary: '#EFE4D0',
      accent: '#A84220',
    },
  };

  const p = palettes[variant];

  // Background woven field
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, w, h);

  // Top & bottom traditional stepped trim borders
  ctx.fillStyle = p.border;
  ctx.fillRect(0, 0, w, 12);
  ctx.fillRect(0, h - 12, w, 12);

  ctx.fillStyle = p.secondary;
  ctx.fillRect(0, 14, w, 4);
  ctx.fillRect(0, h - 18, w, 4);

  // Repeating Amazigh stepped lozenge / diamond motifs
  const cell = 128;
  for (let cx = cell / 2; cx < w; cx += cell) {
    const cy = h / 2;

    // Outer terracotta/primary diamond
    ctx.fillStyle = p.primary;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 40);
    ctx.lineTo(cx + 46, cy);
    ctx.lineTo(cx, cy + 40);
    ctx.lineTo(cx - 46, cy);
    ctx.closePath();
    ctx.fill();

    // Inner bone cream diamond
    ctx.fillStyle = p.secondary;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 27);
    ctx.lineTo(cx + 31, cy);
    ctx.lineTo(cx, cy + 27);
    ctx.lineTo(cx - 31, cy);
    ctx.closePath();
    ctx.fill();

    // Dark core diamond
    ctx.fillStyle = p.bg;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 16);
    ctx.lineTo(cx + 18, cy);
    ctx.lineTo(cx, cy + 16);
    ctx.lineTo(cx - 18, cy);
    ctx.closePath();
    ctx.fill();

    // Center accent dot
    ctx.fillStyle = p.accent;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 7);
    ctx.lineTo(cx + 8, cy);
    ctx.lineTo(cx, cy + 7);
    ctx.lineTo(cx - 8, cy);
    ctx.closePath();
    ctx.fill();

    // Side chevron connectors
    ctx.strokeStyle = p.secondary;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 60, cy - 20);
    ctx.lineTo(cx - 48, cy);
    ctx.lineTo(cx - 60, cy + 20);
    ctx.moveTo(cx + 60, cy - 20);
    ctx.lineTo(cx + 48, cy);
    ctx.lineTo(cx + 60, cy + 20);
    ctx.stroke();
  }

  // Subtle woven thread lines across pattern
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let y = 0; y < h; y += 4) {
    ctx.fillRect(0, y, w, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates an embroidered Tifinagh geometric symbol texture (for Model 04 chest & back).
 */
export function getTifinaghEmblemTexture(): THREE.CanvasTexture {
  const key = 'tifinagh_emblem_tex';
  if (textureCache.has(key)) return textureCache.get(key)!;

  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  ctx.clearRect(0, 0, size, size);

  ctx.strokeStyle = '#F2E9D8';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outer diamond frame
  ctx.beginPath();
  ctx.moveTo(128, 22);
  ctx.lineTo(234, 128);
  ctx.lineTo(128, 234);
  ctx.lineTo(22, 128);
  ctx.closePath();
  ctx.stroke();

  // Central Yaz-inspired axis
  ctx.beginPath();
  ctx.moveTo(128, 48);
  ctx.lineTo(128, 208);
  ctx.moveTo(76, 128);
  ctx.lineTo(180, 128);
  ctx.stroke();

  // Curved side arcs (Yaz motif)
  ctx.beginPath();
  ctx.arc(76, 128, 36, -Math.PI * 0.45, Math.PI * 0.45);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(180, 128, 36, Math.PI * 0.55, Math.PI * 1.45);
  ctx.stroke();

  // Terracotta center diamond
  ctx.fillStyle = '#C85A32';
  ctx.beginPath();
  ctx.moveTo(128, 106);
  ctx.lineTo(150, 128);
  ctx.lineTo(128, 150);
  ctx.lineTo(106, 128);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  textureCache.set(key, tex);
  return tex;
}
