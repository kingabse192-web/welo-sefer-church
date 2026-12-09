import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Tablet, Laptop, CheckCircle2, AlertCircle, Wrench } from 'lucide-react';
import { Language } from '../translations';

type DeviceSupportProps = { lang: Language };

const copy = {
  en: {
    tag: 'Compatibility',
    title: 'Device Support & What To Check',
    lead:
      'Built responsive-first for phones, tablets, and computers. The safest way to confirm is to open the same page on your real device and test the same tasks.',
    quickTitle: 'Quick triage',
    quick: [
      'Which page are you on? (Home / History / Gallery / Events / Location / Contact)',
      'Which device + browser? (iPhone Safari, Android Chrome, iPad Safari, Android tablet, desktop Chrome/Firefox/Edge/Safari)',
      'Is it a spacing/overlap issue, a loading issue, or a “button not working” issue?',
      'Can you show a screenshot or screen recording + which button was pressed?',
    ],
    testTitle: 'How to test it yourself',
    test: [
      'Local: npm install → npm run dev → open the printed http://localhost:5173 link.',
      'Phone on the same Wi‑Fi: run npx vite --host, then open http://YOUR_COMPUTER_IP:5173 on the phone.',
      'Production preview: npm run build → npm run preview.',
      'Live GitHub Pages: https://kingabse192-web.github.io/welo-sefer-church/',
      'Rotate portrait/landscape, test light + dark mode, test English + Amharic, test slow network if possible.',
    ],
    verifiedTitle: 'What has been verified in code',
    verified: [
      'Responsive layouts for mobile / tablet / desktop; no intentional content removal.',
      'Safe-area padding for iPhone notch / home indicator; iOS Safari backdrop blur prefix.',
      'Overflow protection so words/symbols should not slide off screen; readable wrapping for Amharic.',
      'Touch-safe spacing and no hover-only requirement for main actions; reduced-motion support.',
      'Fast image handling for logo/gallery; optimized logo; lazy loading for most gallery photos.',
      'Build (`npm run build`) and lint (`npm run lint`) passing in this environment.',
    ],
    notVerifiedTitle: 'Known limitations / what still needs real-device checking',
    notVerified: [
      'No screenshots/real hardware testing was done from this environment; not every phone/model can be promised.',
      'Slow internet affects external event photos/fonts; the site must rely on your device + connection.',
      'Contact form uses `mailto:` to absalew1234@gmail.com; it opens your email app, but you must press Send there.',
      'Day/Night + language choices are saved in localStorage per browser/device.',
      'Glass blur and animations are simplified on touch devices and disabled for reduced-motion users.',
      'Older Android browsers may render blur/shadows/motion slower; content should remain readable.',
    ],
    statusesTitle: 'Device breakdown',
    statusHeading: 'Area',
    workingHeading: 'Working / checked',
    checkHeading: 'Not working / still check',
    modelHeading: 'Model',
    fixHeading: 'Need fix',
    anyModel: 'Any modern iPad / tablet browser; responsive stack for small tablets; test landscape.',
    appleModel: 'iPhone Safari/Chrome; test notch/no-notch iPhones, older iPhones, iOS zoom.',
    androidModel: 'Android Chrome; test small/large screens, slow devices, battery saver.',
    computerModel: 'Windows/macOS/Linux Chrome, Edge, Firefox, Safari; test small window + fullscreen.',
  },
  am: {
    tag: 'ስለ መሣሪያዎች',
    title: 'የመሣሪያ ድጋፍ እና ምን እንደሚበተን',
    lead: 'ለስልክ፣ ማልያውች እና ኮምፒውተሮች ተስተካክሏል። በእውነተኛ መሣሪያዎ ተመሳሳይ ገጽ ከፍተው ተመሳሳይ ነገሮችን ይሞክሩ።',
    quickTitle: 'አጭር እርምጃ',
    quick: [
      'የትኛው ገጽ? (መነሻ / ታሪክ / ፎቶዎች / ክስተቶች / አድራሻ / እውቂያ)',
      'የትኛው መሣሪያ + browser? (iPhone Safari, Android Chrome, iPad, ኮምፒውተር)',
      'ችግኙ የነጠበ ማጥፋት፣ መክሰስ፣ ወይም button አለመስራት?',
      'screenshot ወይም screen recording + የተጫነው button ይቻላል?',
    ],
    testTitle: 'እንዴት ይፈትኑ',
    test: [
      'Local: npm install → npm run dev → http://localhost:5173',
      'በተመሳሳይ Wi‑Fi ላይ ስልክ: npx vite --host → http://YOUR_COMPUTER_IP:5173',
      'Production preview: npm run build → npm run preview',
      'Live GitHub Pages: https://kingabse192-web.github.io/welo-sefer-church/',
      'portrait/landscape፣ ቀን + ሌሊት mode፣ English + አማርኛ፣ ቀርፋይ ኔትወርክ ይፈትኑ።',
    ],
    verifiedTitle: 'በ code የተረጋገጠ',
    verified: [
      'Mobile / tablet / desktop responsive; ምንም content አልተወገደም።',
      'iPhone notch / home indicator safe-area; iOS Safari backdrop blur prefix.',
      'overflow protection; words/symbols እንዳይወጡ; Amharic readable wrapping.',
      'touch-safe spacing; ዋና actions hover-only አይደሉም; reduced-motion.',
      'logo/gallery fast loading; optimized logo; lazy loading.',
      '`npm run build` እና `npm run lint` በዚህ environment ተሳክተዋል።',
    ],
    notVerifiedTitle: 'ገደቦች / በእውነተኛ መሣሪያ ማረጋገጥ ያስፈልጋል',
    notVerified: [
      'screenshots / እውነተኛ hardware ከዚህ environment አልተፈተነም; ሁሉንም model ማረጋገጥ አይቻልም።',
      'ቀርፋይ ኔትወርክ external event photos/fonts ያነስብ።',
      'Contact form `mailto:` to absalew1234@gmail.com; email app ከፍቶ Send መጫን ያስፈልጋል።',
      'Day/Night + language choices per browser/device localStorage.',
      'Glass blur / animations በ touch devices ተቀናሽ; reduced-motion ዝግቷል።',
      'የቆዩ Android browsers blur/shadows/motion ቀርፋይ ይሆናል; content readable ይቆያል።',
    ],
    statusesTitle: 'የመሣሪያዎች ዝርዝር',
    statusHeading: 'ክፍል',
    workingHeading: 'የሚሰራ',
    checkHeading: 'ያልተሰራ / ይፈትኑ',
    modelHeading: 'Model',
    fixHeading: 'ማስተካከል',
    anyModel: 'Modern iPad / tablet browser; small tablets; landscape.',
    appleModel: 'iPhone Safari/Chrome; notch/no-notch; older iPhones; iOS zoom.',
    androidModel: 'Android Chrome; small/large screens; slow devices; battery saver.',
    computerModel: 'Windows/macOS/Linux Chrome, Edge, Firefox, Safari; small window + fullscreen.',
  },
};

