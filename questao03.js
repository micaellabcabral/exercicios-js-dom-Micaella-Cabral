function cadastrarUsuario() {
    // capturar os valores dos campos
    const nome         = document.getElementById("nome").value;
    const dataNasc     = document.getElementById("dataNasc").value;
    const rua          = document.getElementById("rua").value;
    const numero       = document.getElementById("numero").value;
    const cidade       = document.getElementById("cidade").value;
    const estado       = document.getElementById("uf").value;

    // montar a frase com template string
    const frase = `${nome} nasceu no dia ${dataNasc} e mora na rua ${rua}, número ${numero}, na cidade ${cidade} do estado ${estado}.`;

    // exibir no <p id="resultado">
    const resultado = document.getElementById("resultado");
    resultado.innerText = frase;
    resultado.style.color = "green";
    resultado.style.fontSize = "24px";
}
