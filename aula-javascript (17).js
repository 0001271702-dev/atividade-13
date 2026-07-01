let numero;
let maior = null;
let menor = null;

while (true) {
    numero = parseInt(prompt("Digite um número positivo (0 para encerrar):"));

    if (numero === 0) {
        break;
    }

    if (maior === null || numero > maior) {
        maior = numero;
    }

    if (menor === null || numero < menor) {
        menor = numero;
    }
}

console.log("Maior número:", maior);
console.log("Menor número:", menor);