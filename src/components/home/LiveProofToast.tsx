'use client';

import { useState, useEffect } from 'react';
import { Bell, X } from 'lucide-react';
import { HomePrototypeCopy } from '@/lib/homePrototypeCopy';

export default function LiveProofToast({ copy }: { copy: HomePrototypeCopy['liveToast'] }) {
  const [dismissed, setDismissed] = useState(false);
  const [idx, setIdx] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (dismissed || copy.items.length <= 1) return;

    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setFading(true);
      fadeTimer = setTimeout(() => {
        setIdx((prev) => (prev + 1) % copy.items.length);
        setFading(false);
      }, 350);
    }, 7500);

    return () => {
      clearInterval(interval);
      if (fadeTimer) clearTimeout(fadeTimer);
    };
  }, [dismissed, copy.items.length]);

  if (dismissed || copy.items.length === 0) return null;

  const current = copy.items[idx % copy.items.length];

  return (
    <div
      className={`fixed bottom-20 md:bottom-6 left-4 sm:left-6 z-40 bg-white/95 backdrop-blur-md border border-[#CED4DA] rounded-2xl p-3.5 shadow-2xl max-w-sm transition-all duration-500 flex items-center gap-3 ${
        fading ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="w-10 h-10 rounded-xl bg-[#FFE9EA] text-[#E31E24] flex items-center justify-center flex-shrink-0 shadow-subtle">
        <Bell className="w-4 h-4 text-[#E31E24]" />
      </div>
      <div className="flex-grow min-w-0 pr-2">
        <div className="flex items-center gap-1.5 text-[10px] text-[#6C757D] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E31E24] animate-pulse"></span>
          <span>{current.time}</span>
          <span>•</span>
          <span className="text-[#001f3f] font-bold truncate">{current.city}</span>
        </div>
        <div className="text-xs font-bold text-[#001f3f] truncate">{current.msg}</div>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="text-slate-400 hover:text-slate-600 p-1 flex-shrink-0"
        aria-label={copy.dismissLabel}
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
