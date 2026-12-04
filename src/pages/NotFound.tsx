import React from 'react';
import { motion } from 'framer-motion';
import { Home, ArrowRight, Cross } from 'lucide-react';
import { Language } from '../translations';
import PremiumButton from '../components/PremiumButton';
import OrnamentDividerBig from '../components/OrnamentDividerBig';

interface NotFoundProps {
  lang: Language;
}

const NotFound: React.FC<NotFoundProps> = ({ lang }) => {

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-50 px-6 pt-24 text-center transition-colors duration-500 dark:bg-slate-900">
      {/* Gold cross ornament (stroke-draw entrance) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 480"
        className="pointer-events-none absolute -top-24 left-1/2 w-[38vw] max-w-[200px] -translate-x-1/2 text-gold-deep/40 opacity-60"
      >
        <rect x="125" y="0" width="50" height="480" fill="currentColor" />
        <rect x="40" y="130" width="220" height="50" fill="currentColor" />
        <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.5">
          <rect x="125" y="0" width="50" height="480" strokeDasharray="60" strokeDashoffset="60">
            <animate attributeName="strokeDashoffset" to="0" dur="1s" begin="0s" repeatCount="indefinite" />
          </rect>
          <rect x="40" y="130" width="220" height="50" strokeDasharray="60" strokeDashoffset="60">
            <animate attributeName="strokeDashoffset" to="0" dur="1s" begin="0.15s" repeatCount="indefinite" />
          </rect>
        </g>
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        {/* Giant 404 */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[13vw] font-black leading-none text-gold-deep/25 select-none dark:text-white/10"
        >
          404
        </motion.p>
        <div className="relative -mt-6 sm:-mt-8 mb-8">
          <span className="relative z-10 inline-block rounded-full border border-church-gold/35 bg-church-gold/10 px-8 py-3 shadow-gold-soft dark:bg-church-gold/15">
            <span className="flex items-center gap-3 font-serif text-4xl font-bold text-church-blue dark:text-church-gold">
              <Cross className="h-7 w-7 text-church-gold" />
              404
            </span>
          </span>
        </div>

        <OrnamentDividerBig className="mb-8 text-church-gold/60 dark:text-church-gold/50" />

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl sm:text-4xl font-bold text-slate-800 dark:text-slate-100"
        >
          {lang === 'am' ? 'ገፁ አልተገኘም' : 'Page Not Found'}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-md mx-auto font-sans text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400 px-2"
        >
          {lang === 'am'
            ? 'የሚፈልጉት ገፅ የለም ወይም ተወገዷል። ወደ መነሻ ገፅ ይመለከቱ።'
            : "The page you're looking for doesn't exist or has been moved. Return home and explore from there."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <PremiumButton to="/">
            <Home className="h-5 w-5" />
            {lang === 'am' ? 'ወደ መነሻ ገጽ' : 'Back to Home'}
          </PremiumButton>
          <PremiumButton variant="ghost">
            <a href="mailto:info@weloseferchurch.org" className="inline-flex items-center gap-2">
              {lang === 'am' ? 'ተገልብጣችን' : 'Contact Us'}
              <ArrowRight className="h-4 w-4" />
            </a>
          </PremiumButton>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
