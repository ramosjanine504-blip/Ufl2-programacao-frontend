// ==========================================================================
// Desafio Bónus: Adivinha o Número
// ==========================================================================



function pedirPalpite() {
  let palpite;
  do {
    const resposta = prompt("Adivinha o número (1 a 100):");
    if (resposta === null) {
      return 0; // Cancelar: sai sem ciclo infinito
    }
    palpite = Number(resposta);
  } while (!Number.isInteger(palpite) || palpite < 1 || palpite > 100);
  return palpite;
}

function jogar() {
  const segredo = Math.floor(Math.random() * 100) + 1;
  let tentativas = 0;
  let terminou = false;

  while (!terminou) {
    const palpite = pedirPalpite();

    if (palpite === 0) {
      console.log("Desististe. O número era " + segredo + ".");
      terminou = true;
    } else {
      tentativas++;
      if (palpite < segredo) {
        console.log(palpite + " é pequeno demais.");
      } else if (palpite > segredo) {
        console.log(palpite + " é grande demais.");
      } else {
        console.log("Acertaste em " + tentativas + " tentativa(s)!");
        terminou = true;
      }
    }
  }
}

jogar();