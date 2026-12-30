export interface ConteudoImagem {
  slug: string
  imagem: string
  alt: string
  legenda: string
  notaImagem: string
}

/** Metadados editoriais das imagens do acervo. */
export const conteudos: ConteudoImagem[] = [
  {
    slug: 'roma-coliseu',
    imagem: '/img-content/coliseu.webp',
    alt: 'Gravura antiga do Coliseu de Roma com vegetação nas ruínas',
    legenda: 'Coliseu em gravura do século XIX — estilo de ilustração histórica',
    notaImagem: 'Imagem gerada digitalmente em estilo de gravura antiga, para fins ilustrativos.',
  },
  {
    slug: 'egito-gize',
    imagem: '/img-content/egito.webp',
    alt: 'Vista aérea das pirâmides de Gizé e da Esfinge no planalto desértico',
    legenda: 'Necrópole de Gizé em vista aérea — disposição das três pirâmides',
    notaImagem: 'Imagem gerada digitalmente para fins ilustrativos.',
  },
  {
    slug: 'grecia-partenon',
    imagem: '/img-content/grecia.webp',
    alt: 'Ilustração didática do Partenon reconstruído e colorido na Atenas antiga',
    legenda: 'Reconstrução do Partenon no século V a.C. — ilustração didática',
    notaImagem: 'Reconstrução artística gerada digitalmente. As cores e detalhes são interpretação, não registro exato.',
  },
  {
    slug: 'mesopotamia-babilonia',
    imagem: '/img-content/babilonia.webp',
    alt: 'Portão de Ishtar reconstruído com tijolos azuis em galeria de museu',
    legenda: 'Portão de Ishtar reconstruído — Museu de Pérgamo, Berlim',
    notaImagem: 'Imagem gerada digitalmente para fins ilustrativos, a partir do aspecto da reconstrução museológica.',
  },
  {
    slug: 'maias-chichen-itza',
    imagem: '/img-content/maias.webp',
    alt: 'Fotografia antiga em preto e branco de pirâmide maia coberta por vegetação durante escavações',
    legenda: 'Chichén Itzá antes da restauração completa — estilo de foto de arquivo',
    notaImagem: 'Imagem gerada digitalmente em estilo de fotografia de arquivo. Não é documento histórico original.',
  },
]
