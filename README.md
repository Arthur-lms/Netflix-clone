# Netflix Clone

Clone da interface da Netflix feito com **React + TypeScript + Vite**, consumindo a API do [TMDB](https://www.themoviedb.org/). Projeto educacional, sem vínculo com a Netflix.

<!-- Coloque aqui um print ou GIF: ![Home](docs/home.png) -->

**Demo:** _(adicione o link do deploy aqui)_

## Funcionalidades

- Destaque (hero) aleatório com trailer em segundo plano
- Linhas por categoria: em alta, originais Netflix, mais bem avaliados e gêneros
- Páginas de **Séries** e **Filmes**
- **Busca** de filmes e séries (com pausa na digitação)
- Janela de detalhes com trailer, sinopse, gêneros, elenco e duração
- **Minha Lista** salva no navegador (localStorage)
- Layout responsivo, navegação por teclado e funciona no celular (toque abre os detalhes)
- Tela de configuração quando a chave da API não está definida, e tela de erro em vez de página em branco

## Tecnologias

React 18, TypeScript, Vite, React Router, Zustand (com persistência), Framer Motion, Axios, Tailwind CSS, Lucide, React Player. Testes com Vitest.

## Como rodar

1. Crie uma chave gratuita no TMDB em https://www.themoviedb.org/settings/api
2. Instale e configure:

```bash
npm install
cp .env.example .env     # coloque sua chave em VITE_TMDB_API_KEY
npm run dev              # http://localhost:3000
```

### Scripts

| Comando             | O que faz |
| ------------------- | --------- |
| `npm run dev`       | Servidor de desenvolvimento |
| `npm run build`     | Checa os tipos e gera a versão de produção |
| `npm run lint`      | ESLint (sem avisos permitidos) |
| `npm test`          | Testes (Vitest) |
| `npm run typecheck` | Só a checagem de tipos |

## Deploy

Funciona em Vercel ou Netlify. Defina a variável `VITE_TMDB_API_KEY` nas configurações do projeto. O `vercel.json` já redireciona todas as rotas para o `index.html` (necessário para o React Router).

> **Sobre a chave:** como é um app só de frontend, a chave do TMDB fica visível no navegador. Para este tipo de projeto é aceitável (a chave é gratuita e só lê dados), mas em um produto real as chamadas passariam por um backend/proxy.

## Estrutura

```
src/
  components/   Hero, Row, Thumbnail, Modal, Navbar, Footer, TrailerPlayer...
  pages/        Home, Browse (séries/filmes), Search, Favorites, NotFound
  hooks/        useMovies (com cache), useFavorites, useScroll
  store/        favoritesStore (Zustand + persist)
  utils/        requests (API), format (funções puras com testes), constants
  types/
```

## Decisões técnicas

- **Cache das requisições por categoria:** o destaque e as linhas pedem a mesma lista; ela é buscada uma vez só.
- **Favoritos identificados por tipo + id:** no TMDB, filmes e séries têm ids independentes, então só o id causava colisões.
- **Ano lido do texto da data**, sem `new Date()`, que mostra o ano errado em fusos como o do Brasil (ex.: 01/01 vira o ano anterior).
- **Player de vídeo carregado sob demanda** (`React.lazy`), para não pesar o carregamento inicial.
- **Funções puras e testadas** (`utils/format`), separadas dos componentes.

## Créditos

Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.

## Próximos passos

- Testes de componentes (Testing Library)
- Paginação/"carregar mais" nas linhas
- Ordenação e filtros por gênero na busca
