let numero = parseInt(prompt("Digite um número inteiro:"));

console.log(`Tabuada do ${numero}:`);

for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
}