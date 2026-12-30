# History.com — Contexto do Projeto

## O que é
Plataforma web educacional de História em português, para estudantes, professores e curiosos.
Proposta: aprender História com contexto, fontes citadas e transparência sobre as imagens.
Pilares do produto: 01 Descubra (acervo de temas), 02 Verifique (fontes e notas de imagem), 03 Contribua (usuários enviam conteúdo, moderadores aprovam).

## Stack
React + Vite + TailwindCSS. Sem novas dependências sem aprovação prévia.
Fonte única: Roboto Mono. Tema escuro: ink #0B0A08, surface #14120F, gold #C9A24B, cream #F5EFE3, muted #A89F8D.

## Páginas (rotas atuais e alvo)
- / — Landing: hero, pilares, destaques, newsletter, footer
- /acervo — Lista de temas com busca e filtros (a implementar)
- /tema/:slug — Página do tema (a implementar; atualmente existe /content/:id)
- /quiz — Quiz geral
- /contribuir — Formulário de envio de conteúdo (a implementar proteção de login; atualmente existe /contribute)
- /contato — Contato (atualmente /contact)
- /login — Autenticação
- /painel — Área do usuário (a implementar; atualmente existe /dashboard)
- /moderacao — Fila de aprovação (a implementar; atualmente existe /moderation)

## Regras de produto inegociáveis
1. Todo tema tem slug, categoria, era, título, subtítulo, resumo, 6 imagens, linha do tempo, seções, fontes e quiz.
2. Toda imagem tem alt, legenda e notaImagem. Imagem gerada ou reconstrução nunca é apresentada como foto documental.
3. Todo tema cita fontes reais. Nunca inventar autor, livro ou data.
4. Conteúdo novo entra como dado, nunca como JSX hardcoded numa página.
5. Estados de loading, erro e vazio são obrigatórios em toda tela que busca dados. Nunca exibir erro técnico cru.
6. Acessibilidade: um H1 por página, foco visível, alt em imagens, contraste AA, navegação por teclado.
7. Mobile-first. Verificar 375px, 768px e 1440px.

## Arquitetura alvo
Frontend/src/
  app/            rotas e layout raiz
  pages/          uma pasta por página, composição
  components/ui/  componentes genéricos
  components/     componentes de domínio
  data/           conteúdo local/seed tipado
  services/       acesso a dados, fallback e auth
  hooks/          hooks reutilizáveis
  types/          tipos compartilhados
  utils/          funções puras

## Regras de código
- TypeScript estrito; sem any sem justificativa.
- Páginas não fazem fetch direto: usam hooks, que usam services.
- Componentes de UI não conhecem regra de negócio nem importam de data/.
- Props tipadas com interfaces nomeadas.
- Um componente por arquivo; nome do arquivo = nome do componente.
- Tailwind usa tokens do tema; sem hex solto no JSX.
- Sem duplicar lógica.
- Não alterar rotas, auth ou contratos de API sem avisar e justificar.
- Antes de codar: listar arquivos criados/alterados.
- Depois: resumo curto e build/lint executados.
