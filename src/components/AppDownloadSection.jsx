import React from 'react';
import {
  Smartphone,
  MapPin,
  Search,
  Home,
  Calendar,
  ShoppingCart,
  User,
  Star,
} from 'lucide-react';
import logoImg from '../assets/logo.png';
import appBannerImg from '../assets/images/app-banner.png';
import catElectricianImg from '../assets/images/cat-electrician.png';
import catCarpenterImg from '../assets/images/cat-carpenter.png';
import catPlumberImg from '../assets/images/cat-plumber.png';
import catPainterImg from '../assets/images/cat-painter.png';
import catCleaningImg from '../assets/images/cat-cleaning.png';
import catAcImg from '../assets/images/cat-ac.png';
import { BRAND_INFO } from '../data/siteContent';

const AppDownloadSection = ({ lang }) => {
  const isHi = lang === 'hi';

  const appCategories = [
    { name: isHi ? 'इलेक्ट्रीशियन' : 'Electrician', img: catElectricianImg },
    { name: isHi ? 'कारपेंटर' : 'Carpenter', img: catCarpenterImg },
    { name: isHi ? 'प्लंबर' : 'Plumber', img: catPlumberImg },
    { name: isHi ? 'पेंटर' : 'Painter', img: catPainterImg },
    { name: isHi ? 'क्लीनिंग' : 'Cleaning', img: catCleaningImg },
    { name: isHi ? 'एसी सर्विस' : 'AC Service', img: catAcImg },
  ];

  return (
    <section id="download-app" className="relative overflow-hidden py-28 sm:py-36">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[820px] rounded-full bg-gradient-to-r from-rose-600/15 via-amber-500/10 to-indigo-600/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          {/* Left Column: Typography + Store Buttons (No PDF Receipt text) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] uppercase text-rose-400">
              <Smartphone className="h-4 w-4" />
              <span>{isHi ? 'OKJI मोबाइल ऐप' : 'OKJI MOBILE EXPERIENCE'}</span>
            </div>

            <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl leading-[1.05]">
              {isHi ? 'आपका पूरा घर, अब आपकी जेब में।' : 'Your Entire Home. In Your Pocket.'}
            </h2>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed">
              {isHi
                ? '30 सेकंड में स्लॉट बुकिंग, लाइव पार्टनर ट्रैकिंग और 4-अंकों का OTP सुरक्षा कवच — सब कुछ आधिकारिक OKJI Client App पर।'
                : 'Experience 30-second slot booking, live partner tracking, and 4-digit OTP safety on the official OKJI Client App.'}
            </p>

            {/* Clean Feature Stream (No PDF Receipt) */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-white/10 py-5 text-xs sm:text-sm font-semibold text-slate-200">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                {isHi ? '60-मिनट स्लॉट बुकिंग' : '60-Min Slot Booking'}
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                {isHi ? '4-अंक OTP सुरक्षा' : '4-Digit OTP Security'}
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {isHi ? '100% सत्यापित प्रोफेशनल्स' : '100% Verified Professionals'}
              </span>
            </div>

            {/* Official Google Play & App Store Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href={BRAND_INFO.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-full bg-white px-7 py-4 text-slate-950 shadow-[0_15px_40px_rgba(255,255,255,0.15)] transition hover:bg-rose-500 hover:text-white group"
              >
                <svg className="h-7 w-7 shrink-0" viewBox="0 0 512 512" fill="none">
                  <path
                    d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"
                    className="fill-rose-600 group-hover:fill-white transition-colors"
                  />
                </svg>
                <div className="text-left">
                  <span className="block text-[10px] font-bold tracking-wider uppercase opacity-70">
                    {isHi ? 'डाउनलोड करें' : 'GET IT ON'}
                  </span>
                  <span className="block font-display text-lg font-semibold leading-none">
                    Google Play
                  </span>
                </div>
              </a>

              <a
                href={BRAND_INFO.appStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-white backdrop-blur-xl transition hover:border-white hover:bg-white hover:text-slate-950"
              >
                <svg className="h-7 w-7 shrink-0 fill-current" viewBox="0 0 384 512">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                </svg>
                <div className="text-left">
                  <span className="block text-[10px] font-bold tracking-wider uppercase opacity-70">
                    {isHi ? 'डाउनलोड करें' : 'Download on the'}
                  </span>
                  <span className="block font-display text-lg font-semibold leading-none">
                    App Store
                  </span>
                </div>
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3 text-xs text-slate-400">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="font-bold text-white">4.9 ★</span>
              <span>• Android &amp; iOS Client App</span>
            </div>
          </div>

          {/* Right Column: Static OKJI Customer App Screen (No Animation) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-[286px] rounded-[42px] border-[7px] border-slate-800 bg-white p-3 text-slate-900 shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
              {/* Top Speaker Notch */}
              <div className="mx-auto mb-2.5 h-4 w-24 rounded-full bg-slate-900" />

              {/* App Header: Location + OKJI Logo */}
              <div className="flex items-center justify-between px-1 py-1.5">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-rose-600" />
                  <div>
                    <div className="text-[11px] font-bold leading-none text-slate-900">
                      Andheri West
                    </div>
                    <div className="text-[9px] text-slate-500">Mumbai, Maharashtra</div>
                  </div>
                </div>
                <img src={logoImg} alt="OKJI" className="h-6 w-auto object-contain" />
              </div>

              {/* Search Bar */}
              <div className="mt-2 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-[11px] text-slate-400">
                <Search className="h-3.5 w-3.5 text-slate-400" />
                <span>Search for &apos;Electrician&apos;, &apos;AC&apos;...</span>
              </div>

              {/* Real OKJI App Promo Banner */}
              <div className="mt-3 overflow-hidden rounded-2xl">
                <img
                  src={appBannerImg}
                  alt="OKJI Skilled & Verified Professionals"
                  className="h-28 w-full object-cover"
                />
              </div>

              {/* Real OKJI App Categories Grid */}
              <div className="mt-3.5">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-slate-900">Our Services</span>
                  <span className="text-[10px] font-semibold text-rose-600">See All</span>
                </div>

                <div className="mt-2 grid grid-cols-3 gap-2">
                  {appCategories.map((cat) => (
                    <div
                      key={cat.name}
                      className="flex flex-col items-center rounded-xl border border-slate-100 bg-slate-50 p-2 text-center"
                    >
                      <img
                        src={cat.img}
                        alt={cat.name}
                        className="h-9 w-9 object-contain"
                      />
                      <span className="mt-1 text-[10px] font-semibold text-slate-800 truncate w-full">
                        {cat.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* App Bottom Navigation Bar */}
              <div className="mt-4 flex items-center justify-around border-t border-slate-100 pt-2.5 pb-1 text-[9px] font-semibold text-slate-400">
                <div className="flex flex-col items-center text-rose-600">
                  <Home className="h-4 w-4" />
                  <span className="mt-0.5">Home</span>
                </div>
                <div className="flex flex-col items-center">
                  <Calendar className="h-4 w-4" />
                  <span className="mt-0.5">Bookings</span>
                </div>
                <div className="flex flex-col items-center">
                  <ShoppingCart className="h-4 w-4" />
                  <span className="mt-0.5">Cart</span>
                </div>
                <div className="flex flex-col items-center">
                  <User className="h-4 w-4" />
                  <span className="mt-0.5">Profile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;
