import React from 'react';
import { motion } from 'framer-motion';
import { Cross, Instagram, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Language, translations } from '../translations';
import OrnamentDivider from './OrnamentDivider';

interface FooterProps {
  lang: Language;
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang];

  const staggerItems = [
    {
      kind: 'brand',
      render: () => (
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Cross className="h-7 w-7 text-church-gold" />
            <span className="font-serif font-bold text-2xl tracking-tight text-slate-900 dark:text-slate-100 transition-colors">
              Welo Sefer Church
            </span>
          </div>
          <p className="max-w-xs font-sans text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">{t.footer.desc}</p>
          <div className="flex items-center gap-2 pt-1">
            {[
              {
                href: 'https://www.instagram.com/welosefer_mareyam/',
                label: 'Instagram',
                icon: <Instagram className="h-4 w-4" />,
              },
              {
                href: 'https://www.tiktok.com/@beruk_lerics?is_from_webapp=1&sender_device=pc',
                label: 'TikTok',
                icon: <svg viewBox="0 0 24 24" strokeWidth="2" className="h-4 w-4 fill-none stroke-current"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>,
              },
              {
                href: 'mailto:info@weloseferchurch.org',
                label: 'Email',
                icon: <Mail className="h-4 w-4" />,
              },
              {
                href: 'tel:+251116123456',
                label: 'Phone',
                icon: <Phone className="h-4 w-4" />,
              },
            ].map((s, i) => (
              <motion.a
                key={s.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/5 border border-slate-200/80 text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:border-church-gold/30 hover:text-slate-900 hover:shadow-md active:scale-95 dark:border-slate-700/50 dark:bg-white/5 dark:text-slate-300 dark:hover:text-slate-900"
              >
                {s.icon}
                <span className="absolute -bottom-0.5 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-church-gold transition-all group-hover:w-3/4" />
              </motion.a>
            ))}
          </div>
        </div>
      ),
    },
    {
      kind: 'links',
      render: () => (
        <div className="space-y-5">
          <span className="v2-tag block">{t.footer.quickLinks}</span>
          <ul className="space-y-2.5">
            {([t.nav.history, t.nav.events, t.nav.location, t.nav.contact] as const).map((label, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.12 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                <Link
                  to={['/history', '/events', '/location', '/contact'][i]}
                  className="group inline-flex items-center gap-2 font-sans text-sm text-slate-500 transition-all duration-300 hover:text-slate-900 hover:translate-x-1.5 dark:text-slate-400 dark:hover:text-white"
                >
                  <span className="h-px w-3 bg-slate-200 transition-all group-hover:w-6 group-hover:bg-church-gold" />
                  {label}
                </Link>
              </motion.li>
            ))}
            <motion.li initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.44 }} className="block">
              <Link to="/developer" className="group inline-flex items-center gap-2 font-sans text-sm text-slate-500 transition-all duration-300 hover:text-slate-900 hover:translate-x-1.5 dark:text-slate-400 dark:hover:text-white">
                <span className="h-px w-3 bg-slate-200 transition-all group-hover:w-6 group-hover:bg-church-gold" />
                {t.contact.devProfile}
              </Link>
            </motion.li>
            <motion.li initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.56 }} className="block">
              <Link to="/gallery" className="group inline-flex items-center gap-2 font-sans text-sm text-slate-500 transition-all duration-300 hover:text-slate-900 hover:translate-x-1.5 dark:text-slate-400 dark:hover:text-white">
                <span className="h-px w-3 bg-slate-200 transition-all group-hover:w-6 group-hover:bg-church-gold" />
                {t.nav.gallery}
              </Link>
            </motion.li>
          </ul>
        </div>
      ),
    },
    {
      kind: 'info',
      render: () => (
        <div className="space-y-4">
          <span className="v2-tag block">{t.contact.contactInfo}</span>
          <div className="space-y-2.5 font-sans text-sm text-slate-600 dark:text-slate-400 transition-colors">
            <p className="leading-relaxed">{t.location.addressValue}</p>
            <p className="pt-1 text-[13px] font-semibold text-slate-700 dark:text-slate-300">info@weloseferchurch.org</p>
          </div>
          <Link
            to="/developer"
            className="group mt-4 inline-flex items-center gap-3 rounded-full border border-slate-200/80 bg-white p-3 shadow-sm transition-all duration-300 hover:border-church-gold/40 hover:-translate-y-0.5 hover:shadow-md active:scale-95 dark:border-slate-700/50 dark:bg-slate-900/70"
          >
            <img src="developer.jpg" alt="Developer" className="h-10 w-10 rounded-full border border-slate-200/80 object-cover" referrerPolicy="no-referrer" />
            <div className="text-[10px] uppercase leading-tight dark:text-slate-400 transition-colors">
              <span className="block font-bold">{t.contact.devRole}</span>
              <span className="block font-bold text-slate-900 dark:text-white group-hover:text-church-gold">{t.contact.devTeam}</span>
            </div>
          </Link>
        </div>
      ),
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-slate-200/80 bg-white pt-14 dark:border-slate-700/50 dark:bg-slate-950 md:pt-16">
      {/* Gold top line with dots */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-church-gold/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-20 lg:grid-cols-[1.2fr_1fr_1.4fr]">
          {staggerItems.map((item) => (
            <div key={item.kind} className={item.kind === 'info' ? 'md:col-span-4 lg:col-span-2' : item.kind === 'brand' ? 'md:col-span-4' : 'md:col-span-4'}>
              {item.render()}
            </div>
          ))}
        </motion.div>

        <OrnamentDivider className="mx-auto my-14 text-church-gold/90 dark:text-church-gold" />

        {/* Copyright bar */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="flex flex-col items-start justify-between gap-3 border-t border-slate-200/50 pt-6 md:flex-row md:items-center md:gap-0 dark:border-slate-700/40">
          <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 transition-colors">
            {t.footer.copyright}
          </p>
          <p className="mt-4 font-serif text-[11px] italic text-church-gold transition-colors">
            {lang === 'am' ? 'እኔ አብሳለው በላይነህ በየ7 ቀኑ ይህንን ድረ-ገጽ አዘምነዋለሁ — ወቅታዊ ነች!' : 'I ABSALEW BELAYNEH, will update this website every 7 days — stay updated.'}
          </p>
          <p className="mt-4 font-serif text-[11px] italic text-slate-900 dark:text-slate-100 transition-colors">
            № <span className="font-sans">1</span> Welo Sefer — Addis Ababa, Ethiopia
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
