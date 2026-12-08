// ==========================================================================
// A Biblioteca da Escola
// ==========================================================================

// Os livros da biblioteca (não mudem estes dados)
const livros = [
  {
    titulo: "O Mar de Santo Antão",
    autor: "Lúcia Fortes",
    ano: 1998,
    paginas: 212,
    disponivel: true,
  },
  {
    titulo: "Contos da Ribeira Grande",
    autor: "Lúcia Fortes",
    ano: 2005,
    paginas: 148,
    disponivel: false,
  },
  {
    titulo: "A Morna do Pescador",
    autor: "Manuel Semedo",
    ano: 1987,
    paginas: 96,
    disponivel: true,
  },
  {
    titulo: "Chuva no Fogo",
    autor: "Inês Varela",
    ano: 2012,
    paginas: 310,
    disponivel: true,
  },
  {
    titulo: "O Último Barco para o Maio",
    autor: "Manuel Semedo",
    ano: 1979,
    paginas: 254,
    disponivel: false,
  },
  {
    titulo: "Histórias da Praia",
    autor: "Inês Varela",
    ano: 2020,
    paginas: 180,
    disponivel: true,
  },
];

// Escrevam o vosso código por baixo desta linha

// 1. Listar todos os livros com formatação legível
console.log("--- Todos os livros ---");
livros.forEach((livro) => {
  const estado = livro.disponivel ? "Disponível" : "Indisponível";
  console.log(`${livro.titulo} (${livro.ano}) - ${livro.autor} | ${livro.paginas} págs. [${estado}]`);
});

// 2. Filtrar apenas os livros disponíveis
const livrosDisponiveis = livros.filter((livro) => livro.disponivel);
console.log("\n--- Livros disponíveis ---", livrosDisponiveis);

// 3. Filtrar livros de um autor específico (ex.: "Lúcia Fortes")
const livrosLucia = livros.filter((livro) => livro.autor === "Lúcia Fortes");
console.log("\n--- Livros de Lúcia Fortes ---", livrosLucia);

// 4. Calcular o total de páginas de todos os livros
const totalPaginas = livros.reduce((soma, livro) => soma + livro.paginas, 0);
console.log(`\nTotal de páginas da biblioteca: ${totalPaginas}`);