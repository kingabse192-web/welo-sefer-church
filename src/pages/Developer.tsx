import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Code2, Instagram } from 'lucide-react';
import { Language, translations } from '../translations';
import DeviceSupport from '../components/DeviceSupport';

interface DeveloperPageProps {
  lang: Language;
}

const DeveloperPage: React.FC<DeveloperPageProps> = ({ lang }) => {
  const t = translations[lang].contact;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => { if (statusTimerRef.current) clearTimeout(statusTimerRef.current); };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setStatus(lang === 'am' ? 'በመላክ ላይ...' : 'Sending message...');

    try {
      const response = await fetch("https://formsubmit.co/ajax/absalew1234@gmail.com", {
        method: "POST",
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Welo Sefer Church Dev Hub - Message from ${formData.name}`,
          _captcha: "false"
        })
      });
      if (response.ok) {
        setStatus(lang === 'am' ? 'መልእክትዎ በተሳካ ሁኔታ ተልኳል!' : 'Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error("Response is not OK");
      }
    } catch (error) {
      console.warn("AJAX submission failed on Dev page, engaging native form fallback:", error);
      try {
        const fallbackForm = document.createElement("form");
        fallbackForm.method = "POST";
        fallbackForm.action = "https://formsubmit.co/absalew1234@gmail.com";
        fallbackForm.style.display = "none";
        const fields: Record<string, string> = {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Welo Sefer Church Dev Hub - Message from ${formData.name}`,
          _captcha: "false",
          _template: "table"
        };
        for (const [key, value] of Object.entries(fields)) {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = value;
          fallbackForm.appendChild(input);
        }
        document.body.appendChild(fallbackForm);
        fallbackForm.submit();
        setStatus(lang === 'am' ? 'መልእክትዎ በደህንነት እየተላከ ነው...' : 'Submitting message securely...');
        setFormData({ name: '', email: '', message: '' });
      } catch (fallbackError) {
        console.error("Critical fallback failure on Dev page:", fallbackError);
        setStatus(lang === 'am' ? 'መልዕክት መላክ አልተሳካም። እባክዎ እንደገና ይሞክሩ።' : 'Failed to send message. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
      statusTimerRef.current = setTimeout(() => setStatus(''), 5000);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-slate-50 px-6 pt-32 text-slate-900 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-7xl">
        {/* Masthead */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="text-center mb-16">
          <span className="v2-tag mb-4 inline-flex items-center gap-2">
            <Code2 className="h-4 w-4 text-slate-900 dark:text-slate-100" />
            {t.devHub}
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 dark:text-slate-100">{t.devProfile}</h1>
          <p className="mt-4 max-w-2xl mx-auto text-base text-slate-500 dark:text-slate-400">{t.devQuote}</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Profile 1 — D/N ABSALEW BELAYNEH */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-md transition-colors duration-500 hover:shadow-lg hover:shadow-church-blue/5 dark:border-slate-700/50 dark:bg-slate-900/90 sm:p-8"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.08),transparent_70%)]" />
            <div className="pointer-events-none absolute top-0 right-0 h-48 w-48 rounded-full bg-church-gold/8 blur-3xl transition-transform duration-700 group-hover:scale-150" />
            <div className="relative z-10 space-y-6">
              {/* Avatar */}
              <div className="flex flex-col items-center">
                <div className="relative shrink-0">
                  <div className="h-28 w-28 overflow-hidden rounded-3xl border-4 border-church-gold shadow-2xl transition-transform duration-500 group-hover:scale-105">
                    <img src="developer.jpg" alt="Developer" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="absolute -right-2 -top-2 rounded-2xl bg-gradient-to-br from-church-gold to-church-gold p-2.5 shadow-lg transition-transform duration-300 group-hover:scale-110 sm:-right-3 sm:-top-3 sm:p-3">
                    <Code2 className="h-5 w-5 text-white" />
                  </div>
                </div>
                <h2 className="mt-5 font-serif text-xl font-bold text-slate-900 dark:text-white">{t.devTeam}</h2>
                <div className="mt-2 flex items-center gap-2">
                  <span className="h-px w-6 bg-church-gold/50" />
                  <span className="h-1.5 w-1.5 rounded-full bg-church-gold" />
                  <span className="h-px w-6 bg-church-gold/50" />
                </div>
                <p className="mt-2 font-serif text-xs font-bold uppercase tracking-[0.25em] text-church-gold/80">{t.devRole}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: t.devAge, value: t.devAgeValue, bg: 'from-slate-100/80 via-slate-50 to-white' },
                  { label: t.devExperience, value: t.devExpValue, bg: 'from-slate-100/80 via-slate-50 to-white' },
                ].map((s, i) => (
                  <div key={i} className={`rounded-2xl border border-slate-200/70 bg-gradient-to-br ${s.bg} p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700/50 dark:from-slate-800/60 dark:via-slate-700/40 dark:to-slate-600/20`}>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{s.label}</p>
                    <p className="mt-1 font-bold text-xl text-slate-800 dark:text-white">{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Updates card */}
              <div className="rounded-2xl border border-church-gold/20 bg-gradient-to-r from-church-gold/10 via-church-gold/5 to-transparent p-4">
                <div className="flex gap-3 items-center">
                  <div className="relative">
                    <span className="h-3 w-3 rounded-full bg-church-gold shadow-lg shadow-church-gold/30" />
                    <span className="absolute inset-0 h-3 w-3 rounded-full bg-church-gold animate-ping opacity-25" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-serif text-[11px] font-black uppercase tracking-wider text-slate-900 dark:text-white">{lang === 'am' ? 'በየ7 ቀኑ ይዘት ይዘምናል' : 'Updates every 7 days'}</p>
                    <p className="font-sans text-[9px] font-bold uppercase tracking-widest text-slate-900 dark:text-white/70">{lang === 'am' ? 'ዋስትና ንቁ ነው' : 'Guarantee Status: Active'}</p>
                  </div>
                </div>
              </div>

              {/* Tools */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">{t.devToolsTitle}</p>
                <div className="flex flex-wrap gap-2">
                  {['React 18', 'TypeScript', 'Vite', 'Tailwind', 'Framer Motion', 'Lucide', 'D3.js', 'Recharts'].map((tool) => (
                    <span key={tool} className="cursor-default rounded-lg border border-church-gold/20 bg-church-gold/5 px-3 py-1.5 text-[10px] font-bold text-slate-900 transition-all hover:bg-church-gold/15 hover:border-church-gold/40 dark:text-slate-300">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contacts */}
              <div className="space-y-3 border-t border-slate-200/60 pt-6 dark:border-slate-700/40">
                <a href="mailto:absalew1234@gmail.com" className="group flex items-center gap-3 text-slate-500 transition-all hover:text-slate-900 hover:translate-x-1">
                  <Mail className="h-3.5 w-3.5 text-church-gold transition-transform group-hover:scale-110" />
                  <span className="font-sans text-xs">absalew1234@gmail.com</span>
                </a>
                <div className="group flex items-center gap-3 text-slate-500 transition-all hover:text-slate-900">
                  <Phone className="h-3.5 w-3.5 text-church-gold transition-transform group-hover:scale-110" />
                  <span className="font-sans text-xs">{t.devPhone}</span>
                </div>
                <a href="https://www.instagram.com/pablo_11_2001/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-slate-500 transition-all hover:text-slate-900 hover:translate-x-1">
                  <Instagram className="h-3.5 w-3.5 text-church-gold transition-transform group-hover:scale-110" />
                  <span className="font-sans text-xs">Instagram</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Profile 2 — SEMERGETA BELAYNEH (En layout: two profiles + form) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-md transition-colors duration-500 hover:shadow-lg hover:shadow-church-blue/5 dark:border-slate-700/50 dark:bg-slate-900/90"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(212,175,55,0.08),transparent_70%)]" />
            <div className="relative z-10 space-y-6">
              <div className="flex flex-col items-center">
                <div className="relative shrink-0">
                  <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-3xl border-4 border-church-gold bg-gradient-to-br from-church-gold/20 to-church-gold/15 shadow-2xl transition-transform duration-500 group-hover:scale-105">
                    <span className="font-serif text-5xl font-bold text-church-gold">S</span>
                  </div>
                  <div className="absolute -right-2 -top-2 rounded-2xl bg-gradient-to-br from-church-gold to-church-gold p-2.5 shadow-lg transition-transform duration-300 group-hover:scale-110 sm:-right-3 sm:-top-3 sm:p-3">
                    <Code2 className="h-5 w-5 text-white" />
                  </div>
                </div>
                <h2 className="mt-5 font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {lang === 'am' ? 'D/N ሰመርጌታ በላይነህ' : 'D/N SEMERGETA BELAYNEH'}
                </h2>
                <div className="mt-2 flex items-center gap-2">
                  <span className="h-px w-6 bg-church-gold/50" />
                  <span className="h-1.5 w-1.5 rounded-full bg-church-gold" />
                  <span className="h-px w-6 bg-church-gold/50" />
                </div>
                <p className="mt-2 font-serif text-xs font-bold uppercase tracking-[0.25em] text-church-gold/80">{lang === 'am' ? 'የድረ-ገጽ ዲዛይነር' : 'Web UI Designer'}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: t.devAge, value: '19 Years' },
                  { label: t.devExperience, value: '2+ Years' },
                ].map((s, i) => (
                  <div key={i} className="rounded-2xl border border-slate-200/70 bg-gradient-to-br from-slate-100/80 via-slate-50 to-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700/50 dark:from-slate-800/60 dark:via-slate-700/40 dark:to-slate-600/20">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{s.label}</p>
                    <p className="mt-1 font-bold text-xl text-slate-800 dark:text-white">{s.value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-church-gold/20 bg-gradient-to-r from-transparent via-church-gold/5 to-church-gold/10 p-4">
                <div className="flex gap-3 items-center">
                  <div className="relative">
                    <span className="h-3 w-3 rounded-full bg-church-gold shadow-lg shadow-church-gold/30" />
                    <span className="absolute inset-0 h-3 w-3 rounded-full bg-church-gold animate-ping opacity-25" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-serif text-[11px] font-black uppercase tracking-wider text-slate-900 dark:text-white">{lang === 'am' ? 'በየ7 ቀኑ ይዘት ይዘምናል' : 'Updates every 7 days'}</p>
                    <p className="font-sans text-[9px] font-bold uppercase tracking-widest text-slate-900 dark:text-white/70">{lang === 'am' ? 'ዋስትና ንቁ ነው' : 'Guarantee Status: Active'}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">{t.devToolsTitle}</p>
                <div className="flex flex-wrap gap-2">
                  {['front end developer', 'webui desiner', 'informationgather'].map((tool) => (
                    <span key={tool} className="cursor-default rounded-lg border border-church-gold/20 bg-church-gold/5 px-3 py-1.5 text-[10px] font-bold text-slate-900 transition-all hover:bg-church-gold/15 hover:border-church-gold/40 dark:text-slate-300">
                      {tool.toLowerCase()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Message form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2rem] border border-church-gold/25 bg-gradient-to-br from-slate-50 to-slate-100 p-8 shadow-2xl transition-colors duration-500 dark:from-slate-900/90 dark:to-slate-800/90"
          >
            <div className="pointer-events-none absolute top-0 left-0 h-48 w-64 rounded-full bg-church-gold/10 blur-3xl transition-transform duration-700 group-hover:scale-150" />
            <div className="relative z-10 space-y-4">
              <div className="space-y-1.5">
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">{t.sendMessage}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.devQuote}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{t.name}</label>
                  <input
                    type="text" required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t.name}
                    className="w-full rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all focus:border-church-gold/50 focus:shadow-[0_0_0_3px_rgba(207,181,59,0.15)] dark:border-slate-700/50 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{t.email}</label>
                  <input
                    type="email" required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.email}
                    className="w-full rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all focus:border-church-gold/50 focus:shadow-[0_0_0_3px_rgba(207,181,59,0.15)] dark:border-slate-700/50 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{t.message}</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    placeholder={t.messagePlaceholder}
                    className="w-full resize-none rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all focus:border-church-gold/50 focus:shadow-[0_0_0_3px_rgba(207,181,59,0.15)] dark:border-slate-700/50 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full cursor-pointer rounded-xl bg-slate-900 px-6 py-3.5 font-serif font-bold text-white transition-all hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900"
                >
                  <span className="uppercase tracking-[0.2em] text-xs">
                    {isSubmitting ? (lang === 'am' ? 'በመላክ ላይ...' : 'Sending...') : t.sendApplication}
                  </span>
                </button>
                {status && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-xs italic text-slate-900 dark:text-slate-100">
                    {status}
                  </motion.p>
                )}
              </form>
            </div>
          </motion.div>
        </div>

        {/* Device support — expandable details */}
        <DeviceSupport lang={lang} />
      </div>
    </div>
  );
};

export default DeveloperPage;
