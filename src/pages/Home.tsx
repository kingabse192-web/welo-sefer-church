import React from 'react';
import { motion } from 'framer-motion';
import { Language, translations } from '../translations';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Cross } from 'lucide-react';
import WelcomeHero from '../components/WelcomeHero';
import OrnamentDividerBig from '../components/OrnamentDividerBig';

interface HomeProps {
  lang: Language;
}

const Home: React.FC<HomeProps> = ({ lang }) => {
  const t = translations[lang];

  const links = [
    { label: t.nav.history, to: '/history' },
    { label: t.nav.gallery, to: '/gallery' },
    { label: t.nav.events, to: '/events' },
    { label: t.nav.location, to: '/location' },
    { label: t.nav.contact, to: '/contact' },
    { label: t.nav.donation, to: '/contact' },
  ];

  return (
    <div>
      <WelcomeHero lang={lang} />

      <section className="relative py-24 md:py-32 bg-church-cream dark:bg-slate-950 overflow-hidden transition-colors duration-500">
        {/* Hero wordmarks (soft) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
          <span className="absolute right-[4%] top-[4%] font-serif font-black italic text-[9vw] md:text-[11vw] leading-none whitespace-nowrap select-none text-gold-deep/12 opacity-0 animate-[v2-pulse_7s_ease_infinite]">
            {lang === 'am' ? 'ወሎ ሰፈር' : 'Welo Sefer'}
          </span>
          <span className="absolute left-[3%] bottom-[4%] font-serif font-black uppercase text-[10vw] md:text-[13vw] leading-none whitespace-nowrap select-none text-slate-200/5 dark:text-slate-500/8">
            {lang === 'am' ? 'ወሎ ሰፈር' : 'Welo Sefer'}
          </span>
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-12 md:gap-16 items-start">
          {/* Left: Editorials */}
          <div className="md:col-span-7 space-y-8">
            {/* Tag */}
            <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="v2-tag inline-flex items-center gap-2 text-gold-deep">
                <Cross className="h-4 w-4 text-church-gold" />
                {lang === 'am' ? 'የብሔር ታሪክ' : 'Church History'}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="v2-heading text-4xl font-bold text-slate-900 leading-[1.12] md:text-5xl lg:text-[3.2rem] dark:text-slate-100"
            >
              {lang === 'am' ? 'የኢትዮጵያ ኦርቶዶክስ ቤተክርስቲያናችን' : 'Our Ethiopian Orthodox Church'}
            </motion.h1>

            {/* Lead */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="v2-lead text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed md:text-lg"
            >
              {t.footer.desc}
            </motion.p>

            {/* Logo + divider */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4"
            >
              <img src="logo.png" alt="Welo Sefer St. Maryam" loading="lazy" className="h-11 w-11 object-contain" />
              <span className="h-px flex-1 max-w-[160px] bg-church-gold/40" />
            </motion.div>
          </div>

          {/* Right: Quick Links */}
          <motion.div
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 self-stretch"
          >
            <span className="v2-tag mb-6 block">{t.footer.quickLinks}</span>
            <nav className="md:pl-10 md:border-l md:border-church-gold/25" aria-label="Quick Links">
              <ul className="space-y-1">
                {links.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.35 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-slate-200/70 dark:border-slate-700/50"
                  >
                    <Link
                      to={link.to}
                      className="group flex items-center justify-between py-4 text-slate-700 transition-all duration-300 hover:text-slate-900 hover:pl-3 dark:text-slate-300 dark:hover:text-slate-100 focus-visible:outline-none focus-visible:text-church-gold"
                    >
                      <span className="font-serif text-base md:text-lg">{link.label}</span>
                      <ArrowUpRight className="h-5 w-5 text-church-gold/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-church-gold" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        </div>

        <OrnamentDividerBig className="mt-16 text-slate-200/40 dark:text-slate-800/60" />
      </section>
    </div>
  );
};

export default Home;
