'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Truck,
  Package,
  Trash2,
  Building2,
  Home,
  LayoutGrid,
  UtensilsCrossed,
  Check,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { HomePrototypeCopy, WizardServiceId } from '@/lib/homePrototypeCopy';
import { getServiceOfferHref } from './serviceLinks';

type CatalogFilter = 'all' | 'cleaning' | 'moving' | 'facility';

const SERVICE_CARD_ICONS: Record<WizardServiceId, typeof Package> = {
  cleaning: Sparkles,
  moving: Truck,
  combo: Package,
  window: LayoutGrid,
  gastronomy: UtensilsCrossed,
  disposal: Trash2,
  facility: Building2,
  household: Home,
};

interface ServicesCatalogProps {
  locale: string;
  copy: HomePrototypeCopy['catalog'];
}

export default function ServicesCatalog({ locale, copy }: ServicesCatalogProps) {
  const [filter, setFilter] = useState<CatalogFilter>('all');

  const visibleCards = copy.cards.filter(
    (card) => filter === 'all' || card.category === filter
  );

  const filterTabs: Array<{ id: CatalogFilter; label: string }> = [
    { id: 'all', label: copy.tabs.all },
    { id: 'cleaning', label: copy.tabs.cleaning },
    { id: 'moving', label: copy.tabs.moving },
    { id: 'facility', label: copy.tabs.facility },
  ];

  return (
    <section id="services" className="py-16 bg-white border-b border-[#E6E8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-extrabold text-[#E31E24] uppercase tracking-widest font-heading">
            {copy.eyebrow}
          </span>
          <h2 className="text-3xl font-extrabold text-[#001f3f] font-heading">{copy.title}</h2>
          <p className="text-[#6C757D] text-sm">{copy.subtitle}</p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                filter === tab.id
                  ? 'bg-[#001f3f] text-white shadow-sm'
                  : 'bg-[#F7F9FB] hover:bg-[#E6E8EC] text-[#001f3f]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 6 Core Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCards.map((card) => {
            const Icon = SERVICE_CARD_ICONS[card.id];
            const offerHref = getServiceOfferHref(locale, card.id);
            const isPrimarySolidBtn =
              card.id === 'cleaning' || card.id === 'moving' || card.id === 'combo';

            return (
              <div
                key={card.id}
                className={`group rounded-3xl p-7 shadow-soft hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative ${
                  card.featured
                    ? 'bg-gradient-to-b from-[#FFE9EA]/60 via-white to-white border-2 border-[#E31E24] hover:border-[#B91C1C]'
                    : 'bg-white border border-[#E6E8EC] hover:border-[#001f3f]'
                }`}
              >
                {card.featuredRibbon && (
                  <div className="absolute -top-3 right-6 bg-[#E31E24] text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-wider shadow-sm">
                    {card.featuredRibbon}
                  </div>
                )}

                <div>
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all group-hover:scale-110 ${
                      card.featured
                        ? 'bg-[#001f3f] text-white group-hover:bg-[#E31E24]'
                        : 'bg-[#F7F9FB] text-[#001f3f] group-hover:bg-[#001f3f] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                      card.id === 'cleaning'
                        ? 'bg-[#FFE9EA] text-[#E31E24] border border-[#F8B4B6]'
                        : card.featured
                        ? 'bg-[#001f3f] text-white'
                        : 'bg-[#F7F9FB] text-[#001f3f] border border-[#CED4DA]'
                    }`}
                  >
                    {card.badge}
                  </span>

                  <h3 className="text-xl font-extrabold text-[#001f3f] font-heading mt-2.5 group-hover:text-[#E31E24] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#6C757D] mt-2 leading-relaxed">{card.desc}</p>

                  <ul
                    className={`mt-4 space-y-2 text-xs text-[#5A5F66] border-t pt-3 font-medium ${
                      card.featured ? 'border-slate-200' : 'border-slate-100'
                    }`}
                  >
                    {card.bullets.map((bullet, idx) => (
                      <li key={bullet} className="flex items-center gap-2">
                        {card.featured ? (
                          <CheckCircle2
                            className={`w-3.5 h-3.5 flex-shrink-0 ${
                              idx !== 1 ? 'text-[#E31E24]' : 'text-[#001f3f]'
                            }`}
                          />
                        ) : (
                          <Check
                            className={`w-3.5 h-3.5 flex-shrink-0 ${
                              card.id === 'cleaning' && idx === 0 ? 'text-[#E31E24]' : 'text-[#001f3f]'
                            }`}
                          />
                        )}
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href={offerHref}
                    className={`w-full py-3.5 rounded-xl text-xs transition font-heading flex items-center justify-center gap-2 ${
                      isPrimarySolidBtn
                        ? 'bg-[#E31E24] hover:bg-[#B91C1C] text-white font-bold shadow-sm'
                        : 'border-2 border-[#001f3f] group-hover:border-[#E31E24] group-hover:bg-[#E31E24] group-hover:text-white text-[#001f3f] font-bold'
                    }`}
                  >
                    <span>{card.btnText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href={`/${locale}/${card.seoSlug}`}
                    className="text-[11px] text-center font-semibold text-[#6C757D] hover:text-[#E31E24] hover:underline transition"
                  >
                    {card.seoLinkText}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Individual Inquiry / Contact Us Banner CTA */}
        <div className="mt-8 bg-[#F8F9FA] border border-[#E6E8EC] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-soft">
          <div className="flex items-center gap-4 text-center md:text-left flex-col sm:flex-row">
            <div className="w-14 h-14 bg-white border border-[#E6E8EC] text-[#001f3f] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-subtle">
              <MessageCircle className="w-6 h-6 text-[#E31E24]" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#001f3f] font-heading">
                {copy.individualCta.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#6C757D] mt-1">{copy.individualCta.desc}</p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2 flex-shrink-0 w-full md:w-auto">
            <Link
              href={`/${locale}/contact`}
              className="w-full md:w-auto bg-[#E31E24] hover:bg-[#B91C1C] text-white font-bold px-8 py-3.5 rounded-xl text-sm transition font-heading flex items-center justify-center gap-2 shadow-md hover:shadow-glow-red"
            >
              <span>{copy.individualCta.btnText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="text-xs font-bold text-[#6C757D] hover:text-[#E31E24] transition hover:underline"
            >
              {copy.individualCta.subLinkText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
