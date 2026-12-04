import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Landmark, Copy, Check, AlertTriangle } from 'lucide-react';
import { Language, translations } from '../translations';
import SectionHeader from './SectionHeader';

interface ContactSectionProps {
  lang: Language;
}

const confirmTranslations = {
  en: {
    confirmTitle: "Confirm Message Submission",
    confirmQuestion: "Are you sure you want to send this message?",
    cancelBtn: "Cancel",
    confirmBtn: "Yes, Send",
    nameLabel: "Name:",
    emailLabel: "Email:",
    messageLabel: "Message:"
  },
  am: {
    confirmTitle: "መልእክት መላክዎን ያረጋግጡ",
    confirmQuestion: "ይህን መልእክት ለመላክ እርግጠኛ ነዎት?",
    cancelBtn: "ተመለስ",
    confirmBtn: "አዎ፣ ላክ",
    nameLabel: "ስም:",
    emailLabel: "ኢሜይል:",
    messageLabel: "መልእክት:"
  }
};

const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const t = translations[lang].contact;
  const ct = confirmTranslations[lang];
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedBank, setCopiedBank] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => { if (statusTimerRef.current) clearTimeout(statusTimerRef.current); };
  }, []);

  const copyToClipboard = (text: string, bankId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(bankId);
    setTimeout(() => setCopiedBank(null), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmModal(true);
  };

  const executeSubmit = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus(lang === 'am' ? 'በመላክ ላይ...' : 'Sending message...');

    try {
      const response = await fetch("https://formsubmit.co/ajax/absalew1234@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Welo Sefer Church Contact - Message from ${formData.name}`,
          _captcha: "false",
          _template: "table"
        })
      });

      if (response.ok) {
        setStatus(lang === 'am' ? 'መልእክትዎ በተሳካ ሁኔታ ተልኳል!' : 'Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error("Failed to send form via API");
      }
    } catch (error) {
      console.warn("AJAX submission failed, engaging native form fallback:", error);
      try {
        const fallbackForm = document.createElement("form");
        fallbackForm.method = "POST";
        fallbackForm.action = "https://formsubmit.co/absalew1234@gmail.com";
        fallbackForm.style.display = "none";

        const fields: Record<string, string> = {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Welo Sefer Church Contact - Message from ${formData.name}`,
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
        console.error("Critical fallback failure:", fallbackError);
        setStatus(lang === 'am' ? 'መልዕክት መላክ አልተሳካም። እባክዎ እንደገና ይሞክሩ።' : 'Failed to send message. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
      statusTimerRef.current = setTimeout(() => setStatus(''), 5000);
    }
  };

  return (
    <section id="contact" className="bg-church-cream dark:bg-slate-950 overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <SectionHeader align="center" tag={t.tag} title={t.title} className="mb-14 md:mb-20" />

        {/* ---- Intro cards: Contact + Donations ---- */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="v2-glass rounded-3xl p-8 shadow-elev-2 transition-colors duration-500 md:p-10"
        >
          {/* Main info — bigger */}
          <div className="mb-10">
            <h3 className="v2-tag mb-4">{t.contactInfo}</h3>
            <p className="max-w-xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
              Rooted in truth, living in community. Get to know the people and the history behind our church.
            </p>
          </div>

          {/* Info chips */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: <Mail className="h-5 w-5 text-church-gold" />, label: 'Email', value: 'info@weloseferchurch.org', href: undefined as string | undefined },
              { icon: <Phone className="h-5 w-5 text-church-gold" />, label: 'Phone', value: '+251 (11) 612 3456', href: 'tel:+251116123456' },
              { icon: <MapPin className="h-5 w-5 text-church-gold" />, label: 'Location', value: translations[lang].location.addressValue, href: undefined as string | undefined },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-church-gold/30 hover:shadow-md dark:border-slate-700/50 dark:bg-slate-900/70"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm group-hover:bg-church-gold transition-colors">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="mt-0.5 truncate font-sans text-sm font-medium text-slate-900 dark:text-slate-200">{item.value}</p>
                </div>
                {item.href && (
                  <a href={item.href} className="opacity-50 transition-opacity hover:opacity-100" aria-label={`Call ${item.label}`}>
                    <svg className="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M8 4L7 4.01a11 11 0 0 0 9.8 9.8V7M4 4l1 1a14 14 0 0 0 16 16l-2 2M3 21l6-6 4 4 6-6"/></svg>
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ---- Donation / Banks ---- */}
        <div className="mt-8 grid gap-8 md:grid-cols-5 md:gap-12">
          {/* Donation card (2/5) */}
          <div className="space-y-6 md:col-span-2">
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 font-serif text-xl font-bold text-slate-900 dark:text-white md:text-2xl lg:text-3xl"
            >
              <Landmark className="h-6 w-6 text-church-gold" />
              {(t as Record<string, string>).donationTitle || 'Support Our Church'}
            </motion.h3>

            <div className="relative space-y-4">
              {/* Supporting summary */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="v2-glass rounded-3xl p-6 shadow-md transition-colors duration-500"
              >
                <div className="flex items-center gap-3">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600/15 to-purple-700/25">
                    <span className="relative h-3 w-3 rounded-full bg-purple-600 shadow-lg shadow-purple-600/40" />
                  </div>
                  <div>
                    <p className="font-serif text-[10px] font-bold uppercase tracking-[0.24em] text-purple-700 dark:text-purple-400">{(t as Record<string, string>).cbeTitle || 'Commercial Bank of Ethiopia'}</p>
                    <p className="mt-0.5 font-mono font-bold text-lg text-slate-900 dark:text-white tracking-wider">1000562244167</p>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard('1000562244167', 'cbe')}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-serif font-bold text-purple-700 transition-all hover:text-church-gold active:scale-95 dark:text-purple-300 dark:hover:text-church-gold"
                >
                  {copiedBank === 'cbe' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" /> <span className="text-emerald-600">{lang === 'am' ? 'ተገልብጷል' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> <span>{lang === 'am' ? 'የአካውንት ቁጥር ገልብጥ' : 'Copy Account Number'}</span>
                    </>
                  )}
                </button>
              </motion.div>

              {/* Secondary bank card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="v2-glass rounded-3xl p-6 shadow-md transition-colors duration-500"
              >
                <div className="flex items-center gap-3">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/15 to-amber-600/25">
                    <span className="relative h-3 w-3 rounded-full bg-amber-500 shadow-lg shadow-amber-500/40" />
                  </div>
                  <div>
                    <p className="font-serif text-[10px] font-bold uppercase tracking-[0.24em] text-amber-700 dark:text-amber-400">{(t as Record<string, string>).abayTitle || 'Abay Bank'}</p>
                    <p className="mt-0.5 font-mono font-bold text-lg text-slate-900 dark:text-white tracking-wider">1722119984318015</p>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard('1722119984318015', 'abay')}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-serif font-bold text-amber-700 transition-all hover:text-church-gold active:scale-95 dark:text-amber-300 dark:hover:text-church-gold"
                >
                  {copiedBank === 'abay' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" /> <span className="text-emerald-600">{lang === 'am' ? 'ተገልብጷል' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> <span>{lang === 'am' ? 'የአካውንት ቁጥር ገልብጥ' : 'Copy Account Number'}</span>
                    </>
                  )}
                </button>
              </motion.div>
            </div>
          </div>

          {/* ---- Contact Form (3/5) ---- */}
          <motion.form
            onSubmit={handleFormSubmit}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="v2-glass relative flex flex-col justify-between rounded-3xl p-8 shadow-2xl shadow-church-blue/10 transition-colors duration-500 md:col-span-3 md:p-10"
          >
            <div className="space-y-5">
              {/* Big heading + lead */}
              <div className="mb-2">
                <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">{t.title}</h3>
                <p className="mt-1 font-sans text-sm leading-relaxed text-slate-500 dark:text-slate-400">{t.contactInfo}</p>
              </div>

              {/* Name + Email — floating-ish labels */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative">
                  <label htmlFor="ct-name" className="mb-1.5 block font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{t.name}</label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3.5 font-sans text-slate-900 shadow-sm transition-all focus:border-church-gold focus:shadow-[0_0_0_3px_rgba(207,181,59,0.15)] dark:border-slate-700/60 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                <div className="relative">
                  <label htmlFor="ct-email" className="mb-1.5 block font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{t.email}</label>
                  <input
                    id="ct-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Email Address"
                    className="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3.5 font-sans text-slate-900 shadow-sm transition-all focus:border-church-gold focus:shadow-[0_0_0_3px_rgba(207,181,59,0.15)] dark:border-slate-700/60 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Message textarea */}
              <div className="relative">
                <label htmlFor="ct-message" className="mb-1.5 block font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{t.message}</label>
                <textarea
                  id="ct-message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full resize-none rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3.5 font-sans text-slate-900 shadow-sm transition-all focus:border-church-gold focus:shadow-[0_0_0_3px_rgba(207,181,59,0.15)] dark:border-slate-700/60 dark:bg-slate-900 dark:text-white"
                />
                <div className="mt-2 flex flex-col gap-1">
                  <p className="font-sans text-[10px] font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">
                    {lang === 'am'
                      ? 'ውህደታቸውን ይፈልጉት - በሰምህን ንቁ ነን'
                      : 'Type your inquiry — we stay active during my hours.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="relative mt-6 pt-4">
              {status && (
                <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mb-4 text-center text-sm italic text-church-gold transition-colors">
                  {status}
                </motion.p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-church-gold px-6 py-4 font-serif font-bold text-white shadow-[0_8px_24px_-8px_rgba(0,35,102,0.5)] transition-all duration-300 hover:bg-church-gold/90 hover:shadow-[0_0_0_0_rgba(0,35,102,0.6),0_0_20px_-4px_rgba(207,181,59,0.5)] active:scale-[0.99]"
              >
                <span className="uppercase tracking-wider text-xs text-blue-900">
                  {isSubmitting ? (lang === 'am' ? 'በመላክ ላይ...' : 'Sending...') : t.send}
                </span>
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </div>
          </motion.form>
        </div>

        {/* ---- Confirm modal ---- */}
        <AnimatePresence>
          {showConfirmModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowConfirmModal(false)} className="absolute inset-0 bg-slate-950/70 backdrop-blur-md" />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 12 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] dark:border-slate-700/60 dark:bg-slate-900"
              >
                {/* Glow */}
                <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-church-gold/10 blur-3xl" />

                <div className="p-8 md:p-10">
                  {/* Header */}
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-church-gold/10 text-church-gold shadow-gold-soft">
                      <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">{ct.confirmTitle}</h3>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{ct.confirmQuestion}</p>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="space-y-3 rounded-2xl border border-slate-200/70 bg-white p-5 dark:border-slate-700/50 dark:bg-slate-900/70">
                    <div className="flex flex-col gap-0.5 border-b border-slate-200/50 dark:border-slate-700/40 pb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{ct.nameLabel}</span>
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-200">{formData.name}</span>
                    </div>
                    <div className="flex flex-col gap-0.5 border-b border-slate-200/50 dark:border-slate-700/40 pb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{ct.emailLabel}</span>
                      <span className="break-all text-sm font-medium text-slate-900 dark:text-slate-200">{formData.email}</span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{ct.messageLabel}</span>
                      <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">{formData.message}</p>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setShowConfirmModal(false)}
                      className="cursor-pointer rounded-xl border border-slate-200/60 bg-white px-4 py-3 font-serif text-xs font-semibold text-slate-600 transition-all hover:bg-slate-50 active:scale-95 dark:border-slate-700/50 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {ct.cancelBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setShowConfirmModal(false); executeSubmit(); }}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-church-gold px-4 py-3 font-serif text-xs font-bold text-white shadow-lg shadow-church-gold/20 transition-all hover:bg-church-gold/90 active:scale-95"
                    >
                      <Send className="h-3.5 w-3.5" /> <span>{ct.confirmBtn}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ContactSection;
