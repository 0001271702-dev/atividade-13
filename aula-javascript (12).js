let total = 0;

for (let i = 1; i <= 10; i++) {
    let preco = parseFloat(prompt(`Digite o preço do produto ${i}:`));
    total += preco;
}

console.log("Valor total da compra: R$ " + total.toFixed(2));