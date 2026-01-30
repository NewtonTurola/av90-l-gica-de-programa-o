/*
Leia um valor inteiro, que é o tempo de duração em segundos de um 
determinado evento em uma fábrica, e informe-o expresso no formato 
horas:minutos:segundos.

Entrada
O arquivo de entrada contém um valor inteiro N.

Saída
Imprima o tempo lido no arquivo de entrada (segundos), convertido para 
horas:minutos:segundos, conforme exemplo fornecido.
*/

let N = parseInt(lines.shift());

let horas = Math.floor(N / 3600);
let resto = N % 3600;
let minutos = Math.floor(resto / 60);
let segundos = resto % 60;

console.log(horas + ":" + minutos + ":" + segundos);