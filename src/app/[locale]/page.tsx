'use client';

import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import HomeHero from '@/components/home/HomeHero';
import TrustStrip from '@/components/home/TrustStrip';
import GoogleReviewsSection, { ReviewItem } from '@/components/home/GoogleReviewsSection';
import ServicesCatalog from '@/components/home/ServicesCatalog';
import RichtpreisCalculator from '@/components/home/RichtpreisCalculator';
import RegionFinder from '@/components/home/RegionFinder';
import BottomCalloutBanner from '@/components/home/BottomCalloutBanner';
import LiveProofToast from '@/components/home/LiveProofToast';
import { HOME_PROTOTYPE_COPY, SupportedLocale } from '@/lib/homePrototypeCopy';

function getFallbackReviews(locale: SupportedLocale): ReviewItem[] {
  if (locale === 'fr') {
    return [
      {
        name: 'Nazret Bahram',
        rating: 5,
        text: "Excellente expérience avec SwissCleanMove. Communication rapide, équipe ponctuelle et travail très soigné. L'appartement a été parfaitement nettoyé avec garantie de remise des clés. Merci beaucoup à toute l'équipe.",
      },
      {
        name: 'Boran Aris',
        rating: 5,
        text: 'Rien à dire le boulot est impeccables, je recommande à 100%.',
      },
      {
        name: 'Pedro All',
        rating: 5,
        text: "Service de nettoyage parfait en cas de déménagement, impeccable tout est propre, l'équipe est très aimable et professionnel je n'hésiterai pas à rappeler. Merci beaucoup",
      },
    ];
  }
  if (locale === 'it') {
    return [
      {
        name: 'Nazret Bahram',
        rating: 5,
        text: 'Ottima esperienza con SwissCleanMove. Comunicazione rapida, squadra puntuale e lavoro molto accurato. Appartamento pulito alla perfezione con garanzia di consegna.',
      },
      {
        name: 'Boran Aris',
        rating: 5,
        text: 'Lavoro impeccabile, consiglio al 100%.',
      },
      {
        name: 'Pedro All',
        rating: 5,
        text: 'Servizio di pulizia perfetto per il trasloco, squadra molto gentile e professionale. Li richiamerò sicuramente!',
      },
    ];
  }
  if (locale === 'en') {
    return [
      {
        name: 'Nazret Bahram',
        rating: 5,
        text: 'Excellent experience with SwissCleanMove. Fast communication, punctual team, and very thorough work. The apartment was perfectly cleaned with key handover guarantee. Thank you very much to the whole team.',
      },
      {
        name: 'Boran Aris',
        rating: 5,
        text: 'Nothing to say, the work is impeccable. I recommend 100%.',
      },
      {
        name: 'Pedro All',
        rating: 5,
        text: "Perfect cleaning service for moving, impeccable — everything is clean. The team is very friendly and professional. I won't hesitate to call again. Thank you very much!",
      },
    ];
  }
  return [
    {
      name: 'Nazret Bahram',
      rating: 5,
      text: 'Ausgezeichnete Erfahrung mit SwissCleanMove. Schnelle Kommunikation, pünktliches Team und sehr sorgfältige Arbeit. Die Wohnung wurde perfekt gereinigt mit Schlüsselübergabe-Garantie. Vielen Dank an das gesamte Team.',
    },
    {
      name: 'Boran Aris',
      rating: 5,
      text: 'Nichts zu beanstanden, die Arbeit ist einwandfrei. Ich empfehle zu 100%.',
    },
    {
      name: 'Pedro All',
      rating: 5,
      text: 'Perfekter Reinigungsservice beim Umzug, tadellos — alles ist sauber. Das Team ist sehr freundlich und professionell. Ich werde nicht zögern, wieder anzurufen. Vielen Dank!',
    },
  ];
}

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const currentLocale: SupportedLocale =
    locale === 'fr' || locale === 'en' || locale === 'it' ? locale : 'de';

  const copy = HOME_PROTOTYPE_COPY[currentLocale];

  const [reviewsData, setReviewsData] = useState<{
    rating: number;
    userRatingsTotal: number;
    reviews: ReviewItem[];
  }>({
    rating: 4.6,
    userRatingsTotal: 42,
    reviews: getFallbackReviews(currentLocale),
  });

  useEffect(() => {
    let isMounted = true;
    setReviewsData((prev) => ({
      ...prev,
      reviews: getFallbackReviews(currentLocale),
    }));

    fetch(`/api/google-reviews?locale=${currentLocale}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isMounted && data && Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviewsData({
            rating: typeof data.rating === 'number' ? data.rating : 4.6,
            userRatingsTotal: typeof data.userRatingsTotal === 'number' ? data.userRatingsTotal : 42,
            reviews: data.reviews,
          });
        }
      })
      .catch((err) => {
        console.warn('[GoogleReviews] Could not fetch dynamic reviews, using verified fallback:', err);
      });
    return () => {
      isMounted = false;
    };
  }, [currentLocale]);

  return (
    <Layout>
      <HomeHero locale={currentLocale} copy={copy.hero} />
      <TrustStrip pillars={copy.trustStrip} />
      <GoogleReviewsSection
        copy={copy.reviews}
        rating={reviewsData.rating}
        userRatingsTotal={reviewsData.userRatingsTotal}
        reviews={reviewsData.reviews}
      />
      <ServicesCatalog locale={currentLocale} copy={copy.catalog} />
      <RichtpreisCalculator locale={currentLocale} copy={copy.calculator} />
      <RegionFinder locale={currentLocale} copy={copy.regions} />
      <BottomCalloutBanner locale={currentLocale} copy={copy.bottomBanner} />
      <LiveProofToast copy={copy.liveToast} />
    </Layout>
  );
}
