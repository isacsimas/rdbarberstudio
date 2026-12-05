import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BARBER_CONFIG } from '../data/barberConfig';

interface MobileBottomBarProps {
  onOpenBooking: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onOpenBooking }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const updateVisibility = () => {
      ticking = false;
      const next = window.scrollY > 340;
      setIsVisible((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${BARBER_CONFIG.contact.whatsapp}`;

  return (
    <div
      className={`sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#06070a]/98 border-t border-slate-300/12 px-4 pt-1.5 pb-[calc(0.45rem+env(safe-area-inset-bottom))] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] transform-gpu ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isVisible}
    >
      <div className="flex items-center gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isVisible ? 0 : -1}
          className="inline-flex items-center justify-center gap-1.5 rounded-none min-h-[44px] px-3.5 border border-slate-300/20 text-[#f8fafc] active:border-[#3b82f6] active:text-[#60a5fa] text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          aria-label="Falar no WhatsApp"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#60a5fa]" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onOpenBooking}
          tabIndex={isVisible ? 0 : -1}
          className="flex-1 inline-flex items-center justify-center rounded-none btn-primary-royal min-h-[44px] px-4 text-[#f8fafc] text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer whitespace-nowrap"
        >
          Agendar horário
        </button>
      </div>
    </div>
  );
};
