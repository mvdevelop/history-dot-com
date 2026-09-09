import type { QuizQuestion } from '../types/content'

/** Perguntas do quiz "Teste seus conhecimentos". */
export const quizQuestions: QuizQuestion[] = [
  {
    question:
      'Qual evento histórico é considerado o marco inicial da Revolução Francesa?',
    options: ['A Queda da Bastilha', 'O Congresso de Viena', 'A Revolta de Praga', 'A Pax Romana'],
    answerIndex: 0,
  },
  {
    question: 'O Império Romano foi fundado por qual imperador?',
    options: ['Júlio César', 'Augusto César', 'Nero', 'Constantino'],
    answerIndex: 1,
  },
  {
    question: 'Em que época floresceu o Renascimento?',
    options: ['Séculos XIV a XVII', 'Séculos V a X', 'Séculos XVIII a XIX', 'Século XX'],
    answerIndex: 0,
  },
  {
    question: 'Quem liderou os mongóis na fundação do maior império contíguo da história?',
    options: ['Kublai Khan', 'Átila', 'Gengis Khan', 'Tamerlão'],
    answerIndex: 2,
  },
  {
    question: 'A Revolução Industrial transformou a economia de que séculos?',
    options: ['Séculos XVIII e XIX', 'Séculos X e XI', 'Séculos XIV e XV', 'Século XXI'],
    answerIndex: 0,
  },
  {
    question: 'Qual civilização pré-colombiana construiu Machu Picchu?',
    options: ['Astecas', 'Maias', 'Incas', 'Olmecas'],
    answerIndex: 2,
  },
  {
    question: 'A queda do muro de Berlim ocorreu em qual ano?',
    options: ['1985', '1989', '1991', '1979'],
    answerIndex: 1,
  },
  {
    question: 'Qual desses eventos marcou o início da era da guerra fria ideológica?',
    options: [
      'A Segunda Guerra Mundial',
      'A Primeira Guerra Mundial',
      'A Revolução Industrial',
      'A Queda de Roma',
    ],
    answerIndex: 0,
  },
]