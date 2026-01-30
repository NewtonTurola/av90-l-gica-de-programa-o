/*Enunciado questão
Com base na tabela abaixo, escreva um programa que leia 
o código de um item e a quantidade deste item. 
A seguir, calcule e mostre o valor da conta a pagar.
Entrada
O arquivo de entrada contém dois valores inteiros correspondentes 
ao código e à quantidade de um item conforme tabela acima.

Saída
O arquivo de saída deve conter a mensagem "Total: R$ " 
seguido pelo valor a ser pago, com 2 casas após o ponto decimal.*/

var linha = lines.shift().split(' ');
var codigo = parseInt(linha[0]);
var quantidade = parseInt(linha[1]);

var preco;
switch (codigo) {
    case 1:
        preco = 4.00;
        break;
    case 2:
        preco = 4.50;
        break;
    case 3:
        preco = 5.00;
        break;
    case 4:
        preco = 2.00;
        break;
    case 5:
        preco = 1.50;
        break;
}

var total = preco * quantidade;
console.log("Total: R$ " + total.toFixed(2));