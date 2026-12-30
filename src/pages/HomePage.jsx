import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Smartphone,
  Send,
} from 'lucide-react';
import Hero3DCanvas from '../components/Hero3DCanvas';
import AppDownloadSection from '../components/AppDownloadSection';
import { BRAND_INFO, INTERIOR_SHOWCASE, SITE_CONTENT } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

const HomePage = ({ lang, initialSection }) => {
  const t = SITE_CONTENT[lang] || SITE_CONTENT.en;
  const isHi = lang === 'hi';
  const interiors = INTERIOR_SHOWCASE[lang] || INTERIOR_SHOWCASE.en;
  const location = useLocation();

  const [hoveredService, setHoveredService] = useState(0);
  const [activeInterior, setActiveInterior] = useState(0);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    service: 'Electrician',
  });

  const flowLineRef = useRef(null);

  useEffect(() => {
    const target = initialSection || location.state?.scrollTo;
    if (target) {
      setTimeout(() => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [initialSection, location.state]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (flowLineRef.current) {
        gsap.fromTo(
          flowLineRef.current.querySelectorAll('.flow-step'),
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: flowLineRef.current,
              start: 'top 80%',
            },
          },
        );
      }
    });
    return () => ctx.revert();
  }, [lang]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', phone: '', service: 'Electrician' });
    }, 300);
  };

  const currentInterior = interiors[activeInterior] || interiors[0];
  const activeServiceItem = t.services.items[hoveredService] || t.services.items[0];

  return (
    <main className="relative overflow-hidden">
      {/* ===================================================================
          1. OPEN CINEMATIC 3D HERO (ZERO BOX CARDS)
      =================================================================== */}
      <section
        id="home"
        className="relative min-h-screen pt-32 pb-20 flex items-center bg-arch-grid overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full glow-crimson blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 right-0 h-[480px] w-[480px] rounded-full glow-amber blur-3xl" />

        <Hero3DCanvas />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 w-full">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.28em] uppercase text-rose-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {isHi ? 'मुंबई होम सर्विसेज़ और इंटीरियर्स' : 'MUMBAI HOME SERVICES & INTERIORS'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-5 font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl xl:text-[5.4rem] leading-[1.02]"
            >
              <span className="block">{t.hero.headlinePart1}</span>
              <span className="bg-gradient-to-r from-rose-500 via-rose-400 to-amber-300 bg-clip-text text-transparent">
                {t.hero.headlineAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-6 max-w-2xl text-base sm:text-xl text-slate-300 leading-relaxed"
            >
              {isHi
                ? 'इलेक्ट्रीशियन, प्लंबिंग, कारपेंटर, एसी सर्विस, डीप क्लीनिंग और टर्नकी होम इंटीरियर — मुंबई में आपके द्वार।'
                : 'Precision home maintenance, background-verified professionals, and turnkey interior execution across Mumbai.'}
            </motion.p>

            {/* Open Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <a
                href="#download-app"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-slate-950 transition hover:bg-rose-500 hover:text-white"
              >
                <Smartphone className="h-4 w-4" />
                <span>{t.hero.appCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:border-white hover:bg-white/5"
              >
                <span>{t.hero.primaryCta}</span>
              </a>
            </motion.div>
          </div>

          {/* Open Flowing Metrics Strip (Hairline Divider, No Cards) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="mt-20 grid grid-cols-2 gap-8 border-t border-white/10 pt-10 sm:grid-cols-4"
          >
            {t.hero.stats.map((st, idx) => (
              <div key={idx} className="border-l border-rose-500/40 pl-5">
                <div className="font-display text-3xl sm:text-4xl font-semibold text-white">
                  {st.value}
                </div>
                <div className="mt-1 text-xs font-semibold tracking-wider uppercase text-slate-400">
                  {st.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===================================================================
          2. INFINITE MUMBAI NEIGHBOURHOODS STREAM
      =================================================================== */}
      <div className="relative border-y border-white/10 py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 text-xs font-bold tracking-[0.22em] uppercase text-slate-400">
          {[...BRAND_INFO.serviceableAreasEn, ...BRAND_INFO.serviceableAreasEn].map((area, idx) => (
            <span key={idx} className="flex items-center gap-4 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>{area}</span>
            </span>
          ))}
        </div>
      </div>

      {/* ===================================================================
          3. EDITORIAL INTERACTIVE SERVICES STREAM (NO BOX CARDS!)
      =================================================================== */}
      <section id="services" className="relative py-28 sm:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
            <div>
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rose-400">
                {t.services.sectionTag}
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                {t.services.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-400">{t.services.subtitle}</p>
          </div>

          {/* Split Interactive Editorial List + Floating Visual */}
          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left: Flowing Hairline Service Rows */}
            <div className="lg:col-span-7 divide-y divide-white/10">
              {t.services.items.map((srv, index) => {
                const isActive = hoveredService === index;
                return (
                  <a
                    key={srv.id}
                    href="#download-app"
                    onMouseEnter={() => setHoveredService(index)}
                    className="group flex items-center justify-between py-6 sm:py-7 transition-all"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span
                        className={`font-mono text-xs sm:text-sm font-bold transition-colors ${
                          isActive ? 'text-rose-500' : 'text-slate-600'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-2xl sm:text-4xl font-semibold transition-all duration-300 ${
                            isActive
                              ? 'translate-x-2 text-white'
                              : 'text-slate-400 group-hover:text-white'
                          }`}
                        >
                          {srv.name}
                        </h3>
                        <AnimatePresence>
                          {isActive && (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="mt-2 max-w-lg overflow-hidden text-xs sm:text-sm text-slate-400"
                            >
                              {srv.desc}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-display text-sm sm:text-lg font-semibold text-rose-400">
                        {srv.price}
                      </span>
                      <ArrowUpRight
                        className={`h-5 w-5 transition-transform duration-300 ${
                          isActive
                            ? 'translate-x-0.5 -translate-y-0.5 text-white'
                            : 'text-slate-600'
                        }`}
                      />
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Right: Seamless Floating Service Photography */}
            <div className="lg:col-span-5">
              <div className="relative h-[420px] sm:h-[500px] w-full overflow-hidden rounded-[32px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeServiceItem.id}
                    src={activeServiceItem.image}
                    alt={activeServiceItem.name}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-rose-400">
                      {activeServiceItem.tag}
                    </span>
                    <div className="font-display text-2xl font-semibold text-white">
                      {activeServiceItem.name}
                    </div>
                  </div>
                  <span className="font-display text-2xl font-semibold text-amber-300">
                    {activeServiceItem.price}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          4. FLOWING 4-STEP PROCESS WAVE (NO CARDS — CONTINUOUS STREAM)
      =================================================================== */}
      <section id="how-it-works" className="relative py-24 sm:py-32 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rose-400">
            {t.howItWorks.sectionTag}
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {t.howItWorks.title}
          </h2>

          {/* Continuous Connected Flow Line (Zero Cards) */}
          <div ref={flowLineRef} className="relative mt-16">
            {/* Horizontal Glowing Connector Line on Desktop */}
            <div className="hidden lg:block absolute top-5 left-0 right-0 h-[1px] bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 opacity-40" />

            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
              {t.howItWorks.steps.map((st) => (
                <div key={st.step} className="flow-step relative">
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#06070B] ring-2 ring-rose-500 font-mono text-xs font-semibold text-white">
                      {st.step}
                    </span>
                    <div className="h-[1px] flex-1 bg-white/10 lg:hidden" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          5. FULL-BLEED CINEMATIC INTERIOR SHOWCASE
      =================================================================== */}
      <section id="interior" className="relative py-24 sm:py-32 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-300">
                {isHi ? 'टर्नकी इंटीरियर स्टूडियो' : 'TURNKEY INTERIOR STUDIO'}
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                {isHi ? 'मुंबई अपार्टमेंट इंटीरियर्स' : 'Bespoke Mumbai Interiors'}
              </h2>
            </div>

            {/* Minimal Underline Tabs */}
            <div className="flex flex-wrap gap-6 border-b border-white/10 pb-2">
              {interiors.map((space, idx) => (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setActiveInterior(idx)}
                  className={`pb-2 text-xs sm:text-sm font-bold tracking-wide transition cursor-pointer ${
                    activeInterior === idx
                      ? 'border-b-2 border-rose-500 text-white'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {space.label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentInterior.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-8 overflow-hidden rounded-[32px]">
                <img
                  src={currentInterior.image}
                  alt={currentInterior.title}
                  className="h-[360px] sm:h-[480px] w-full object-cover"
                />
              </div>

              <div className="lg:col-span-4">
                <span className="text-xs font-semibold tracking-widest uppercase text-amber-400">
                  {currentInterior.metric}
                </span>
                <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  {currentInterior.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {currentInterior.desc}
                </p>

                <div className="mt-6 space-y-2 border-l border-white/15 pl-4 text-xs sm:text-sm font-semibold text-slate-200">
                  {currentInterior.specs.map((sp, i) => (
                    <div key={i}>{sp}</div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-400 hover:text-white transition"
                >
                  <span>{isHi ? 'मुफ़्त 3D परामर्श बुक करें' : 'Request Free 3D Consultation'}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ===================================================================
          6. CLIENT APP DOWNLOAD SECTION (GOOGLE PLAY & APP STORE)
      =================================================================== */}
      <AppDownloadSection lang={lang} />

      {/* ===================================================================
          7. OPEN EDITORIAL ABOUT US (VISION & MISSION STREAM — NO CARDS)
      =================================================================== */}
      <section id="about" className="relative py-28 sm:py-36 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rose-400">
                {t.about.sectionTag}
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-white leading-tight">
                {t.about.title}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-12 divide-y divide-white/10">
              <div className="pb-10">
                <p className="text-lg sm:text-xl text-slate-200 leading-relaxed">{t.about.p1}</p>
                <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
                  {t.about.p2}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-10 pt-2 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold tracking-widest uppercase text-rose-400">
                    {t.about.visionTitle}
                  </div>
                  <p className="mt-3 text-base text-slate-200 leading-relaxed">
                    {t.about.visionText}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-semibold tracking-widest uppercase text-amber-400">
                    {t.about.missionTitle}
                  </div>
                  <p className="mt-3 text-base text-slate-200 leading-relaxed">
                    {t.about.missionText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          8. OPEN HORIZON CONTACT SECTION (MINIMAL UNDERLINE INPUTS, NO CARD)
      =================================================================== */}
      <section id="contact" className="relative py-28 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 items-end">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rose-400">
                {t.contact.sectionTag}
              </span>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-white leading-tight">
                {t.contact.title}
              </h2>

              <div className="mt-8 space-y-3 text-sm text-slate-300">
                <a
                  href={`tel:${BRAND_INFO.phoneRaw}`}
                  className="flex items-center gap-3 font-bold hover:text-rose-400"
                >
                  <Phone className="h-4 w-4 text-rose-500" />
                  {BRAND_INFO.phone}
                </a>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center gap-3 font-bold hover:text-rose-400"
                >
                  <Mail className="h-4 w-4 text-rose-500" />
                  {BRAND_INFO.email}
                </a>
                <div className="flex items-center gap-3 text-slate-400">
                  <MapPin className="h-4 w-4 text-rose-500" />
                  Mumbai, Maharashtra, India
                </div>
                <div className="pt-2 flex items-center gap-3">
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-pink-500"
                  >
                    <svg className="h-3.5 w-3.5 fill-current text-pink-400" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    <span>Instagram</span>
                  </a>
                  <a
                    href={BRAND_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-blue-500"
                  >
                    <svg className="h-3.5 w-3.5 fill-current text-blue-400" viewBox="0 0 24 24">
                      <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                    </svg>
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {contactSubmitted ? (
                <div className="border-l-2 border-emerald-400 pl-6 py-4 text-lg font-bold text-emerald-300">
                  {isHi
                    ? 'धन्यवाद! हमारी मुंबई टीम जल्द ही आपसे संपर्क करेगी।'
                    : 'Thank you! Our Mumbai concierge team will call you back shortly.'}
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  className="grid grid-cols-1 gap-8 sm:grid-cols-3 items-end"
                >
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.contact.namePlaceholder}
                      value={contactForm.name}
                      onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                      className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-sm text-white placeholder-slate-600 focus:border-rose-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder={t.contact.phonePlaceholder}
                      value={contactForm.phone}
                      onChange={(e) => setContactForm((p) => ({ ...p, phone: e.target.value }))}
                      className="mt-2 w-full border-b border-white/25 bg-transparent py-3 text-sm text-white placeholder-slate-600 focus:border-rose-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-xs font-semibold uppercase tracking-widest text-slate-950 transition hover:bg-rose-500 hover:text-white cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{isHi ? 'कॉलबैक अनुरोध' : 'Request Callback'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
