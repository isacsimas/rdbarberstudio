import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { BARBER_CONFIG } from '../data/barberConfig';
import {
  EDITORIAL_EASE,
  MagneticWrapper,
  SplitTextReveal,
  useIsDesktop,
} from './MotionPrimitives';
import { Reveal } from './ScrollReveal';

interface HeroProps {
  onOpenBooking: () => void;
}

const HeroContentInner: React.FC<{
  onOpenBooking: () => void;
  scrollToAbout: (e: React.MouseEvent) => void;
}> = ({ onOpenBooking, scrollToAbout }) => (
  <div className="max-w-xl">
    <h1 className="text-[2.15rem] sm:text-[3rem] lg:text-[3.5rem] font-heading leading-[0.98] tracking-[0.03em] text-[#f8fafc] uppercase text-balance">
      <SplitTextReveal
        text="PRECISÃO QUE"
        immediate
        baseDelay={0.08}
        wordStagger={0.055}
        duration={0.76}
      />
      <SplitTextReveal
        text="SE TRANSFORMA EM ARTE."
        immediate
        baseDelay={0.24}
        wordStagger={0.055}
        duration={0.76}
      />
    </h1>

    <Reveal immediate direction="up" delay={440} duration={700} distance={14}>
      <p className="mt-4 sm:mt-5 text-[14px] sm:text-base text-slate-300 leading-relaxed max-w-md">
        {BARBER_CONFIG.brand.subSlogan}
      </p>
    </Reveal>

    <Reveal immediate direction="up" delay={560} duration={720} distance={14}>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 mt-5 sm:mt-7">
        <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
          <button
            type="button"
            onClick={onOpenBooking}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-none btn-primary-royal min-h-[46px] sm:min-h-[44px] px-7 py-3 sm:py-3.5 text-[#f8fafc] text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer whitespace-nowrap"
          >
            <span>Agendar horário</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
          </button>
        </MagneticWrapper>

        <MagneticWrapper strength={0.14} className="w-full sm:w-auto">
          <a
            href="#barbearia"
            onClick={scrollToAbout}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-none btn-outline-chrome min-h-[46px] sm:min-h-[44px] px-7 py-3 sm:py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#f8fafc] border border-slate-300/25 cursor-pointer whitespace-nowrap text-center"
          >
            Conhecer a barbearia
          </a>
        </MagneticWrapper>
      </div>
    </Reveal>
  </div>
);

const HeroFooterBar: React.FC<{
  scrollToServices: (e: React.MouseEvent) => void;
  reducedMotion?: boolean;
}> = ({ scrollToServices, reducedMotion = false }) => (
  <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 w-full">
    {reducedMotion ? (
      <div className="h-px chrome-hairline w-full" />
    ) : (
      <Reveal immediate variant="line" delay={600} duration={780} className="h-px chrome-hairline w-full" />
    )}
    <div className="pt-3.5 sm:pt-5 flex items-center justify-between text-[10.5px] sm:text-[11px] tracking-[0.08em] sm:tracking-[0.14em] uppercase text-slate-400 gap-2 sm:gap-3">
      <span className="whitespace-nowrap tabular-nums">
        <span className="sm:hidden">Ter a Dom · 09:00 — 19:30</span>
        <span className="hidden sm:inline">{BARBER_CONFIG.contact.address.street} · Ter a Dom, 09:00 — 19:30</span>
      </span>
      <a
        href="#servicos"
        onClick={scrollToServices}
        className="group inline-flex items-center gap-1 sm:gap-1.5 hover:text-[#60a5fa] transition-colors duration-300 shrink-0 ml-auto min-h-[44px] sm:min-h-0 py-1 whitespace-nowrap"
      >
        <span>Explorar serviços</span>
        {reducedMotion ? (
          <span aria-hidden="true" className="inline-block">↓</span>
        ) : (
          <motion.span
            aria-hidden="true"
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: EDITORIAL_EASE }}
            className="inline-block"
          >
            ↓
          </motion.span>
        )}
      </a>
    </div>
  </div>
);

