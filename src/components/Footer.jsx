import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { BRAND_INFO, SITE_CONTENT } from '../data/siteContent';

const Footer = ({ lang }) => {
  const t = SITE_CONTENT[lang] || SITE_CONTENT.en;

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#040508] pt-16 pb-10 text-slate-400">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-12 border-b border-white/10">
          {/* Logo Only + Short Tagline + Store Badges */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center">
              <div className="flex h-12 w-auto items-center justify-center rounded-xl bg-white px-3 py-1.5">
                <img
                  src={logoImg}
                  alt="OKJI"
                  className="h-8 w-auto object-contain"
                />
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-xs sm:text-sm text-slate-400 leading-relaxed">
              {lang === 'hi' ? BRAND_INFO.taglineHi : BRAND_INFO.taglineEn} —{' '}
              {lang === 'hi' ? BRAND_INFO.businessTypeHi : BRAND_INFO.businessTypeEn} (Mumbai).
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={BRAND_INFO.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white transition hover:border-rose-500/50"
              >
                <span>Google Play</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-rose-400" />
              </a>
              <a
                href={BRAND_INFO.appStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white transition hover:border-rose-500/50"
              >
                <span>App Store</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-rose-400" />
              </a>
            </div>

            {/* Social Media Links: Instagram & Facebook */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="OKJI on Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-pink-500 hover:bg-gradient-to-r hover:from-pink-500/20 hover:to-amber-500/20"
              >
                <svg className="h-4 w-4 fill-current text-pink-400" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Instagram</span>
              </a>

              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="OKJI on Facebook"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-blue-500 hover:bg-blue-500/20"
              >
                <svg className="h-4 w-4 fill-current text-blue-400" viewBox="0 0 24 24">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* All Website Sections & Secondary Links in Footer */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold tracking-widest uppercase text-white">
              {lang === 'hi' ? 'सभी पेज' : 'Company & Pages'}
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-xs sm:text-sm">
              <li>
                <Link to="/" className="hover:text-white transition">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/interior" className="hover:text-white transition">
                  {t.nav.interior}
                </Link>
              </li>
              <li>
                <Link to="/download-app" className="hover:text-white transition">
                  {t.nav.app}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-white transition">
                  {t.nav.howItWorks}
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-white transition">
                  {t.nav.faqs}
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white transition">
                  {lang === 'hi' ? 'करियर' : 'Careers'}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Customer Policies */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-xs font-bold tracking-widest uppercase text-white">
              {lang === 'hi' ? 'कानूनी नीतियां' : 'Legal Policies'}
            </h4>
            <ul className="mt-4 space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/terms-and-conditions" className="hover:text-white transition">
                  {t.policies.terms.title}
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition">
                  {t.policies.privacy.title}
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-white transition">
                  {t.policies.refund.title}
                </Link>
              </li>
              <li>
                <Link to="/warranty-policy" className="hover:text-white transition">
                  {t.policies.warranty.title}
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-white transition">
                  {t.policies.disclaimer.title}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold tracking-widest uppercase text-white">
              Mumbai Hub
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
                <span>Mumbai, Maharashtra – 400102</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-rose-500" />
                <a href={`tel:${BRAND_INFO.phoneRaw}`} className="hover:text-white transition">
                  {BRAND_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-rose-500" />
                <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-white transition">
                  {BRAND_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} OKJI HomeServices ({BRAND_INFO.website}).</div>
          <div className="flex flex-wrap gap-4">
            <Link to="/terms-and-conditions" className="hover:text-slate-300">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy-policy" className="hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link to="/refund-policy" className="hover:text-slate-300">
              Refund Policy
            </Link>
            <Link to="/warranty-policy" className="hover:text-slate-300">
              Warranty Policy
            </Link>
            <Link to="/disclaimer" className="hover:text-slate-300">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
