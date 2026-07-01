function verificarPrimo(numero) {
    let divisores = 0;

    for (let i = 1; i <= numero; i++) {
        if (numero % i === 0) {
            divisores++;
        }
    }

    return divisores === 2;
}

let numero = parseInt(prompt("Digite um número inteiro positivo:"));

if (verificarPrimo(numero)) {
    console.log(numero + " é Primo");
} else {
    console.log(numero + " não é Primo");
}