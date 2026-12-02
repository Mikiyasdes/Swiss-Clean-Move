import { Award, Tag, Truck, ShieldCheck } from 'lucide-react';
import { HomePrototypeCopy } from '@/lib/homePrototypeCopy';

const PILLAR_ICONS = [Award, Tag, Truck, ShieldCheck];

export default function TrustStrip({ pillars }: { pillars: HomePrototypeCopy['trustStrip'] }) {
  return (
    <section className="bg-white border-b border-[#E6E8EC] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || ShieldCheck;
            return (
              <div key={pillar.title} className="space-y-1">
                <div
                  className={`w-10 h-10 bg-[#F7F9FB] rounded-xl flex items-center justify-center mx-auto mb-2 ${
                    idx === 0 ? 'text-[#E31E24]' : 'text-[#001f3f]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-[#001f3f] font-heading">{pillar.title}</h3>
                <p className="text-xs text-[#6C757D]">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
