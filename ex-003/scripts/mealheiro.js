// ==========================================================================
// O Mealheiro para o Carnaval
// ==========================================================================

function pedirNumeroPositivo(pergunta) {
  let numero;
  do {
    const resposta = prompt(pergunta);
    if (resposta === null) {
      return 0; // Cancelar: sai sem ciclo infinito
    }
    numero = Number(resposta);
  } while (!(numero > 0));
  return numero;
}

function diasParaPoupar(objetivo, porDia) {
  let total = 0;
  let dias = 0;

  while (total < objetivo) {
    dias++;
    total += porDia;

    if (dias % 7 === 0) {
      total += 500; // a avó junta 500 escudos
      console.log("Semana " + dias / 7 + ": " + total + " escudos");
    }
  }
  return dias;
}

function semanasEDias(dias) {
  const semanas = Math.floor(dias / 7);
  const diasQueSobram = dias % 7;
  return semanas + " semana(s) e " + diasQueSobram + " dia(s)";
}

const objetivo = pedirNumeroPositivo("Quanto custa a viagem (em escudos)?");

if (objetivo !== 0) {
  const porDia = pedirNumeroPositivo("Quanto conseguem poupar por dia (em escudos)?");

  if (porDia !== 0) {
    const dias = diasParaPoupar(objetivo, porDia);
    console.log("Precisam de " + dias + " dias: " + semanasEDias(dias) + ".");
  }
}