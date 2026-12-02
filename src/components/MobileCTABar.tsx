'use client';

import { trackPhoneClick, trackWhatsAppClick } from '@/lib/gtag';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

const CONTACT_LABELS: Record<string, string> = {
  de: 'Kontaktieren',
  fr: 'Nous contacter',
  it: 'Contattaci',
  en: 'Contact us',
};

export default function MobileCTABar() {
  const t = useTranslations();
  const params = useParams();
  const locale = params.locale as string;
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide on scroll down, show on scroll up (optional UX enhancement, keeping it sticky for now)
      // if (currentScrollY > lastScrollY) {
      //   setIsVisible(false);
      // } else {
      //   setIsVisible(true);
      // }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const phoneNumber = '41782158030';
    const message = encodeURIComponent(t('contact.whatsapp.prefill') || 'Hello! I am interested in your services.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    trackWhatsAppClick();
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-[9998] bg-white/95 backdrop-blur-md border-t border-[#E6E8EC] shadow-floating md:hidden transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex justify-around items-center p-2 pb-safe gap-2">
        {/* Call Button */}
        <a 
          onClick={trackPhoneClick} href="tel:+41782158030"
          className="flex flex-col items-center justify-center p-2 w-1/3 bg-[#F7F9FB] hover:bg-[#E6E8EC] border border-[#CED4DA] rounded-xl text-[#001f3f] transition-colors"
        >
          <Phone className="w-4 h-4 mb-0.5 text-[#E31E24]" />
          <span className="text-[10px] font-bold">{t('contact.quickContact.call')}</span>
        </a>

        {/* WhatsApp Button */}
        <button 
          onClick={handleWhatsAppClick}
          className="flex flex-col items-center justify-center p-2 w-1/3 bg-white hover:bg-[#F8F9FA] border border-[#CED4DA] rounded-xl text-[#001f3f] transition-colors relative"
        >
          <MessageCircle className="w-4 h-4 mb-0.5 text-[#00AA44] relative z-10" />
          <span className="text-[10px] font-bold relative z-10">WhatsApp</span>
        </button>

        {/* Contact Us Button */}
        <Link 
          href={`/${locale}/contact`}
          className="flex flex-col items-center justify-center p-2 w-1/3 bg-[#E31E24] hover:bg-[#B91C1C] rounded-xl text-white shadow-sm transition-colors"
        >
          <Mail className="w-4 h-4 mb-0.5 text-white" />
          <span className="text-[10px] font-extrabold">{CONTACT_LABELS[locale] || CONTACT_LABELS.de}</span>
        </Link>
      </div>
    </div>
  );
}
