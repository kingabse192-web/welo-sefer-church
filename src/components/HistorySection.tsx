import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, ShieldCheck, Sparkles, BookOpen, Music, Droplet, Heart, Users, ArrowUpRight } from 'lucide-react';

import { Language, translations } from '../translations';
import SectionHeader from './SectionHeader';
import OrnamentDivider from './OrnamentDivider';

interface HistorySectionProps {
  lang: Language;
}

const HistorySection: React.FC<HistorySectionProps> = ({ lang }) => {
  const t = translations[lang].history;
  const [activeTab, setActiveTab] = useState<'evolution' | 'miracles' | 'sundaySchool'>('evolution');

  const stages = [
    { id: 1, icon: Compass, title: t.stage1Title, desc: t.stage1Desc, quote: t.stage1Quote, img: 'old church.jpg' },
    { id: 2, icon: ShieldCheck, title: t.stage2Title, desc: t.stage2Desc, quote: t.stage2Quote, img: 'curent church.PNG' },
    { id: 3, icon: Compass, title: t.stage3Title, desc: t.stage3Desc, quote: t.stage3Quote, img: 'new church.jpg' },
  ];

  return (
    <section id="history" className="overflow-hidden bg-church-cream dark:bg-church-night transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader align="center" tag={t.tag} title={t.title} className="mb-14 md:mb-20" />

        {/* Tab Controls — modern glass tabs */}
        <div className="relative mx-auto mb-16 flex max-w-3xl flex-wrap justify-center gap-3">
          {([
            { id: 'evolution', label: t.tabEvolution, icon: Compass },
            { id: 'miracles', label: t.tabMiracles, icon: Sparkles },
            { id: 'sundaySchool', label: t.tabSundaySchool, icon: BookOpen },
          ] as const).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group relative flex cursor-pointer items-center gap-2.5 rounded-full border px-5 py-3 font-serif font-semibold transition-all duration-300 ${
                  isActive
                    ? 'border-transparent bg-church-blue text-white shadow-lg shadow-church-blue/25'
                    : 'border-church-gold/15 bg-white text-church-blue hover:border-church-gold/40 hover:shadow-md dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/8'
                }`}
              >
                <Icon className={`h-4 w-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-church-gold'}`} />
                <span className="whitespace-nowrap">{tab.label}</span>
                {isActive && <span className="absolute -top-1 -right-1 h-2 w-2 animate-pulse rounded-full bg-church-gold" />}
              </motion.button>
            );
          })}
        </div>

        <OrnamentDivider className="mb-10 text-church-gold/70 dark:text-church-gold/80" />

        {/* ---- Evolution Timeline (alternating sides) ---- */}
        <div className={activeTab === 'evolution' ? 'mb-20' : 'hidden'}>
          <div className="mb-12 text-center">
            <p className="font-serif text-lg italic text-church-blue dark:text-church-gold opacity-85">{t.evolutionSub}</p>
          </div>

          <div className="relative">
            {/* Spine (desktop only) */}
            <div className="pointer-events-none absolute top-0 left-1/2 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-church-gold/30 to-transparent md:block" />

            {stages.map((stage, idx) => {
              const textFirst = stage.id % 2 === 0;
              const img = (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                  transition={{ duration: 0.65, delay: 0.2 + idx * 0.2 }}
                  className={`overflow-hidden rounded-3xl border border-slate-200 shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-elev-3 dark:border-slate-700/60 dark:shadow-[0_20px_60px_rgba(0,0,0,0.55)] ${textFirst ? 'md:order-2' : 'md:order-1'}`}
                >
                  <img src={stage.img} alt="" className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-72" referrerPolicy="no-referrer" loading="lazy" />
                </motion.div>
              );
              const text = (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                  transition={{ duration: 0.6, delay: 0.1 + idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className={`space-y-4 py-2 md:py-8 md:px-6 ${textFirst ? 'md:order-1' : 'md:order-2'}`}
                >
                  <span className="v2-tag inline-flex items-center gap-2 rounded-full border border-church-gold/25 bg-church-gold/10 px-4 py-1.5 font-sans font-bold uppercase tracking-[0.2em] text-church-gold">
                    <stage.icon className="h-3 w-3 text-church-gold" />
                    {stage.title}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-slate-800 dark:text-slate-100 md:text-3xl lg:text-4xl">{stage.title}</h3>
                  <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{stage.desc}</p>
                  <blockquote className="border-l-4 border-church-gold pl-4 text-sm italic text-slate-700 dark:text-slate-300">
                    &ldquo;{stage.quote}&rdquo;
                  </blockquote>
                </motion.div>
              );
              return (
                <motion.div
                  key={stage.id}
                  className="grid grid-cols-1 items-center gap-6 py-8 md:grid-cols-2 md:gap-x-16 md:gap-y-4 md:py-12 md:px-8"
                >
                  {img}
                  {text}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ---- Miracles ---- */}
        <div className={activeTab === 'miracles' ? '' : 'hidden'}>
          <div className="mb-12 text-center">
            <p className="font-serif text-lg text-church-blue dark:text-church-gold opacity-85">{t.miraclesSub}</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {([
              { icon: Droplet, title: t.healingTitle, desc: t.healingDesc, accent: 'church-gold/15', ring: ' church-gold' },
              { icon: Heart, title: t.vowsTitle, desc: t.vowsDesc, accent: 'church-blue/10', ring: ' church-blue' },
            ] as const).map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24, x: idx === 0 ? -30 : 30 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`v2-glass rounded-3xl p-8 shadow-elev-2 transition-colors duration-500 hover:-translate-y-1 hover:shadow-elev-3 border-t-4${item.ring}`}
              >
                <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${item.accent}`}>
                  <item.icon className="h-8 w-8 text-church-gold" />
                </div>
                <h3 className="mb-4 font-serif text-xl font-bold text-slate-900 dark:text-slate-100 md:text-2xl">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ---- Sunday School ---- */}
        <div className={activeTab === 'sundaySchool' ? '' : 'hidden'}>
          <div className="max-w-5xl mx-auto">
            <div className="relative grid gap-8 rounded-[2.5rem] bg-white shadow-2xl shadow-church-blue/5 border border-slate-200/80 p-0 md:grid-cols-5 transition-colors duration-500 dark:border-slate-700/60 dark:bg-slate-900/80">
              {/* Stats block */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="relative flex flex-col items-center justify-center overflow-hidden rounded-l-[2.5rem] bg-gradient-to-b from-slate-900 to-slate-800 p-12 text-center md:col-span-2"
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(212,175,55,0.15),transparent_70%)]" aria-hidden="true" />
                <span className="font-serif text-6xl font-black leading-none text-church-gold">{t.youthStats}</span>
                <span className="mt-3 font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-white/60">{lang === 'am' ? 'ንቁ ተማሪዎች' : 'Active Youth'}</span>
              </motion.div>

              {/* Content block */}
              <div className="space-y-6 p-8 md:col-span-3">
                <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-slate-100 md:text-3xl">{t.youthTitle}</h3>
                <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{t.youthDesc}</p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {([
                    { icon: BookOpen, label: lang === 'am' ? 'የትምህርት ጊዜ' : 'Bible Study' },
                    { icon: Music, label: lang === 'am' ? 'የመዝሙር ጊዜ' : 'Hymn Practice' },
                    { icon: Users, label: lang === 'am' ? 'ልዩ ጸሎት' : 'Special Prayers' },
                  ] as const).map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.15 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-church-gold/30 dark:border-slate-700/50 dark:bg-slate-900/70"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-church-gold/10">
                        <item.icon className="h-4 w-4 text-church-gold" />
                      </div>
                      <span className="text-sm font-serif font-semibold text-slate-700 dark:text-slate-300">{item.label}</span>
                      <ArrowUpRight className="ml-auto h-4 w-4 text-slate-200 dark:text-slate-600" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sunday School photos */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <motion.figure
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px 0px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="v2-glass overflow-hidden rounded-3xl shadow-elev-2"
              >
                <img
                  src={`${import.meta.env.BASE_URL}sunday-school-founder.jpg`}
                  alt={lang === 'am' ? 'የሰንበት ትምህርት ቤት መስራች' : 'Founder of the Sunday School'}
                  loading="lazy"
                  decoding="async"
                  className="h-72 w-full object-cover sm:h-80 md:h-[22rem]"
                />
                <figcaption className="px-5 py-4">
                  <p className="font-serif text-lg font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'am' ? 'የሰንበት ትምህርት ቤት መስራች' : 'Founder of the Sunday School'}
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {lang === 'am' ? 'የሰንበት ትምህርት አገልግሎት መሠረት' : 'A foundation of our Sunday School ministry'}
                  </p>
                </figcaption>
              </motion.figure>

              <motion.figure
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px 0px' }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="v2-glass overflow-hidden rounded-3xl shadow-elev-2"
              >
                <img
                  src={`${import.meta.env.BASE_URL}senbet-temariwoch.jpg`}
                  alt={lang === 'am' ? 'የሰንበት ትምህርት ቤት ተማሪዎች' : 'Sunday School Students'}
                  loading="lazy"
                  decoding="async"
                  className="h-72 w-full object-cover sm:h-80 md:h-[22rem]"
                />
                <figcaption className="px-5 py-4">
                  <p className="font-serif text-lg font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'am' ? 'የሰንበት ትምህርት ቤት ተማሪዎች' : 'Sunday School Students'}
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {lang === 'am' ? 'በእምነት እና በትምህርት የሚያድጉ ታዳጊዎች' : 'Growing in faith and learning together'}
                  </p>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistorySection;
