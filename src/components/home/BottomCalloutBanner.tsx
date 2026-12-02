'use client';

import Link from 'next/link';
import { Zap, Calculator, Phone, MessageCircle } from 'lucide-react';
import { HomePrototypeCopy } from '@/lib/homePrototypeCopy';
import { trackPhoneClick } from '@/lib/gtag';

interface BottomCalloutBannerProps {
  locale: string;
  copy: HomePrototypeCopy['bottomBanner'];
}

export default function BottomCalloutBanner({ locale, copy }: BottomCalloutBannerProps) {
  const scrollToFunnel = () => {
    const el = document.getElementById('quote-funnel') || document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-gradient-to-b from-[#F8F9FA] to-[#F7F9FB] border-t border-b border-[#E6E8EC] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-white text-[#001f3f] text-xs font-bold px-3.5 py-1.5 rounded-full border border-[#CED4DA] shadow-subtle">
              <Zap className="w-3.5 h-3.5 text-[#E31E24]" /> {copy.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001f3f] font-heading leading-tight">
              {copy.title}
            </h2>
            <p className="text-[#5A5F66] text-xs sm:text-sm">{copy.subtitle}</p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={scrollToFunnel}
              className="w-full sm:w-auto bg-[#E31E24] hover:bg-[#B91C1C] text-white font-extrabold px-7 py-4 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 text-sm font-heading flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Calculator className="w-4 h-4" /> {copy.calcBtn}
            </button>
            <a
              onClick={trackPhoneClick}
              href="tel:+41782158030"
              className="w-full sm:w-auto bg-white hover:bg-[#F8F9FA] text-[#001f3f] border border-[#CED4DA] font-bold px-6 py-4 rounded-2xl transition text-sm flex items-center justify-center gap-2 shadow-subtle hover:border-[#001f3f] whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#E31E24]" /> +41 78 215 80 30
            </a>
            <Link
              href={`/${locale}/contact`}
              className="w-full sm:w-auto bg-[#001f3f] hover:bg-[#003366] text-white font-bold px-6 py-4 rounded-2xl transition text-sm font-heading flex items-center justify-center gap-2 shadow-sm whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-white" /> {copy.contactBtn}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
