import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BARBER_CONFIG } from '../data/barberConfig';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface HeaderProps {
  onOpenBooking: (serviceId?: string) => void;
}

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'A Barbearia', href: '#barbearia' },
  { label: 'Contato', href: '#contato' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#inicio');
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const docHeightRef = useRef<number>(0);

  useEffect(() => {
    let ticking = false;

    const measureDocHeight = () => {
      docHeightRef.current = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        0
      );
    };

    const updateScroll = () => {
      ticking = false;
      const scrollY = window.scrollY;
      setIsScrolled((prev) => {
        const next = scrollY > 36;
        return prev === next ? prev : next;
      });

      if (progressBarRef.current) {
        const docHeight = docHeightRef.current;
        const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateScroll);
    };

    const onResize = () => {
      measureDocHeight();
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
      onScroll();
    };

    measureDocHeight();
    updateScroll();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        measureDocHeight();
      });
      resizeObserver.observe(document.documentElement);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
    };
  }, []);

  // Fechar menu mobile com ESC
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  // Rastreamento da seção ativa via IntersectionObserver sem leituras de layout no scroll
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(href);
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = window.innerWidth < 640 ? 56 : 72;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      requestAnimationFrame(() => {
        window.scrollTo({
          top: Math.max(offsetPosition, 0),
          behavior: 'smooth',
        });
      });
    }
  };

  const indicatorHref = hoveredHref || activeSection;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 header-enter py-2 sm:py-3.5 transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? 'bg-[#06070a]/96 md:bg-[#06070a]/94 md:backdrop-blur-md border-b border-slate-300/12 shadow-[0_10px_30px_rgba(0,0,0,0.55)]'
          : 'bg-[#06070a]/85 md:bg-[#06070a]/45 md:backdrop-blur-[3px] border-b border-slate-300/6'
      }`}
    >
      {/* Linha contínua de progresso de leitura via GPU transform */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#1d4ed8] via-[#3b82f6] to-[#93c5fd] shadow-[0_0_10px_rgba(37,99,235,0.55)] origin-left pointer-events-none transform-gpu"
        style={{ transform: 'scaleX(0)' }}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3 sm:gap-8">
        {/* Marca oficial RD Barber Studio preservando proporções e cores originais */}
        <a
          href="#inicio"
          onClick={(e) => handleNavClick(e, '#inicio')}
          className="inline-flex items-center gap-2 sm:gap-3 group whitespace-nowrap shrink-0 transition-opacity duration-300 hover:opacity-95 min-w-0"
        >
          <img
            src={BARBER_CONFIG.brand.logo}
            alt="Logo RD Barber Studio"
            className="h-8 w-8 sm:h-10 sm:w-10 object-contain shrink-0 select-none"
            referrerPolicy="no-referrer"
          />
          <span className="inline-flex items-baseline gap-1.5 font-heading text-[1.15rem] sm:text-2xl tracking-[0.06em] sm:tracking-[0.11em] uppercase truncate">
            <span className="text-[#f8fafc] group-hover:text-white transition-colors duration-300">
              RD
            </span>
            <span className="text-[#60a5fa] transition-colors duration-300">
              BARBER STUDIO
            </span>
          </span>
        </a>

        {/* Navegação horizontal com indicador compartilhado layoutId no desktop */}
        <nav
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden lg:flex items-center gap-8 text-[12px] font-medium tracking-[0.06em] text-slate-400"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            const showLine = indicatorHref === link.href;
            return (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setHoveredHref(link.href)}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative py-1.5 transition-colors duration-300 whitespace-nowrap shrink-0 ${
                  isActive || showLine ? 'text-[#f8fafc]' : 'text-slate-400 hover:text-[#f8fafc]'
                }`}
              >
                {link.label}
                {showLine && (
                  <motion.span
                    layoutId="header-nav-underline"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#60a5fa] to-[#2563eb] shadow-[0_0_8px_rgba(37,99,235,0.55)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Ação principal retangular + menu mobile animado */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center justify-center rounded-none btn-outline-chrome px-5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#f8fafc] border border-slate-300/25 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Agendar horário
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden min-w-[44px] min-h-[44px] inline-flex flex-col items-center justify-center gap-1.5 -mr-2 text-slate-200 hover:text-[#f8fafc] transition-colors duration-200 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span
              className={`w-5 h-px bg-current block origin-center transition-transform duration-200 ${
                mobileMenuOpen ? 'rotate-45 translate-y-[3.5px]' : ''
              }`}
            />
            <span
              className={`w-5 h-px bg-current block origin-center transition-transform duration-200 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="lg:hidden bg-[#06070a]/98 border-b border-slate-300/12"
          >
            <nav className="px-4 sm:px-5 py-3 flex flex-col text-sm text-slate-300">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.href;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: index * 0.03, ease: EDITORIAL_EASE }}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`min-h-[44px] flex items-center justify-between border-b border-slate-300/10 transition-colors duration-200 ${
                      isActive ? 'text-[#60a5fa]' : 'active:text-[#60a5fa]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-4 h-px bg-[#3b82f6] shadow-[0_0_6px_rgba(59,130,246,0.6)]" aria-hidden="true" />}
                  </motion.a>
                );
              })}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: NAV_LINKS.length * 0.03, ease: EDITORIAL_EASE }}
                className="pt-3.5 pb-1"
              >
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full rounded-none btn-primary-royal min-h-[44px] py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#f8fafc] cursor-pointer"
                >
                  Agendar horário
                </button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
