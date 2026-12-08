// ==========================================================================
// A Tabuada
// ==========================================================================

function pedirNumeroDe1a10() {
  let numero;
  do {
    const resposta = prompt("Que tabuada querem ver? (1 a 10)");
    if (resposta === null) {
      return 0; // Cancelar: sai sem ciclo infinito
    }
    numero = Number(resposta);
  } while (!Number.isInteger(numero) || numero < 1 || numero > 10);
  return numero;
}

function mostrarTabuada(numero) {
  for (let i = 1; i <= 10; i++) {
    console.log(numero + " x " + i + " = " + numero * i);
  }
}

function somarTabuada(numero) {
  let soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma += numero * i;
  }
  return soma;
}

function mostrarResultadosPares(numero) {
  for (let i = 1; i <= 10; i++) {
    const resultado = numero * i;
    if (resultado % 2 !== 0) {
      continue; // salta os ímpares
    }
    console.log(resultado);
  }
}

const numeroEscolhido = pedirNumeroDe1a10();

if (numeroEscolhido !== 0) {
  mostrarTabuada(numeroEscolhido);
  console.log("A soma da tabuada do " + numeroEscolhido + " é " + somarTabuada(numeroEscolhido) + ".");
  mostrarResultadosPares(numeroEscolhido);
}