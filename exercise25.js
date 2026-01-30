/*Enunciado da questão
Escreva um programa que leia três valores com ponto flutuante de dupla precisão:
 A, B e C. Em seguida, calcule e mostre:
a) a área do triângulo retângulo que tem A por base e C por altura.
b) a área do círculo de raio C. (pi = 3.14159)
c) a área do trapézio que tem A e B por bases e C por altura.
d) a área do quadrado que tem lado B.
e) a área do retângulo que tem lados A e B.

Entrada
O arquivo de entrada contém três valores com um dígito após o ponto decimal.

Saída
O arquivo de saída deverá conter 5 linhas de dados. Cada linha corresponde a 
uma das áreas descritas acima, sempre com mensagem correspondente e um espaço 
entre os dois pontos e o valor. O valor calculado deve ser apresentado com 3 dígitos 
após o ponto decimal.
*/


var valores = lines.shift().split(' ');
var A = parseInt(valores[0]);
var B = parseInt(valores[1]);
var C = parseInt(valores[2]);

var PI = 3.14159;

var triangulo = (A * C) / 2.0;
var circulo = PI * Math.pow(C, 2);
var trapezio = ((A + B) * C) / 2.0;
var quadrado = B * B;
var retangulo = A * B;

console.log("TRIANGULO: " + triangulo.toFixed(3));
console.log("CIRCULO: " + circulo.toFixed(3));
console.log("TRAPEZIO: " + trapezio.toFixed(3));
console.log("QUADRADO: " + quadrado.toFixed(3));
console.log("RETANGULO: " + retangulo.toFixed(3));