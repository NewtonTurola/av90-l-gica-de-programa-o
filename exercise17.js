/*
Leia um valor de ponto flutuante com duas casas decimais. 
Este valor representa um valor monetário. A seguir, calcule 
o menor número de notas e moedas possíveis no qual o valor 
pode ser decomposto. As notas consideradas são de 100, 50, 
20, 10, 5, 2. As moedas possíveis são de 1, 0.50, 0.25, 0.10,
 0.05 e 0.01. A seguir mostre a relação de notas necessárias.

Entrada
O arquivo de entrada contém um valor de ponto flutuante N (0 ≤ N ≤ 1000000.00).

Saída
Imprima a quantidade mínima de notas e moedas necessárias para 
trocar o valor inicial, conforme exemplo fornecido.

Obs: Utilize ponto (.) para separar a parte decimal.
*/

let N = parseFloat(lines.shift());
let valor = Math.round(N * 100);
let notas = [10000, 5000, 2000, 1000, 500, 200];
let moedas = [100, 50, 25, 10, 5, 1];

console.log("NOTAS:");

for (let i = 0; i < notas.length; i++) {
    let qtd = Math.floor(valor / notas[i]);
    console.log(qtd + " nota(s) de R$ " + (notas[i]/100).toFixed(2));
    valor = valor % notas[i];
}

console.log("MOEDAS:");

for (let i = 0; i < moedas.length; i++) {
    let qtd = Math.floor(valor / moedas[i]);
    console.log(qtd + " moeda(s) de R$ " + (moedas[i]/100).toFixed(2));
    valor = valor % moedas[i];
}