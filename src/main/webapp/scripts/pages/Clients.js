import { preencherSidebar } from "../components/Sidebar.js";
import { desenharPaginacao, paginar, textoResumo } from "../components/Pagination.js";
import { criarLinhaCliente } from "../components/ClientRow.js";
import { excluirCliente, listarClientes, salvarCliente } from "../services/ClientService.js";
import { criar } from "../utils/Dom.js";
import { normalizar } from "../utils/Format.js";

const porPagina = 5;

const busca = document.querySelector("#client-search");
const tabela = document.querySelector("#clients-list");
const resumo = document.querySelector("#clients-summary");
const paginacao = document.querySelector("#clients-pagination");
const formulario = document.querySelector("#client-form");
const titulo = document.querySelector("#client-form-title");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const campo = (nome) => formulario.elements.namedItem(nome);
const aviso = criar("p", { role: "status", class: "text-sm" });

formulario.append(aviso);

let clientes = [];
let paginaAtual = 1;
let emEdicao = null;

function desenhar() {
    const termo = normalizar(busca.value);
    const filtrados = clientes.filter((cliente) =>
        normalizar(cliente.nome).includes(termo)
    );

    const resultado = paginar(filtrados, paginaAtual, porPagina);
    paginaAtual = resultado.pagina;

    tabela.replaceChildren(
        ...resultado.itens.map((cliente) => criarLinhaCliente(cliente, { aoEditar: iniciarEdicao, aoExcluir: excluir })),
    );
    resumo.textContent = textoResumo(resultado, "cliente", "clientes");
    desenharPaginacao(paginacao, resultado, irParaPagina);
}

function irParaPagina(numero) {
    paginaAtual = numero;
    desenhar();
}

async function recarregar() {
    try {
        clientes = await listarClientes();
        desenhar();
    } catch (erro) {
        aviso.textContent = erro.message;
    }
}

function sairDaEdicao() {
    emEdicao = null;
    formulario.reset();
    titulo.lastChild.textContent = "Cadastrar Cliente";
    botaoSalvar.lastChild.textContent = "Cadastrar Cliente";
}

function iniciarEdicao(cliente) {
    emEdicao = cliente;
    aviso.textContent = "";
    titulo.lastChild.textContent = "Editar Cliente";
    botaoSalvar.lastChild.textContent = "Salvar alterações";

    campo("client-name").value = cliente.nome;
    campo("client-cpf").value = cliente.cpf;
    campo("client-phone").value = cliente.telefone;
    campo("client-email").value = cliente.email ?? "";

    campo("client-name").focus();
}

async function excluir(cliente) {
    if (!window.confirm(`Excluir o cliente "${cliente.nome}"?`)) return;

    aviso.textContent = "";

    try {
        await excluirCliente(cliente.id);
        if (emEdicao?.id === cliente.id) sairDaEdicao();
        await recarregar();
    } catch (erro) {
        aviso.textContent = erro.message;
    }
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    aviso.textContent = "";
    botaoSalvar.disabled = true;

    try {
        await salvarCliente({
            id: emEdicao?.id,
            nome: campo("client-name").value.trim(),
            cpf: campo("client-cpf").value.trim(),
            telefone: campo("client-phone").value.trim(),
            email: campo("client-email").value.trim(),
        });

        sairDaEdicao();
        await recarregar();
    } catch (erro) {
        aviso.textContent = erro.message;
    }

    botaoSalvar.disabled = false;
});

busca.addEventListener("input", () => irParaPagina(1));

preencherSidebar();
recarregar();
