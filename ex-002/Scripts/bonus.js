// ==========================================================================
// Desafio Bónus: Ano Bissexto
// ==========================================================================

const textoAno = (prompt("Escreva um ano:") || ""). ||
"").trim();

const ano = Number(textoAno);

if (textoAno === "" || Number.isNaN(ano) || !Number.isInteger(ano) || ano < 1) {
  console.log("O ano tem de ser um número inteiro positivo.");
} else {
  // Bissexto: divisível por 4 E não por 100, OU divisível por 400
  const ehBissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;

  // Operador ternário: condição ? 
  // valor se verdadeiro : valor se falso
  const dias = ehBissexto ? 366 : 365;

  console.log(`O ano ${ano} é bissexto: ${ehBissexto}`);
  console.log(`O ano ${ano} tem ${dias} dias.`);
}
