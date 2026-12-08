// ==========================================================================
// Desafio Bónus: A Eleição do Delegado de Turma
// ==========================================================================

// Um voto por formando (não mudem estes dados)
const votos = [
  "Keila",
  "Edson",
  "Keila",
  "Djon",
  "Edson",
  "Keila",
  "Mariana",
  "Djon",
  "Keila",
  "Edson",
];

// Escrevam o vosso código por baixo desta linha


// Um voto por formando (não mudem estes dados)
const votos = [
  "Keila", "Edson", "Keila", "Djon", "Edson",
  "Keila", "Mariana", "Djon", "Keila", "Edson",
];

// Escrevam o vosso código por baixo desta linha

function contarVotos() {
  const contagem = {};

  for (const nome of votos) {
    if (contagem[nome] === undefined) {
      contagem[nome] = 1;
    } else {
      contagem[nome] = contagem[nome] + 1;
    }
  }

  return contagem;
}

function vencedor(contagem) {
  let nomeVencedor = "";
  let maisVotos = 0;

  for (const nome in contagem) {
    if (contagem[nome] > maisVotos) {
      maisVotos = contagem[nome];
      nomeVencedor = nome;
    }
  }

  return nomeVencedor;
}

// Testes
const resultado = contarVotos();
console.log(resultado);

for (const nome in resultado) {
  console.log(`${nome}: ${resultado[nome]} votos`);
}

const ganhador = vencedor(resultado);
console.log(`Ganhou ${ganhador} com ${resultado[ganhador]} votos.`)