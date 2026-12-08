avascript
// ==========================================================================
// A Pauta da Turma
// ==========================================================================

// 1. Os dados (prompt devolve sempre texto, ou null se carregarem em Cancelar)
const nome = prompt("Nome do formando:");
const textoNota = (prompt("Nota final (de 0 a 20):") || "").trim().replace(",", ".");
const nota = Number(textoNota);

// 2. Validar ANTES de fazer qualquer conta
// Number("") dá 0, por isso também é preciso rejeitar o texto vazio
const notaValida = textoNota !== "" && !Number.isNaN(nota) && nota >= 0 && nota <= 20;

if (!notaValida) {
  console.log("A nota tem de ser um número de 0 a 20.");
} else {
  // 3. A classificação
  let classificacao;

  if (nota < 10) {
    classificacao = "Não aprovado";
  } else if (nota < 14) {
    classificacao = "Suficiente";
  } else if (nota < 16) {
    classificacao = "Bom";
  } else if (nota < 18) {
    classificacao = "Muito bom";
  } else {
    classificacao = "Excelente";
  }

  const aprovado = nota >= 10;

  // 4. Contas extra
  // Math.round evita resultados como 2.6999999999999993
  const faltam = Math.round((20 - nota) * 100) / 100;
  const notaPar = nota % 2 === 0; // resto 0 na divisão por 2 = par

  // 5. A pauta
  console.log(`Formando: ${nome}`);
  console.log(`Nota: ${nota}`);
  console.log(`Classificação: ${classificacao}`);
  console.log(`Aprovado: ${aprovado}`);
  console.log(`Faltam ${faltam} valores para os 20.`);
  console.log(`A nota é um número par: ${notaPar}`);
}