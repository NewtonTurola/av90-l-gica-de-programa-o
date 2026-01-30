/*enunciado da questão
Neste problema, deve-se ler o código de uma peça 1, o número 
de peças 1, o valor unitário de cada peça 1, o código de uma 
peça 2, o número de peças 2 e o valor unitário de cada peça 2. 
Após, calcule e mostre o valor a ser pago.

Entrada
O arquivo de entrada contém duas linhas de dados. Em cada linha 
haverá 3 valores, respectivamente dois inteiros e um valor com 2 casas decimais.

Saída
A saída deverá ser uma mensagem conforme o exemplo fornecido
abaixo, lembrando de deixar um espaço após os dois pontos e um 
espaço após o "R$". O valor deverá ser apresentado com 2 casas após o ponto.
*/

var linha1 = lines.shift().split(' ');
var codPeca1 = parseInt(linha1[0]);
var numPecas1 = parseInt(linha1[1]);
var valorUnitPeca1 = parseInt(linha1[2]);
var linha2 = lines.shift().split(' ');
var codPeca2 = parseInt(linha2[0]);
var numPecas2 = parseInt(linha2[1]);
var valorUnitPeca2 = parseInt(linha2[2]);

var total = (numPecas1 * valorUnitPeca1) + (numPecas2 * valorUnitPeca2);
console.log("VALOR A PAGAR: R$ " + total.toFixed(2));