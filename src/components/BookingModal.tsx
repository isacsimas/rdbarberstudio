import React, { useEffect } from 'react';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BARBER_CONFIG, ServiceItem } from '../data/barberConfig';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

const WHATSAPP_CONSULTATION_MESSAGE =
  'Olá! Gostaria de consultar os horários disponíveis para sexta-feira ou sábado.';

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
}) => {
  // Travamento seguro do scroll de fundo e suporte à tecla ESC
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const selectedService: ServiceItem | undefined = initialServiceId
    ? BARBER_CONFIG.services.find((s) => s.id === initialServiceId)
    : undefined;

  const whatsappUrl = `https://wa.me/${BARBER_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    WHATSAPP_CONSULTATION_MESSAGE
  )}`;

  const handleConsultClick = () => {
    window.setTimeout(() => onClose(), 120);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="booking-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/92 sm:bg-black/85 sm:backdrop-blur-sm overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            key="booking-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-lg max-h-[92dvh] sm:max-h-[90dvh] overflow-y-auto overscroll-contain bg-[#0a0c12] border-t sm:border border-slate-300/18 shadow-[0_24px_80px_-16px_rgba(29,78,216,0.38)] px-5 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-8 text-[#f8fafc] transform-gpu"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Detalhe metálico superior e brilho discreto dark luxury */}
            <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-px chrome-hairline" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 right-0 w-64 h-64 bg-[radial-gradient(circle,rgba(37,99,235,0.14),transparent_70%)]"
            />

            <button
              type="button"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-slate-400 hover:text-[#60a5fa] transition-colors p-2 cursor-pointer"
              aria-label="Fechar janela"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabeçalho Editorial */}
            <div className="relative mb-6 pb-5 border-b border-slate-300/12 pr-10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#60a5fa] mb-1.5">
                {BARBER_CONFIG.brand.name}
              </p>
              <h2
                id="booking-modal-title"
                className="text-3xl sm:text-4xl font-heading tracking-[0.04em] text-[#f8fafc] uppercase leading-none"
              >
                AGENDAMENTO
              </h2>
            </div>

            {/* Apresentação Limpa e Sofisticada sem Formulário Administrativo */}
            <div className="relative space-y-6">
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                Para oferecer um atendimento calmo e sem espera, os agendamentos acontecem às{' '}
                <span className="text-[#f8fafc] font-medium">sextas-feiras e sábados</span>,{' '}
                mediante agendamento prévio diretamente pelo WhatsApp.
              </p>

              {/* Bloco Metálico de Informações de Atendimento */}
              <div className="bg-[#06070a] border border-slate-300/15 divide-y divide-slate-300/10">
                <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                  <span className="text-xs uppercase tracking-[0.14em] text-slate-400">
                    Agendamentos
                  </span>
                  <span className="font-heading text-base sm:text-lg tracking-[0.05em] text-[#f8fafc] uppercase text-right">
                    Sextas-feiras e Sábados
                  </span>
                </div>

                <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                  <span className="text-xs uppercase tracking-[0.14em] text-slate-400">
                    Modalidade
                  </span>
                  <span className="font-heading text-base sm:text-lg tracking-[0.05em] text-[#60a5fa] uppercase text-right">
                    Agendamento prévio
                  </span>
                </div>

                {selectedService && (
                  <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.14em] text-slate-400">
                      Serviço escolhido
                    </span>
                    <span className="font-heading text-base tracking-[0.04em] text-[#f8fafc] uppercase tabular-nums text-right">
                      {selectedService.name}{' '}
                      <span className="text-[#60a5fa]">· {selectedService.formattedPrice}</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Botão Destacado para Consulta Direta no WhatsApp */}
              <div className="pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleConsultClick}
                  className="group w-full inline-flex items-center justify-center gap-2.5 rounded-none btn-primary-royal min-h-[50px] py-3.5 px-6 text-[#f8fafc] font-semibold text-xs uppercase tracking-[0.16em] cursor-pointer text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>CONSULTAR HORÁRIOS DISPONÍVEIS</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
