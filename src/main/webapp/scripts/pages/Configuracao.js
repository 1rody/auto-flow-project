import { preencherSidebar } from "../components/Sidebar.js";
import { buscarConfiguracao, salvarConfiguracao } from "../services/ConfigService.js";
import { criar, preencher } from "../utils/Dom.js";

let configuracao;

function criarNotificacao(item) {
    const caixa = criar("input", { type: "checkbox", name: item.chave });
    caixa.checked = item.ativo;

    caixa.addEventListener("change", async () => {
        item.ativo = caixa.checked;
        await salvarConfiguracao(configuracao);
    });

    return criar("label", { class: "check flex items-center gap-4" }, caixa, item.texto);
}

function ligarOficina() {
    const dados = document.querySelector("#workshop-data");
    const botao = document.querySelector("#workshop-edit");
    if (!dados || !botao) return;

    const inputs = [...dados.querySelectorAll("input")];
    const rotulo = botao.lastChild;
    let editando = false;

    for (const input of inputs) {
        input.value = configuracao.oficina[input.name] ?? "";
    }

    botao.addEventListener("click", async () => {
        editando = !editando;

        for (const input of inputs) input.readOnly = !editando;

        if (editando) {
            rotulo.textContent = "Salvar";
            inputs[0].focus();
            return;
        }

        for (const input of inputs) {
            configuracao.oficina[input.name] = input.value.trim();
        }

        await salvarConfiguracao(configuracao);
        rotulo.textContent = "Editar";
    });
}

function ligarNotificacoes() {
    const lista = document.querySelector("#notification-list");
    if (!lista) return;

    lista.replaceChildren(...configuracao.notificacoes.map(criarNotificacao));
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

function avisar(secao, texto) {
    let aviso = secao.querySelector('[role="status"]');

    if (!aviso) {
        aviso = criar("p", { class: "text-sm", role: "status" });
        secao.append(aviso);
    }

    aviso.textContent = texto;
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

    senha?.addEventListener("click", () => {
        const secao = senha.closest("section");
        const nova = secao.querySelector("#new-password");
        const confirmar = secao.querySelector("#confirm-password");

        if (nova.value.length < 8) return avisar(secao, "A senha precisa ter pelo menos 8 caracteres.");
        if (nova.value !== confirmar.value) return avisar(secao, "As senhas não são iguais.");

        nova.value = "";
        confirmar.value = "";
        avisar(secao, "Senha validada. O envio ao servidor depende do back-end.");
    });

    email?.addEventListener("click", () => {
        const secao = email.closest("section");
        const novo = secao.querySelector("#new-email");
        const confirmar = secao.querySelector("#confirm-email");

        if (!novo.value.includes("@")) return avisar(secao, "Informe um email válido.");
        if (novo.value.trim() !== confirmar.value.trim()) return avisar(secao, "Os emails não são iguais.");

        novo.value = "";
        confirmar.value = "";
        avisar(secao, "Email validado. O envio ao servidor depende do back-end.");
    });
}

async function iniciar() {
    configuracao = await buscarConfiguracao();

    ligarOficina();
    ligarNotificacoes();
    ligarSobre();
    ligarOlhos();
    ligarSeguranca();
}

preencherSidebar();
iniciar();
