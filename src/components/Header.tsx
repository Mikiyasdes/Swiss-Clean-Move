'use client';

import { trackPhoneClick, trackWhatsAppClick } from '@/lib/gtag';

import { useState, useMemo, useCallback } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Menu, X, Phone, Globe, Shield, Star, MessageCircle, Plus } from 'lucide-react';

function LocaleFlag({ code }: { code: 'de' | 'fr' | 'it' | 'en' }) {
  if (code === 'de') {
    return (
      <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] flex-shrink-0 ring-1 ring-black/10" aria-hidden="true">
        <rect width="24" height="5.34" y="0" fill="#111111" />
        <rect width="24" height="5.34" y="5.33" fill="#DD0000" />
        <rect width="24" height="5.34" y="10.66" fill="#FFCE00" />
      </svg>
    );
  }
  if (code === 'fr') {
    return (
      <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] flex-shrink-0 ring-1 ring-black/10" aria-hidden="true">
        <rect width="8" height="16" x="0" fill="#0055A4" />
        <rect width="8" height="16" x="8" fill="#FFFFFF" />
        <rect width="8" height="16" x="16" fill="#EF4135" />
      </svg>
    );
  }
  if (code === 'it') {
    return (
      <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] flex-shrink-0 ring-1 ring-black/10" aria-hidden="true">
        <rect width="8" height="16" x="0" fill="#009246" />
        <rect width="8" height="16" x="8" fill="#FFFFFF" />
        <rect width="8" height="16" x="16" fill="#CE2B37" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] flex-shrink-0 ring-1 ring-black/10" aria-hidden="true">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.8" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.8" />
    </svg>
  );
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const topBarCopy = useMemo(() => {
    switch (locale) {
      case 'fr':
        return {
          nationwide: 'Actif dans toute la Suisse',
          reviewsText: '(42 avis Google vérifiés)',
          qualityStrong: 'Qualité de travail certifiée',
          qualityTail: '& remise soignée',
          contactBtn: 'Nous contacter',
        };
      case 'it':
        return {
          nationwide: 'Attivi in tutta la Svizzera',
          reviewsText: '(42 recensioni Google verificate)',
          qualityStrong: 'Qualità certificata',
          qualityTail: '& consegna accurata',
          contactBtn: 'Contattaci',
        };
      case 'en':
        return {
          nationwide: 'Active across Switzerland',
          reviewsText: '(42 verified Google reviews)',
          qualityStrong: 'Certified Swiss quality',
          qualityTail: '& careful handover',
          contactBtn: 'Contact us',
        };
      case 'de':
      default:
        return {
          nationwide: 'Schweizweit im Einsatz',
          reviewsText: '(42 verifizierte Google Bewertungen)',
          qualityStrong: 'Geprüfte Arbeitsqualität',
          qualityTail: '& sorgfältige Übergabe',
          contactBtn: 'Kontaktieren',
        };
    }
  }, [locale]);

  const navigation = useMemo(() => [
    { name: t('navigation.home'), href: `/${locale}`, isOffer: false },
    { name: t('navigation.about'), href: `/${locale}/about`, isOffer: false },
    { name: t('navigation.services'), href: `/${locale}/services`, isOffer: false },
    { name: t('navigation.regions'), href: `/${locale}/regions`, isOffer: false },
    { name: t('navigation.pricing'), href: `/${locale}/pricing`, isOffer: false },
    { name: t('navigation.gallery'), href: `/${locale}/gallery`, isOffer: false },
    { name: t('navigation.faq'), href: `/${locale}/faq`, isOffer: false },
    { name: t('navigation.freeOffer'), href: `/${locale}/free-offer`, isOffer: true },
  ], [locale, t]);

  const switchLocale = useCallback((newLocale: string) => {
    const segments = pathname.split('/').filter(Boolean);
    const hasLocalePrefix = segments.length > 0 && ['de', 'fr', 'en', 'it', 'nl'].includes(segments[0]);
    const rest = hasLocalePrefix ? segments.slice(1).join('/') : segments.join('/');
    const target = rest ? `/${newLocale}/${rest}` : `/${newLocale}`;

    router.push(target);
  }, [pathname, router]);

  return (
    <>
      {/* 1. HIGH-TRUST TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#001f3f] text-white text-xs py-2.5 px-4 border-b border-[#00162E]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-3">
          {/* Left: Swiss Presence & Google Trust Badges */}
          <div className="flex items-center flex-wrap gap-3 sm:gap-5">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <span className="w-4 h-4 bg-[#E31E24] text-white rounded-sm flex items-center justify-center shadow-subtle">
                <Plus className="w-3 h-3 stroke-[3]" />
              </span>
              {topBarCopy.nationwide}
            </span>
            <span className="hidden sm:inline text-white/25">|</span>

            <Link href={`/${locale}#google-reviews`} className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition">
              <div className="flex items-center text-[#FBBC05] gap-0.5">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current opacity-70" />
              </div>
              <span className="font-bold text-white">4.6</span>
              <span className="text-slate-300 hidden xs:inline">{topBarCopy.reviewsText}</span>
            </Link>

            <span className="hidden md:inline text-white/25">|</span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-200">
              <Shield className="w-3.5 h-3.5 text-[#E31E24]" />
              <strong className="text-white">{topBarCopy.qualityStrong}</strong> {topBarCopy.qualityTail}
            </span>
          </div>

          {/* Right: Direct Phone Hotline & Language Switch */}
          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <a
              onClick={trackPhoneClick}
              href="tel:+41782158030"
              className="inline-flex items-center gap-2 font-bold text-white bg-white/10 hover:bg-[#E31E24] px-3 py-1 rounded-full border border-white/20 transition"
            >
              <span className="w-2 h-2 rounded-full bg-[#E31E24] animate-pulse"></span>
              <Phone className="w-3 h-3 text-white" />
              <span>+41 78 215 80 30</span>
            </a>
            <span className="hidden sm:inline text-white/25">|</span>
            <div className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold">
              {(['de', 'fr', 'it', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => switchLocale(code)}
                  className={`px-1.5 py-0.5 rounded uppercase transition ${
                    locale === code
                      ? 'text-white bg-[#E31E24]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. STICKY MODERN LIGHT HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-t-[3px] border-t-[#E31E24] border-b border-[#E6E8EC] shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href={`/${locale}`} className="flex items-center group py-1 flex-shrink-0" prefetch={true}>
            <img
              src="/images/logo.svg"
              alt="SwissCleanMove Logo"
              className="h-12 sm:h-14 md:h-[60px] w-auto object-contain hover:opacity-95 transition-opacity"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-3.5 text-[11px] xl:text-xs 2xl:text-[13px] font-semibold text-[#001f3f] whitespace-nowrap">
            {navigation.map((item) => {
              const normalizedPath = pathname.replace(/\/+$/, '') || '/';
              const isActive = normalizedPath === item.href;
              if (item.isOffer) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={true}
                    className="hover:text-[#B91C1C] transition flex items-center gap-1.5 text-[#E31E24] font-bold"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E31E24]"></span>
                    <span>{item.name}</span>
                  </Link>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  className={`relative py-1 transition ${
                    isActive
                      ? 'text-[#E31E24] font-bold'
                      : 'text-[#001f3f] hover:text-[#E31E24]'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions Right (Desktop & Tablet) + Mobile Toggle */}
          <div className="flex items-center gap-2 xl:gap-3 flex-shrink-0">
            <a
              onClick={trackWhatsAppClick}
              href="https://wa.me/41782158030"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#F7F9FB] hover:bg-[#E6E8EC] text-[#001f3f] border border-[#CED4DA] font-bold px-3 py-2 rounded-xl text-xs transition whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#00AA44]" /> WhatsApp
            </a>
            <Link
              href={`/${locale}/contact`}
              prefetch={true}
              className="hidden sm:inline-flex bg-[#E31E24] hover:bg-[#B91C1C] text-white font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-glow-red transition-all duration-200 items-center gap-1.5 text-xs xl:text-sm font-heading whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{topBarCopy.contactBtn}</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-xl bg-[#F7F9FB] hover:bg-[#E6E8EC] text-[#001f3f] transition border border-[#CED4DA]"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 px-4 border-t border-[#E6E8EC] bg-white shadow-card">
            <nav className="flex flex-col space-y-1 max-w-7xl mx-auto">
              {navigation.map((item) => {
                const normalizedPath = pathname.replace(/\/+$/, '') || '/';
                const isActive = normalizedPath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={true}
                    onClick={() => setIsMenuOpen(false)}
                    className={`py-2.5 px-3.5 rounded-xl font-semibold text-sm transition flex items-center gap-2 ${
                      item.isOffer
                        ? 'text-[#E31E24] bg-[#FFE9EA]/60 font-bold'
                        : isActive
                        ? 'text-[#E31E24] bg-[#F7F9FB] font-bold'
                        : 'text-[#001f3f] hover:bg-[#F7F9FB]'
                    }`}
                  >
                    {item.isOffer && <span className="w-2 h-2 rounded-full bg-[#E31E24]"></span>}
                    <span>{item.name}</span>
                  </Link>
                );
              })}

              {/* Mobile Language Switcher */}
              <div className="py-3 px-2 mt-2 border-t border-[#E6E8EC]">
                <div className="flex items-center mb-2">
                  <Globe className="w-4 h-4 text-[#6C757D] mr-2" />
                  <span className="text-xs font-bold text-[#001f3f] uppercase">{t('navigation.language')}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 bg-[#F7F9FB] rounded-xl p-1 border border-[#E6E8EC]">
                  {(['de', 'fr', 'it', 'en'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        switchLocale(code);
                        setIsMenuOpen(false);
                      }}
                      className={`py-2 text-xs font-bold rounded-lg uppercase transition flex items-center justify-center gap-1.5 ${
                        locale === code
                          ? 'bg-[#E31E24] text-white shadow-sm'
                          : 'text-[#001f3f] hover:bg-white'
                      }`}
                    >
                      <LocaleFlag code={code} />
                      <span>{code}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Direct CTAs */}
              <div className="flex flex-col gap-2 pt-3 border-t border-[#E6E8EC]">
                <Link
                  href={`/${locale}/contact`}
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full bg-[#E31E24] hover:bg-[#B91C1C] text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{topBarCopy.contactBtn}</span>
                </Link>
                <a
                  onClick={trackPhoneClick}
                  href="tel:+41782158030"
                  className="w-full bg-[#F7F9FB] border border-[#CED4DA] text-[#001f3f] font-bold py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#E31E24]" />
                  <span>+41 78 215 80 30</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
