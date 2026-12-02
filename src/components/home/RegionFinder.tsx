'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, MapPin } from 'lucide-react';
import { HomePrototypeCopy } from '@/lib/homePrototypeCopy';
import { trackPhoneClick } from '@/lib/gtag';
import { getServiceOfferHref } from './serviceLinks';

interface RegionFinderProps {
  locale: string;
  copy: HomePrototypeCopy['regions'];
}

export default function RegionFinder({ locale, copy }: RegionFinderProps) {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();

  const visibleCards = copy.cards.filter(
    (card) =>
      !normalized ||
      card.name.toLowerCase().includes(normalized) ||
      card.desc.toLowerCase().includes(normalized)
  );

  return (
    <section id="regions" className="py-16 bg-[#F7F9FB] border-b border-[#E6E8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-extrabold text-[#E31E24] uppercase tracking-widest font-heading">
            {copy.eyebrow}
          </span>
          <h2 className="text-3xl font-extrabold text-[#001f3f] font-heading">{copy.title}</h2>
          <p className="text-[#6C757D] text-sm">{copy.subtitle}</p>
        </div>

        {/* Search Input */}
        <div className="max-w-md mx-auto mb-8 relative">
          <Search className="w-4 h-4 absolute left-4 top-3.5 text-[#6C757D]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchPlaceholder}
            className="w-full border border-[#CED4DA] rounded-2xl pl-10 pr-4 py-3 text-xs font-medium text-[#001f3f] bg-white focus:ring-2 focus:ring-[#001f3f] focus:outline-none shadow-soft"
          />
        </div>

        {/* Cantons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {visibleCards.map((card) => (
            <Link
              key={card.name}
              href={getServiceOfferHref(locale, 'combo', { location: card.queryCity })}
              className="bg-white border border-[#E6E8EC] hover:border-[#001f3f] p-4 rounded-2xl shadow-soft transition group block"
            >
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="font-bold text-[#001f3f] text-xs font-heading group-hover:text-[#E31E24] transition">
                  {card.name}
                </h4>
                <MapPin
                  className={`w-3.5 h-3.5 flex-shrink-0 ${
                    card.highlight ? 'text-[#E31E24]' : 'text-[#001f3f]'
                  }`}
                />
              </div>
              <p className="text-[10px] text-[#6C757D]">{card.desc}</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-6">
          <p className="text-xs text-[#6C757D]">
            {copy.fallbackPrefix}{' '}
            <a
              onClick={trackPhoneClick}
              href="tel:+41782158030"
              className="text-[#E31E24] font-bold hover:underline"
            >
              {copy.fallbackLink}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
