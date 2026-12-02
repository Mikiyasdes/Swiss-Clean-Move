'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Zap,
  ChevronRight,
  Truck,
  Sparkles,
  Sofa,
  Building2,
  Heart,
  ShieldCheck,
  CheckCircle2,
  Star,
  Phone,
  MapPin,
  MessageCircle,
  Package,
  LayoutGrid,
  UtensilsCrossed,
} from 'lucide-react';
import { HomePrototypeCopy, WizardServiceId } from '@/lib/homePrototypeCopy';
import { trackPhoneClick, trackWhatsAppClick } from '@/lib/gtag';
import { getServiceOfferHref } from './serviceLinks';

const HERO_SLIDES = [
  {
    src: '/images/transportation.png',
    alt: 'SwissCleanMove Transportfahrzeug und Umzugsflotte',
    fallback: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
  },
  { src: '/Gallary/1.jpeg', alt: 'SwissCleanMove Team für Umzug und Reinigung' },
  { src: '/Gallary/6.jpeg', alt: 'SwissCleanMove Umzugsservice vor Ort' },
  { src: '/Gallary/7.jpeg', alt: 'SwissCleanMove Professionelle Reinigung' },
  { src: '/Gallary/4.jpeg', alt: 'SwissCleanMove Spezial- und Küchenreinigung' },
];

const WIZARD_ICONS: Record<WizardServiceId, typeof Package> = {
  combo: Package,
  cleaning: Sparkles,
  moving: Truck,
  window: LayoutGrid,
  gastronomy: UtensilsCrossed,
  disposal: Sofa,
  facility: Building2,
  household: Heart,
};

interface HomeHeroProps {
  locale: string;
  copy: HomePrototypeCopy['hero'];
}

