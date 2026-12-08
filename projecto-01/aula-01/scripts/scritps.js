// ==========================================================================
// Aula 2 - Operadores e Estruturas de Controlo
// A caixa do Café Morabeza
// ==========================================================================

const aluno = "Tiago";

console.log(`O nome do aluno e: ${aluno}`); // o nome do aluno e: tiago

const precoCafe = 40.5;
const precoCapuccino = 50;

console.log(`A soma dos dois: ${precoCafe + precoCapuccino}`); // A soma dos dois: 90.5
console.log(`Subtraindo: ${precoCapuccino - precoCafe}`); // Subtraindo: 9.5
console.log(`O preco de tres cafes e: ${precoCafe * 3}`); // O preco de tres cafes e: 121.5
console.log(`black Friday preco do cafe pela metade: ${precoCafe / 2}`); // black Friday preco do cafe pela metade: 20.25

console.log(`Resto de divisao: ${precoCafe % 2}`);
console.log(`Exponencial: ${precoCafe ** 2}`);

let caixa = 0;
let poteGorjeta = 0;

// vendi um cafe
caixa += precoCafe; // caixa = caixa + precoCafe
poteGorjeta += precoCafe * 0.1; // poteGorjeta = poteGorjeta + precoCafe * 0.1

// vendi um capuccino
caixa += precoCapuccino; // caixa = caixa + precoCapuccino
poteGorjeta += precoCapuccino * 0.1; // poteGorjeta = poteGorjeta + precoCapuccino * 0.1

// vendi um cafe com desconto de 10%
caixa += precoCafe; // caixa = caixa + precoCafe
caixa -= precoCafe * 0.1; // caixa = caixa - precoCafe * 0.1

poteGorjeta /= 2;

console.log(`o valor atual da caixa e: ${caixa}`);

// operadores de incremento e decremento
let numClientes = 0;

// ++ incrementa (adiciona) mais 1 sobre o valor atual
// -- decrementa (subtrai) mais 1 do valor atual

// entrou um cliente novo
numClientes++; // adiciona mais 1 sobre o numero de clientes // era 0 e ficou 1
// entrou mais um cliente
numClientes++; // adiciona mais 1 sobre o numero de clientes // era 1 e ficaram 2

// saiu um cliente
numClientes--; // subtrai 1 do numero de clientes // eram 2 e ficou 1

console.log(`o numero atual de clientes e: ${numClientes}`);

// operadores de comparacao

// verificar se o preco de cafe e maior do que o preco do capuccino
console.log(precoCafe > precoCapuccino); // false
console.log(precoCapuccino > precoCafe); // true

// verifica se o valor do caixa atual e maior do que 100, se for dou um bonus de 10% de gorjeta

console.log(caixa > 100); // true

// calculo de troco na venda de um cafe
let valorPago = 200;
console.log(valorPago > precoCafe); // true

console.log(`o troco e de: ${valorPago - precoCafe}`);

// calculo de troco na venda de um capuccino
let valorPago2 = 50;
console.log(valorPago2 === precoCapuccino); // true

console.log(`o troco e de: ${valorPago2 - precoCapuccino}`);

// OPERADORES LOGICOS

const age = 18;
const genero = "f";

console.log(10 > 5 && 10 > 14); // true && false => false
console.log(age >= 18 && genero === "m"); // true && true => true

const temCartaoFidelidade = true;
const temCuponDesconto = false;

console.log(temCartaoFidelidade || temCuponDesconto); // true || false => true
console.log(!temCartaoFidelidade); // !true => false

// ESTRUTURAS DE CONTROLO

// DECISORES

/*
    if -> Se
    else -> Senao
    else if -> Senao Se
    switch -> Escolha ou casos


    Se (condicao for verdadeira) entao {
        // faça isto
    } senao entao {
        // faça aquilo
    } senao se (outra condicao for verdadeira) entao {
        // faça isto
    }


    se idade for maior do que 18 entao
        // pode entrar no churasco
    senao se estiver acompanhado de um responsavel entao
        // pode entrar no churasco
    senao 
        // nao pode entrar no churasco

*/

if (age >= 18) {
  console.log("e maior de idade");
} else {
  console.log("nao e maior de idade");
}

if (age >= 18 && genero === "m") {
  console.log("el eh grande e matxo");
} else if (age >= 18 && genero === "f") {
  console.log("el eh grande e femia");
} else {
  console.log("");
}

const nacionalidade = "gui";

switch (nacionalidade) {
  case "cv":
    console.log("kualeh nha mano");
    break;
  case "pt":
    console.log("Como estas!");
    break;
  case "gui":
    console.log("eh cuman de corpo");
    break;
  case "sen":
    console.log("na nga def");
    break;
  default:
    console.log("agh kz mo stau");
}

// ciclos

