import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Contact } from './Contact'

function fillValidForm() {
  fireEvent.change(screen.getByLabelText(/Nome/), {
    target: { value: 'João Silva' },
  })
  fireEvent.change(screen.getByLabelText(/E-mail/), {
    target: { value: 'joao@exemplo.com' },
  })
  fireEvent.change(screen.getByLabelText(/Assunto/), {
    target: { value: 'Sugestão de conteúdo' },
  })
  fireEvent.change(screen.getByLabelText(/Mensagem/), {
    target: { value: 'Que tal um artigo sobre os vikings?' },
  })
}

describe('Contact', () => {
  it('valida campos obrigatórios no submit vazio', async () => {
    render(<Contact />)

    fireEvent.click(screen.getByRole('button', { name: /enviar/i }))

    expect(await screen.findByText('Nome é obrigatório')).toBeInTheDocument()
    expect(screen.getByText('Informe um e-mail válido')).toBeInTheDocument()
    expect(screen.getByText('Assunto é obrigatório')).toBeInTheDocument()
    expect(screen.getByText(/10 caracteres/)).toBeInTheDocument()
  })

  it('envia a mensagem quando válido', async () => {
    render(<Contact />)
    fillValidForm()

    fireEvent.click(screen.getByRole('button', { name: /enviar/i }))

    // Envio simulado tem delay de 900ms — aguarda ativamente o estado de sucesso.
    await waitFor(
      () => expect(screen.getByText(/Mensagem enviada com sucesso/)).toBeInTheDocument(),
      { timeout: 3000 },
    )
  })
})