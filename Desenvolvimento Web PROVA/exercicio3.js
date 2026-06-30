function sistemaBiblioteca(stringAutores, autorParaBuscar) {
    // Transformar a string em array
    const autoresArray = stringAutores.split(',').map(autor => autor.trim());

    // Exibir cada autor
    autoresArray.forEach(autor => {
        console.log(autor);
    });

    console.log(""); 

    // Informar se existe determinado autor
    if (autoresArray.includes(autorParaBuscar)) {
        console.log("Autor encontrado");
    } else {
        console.log("Autor não encontrado");
    }

    // Função com Template Literal
    const formatarLivro = (titulo, autor) => `Livro: ${titulo} | Autor: ${autor}`;
    
    // Exibir a lista novamente utilizando join()
    console.log("\n" + autoresArray.join(", "));
}

// ==========================================
// TESTANDO OS CENÁRIOS
// ==========================================

console.log("--- SAÍDA 1 ---");
const entrada1 = "Machado de Assis,Clarice Lispector,Monteiro Lobato";
sistemaBiblioteca(entrada1, "Clarice Lispector");

console.log("\n--- SAÍDA 2 ---");
const entrada2 = "J. K. Rowling,J. R. R. Tolkien";
sistemaBiblioteca(entrada2, "Machado de Assis");