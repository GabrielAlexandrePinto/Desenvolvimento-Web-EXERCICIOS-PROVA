// Função responsável por calcular e exibir o controle financeiro
function controlarFinancas(gastosTexto) {
    let total = 0;

    // Percorre o array e converte os valores
    for (let gasto of gastosTexto) {
        let valorNumerico = parseFloat(gasto);

        // Verifica se é um número válido antes de somar
        if (!isNaN(valorNumerico)) {
            total += valorNumerico;
        }
    }

    // Exibe o total formatado
    console.log(`Total: R$ ${total.toFixed(2).replace('.', ',')}`);
    
    // Verifica se o limite foi ultrapassado
    if (total > 2000) {
        console.log("Limite ultrapassado");
    } else {
        console.log("Gastos dentro do limite");
    }
}

// --- Testando as Entradas ---

console.log("--- Teste Entrada 1 ---");
const entrada1 = ["500", "350.50", "1000"];
controlarFinancas(entrada1);

console.log("\n--- Teste Entrada 2 ---");
const entrada2 = ["800", "900", "700"];
controlarFinancas(entrada2);