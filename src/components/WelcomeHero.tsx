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

  // Slow drift + pulse of cross emblem
  const [drift, setDrift] = useState(0);
  useEffect(() => {
    const onWheel = () => {
      setDrift((d) => Math.min(1, d + (window.scrollY / (window.innerHeight * 6))));
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, []);

  const heroRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setProgress(Math.min(1, Math.max(0, -rect.top / rect.height)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Dust motes: ~10 floating particles (tasteful)
  const motes = Array.from({ length: 10 }).map((_, i) => ({
    x: `${18 + (i * 24) % 68}%`,
    y: `${20 + (i * 31) % 60}%`,
    delay: `${(i * 2.3) % 8}s`,
    dur: `${7 + (i % 3) * 5}s`,
    size: `${1.5 + (i % 3)}`,
  }));

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#03081c] via-[#071233] to-[#0a1d48]"
    >
      {/* Floating dust motes */}
      {motes.map((m, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute v2-mote opacity-55"
          style={{
            left: m.x,
            top: m.y,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animation: `v2-float-slow ${m.dur}s ease-in-out infinite`,
            animationDelay: m.delay,
            background: 'rgba(207,181,59,0.22)',
          }}
        />
      ))}

      {/* Floating banner watermark — slow opacity pulse */}
      <span
        aria-hidden="true"
        className="absolute left-[7%] top-[7%] font-serif font-black italic text-[8vw] md:text-[10vw] leading-none whitespace-nowrap select-none opacity-[0.07]"
        style={{ WebkitTextStroke: '1.5px #CFB53B' }}
      >
        {word}
      </span>
      <span
        aria-hidden="true"
        className="absolute right-[7%] bottom-[5%] font-serif font-black italic text-[9vw] md:text-[11vw] leading-none whitespace-nowrap select-none opacity-[0.05]"
      >
        {word}
      </span>

      {/* Cross emblem with slow drift + pulse */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        {/* Slow drift pulse ring */}
        <div className="absolute -top-28 -left-28 h-64 w-64 rounded-full border-2 border-church-gold/10 animate-[v2-pulse_10s_ease_infinite]" />
        {/* Mid pulse ring */}
        <div className="absolute -top-6 -left-6 h-12 w-12 rounded-full border-2 border-church-gold/14 animate-[v2-pulse_8s_ease_infinite]" />
        {/* Cross */}
        <svg
          className="relative z-10 h-16 w-16 md:h-20 md:w-20"
          viewBox="0 0 300 480"
          style={{
            transform: `translate(-50%, calc(-50% + ${drift * 40}px))`,
            opacity: 0.95,
          }}
          aria-hidden="true"
        >
          <rect x="125" y="0" width="50" height="480" fill="#CFB53B" opacity="0.92" />
          <rect x="40" y="130" width="220" height="50" fill="#CFB53B" opacity="0.92" />
          <g fill="none" opacity="0.6">
            <rect x="125" y="0" width="50" height="480" stroke="white" strokeWidth="1" strokeDasharray="60" strokeDashoffset="60">
              <animate attributeName="strokeDashoffset" to="0" dur="1.1s" begin="0s" repeatCount="indefinite" />
            </rect>
            <rect x="40" y="130" width="220" height="50" stroke="white" strokeWidth="1" strokeDasharray="60">
              <animate attributeName="strokeDashoffset" to="0" dur="1.3s" begin="0.2s" repeatCount="indefinite" />
            </rect>
          </g>
        </svg>
      </div>

      {/* Headline: mask-reveal per word */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 text-center">
        {lang === 'am' ? (
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl md:text-7xl font-bold text-white leading-[1.1]"
          >
            {welcome.split(' ').map((word, i, arr) => (
              <span key={i} className="inline-block">
                <span className="inline-block v2-mask-reveal animate-[v2-stagger-reveal_1s_ease_forwards] whitespace-pre-wrap">
                  {word}
                </span>
                {i < arr.length - 1 && i !== 2 && <span aria-hidden="true" className="inline-block mr-2">&nbsp;</span>}
              </span>
            ))}
          </motion.h1>
        ) : (
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-end justify-center gap-4 md:gap-6 font-serif font-bold text-white leading-[1.05]"
          >
            {/* "Welcome to" — italic gold, smaller, staggered mask reveal */}
            <span className="inline-block text-left">
              <span
                className="block font-serif italic text-xl sm:text-2xl md:text-3xl font-normal text-church-gold mb-2 animate-[v2-stagger-reveal_1s_ease_forwards] delay-[-1s]"
                style={{ textShadow: '0 2px 10px rgba(207,181,59,0.35)' }}
              >
                Welcome to
              </span>
            </span>
            <span
              className="block font-serif text-6xl sm:text-8xl md:text-[4.4rem] lg:text-[5.5rem] font-bold text-white leading-none whitespace-nowrap animate-[v2-stagger-reveal_1.2s_ease_forwards] will-change-[clip-path,opacity,transform]"
            >
              Welo <span className="text-church-gold">Sefer St.</span> <span className="text-white">Maryam</span>
            </span>
          </motion.h1>
        )}

        {/* Tagline with ripple */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4 text-church-gold/80"
        >
          <span className="font-serif italic text-base md:text-lg">{t.strength} {t.inFaith}</span>
          <span className="h-4 w-px bg-church-gold/40" />
          <span className="font-serif italic text-base md:text-lg">{t.peace} {t.inPrayer}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl mx-auto text-sm md:text-base text-white/65 font-sans font-light leading-relaxed text-center"
        >
          {t.subtitle}
        </motion.p>

        {/* CTA buttons: ripple + shimmer hover */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <PremiumButton to="/events" className="hover:v2-ripple !bg-church-gold">
            {t.ctaServices}
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </PremiumButton>
          <PremiumButton to="/history" variant="ghost" className="hover:v2-shimmer hover:bg-church-gold/10">
            {t.ctaHistory}
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </PremiumButton>
        </motion.div>
      </div>

      {/* Scroll hint with pulse */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: progress > 0 ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-church-gold/50 text-church-gold animate-[v2-pulse_3s_ease_infinite] cursor-pointer">
          <span aria-hidden="true" className="absolute inset-0 rounded-full border border-church-gold/30 animate-[v2-pulse_3s_ease_infinite] delay-1s" />
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

export default WelcomeHero;
