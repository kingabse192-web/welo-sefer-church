import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import { Language, translations } from '../translations';
import { Photo } from '../galleryPhotos';

interface PhotoLightboxProps {
  photos: Photo[];
  index: number;
  lang: Language;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const PhotoLightbox: React.FC<PhotoLightboxProps> = ({ photos, index, lang, onClose, onIndexChange }) => {
  const photo = photos[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [fullscreen, setFullscreen] = useState(false);

  const zoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const swipeRef = useRef<{ startX: number; startY: number; swiped: boolean; panStart?: { x: number; y: number } } | null>(null);
  const pinchRef = useRef<{ base: number; zoom: number } | null>(null);
  const lastTapRef = useRef(0);

  const applyTransform = useCallback(() => {
    const img = imgRef.current;
    if (!img) return;
    const { x, y } = panRef.current;
    img.style.transform = zoomRef.current === 1
      ? 'translate(0, 0) scale(1)'
      : `translate(${x}px, ${y}px) scale(${zoomRef.current})`;
  }, []);

  const resetTransform = useCallback(() => {
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    applyTransform();
  }, [applyTransform]);

  useEffect(() => {
    resetTransform();
    swipeRef.current = null;
    pinchRef.current = null;
  }, [index, resetTransform]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndexChange((index + 1) % photos.length);
      if (e.key === 'ArrowLeft') onIndexChange((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onFsChange = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onFsChange);
      document.body.style.overflow = previousOverflow;
    };
  }, [index, photos.length, onClose, onIndexChange]);

  if (!photo) return null;

  const t = translations[lang].gallery;

  const toggleFullscreen = () => {
    const el = figureRef.current;
    if (!el) return;
    if (!document.fullscreenElement) el.requestFullscreen?.().catch(() => undefined);
    else document.exitFullscreen?.().catch(() => undefined);
  };

  const touchDistance = (touches: React.TouchList) => {
    const [a, b] = [touches[0], touches[1]];
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const img = imgRef.current;
    if (!img) return;
    const now = Date.now();

    if (e.touches.length === 2) {
      pinchRef.current = { base: touchDistance(e.touches), zoom: zoomRef.current };
      swipeRef.current = null;
      return;
    }
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      if (now - lastTapRef.current < 300 && zoomRef.current !== 1) {
        resetTransform();
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;
      const interacting = zoomRef.current > 1;
      swipeRef.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        swiped: false,
        panStart: interacting ? { ...panRef.current } : undefined,
      };
      if (interacting) img.style.transition = 'none';
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const img = imgRef.current;
    if (!img) return;

    if (e.touches.length === 2 && pinchRef.current) {
      e.preventDefault();
      const next = clamp(pinchRef.current.zoom * (touchDistance(e.touches) / pinchRef.current.base), 1, 3);
      if (next !== 1 && zoomRef.current === 1) panRef.current = { x: 0, y: 0 };
      zoomRef.current = next;
      applyTransform();
      return;
    }

    const gesture = swipeRef.current;
    if (!gesture || e.touches.length !== 1) return;

    const touch = e.touches[0];
    const dx = touch.clientX - gesture.startX;
    const dy = touch.clientY - gesture.startY;

    if (zoomRef.current > 1 && gesture.panStart) {
      e.preventDefault();
      const maxX = (zoomRef.current - 1) * (window.innerWidth / 2);
      const maxY = (zoomRef.current - 1) * ((img.clientHeight || window.innerHeight) / 2);
      panRef.current = {
        x: clamp(gesture.panStart.x + dx, -maxX, maxX),
        y: clamp(gesture.panStart.y + dy, -maxY, maxY),
      };
      applyTransform();
      return;
    }

    if (zoomRef.current === 1 && Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.4 && !gesture.swiped) {
      e.preventDefault();
      gesture.swiped = true;
      if (dx < 0) onIndexChange((index + 1) % photos.length);
      else onIndexChange((index - 1 + photos.length) % photos.length);
    }
  };

  const onTouchEnd = () => {
    pinchRef.current = null;
    swipeRef.current = null;
    const img = imgRef.current;
    if (img) {
      img.style.transition = zoomRef.current > 1 ? '' : 'transform 0.2s ease-out';
      if (zoomRef.current === 1) setTimeout(resetTransform, 30);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.12 }}
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
    >
      {/* Backdrop — blurred gradient */}
      <button
        className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl cursor-zoom-out transition-colors duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-slate-500/40"
        onClick={onClose}
        aria-label="Close"
        tabIndex={-1}
      />

      {/* Figure */}
      <motion.figure
        ref={figureRef}
        key={index}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        className="relative z-10 flex max-h-full w-full max-w-[92vw] flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/95 shadow-2xl md:max-w-[80vw]"
      >
        {/* Viewport area with lqip + image */}
        <div
          className="relative flex h-[72vh] max-h-[520px] touch-pan-y select-none items-center justify-center overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          {photo.lqip && (
            <div className="absolute inset-0 z-[1] bg-cover bg-center opacity-[0.25] blur-[12px]" style={{ backgroundImage: `url(${photo.lqip})` }} />
          )}
          <img
            ref={imgRef}
            src={photo.url}
            alt={photo.title}
            width={photo.width}
            height={photo.height}
            decoding="async"
            draggable={false}
            className="relative z-2 max-h-full w-auto max-w-full rounded-2xl object-contain shadow-2xl will-change-transform"
            style={{ transformOrigin: 'center' }}
            referrerPolicy="no-referrer"
          />

          {/* Top-center controls */}
          <div className="absolute top-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
            <span className="rounded-full border border-white/15 bg-slate-900/60 px-4 py-1.5 font-sans text-[11px] font-medium text-white/90 tabular-nums shadow-lg backdrop-blur-md">
              {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>
          </div>

          {/* Prev/Next */}
          {index > 0 && (
            <button
              onClick={() => onIndexChange((index - 1 + photos.length) % photos.length)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-900/70 text-white transition-all duration-300 hover:scale-105 hover:border-church-gold"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          {index < photos.length - 1 && (
            <button
              onClick={() => onIndexChange((index + 1) % photos.length)}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-900/70 text-white transition-all duration-300 hover:scale-105 hover:border-church-gold"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Caption */}
        <figcaption className="relative z-10 shrink-0 space-y-4 border-t border-white/10 bg-transparent px-7 py-5 md:px-8">
          <div className="flex items-center justify-between gap-4">
            <span className="v2-tag text-white/80">{t.tag}</span>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleFullscreen}
                aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                className="rounded-full border border-white/15 bg-slate-900/70 p-2.5 text-white transition-all hover:border-church-gold hover:bg-church-gold"
              >
                {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close"
                className="rounded-full border border-white/15 bg-slate-900/70 p-2.5 text-white transition-all hover:border-church-gold hover:bg-church-gold"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
          <h3 className="font-serif text-lg font-bold text-white md:text-xl">{photo.title}</h3>
          <p className="max-h-40 overflow-y-auto font-sans text-sm leading-relaxed text-slate-300 md:text-base">{photo.description}</p>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
};

export default PhotoLightbox;
