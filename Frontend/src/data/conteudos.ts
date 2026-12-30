import type { ImagemTema } from '../types/conteudo'

export interface ConteudoImagem extends ImagemTema {
  /** Compatibilidade temporária com os itens legados. */
  imagem?: string
}

export interface ConteudoLegado {
  slug: string
  imagem: string
  alt: string
  legenda: string
  notaImagem: string
  categoria?: string
  era?: string
  titulo?: string
  subtitulo?: string
  resumo?: string
  tempoLeituraMin?: number
  destaque?: boolean
  imagens?: ImagemTema[]
  linhaDoTempo?: LinhaDoTempoItem[]
  secoes?: SecaoTema[]
  fontes?: Fonte[]
  quiz?: PerguntaQuiz[]
}

type LinhaDoTempoItem = import('../types/conteudo').EventoLinhaDoTempo
type SecaoTema = import('../types/conteudo').SecaoTema
type Fonte = import('../types/conteudo').Fonte
type PerguntaQuiz = import('../types/conteudo').PerguntaQuiz

/** Metadados editoriais e conteúdos longos do acervo. */
export const conteudos: ConteudoLegado[] = [
  { slug: 'roma-coliseu', imagem: '/img-content/banners/coliseu.webp', alt: 'Gravura antiga do Coliseu de Roma com vegetação nas ruínas', legenda: 'Coliseu em gravura do século XIX — estilo de ilustração histórica', notaImagem: 'Imagem gerada digitalmente em estilo de gravura antiga, para fins ilustrativos.' },
  { slug: 'egito-gize', imagem: '/img-content/banners/egito.webp', alt: 'Vista aérea das pirâmides de Gizé e da Esfinge no planalto desértico', legenda: 'Necrópole de Gizé em vista aérea — disposição das três pirâmides', notaImagem: 'Imagem gerada digitalmente para fins ilustrativos.' },
  { slug: 'grecia-partenon', imagem: '/img-content/banners/grecia.webp', alt: 'Ilustração didática do Partenon reconstruído e colorido na Atenas antiga', legenda: 'Reconstrução do Partenon no século V a.C. — ilustração didática', notaImagem: 'Reconstrução artística gerada digitalmente. As cores e detalhes são interpretação, não registro exato.' },
  { slug: 'mesopotamia-babilonia', imagem: '/img-content/banners/babilonia.webp', alt: 'Portão de Ishtar reconstruído com tijolos azuis em galeria de museu', legenda: 'Portão de Ishtar reconstruído — Museu de Pérgamo, Berlim', notaImagem: 'Imagem gerada digitalmente para fins ilustrativos, a partir do aspecto da reconstrução museológica.' },
  { slug: 'maias-chichen-itza', imagem: '/img-content/banners/maias.webp', alt: 'Fotografia antiga em preto e branco de pirâmide maia coberta por vegetação durante escavações', legenda: 'Chichén Itzá antes da restauração completa — estilo de foto de arquivo', notaImagem: 'Imagem gerada digitalmente em estilo de fotografia de arquivo. Não é documento histórico original.' },
  {
    slug: 'revolucao-neolitica', categoria: 'História Geral', era: 'Pré-História', titulo: 'Revolução Neolítica',
    subtitulo: 'A transição da caça e coleta para a agricultura e a vida em aldeias, a partir de cerca de 10.000 a.C.',
    resumo: 'Entre cerca de 10.000 e 4.000 a.C., grupos humanos em várias regiões do mundo passaram a cultivar plantas e criar animais. Essa mudança, chamada de Revolução Neolítica, permitiu aldeias permanentes, crescimento populacional e, séculos depois, as primeiras cidades e Estados.',
    imagem: '/img-content/tema01-revolucao-neolitica/vamos-seguir-agora-para-a-prxima-implementao-quero.webp', alt: 'Pilares de pedra em forma de T nos recintos circulares de Göbekli Tepe', legenda: 'Göbekli Tepe, Turquia — cerca de 9500 a.C.', notaImagem: 'Imagem gerada digitalmente para fins ilustrativos.', tempoLeituraMin: 8, destaque: true,
    imagens: [
      { src: '/img-content/tema01-revolucao-neolitica/vamos-seguir-agora-para-a-prxima-implementao-quero.webp', alt: 'Pilares de pedra em T em Göbekli Tepe', legenda: 'Göbekli Tepe, um dos mais antigos conjuntos monumentais conhecidos, construído por caçadores-coletores.', notaImagem: 'Imagem gerada digitalmente para fins ilustrativos.' },
      { src: '/img-content/tema01-revolucao-neolitica/vamos-seguir-agora-para-a-prxima-implementao-quero (1).webp', alt: 'Ilustração de aldeia neolítica com casas de barro e entradas pelo telhado', legenda: 'Reconstrução didática de Çatalhöyük, aldeia neolítica na atual Turquia.', notaImagem: 'Ilustração gerada digitalmente. Reconstrução interpretativa.' },
      { src: '/img-content/tema01-revolucao-neolitica/vamos-seguir-agora-para-a-prxima-implementao-quero (2).webp', alt: 'Espigas e grãos de trigo selvagem e domesticado lado a lado', legenda: 'Trigo selvagem e domesticado: a seleção humana favoreceu grãos maiores que não se soltavam da espiga.', notaImagem: 'Imagem gerada digitalmente para fins ilustrativos.' },
      { src: '/img-content/tema01-revolucao-neolitica/vamos-seguir-agora-para-a-prxima-implementao-quero (3).webp', alt: 'Machados de pedra polida, foice de sílex, ponta de flecha e mó de pedra', legenda: 'Instrumentos neolíticos: pedra polida, foice para colheita e mó para moer grãos.', notaImagem: 'Imagem gerada digitalmente para fins ilustrativos.' },
      { src: '/img-content/tema01-revolucao-neolitica/vamos-seguir-agora-para-a-prxima-implementao-quero (4).webp', alt: 'Vaso de cerâmica neolítico pintado com motivos geométricos', legenda: 'Cerâmica pintada neolítica, usada para armazenar e cozinhar alimentos.', notaImagem: 'Imagem gerada digitalmente para fins ilustrativos.' },
      { src: '/img-content/tema01-revolucao-neolitica/vamos-seguir-agora-para-a-prxima-implementao-quero (5).webp', alt: 'Mapa esquemático do Crescente Fértil com os rios Tigre, Eufrates e Nilo', legenda: 'O Crescente Fértil, arco de terras entre o Nilo, o Levante e a Mesopotâmia.', notaImagem: 'Mapa esquemático gerado digitalmente, sem precisão cartográfica.' },
    ],
    linhaDoTempo: [
      { data: 'c. 9500 a.C.', evento: 'Construção dos recintos de Göbekli Tepe, ainda por caçadores-coletores.' },
      { data: 'c. 9000 a.C.', evento: 'Cultivo inicial de trigo e cevada no Levante.' },
      { data: 'c. 8000 a.C.', evento: 'Domesticação de cabras e ovelhas; aldeias como Jericó se consolidam.' },
      { data: 'c. 7500 a.C.', evento: 'Çatalhöyük reúne milhares de habitantes em casas de barro.' },
      { data: 'c. 7000 a.C.', evento: 'Agricultura se espalha pela Europa; arroz é cultivado na China e milho, nas Américas, em processos independentes.' },
      { data: 'c. 6000 a.C.', evento: 'Cerâmica, tecelagem e irrigação se difundem; surgem excedentes alimentares.' },
    ],
  },
]
