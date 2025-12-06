function validarFormulario() {
    const nome = document.getElementById("nome").value;
    const cpf = document.getElementById("cpf").value;

    const mensagem = document.getElementById("mensagem");

    // 1️⃣ Verificar campos obrigatórios Nome e CPF
    if (nome === "" || cpf === "") {
        mensagem.innerText = "Os campos Nome e CPF são obrigatórios.";
        mensagem.style.color = "red";
        return; // encerra a função aqui
    }

    // 2️⃣ Validar CPF com regex fornecida
    const cpfValido = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;

    if (!cpfValido.test(cpf)) {
        mensagem.innerText = "CPF inválido! Use o formato 000.000.000-00.";
        mensagem.style.color = "red";
        return;
    }

    // 3️⃣ Se tudo estiver correto
    mensagem.innerText = "Cadastro validado com sucesso!";
    mensagem.style.color = "green";
    mensagem.style.fontSize = "22px";
}
