import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { buildGeneralInquiryUrl } from '@/lib/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const { settings } = useStore();
  const navigate = useNavigate();
  const waUrl = buildGeneralInquiryUrl(settings);

  const handleClick = () => {
    if (waUrl) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } else {
      navigate('/admin?tab=settings');
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Contact IZURAN Atelier via WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-forest text-cream shadow-editorial border border-jute/30 hover:bg-forest-deep transition-all duration-300"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-jute-light opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-jute-light" />
      </span>
      <MessageCircle className="w-4 h-4" />
      <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] font-medium">
        Atelier WhatsApp
      </span>
    </button>
  );
};
