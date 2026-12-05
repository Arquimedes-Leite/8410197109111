// ============================================================
//  OS GALHOS DA ÁRVORE
//  Cada linha é um ponto da árvore.
//
//  id     → nome único, sem espaços
//  pai    → id do ponto de onde nasce (só a raiz não tem pai)
//  titulo → texto ao lado do ponto (pode ser omitido)
//  data   → texto livre, ex.: "março de 2026" (pode ser omitido)
//  url    → página da lembrança (se omitir, o ponto não abre página)
//  foto   → foto redonda no lugar da estrela
//
//  TRÊS TIPOS DE PONTO:
//  1) Lembrança com página:  url + (foto opcional)
//  2) Foto solta:            só foto, sem url. Clicar amplia a foto.
//  3) Estrela simples:       sem url e sem foto.
//
//  Para colocar uma foto em outro lugar da árvore, crie um ponto
//  de foto solta e escolha em "pai" de qual ponto ele nasce.
// ============================================================
window.GALHOS = [
  { id: "principio", pai: null,        titulo: "Princípio",        data: "" },
  { id: "carta",     pai: "principio", titulo: "Para Bella",       data: "a carta",          url: "index.html" },
  { id: "exemplo",   pai: "carta",     titulo: "Galho de exemplo", data: "troque pela data", url: "galho-exemplo.html" }

  // Exemplos (tire as barras // do começo para usar):
  // { id: "f1", pai: "carta",   titulo: "Uma foto solta", data: "abril", foto: "foto-1.jpg" },
  // { id: "f2", pai: "exemplo", foto: "foto-2.jpg" },
  // { id: "l2", pai: "exemplo", titulo: "Outra lembrança", data: "maio", url: "galho-outra.html", foto: "foto-3.jpg" }
];
