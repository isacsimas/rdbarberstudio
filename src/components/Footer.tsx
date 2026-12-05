import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BARBER_CONFIG } from '../data/barberConfig';
import { Reveal } from './ScrollReveal';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'A Barbearia', href: '#barbearia' },
    { label: 'Contato', href: '#contato' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = window.innerWidth < 640 ? 56 : 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#040507] border-t border-slate-300/10 pt-7 pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:py-9 text-slate-400">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal direction="up" delay={40}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 pb-5 sm:pb-6">
            <div className="flex flex-col md:flex-row items-center gap-3.5 text-center md:text-left">
              <img
                src={BARBER_CONFIG.brand.logo}
                alt="Logo RD Barber Studio"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain shrink-0 select-none"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="inline-flex items-baseline gap-2 font-heading text-2xl sm:text-3xl tracking-[0.09em] sm:tracking-[0.11em] uppercase">
                  <span className="text-[#f8fafc]">
                    RD
                  </span>
                  <span className="text-[#60a5fa]">
                    BARBER STUDIO
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Precisão que se transforma em arte.
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-xs font-medium tracking-[0.06em] text-slate-400">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="hover-royal-line py-2 sm:py-0.5 hover:text-[#f8fafc] transition-colors duration-300 whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.16em]">
              <a
                href={`https://instagram.com/${BARBER_CONFIG.contact.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-royal-line py-2 sm:py-0.5 text-slate-400 hover:text-[#60a5fa] transition-colors duration-300 uppercase whitespace-nowrap"
              >
                Instagram
              </a>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <a
                href={`https://wa.me/${BARBER_CONFIG.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-royal-line py-2 sm:py-0.5 text-slate-400 hover:text-[#60a5fa] transition-colors duration-300 uppercase whitespace-nowrap"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal variant="line" delay={100} className="h-px chrome-hairline w-full" />

        <Reveal direction="up" delay={140}>
          <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
            <div>
              © 2026 {BARBER_CONFIG.brand.name}. Todos os direitos reservados.
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center justify-center gap-2 rounded-none min-h-[44px] sm:min-h-0 px-2 text-slate-400 hover:text-[#60a5fa] transition-colors duration-300 cursor-pointer text-[11px] uppercase tracking-[0.16em] group whitespace-nowrap"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5" />
            </button>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};
