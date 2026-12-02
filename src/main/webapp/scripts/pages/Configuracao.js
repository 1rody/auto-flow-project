(() => {
    const oficina = document.querySelector("#general");
    const notificacoes = document.querySelector("#notifications");
    const senha = document.querySelector("#password");
    const email = document.querySelector("#email");

    function ler(chave) {
        try {
            return JSON.parse(localStorage.getItem(chave));
        } catch {
            return null;
        }
    }

    function salvar(chave, dados) {
        try {
            localStorage.setItem(chave, JSON.stringify(dados));
            return true;
        } catch {
            return false;
        }
    }

    function mostrarMensagem(secao, texto) {
        let mensagem = secao.querySelector(".mensagem-configuracao");

        if (!mensagem) {
            mensagem = document.createElement("p");
            mensagem.className = "mensagem-configuracao muted text-sm";
            mensagem.setAttribute("role", "status");
            secao.append(mensagem);
        }

        mensagem.textContent = texto;
    }

    // Dados da oficina
    const camposOficina = [...oficina.querySelectorAll("input")];
    const botaoEditar = oficina.querySelector(".btn-outline");
    const rotuloEditar = botaoEditar.lastChild;
    const dadosOficina = ler("autoflow-oficina");

    camposOficina.forEach((campo, indice) => {
        if (typeof dadosOficina?.[indice] === "string") {
            campo.value = dadosOficina[indice];
        }
    });

    botaoEditar.addEventListener("click", () => {
        const vaiEditar = camposOficina[0].readOnly;

        camposOficina.forEach((campo) => {
            campo.readOnly = !vaiEditar;
        });
        rotuloEditar.textContent = vaiEditar ? "Salvar" : "Editar";

        if (vaiEditar) {
            camposOficina[0].focus();
            mostrarMensagem(oficina, "Edite os dados da oficina e clique em Salvar.");
            return;
        }

        const valores = camposOficina.map((campo) => campo.value);
        const gravou = salvar("autoflow-oficina", valores);
        mostrarMensagem(oficina, gravou
            ? "Dados da oficina salvos neste navegador."
            : "O navegador não conseguiu salvar os dados.");
    });

    // Preferências de notificação
    const opcoes = [...notificacoes.querySelectorAll('input[type="checkbox"]')];
    const preferencias = ler("autoflow-notificacoes");

    opcoes.forEach((opcao, indice) => {
        if (typeof preferencias?.[indice] === "boolean") {
            opcao.checked = preferencias[indice];
        }

        opcao.addEventListener("change", () => {
            const gravou = salvar("autoflow-notificacoes", opcoes.map((item) => item.checked));
            mostrarMensagem(notificacoes, gravou
                ? "Preferências salvas neste navegador."
                : "O navegador não conseguiu salvar as preferências.");
        });
    });

    // Mostrar e ocultar senha
    senha.querySelectorAll(".field-eye").forEach((botao) => {
        const campo = botao.closest(".field").querySelector("input");
        botao.setAttribute("aria-controls", campo.id);

        botao.addEventListener("click", () => {
            const mostrar = campo.type === "password";
            campo.type = mostrar ? "text" : "password";
            botao.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha");
        });
    });

    // Conferência dos campos de senha e e-mail
    function prepararConfirmacao(secao, campo, confirmacao, rotulo) {
        secao.querySelector(".btn-primary").addEventListener("click", () => {
            if (!campo.value || !confirmacao.value) {
                mostrarMensagem(secao, "Preencha os dois campos.");
                return;
            }

            if (campo.type === "email" && (!campo.validity.valid || !confirmacao.validity.valid)) {
                mostrarMensagem(secao, "Digite um e-mail válido nos dois campos.");
                return;
            }

            if (campo.value !== confirmacao.value) {
                mostrarMensagem(secao, `Os campos de ${rotulo} precisam ser iguais.`);
                return;
            }

            mostrarMensagem(secao, "Os campos coincidem. A alteração da conta exige conexão com o servidor.");
        });
    }

    prepararConfirmacao(
        senha,
        document.querySelector("#new-password"),
        document.querySelector("#confirm-password"),
        "senha"
    );
    prepararConfirmacao(
        email,
        document.querySelector("#new-email"),
        document.querySelector("#confirm-email"),
        "e-mail"
    );
})();