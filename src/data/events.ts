import { ref } from 'vue';

export interface Evento {
  id: number;
  name: string;
  date: string;
  location: string;
  description: string;
  isFavorite: boolean;
}

const eventos = ref<Evento[]>([
  {
    id: 1,
    name: 'Show da Banda Rock',
    date: '15/04/2026',
    location: 'Parque da Cidade',
    description: 'Um show de rock imperdível com a banda mais quente do momento!',
    isFavorite: false,
  },
  {
    id: 2,
    name: 'Palestra sobre IA',
    date: '20/04/2026',
    location: 'Centro de Convenções',
    description: 'Descubra as últimas tendências em Inteligência Artificial com especialistas da área.',
    isFavorite: false,
  },
  {
    id: 3,
    name: 'Maratona Solidária',
    date: '01/05/2026',
    location: 'Orla da Praia',
    description: 'Corra por uma boa causa! Participe da nossa maratona e ajude quem precisa.',
    isFavorite: false,
  },
  {
    id: 4,
    name: 'Workshop de Fotografia',
    date: '10/05/2026',
    location: 'Estúdio Criativo',
    description: 'Aprenda técnicas de fotografia com profissionais renomados. Traga sua câmera!',
    isFavorite: false,
  },
  {
    id: 5,
    name: 'Campeonato de E-sports',
    date: '25/05/2026',
    location: 'Arena Gamer',
    description: 'Venha torcer pelos melhores jogadores e-sports da região!',
    isFavorite: false,
  },
]);

export const useEventos = () => {
  const getEventos = () => eventos.value;

  const getEventoById = (id: number) => {
    return eventos.value.find(evento => evento.id === id);
  };

  const toggleFavorite = (id: number) => {
    const evento = eventos.value.find(e => e.id === id);
    if (evento) {
      evento.isFavorite = !evento.isFavorite;
    }
  };

  return {
    eventos,
    getEventos,
    getEventoById,
    toggleFavorite,
  };
};
