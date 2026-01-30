/*enunciado da questão
Faça um programa que leia 5 valores inteiros. Conte quantos destes 
valores digitados são pares e mostre esta informação.

Entrada
O arquivo de entrada contém 5 valores inteiros quaisquer.

Saída
Imprima a mensagem conforme o exemplo fornecido, indicando a 
quantidade de valores pares lidos.
*/
var pares = 0;

for (var i = 0; i < 5; i++) {
    var valor = parseInt(lines.shift());
    if (valor % 2 === 0) {
        pares++;
    }
}

console.log(pares + " valores pares");