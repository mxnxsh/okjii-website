import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { BRAND_INFO, SITE_CONTENT } from '../data/siteContent';

const LegalPage = ({ lang, policyKey }) => {
  const t = SITE_CONTENT[lang] || SITE_CONTENT.en;
  const policy = t.policies[policyKey] || t.policies.terms;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [policyKey]);

  const policyLinks = [
    { key: 'terms', path: '/terms-and-conditions', label: t.policies.terms.title },
    { key: 'privacy', path: '/privacy-policy', label: t.policies.privacy.title },
    { key: 'refund', path: '/refund-policy', label: t.policies.refund.title },
    { key: 'warranty', path: '/warranty-policy', label: t.policies.warranty.title },
    { key: 'disclaimer', path: '/disclaimer', label: t.policies.disclaimer.title },
  ];

  return (
    <main className="relative min-h-screen pt-32 pb-28 bg-arch-grid">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-400 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === 'hi' ? 'वापस जाएं' : 'Back to Home'}</span>
        </Link>

        {/* Minimal Underline Policy Tabs */}
        <div className="mt-8 flex flex-wrap gap-6 border-b border-white/10 pb-3">
          {policyLinks.map((pl) => (
            <Link
              key={pl.key}
              to={pl.path}
              className={`pb-2 text-xs sm:text-sm font-bold transition ${
                policyKey === pl.key
                  ? 'border-b-2 border-rose-500 text-white'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {pl.label}
            </Link>
          ))}
        </div>

        {/* Open Editorial Document Stream (No Card) */}
        <motion.article
          key={policyKey}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-12"
        >
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rose-400">
            {BRAND_INFO.name}
          </span>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
            {policy.title}
          </h1>
          <p className="mt-3 text-base text-slate-400">{policy.subtitle}</p>
          <div className="mt-2 text-xs font-semibold text-slate-500">{policy.lastUpdated}</div>

          <p className="mt-10 border-t border-white/10 pt-8 text-base sm:text-lg text-slate-200 leading-relaxed">
            {policy.intro}
          </p>

          {policy.points && (
            <ol className="mt-8 space-y-4 pl-5 list-decimal text-sm sm:text-base text-slate-300">
              {policy.points.map((pt, idx) => (
                <li key={idx} className="leading-relaxed">
                  {pt}
                </li>
              ))}
            </ol>
          )}

          {policy.sections && (
            <div className="mt-10 space-y-10 divide-y divide-white/10">
              {policy.sections.map((sec, idx) => (
                <div key={idx} className="pt-8 first:pt-0">
                  <h3 className="font-display text-xl font-semibold text-white">{sec.heading}</h3>
                  {sec.items ? (
                    <ul className="mt-4 space-y-2.5 pl-5 list-disc text-sm sm:text-base text-slate-300">
                      {sec.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {sec.body}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {policy.extraSections && (
            <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
              {policy.extraSections.map((sec, idx) => (
                <div key={idx} className="border-l-2 border-rose-500 pl-5">
                  <h4 className="font-display text-lg font-semibold text-white">{sec.heading}</h4>
                  <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-14 border-t border-white/10 pt-8 text-xs sm:text-sm text-slate-400">
            <strong className="text-white">Contact:</strong> {BRAND_INFO.name} •{' '}
            <a href={`mailto:${BRAND_INFO.email}`} className="text-rose-400">
              {BRAND_INFO.email}
            </a>{' '}
            •{' '}
            <a href={`tel:${BRAND_INFO.phoneRaw}`} className="text-rose-400">
              {BRAND_INFO.phone}
            </a>{' '}
            ({BRAND_INFO.locationEn})
          </div>
        </motion.article>
      </div>
    </main>
  );
};

export default LegalPage;
