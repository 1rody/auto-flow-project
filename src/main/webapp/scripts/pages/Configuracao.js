import { preencherSidebar } from "../components/Sidebar.js";
import { alterarEmail, alterarSenha } from "../services/AccountService.js";
import { buscarConfiguracao, salvarConfiguracao } from "../services/ConfigService.js";
import { criar, preencher } from "../utils/Dom.js";

let configuracao;

function avisar(secao, texto) {
    let aviso = secao.querySelector('[role="status"]');

    if (!aviso) {
        aviso = criar("p", { class: "text-sm", role: "status" });
        secao.append(aviso);
    }

    aviso.textContent = texto;
}

async function salvar(secao) {
    try {
        await salvarConfiguracao(configuracao);
        avisar(secao, "");
        return true;
    } catch (erro) {
        avisar(secao, erro.message);
        return false;
    }
}

function criarNotificacao(item, secao) {
    const caixa = criar("input", { type: "checkbox", name: item.chave });
    caixa.checked = item.ativo;

    caixa.addEventListener("change", async () => {
        item.ativo = caixa.checked;

        if (!(await salvar(secao))) {
            item.ativo = !item.ativo;
            caixa.checked = item.ativo;
        }
    });

    return criar("label", { class: "check flex items-center gap-4" }, caixa, item.texto);
}

function ligarOficina() {
    const dados = document.querySelector("#workshop-data");
    const botao = document.querySelector("#workshop-edit");
    if (!dados || !botao) return;

    const secao = dados.closest("section");
    const inputs = [...dados.querySelectorAll("input")];
    const rotulo = botao.lastChild;
    let editando = false;

    for (const input of inputs) {
        input.value = configuracao.oficina[input.name] ?? "";
    }

    botao.addEventListener("click", async () => {
        if (!editando) {
            editando = true;
            for (const input of inputs) input.readOnly = false;
            rotulo.textContent = "Salvar";
            inputs[0].focus();
            return;
        }

        for (const input of inputs) {
            configuracao.oficina[input.name] = input.value.trim();
        }

        if (!(await salvar(secao))) return;

        editando = false;
        for (const input of inputs) input.readOnly = true;
        rotulo.textContent = "Editar";
    });
}

function ligarNotificacoes() {
    const lista = document.querySelector("#notification-list");
    if (!lista) return;

    const secao = lista.closest("section");
    lista.replaceChildren(...configuracao.notificacoes.map((item) => criarNotificacao(item, secao)));
}

function ligarSobre() {
    const paragrafos = document.querySelector("#about-text");
    if (paragrafos) {
        paragrafos.replaceChildren(
            ...configuracao.sobre.paragrafos.map((texto) => criar("p", { texto })),
        );
    }

    preencher(document, {
        "about-subtitle": configuracao.sobre.subtitulo,
        "about-version": `Versão ${configuracao.sobre.versao}`,
    });
}

function ligarOlhos() {
    for (const botao of document.querySelectorAll(".field-eye")) {
        botao.addEventListener("click", () => {
            const campo = botao.parentElement.querySelector("input");
            campo.type = campo.type === "password" ? "text" : "password";
        });
    }
}

function ligarSeguranca() {
    const senha = document.querySelector('[data-action="update-password"]');
    const email = document.querySelector('[data-action="update-email"]');

    senha?.addEventListener("click", async () => {
        const secao = senha.closest("section");
        const atual = secao.querySelector("#current-password");
        const nova = secao.querySelector("#new-password");
        const confirmar = secao.querySelector("#confirm-password");

        if (!atual.value) return avisar(secao, "Informe a senha atual.");
        if (nova.value.length < 8) return avisar(secao, "A nova senha precisa ter pelo menos 8 caracteres.");
        if (nova.value !== confirmar.value) return avisar(secao, "As senhas não são iguais.");

        try {
            await alterarSenha(atual.value, nova.value);
            atual.value = "";
            nova.value = "";
            confirmar.value = "";
            avisar(secao, "Senha alterada com sucesso.");
        } catch (erro) {
            avisar(secao, erro.message);
        }
    });

    email?.addEventListener("click", async () => {
        const secao = email.closest("section");
        const atual = secao.querySelector("#email-password");
        const novo = secao.querySelector("#new-email");
        const confirmar = secao.querySelector("#confirm-email");

        if (!atual.value) return avisar(secao, "Informe a senha atual.");
        if (!novo.value.includes("@")) return avisar(secao, "Informe um email válido.");
        if (novo.value.trim() !== confirmar.value.trim()) return avisar(secao, "Os emails não são iguais.");

        try {
            await alterarEmail(atual.value, novo.value.trim());

            try {
                const usuario = JSON.parse(sessionStorage.getItem("autoflow-usuario")) ?? {};
                sessionStorage.setItem("autoflow-usuario", JSON.stringify({ ...usuario, nome: novo.value.trim() }));
            } catch {}

            preencher(document, { username: novo.value.trim() });
            atual.value = "";
            novo.value = "";
            confirmar.value = "";
            avisar(secao, "Email alterado com sucesso.");
        } catch (erro) {
            avisar(secao, erro.message);
        }
    });
}

async function iniciar() {
    ligarOlhos();
    ligarSeguranca();

    try {
        configuracao = await buscarConfiguracao();
    } catch (erro) {
        document.querySelector("main").prepend(criar("p", { role: "status", class: "text-sm", texto: erro.message }));
        return;
    }

    ligarOficina();
    ligarNotificacoes();
    ligarSobre();
}

preencherSidebar();
iniciar();
