'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import {
  CalcCategoryId,
  HomePrototypeCopy,
  WizardServiceId,
} from '@/lib/homePrototypeCopy';
import { getServiceOfferHref } from './serviceLinks';

interface CalcNumericConfig {
  funnelService: WizardServiceId;
  s1: { min: number; max: number; step: number; val: number };
  s2: { min: number; max: number; step: number; val: number };
  opt1Checked: boolean;
  opt2Checked: boolean;
}

const CALC_NUMERIC_CONFIGS: Record<CalcCategoryId, CalcNumericConfig> = {
  reinigung: {
    funnelService: 'cleaning',
    s1: { min: 1, max: 6, step: 0.5, val: 3.5 },
    s2: { min: 30, max: 220, step: 5, val: 85 },
    opt1Checked: true,
    opt2Checked: true,
  },
  umzug: {
    funnelService: 'moving',
    s1: { min: 1, max: 6, step: 0.5, val: 3.5 },
    s2: { min: 30, max: 220, step: 5, val: 85 },
    opt1Checked: true,
    opt2Checked: false,
  },
  kombi: {
    funnelService: 'combo',
    s1: { min: 1, max: 6, step: 0.5, val: 3.5 },
    s2: { min: 30, max: 220, step: 5, val: 85 },
    opt1Checked: true,
    opt2Checked: true,
  },
  entsorgung: {
    funnelService: 'disposal',
    s1: { min: 1, max: 20, step: 1, val: 4 },
    s2: { min: 0, max: 6, step: 1, val: 1 },
    opt1Checked: true,
    opt2Checked: true,
  },
  hauswartung: {
    funnelService: 'facility',
    s1: { min: 2, max: 24, step: 1, val: 6 },
    s2: { min: 1, max: 8, step: 1, val: 4 },
    opt1Checked: false,
    opt2Checked: false,
  },
  haushalt: {
    funnelService: 'household',
    s1: { min: 3, max: 8, step: 0.5, val: 3 },
    s2: { min: 1, max: 4, step: 1, val: 4 },
    opt1Checked: false,
    opt2Checked: false,
  },
};

const CATEGORY_ORDER: CalcCategoryId[] = [
  'reinigung',
  'umzug',
  'kombi',
  'entsorgung',
  'hauswartung',
  'haushalt',
];

function formatSwissChf(num: number): string {
  return Math.round(num)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '’');
}

function computeCleanBasePrice(rooms: number, area: number, hasLift: boolean, hasBalcony: boolean): number {
  const roomPriceTable: Record<number, number> = {
    1: 450,
    1.5: 550,
    2: 600,
    2.5: 650,
    3: 750,
    3.5: 850,
    4: 950,
    4.5: 1050,
    5: 1150,
    5.5: 1250,
    6: 1490,
  };
  let price = roomPriceTable[rooms] || 450 + (rooms - 1) * 200;
  const expectedArea = rooms * 28;
  if (area > expectedArea) {
    price += Math.round((area - expectedArea) * 3);
  }
  if (!hasBalcony) price -= 50;
  if (!hasLift) price += 40;
  return Math.max(400, price);
}

function computeMoveBasePrice(rooms: number, area: number, hasLift: boolean, hasAssembly: boolean): number {
  let price = 490;
  if (rooms <= 1.5) price = 490;
  else if (rooms <= 2.5) price = 790;
  else if (rooms <= 3.5) price = 1090;
  else if (rooms <= 4.5) price = 1490;
  else if (rooms <= 5.5) price = 1890;
  else price = 2290;

  const expectedArea = rooms * 30;
  if (area > expectedArea) {
    price += Math.round((area - expectedArea) * 4);
  }
  if (!hasLift) price += 120;
  if (hasAssembly) price += 180;
  return price;
}

function formatFloorLabel(floor: number, locale: string, copy: HomePrototypeCopy['calculator']): string {
  if (floor === 0) return copy.groundFloor;
  if (locale === 'fr') return floor === 1 ? '1er étage' : `${floor}e étage`;
  if (locale === 'en') {
    const suffix = floor === 1 ? 'st' : floor === 2 ? 'nd' : floor === 3 ? 'rd' : 'th';
    return `${floor}${suffix} Floor`;
  }
  return `${floor}${copy.floorSuffix}`;
}

interface RichtpreisCalculatorProps {
  locale: string;
  copy: HomePrototypeCopy['calculator'];
}