export default function HomeHero({ locale, copy }: HomeHeroProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [brokenSlides, setBrokenSlides] = useState<Record<number, boolean>>({});
  const [fallbackSrcs, setFallbackSrcs] = useState<Record<number, string>>({});

  useEffect(() => {
    const activeIndices = HERO_SLIDES.map((_, i) => i).filter((i) => !brokenSlides[i]);
    if (activeIndices.length <= 1) return;

    const timer = setInterval(() => {
      setSlideIdx((prev) => {
        const currentPos = activeIndices.indexOf(prev);
        const nextPos = currentPos === -1 ? 0 : (currentPos + 1) % activeIndices.length;
        return activeIndices[nextPos];
      });
    }, 5500);

    return () => clearInterval(timer);
  }, [brokenSlides]);

  const handleImgError = (idx: number, fallback?: string) => {
    if (fallback && !fallbackSrcs[idx]) {
      setFallbackSrcs((prev) => ({ ...prev, [idx]: fallback }));
    } else {
      setBrokenSlides((prev) => ({ ...prev, [idx]: true }));
    }
  };

  return (
    <section
      id="quote-funnel"
      className="relative w-full py-8 sm:py-12 md:py-16 lg:py-20 overflow-hidden bg-[#F8F9FA] border-b border-[#E6E8EC] z-20"
      aria-label="SwissCleanMove Service Wizard"
    >
      {/* Full-Bleed Background Slideshow (Visible on all viewports) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {HERO_SLIDES.map((slide, idx) =>
          brokenSlides[idx] ? null : (
            <img
              key={slide.src}
              src={fallbackSrcs[idx] || slide.src}
              alt={slide.alt}
              loading={idx < 2 ? 'eager' : 'lazy'}
              onError={() => handleImgError(idx, slide.fallback)}
              className={`absolute inset-0 h-full w-full object-cover object-center scale-105 transition-opacity duration-[2000ms] ease-in-out ${
                idx === slideIdx ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )
        )}
        {/* Subtle Translucent Veil so Background Photos Shine Through Clearly */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/30 to-white/65"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Header Info & Headline */}
          <div className="mb-6 sm:mb-8 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#001f3f]/20 bg-white/95 px-3.5 py-1 text-xs font-bold text-[#001f3f] shadow-soft mb-4">
              <span className="w-2 h-2 rounded-full bg-[#E31E24] animate-pulse"></span>
              <span>{copy.topBadge}</span>
            </div>

            {/* Relative Centered H1 Container with Floating Starburst Seal */}
            <div className="relative w-full flex flex-col items-center">
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#001f3f] font-heading tracking-tight leading-[1.18] break-words max-w-2xl mx-auto drop-shadow-[0_2px_14px_rgba(255,255,255,0.95)]">
                {copy.title}
              </h1>

              {/* Starburst Seal (Top-right accent on md+, compact pill on mobile so H1 stays centered) */}
              <div className="mt-3 md:mt-0 md:absolute md:-right-4 lg:-right-12 md:-top-5 w-20 h-20 sm:w-24 sm:h-24 text-white -rotate-12 flex items-center justify-center shrink-0 drop-shadow-md hover:rotate-0 transition-transform duration-300 cursor-default select-none">
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
                  <polygon
                    points="50,2 59,12 73,8 79,21 92,23 88,37 98,50 88,63 92,77 79,79 73,92 59,88 50,98 41,88 27,92 21,79 8,77 12,63 2,50 12,37 8,23 21,21 27,8 41,12"
                    fill="#E31E24"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="relative z-10 px-1 text-[0.55rem] sm:text-[0.65rem] font-extrabold leading-tight text-center tracking-tight text-white uppercase">
                  {copy.sealLines[0]}
                  <br />
                  {copy.sealLines[1]}
                  <br />
                  {copy.sealLines[2]}
                </span>
              </div>
            </div>

            <p className="text-[#001f3f] text-sm sm:text-base lg:text-lg mt-3 leading-relaxed font-semibold max-w-2xl mx-auto drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)]">
              {copy.subtitle}
            </p>
          </div>

          {/* "SERVICE WÄHLEN" Card Container */}
          <div className="rounded-2xl border border-[#E6E8EC] bg-white/95 backdrop-blur-md p-3.5 sm:p-5 mb-5 shadow-card transition-all text-left">
            <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-slate-100">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#001f3f] tracking-wider uppercase font-heading flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E31E24]"></span> {copy.wizardTitle}
              </h2>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#001f3f] bg-[#F7F9FB] px-2.5 py-1 rounded-full border border-[#CED4DA]">
                <Zap className="w-3.5 h-3.5 text-[#E31E24]" /> {copy.wizardTimeBadge}
              </span>
            </div>

            {/* 2-Column Interactive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-3">
              {copy.wizardCards.map((card, idx) => {
                const Icon = WIZARD_ICONS[card.id];
                const href = getServiceOfferHref(locale, card.id);
                const isOddLastCard = copy.wizardCards.length % 2 === 1 && idx === copy.wizardCards.length - 1;
                return (
                  <Link
                    key={card.id}
                    href={href}
                    className={`w-full h-full min-h-[96px] sm:min-h-[104px] flex items-center justify-between gap-3.5 p-3 sm:p-4 rounded-xl transition-all duration-300 bg-white hover:shadow-md group ${
                      isOddLastCard ? 'sm:col-span-2' : ''
                    } ${
                      card.featured
                        ? 'border border-[#E31E24]/25 hover:bg-[#FFE9EA]/70 hover:border-[#E31E24]'
                        : 'border border-[#E6E8EC] hover:bg-[#F7F9FB] hover:border-[#001f3f]'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-sm ${
                        card.featured
                          ? 'bg-[#FFE9EA] border border-[#E31E24]/25 text-[#E31E24]'
                          : 'bg-[#F7F9FB] border border-[#001f3f]/15 text-[#001f3f]'
                      }`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <p
                          className={`font-bold text-sm sm:text-base text-[#001f3f] leading-tight break-words transition-colors ${
                            card.featured ? 'group-hover:text-[#E31E24]' : ''
                          }`}
                        >
                          {card.title}
                        </p>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider ${
                            card.featured
                              ? 'bg-[#E31E24] text-white'
                              : card.id === 'cleaning'
                              ? 'bg-[#001f3f] text-white'
                              : 'bg-[#F7F9FB] text-[#001f3f] border border-[#CED4DA]'
                          }`}
                        >
                          {card.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#6C757D] leading-snug mt-1">{card.desc}</p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 text-[#CED4DA] group-hover:translate-x-1 transition-all duration-300 ${
                        card.featured ? 'group-hover:text-[#E31E24]' : 'group-hover:text-[#001f3f]'
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Trust Reassurance Box */}
          <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 sm:p-5 flex flex-col gap-3 border border-[#E6E8EC] shadow-soft text-left">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#001f3f] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#001f3f] leading-snug">
                {copy.trustHeadline}
              </p>
            </div>
            <div className="border-t border-slate-100 pt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5A5F66]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#001f3f]" />
                <span className="font-medium">{copy.trustCheck1}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E31E24]" />
                <span className="font-medium">{copy.trustCheck2}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#001f3f]" />
                <span className="font-medium">{copy.trustCheck3}</span>
              </div>
              <a
                onClick={trackWhatsAppClick}
                href="https://wa.me/41782158030"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#001f3f] hover:text-[#E31E24] font-bold text-xs hover:underline ml-auto"
              >
                <MessageCircle className="w-4 h-4 text-[#00AA44]" /> {copy.whatsappQuick}
              </a>
            </div>
          </div>

          {/* Google Rating & Phone Micro-bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-3 py-2 rounded-xl bg-white/85 backdrop-blur-sm border border-[#E6E8EC]/80 text-xs text-[#6C757D]">
            <div className="flex items-center gap-2">
              <div className="flex items-center text-[#FBBC05] gap-0.5">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current opacity-70" />
              </div>
              <span className="font-bold text-[#001f3f]">4.6 / 5.0</span>
              <span className="text-[#CED4DA]">·</span>
              <span className="text-[#6C757D]">42 {copy.ratingCount}</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                onClick={trackPhoneClick}
                href="tel:+41782158030"
                className="text-[#001f3f] hover:text-[#E31E24] font-semibold transition flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#E31E24]" /> +41 78 215 80 30
              </a>
              <span className="text-[#CED4DA]">•</span>
              <span className="flex items-center gap-1 text-[#5A5F66]">
                <MapPin className="w-3.5 h-3.5 text-[#001f3f]" /> {copy.locationLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
