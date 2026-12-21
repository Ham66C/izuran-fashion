import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Compass, Layers, MessageCircle, Rotate3d, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { buildGeneralInquiryUrl } from '@/lib/whatsapp';

/**
 * Native-style mobile bottom navigation bar for the IZURAN fashion atelier app experience.
 */
export const MobileBottomNav: React.FC = () => {
  const { bag, setIsBagOpen, settings } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname.startsWith('/admin')) return null;

  const totalBagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const waUrl = buildGeneralInquiryUrl(settings);

  const goSection = (hash: string) => {
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }
    const el = document.getElementById(hash.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsApp = () => {
    if (waUrl) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } else {
      navigate('/admin?tab=settings');
    }
  };

  return (
    <nav
      aria-label="Mobile Atelier Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-obsidian/95 backdrop-blur-lg border-t border-bronze/25 px-2 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16 items-center text-[9px] uppercase tracking-[0.16em] text-stone-muted">
        <button
          type="button"
          onClick={() => goSection('#showroom-rail')}
          className="flex flex-col items-center justify-center gap-1 hover:text-bronze-light active:text-ivory"
        >
          <Rotate3d className="w-4 h-4 text-bronze-light" />
          <span>3D Rail</span>
        </button>

        <button
          type="button"
          onClick={() => goSection('#collection-grid')}
          className="flex flex-col items-center justify-center gap-1 hover:text-bronze-light active:text-ivory"
        >
          <Layers className="w-4 h-4" />
          <span>Archive</span>
        </button>

        <button
          type="button"
          onClick={() => goSection('#heritage')}
          className="flex flex-col items-center justify-center gap-1 hover:text-bronze-light active:text-ivory"
        >
          <Compass className="w-4 h-4" />
          <span>Heritage</span>
        </button>

        <button
          type="button"
          onClick={() => setIsBagOpen(true)}
          className="relative flex flex-col items-center justify-center gap-1 hover:text-bronze-light active:text-ivory"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4" />
            {totalBagCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-copper text-ivory text-[8px] font-bold flex items-center justify-center">
                {totalBagCount}
              </span>
            )}
          </div>
          <span>Bag</span>
        </button>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="flex flex-col items-center justify-center gap-1 text-bronze-light"
        >
          <MessageCircle className="w-4 h-4 text-copper" />
          <span>Atelier</span>
        </button>
      </div>
    </nav>
  );
};
