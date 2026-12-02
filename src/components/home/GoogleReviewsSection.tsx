import { Star, PenSquare, CheckCircle2 } from 'lucide-react';
import { HomePrototypeCopy } from '@/lib/homePrototypeCopy';

export interface ReviewItem {
  name: string;
  rating: number;
  text: string;
  time?: string;
}

interface GoogleReviewsSectionProps {
  copy: HomePrototypeCopy['reviews'];
  rating: number;
  userRatingsTotal: number;
  reviews: ReviewItem[];
}

export default function GoogleReviewsSection({
  copy,
  rating,
  userRatingsTotal,
  reviews,
}: GoogleReviewsSectionProps) {
  return (
    <section id="google-reviews" className="py-16 bg-[#F7F9FB] border-b border-[#E6E8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Google Reviews Header Card */}
        <div className="bg-white border border-[#E6E8EC] rounded-3xl p-8 sm:p-10 shadow-card mb-10 text-[#001f3f]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <div className="w-20 h-20 bg-[#F8F9FA] rounded-2xl border border-[#E6E8EC] flex items-center justify-center shadow-soft flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                  <span className="text-2xl font-extrabold text-[#001f3f] font-heading">
                    <span className="text-[#4285F4]">G</span>
                    <span className="text-[#EA4335]">o</span>
                    <span className="text-[#FBBC05]">o</span>
                    <span className="text-[#4285F4]">g</span>
                    <span className="text-[#34A853]">l</span>
                    <span className="text-[#EA4335]">e</span> Reviews
                  </span>
                  <span className="bg-[#001f3f] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                    {copy.verifiedBadge}
                  </span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                  <span className="text-3xl font-extrabold text-[#001f3f] font-heading">
                    {rating.toFixed(1)}
                  </span>
                  <div className="flex text-[#FBBC05] gap-0.5">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current opacity-70" />
                  </div>
                  <span className="text-xs text-[#6C757D] font-medium">
                    ({userRatingsTotal} {copy.countNote})
                  </span>
                </div>
                <p className="text-xs text-[#6C757D]">{copy.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://g.page/r/CaR3s0KCpz1O/review"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#E31E24] hover:bg-[#B91C1C] text-white font-bold px-5 py-3 rounded-2xl text-xs transition shadow-md flex items-center gap-2 font-heading whitespace-nowrap"
              >
                <PenSquare className="w-4 h-4 text-white" />
                <span>{copy.writeReviewBtn}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Verified Review Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((review, index) => {
            const initial = review.name.trim().charAt(0).toUpperCase() || 'S';
            const starCount = Math.min(5, Math.max(1, Math.round(review.rating || 5)));
            const tagLabel = copy.cardTags[index] || copy.cardTags[0];

            return (
              <div
                key={`${review.name}-${index}`}
                className="bg-white border border-[#E6E8EC] hover:border-[#001f3f] rounded-3xl p-7 shadow-card transition flex flex-col justify-between text-[#001f3f]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#001f3f] text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {initial}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#001f3f] font-heading">{review.name}</h4>
                        <span className="text-[11px] text-[#6C757D]">
                          {review.time || (index === 0 ? copy.recentVerifiedCustomer : copy.verifiedCustomer)}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[#4285F4]">G</span>
                  </div>

                  <div className="flex text-[#FBBC05] gap-0.5">
                    {Array.from({ length: starCount }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-xs text-[#5A5F66] leading-relaxed italic">&ldquo;{review.text}&rdquo;</p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E6E8EC] flex items-center justify-between text-[11px] text-[#6C757D]">
                  <span className="text-[#001f3f] font-semibold flex items-center gap-1.5">
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${index === 0 ? 'text-[#E31E24]' : 'text-[#001f3f]'}`}
                    />
                    <span>{tagLabel}</span>
                  </span>
                  <span>Google Maps</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
