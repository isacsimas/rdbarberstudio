import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BARBER_CONFIG } from '../data/barberConfig';
import { SplitTextReveal } from './MotionPrimitives';
import { Reveal } from './ScrollReveal';

export const LocationHoursSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${BARBER_CONFIG.contact.whatsapp}`;
  const instagramUrl = `https://instagram.com/${BARBER_CONFIG.contact.instagram}`;

  return (
    <section id="contato" className="py-10 sm:py-14 lg:py-16 bg-[#06070a]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-5 sm:mb-7">
          <div className="pb-3 sm:pb-4">
            <h2 className="text-3xl sm:text-4xl font-heading tracking-[0.03em] text-[#f8fafc] uppercase">
              <SplitTextReveal
                text="VISITE NOSSO ESPAÇO."
                baseDelay={0.05}
                wordStagger={0.055}
              />
            </h2>
          </div>
          <Reveal variant="line" delay={140} className="h-px chrome-hairline w-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Endereço e Horários */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <Reveal direction="up" delay={70}>
              <div>
                <h3 className="text-2xl font-heading tracking-[0.04em] text-[#f8fafc]">
                  {BARBER_CONFIG.brand.name}
                </h3>
                <p className="text-base text-slate-200 mt-1 sm:mt-1.5">
                  {BARBER_CONFIG.contact.address.street}
                </p>
                <p className="text-sm text-slate-400">
                  {BARBER_CONFIG.contact.address.district} — {BARBER_CONFIG.contact.address.city} / {BARBER_CONFIG.contact.address.state}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {BARBER_CONFIG.contact.address.reference}
                </p>
              </div>
            </Reveal>

            <div>
              <Reveal variant="line" delay={110} className="h-px bg-slate-300/12 w-full mb-4 sm:mb-5" />
              <Reveal direction="up" delay={120}>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#60a5fa] mb-2">
                  Horários
                </p>
              </Reveal>

              <div>
                {BARBER_CONFIG.contact.hours.map((schedule, index) => (
                  <Reveal
                    key={schedule.days}
                    direction="up"
                    delay={140 + index * 50}
                    distance={10}
                  >
                    <div className="flex items-baseline justify-between py-2 sm:py-2.5 group gap-3">
                      <span className="text-xs sm:text-sm font-medium tracking-[0.1em] uppercase text-slate-200 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-white">
                        {schedule.days}
                      </span>
                      <span
                        className={`text-sm tracking-[0.08em] font-heading tabular-nums shrink-0 transition-colors duration-300 ${
                          schedule.isOpen ? 'text-[#f8fafc] group-hover:text-[#60a5fa]' : 'text-slate-500'
                        }`}
                      >
                        {schedule.time}
                      </span>
                    </div>
                    <Reveal
                      variant="line"
                      delay={170 + index * 50}
                      className="h-px bg-slate-300/10 w-full"
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Canais Diretos com Links Nativos Popup-Safe */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <Reveal direction="up" delay={100}>
              <div>
                <h3 className="text-2xl font-heading tracking-[0.04em] text-[#f8fafc] mb-3.5 sm:mb-4">
                  CANAIS DIRETOS
                </h3>

                <div className="space-y-2.5 sm:space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between rounded-none btn-primary-royal min-h-[48px] px-5 py-3.5 text-[#f8fafc] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer group"
                  >
                    <span>WhatsApp</span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums font-medium text-blue-100">
                      <span>{BARBER_CONFIG.contact.whatsappDisplay}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>

                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between rounded-none btn-outline-chrome min-h-[48px] px-5 py-3.5 border border-slate-300/20 text-[#f8fafc] text-xs font-medium uppercase tracking-[0.16em] cursor-pointer group"
                  >
                    <span>Instagram</span>
                    <span className="inline-flex items-center gap-1.5 text-slate-400 group-hover:text-[#93c5fd] normal-case tracking-normal transition-colors duration-300">
                      <span>@{BARBER_CONFIG.contact.instagram}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
