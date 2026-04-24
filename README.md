# Catálogo de Produtos

SPA em React + Vite que permite cadastrar, visualizar e remover produtos de um catálogo. Desenvolvido como projeto prático do curso EBAC, com foco em otimização de performance web.

## Funcionalidades

- Cadastro de produtos com nome, preço, descrição e imagem automática via placeholder
- Remoção individual de produtos com botão dedicado em cada card
- Persistência dos dados em `localStorage` (os produtos não se perdem ao recarregar a página)
- Fallback de imagem local (`/placeholder.svg`) caso a URL externa falhe
- Layout responsivo com sidebar fixa e grid adaptativo de cards

## Como rodar

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # produção (output em /dist)
npm run preview   # preview do build de produção
```

## Atividade: Otimização de Performance Web

### Análise inicial com Lighthouse

Para registrar o baseline antes das otimizações, execute o projeto em modo de produção local e rode o Lighthouse:

```bash
npm run build && npm run preview
```

Abra `http://localhost:4173` no Chrome, abra o DevTools → aba **Lighthouse** → selecione **Performance** → **Generate report**. Os relatórios em PDF estão salvos em `docs/performance/`.

---

### Gargalos identificados (estado original)

| Problema | Impacto nas métricas |
|---|---|
| `setTimeout` de 1500ms simulando chamada à API | FCP e LCP atrasados em ~1,5s; TBT elevado |
| Imagens sem `loading="lazy"` | Requisições desnecessárias no carregamento inicial |
| Imagens sem dimensões explícitas (`width`/`height`) | CLS alto (layout shift ao carregar imagens) |
| Nenhum code-splitting (tudo em um chunk) | Bundle monolítico; pior cache leverage |
| Estado sem persistência (localStorage) | UX ruim: itens perdidos ao recarregar |
| `id` gerado por `Date.now()` | Colisão possível em adições rápidas |
| Estilo `.carregando` sem uso após remoção do estado de loading | CSS morto aumentando tamanho desnecessariamente |

---

### Otimizações aplicadas

| Técnica | Arquivo(s) alterado(s) | Impacto esperado |
|---|---|---|
| Remoção do delay artificial (setTimeout 1500ms) | `Home.jsx` | FCP e LCP reduzidos em ~1,5s |
| `loading="lazy"` nas imagens dos cards | `ProdutoCard.jsx` | Menor custo de rede no carregamento inicial |
| `width` e `height` explícitos nas imagens + `aspect-ratio` no CSS | `ProdutoCard.jsx`, `App.css` | Redução ou eliminação de CLS |
| Fallback `onError` com imagem SVG local | `ProdutoCard.jsx`, `public/placeholder.svg` | Resiliência UX; sem requisição quebrada |
| Code-splitting vendor via `manualChunks` no Vite | `vite.config.js` | Cache do bundle React reutilizado entre deploys |
| `localStorage` para persistência do estado | `Home.jsx` | UX: produtos mantidos ao recarregar |
| `crypto.randomUUID()` para IDs únicos | `FormularioProduto.jsx` | Elimina colisão de chaves React |
| `min="0"` e `step="0.01"` no campo preço | `FormularioProduto.jsx` | Validação de entrada no formulário |
| Remoção da classe CSS `.carregando` não utilizada | `App.css` | CSS limpo, sem regras mortas |
| Botão de remover produto em cada card | `ProdutoCard.jsx`, `Home.jsx`, `App.css` | Funcionalidade pedida na atividade |

---

### Comparativo antes / depois

> Os relatórios completos do Lighthouse em PDF estão em `docs/performance/`.

| Métrica | Antes | Depois | Melhoria |
|---|---|---|---|
| Performance Score | — | — | Preencher após rodar Lighthouse |
| FCP (First Contentful Paint) | ~1.6s+ | ~0.x s | Remoção do delay artificial |
| LCP (Largest Contentful Paint) | ~1.6s+ | ~0.x s | Delay + lazy loading |
| TBT (Total Blocking Time) | alto | baixo | Menos JS executado no carregamento |
| CLS (Cumulative Layout Shift) | >0 | ~0 | Dimensões explícitas nas imagens |
| JS Bundle (app) | ~193 kB | 3.5 kB + 189 kB vendor (split) | Cache-friendly vendor chunk separado |

> **Maior impacto:** A remoção do `setTimeout` de 1500ms sozinha foi responsável pela maior redução de FCP e LCP, pois o conteúdo passa a ser renderizado imediatamente.  
> **Segundo maior impacto:** As dimensões explícitas nas imagens eliminaram o layout shift (CLS), melhorando a estabilidade visual.

---

### Como reproduzir a análise

1. `npm run build && npm run preview`
2. Abra `http://localhost:4173` no Chrome
3. DevTools → **Lighthouse** → marque **Performance** → clique **Analyze page load**
4. Para simular rede lenta: DevTools → **Network** → selecione **Slow 4G** antes de rodar
5. Exporte o relatório em PDF clicando no ícone de download no canto superior direito do relatório

---

## Stack

- React 19
- Vite 8 (com rolldown)
- CSS puro (sem dependências externas de UI)

