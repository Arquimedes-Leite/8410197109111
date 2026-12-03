# Para Bella ✨

Carta original em `index.html` (a raiz) e, a partir dela, a árvore de lembranças em `arvore.html`.

## Arquivos

- `index.html` — a carta (raiz)
- `arvore.html` — o Universo: desenha a árvore sozinho
- `galhos.js` — lista de todos os galhos
- `galho-exemplo.html` — modelo de página de lembrança
- `universo.css` e `estrelas.js` — estilo e céu de estrelas compartilhados

## Como criar um galho novo

1. Copie `galho-exemplo.html` e renomeie (ex.: `galho-primeiro-encontro.html`).
2. Edite o título, a data e o texto.
3. Adicione uma linha em `galhos.js`:
   `{ id: "primeiro-encontro", pai: "raiz", titulo: "...", data: "...", url: "galho-primeiro-encontro.html" }`

Para um galho nascer de outro galho, use o `id` dele em `pai`.
