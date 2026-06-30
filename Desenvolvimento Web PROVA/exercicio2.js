function processarMatricula(disciplinas) {

    // Verificar se o aluno cursa "JavaScript"
    if (disciplinas.includes("JavaScript")) {
        console.log("Aluno cursa JavaScript");
        console.log("");
    }

    // Percorrer todas as disciplinas utilizando for
    for (let i = 0; i < disciplinas.length; i++) {
        let disciplina = disciplinas[i];

        // Ignorar disciplinas vazias utilizando continue
        if (disciplina === "") {
            continue;
        }

        // Exibir a disciplina válida
        console.log(disciplina);

        // Encerrar o laço caso encontre a disciplina "TCC"
        if (disciplina === "TCC") {
            console.log("\nLaço interrompido");
            return;
        }
    }

        // Informar a quantidade total de disciplinas inicialmente no array
        console.log("");
        console.log(`Total: ${disciplinas.length}`);
}

// --- TESTES COM AS ENTRADAS FORNECIDAS ---

const entrada1 = [
    "HTML",
    "CSS",
    "JavaScript"
];

const entrada2 = [
    "Banco de Dados",
    "",
    "TCC",
    "Redes"
];

console.log("=== SAÍDA ESPERADA 1 ===");
processarMatricula(entrada1);

console.log("\n=========================\n");

console.log("=== SAÍDA ESPERADA 2 ===");
processarMatricula(entrada2);