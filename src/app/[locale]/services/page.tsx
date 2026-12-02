import TrackedPhoneLink from '@/components/TrackedPhoneLink';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Layout from '@/components/Layout';
import PriceCalculator from '@/components/PriceCalculator';
import SwissHero from '@/components/SwissHero';
import {
  Home as HomeIcon,
  Building2,
  UtensilsCrossed,
  Briefcase,
  Wrench,
  Trash2,
  Truck,
  Package,
  Sparkles,
  LayoutGrid,
  HeartPulse,
  Hammer,
  Store,
  CheckCircle,
  Clock,
  Calendar,
  Shield,
  Star,
  ArrowRight,
} from 'lucide-react';

export default function ServicesPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations();

  const services = [
    {
      id: 'houseCleaning',
      icon: HomeIcon,
      title: t('home.services.houseCleaning.title'),
      description: t('home.services.houseCleaning.description'),
      features: t.raw('services.features.houseCleaning'),
      pricing: t('services.pricing.houseCleaning'),
      formHref: `/${locale}/form?service=house-cleaning`,
      href: `/${locale}/reinigungsfirma-biel-bienne`,
    },
    {
      id: 'relocation',
      icon: Truck,
      title: t('home.services.relocation.title'),
      description: t('home.services.relocation.description'),
      features: t.raw('services.features.relocation'),
      pricing: t('services.pricing.relocation'),
      formHref: `/${locale}/form?service=relocation`,
      href: `/${locale}/umzugsfirma-biel-bienne`,
    },
    {
      id: 'comboService',
      icon: Package,
      title: t('home.services.comboService.title'),
      description: t('home.services.comboService.description'),
      features: t.raw('services.features.comboService'),
      pricing: t('services.pricingUnits.byArrangement'),
      formHref: `/${locale}/form?service=combo`,
    },
    {
      id: 'facilityServices',
      icon: Building2,
      title: t('home.services.facilityServices.title'),
      description: t('home.services.facilityServices.description'),
      features: t.raw('services.features.facilityServices'),
      pricing: t('services.pricingUnits.byArrangement'),
      formHref: `/${locale}/form?service=facility-services`,
      href: `/${locale}/hauswartung-biel-bienne`,
    },
    {
      id: 'householdHelping',
      icon: Wrench,
      title: t('home.services.householdHelping.title'),
      description: t('home.services.householdHelping.description'),
      features: t.raw('services.features.householdHelping'),
      pricing: t('services.pricing.householdHelping'),
      formHref: `/${locale}/form?service=household-helping`,
      href: `/${locale}/haushaltshilfe-biel-bienne`,
    },
    {
      id: 'maintenanceCleaning',
      icon: Sparkles,
      title: t('home.services.maintenanceCleaning.title'),
      description: t('home.services.maintenanceCleaning.description'),
      features: t.raw('services.features.maintenanceCleaning'),
      pricing: t('services.pricing.officeCleaning'),
      formHref: `/${locale}/form?service=house-cleaning`,
      href: `/${locale}/unterhaltsreinigung-biel-bienne`,
    },
    {
      id: 'windowCleaning',
      icon: LayoutGrid,
      title: t('home.services.windowCleaning.title'),
      description: t('home.services.windowCleaning.description'),
      features: t.raw('services.features.windowCleaning'),
      pricing: t('services.pricing.windowCleaning'),
      formHref: `/${locale}/form?service=window-cleaning`,
      href: `/${locale}/fensterreinigung-biel-bienne`,
    },
    {
      id: 'disposal',
      icon: Trash2,
      title: t('home.services.disposal.title'),
      description: t('home.services.disposal.description'),
      features: t.raw('services.features.disposal'),
      pricing: t('services.pricing.disposal'),
      formHref: `/${locale}/form?service=disposal`,
      href: `/${locale}/entsorgung-biel-bienne`,
    },
    {
      id: 'gastronomyCleaning',
      icon: UtensilsCrossed,
      title: t('home.services.gastronomyCleaning.title'),
      description: t('home.services.gastronomyCleaning.description'),
      features: t.raw('services.features.gastronomyCleaning'),
      pricing: t('services.pricingUnits.byArrangement'),
      formHref: `/${locale}/form?service=gastronomy-cleaning`,
      href: `/${locale}/gastronomie-reinigung-biel-bienne`,
    },
    {
      id: 'medicalCleaning',
      icon: HeartPulse,
      title: t('home.services.medicalCleaning.title'),
      description: t('home.services.medicalCleaning.description'),
      features: t.raw('services.features.medicalCleaning'),
      pricing: t('services.pricingUnits.byArrangement'),
      formHref: `/${locale}/form?service=medical-cleaning`,
    },
    {
      id: 'constructionCleaning',
      icon: Hammer,
      title: t('home.services.constructionCleaning.title'),
      description: t('home.services.constructionCleaning.description'),
      features: t.raw('services.features.constructionCleaning'),
      pricing: t('services.pricingUnits.byArrangement'),
      formHref: `/${locale}/form?service=construction-cleaning`,
      href: `/${locale}/baureinigung-biel-bienne`,
    },
    {
      id: 'officeCleaning',
      icon: Briefcase,
      title: t('home.services.officeCleaning.title'),
      description: t('home.services.officeCleaning.description'),
      features: t.raw('services.features.officeCleaning'),
      pricing: t('services.pricing.officeCleaning'),
      formHref: `/${locale}/form?service=house-cleaning`,
      href: `/${locale}/bueroreinigung-biel-bienne`,
    },
    {
      id: 'shopRetail',
      icon: Store,
      title: t('home.services.shopRetail.title'),
      description: t('home.services.shopRetail.description'),
      features: t.raw('services.features.shopRetail'),
      pricing: t('services.pricingUnits.byArrangement'),
      formHref: `/${locale}/form?service=facility-services`,
    },
    {
      id: 'specialCleaning',
      icon: Sparkles,
      title: t('home.services.specialCleaning.title'),
      description: t('home.services.specialCleaning.description'),
      features: t.raw('services.features.specialCleaning'),
      pricing: t('services.pricingUnits.byArrangement'),
      formHref: `/${locale}/form?service=special-cleaning`,
    },
  ];

  const benefits = [
    {
      icon: Shield,
      title: t('services.benefits.guarantee.title'),
      description: t('services.benefits.guarantee.description')
    },
    {
      icon: Clock,
      title: t('services.benefits.punctual.title'),
      description: t('services.benefits.punctual.description')
    },
    {
      icon: Star,
      title: t('services.benefits.professional.title'),
      description: t('services.benefits.professional.description')
    },
    {
      icon: CheckCircle,
      title: t('services.benefits.insured.title'),
      description: t('services.benefits.insured.description')
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <SwissHero
        badge={t('services.title')}
        title={t('services.title')}
        subtitle={t('services.subtitle')}
        right={
          <img
            src="/Gallary/1.jpeg"
            alt={t('services.title')}
            className="w-full h-[340px] md:h-[420px] object-cover"
          />
        }
      />

      {/* Services Grid */}
      <section className="section-padding bg-swiss-section">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={service.id} id={service.id} className="card overflow-hidden flex flex-col">
                  {/* Service Header */}
                  <div className="bg-white p-6 border-b border-swiss-border">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-swiss-gray-50 border border-swiss-border rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-swiss-body" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-swiss-text">{service.title}</h3>
                        <div className="inline-flex mt-2 bg-swiss-softRed text-swiss-text border border-swiss-border px-3 py-1 rounded-full text-sm font-medium">
                          {service.pricing}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Service Content */}
                  <div className="p-6 space-y-6 flex-1 flex flex-col">
                    <p className="text-swiss-body">{service.description}</p>

                    {/* Features */}
                    <div className="flex-1">
                      <h4 className="font-semibold text-swiss-text mb-3">{t('services.featuresTitle')}:</h4>
                      <ul className="space-y-2">
                        {Array.isArray(service.features) ? service.features.map((feature: string, featureIndex: number) => (
                          <li key={featureIndex} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-swiss-red flex-shrink-0" />
                            <span className="text-swiss-body">{feature}</span>
                          </li>
                        )) : (
                          <li className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-swiss-red flex-shrink-0" />
                            <span className="text-swiss-body">{t('services.featuresFallback')}</span>
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* CTA */}
                    <div className="pt-4 border-t border-swiss-border flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={service.formHref}
                        className="inline-flex items-center space-x-2 text-swiss-red hover:text-swiss-red/80 font-semibold transition-colors"
                      >
                        <span>{t('common.requestFreeQuote')}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      {service.href && (
                        <Link
                          href={service.href}
                          className="inline-flex items-center space-x-1.5 text-sm text-swiss-body hover:text-swiss-text font-medium transition-colors"
                        >
                          <span>{t('common.learnMore')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Price Calculator Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-swiss-text">
              {t('services.priceCalculator.title')}
            </h2>
            <p className="text-xl text-swiss-body">
              {t('services.priceCalculator.subtitle')}
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <PriceCalculator />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-swiss-section">
        <div className="container-max">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-swiss-text">
              {t('services.benefitsSection.title')}
            </h2>
            <p className="text-xl text-swiss-body">
              {t('services.benefitsSection.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div key={index} className="text-center space-y-4">
                  <div className="w-16 h-16 bg-white border border-swiss-border rounded-full flex items-center justify-center mx-auto shadow-subtle">
                    <IconComponent className="w-8 h-8 text-swiss-body" />
                  </div>
                  <h3 className="text-xl font-semibold text-swiss-text">
                    {benefit.title}
                  </h3>
                  <p className="text-swiss-body">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-swiss-section text-swiss-text border-y border-swiss-border">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">
              {t('home.servicesCta.title')}
            </h2>
            <p className="text-xl text-swiss-body">
              {t('home.servicesCta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${locale}/free-offer`}
                className="inline-flex items-center justify-center btn-primary px-8 py-4"
              >
                <span className="flex items-center justify-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>{t('servicesPages.common.requestQuote')}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <TrackedPhoneLink
                href="tel:+41782158030"
                className="flex items-center justify-center space-x-2 btn-secondary px-8 py-4"
              >
                <span>+41 78 215 80 30</span>
              </TrackedPhoneLink>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
