const prompt = require('prompt-sync')();

let op;
let num;
let soma = 0;

do {
    num = parseInt(prompt("digite um  numero para ser calculado: "));
    soma = soma + num;

    console.log("A soma do numero digitados é: " + soma);

    op = prompt("Deseja continuar? (s/n): ");
} while (op !== "N" && op !== "n");
