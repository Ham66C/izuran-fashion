import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '@/lib/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const waUrl = buildGeneralWhatsAppUrl();

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="hidden sm:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-espresso text-ivory shadow-atelier border border-bronze/40 hover:bg-terracotta transition-colors"
    >
      <MessageCircle className="w-4 h-4" />
      <span className="text-[11px] uppercase tracking-[0.2em] font-medium">WhatsApp</span>
    </a>
  );
};
