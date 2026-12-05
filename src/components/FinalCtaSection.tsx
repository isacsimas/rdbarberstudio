import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BARBER_CONFIG } from '../data/barberConfig';
import { MagneticWrapper, SplitTextReveal } from './MotionPrimitives';
import { Reveal } from './ScrollReveal';

export const FinalCtaSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${BARBER_CONFIG.contact.whatsapp}`;

  return (
    <section className="py-9 sm:py-12 lg:py-14 bg-[#06070a] border-t border-slate-300/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading tracking-[0.03em] text-[#f8fafc] uppercase leading-[0.98] max-w-xl text-balance">
              <SplitTextReveal
                text="SEU ESTILO MERECE UM PADRÃO À ALTURA."
                baseDelay={0.05}
                wordStagger={0.055}
              />
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:items-end">
            <Reveal direction="up" delay={140} className="w-full sm:w-auto">
              <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/cta w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-none btn-primary-royal min-h-[48px] px-8 py-3.5 text-[#f8fafc] text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer whitespace-nowrap"
                >
                  <span>Agendar pelo WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-1" />
                </a>
              </MagneticWrapper>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
