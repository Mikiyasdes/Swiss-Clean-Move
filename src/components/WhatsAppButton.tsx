'use client';

import { trackWhatsAppClick } from '@/lib/gtag';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { MessageCircle, X } from 'lucide-react';

const WHATSAPP_LABELS: Record<string, { aria: string; tooltip: string; fallbackMsg: string }> = {
  de: {
    aria: 'WhatsApp kontaktieren',
    tooltip: 'WhatsApp Chat',
    fallbackMsg: 'Hallo! Ich interessiere mich für Ihre Dienstleistungen und möchte gerne weitere Informationen erhalten.',
  },
  fr: {
    aria: 'Contacter sur WhatsApp',
    tooltip: 'Chat WhatsApp',
    fallbackMsg: 'Bonjour ! Je suis intéressé(e) par vos services et souhaiterais obtenir plus d’informations.',
  },
  it: {
    aria: 'Contatta su WhatsApp',
    tooltip: 'Chat WhatsApp',
    fallbackMsg: 'Ciao! Sono interessato ai vostri servizi e vorrei ricevere maggiori informazioni.',
  },
  en: {
    aria: 'Contact via WhatsApp',
    tooltip: 'WhatsApp Chat',
    fallbackMsg: 'Hello! I am interested in your services and would like more information.',
  },
};

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(true);
  const locale = useLocale();
  const t = useTranslations();

  const labels = WHATSAPP_LABELS[locale] || WHATSAPP_LABELS.de;

  const handleWhatsAppClick = () => {
    const phoneNumber = '41782158030';
    const localizedPrefill = t('whatsapp.message');
    const text = localizedPrefill && localizedPrefill !== 'whatsapp.message'
      ? localizedPrefill
      : labels.fallbackMsg;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    trackWhatsAppClick();
    window.open(whatsappUrl, '_blank');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] hidden md:block">
      <div className="relative">
        {/* Close button */}
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          aria-label="Close"
          className="absolute -top-2 -right-2 w-6 h-6 bg-swiss-gray-600 text-white rounded-full flex items-center justify-center hover:bg-swiss-gray-700 transition-colors z-10"
        >
          <X className="w-3 h-3" />
        </button>

        {/* WhatsApp button */}
        <button
          type="button"
          onClick={handleWhatsAppClick}
          className="bg-[#25D366] hover:bg-[#00AA44] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group relative z-20"
          aria-label={labels.aria}
        >
          <MessageCircle className="w-6 h-6" />

          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-[#001f3f] text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
            {labels.tooltip}
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[#001f3f]"></div>
          </div>
        </button>

        {/* Pulse animation */}
        <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-75 pointer-events-none"></div>
      </div>
    </div>
  );
}
