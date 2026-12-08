hiace.js
javascript
// ==========================================================================
// A Hiace para o Interior
// ==========================================================================

// 1. O destino (switch)
// O switch compara com ===, por isso o código tem de ser número (Number)
const codigoDestino = Number(
  prompt("Destino (1 Assomada, 2 Tarrafal, 3 Pedra Badejo, 4 Cidade Velha):")
);

let nomeDestino = null;
let preco = 0; // preço a partir da Praia, em escudos

switch (codigoDestino) {
  case 1:
    nomeDestino = "Assomada";
    preco = 250;
    break;
  case 2:
    nomeDestino = "Tarrafal";
    preco = 500;
    break;
  case 3:
    nomeDestino = "Pedra Badejo";
    preco = 200;
    break;
  case 4:
    nomeDestino = "Cidade Velha";
    preco = 100;
    break;
  default:
    nomeDestino = null; // código inválido
}

if (nomeDestino === null) {
  console.log("Esse destino não existe.");
} else {
  // 2. Os dados do passageiro
  const textoIdade = (prompt("Idade do passageiro:") || "").trim();
  const textoHora = (prompt("Hora da viagem (0 a 23):") || "").trim();
  const bagagem = (prompt("Leva bagagem grande? (s/n):") || "").trim().toLowerCase();

  const idade = Number(textoIdade);
  const hora = Number(textoHora);

  // Number("") dá 0, por isso também se rejeita o texto vazio
  const idadeValida = textoIdade !== "" && !Number.isNaN(idade) && idade >= 0 && idade <= 120;
  const horaValida =
    textoHora !== "" && !Number.isNaN(hora) && Number.isInteger(hora) && hora >= 0 && hora <= 23;
  const bagagemValida = bagagem === "s" || bagagem === "n";

  if (!idadeValida) {
    console.log("A idade tem de ser um número de 0 a 120.");
  } else if (!horaValida) {
    console.log("A hora tem de ser um número inteiro de 0 a 23.");
  } else if (!bagagemValida) {
    console.log("Na bagagem, responda s ou n.");
  } else {
    // 3. O bilhete
    let tarifa;
    let total;

    if (idade < 5) {
      tarifa = "Grátis";
      total = 0;
    } else if (idade < 12 || idade >= 65) {
      // || porque basta UMA das condições (ninguém tem menos de 12 E 65 ou mais)
      tarifa = "Metade do preço";
      total = preco / 2;
    } else {
      tarifa = "Preço normal";
      total = preco;
    }

    const temBagagem = bagagem === "s";
    if (temBagagem) {
      total = total + 100;
    }

    // Noturna: às 19h ou depois, OU antes das 6h
    const ehNoturna = hora >= 19 || hora < 6;
    if (ehNoturna) {
      total = total + 50;
    }

    // 4. O resumo
    let textoBagagem = "não";
    if (temBagagem) {
      textoBagagem = "sim";
    }

    let textoNoturna = "não";
    if (ehNoturna) {
      textoNoturna = "sim";
    }

    console.log(`Destino: ${nomeDestino}`);
    console.log(`Hora: ${hora}h`);
    console.log(`Tarifa: ${tarifa}`);
    console.log(`Bagagem grande: ${textoBagagem}`);
    console.log(`Viagem noturna: ${textoNoturna}`);
    console.log(`Total: ${total} escudos`);
  }
}