/*
const - escopo global, valor não muda
var - escopo global
let - escopo local
*/
const numero = 100;
var nome = "Fulano";
var idade = 50;
var altura = 1.80;
var cnh = true;

console.log("Numero = " + numero);
console.log("Nome - " + nome);

nome = "Beltrano";

console.log("Nome - " + nome + "(" + typeof(nome) + ")");
console.log("Idade - " + idade + "(" + typeof(idade) + ")");
console.log("Altura - " + altura + "(" + typeof(altura) + ")");
console.log("CNH - " + cnh + "(" + typeof(cnh) + ")");

/* 
+ soma
- subtração
/ divisão
* multiplicação
% modulo
*/

var a = 10;
var b = 20;

console.log(a * b);
/**
 *  == Igual
 * != Diferente
 * > Maior
 * < Menor
 * >= Maior Igual
 * <= Menor Igual
 */
a = "10";
b = 10;

if(a === b) {
    console.log("Sao iguais");
} else {
    console.log("Sao diferentes");
}

switch(a) {
   case "1":
      break;
   case "2":
      break;
   default:
      break;
}

for(let i = 0; i < 10; i++) {
   console.log("I - " + i);
}

while(a < 10) {
   //....
}

do {
   //....
} while(a < 10);
