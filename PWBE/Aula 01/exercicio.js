//exercicio 1
var nome = "Isa";
console.log("Nome - " + nome);
console.log("Ola, " + nome);

//exercicio 2
var a = 16 
var b = 28
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);

//exercicio 3
var altura = 14;
var largura = 22;
var resultado;
resultado = altura * largura;
console.log("A area do retangulo é: " + resultado);

//exercicio 4
var nascimento = 1997;
var ano = 2025;
var idade;
idade = ano - nascimento;
if(idade < 18) {
    console.log("Você é menor de idade");
} else {
    console.log("Você é maior de idade");
}

//exercicio 5
var numero = 8;
if(numero % 2 == 0) {
    console.log("O número é par");
} else {
    console.log("O número é ímpar");
}

//exercicio 6
var n1 = 8;
var n2 = 5;
var n3 = 10;
var media;
//A - Acima da média (10 - 9);
//B - média (8 a 6);
//C - Abaixo da média (5 a 0);
media = (n1 + n2 + n3)/3;
if(media >= 9){
    console.log("A", + media);
}
else if(meida = 7) {
    console.log("B", + media);
}
else if(meida <= 5) {
    console.log("C", + media);
}
else{
    console.log("Reprovado", + media);
}

//exercicio 7
for(let i = 30; i >= 1; i--){
    console.log(i);
}

// exercicio 8
for (let i = 0; i <= 500; i += 3) {
  console.log(i);
}

// exercicio 9
for(let i = 1; i <= 300; i++) {
    if(i %2 == 0);
    console.log(i);
}

// exercicio 10
let n = 5;
let r = 1;
for(let i = 1; i < 5; i++){
    r*=i;
}

    console.log(r);