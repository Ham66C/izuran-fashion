import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Move,
  RotateCcw,
  RotateCw,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Product } from '@/types/brand';
import { cn } from '@/lib/utils';

const LazyModel3DCanvas = lazy(() => import('./Model3DCanvas'));

interface ProductViewer360Props {
  product: Product;
  activeImageUrl: string;
  activeImageLabel: string;
}

export const ProductViewer360: React.FC<ProductViewer360Props> = ({
  product,
  activeImageUrl,
  activeImageLabel,
}) => {
  const has3DModel = Boolean(product.model3dUrl);
  const has360Sequence = product.sequence360 && product.sequence360.length >= 4;

  const [viewMode, setViewMode] = useState<'3d' | 'sequence360' | 'inspect'>(
    has3DModel ? '3d' : has360Sequence ? 'sequence360' : 'inspect'
  );
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [frameIndex, setFrameIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0, frame: 0 });

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [activeImageUrl, product.id, viewMode]);

  useEffect(() => {
    if (has3DModel) setViewMode('3d');
    else if (has360Sequence) setViewMode('sequence360');
    else setViewMode('inspect');
  }, [product.id, has3DModel, has360Sequence]);

  const handleZoomIn = () => setZoom((z) => Math.min(2.8, Number((z + 0.45).toFixed(2))));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.45).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setFrameIndex(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      frame: frameIndex,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    if (viewMode === 'sequence360' && has360Sequence) {
      const total = product.sequence360.length;
      const stepDelta = Math.round(dx / 18);
      const nextFrame = (((dragStartRef.current.frame + stepDelta) % total) + total) % total;
      setFrameIndex(nextFrame);
    } else if (viewMode === 'inspect' && zoom > 1) {
      const limit = (zoom - 1) * 180;
      setPan({
        x: Math.max(-limit, Math.min(limit, dragStartRef.current.panX + dx)),
        y: Math.max(-limit, Math.min(limit, dragStartRef.current.panY + dy)),
      });
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const displayedSrc =
    viewMode === 'sequence360' && has360Sequence
      ? product.sequence360[frameIndex]
      : activeImageUrl;

  const angleDegrees = has360Sequence
    ? Math.round((frameIndex / product.sequence360.length) * 360)
    : 0;

  return (
    <div className="space-y-3">
      {/* Main Interactive Stage */}
      <div className="relative aspect-[4/5] w-full bg-cream-200 border border-jute/35 overflow-hidden select-none shadow-editorial">
        {/* Mode Switcher Bar (Top Left) */}
        <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-1.5">
          {has3DModel && (
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={cn(
                'px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] border backdrop-blur-md transition-colors flex items-center gap-1.5',
                viewMode === '3d'
                  ? 'bg-forest text-cream border-forest'
                  : 'bg-cream/85 text-charcoal border-jute/40 hover:border-charcoal'
              )}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D GLB</span>
            </button>
          )}
          {has360Sequence && (
            <button
              type="button"
              onClick={() => setViewMode('sequence360')}
              className={cn(
                'px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] border backdrop-blur-md transition-colors flex items-center gap-1.5',
                viewMode === 'sequence360'
                  ? 'bg-forest text-cream border-forest'
                  : 'bg-cream/85 text-charcoal border-jute/40 hover:border-charcoal'
              )}
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>360° Turntable</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setViewMode('inspect')}
            className={cn(
              'px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] border backdrop-blur-md transition-colors',
              viewMode === 'inspect'
                ? 'bg-forest text-cream border-forest'
                : 'bg-cream/85 text-charcoal border-jute/40 hover:border-charcoal'
            )}
          >
            {activeImageLabel}
          </button>
        </div>

        {/* Media Status Honesty Pill (Top Right) */}
        <div className="absolute top-4 right-4 z-20 pointer-events-none">
          <span className="px-2.5 py-1 bg-cream/90 backdrop-blur-md border border-jute/40 text-[9px] uppercase tracking-[0.2em] text-charcoal-muted">
            {product.mediaStatus === 'reference'
              ? 'Signature Reference Piece'
              : product.mediaStatus === 'prototype'
                ? 'Atelier Concept Prototype'
                : 'Atelier Production Shoot'}
          </span>
        </div>

        {/* Viewer Surface */}
        {viewMode === '3d' && product.model3dUrl ? (
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-[0.2em] text-charcoal-muted">
                Loading 3D Garment Model...
              </div>
            }
          >
            <LazyModel3DCanvas url={product.model3dUrl} zoom={zoom} />
          </Suspense>
        ) : (
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={cn(
              'w-full h-full flex items-center justify-center overflow-hidden touch-none',
              viewMode === 'sequence360'
                ? 'cursor-ew-resize'
                : zoom > 1
                  ? 'cursor-grab active:cursor-grabbing'
                  : 'cursor-zoom-in'
            )}
            onDoubleClick={() => (zoom > 1 ? handleReset() : handleZoomIn())}
          >
            <img
              src={displayedSrc}
              alt={`${product.name} — ${activeImageLabel}`}
              draggable={false}
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transition: isDragging ? 'none' : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="w-full h-full object-cover object-center select-none"
            />
          </div>
        )}

        {/* Bottom Interactive HUD Controls */}
        <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between gap-3">
          <div className="px-3 py-1.5 bg-cream/90 backdrop-blur-md border border-jute/35 text-[10px] uppercase tracking-[0.18em] text-charcoal flex items-center gap-2">
            {viewMode === '3d' ? (
              <>
                <RotateCw className="w-3.5 h-3.5 text-forest" />
                <span>Drag to Orbit 360°</span>
              </>
            ) : viewMode === 'sequence360' ? (
              <>
                <RotateCw className="w-3.5 h-3.5 text-forest" />
                <span>Drag to Rotate · {angleDegrees}°</span>
              </>
            ) : zoom > 1 ? (
              <>
                <Move className="w-3.5 h-3.5 text-forest" />
                <span>Drag to Inspect Weave · {zoom.toFixed(1)}×</span>
              </>
            ) : (
              <span>Double-click or zoom to inspect weave</span>
            )}
          </div>

          <div className="flex items-center gap-1 bg-cream/90 backdrop-blur-md border border-jute/35 p-1">
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Zoom out"
              disabled={zoom <= 1}
              className="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-forest hover:text-cream disabled:opacity-35 transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Zoom in"
              disabled={zoom >= 2.8}
              className="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-forest hover:text-cream disabled:opacity-35 transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset view"
              className="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-forest hover:text-cream transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Honest 360° / GLB Asset Notice when not yet uploaded */}
      {!has3DModel && !has360Sequence && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 bg-cream-200/75 border border-jute/30 text-xs text-charcoal-muted">
          <span>
            High-resolution studio inspection active. True 360° turntable or 3D GLB view unlocks
            automatically once multi-angle photography or a <code>.glb</code> model is uploaded.
          </span>
          <Link
            to="/admin"
            className="shrink-0 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-forest font-medium hover:text-terracotta transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload in Admin</span>
          </Link>
        </div>
      )}
    </div>
  );
};
