import type { Slide } from '../types/content'

/** Imagens públicas do Wikimedia Commons para o modo local sem Supabase. */
export const slides: Slide[] = [
  {
    id: 1,
    image: '/img-content/egito.webp',
    title: 'Civilizações que permanecem',
    caption: 'Monumentos, ideias e sociedades que continuam a explicar o mundo em que vivemos.',
    alt: 'Templo de Abu Simbel no Egito',
  },
  {
    id: 2,
    image: '/img-content/grecia.webp',
    title: 'Ideias que atravessam séculos',
    caption: 'Explore os acontecimentos, pessoas e movimentos que transformaram a experiência humana.',
    alt: 'Acrópole de Atenas ao entardecer',
  },
  {
    id: 3,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Battle_of_Gettysburg%2C_by_Kurz_and_Allison.jpg/1600px-Battle_of_Gettysburg%2C_by_Kurz_and_Allison.jpg',
    title: 'Uma história feita de perspectivas',
    caption: 'Leia, compare fontes e contribua para um acervo histórico mais aberto e verificável.',
    alt: 'Pintura histórica da Batalha de Gettysburg',
  },
]
