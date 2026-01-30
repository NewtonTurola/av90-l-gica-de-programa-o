/*Enunciado da questão
Leia 2 valores inteiros X e Y. A seguir, calcule e mostre a soma dos 
números impares entre eles.

Entrada
O arquivo de entrada contém dois valores inteiros.

Saída
O programa deve imprimir um valor inteiro. Este valor é a soma dos 
valores ímpares que estão entre os valores fornecidos na entrada que 
deverá caber em um inteiro.
*/

var x = parseInt(lines.shift());
var y = parseInt(lines.shift());

var soma = 0;
var menor = Math.min(x, y);
var maior = Math.max(x, y);

for (var i = menor + 1; i < maior; i++) {
    if (i % 2 !== 0) {
        soma += i;
    }
}
console.log(soma);