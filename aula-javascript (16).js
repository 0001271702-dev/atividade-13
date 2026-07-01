let K = parseInt(prompt("Quantos termos da sequência Fibonacci deseja ver?"));

let a = 0;
let b = 1;

for (let i = 1; i <= K; i++) {
    console.log(a);

    let proximo = a + b;
    a = b;
    b = proximo;
}