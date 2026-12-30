# 🕒 History.com

Plataforma educativa que reúne os grandes momentos da história — civilizações, impérios e revoluções — em um app moderno, rápido e interativo.

Projeto **TypeScript** (**React 19 + Vite 7 + Tailwind CSS v4 + API local**) pensado para demonstrar boas práticas de desenvolvimento front-end:
tipagem estrita, arquitetura por camadas, testes automatizados, CI e acessibilidade.

## ✨ Funcionalidades

- 🔐 **Autenticação** com Supabase (e-mail/senha + Google/Facebook) e logout
- 🏛️ **Acervo de conteúdos** carregado do Supabase (Postgres) com RLS
- 🖼️ **Imagens públicas** via Supabase Storage (sem URLs que expiram)
- 🔍 **Busca** com ignorância de acentos/caixa por nome e descrição
- 📄 **Página de detalhes** por conteúdo (rotas reais com React Router)
- 🧠 **Quiz interativo** com feedback e placar
- ✉️ **Formulário de contato** com validação (envio simulado, sem servidor)
- 🎨 **Design dark moderno** em Tailwind v4, responsivo e acessível (a11y)
- ✅ **Testes** (Vitest + Testing Library) e **CI** (GitHub Actions)

## 🛠️ Stack

| Camada | Tecnologia |
|---|---|
| Framework | React 19 |
| Build | Vite 7 |
| Linguagem | TypeScript 5 (strict) |
| Estilo | Tailwind CSS v4 |
| Backend/BaaS | json-server local ou ASP.NET Core 8 |
| Rotas | React Router v7 |
| Ícones | react-icons |
| Testes | Vitest + Testing Library + jsdom |
| CI | GitHub Actions |

## 📦 Como rodar

Pré-requisito: Node.js 22+.

O projeto está temporariamente configurado para usar um backend local mock com `json-server`. A integração com Supabase foi mantida no código para uma etapa futura, mas não é necessária para executar a aplicação agora.

```bash
# 1. Clone
git clone https://github.com/mvdevelop/vite-supabase-history.git
cd vite-supabase-history

# 2. Instale as dependências
cd Frontend
npm install

# 3. Rode a API mock em um terminal
npm run dev:api
# → http://localhost:3001

# 4. Em outro terminal, rode o frontend
npm run dev
# → http://localhost:5173

# Ou rode os dois processos juntos
npm run dev:all
```

### Configuração opcional do backend

O modo padrão usa o json-server local com `Frontend/mock/db.json`. Para usar o backend ASP.NET Core, defina `VITE_DATA_SOURCE=backend` e `VITE_API_URL` no ambiente do frontend, e execute o projeto em `Backend/` com o SDK .NET 8.

As imagens da landing page ficam em `Frontend/public/img-content/` e são servidas como arquivos estáticos locais.

## 📜 Scripts

| Script | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento (HMR) |
| `npm run build` | Typecheck (`tsc -b`) + build de produção |
| `npm run typecheck` | Checagem de tipos (strict) |
| `npm run lint` | ESLint (estilos + hooks + TS) |
| `npm run test` | Rodar testes em modo watch |
| `npm run test:run` | Rodar testes uma vez (CI) |
| `npm run preview` | Pré-visualizar o build |

## 📁 Estrutura

```
Frontend/
├── src/
├── main.tsx / App.tsx / index.css   # Entrada, router + gate de auth, Tailwind
├── components/                      # UI reutilizável (Header, Cards, Carousel…)
├── pages/                           # Login, Home, ContentDetail, Quiz, Contact, 404
├── hooks/                           # useContent, useContentById, useSession
├── lib/                             # supabase (cliente), filter, validate (puros)
├── types/                           # Content e Database (generic do Supabase)
├── data/                            # slides e quiz (estáticos)
└── test/                            # setup e fixtures dos testes
```

Detalhes de arquitetura que valem nota:

- **Cliente Supabase único** em `src/lib/supabase.ts` (antes havia duas instâncias duplicadas em `App` e `Login`, o que podia dessincronizar a sessão).
- **Hooks tipados** com timeout + `AbortController` para requisições que não travem o carregamento.
- **Funções puras** (`filter`, `validate`) isoladas da UI e cobertas por testes unitários.
- **Credenciais** via variáveis de ambiente (`import.meta.env`) — nada hardcoded.
- **Integração de tipos** com o schema do Supabase via `Database` manual (upgrade path com `supabase gen types`).

## 🔒 Segurança

- A chave `anon` do Supabase foi movida para `.env` e não é commitada.
- **RLS ativo** na tabela `content`: leitura pública, escrita apenas para autenticados.
- O antigo `db.json` (com senha em texto puro) foi **removido do repositório**.
- ⚠️ A chave antiga está exposta no histórico do git — **rotacione-a** em Settings → API.

## 🧪 Testes

```bash
npm run test:run
```

Categorias cobertas:
- hook `useContent` (loading → dados, erro, refetch)
- busca `filterContents` (acentos, caixa, sem match)
- componente `ContentSection` (grid + filtro de busca)
- formulário `Contact` (validação + envio simulado)

## 🚀 CI/CD

`.github/workflows/ci.yml` roda em todo push/PR: **lint → typecheck → testes → build** (Node 22) dentro de `Frontend/`.

## 👨‍💻 Autor

Desenvolvido por **mvdevelop** — [GitHub](https://github.com/mvdevelop) · [LinkedIn](https://www.linkedin.com/in/mvdevelop)

## 📄 Licença

Projeto em desenvolvimento; a licença será definida antes da primeira versão pública.