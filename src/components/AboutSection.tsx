import React from 'react';
import { BARBER_CONFIG } from '../data/barberConfig';
import {
  ScrollParallaxFrame,
  SplitTextReveal,
} from './MotionPrimitives';
import { Reveal } from './ScrollReveal';

export const AboutSection: React.FC = () => {
  return (
    <section id="barbearia" className="py-10 sm:py-14 lg:py-16 bg-[#0a0c12] border-y border-slate-300/10 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* Coluna Esquerda: Texto Editorial */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl font-heading tracking-[0.03em] text-[#f8fafc] uppercase leading-tight max-w-md text-balance">
              <SplitTextReveal
                text="DETALHES QUE FAZEM A DIFERENÇA."
                baseDelay={0.05}
                wordStagger={0.055}
              />
            </h2>

            <Reveal direction="up" delay={160}>
              <p className="mt-4 sm:mt-5 text-[15px] sm:text-base text-slate-200 leading-relaxed max-w-xl">
                Na RD Barber Studio, cada atendimento combina técnica, cuidado e atenção aos detalhes. Do primeiro contato ao acabamento final, tudo é pensado para entregar um resultado à altura do seu estilo.
              </p>
            </Reveal>
          </div>

          {/* Coluna Direita: Arte RD Barber Studio fundida naturalmente ao fundo da seção */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center">
            <Reveal variant="media" delay={100} duration={900} className="w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px]">
              <div className="group relative">
                {/* Brilho ambiente sutil em azul royal atrás da composição */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 bg-[radial-gradient(circle_at_50%_48%,rgba(37,99,235,0.2),transparent_65%)]"
                />

                {/* Fusão orgânica com o fundo #0a0c12 pelas bordas e cantos */}
                <div
                  className="relative"
                  style={{
                    maskImage: 'radial-gradient(ellipse 88% 92% at 50% 50%, #000 54%, rgba(0, 0, 0, 0.72) 74%, rgba(0, 0, 0, 0.22) 89%, transparent 98%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 88% 92% at 50% 50%, #000 54%, rgba(0, 0, 0, 0.72) 74%, rgba(0, 0, 0, 0.22) 89%, transparent 98%)',
                  }}
                >
                  <ScrollParallaxFrame yRange={[-6, 6]} scaleRange={[1.01, 1]}>
                    <img
                      src={BARBER_CONFIG.media.about}
                      alt="RD Barber Studio"
                      loading="eager"
                      decoding="async"
                      className="w-full aspect-square object-contain select-none transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
                      referrerPolicy="no-referrer"
                    />
                  </ScrollParallaxFrame>

                  {/* Fusão direcional suave nos quatro lados diretamente no tom #0a0c12 */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-[#0a0c12] via-[#0a0c12]/65 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-[#0a0c12] via-[#0a0c12]/65 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-8 sm:h-12 bg-gradient-to-b from-[#0a0c12] to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-12 bg-gradient-to-t from-[#0a0c12] to-transparent"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
