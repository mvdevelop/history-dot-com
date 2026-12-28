export interface ContactValues {
  nome: string
  email: string
  assunto: string
  mensagem: string
}

export interface ContactErrors {
  nome?: string
  email?: string
  assunto?: string
  mensagem?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Valida os campos do formulário de contato. Retorna objeto com erros vazio se válido. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}

  if (!values.nome.trim()) errors.nome = 'Nome é obrigatório'
  if (!values.assunto.trim()) errors.assunto = 'Assunto é obrigatório'
  if (values.mensagem.trim().length < 10)
    errors.mensagem = 'Mensagem deve ter pelo menos 10 caracteres'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Informe um e-mail válido'

  return errors
}