// Função principal para processar e exibir o produto
function processarProduto(produto) {
    // Converter o preço para número e validar
    const precoNumerico = parseFloat(produto.preco);
    
    if (isNaN(precoNumerico) || precoNumerico <= 0) {
        console.log(`Erro: Preço inválido para o produto ${produto.nome}`);
        return;
    }

    // Criar a função interna para exibir os dados básicos do produto
    function exibirDados() {
        console.log(`Produto: ${produto.nome}`);
        console.log(`Categoria: ${produto.categoria}`);
        const precoformatado = precoNumerico % 1 === 0 ? precoNumerico : precoNumerico.toFixed(2);
        console.log(`Preço: R$ ${precoformatado}`);
    }

    exibirDados();
    console.log(""); 

    // Informar se o produto está com estoque baixo (menos de 10 unidades)
    if (produto.estoque < 10) {
        console.log("Estoque baixo");
    } else {
        console.log("Estoque adequado");
    }
    console.log(""); 

    // Exibir todas as propriedades do objeto
    console.log(JSON.stringify(Object.keys(produto)));
    console.log("");

    // Exibir o tipo de cada informação utilizando typeof
    console.log("--- Tipos de Dados Originais ---");
    for (let propriedade in produto) {
        console.log(`${propriedade}: ${typeof produto[propriedade]}`);
    }
}

// --- TESTES COM AS ENTRADAS FORNECIDAS ---

const entrada1 = {
    nome: "Monitor",
    categoria: "Informática",
    preco: "899.90",
    estoque: 5
};

const entrada2 = {
    nome: "Cadeira",
    categoria: "Escritório",
    preco: "450",
    estoque: 30
};

console.log("=== SAÍDA ESPERADA 1 ===");
processarProduto(entrada1);

console.log("\n=========================\n");

console.log("=== SAÍDA ESPERADA 2 ===");
processarProduto(entrada2);