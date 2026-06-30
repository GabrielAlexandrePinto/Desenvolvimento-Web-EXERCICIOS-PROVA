// Função principal para gerenciar e exibir os dados do evento
function gerenciarEvento(evento) {
    
    // Criar uma função interna para exibir os dados principais do evento
    function exibirDados() {
        console.log(`Evento: ${evento.nome}`);
        
        // Verifica se a propriedade 'local' existe e exibe
        if (temLocal && evento.local) {
            console.log(`Local: ${evento.local}`);
        }
        
        console.log("");
        
        // Exibir a data formatada no padrão brasileiro (DD/MM/AAAA)
        const dataFormatada = evento.data.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
        console.log(dataFormatada);
        
        console.log(""); // Linha em branco
        
        // Informar quantos participantes existem
        const totalParticipantes = evento.participantes.length;
        console.log(`Participantes: ${totalParticipantes}`);
        
        console.log(""); // Linha em branco
        
        // Verificar se existe pelo menos um participante
        if (totalParticipantes === 0) {
            console.log("Nenhum participante cadastrado");
        }
        
        // Exibe o status do local conforme os exemplos de saída
        if (temLocal) {
            console.log(`Local cadastrado: ${temLocal}`);
        }
    }

    exibirDados();
    
    // --- Requisitos Adicionais do Enunciado ---
    console.log("\n" + "=".repeat(30));
    console.log("--- Propriedades, Valores e Tipos ---");
    
    // Exibir as propriedades, valores e o tipo de cada informação do objeto
    for (let propriedade in evento) {
        let valor = evento[propriedade];
        let tipo = typeof valor;
        
        if (valor instanceof Date) tipo = 'date';
        if (Array.isArray(valor)) tipo = 'array';
        
        console.log(`Chave: ${propriedade} | Valor: ${valor} | Tipo: ${tipo}`);
    }
}

// ==========================================
// Teste com a Entrada 1
// ==========================================
console.log("=== EXECUÇÃO DA ENTRADA 1 ===");
const entrada1 = {
    nome: "Semana da Tecnologia",
    local: "Auditório",
    data: new Date("2026-08-20"),
    participantes: ["Ana", "Carlos", "Marcos"]
};
gerenciarEvento(entrada1);

console.log("\n" + "\n");

// ==========================================
// Teste com a Entrada 2
// ==========================================
console.log("=== EXECUÇÃO DA ENTRADA 2 ===");
const entrada2 = {
    nome: "Workshop Angular",
    local: "Laboratório 5",
    data: new Date("2026-09-10"),
    participantes: []
};
gerenciarEvento(entrada2);