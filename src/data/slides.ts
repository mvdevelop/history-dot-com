import type { Slide } from '../types/content'

/**
 * Slides do carrossel da home.
 * Usam URLs PÚBLICAS do storage (sem token de assinatura/expiração).
 *
 * Requisito de setup: criar o bucket público `history-images` e subir
 * as imagens em `history-images/slides/` (ver schema no README).
 */
export const slides: Slide[] = [
  {
    id: 1,
    image:
      'https://pyeefbssdgedhifudsar.supabase.co/storage/v1/object/public/history-dot-com/slides-images/egypt-wall.jpg',
    title: 'Egito Antigo',
    caption:
      'A terra dos faraós: monumentos milenares, hieróglifos e uma das civilizações mais duradouras da história.',
    alt: 'Mural de parede do Egito Antigo com hieróglifos',
  },
  {
    id: 2,
    image:
      'https://pyeefbssdgedhifudsar.supabase.co/storage/v1/object/public/history-dot-com/slides-images/banner-history.jpg',
    title: 'Grandes Civilizações',
    caption:
      'Dos impérios antigos às revoluções modernas: conheça os capítulos que moldaram o mundo em que vivemos.',
    alt: 'Artefatos históricos e símbolos de civilizações antigas',
  },
  {
    id: 3,
    image:
      'https://pyeefbssdgedhifudsar.supabase.co/storage/v1/object/public/history-dot-com/slides-images/african-wall.jpg',
    title: 'África Ancestral',
    caption:
      'Reinos e povos que construíram culturas riquíssimas muito antes da colonização europeia.',
    alt: 'Padrões e entalhes de parede da África ancestral',
  },
]