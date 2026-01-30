/* Enunciado da questão
Leia 3 valores de ponto flutuante e efetue o 
cálculo das raízes da equação de Bhaskara. 
Se não for possível calcular as raízes, mostre a mensagem correspondente “Impossivel calcular”, caso haja uma divisão por 0 ou raiz de numero negativo.
Entrada
Leia três valores de ponto flutuante (double) A, B e C.
Saída
Se não houver possibilidade de calcular as raízes,
 apresente a mensagem "Impossivel calcular". Caso contrário, 
 imprima o resultado das raízes com 5 dígitos após o ponto, com uma 
 mensagem correspondente conforme exemplo abaixo. Imprima sempre o final de 
 linha após cada mensagem.
*/

var campos = lines.shift().split(' ');
var A = parseInt(campos[0]);
var B = parseInt(campos[1]);
var C = parseInt(campos[2]);


var delta = Math.pow(B, 2) - (4 * A * C);


if (A === 0 || delta < 0) {
    console.log("Impossivel calcular");
} else {
   
    var r1 = (-B + Math.sqrt(delta)) / (2 * A);
    var r2 = (-B - Math.sqrt(delta)) / (2 * A);

    console.log("R1 = " + r1.toFixed(5));
    console.log("R2 = " + r2.toFixed(5));
}