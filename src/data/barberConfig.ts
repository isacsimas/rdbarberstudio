/**
 * RD BARBER STUDIO - Configuração Central da Barbearia
 * 
 * Todas as informações comerciais, serviços, preços, fotos, horários
 * e dados de contato estão concentrados aqui para fácil personalização
 * por qualquer proprietário ou agência.
 */

// Importação das fotografias e artes da marca
import heroImage from '../assets/images/hero_barber_editorial_1795821465800.jpg';

export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  formattedPrice: string;
  durationMinutes: number;
  description: string;
  badge?: string;
  category: 'cabelo' | 'barba' | 'combo' | 'acabamento';
}

export const BARBER_CONFIG = {
  // Identidade da Marca
  brand: {
    name: 'RD BARBER STUDIO',
    shortName: 'RD',
    logo: '/assets/aistudio/image_500e1cd0.png',
    slogan: 'PRECISÃO QUE SE TRANSFORMA EM ARTE.',
    subSlogan: 'Cortes precisos, acabamento impecável e uma experiência feita para quem valoriza o próprio estilo.',
    foundedYear: 2021,
  },

  // Contato e Localização
  contact: {
    whatsapp: '5571996362143',
    whatsappDisplay: '(71) 99636-2143',
    instagram: 'rdbarberstudiio',
    instagramUrl: 'https://instagram.com/rdbarberstudiio',
    address: {
      street: 'Rua Antônio de Freitas, 231',
      district: '1º Andar',
      city: 'Salvador',
      state: 'BA',
      cep: '40000-000',
    },
    hours: [
      { days: 'TERÇA A DOMINGO', time: '09:00 — 19:30', isOpen: true },
      { days: 'SEGUNDA-FEIRA', time: 'FECHADO', isOpen: false },
      { days: 'AGENDAMENTOS', time: 'Sextas e Sábados', isOpen: true },
    ],
  },

  // Lista de Serviços e Valores (Fáceis de alterar)
  services: [
    {
      id: 'corte',
      name: 'CORTE',
      price: 40,
      formattedPrice: 'R$ 40',
      durationMinutes: 40,
      category: 'cabelo',
      description: 'Corte clássico ou contemporâneo executado na tesoura e máquina, com lavagem e finalização.',
    },
    {
      id: 'barba',
      name: 'BARBA',
      price: 30,
      formattedPrice: 'R$ 30',
      durationMinutes: 30,
      category: 'barba',
      description: 'Desenho e aparo na navalha com espuma de barbear, loção calmante e óleo para os fios.',
    },
    {
      id: 'corte-barba',
      name: 'CORTE + BARBA',
      price: 65,
      formattedPrice: 'R$ 65',
      durationMinutes: 65,
      category: 'combo',
      badge: 'MAIS PEDIDO',
      description: 'Alinhamento completo de cabelo e barba na mesma sessão, com acabamento na lâmina e hidratação.',
    },
    {
      id: 'degrade',
      name: 'DEGRADÊ',
      price: 45,
      formattedPrice: 'R$ 45',
      durationMinutes: 45,
      category: 'cabelo',
      description: 'Disfarce gradual na zero ou navalha, com transição limpa e contornos definidos.',
    },
    {
      id: 'acabamento',
      name: 'ACABAMENTO',
      price: 20,
      formattedPrice: 'R$ 20',
      durationMinutes: 20,
      category: 'acabamento',
      description: 'Manutenção de pezinho, costeletas e linha da nuca na lâmina para prolongar o corte.',
    },
    {
      id: 'sobrancelha',
      name: 'SOBRANCELHA',
      price: 15,
      formattedPrice: 'R$ 15',
      durationMinutes: 15,
      category: 'acabamento',
      description: 'Limpeza discreta na navalha ou pinça, mantendo o desenho natural do rosto.',
    },
  ] as ServiceItem[],

  // Imagens Principais
  media: {
    hero: heroImage,
    about: '/assets/aistudio/image_1fbccfa5.png',
  },
};