// for  -> usamos quando soubermos exatamentequantas vezes queremos que o
// ciclo rode
for (let i = 1; i <= 5; i++) {
  console.log(`cliente numero ${i}`);
}

let precoTemp = 90;
for (let quantidade = 1; quantidade <= 5; quantidade++) {
  console.log(`${quantidade} cafes custam : ${precoTemp * quantidade}`);
}

// contador que conta de 10 a 0

for (let i = 10; i >= 0; i--) {
  console.log(`Tempo restante : ${i}`);
}

// while -> quando nao sabemos exatamentequantas vezes queremos que o
// ciclo rode

const precoMoinho = 5000;
const poupancaDiaria = 100;
let totalPoupado = 0;
let dia = 1;

while (totalPoupado <= precoMoinho) {
  totalPoupado += poupancaDiaria;
  dia++;

  if (dia >= 40) {
    break;
  }
}

// FUNÇÕES

function saudar() {
  console.log("ola, bem-vindo ao cafe Morabeza");
}

saudar(); // chamar a funcao e executar o codigo

let nomeCliente;

function receberNomeDoCliente(nome) {
  nomeCliente = nome;
}

function saudarNovoCliente() {
  console.log(`ola ${nomeCliente}, bem-vindo ao cafe Morabeza`);
}

receberNomeDoCliente("Joana");
saudarNovoCliente();

function calcularDesconto(quantidade, temCartao) {
  let desconto = 0;

  if (quantidade >= 10) {
    desconto = 15;
  } else if (quantidade >= 5) {
    desconto = 10;
  }

  if (temCartao) {
    desconto += 5;
  }

  return desconto;
}

const valorDeDesconto = calcularDesconto(15, false); // variavel valorDeDesconto
// recebe o valor de retorno da funcao (ex: 15)

console.log(`Desconto calculado: ${valorDeDesconto}`);

function aplicarDesconto(subtotal, desconto) {
  let valorFinal;

  valorFinal = subtotal - (subtotal * desconto) / 100;

  return valorFinal;
}

let totalAPagar = aplicarDesconto(150, valorDeDesconto);

console.log(`O valor final a pagar é de: ${totalAPagar} ECV`);

function nomeDaFuncao(paramentro) {
  //corpo da funcao
  //retorno da funcao
}

const nomeDoArrowFunction = (parametro) => {
  //corpo da funcao
  //retorno da funcao
  console.log(parametro);
};

nomeDaFuncao("parametro");

// Arrays

const produtos = ["Cafe", "Capuccino", "Mocha", "Ice Tea", "Sopa"];

console.log(produtos);
console.log(produtos[2]);

produtos[4] = "Sanduiche"; // substitui o item na posicao 4 para o novo valor
produtos.push("Bolo"); // adiciona um item no final do array
produtos.pop(); // remove o ultimo elemento do array

console.log(produtos);

const alunos = [
  {
    nome: "Leandro",
    morada: "Vila Nova",
  },
  {
    nome: "Vanessa",
    morada: "Safende",
  },
  {
    nome: "Daniela",
    morada: "vila calmo",
  },
  {
    nome: "Tiza",
    morada: "barral d street",
  },
];

alunos.push({
  nome: "Janine",
  morada: "Bairo Craveiro Lopes",
});

alunos[3].morada = "Txadinha Street";

for (let i = 0; i < alunos.length; i++) {
  console.log(alunos[i]);
}

console.log(alunos);

// Objetos

const estudante = {
  nome: "Leandro",
  morada: "Vila Nova",
  id: 1313,
  turno: "Manha",
};

const estado = document.querySelector("#estado");
const selo = document.querySelector("#selo");

const hora = new Date().getHours();

const aberto = hora >= 7 && hora < 20;

if (aberto) {
  estado.textContent = `Estamos Aberto: Sao ${hora} e fechamos as 20 horas`;
  estado.classList.add("aberto");
  selo.src = "./imagens/aberto.svg";
  selo.alt = "selo aberto";
} else {
  estado.textContent = `Estamos Fechados: Sao ${hora} e abrimos as 7 horas`;
  estado.classList.add("fechado");
  selo.src = "./imagens/fechado.svg";
  selo.alt = "selo fechado";
}

selo.hidden = false;

const menu = document.querySelector("#lista-menu");

const itemMenu = document.createElement("li");
itemMenu.textContent = "Cafe Expresso";

menu.appendChild(itemMenu);

const itemMenu2 = document.createElement("li");
itemMenu2.textContent = "Capuccino";

menu.appendChild(itemMenu2);

const itemMenu3 = document.createElement("li");
itemMenu3.textContent = "Mocha";

menu.appendChild(itemMenu3);

const button = document.querySelector("#abrir-loja");

button.addEventListener("click", () => {
  console.log("Loja aberta!");
});