const SimpleList = ({ items, icon = 'check' }: { items: string[]; icon?: 'check' | 'warn' }) => (
  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        {icon === 'check' ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-church-gold" />
        ) : (
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-church-gold" />
        )}
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const DeviceSupport: React.FC<DeviceSupportProps> = ({ lang }) => {
  const c = copy[lang] || copy.en;

  const devices = [
    {
      id: 'tablets',
      name: 'Tablets',
      icon: Tablet,
      working: 'Responsive stacking + mobile/tablet breakpoints; test portrait/landscape.',
      check: 'Any page where a tablet-size layout still feels tight; photos, long Amharic titles, events grid.',
      model: c.anyModel,
    },
    {
      id: 'apple-phones',
      name: 'Apple Phones',
      icon: Smartphone,
      working: 'iPhone Safari safeguards: safe-area padding, `-webkit-backdrop-filter`, no overflow, clamp text.',
      check: 'Safari-specific rendering, notch/no-notch spacing, Amharic font rendering, landscape mode.',
      model: c.appleModel,
    },
    {
      id: 'android-phones',
      name: 'Android Phones',
      icon: Smartphone,
      working: 'Mobile-first layout, touch targets, no forced hover, lazy images, reduced-motion fallback.',
      check: 'Old Android speed, Chrome version, battery saver, small screen width, split-screen mode.',
      model: c.androidModel,
    },
    {
      id: 'computers',
      name: 'Computers',
      icon: Laptop,
      working: 'Desktop/tablet layouts, hover shine, fullscreen, keyboard navigation, dark/day mode.',
      check: 'Small browser windows, Safari rendering, Firefox rendering, Windows text scaling, retina images.',
      model: c.computerModel,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px 0px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-12 w-full max-w-7xl"
      aria-labelledby="device-support-title"
    >
      <div className="v2-glass device-support-panel rounded-[2rem] p-5 sm:p-8">
        <div className="mb-6">
          <span className="v2-tag mb-3 inline-flex items-center gap-2">
            <Wrench className="h-3.5 w-3.5 text-church-gold" />
            {c.tag}
          </span>
          <h2 id="device-support-title" className="font-serif text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl">
            {c.title}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {c.lead}
          </p>
        </div>

        <div className="space-y-4">
          <details className="rounded-2xl border border-white/30 bg-white/50 p-4 shadow-sm transition-colors hover:border-church-gold/35 dark:bg-white/5 dark:border-white/10 sm:p-5">
            <summary className="cursor-pointer list-none font-sans text-sm font-bold text-slate-900 dark:text-white sm:text-base">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-church-gold" />
                {c.verifiedTitle}
              </span>
              <span className="mt-1 block text-xs font-normal text-slate-500 dark:text-slate-400">({c.verified.length})</span>
            </summary>
            <SimpleList items={c.verified} />
          </details>

          <details className="rounded-2xl border border-white/30 bg-white/50 p-4 shadow-sm transition-colors hover:border-church-gold/35 dark:bg-white/5 dark:border-white/10 sm:p-5">
            <summary className="cursor-pointer list-none font-sans text-sm font-bold text-slate-900 dark:text-white sm:text-base">
              <span className="inline-flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-church-gold" />
                {c.notVerifiedTitle}
              </span>
              <span className="mt-1 block text-xs font-normal text-slate-500 dark:text-slate-400">({c.notVerified.length})</span>
            </summary>
            <SimpleList items={c.notVerified} icon="warn" />
          </details>

          <details className="rounded-2xl border border-white/30 bg-white/50 p-4 shadow-sm transition-colors hover:border-church-gold/35 dark:bg-white/5 dark:border-white/10 sm:p-5">
            <summary className="cursor-pointer list-none font-sans text-sm font-bold text-slate-900 dark:text-white sm:text-base">
              <span className="inline-flex items-center gap-2">
                <Wrench className="h-4 w-4 text-church-gold" />
                {c.quickTitle}
              </span>
              <span className="mt-1 block text-xs font-normal text-slate-500 dark:text-slate-400">({c.quick.length})</span>
            </summary>
            <SimpleList items={c.quick} />
          </details>

          <details className="rounded-2xl border border-white/30 bg-white/50 p-4 shadow-sm transition-colors hover:border-church-gold/35 dark:bg-white/5 dark:border-white/10 sm:p-5">
            <summary className="cursor-pointer list-none font-sans text-sm font-bold text-slate-900 dark:text-white sm:text-base">
              <span className="inline-flex items-center gap-2">
                <Laptop className="h-4 w-4 text-church-gold" />
                {c.testTitle}
              </span>
              <span className="mt-1 block text-xs font-normal text-slate-500 dark:text-slate-400">({c.test.length})</span>
            </summary>
            <SimpleList items={c.test} />
          </details>

          <details className="rounded-2xl border border-white/30 bg-white/50 p-4 shadow-sm transition-colors hover:border-church-gold/35 dark:bg-white/5 dark:border-white/10 sm:p-5" open>
            <summary className="cursor-pointer list-none font-sans text-sm font-bold text-slate-900 dark:text-white sm:text-base">
              <span className="inline-flex items-center gap-2">
                <Tablet className="h-4 w-4 text-church-gold" />
                {c.statusesTitle}
              </span>
            </summary>
            <div className="mt-4 space-y-3">
              {devices.map((d) => {
                const Icon = d.icon;
                return (
                  <details key={d.id} className="rounded-2xl border border-white/30 bg-white/45 p-3 shadow-sm dark:bg-white/[0.03] dark:border-white/10 sm:p-4">
                    <summary className="cursor-pointer list-none">
                      <span className="flex items-center gap-3 font-sans text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                        <Icon className="h-5 w-5 shrink-0 text-church-gold" />
                        {d.name}
                      </span>
                    </summary>
                    <div className="mt-4 grid gap-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 md:grid-cols-2">
                      <div>
                        <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-church-gold">{c.workingHeading}</p>
                        <p className="mt-2">{d.working}</p>
                      </div>
                      <div>
                        <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-church-gold">{c.checkHeading}</p>
                        <p className="mt-2">{d.check}</p>
                      </div>
                      <div>
                        <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-church-gold">{c.modelHeading}</p>
                        <p className="mt-2">{d.model}</p>
                      </div>
                      <div>
                        <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-church-gold">{c.fixHeading}</p>
                        <p className="mt-2">
                          {lang === 'am'
                            ? 'የተገለጸውን ያልተሰራ ነገር + device + browser + screenshot ይላኩ።'
                            : 'Send the broken item + device + browser + page + screenshot so it can be targeted.'}
                        </p>
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          </details>
        </div>
      </div>
    </motion.section>
  );
};



export default DeviceSupport;
