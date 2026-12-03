# Para Bella ✨

Carta original em `index.html` (a raiz) e, a partir dela, a árvore de lembranças em `arvore/`.

## Estrutura

```
index.html            ← a carta (raiz)
arvore/index.html     ← o Universo: desenha a árvore sozinho
galhos.js             ← lista de todos os galhos
galhos/<nome>/index.html  ← uma página por lembrança
assets/               ← estilo e estrelas compartilhados
```

## Como criar um galho novo

1. Copie a pasta `galhos/exemplo` e renomeie (ex.: `galhos/primeiro-encontro`).
2. Edite o título, a data e o texto em `galhos/primeiro-encontro/index.html`.
3. Adicione uma linha em `galhos.js`:
   `{ id: "primeiro-encontro", pai: "raiz", titulo: "...", data: "...", url: "galhos/primeiro-encontro/" }`

Para um galho nascer de outro galho, use o `id` dele em `pai`.