export default function RichtpreisCalculator({ locale, copy }: RichtpreisCalculatorProps) {
  const [category, setCategory] = useState<CalcCategoryId>('reinigung');
  const [v1, setV1] = useState<number>(CALC_NUMERIC_CONFIGS.reinigung.s1.val);
  const [v2, setV2] = useState<number>(CALC_NUMERIC_CONFIGS.reinigung.s2.val);
  const [opt1, setOpt1] = useState<boolean>(CALC_NUMERIC_CONFIGS.reinigung.opt1Checked);
  const [opt2, setOpt2] = useState<boolean>(CALC_NUMERIC_CONFIGS.reinigung.opt2Checked);

  const numCfg = CALC_NUMERIC_CONFIGS[category];
  const catCopy = copy.categories[category];

  const handleSelectCategory = (nextCat: CalcCategoryId) => {
    const nextNum = CALC_NUMERIC_CONFIGS[nextCat];
    setCategory(nextCat);
    setV1(nextNum.s1.val);
    setV2(nextNum.s2.val);
    setOpt1(nextNum.opt1Checked);
    setOpt2(nextNum.opt2Checked);
  };

  const { s1Label, s2Label, priceText, savingNote } = useMemo(() => {
    let lbl1 = '';
    let lbl2 = '';
    let priceStr = '';
    let noteStr = '';

    if (category === 'reinigung') {
      lbl1 = `${v1} ${copy.roomUnit}`;
      lbl2 = `${v2} ${copy.sqmUnit}`;
      const price = computeCleanBasePrice(v1, v2, opt1, opt2);
      priceStr = `CHF ${formatSwissChf(price)}.–`;
      noteStr = copy.notes.reinigung;
    } else if (category === 'umzug') {
      lbl1 = `${v1} ${copy.roomUnit}`;
      lbl2 = `${v2} ${copy.sqmUnit}`;
      const price = computeMoveBasePrice(v1, v2, opt1, opt2);
      priceStr = `CHF ${formatSwissChf(price)}.–`;
      noteStr = copy.notes.umzug;
    } else if (category === 'kombi') {
      lbl1 = `${v1} ${copy.roomUnit}`;
      lbl2 = `${v2} ${copy.sqmUnit}`;
      const cleanP = computeCleanBasePrice(v1, v2, opt1, opt2);
      const moveP = computeMoveBasePrice(v1, v2, opt1, false);
      const combined = cleanP + moveP;
      const price = Math.round((combined * 0.8) / 10) * 10;
      const saved = combined - price;
      priceStr = `CHF ${formatSwissChf(price)}.–`;
      noteStr = `${copy.notes.kombiPrefix}${formatSwissChf(saved)}.–`;
    } else if (category === 'entsorgung') {
      lbl1 = `${v1} ${copy.cubicUnit}`;
      lbl2 = formatFloorLabel(v2, locale, copy);
      let base = 180;
      if (v1 <= 2) base = 180 + (v1 - 1) * 70;
      else if (v1 <= 5) base = 390 + (v1 - 3) * 90;
      else if (v1 <= 10) base = 790 + (v1 - 6) * 95;
      else base = 1490 + (v1 - 11) * 55;
      if (!opt1 && v2 > 0) base += v2 * 25;
      if (opt2) base += 50;
      priceStr = `CHF ${formatSwissChf(base)}.–`;
      noteStr = copy.notes.entsorgung;
    } else if (category === 'hauswartung') {
      lbl1 = `${v1} ${copy.unitsLabel}`;
      lbl2 = `${v2}${copy.perMonthSuffix}`;
      let baseMonthly = 450;
      if (v1 <= 6) baseMonthly = 250 + v1 * (200 / 6);
      else if (v1 <= 15) baseMonthly = 450 + (v1 - 6) * 45;
      else baseMonthly = 855 + (v1 - 15) * 40;
      const freqFactor = 0.55 + v2 * 0.1125;
      let totalMonthly = baseMonthly * freqFactor;
      if (opt1) totalMonthly += 140;
      if (opt2) totalMonthly += 120;
      totalMonthly = Math.round(totalMonthly / 10) * 10;
      priceStr = `CHF ${formatSwissChf(totalMonthly)}.–${copy.monthSuffix}`;
      noteStr = copy.notes.hauswartung;
    } else {
      lbl1 = `${v1} ${copy.hoursUnit}`;
      lbl2 = copy.freqLabels[v2] || `${v2}${copy.perMonthSuffix}`;
      const hourlyRate = v2 >= 4 ? 42 : v2 >= 2 ? 45 : 48;
      const extraHours = (opt1 ? 1 : 0) + (opt2 ? 1 : 0);
      const visitPrice = Math.max(120, Math.round((v1 + extraHours) * hourlyRate));
      priceStr = `CHF ${formatSwissChf(visitPrice)}.–${copy.visitSuffix}`;
      noteStr = `${copy.notes.haushaltRatePrefix}${hourlyRate}${copy.notes.haushaltRateSuffix}`;
    }

    return { s1Label: lbl1, s2Label: lbl2, priceText: priceStr, savingNote: noteStr };
  }, [category, v1, v2, opt1, opt2, copy, locale]);

  const offerHref = getServiceOfferHref(locale, numCfg.funnelService, { val1: v1, val2: v2 });

  return (
    <section id="calculator" className="py-16 bg-[#F7F9FB] border-b border-[#E6E8EC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-extrabold text-[#E31E24] uppercase tracking-widest font-heading">
            {copy.eyebrow}
          </span>
          <h2 className="text-3xl font-extrabold text-[#001f3f] font-heading">{copy.title}</h2>
          <p className="text-[#6C757D] text-sm">{copy.subtitle}</p>
        </div>

        <div className="bg-white border border-[#E6E8EC] rounded-3xl p-6 sm:p-10 shadow-card grid md:grid-cols-12 gap-8 items-center">
          {/* Controls Left */}
          <div className="md:col-span-7 space-y-6">
            {/* Category Switcher (All 6 Services) */}
            <div>
              <label className="block text-xs font-bold text-[#001f3f] uppercase tracking-wider mb-2 font-heading">
                {copy.typeLabel}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {CATEGORY_ORDER.map((id) => {
                  const active = category === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectCategory(id)}
                      className={`py-2.5 px-3 rounded-xl text-xs border-2 font-heading transition ${
                        active
                          ? 'border-[#001f3f] bg-[#001f3f] text-white font-extrabold'
                          : 'border-[#E6E8EC] text-[#5A5F66] hover:border-[#001f3f] font-bold'
                      }`}
                    >
                      {copy.categories[id].tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Slider 1 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor="calcRoomRange"
                  className="text-xs font-bold text-[#001f3f] uppercase tracking-wider font-heading"
                >
                  {catCopy.s1Title}
                </label>
                <span className="text-sm font-extrabold text-[#001f3f] font-heading">{s1Label}</span>
              </div>
              <input
                id="calcRoomRange"
                type="range"
                min={numCfg.s1.min}
                max={numCfg.s1.max}
                step={numCfg.s1.step}
                value={v1}
                onChange={(e) => setV1(parseFloat(e.target.value))}
                className="range-slider w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
                {catCopy.s1Ticks.map((tick) => (
                  <span key={tick}>{tick}</span>
                ))}
              </div>
            </div>

            {/* Dynamic Slider 2 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor="calcAreaRange"
                  className="text-xs font-bold text-[#001f3f] uppercase tracking-wider font-heading"
                >
                  {catCopy.s2Title}
                </label>
                <span className="text-sm font-extrabold text-[#001f3f] font-heading">{s2Label}</span>
              </div>
              <input
                id="calcAreaRange"
                type="range"
                min={numCfg.s2.min}
                max={numCfg.s2.max}
                step={numCfg.s2.step}
                value={v2}
                onChange={(e) => setV2(parseFloat(e.target.value))}
                className="range-slider w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
                {catCopy.s2Ticks.map((tick) => (
                  <span key={tick}>{tick}</span>
                ))}
              </div>
            </div>

            {/* Dynamic Optional Checkboxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="flex items-center gap-2.5 border border-slate-200 bg-slate-50 hover:bg-slate-100 p-3 rounded-xl font-medium cursor-pointer transition text-[#001f3f]">
                <input
                  type="checkbox"
                  checked={opt1}
                  onChange={(e) => setOpt1(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#001f3f]"
                />
                <span>{catCopy.opt1Label}</span>
              </label>
              <label className="flex items-center gap-2.5 border border-slate-200 bg-slate-50 hover:bg-slate-100 p-3 rounded-xl font-medium cursor-pointer transition text-[#001f3f]">
                <input
                  type="checkbox"
                  checked={opt2}
                  onChange={(e) => setOpt2(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#001f3f]"
                />
                <span>{catCopy.opt2Label}</span>
              </label>
            </div>
          </div>

          {/* Output Card Right */}
          <div className="md:col-span-5 bg-[#001f3f] text-white p-7 sm:p-8 rounded-3xl text-center space-y-4 shadow-floating relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-[#E31E24]/20 rounded-full blur-2xl pointer-events-none"></div>

            <span className="inline-block bg-white/10 text-slate-200 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              {copy.rightBadge}
            </span>

            <div className="space-y-1">
              <div className="text-xs uppercase font-bold text-slate-300">{catCopy.unitLabel}</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                {priceText}
              </div>
              <div className="text-[11px] text-slate-200 font-semibold">{savingNote}</div>
            </div>

            <div className="border-t border-white/15 pt-4 space-y-2 text-[11px] text-slate-200 text-left">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#E31E24] flex-shrink-0" />
                <span>{copy.check1}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#E31E24] flex-shrink-0" />
                <span>{copy.check2}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#E31E24] flex-shrink-0" />
                <span>{copy.check3}</span>
              </div>
            </div>

            <Link
              href={offerHref}
              className="block w-full bg-[#E31E24] hover:bg-[#B91C1C] text-white font-extrabold py-4 px-4 rounded-2xl shadow-lg hover:shadow-glow-red transition text-xs sm:text-sm font-heading"
            >
              {copy.ctaBtn}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
