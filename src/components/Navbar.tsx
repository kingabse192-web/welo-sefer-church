import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Globe, Sun, Moon, Menu, X, Landmark } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Language, translations } from '../translations';
import PremiumButton from './PremiumButton';

interface NavbarProps {
  lang: Language;
  theme: 'light' | 'dark';
  toggleLang: () => void;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ lang, theme, toggleLang, toggleTheme }) => {
  const t = translations[lang];
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showFeastPopup, setShowFeastPopup] = useState(false);
  const [active, setActive] = useState(false); // pill highlight active state
  const navigate = useNavigate();
  const drawerCloseRef = useRef<HTMLButtonElement>(null);

  const closeDrawer = useCallback(() => setIsOpen(false), []);

  const navItems = [
    { path: '/history', label: t.nav.history },
    { path: '/gallery', label: t.nav.gallery },
    { path: '/events', label: t.nav.events },
    { path: '/location', label: t.nav.location },
    { path: '/contact', label: t.nav.contact },
    { path: '/developer', label: t.contact.devProfile },
  ];

  // Scroll-driven: highlight when over non-hero sections (keep simple & tasteful)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setActive(y > window.innerHeight * 0.18);
      setScrolled(y > 14);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Drawer: block scroll + escape closes
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    drawerCloseRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!showFeastPopup) return;
    const timer = setTimeout(() => setShowFeastPopup(false), 10000);
    return () => clearTimeout(timer);
  }, [showFeastPopup]);

  return (
    <nav
      className={`fixed top-0 z-50 w-full px-4 sm:px-6 transition-all duration-500 ${
        scrolled
          ? 'py-2.5'
          : 'py-4'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl rounded-full border px-3 py-2.5 backdrop-blur-xl transition-all duration-500 sm:px-5 sm:py-3 ${
          active || scrolled
            ? 'border-church-gold/25 bg-white/75 shadow-[0_8px_30px_-10px_rgba(0,35,102,0.16)] dark:bg-slate-950/70 dark:shadow-black/20'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              onClick={() => setShowFeastPopup(true)}
              className="group relative w-9 h-9 shrink-0 overflow-hidden rounded-full border-2 border-church-gold shadow-sm transition-all duration-300 hover:ring-2 hover:ring-church-gold/50 active:scale-95"
            >
              <img src="logo.png" alt="Church Logo" width={36} height={36} loading="eager" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:rotate-180" referrerPolicy="no-referrer" />
            </button>
            <NavLink to="/" className="min-w-0 cursor-pointer" onClick={closeDrawer}>
              <span className="block truncate font-serif text-[15px] font-bold tracking-tight text-church-blue transition-colors dark:text-church-gold sm:text-lg md:text-xl">
                Welo Sefer Church
              </span>
            </NavLink>
          </div>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 font-sans text-sm font-medium text-church-blue/70 dark:text-gray-300 md:flex">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={navLinkClass} onClick={closeDrawer}>
                {item.label}
              </NavLink>
            ))}

            {/* Right controls + Donation */}
            <div className="ml-2 flex items-center gap-1.5 border-l-2 border-church-gold/15 pl-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="flex h-9 w-9 items-center justify-center rounded-full text-church-blue hover:bg-church-gold/10 hover:text-church-gold dark:text-church-gold transition-all"
                aria-label={theme === 'light' ? 'Switch to Night' : 'Switch to Day'}
              >
                {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleLang}
                className="flex h-9 items-center gap-1.5 rounded-full px-3 text-[11px] font-bold uppercase tracking-wider text-church-blue/70 hover:bg-church-gold/10 hover:text-church-gold dark:text-gray-300 transition-all"
                aria-label="Change Language"
              >
                <Globe className="h-4 w-4" />
                <span>{lang === 'en' ? 'AM' : 'EN'}</span>
              </motion.button>
              <div className="ml-1 hidden md:block">
                <PremiumButton
                  onClick={() => navigate('/contact')}
                  className="!px-6 !py-2 !text-[10px] !shadow-none"
                >
                  {t.nav.donation}
                </PremiumButton>
              </div>
            </div>
          </div>

          {/* Mobile controls + hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2 md:hidden">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-church-gold/10 text-church-gold shadow-sm transition-all active:scale-90 hover:bg-church-gold hover:text-white"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleLang}
              className="flex h-9 items-center gap-1 rounded-full bg-church-gold/10 px-2.5 text-[10px] font-extrabold uppercase text-church-gold shadow-sm transition-all hover:bg-church-gold hover:text-white active:scale-90"
              aria-label="Toggle Language"
            >
              <Globe className="h-[18px] w-[18px]" />
              <span className="uppercase">{lang === 'en' ? 'አማ' : 'EN'}</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl shadow-md transition-all ${
                isOpen
                  ? 'bg-transparent text-white'
                  : 'bg-church-gold/15 text-church-gold hover:bg-church-gold hover:text-white'
              }`}
              aria-label="Menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X className="h-5 w-5" strokeWidth={2.5} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu className="h-5 w-5" strokeWidth={2.5} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer — modern: glass slide-in from right, staggered nav */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[85]" role="dialog" aria-modal="true" aria-label="Menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeDrawer}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 flex h-full w-full max-w-[85vw] flex-col overflow-y-auto bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white backdrop-blur-xl shadow-2xl shadow-black/40"
              style={{ backdropFilter: 'blur(14px)' }}
            >
              {/* Handle */}
              <div className="flex h-10 shrink-0 items-center justify-center border-b border-white/10">
                <button ref={drawerCloseRef} onClick={closeDrawer} aria-label="Close" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white/70 transition-colors hover:bg-white/15 hover:text-white">
                  <X className="h-4 w-4" strokeWidth={2.5} />
                </button>
              </div>

              {/* Brand */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="relative mx-6 mt-10 mb-6 flex items-center gap-3"
              >
                <img src="logo.png" alt="" className="h-10 w-10 rounded-full border-2 border-church-gold/60 object-cover" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-serif font-bold text-lg text-white">{lang === 'am' ? 'ወሎ ሰፈር' : 'Welo Sefer'}</p>
                  <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-white/50">
                    {lang === 'am' ? 'ቅዱስ ማርያም' : 'St. Maryam Church'}
                  </p>
                </div>
              </motion.div>

              {/* Nav links — staggered */}
              <nav className="relative flex flex-col gap-1 px-5 py-2">
                {navItems.map((item, idx) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.18 + idx * 0.055, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={closeDrawer}
                      className={({ isActive }) => `
                        flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 font-semibold transition-all active:scale-[0.98]
                        ${isActive
                          ? 'bg-church-gold text-slate-950'
                          : 'text-white/75 hover:bg-white/5 hover:text-church-gold'}
                      `}
                    >
                      <span className="font-serif text-base">{item.label}</span>
                      <motion.span
                        aria-hidden="true"
                        className="pointer-events-none font-mono text-xs font-bold text-church-gold/45"
                        whileHover={{ x: 4, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        0{idx + 1}
                      </motion.span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* Divider */}
              <div className="mx-6 my-4 h-px bg-gradient-to-r from-transparent via-church-gold/30 to-transparent" />

              {/* Bottom actions */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.55 }}
                className="mt-auto flex flex-col gap-3 px-6 pb-10"
              >
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={toggleTheme}
                    className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-white/5 text-white/85 ring-1 ring-white/10 transition-all hover:bg-white/10 active:scale-95"
                  >
                    {theme === 'light' ? <Moon className="h-4 w-4 text-church-gold" /> : <Sun className="h-4 w-4 text-church-gold" />}
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {theme === 'light' ? (lang === 'am' ? 'ሌሊት' : 'Night') : (lang === 'am' ? 'ቀን' : 'Day')}
                    </span>
                  </button>
                  <button
                    onClick={toggleLang}
                    className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-white/5 text-white/85 ring-1 ring-white/10 transition-all hover:bg-white/10 active:scale-95"
                  >
                    <Globe className="h-4 w-4 text-church-gold" />
                    <span className="text-xs font-semibold uppercase tracking-wider">{lang === 'am' ? 'English' : 'አማርኛ'}</span>
                  </button>
                </div>
                <PremiumButton shape="soft" fullWidth onClick={() => { closeDrawer(); navigate('/contact'); }}>
                  <Landmark className="h-4 w-4" />
                  <span>{t.nav.donation}</span>
                </PremiumButton>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Feast Info Popup — upgraded */}
      <AnimatePresence>
        {showFeastPopup && (
          <div className="fixed inset-0 z-40">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
              onClick={() => setShowFeastPopup(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: 'spring', damping: 24, stiffness: 300 }}
              className="absolute left-1/2 top-1/2 w-[92%] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-church-gold/20 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.45)] dark:bg-slate-900"
            >
              <div className="rounded-t-[2rem] bg-gradient-to-r from-church-gold/10 via-church-blue/5 to-church-gold/5 px-5 py-5 sm:px-7 sm:py-6 border-b border-church-gold/10">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-[10px] font-bold uppercase tracking-[0.28em] text-church-gold">
                    {lang === 'am' ? 'ወርሃዊ የንግሥ በዓላት' : 'Monthly Feast Schedule'}
                  </span>
                  <button onClick={() => setShowFeastPopup(false)} className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-church-gold hover:text-white">
                    <X className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                </div>
                <h3 className="mt-1 font-serif font-bold text-lg text-slate-900 dark:text-white">
                  {lang === 'am' ? 'የቅዱስ ገብርኤልና የቅድስት ማርያም ወርሃዊ በዓላት' : 'Monthly Feasts of St. Gabriel & St. Mary'}
                </h3>
              </div>

              <div className="space-y-4 px-5 py-5 sm:px-7 sm:py-6">
                {[
                  {
                    num: '19',
                    title: lang === 'am' ? 'የቅዱስ ገብርኤል በዓል' : 'Feast of St. Gabriel',
                    body: lang === 'am'
                      ? 'በየወሩ በ19 (በተለይም የታህሳስ 19 እና የሃምሌ 19 ዓመታዊ በዓላት በጣም ደማቅ ናቸውትና ግብርና ይጠራል።'
                      : 'Every month on the 19th (especially Tahsas 19 and Hamle 19 are celebrated with great grandeur).',
                  },
                  {
                    num: '21',
                    title: lang === 'am' ? 'የቅድስት ማርያም በዓል' : 'Feast of St. Mary',
                    body: lang === 'am'
                      ? 'በየወሩ በ21 (በተለይም የህዳር 21 ጽዮን ማርያምና የግንቦት 21 ደማቅ በዓላት ናቸውትና መልእክት ይወርዳል።'
                      : 'Every month on the 21st (especially Hidar 21 Zion Mary and Ginbot 21 are grand celebrations).',
                  },
                ].map((feast) => (
                  <div key={feast.num} className="flex gap-4 items-start">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-church-gold/10 font-bold text-church-gold shadow-gold-soft">
                      {feast.num}
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white">{feast.title}</h4>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{feast.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-church-gold/10 px-5 py-4 sm:px-7">
                <span className="font-sans text-[10px] font-medium uppercase tracking-wider text-slate-400">
                  {lang === 'am' ? 'መረጃው ከ10 ሰከንድ በኋላ ይዘጋል' : 'Auto-closes in 10s'}
                </span>
                <div className="relative h-1.5 w-20 overflow-hidden rounded-full bg-church-gold/10">
                  <motion.div
                    initial={{ width: '100%' }}
                    animate={{ width: '0%' }}
                    transition={{ duration: 10, ease: 'linear' }}
                    className="h-full bg-church-gold rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
};

/* Modern pill nav link: gold highlight + pulse when active */
const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'px-4 py-2 rounded-full font-semibold text-church-gold bg-church-gold/10 hover:scale-[1.02]'
    : 'px-4 py-2 rounded-full text-church-blue/70 dark:text-gray-300 hover:text-church-gold hover:bg-church-gold/8 hover:scale-[1.03] transition-all active:scale-[0.98]';

export default Navbar;
