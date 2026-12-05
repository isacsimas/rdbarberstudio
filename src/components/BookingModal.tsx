import React, { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BARBER_CONFIG, ServiceItem } from '../data/barberConfig';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

const TIME_SLOTS = [
  '09:30', '10:30', '11:30', '14:00', '15:00', '16:30', '17:30', '18:30', '19:15',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || BARBER_CONFIG.services[0].id
  );

  // Próximas datas disponíveis (Terça a Domingo, sem sábado e sem segunda), memoizadas para evitar recalcular a cada digitação
  const availableDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    for (let i = 0; dates.length < 6 && i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const dayOfWeek = d.getDay();
      if (dayOfWeek !== 1 && dayOfWeek !== 6) {
        dates.push({
          dateStr: d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
          dayName: dayNames[dayOfWeek],
          fullDate: d.toISOString().split('T')[0],
        });
      }
    }
    return dates;
  }, []);

  const [selectedDate, setSelectedDate] = useState<string>(availableDates[0]?.dateStr || '');
  const [selectedTime, setSelectedTime] = useState<string>('15:00');
  const [clientName, setClientName] = useState<string>('');

  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
    }
  }, [initialServiceId, isOpen]);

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

  const currentService =
    BARBER_CONFIG.services.find((s) => s.id === selectedServiceId) || BARBER_CONFIG.services[0];

  const namePart = clientName.trim() ? `Nome: ${clientName.trim()}\n` : '';
  const message =
    `Olá! Gostaria de agendar um horário na RD Barber Studio.\n` +
    `${namePart}Serviço: ${currentService.name} (${currentService.formattedPrice})\n` +
    `Dia: ${selectedDate}\n` +
    `Horário: ${selectedTime}`;

  const whatsappUrl = `https://wa.me/${BARBER_CONFIG.contact.whatsapp}?text=${encodeURIComponent(message)}`;

  const handleConfirmClick = () => {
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
            className="relative w-full max-w-xl max-h-[92dvh] sm:max-h-[90dvh] overflow-y-auto overscroll-contain bg-[#0a0c12] border-t sm:border border-slate-300/18 shadow-[0_24px_80px_-16px_rgba(29,78,216,0.38)] px-4 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-8 text-[#f8fafc] transform-gpu"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-slate-400 hover:text-[#60a5fa] transition-colors p-2 cursor-pointer"
              aria-label="Fechar janela"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 pb-4 border-b border-slate-300/12 pr-10">
              <h2 id="booking-modal-title" className="text-2xl sm:text-3xl font-heading tracking-[0.04em] text-[#f8fafc]">
                RESERVAR HORÁRIO
              </h2>
            </div>

            <div className="space-y-5 sm:space-y-6">
              <div>
                <label htmlFor="booking-client-name" className="block text-xs uppercase tracking-[0.14em] text-slate-400 font-medium mb-2">
                  Seu Nome (Opcional)
                </label>
                <input
                  id="booking-client-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Como prefere ser chamado"
                  autoComplete="name"
                  className="w-full rounded-none bg-[#0f131d] border border-slate-300/12 focus:border-[#3b82f6] text-[#f8fafc] placeholder:text-slate-500 text-base sm:text-sm px-4 py-3 outline-none transition-colors"
                />
              </div>

              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-slate-400 font-medium mb-2.5">
                  Serviço
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {BARBER_CONFIG.services.map((service: ServiceItem) => {
                    const isSelected = selectedServiceId === service.id;
                    return (
                      <button
                        type="button"
                        key={service.id}
                        onClick={() => setSelectedServiceId(service.id)}
                        className={`rounded-none text-left min-h-[52px] p-3 border transition-all duration-200 text-sm flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'border-[#3b82f6] bg-[#1d4ed8]/18 text-[#f8fafc] shadow-[0_0_18px_-8px_rgba(59,130,246,0.5)]'
                            : 'border-slate-300/12 bg-[#0f131d] text-slate-300 hover:border-slate-300/30'
                        }`}
                      >
                        <div className="font-heading tracking-wide text-base">{service.name}</div>
                        <div className="text-sm font-semibold text-[#60a5fa] tabular-nums">
                          {service.formattedPrice}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-slate-400 font-medium mb-2.5">
                  Dia
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {availableDates.map((d) => {
                    const isSelected = selectedDate === d.dateStr;
                    return (
                      <button
                        type="button"
                        key={d.fullDate}
                        onClick={() => setSelectedDate(d.dateStr)}
                        className={`rounded-none min-h-[50px] px-2 py-2 border text-center transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'border-[#3b82f6] bg-[#1d4ed8]/18 text-[#f8fafc] shadow-[0_0_16px_-8px_rgba(59,130,246,0.5)]'
                            : 'border-slate-300/12 bg-[#0f131d] text-slate-400 hover:border-slate-300/30'
                        }`}
                      >
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">
                          {d.dayName}
                        </div>
                        <div className="text-sm font-semibold tabular-nums">{d.dateStr}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-slate-400 font-medium mb-2.5">
                  Horário
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {TIME_SLOTS.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        type="button"
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`rounded-none min-h-[44px] py-2.5 text-center border text-xs tracking-wide tabular-nums transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'border-[#3b82f6] bg-[#1d4ed8]/22 text-[#f8fafc] font-semibold shadow-[0_0_14px_-6px_rgba(59,130,246,0.5)]'
                            : 'border-slate-300/12 bg-[#0f131d] text-slate-400 hover:border-slate-300/30'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 bg-[#0f131d] border border-[#3b82f6]/40 text-xs text-slate-300 flex items-center justify-between">
                <div>
                  <div className="text-[#f8fafc] font-medium">
                    {currentService.name}
                  </div>
                  <div className="text-slate-400 mt-0.5 tabular-nums">
                    {selectedDate} às {selectedTime}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-slate-400">Valor</div>
                  <div className="text-base font-semibold text-[#60a5fa] tabular-nums">
                    {currentService.formattedPrice}
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleConfirmClick}
                  className="w-full inline-flex items-center justify-center rounded-none btn-primary-royal min-h-[48px] py-3.5 px-6 text-[#f8fafc] font-semibold text-xs uppercase tracking-[0.18em] cursor-pointer"
                >
                  Confirmar pelo WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