const DesktopHeroParallax: React.FC<{
  onOpenBooking: () => void;
  scrollToAbout: (e: React.MouseEvent) => void;
  scrollToServices: (e: React.MouseEvent) => void;
}> = ({ onOpenBooking, scrollToAbout, scrollToServices }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.2,
  });

  const bgY = useTransform(smoothScroll, [0, 1], [0, 88]);
  const bgOpacity = useTransform(smoothScroll, [0, 1], [1, 0.45]);
  const contentY = useTransform(smoothScroll, [0, 1], [0, -34]);
  const contentOpacity = useTransform(smoothScroll, [0, 0.78, 1], [1, 0.9, 0.15]);

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="relative min-h-[72vh] lg:min-h-[76vh] lg:max-h-[740px] flex flex-col justify-between pt-24 pb-6 bg-[#06070a] overflow-hidden"
    >
      <motion.div
        style={{ y: bgY, opacity: bgOpacity }}
        className="absolute -top-24 inset-x-0 bottom-0 z-0 hero-media-enter overflow-hidden transform-gpu"
      >
        <img
          src={BARBER_CONFIG.media.hero}
          alt="Barbeiro em atendimento na RD Barber Studio"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[64%_center] select-none hero-ken-burns grayscale-[88%] contrast-[1.12] brightness-[0.86] transform-gpu"
          referrerPolicy="no-referrer"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_36%,rgba(37,99,235,0.16),transparent_62%)] pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06070a] via-[#06070a]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-transparent to-[#06070a]/60" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10 w-full my-auto py-8 transform-gpu"
      >
        <HeroContentInner
          onOpenBooking={onOpenBooking}
          scrollToAbout={scrollToAbout}
        />
      </motion.div>

      <HeroFooterBar scrollToServices={scrollToServices} />
    </section>
  );
};

const MobileHeroParallax: React.FC<{
  onOpenBooking: () => void;
  scrollToAbout: (e: React.MouseEvent) => void;
  scrollToServices: (e: React.MouseEvent) => void;
}> = ({ onOpenBooking, scrollToAbout, scrollToServices }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // No mobile anima apenas translate3d (y) com folga superior (-top-14) para não expor faixa vazia nem causar repinturas
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="relative min-h-[88svh] flex flex-col justify-between pt-20 pb-5 bg-[#06070a] overflow-hidden"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute -top-14 inset-x-0 bottom-0 z-0 hero-media-enter overflow-hidden transform-gpu"
      >
        <img
          src={BARBER_CONFIG.media.hero}
          alt="Barbeiro em atendimento na RD Barber Studio"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[72%_20%] select-none hero-ken-burns grayscale-[88%] contrast-[1.12] brightness-[0.86] transform-gpu"
          referrerPolicy="no-referrer"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_36%,rgba(37,99,235,0.16),transparent_62%)] pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06070a] via-[#06070a]/88 to-[#06070a]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-transparent to-[#06070a]/60" />
      </motion.div>

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 max-w-[1360px] mx-auto px-4 w-full my-auto py-4 transform-gpu"
      >
        <HeroContentInner
          onOpenBooking={onOpenBooking}
          scrollToAbout={scrollToAbout}
        />
      </motion.div>

      <HeroFooterBar scrollToServices={scrollToServices} />
    </section>
  );
};

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const isDesktop = useIsDesktop(768);
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (e: React.MouseEvent, selector: string) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      const headerOffset = window.innerWidth < 640 ? 56 : 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    }
  };

  if (!shouldReduceMotion) {
    if (isDesktop) {
      return (
        <DesktopHeroParallax
          onOpenBooking={onOpenBooking}
          scrollToAbout={(e) => scrollToSection(e, '#barbearia')}
          scrollToServices={(e) => scrollToSection(e, '#servicos')}
        />
      );
    }

    return (
      <MobileHeroParallax
        onOpenBooking={onOpenBooking}
        scrollToAbout={(e) => scrollToSection(e, '#barbearia')}
        scrollToServices={(e) => scrollToSection(e, '#servicos')}
      />
    );
  }

  return (
    <section
      id="inicio"
      className="relative min-h-[88svh] sm:min-h-[72vh] lg:min-h-[76vh] lg:max-h-[740px] flex flex-col justify-between pt-20 sm:pt-24 pb-5 sm:pb-6 bg-[#06070a] overflow-hidden"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={BARBER_CONFIG.media.hero}
          alt="Barbeiro em atendimento na RD Barber Studio"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[72%_20%] sm:object-[64%_center] select-none grayscale-[88%] contrast-[1.12] brightness-[0.86]"
          referrerPolicy="no-referrer"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_36%,rgba(37,99,235,0.16),transparent_62%)] pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06070a] via-[#06070a]/88 sm:via-[#06070a]/80 to-[#06070a]/30 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-transparent to-[#06070a]/60" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 w-full my-auto py-4 sm:py-8">
        <HeroContentInner
          onOpenBooking={onOpenBooking}
          scrollToAbout={(e) => scrollToSection(e, '#barbearia')}
        />
      </div>

      <HeroFooterBar
        scrollToServices={(e) => scrollToSection(e, '#servicos')}
        reducedMotion
      />
    </section>
  );
};
