'use client';

import { trackPhoneClick, trackEmailClick, trackWhatsAppClick } from '@/lib/gtag';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle, Settings, Star, Check } from 'lucide-react';

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  const quickLinks = [
    { name: t('navigation.home'), href: `/${locale}` },
    { name: t('navigation.about'), href: `/${locale}/about` },
    { name: t('navigation.services'), href: `/${locale}/services` },
    { name: t('navigation.regions'), href: `/${locale}/regions` },
    { name: t('navigation.pricing'), href: `/${locale}/pricing` },
    { name: t('navigation.faq'), href: `/${locale}/faq` },
    { name: t('navigation.contact'), href: `/${locale}/contact` },
  ];

  const services = [
    { name: t('home.services.houseCleaning.title'), href: `/${locale}/services#houseCleaning` },
    { name: t('home.services.windowCleaning.title'), href: `/${locale}/services#windowCleaning` },
    { name: t('home.services.relocation.title'), href: `/${locale}/services#relocation` },
    { name: t('home.services.disposal.title'), href: `/${locale}/services#disposal` },
    { name: t('home.services.householdHelping.title'), href: `/${locale}/services#householdHelping` },
    { name: t('home.services.facilityServices.title'), href: `/${locale}/services#facilityServices` },
  ];

  const legalLinks = [
    { name: t('navigation.legal'), href: `/${locale}/legal` },
    { name: t('legal.datenschutz'), href: `/${locale}/legal#datenschutz` },
  ];

  const socialLinks = [
    {
      name: 'WhatsApp',
      href: 'https://wa.me/41782158030',
      Icon: MessageCircle,
      className: 'bg-[#25D366] hover:bg-[#00AA44] text-white'
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/share/16e3oArupP/',
      Icon: Facebook,
      className: 'bg-[#1877F2] hover:bg-[#1877F2]/85 text-white'
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/swisscleanmove?igsh=MTlzdDBuMTB6YWlvNg==',
      Icon: Instagram,
      className: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#515BD4] hover:opacity-90 text-white'
    }
  ] as const;

  const trustHoursCopy = locale === 'fr'
    ? {
        heading: 'Qualité & Horaires',
        item1: 'Travail de qualité garanti',
        item2: 'Assurance responsabilité suisse',
        item3: '4.6 / 5 étoiles sur Google',
        hoursLabel: 'Heures d’ouverture :',
        hoursValue: 'Lun - Sam : 07h30 - 19h30',
        emergency: 'Service de piquet 24/7 pour gérances',
      }
    : locale === 'it'
    ? {
        heading: 'Qualità & Orari',
        item1: 'Lavoro di qualità garantito',
        item2: 'Assicurazione responsabilità svizzera',
        item3: '4.6 / 5 stelle su Google',
        hoursLabel: 'Orari di apertura:',
        hoursValue: 'Lun - Sab: 07:30 - 19:30',
        emergency: 'Servizio picchetto 24/7 per amministrazioni',
      }
    : locale === 'en'
    ? {
        heading: 'Quality & Hours',
        item1: 'Guaranteed quality workmanship',
        item2: 'Swiss liability insurance',
        item3: '4.6 / 5 stars on Google',
        hoursLabel: 'Opening hours:',
        hoursValue: 'Mon - Sat: 07:30 - 19:30',
        emergency: '24/7 emergency standby for property managers',
      }
    : {
        heading: 'Sicherheit & Zeiten',
        item1: 'Garantierte Qualitätsarbeit',
        item2: 'Schweizer Betriebshaftpflicht',
        item3: '4.6 / 5 Sterne auf Google',
        hoursLabel: 'Öffnungszeiten:',
        hoursValue: 'Mo - Sa: 07:30 - 19:30 Uhr',
        emergency: 'Notfall-Pikett für Verwaltungen 24/7',
      };

  const spezialHeading = locale === 'fr'
    ? 'Spécial Biel/Bienne'
    : locale === 'it'
    ? 'Speciale Biel/Bienne'
    : locale === 'en'
    ? 'Biel/Bienne Special'
    : 'Biel/Bienne Spezial';

  return (
    <footer className="bg-[#001f3f] text-slate-300 border-t-[3px] border-t-[#E31E24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info + Prototype Logo Pill */}
          <div className="space-y-4 lg:col-span-1">
            <Link href={`/${locale}`} className="inline-block bg-white px-4 py-3 rounded-2xl shadow-md">
              <img
                src="/images/logo.svg"
                alt="SwissCleanMove Logo"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-slate-300 text-xs leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="space-y-2 text-xs pt-1">
              <div className="flex items-center space-x-2 text-slate-300">
                <MapPin className="w-4 h-4 text-[#F03E44] flex-shrink-0" />
                <span>Orpundstrasse 31, 2504 Biel/Bienne</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#F03E44] flex-shrink-0" />
                <a onClick={trackPhoneClick} href="tel:+41782158030" className="text-white font-bold hover:text-[#F03E44] transition-colors">
                  +41 78 215 80 30
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-slate-300 flex-shrink-0" />
                <a onClick={trackEmailClick} href="mailto:info@swisscleanmove.ch" className="text-slate-200 hover:text-white transition-colors">
                  info@swisscleanmove.ch
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white font-heading">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors text-xs font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white font-heading">{t('footer.services')}</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-slate-300 hover:text-white transition-colors text-xs font-medium"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white font-heading">{t('footer.legal')}</h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors text-xs font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <h5 className="text-sm font-bold text-white font-heading mb-3">{t('footer.followUs')}</h5>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ name, href, Icon, className }) => (
                  <a
                    key={name}
                    href={href}
                    onClick={name === 'WhatsApp' ? trackWhatsAppClick : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-white/40 ${className}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Security & Opening Hours (From Prototype) */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-heading">{trustHoursCopy.heading}</h4>
            <p className="text-xs text-slate-200 font-medium flex items-center gap-2">
              <Check className="w-4 h-4 text-[#F03E44] flex-shrink-0" />
              <span>{trustHoursCopy.item1}</span>
            </p>
            <p className="text-xs text-slate-200 font-medium flex items-center gap-2">
              <Check className="w-4 h-4 text-slate-200 flex-shrink-0" />
              <span>{trustHoursCopy.item2}</span>
            </p>
            <p className="text-xs text-slate-200 font-medium flex items-center gap-2">
              <Star className="w-4 h-4 text-[#FBBC05] fill-current flex-shrink-0" />
              <span>{trustHoursCopy.item3}</span>
            </p>
            <div className="mt-4 pt-3 border-t border-white/15 text-[11px] text-slate-400 space-y-1">
              <div>{trustHoursCopy.hoursLabel}</div>
              <div className="text-white font-bold">{trustHoursCopy.hoursValue}</div>
              <div>{trustHoursCopy.emergency}</div>
            </div>
          </div>
        </div>

        {/* Regional SEO Links (Preserved from Main Website) */}
        <div className="border-t border-white/15 mt-12 pt-8">
          <h4 className="text-sm font-bold text-white font-heading mb-6">{t('footer.regional')}</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {/* Biel/Bienne Spezial Authority Pages */}
            <div>
              <h5 className="font-semibold text-white mb-3 flex items-center gap-1.5 text-xs">
                <Star className="w-3.5 h-3.5 text-[#E31E24] fill-current" />
                <span>{spezialHeading}</span>
              </h5>
              <ul className="space-y-1.5">
                <li><Link href={`/${locale}/reinigungsfirma-biel-bienne`} className="text-xs text-slate-300 font-medium hover:text-white transition-colors">{t('components.footer.cleaningCompany')}</Link></li>
                <li><Link href={`/${locale}/umzugsfirma-biel-bienne`} className="text-xs text-slate-300 font-medium hover:text-white transition-colors">{t('components.footer.movingCompany')}</Link></li>
                <li><Link href={`/${locale}/unterhaltsreinigung-biel-bienne`} className="text-xs text-slate-400 hover:text-white transition-colors">{t('components.footer.maintenanceCleaning')}</Link></li>
                <li><Link href={`/${locale}/fensterreinigung-biel-bienne`} className="text-xs text-slate-400 hover:text-white transition-colors">{t('components.footer.windowCleaning')}</Link></li>
                <li><Link href={`/${locale}/baureinigung-biel-bienne`} className="text-xs text-slate-400 hover:text-white transition-colors">{t('components.footer.constructionCleaning')}</Link></li>
                <li><Link href={`/${locale}/gastronomie-reinigung-biel-bienne`} className="text-xs text-slate-400 hover:text-white transition-colors">{t('components.footer.gastroCleaning')}</Link></li>
                <li><Link href={`/${locale}/transportfirma-biel-bienne`} className="text-xs text-slate-400 hover:text-white transition-colors">{t('components.footer.transportCompany')}</Link></li>
                <li><Link href={`/${locale}/entsorgung-biel-bienne`} className="text-xs text-slate-400 hover:text-white transition-colors">{t('components.footer.disposal')}</Link></li>
                <li><Link href={`/${locale}/facility-service-biel-bienne`} className="text-xs text-slate-400 hover:text-white transition-colors">{t('components.footer.facilityService')}</Link></li>
                <li><Link href={`/${locale}/hauswartung-biel-bienne`} className="text-xs text-slate-400 hover:text-white transition-colors">{t('components.footer.propertyMaintenance')}</Link></li>
              </ul>
            </div>

            {/* Regional Clusters */}
            {[
              { city: 'Biel/Bienne', slug: 'biel-bienne' },
              { city: 'Nidau', slug: 'nidau' },
              { city: 'Lyss', slug: 'lyss' },
              { city: 'Brügg', slug: 'bruegg' },
              { city: 'Ipsach', slug: 'ipsach' },
              { city: 'Aarberg', slug: 'aarberg' },
              { city: 'Pieterlen', slug: 'pieterlen' }
            ].map((loc) => (
              <div key={loc.slug}>
                <h5 className="font-semibold text-slate-200 mb-3 text-xs">{loc.city}</h5>
                <ul className="space-y-1.5">
                  <li>
                    <Link href={`/${locale}/umzug-${loc.slug}`} className="text-xs text-slate-400 hover:text-white transition-colors">
                      {t('home.services.relocation.title')}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${locale}/reinigung-${loc.slug}`} className="text-xs text-slate-400 hover:text-white transition-colors">
                      {t('home.services.houseCleaning.title')}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${locale}/endreinigung-${loc.slug}`} className="text-xs text-slate-400 hover:text-white transition-colors">
                      {t('home.services.finalCleaning.title')}
                    </Link>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Trademark/Copyright + Legal Shortcuts + Admin Login */}
        <div className="border-t border-white/15 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
            <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
            <div className="flex items-center gap-4 text-slate-300 font-medium">
              <Link href={`/${locale}/legal`} className="hover:text-white transition">
                {t('navigation.legal')}
              </Link>
              <Link href={`/${locale}/legal#datenschutz`} className="hover:text-white transition">
                {t('legal.datenschutz')}
              </Link>
              <Link
                href="/admin/login"
                className="text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                title="Admin Login"
                aria-label="Admin Login"
              >
                <Settings className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
