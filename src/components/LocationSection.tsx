import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, ExternalLink, Copy, Check, Car, TrainFront, Minimize2 } from 'lucide-react';

import { Language, translations } from '../translations';

interface LocationSectionProps {
  lang: Language;
}

const LocationSection: React.FC<LocationSectionProps> = ({ lang }) => {
  const t = translations[lang].location;
  const [copied, setCopied] = useState(false);
  const mapLabel = lang === 'am'
    ? 'የወሎ ሰፈር ቅድስት ማርያም እና ቅዱስ ገብርኤል ቤተክርስቲያን'
    : 'Welo Sefer St. Mary & St. Gabriel Church';
  const mapUrl = `https://maps.google.com/maps?q=8.988558,38.773642(${encodeURIComponent(mapLabel)})&t=&z=17&ie=UTF8&iwloc=&output=embed`;
  const googleMapsUrl = `https://maps.google.com/maps?q=8.988558,38.773642`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('8.988558, 38.773642');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = '8.988558, 38.773642';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="pt-24 pb-16 bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="mb-14 max-w-2xl">
          <span className="v2-tag inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-church-gold" />
            {t.title}
          </span>
          <h2 className="font-serif text-4xl font-bold text-slate-800 dark:text-slate-100 md:text-5xl lg:text-[2.6rem]">
            {lang === 'am' ? 'መገኛችን' : 'Our Location'}
            <br />
            <span className="text-transparent bg-gradient-to-r from-church-gold via-church-gold to-slate-900 bg-clip-text stroke-[2px] stroke-slate-200 dark:from-church-gold dark:via-slate-100 dark:to-slate-700">{t.subtitle.split(' ').slice(0, 2).join(' ')}</span>
            <span className="text-slate-900 dark:text-white"> Visit Us</span>
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-slate-600 dark:text-slate-300 md:max-w-md">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr_1fr] lg:gap-20">
          {/* Left: Info cards + transport */}
          <div className="space-y-6">
            {/* Address card */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="v2-glass rounded-3xl p-8 md:p-9 transition-colors duration-500"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 shadow-lg dark:bg-amber-500/10 dark:text-amber-400">
                  <MapPin className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-amber-600 dark:text-amber-300">{t.address}</p>
                  <p className="mt-1 font-sans text-base md:text-lg font-medium text-slate-900 dark:text-white break-words">{t.addressValue}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <button
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-amber-600 transition-all hover:text-amber-700 active:scale-95 dark:hover:text-amber-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> <span className="text-emerald-600">{lang === 'am' ? 'ተገልብጧል' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> <span>{lang === 'am' ? 'የአካውንት ቁጥር ገልብጥ' : 'Copy Coordinates'}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Phone card */}
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="v2-glass rounded-3xl p-8 md:p-9 transition-colors duration-500"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg dark:bg-slate-700">
                  <Phone className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{lang === 'am' ? 'ስልክ' : 'Phone'}</p>
                  <p className="mt-1 font-sans text-base md:text-lg font-bold text-slate-900 dark:text-white">+251 (11) 612 3456</p>
                  <a
                    href="tel:+251116123456"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-amber-600 transition-all hover:text-amber-700 active:scale-95 dark:hover:text-amber-400"
                  >
                    {lang === 'am' ? 'ለመደወል ይያዙ' : 'Tap to call'}
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-2xl transition-colors duration-500 dark:border-slate-700/60"
            >
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={mapLabel}
                className="absolute inset-0 h-full w-full"
              />
            </motion.div>
          </div>

          {/* Middle + Right: Map (desktop: 1.4fr), Info (1fr) */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[450px] rounded-3xl overflow-hidden border border-slate-200 shadow-2xl transition-colors duration-500 dark:border-slate-700/60 lg:h-[460px]"
            >
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={mapLabel}
                className="absolute inset-0 h-full w-full"
              />
            </motion.div>
          </div>

          {/* Right: Contact & transport cards */}
          <div className="space-y-6">
            {/* Google Maps CTA */}
            <motion.a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="v2-glass group flex items-center gap-4 rounded-3xl p-7 shadow-elev-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-elev-3"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg group-hover:scale-105 dark:bg-slate-700 transition-transform">
                <ExternalLink className="h-5 w-5" />
              </div>
              <div>
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{lang === 'am' ? 'በጋዕግም ገርሽና ግለሳብ' : 'Google Maps'}</p>
                <p className="mt-0.5 font-sans text-base font-bold text-slate-900 dark:text-white">Open in Google Maps</p>
              </div>
            </motion.a>

            {/* Transport cards */}
            {([
              {
                icon: Minimize2,
                title: t.lightRail,
                note: lang === 'am' ? 'ወሎ ሰፈር ጣቢያ ላይ ይወረዱ' : 'Get off at Bole Welo Sefer Station',
                color: 'from-slate-100 to-slate-50',
              },
              {
                icon: Car,
                title: t.bus,
                note: lang === 'am' ? 'አንበሳ አውቶቡስ / የሕዝብ ትራንስፖርት: በቀጥታ በመገንጠያው ላይ ይቆማሉ' : 'Anbessa Bus / Public Transport: Multiple lines stop directly at the intersection.',
                color: 'from-slate-100 to-slate-50',
              },
              {
                icon: TrainFront,
                title: t.car,
                note: lang === 'am' ? 'ራይድ/ታክሲ: መድረሻዎን "ወሎ ሰፈር ማዞሪያ" ብለው ይጠቀሙ' : 'Ride/Taxi: Use "Welo Sefer Mazoria" as your destination.',
                color: 'from-slate-100 to-slate-50',
              },
            ] as const).map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 36 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="v2-glass flex items-start gap-4 rounded-3xl p-7 transition-colors duration-500"
              >
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-amber-600 shadow-lg`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="font-serif text-sm font-bold text-slate-900 dark:text-white">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
