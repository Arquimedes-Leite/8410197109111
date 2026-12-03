// ============================================================
//  OS GALHOS DA ÁRVORE
//  Cada linha abaixo é um ponto (estrela) da árvore.
//
//  id     → nome único, sem espaços (ex.: "primeiro-encontro")
//  pai    → id do ponto de onde este galho nasce (a raiz não tem pai)
//  titulo → texto que aparece ao lado da estrela
//  data   → texto livre (ex.: "março de 2026"), pode ficar ""
//  url    → caminho da página, a partir da raiz do site
//
//  Para criar um galho novo: copie a pasta galhos/exemplo, renomeie,
//  escreva a lembrança e adicione uma linha aqui.
// ============================================================
window.GALHOS = [
  { id: "raiz",    pai: null,   titulo: "Para Bella",       data: "a carta",             url: "index.html" },
  { id: "exemplo", pai: "raiz", titulo: "Galho de exemplo", data: "troque pela data",    url: "galhos/exemplo/" }
];
