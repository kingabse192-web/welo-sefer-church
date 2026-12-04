import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language } from '../translations';

/* Staggered wordmark letters — appear with a soft reveal */
const name = ['W', 'e', 'l', 'o', ' ', 'S', 'e', 'r', 'f', 'e', 'r', ' ', 'S', 't', '.', ' ', 'M', 'a', 'r', 'i', 'a', 'm'];
const subtitle = 'እንኳን ወደ ወሎ ሰፈር ቅድስት ማርያም በደህና መጡ';

const WelcomeSplash: React.FC<{ lang: Language; onFinish: () => void }> = ({ lang, onFinish }) => {
  const [show, setShow] = useState(true);
  const isAm = lang === 'am';
  const tagText = isAm ? 'ቅዱስ ማርያም' : 'St. Maryam Church';

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onFinish, 700);
    }, 5400);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#030816] via-[#060f2a] to-[#091530] isolate"
        >
          {/* --- orbital rings around the cross --- */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="v2-orbit absolute h-[46vh] w-[46vh]" />
            <div className="v2-orbit absolute h-[30vh] w-[30vh]" style={{ animationDelay: '-11s' }} />
            <div
              aria-hidden="true"
              className="absolute h-[18vh] w-[18vh] rounded-full border border-church-gold/18 animate-[v2-pulse_5s_ease_infinite]"
            />
          </div>

          {/* --- cross emblem (drawing stroke) --- */}
          <motion.svg
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-6 h-24 w-24 md:h-32 md:w-32"
            viewBox="0 0 60 96"
            aria-hidden="true"
          >
            <rect
              x="28.5" y="0.5" width="3" height="96"
              fill="transparent" stroke="#CFB53B" strokeWidth="2.5" strokeLinecap="round"
              strokeDasharray="96" strokeDashoffset="96"
              style={{ animation: 'v2-cross-v 0.7s cubic-bezier(0.22,1,0.36,1) forwards', animationDelay: '0.4s' }}
            />
            <rect
              x="0.5" y="27" width="60" height="3.5"
              fill="transparent" stroke="#CFB53B" strokeWidth="2.5" strokeLinecap="round"
              strokeDasharray="52" strokeDashoffset="52"
              style={{ animation: 'v2-cross-h 0.7s cubic-bezier(0.22,1,0.36,1) forwards', animationDelay: '0.9s' }}
            />
            <circle
              cx="30" cy="48" r="3.2"
              fill="#CFB53B"
              style={{ animation: 'v2-cross-dot 0.3s ease-out forwards', animationDelay: '1.5s', opacity: 0 }}
            />
            <circle cx="30" cy="48" r="7" fill="#CFB53B/6" />
          </motion.svg>

          {/* --- floating motes --- */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="v2-mote v2-float-slow pointer-events-none opacity-60"
              style={{
                width: `${2 + (i % 3) * 1.5}px`,
                height: `${2 + (i % 3) * 1.5}px`,
                top: `${22 + (i * 17) % 48}%`,
                left: `${8 + (i * 13) % 84}%`,
                animationDelay: `${(i * 1.3) % 6}s`,
                animationDuration: `${8 + (i % 3) * 4}s`,
              }}
            />
          ))}

          {/* --- wordmark: staggered letter reveal --- */}
          <div className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 px-6 text-3xl font-serif md:text-5xl font-bold text-white leading-none tracking-tight" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            {name.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 12, transform: 'scale(0.96) rotate(4deg)' }}
                animate={{ opacity: 1, y: 0, transform: 'scale(1) rotate(0)' }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 30,
                  delay: 0.35 + i * 0.012,
                }}
                className="inline-block text-church-gold drop-shadow-[0_2px_10px_rgba(207,181,59,0.35)]"
              >
                {ch === ' ' ? '\u00A0' : ch}
              </motion.span>
            ))}
          </div>

          {/* --- subtitle & tag --- */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 px-6 text-center"
          >
            <div className="v2-tag mb-2 text-church-gold/80">{tagText}</div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-white/70 font-sans text-sm md:text-base max-w-xl leading-relaxed"
            >
              {subtitle}
            </motion.p>
          </motion.div>

          {/* --- floating watermark wordmark (fade-in, very slow pulse) --- */}
          <span
            aria-hidden="true"
            className="absolute right-[-8%] top-[6%] font-serif font-black italic text-[11vw] md:text-[13vw] leading-none whitespace-nowrap select-none"
            style={{
              WebkitTextStroke: '2px rgba(207,181,59,0.10)',
              color: 'transparent',
              animation: 'v2-wm-pulse 14s ease-in-out infinite',
              transform: 'rotate(-6deg) translateX(10%)',
              opacity: 0.35,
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
