import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Search, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Language, translations } from '../translations';
import { getGalleryPhotos, Photo } from '../galleryPhotos';
import PhotoLightbox from './PhotoLightbox';
import OrnamentDivider from './OrnamentDivider';

interface GallerySectionProps {
  lang: Language;
}

const GalleryCard: React.FC<{ photo: Photo; index: number; label: string; onOpen: () => void }> = ({
  photo,
  index,
  label,
  onOpen,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const eager = index < 2;

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`${label}: ${photo.title}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.035, ease: [0.22, 1, 0.36, 1] }}
      className="group relative mb-3 md:mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-church-gold dark:border-slate-700/40 dark:bg-slate-800 hover:border-church-gold/40 hover:shadow-lg hover:shadow-church-blue/10"
    >
      <div className="relative overflow-hidden rounded-xl">
        {/* LQIP placeholder */}
        {photo.lqip && (
          <div className="absolute inset-0 z-[1] bg-cover bg-center opacity-[0.22] blur-[10px] duration-700 group-hover:scale-[1.08] group-hover:blur-[16px]" style={{ backgroundImage: `url(${photo.lqip})` }} />
        )}
        <img
          src={photo.url}
          alt={photo.title}
          width={photo.width}
          height={photo.height}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'low'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`block w-full transition-all duration-500 ease-out ${loaded ? 'opacity-100' : 'opacity-0'} group-hover:scale-[1.04] group-hover:brightness-105`}
        />
        {/* Hover reveal overlay: gradient + title + zoom icon */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-[2] bg-gradient-to-t from-black/65 via-black/20 to-transparent transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          aria-hidden="true"
          className={`absolute right-3 top-3 z-[3] flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white opacity-0 transition-all duration-300 group-hover:opacity-100`}
        >
          <Maximize2 className="h-4 w-4" />
        </div>
        <span
          className={`pointer-events-none absolute left-0 right-0 bottom-0 z-[3] p-3 transition-transform duration-300 ${hovered ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
        >
          <span className="block font-serif text-sm md:text-base font-semibold text-white leading-snug drop-shadow">{photo.title}</span>
        </span>
      </div>
      {/* Bottom edge */}
      <span className={`pointer-events-none absolute -bottom-px left-0 right-0 z-[3] h-px bg-gradient-to-r from-transparent via-slate-200/40 to-transparent group-hover:h-0.5 group-hover:bg-gradient-to-r from-transparent via-slate-200/80 to-transparent dark:group-hover:h-0.5 dark:group-hover:via-slate-600/80 transition-all ${hovered ? 'h-0.5' : ''}`} />
    </motion.button>
  );
};

const GallerySection: React.FC<GallerySectionProps> = ({ lang }) => {
  const t = translations[lang].gallery;
  const navLabel = translations[lang].nav.gallery;
  const photos = getGalleryPhotos(lang).slice(0, 9);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="flex flex-wrap items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <span className="v2-tag mb-3 block">{t.tag}</span>
            <h2 className="font-serif text-4xl font-bold text-slate-800 dark:text-slate-100 md:text-6xl">{t.title}</h2>
          </div>
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2.5 border-b border-slate-300/80 pb-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500 transition-colors hover:border-slate-900 dark:text-slate-400 dark:hover:border-slate-100"
          >
            {navLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Grid */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 }} className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {photos.map((photo, i) => (
            <GalleryCard key={photo.url} photo={photo} index={i} label={t.clickToView} onOpen={() => setOpenIndex(i)} />
          ))}

          {/* More coming — dashed card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mb-3 md:mb-4 break-inside-avoid rounded-xl border-2 border-dashed border-slate-300 bg-slate-100/60 p-7 text-slate-600 transition-all duration-300 hover:border-slate-900 hover:shadow-md dark:border-slate-700/60 dark:bg-slate-900/40 dark:text-slate-400"
          >
            <Search className="h-5 w-5 text-slate-400" />
            <p className="mt-3 font-serif text-base font-bold text-slate-800 dark:text-white">{t.items.moreComing.title}</p>
            <p className="mt-2 text-sm leading-relaxed">{t.items.moreComing.desc}</p>
          </motion.div>
        </motion.div>

        <OrnamentDivider className="mt-12 text-slate-300/80 dark:text-slate-700/70" />
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {openIndex !== null && (
          <PhotoLightbox photos={photos} index={openIndex} lang={lang} onClose={() => setOpenIndex(null)} onIndexChange={setOpenIndex} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
