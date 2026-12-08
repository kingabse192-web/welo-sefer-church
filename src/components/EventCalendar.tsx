import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, Users, ShieldCheck, Filter, X, ChevronLeft, ChevronRight, Search, Sparkles, MapPin } from 'lucide-react';

import { Language, translations } from '../translations';
import SectionHeader from './SectionHeader';

interface EventItem {
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  type: string;
  image: string;
  displayType: string;
  displayCategory: string;
  description?: string;
}

interface EventCalendarProps {
  lang: Language;
}

const EventCalendar: React.FC<EventCalendarProps> = ({ lang }) => {
  const t = translations[lang].events;
  const [typeFilter, setTypeFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dateSearch, setDateSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const eventsPerPage = 9;

  // Metadata mapping for the simplified translated list
  const eventMetadata = [
    { type: "Spiritual", image: "curent church.PNG" },
    { type: "Spiritual", image: "new church.jpg" },
    { type: "Spiritual", image: "1galery.PNG" },
    { type: "Spiritual", image: "old church.jpg" },
    { type: "Spiritual", image: "2comuniy.jpg" },
    { type: "Community", image: "2galery.PNG" },
    { type: "Community", image: "3comuniy.jpg" },
    { type: "Spiritual", image: "5galery.PNG" },
    { type: "Spiritual", image: "galery.PNG" },
    { type: "Spiritual", image: "3galery.PNG" },
    { type: "Spiritual", image: "hosaena.jpg" },
    { type: "Spiritual", image: "comuniy.jpg" },
  ];

  const translatedEvents = (t.list || []).map((e, index) => {
    const meta = eventMetadata[index % eventMetadata.length];
    return {
      ...e,
      ...meta,
      displayType: meta.type === 'Spiritual' ? t.spiritual : t.community,
      displayCategory: e.category === 'Regular' ? t.regular : e.category === 'Major Feast' ? t.majorFeast : t.social
    };
  });

  const filteredEvents = translatedEvents.filter(event => {
    const matchesType = typeFilter === 'All' || event.type === typeFilter;
    const matchesCategory = categoryFilter === 'All' || event.category === categoryFilter;
    const matchesDate = !dateSearch || event.date.toLowerCase().includes(dateSearch.toLowerCase());
    return matchesType && matchesCategory && matchesDate;
  });

  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);
  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent);

  const types = ['All', 'Spiritual', 'Community'];
  const categories = ['All', 'Regular', 'Major Feast', 'Social'];

  const handleFilterChange = (filterType: 'type' | 'category', value: string) => {
    if (filterType === 'type') setTypeFilter(value);
    else setCategoryFilter(value);
    setCurrentPage(1);
  };

  // Tasteful tilt on card hover
  const tilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const rect = currentTarget.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width - 0.5) * 6;
    const y = ((clientY - rect.top) / rect.height - 0.5) * -6;
    currentTarget.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) scale3d(1.015, 1.015, 1.015)`;
  };
  const tiltReset = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget as HTMLDivElement;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  // Spotlights (featuring a Major Feast when available — tasteful, content-first)
  const featuredFeast = filteredEvents.find(e => e.category === 'Major Feast') || translatedEvents[0];

  return (
    <section id="events" className="overflow-hidden bg-[#060d1d] text-white transition-colors duration-500">
      <div className="relative max-w-7xl px-6 sm:px-8">
        {/* Background glow */}
        <div className="pointer-events-none absolute -top-40 right-[-15%] h-[560px] w-[560px] rounded-full bg-church-gold/[0.07] blur-3xl transition-colors" />
        {/* Faint dot pattern backdrop */}
        <div className="v2-dots pointer-events-none absolute inset-0 transition-colors duration-500" />

        {/* Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
          <SectionHeader tone="light" title={t.title} lead={t.subtitle} className="flex-1" />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 z-10"
          >
            {/* Type filter — pill */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-1 font-sans text-[10px] font-bold uppercase tracking-widest opacity-50">
                <Filter className="h-3 w-3" /> {t.filterType}
              </label>
              <div className="flex flex-wrap rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-md sm:rounded-full">
                {types.map((type) => (
                  <button
                    key={type}
                    onClick={() => handleFilterChange('type', type)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 font-sans text-[11px] transition-all sm:px-4 sm:text-xs ${
                      typeFilter === type
                        ? 'bg-church-gold font-semibold text-white shadow-md shadow-church-gold/30'
                        : 'font-medium text-white/60 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    {type === 'All' ? t.all : type === 'Spiritual' ? t.spiritual : t.community}
                  </button>
                ))}
              </div>
            </div>

            {/* Category filter — modern select */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-1 font-sans text-[10px] font-bold uppercase tracking-widest opacity-50">
                <Filter className="h-3 w-3" /> {t.category}
              </label>
              <div className="relative">
                <select
                  value={categoryFilter}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="cursor-pointer rounded-xl border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-sans text-white outline-none transition-colors focus:border-church-gold/50 backdrop-blur-md"
                  style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23CFB53B\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '1rem' }}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#060d1d] text-white">
                      {cat === 'All' ? t.all : cat === 'Regular' ? t.regular : cat === 'Major Feast' ? t.majorFeast : t.social}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date search */}
            <div className="relative w-full sm:w-auto">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <input
                type="text"
                value={dateSearch}
                onChange={(e) => { setDateSearch(e.target.value); setCurrentPage(1); }}
                placeholder={lang === 'am' ? 'ቀን ፈልግ...' : 'Search month...'}
                className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-xs text-white outline-none transition-colors focus:border-church-gold/50 focus:bg-white/10 backdrop-blur-md sm:w-44 sm:py-1.5"
              />
            </div>

            {/* Clear filters */}
            {(typeFilter !== 'All' || categoryFilter !== 'All' || dateSearch) && (
              <button
                onClick={() => { setTypeFilter('All'); setCategoryFilter('All'); setDateSearch(''); setCurrentPage(1); }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-church-gold transition-colors hover:text-white"
              >
                <X className="h-3 w-3" /> {t.clearFilters}
              </button>
            )}
          </motion.div>
        </div>

        {/* Featured Feast spotlight */}
        {featuredFeast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px 0px -60px 0px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12"
          >
            <motion.button
              className="group relative w-full overflow-hidden rounded-3xl text-left transition-all duration-500 hover:shadow-[0_30px_70px_-20px_rgba(0,35,102,0.45)]"
              onClick={() => setSelectedEvent(featuredFeast)}
            >
              {/* Image */}
              <div className="relative h-[32vw] min-h-[280px] max-h-[420px] overflow-hidden">
                <img
                  src={featuredFeast.image}
                  alt={featuredFeast.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] group-hover:brightness-110"
                  referrerPolicy="no-referrer"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1548625361-9a74f402492f?auto=format&fit=crop&q=80&w=800'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                {/* Echoes */}
                <div className="absolute left-8 top-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-church-gold/30 bg-church-gold/15 px-4 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-church-gold shadow-gold-soft">
                    <Sparkles className="h-3 w-3" /> {featuredFeast.displayCategory}
                  </span>
                </div>
                {/* Bottom text */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <div className="max-w-3xl pr-2 sm:pr-24">
                    <h2 className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl md:text-5xl lg:text-[2.6rem]">
                      {featuredFeast.title}
                    </h2>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-xs text-white/75 sm:text-sm">
                      <span className="inline-flex items-center gap-2"><CalendarIcon className="h-4 w-4 shrink-0 text-church-gold" /> <span className="break-words">{featuredFeast.date}</span></span>
                      <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 shrink-0 text-church-gold" /> <span className="break-words">{featuredFeast.time}</span></span>
                      {featuredFeast.location && <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-church-gold" /> <span className="break-words">{featuredFeast.location}</span></span>}
                    </div>
                    <span className="mt-4 inline-flex rounded-full border border-church-gold/40 bg-black/10 px-4 py-2 font-sans text-[10px] font-bold uppercase tracking-wider text-church-gold backdrop-blur-sm transition-all group-hover:bg-church-gold group-hover:text-white sm:absolute sm:bottom-8 sm:right-6 sm:mt-0">
                      {t.details}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="max-w-3xl font-sans text-white/70 line-clamp-2 md:line-clamp-3">{featuredFeast.description}</p>
              </div>
            </motion.button>
          </motion.div>
        )}

        {/* Event cards: 5-col grid, tilt hover */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {currentEvents.map((event, i) => (
              <motion.div
                key={event.title}
                layout
                initial={{ opacity: 0, y: 36, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 16, scale: 0.94 }}
                transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileHover={undefined}
                className="group cursor-pointer rounded-[1.5rem] border border-white/10 bg-white/5 transition-shadow duration-300 hover:border-church-gold/30 hover:bg-white/8"
                onClick={() => setSelectedEvent(event)}
                onMouseMove={tilt}
                onMouseLeave={tiltReset}
              >
                <div className="relative overflow-hidden rounded-t-[1.5rem]">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    referrerPolicy="no-referrer"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1548625361-9a74f402492f?auto=format&fit=crop&q=80&w=800'; }}
                  />
                  <div className="absolute left-2 top-2 right-2 sm:left-3 sm:top-3 sm:right-auto">
                    <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-church-gold/35 bg-black/25 px-2 py-1 font-sans text-[9px] font-bold uppercase tracking-wider text-church-gold backdrop-blur-sm">
                      {event.type === 'Spiritual' ? <ShieldCheck className="h-3 w-3 shrink-0" /> : <Users className="h-3 w-3 shrink-0" />}
                      <span className="truncate">{event.displayCategory}</span>
                    </span>
                  </div>
                </div>
                <div className="space-y-2 p-3 sm:space-y-2.5 sm:p-4">
                  <h3 className="font-serif text-[15px] font-bold leading-snug text-white transition-colors group-hover:text-church-gold line-clamp-2 sm:text-base">
                    {event.title}
                  </h3>
                  <div className="space-y-1.5 font-sans text-[12px] text-white/70">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="h-3.5 w-3.5 shrink-0 text-church-gold" />
                      <span className="truncate">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-church-gold" />
                      <span className="truncate">{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-church-gold" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredEvents.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              className="col-span-full flex flex-col items-center justify-center rounded-3xl border border-dashed border-church-gold/30 px-6 py-14 text-white/40"
            >
              <CalendarIcon className="h-12 w-12 opacity-20" />
              <p className="mt-4 font-sans text-sm">{t.noEvents}</p>
            </motion.div>
          )}
        </div>

        {/* Pagination — modern */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-4">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="rounded-full border border-white/10 p-2 transition-all hover:border-church-gold disabled:opacity-30"
            >
              <ChevronLeft className="h-6 w-6 text-white/80" />
            </button>
            <div className="flex items-center gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`h-8 w-8 cursor-pointer rounded-full font-bold transition-all ${
                    currentPage === i + 1
                      ? 'bg-church-gold text-white shadow-md shadow-church-gold/30'
                      : 'text-white/40 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="rounded-full border border-white/10 p-2 transition-all hover:border-church-gold disabled:opacity-30"
            >
              <ChevronRight className="h-6 w-6 text-white/80" />
            </button>
          </div>
        )}
      </div>

      {/* Event detail modal — blurred + big */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedEvent(null)} className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" />
            <motion.div
              layoutId={selectedEvent.title}
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl"
            >
              {/* Image */}
              <div className="relative h-56 shrink-0 overflow-hidden md:h-64">
                <img src={selectedEvent.image} alt={selectedEvent.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:none" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                <button onClick={() => setSelectedEvent(null)} className="absolute right-3 top-3 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-church-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-church-gold">
                  <X className="h-5 w-5" />
                </button>
                <span className="absolute bottom-5 left-6 rounded-full border border-church-gold/30 bg-church-gold/15 px-4 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-church-gold">
                  {selectedEvent.displayCategory}
                </span>
              </div>

              {/* Details */}
              <div className="flex-1 space-y-6 overflow-y-auto px-7 py-6 md:px-8 md:py-6">
                <h2 className="font-serif text-2xl font-bold text-white md:text-3xl">{selectedEvent.title}</h2>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {[
                    { icon: <CalendarIcon className="h-5 w-5 text-church-gold" />, label: t.dateLabel, value: selectedEvent.date },
                    { icon: <Clock className="h-5 w-5 text-church-gold" />, label: t.timeLabel, value: selectedEvent.time },
                    { icon: <ShieldCheck className="h-5 w-5 text-church-gold" />, label: t.typeLabel, value: selectedEvent.displayType },
                    { icon: <MapPin className="h-5 w-5 text-church-gold" />, label: t.locationLabel, value: selectedEvent.location },
                  ].map((d, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="rounded-xl bg-white/5 p-2.5">{d.icon}</div>
                      <div>
                        <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-white/40">{d.label}</p>
                        <p className="mt-0.5 font-sans text-sm font-medium text-white">{d.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h4 className="mb-3 font-serif text-xs font-bold uppercase tracking-wider text-church-gold">
                    <span>☦</span> {lang === 'am' ? 'ሙሉ ማብራሪያ' : 'Full Description'}
                  </h4>
                  <p className="max-h-44 overflow-y-auto font-sans text-sm leading-relaxed whitespace-pre-line text-slate-200">
                    {selectedEvent.description}
                  </p>
                </div>
              </div>

              <div className="flex justify-end border-t border-white/10 px-8 py-5">
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="rounded-2xl bg-church-gold px-6 py-2.5 font-serif font-bold text-white transition-all hover:bg-church-gold/90 hover:shadow-lg hover:shadow-church-gold/30"
                >
                  {t.close}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EventCalendar;
