import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Language, translations } from '../translations';
import PremiumButton from './PremiumButton';

interface Props { lang: Language }

const WelcomeHero: React.FC<Props> = ({ lang }) => {
  const t = translations[lang].hero;
  const welcome = lang === 'am' ? 'እንኳን ወደ ወሎ ሰፈር ቅድስት ማርያም በደህና መጡ' : 'Welcome to Welo Sefer St. Maryam';
  const word = lang === 'am' ? 'ወሎ ሰፈር' : 'Welo Sefer';

  const heroRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setProgress(Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const motes = Array.from({ length: 8 }).map((_, i) => ({
    x: `${12 + (i * 27) % 72}%`,
    y: `${18 + (i * 29) % 62}%`,
    delay: `${(i * 2.1) % 8}s`,
    dur: `${8 + (i % 3) * 4}s`,
    size: `${2 + (i % 2) * 1.5}`,
  }));

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#03081c] via-[#071233] to-[#0a1d48]"
    >
      {/* Floating dust motes */}
      {motes.map((m, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full opacity-60"
          style={{
            left: m.x,
            top: m.y,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animation: `v2-float-slow ${m.dur}s ease-in-out infinite`,
            animationDelay: m.delay,
            background: 'rgba(207,181,59,0.35)',
          }}
        />
      ))}

      {/* Watermark words (decorative, safely behind content) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-[10%] select-none whitespace-nowrap font-serif font-black italic leading-none text-church-gold/[0.07]"
        style={{ fontSize: 'clamp(2.5rem, 10vw, 8rem)', WebkitTextStroke: '1px rgba(207,181,59,0.25)' }}
      >
        {word}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] right-[4%] select-none whitespace-nowrap font-serif font-black italic leading-none text-church-gold/[0.05]"
        style={{ fontSize: 'clamp(2.5rem, 11vw, 9rem)' }}
      >
        {word}
      </span>

      {/* Centered cross emblem (behind text, no overlap with content flow) */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center" aria-hidden="true">
        <div className="relative flex items-center justify-center">
          <div className="absolute h-40 w-40 rounded-full border border-church-gold/10 animate-[v2-pulse_10s_ease_infinite] sm:h-56 sm:w-56" />
          <div className="absolute h-16 w-16 rounded-full border border-church-gold/15 animate-[v2-pulse_8s_ease_infinite]" style={{ animationDelay: '1.5s' }} />
          <svg
            className="relative h-14 w-14 text-church-gold opacity-90 sm:h-20 sm:w-20 md:h-24 md:w-24"
            viewBox="0 0 60 96"
            fill="none"
          >
            <rect x="26" y="0" width="8" height="96" rx="2" fill="currentColor" opacity="0.95" />
            <rect x="6" y="26" width="48" height="8" rx="2" fill="currentColor" opacity="0.95" />
          </svg>
        </div>
      </div>

      {/* Headline */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 py-20 text-center sm:px-6 sm:py-24">
        {lang === 'am' ? (
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-4xl font-serif font-bold leading-[1.25] text-white"
            style={{ fontSize: 'clamp(1.8rem, 7vw, 4.5rem)' }}
          >
            <span className="block text-balance">{welcome}</span>
          </motion.h1>
        ) : (
          <div className="mx-auto max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 font-serif italic text-church-gold sm:mb-4"
              style={{ fontSize: 'clamp(1.1rem, 3.2vw, 2rem)', textShadow: '0 2px 10px rgba(207,181,59,0.35)' }}
            >
              Welcome to
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-bold leading-[1.08] tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2rem, 8.5vw, 5.2rem)' }}
            >
              <span className="block sm:inline">Welo Sefer </span>
              <span className="block text-church-gold sm:inline">St. Maryam</span>
            </motion.h1>
          </div>
        )}

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-church-gold/85 sm:mt-8"
        >
          <span className="font-serif italic text-sm sm:text-base md:text-lg">{t.strength} {t.inFaith}</span>
          <span className="hidden h-4 w-px bg-church-gold/40 sm:block" aria-hidden="true" />
          <span className="font-serif italic text-sm sm:text-base md:text-lg">{t.peace} {t.inPrayer}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-white/70 sm:mt-8 sm:text-base md:text-[1.05rem]"
        >
          {t.subtitle}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4"
        >
          <PremiumButton to="/events" className="w-full max-w-[280px] justify-center !bg-church-gold sm:w-auto sm:max-w-none">
            {t.ctaServices}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </PremiumButton>
          <PremiumButton to="/history" variant="ghost" className="w-full max-w-[280px] justify-center sm:w-auto sm:max-w-none">
            {t.ctaHistory}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </PremiumButton>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: progress > 0.15 ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 sm:bottom-7"
        aria-hidden="true"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-church-gold/45 text-church-gold animate-[v2-pulse_3s_ease_infinite]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

export default WelcomeHero;
