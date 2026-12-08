import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language } from '../translations';

const NAME_WORDS = ['Welo', 'Sefer', 'St.', 'Mariam'];
const AM_SUB = 'እንኳን ወደ ወሎ ሰፈር ቅድስት ማርያም በደህና መጡ';

const WelcomeSplash: React.FC<{ lang: Language; onFinish: () => void }> = ({ lang, onFinish }) => {
  const [show, setShow] = useState(true);
  const isAm = lang === 'am';
  const tagText = isAm ? 'ቅዱስ ማርያም' : 'St. Maryam Church';

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onFinish, 700);
    }, 4200);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#030816] via-[#060f2a] to-[#091530] px-5"
        >
          {/* Orbital rings */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <div className="v2-orbit absolute h-[min(46vw,42vh)] w-[min(46vw,42vh)]" />
            <div className="v2-orbit absolute h-[min(30vw,28vh)] w-[min(30vw,28vh)]" style={{ animationDelay: '-11s' }} />
            <div className="absolute h-[min(18vw,18vh)] w-[min(18vw,18vh)] rounded-full border border-church-gold/18 animate-[v2-pulse_5s_ease_infinite]" />
          </div>

          {/* Cross emblem */}
          <motion.svg
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-2 h-20 w-20 sm:h-24 sm:w-24 md:h-32 md:w-32"
            viewBox="0 0 60 96"
            aria-hidden="true"
          >
            <rect
              x="27.5" y="0.5" width="5" height="95" rx="1.5"
              fill="transparent" stroke="#CFB53B" strokeWidth="2.2" strokeLinecap="round"
              strokeDasharray="96" strokeDashoffset="96"
              style={{ animation: 'v2-cross-v 0.7s cubic-bezier(0.22,1,0.36,1) forwards', animationDelay: '0.35s' }}
            />
            <rect
              x="0.5" y="27" width="59" height="5" rx="1.5"
              fill="transparent" stroke="#CFB53B" strokeWidth="2.2" strokeLinecap="round"
              strokeDasharray="60" strokeDashoffset="60"
              style={{ animation: 'v2-cross-h 0.7s cubic-bezier(0.22,1,0.36,1) forwards', animationDelay: '0.85s' }}
            />
            <circle
              cx="30" cy="29.5" r="3.2"
              fill="#CFB53B"
              style={{ animation: 'v2-cross-dot 0.3s ease-out forwards', animationDelay: '1.35s', opacity: 0 }}
            />
          </motion.svg>

          {/* Floating motes */}
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="v2-mote pointer-events-none absolute opacity-60"
              style={{
                width: `${2 + (i % 3) * 1.5}px`,
                height: `${2 + (i % 3) * 1.5}px`,
                top: `${22 + (i * 17) % 48}%`,
                left: `${10 + (i * 13) % 78}%`,
                animation: `v2-float-slow ${8 + (i % 3) * 4}s ease-in-out infinite`,
                animationDelay: `${(i * 1.3) % 6}s`,
              }}
            />
          ))}

          {/* Wordmark: word-by-word reveal (no mid-word breaks) */}
          <motion.h1
            initial="hidden"
            animate="show"
            className="relative z-10 mt-8 flex max-w-[92vw] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-2 text-center font-serif font-bold leading-[1.1] tracking-tight text-church-gold sm:mt-10 sm:gap-x-4"
            style={{ fontSize: 'clamp(1.75rem, 7vw, 3.5rem)', fontFamily: 'Playfair Display, Georgia, serif' }}
            aria-label="Welo Sefer St. Mariam"
          >
            {NAME_WORDS.map((word, i) => (
              <motion.span
                key={word + i}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.55, delay: 0.45 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block whitespace-nowrap drop-shadow-[0_2px_10px_rgba(207,181,59,0.35)]"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* Subtitle & tag */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mt-5 max-w-xl px-4 text-center"
          >
            <div className="mb-2 font-sans text-[10px] font-bold uppercase tracking-[0.28em] text-church-gold/75 sm:text-xs sm:tracking-[0.32em]">
              {tagText}
            </div>
            <p className="mx-auto max-w-[32ch] text-sm leading-relaxed text-white/70 sm:max-w-none sm:text-base">
              {AM_SUB}
            </p>
          </motion.div>

          {/* Watermark */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[8%] right-[-2%] select-none whitespace-nowrap font-serif font-black italic leading-none"
            style={{
              fontSize: 'clamp(2.2rem, 11vw, 9rem)',
              WebkitTextStroke: '1px rgba(207,181,59,0.10)',
              color: 'transparent',
              opacity: 0.45,
            }}
          >
            {isAm ? 'ወሎ ሰፈር' : 'Welo Sefer'}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeSplash;
