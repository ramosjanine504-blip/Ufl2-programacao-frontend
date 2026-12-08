// ==========================================================================
// O Detetive de Erros: a Mercearia da Tia Lena
// Este ficheiro tem 6 erros. Corrijam um de cada vez e, ao lado de cada
// correção, escrevam um comentário com a mensagem que a Console mostrava.
// ==========================================================================

const nomeLoja = "Mercearia da Tia Lena";
let nomeProduto = "Arroz"; // Erro 1 (era "nome produto"): Uncaught SyntaxError: Unexpected identifier 'produto'
let precoQuilo = 150;
let doisQuilos = precoQuilo * 2; // Erro 2 (era "2quilos"): Uncaught SyntaxError: Invalid or unexpected token

console.log(`${nomeLoja}: ${nomeProduto} a ${precoQuilo} escudos o quilo.`); // Erro 3 (era "PrecoQuilo"): Uncaught ReferenceError: PrecoQuilo is not defined

let stock = 40; // Erro 4 (era "const"): Uncaught TypeError: Assignment to constant variable.
stock = stock - 5;
console.log(`Ficaram ${stock} sacos de arroz.`);

let quantidade = 3; // Erro 5 (era "3" com aspas e + em vez de *): sem erro na Console, mas mostrava 1503 em vez de 450
let total = precoQuilo * quantidade;
console.log(`3 quilos custam ${total} escudos.`);

let emPromocao = false; // Erro 6 (era "false" com aspas): sem erro na Console, mas typeof mostrava "string" em vez de "boolean"
console.log(typeof emPromocao);