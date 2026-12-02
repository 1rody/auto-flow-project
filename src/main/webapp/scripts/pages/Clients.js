import { preencherSidebar } from "../components/Sidebar.js";
import { desenharPaginacao, paginar, textoResumo } from "../components/Pagination.js";
import { criarLinhaCliente } from "../components/ClientRow.js";
import { excluirCliente, listarClientes, salvarCliente } from "../services/ClientService.js";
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

    tabela.replaceChildren(...resultado.itens.map((cliente) =>
        criarLinhaCliente(cliente, { aoEditar: iniciarEdicao, aoExcluir: excluir })
    ));
    resumo.textContent = textoResumo(resultado, "cliente", "clientes");
    desenharPaginacao(paginacao, resultado, irParaPagina);
}

function irParaPagina(numero) {
    paginaAtual = numero;
    desenhar();
}

async function recarregar() {
    clientes = await listarClientes();
    desenhar();
}

function sairDaEdicao() {
    emEdicao = null;
    formulario.reset();
    titulo.lastChild.textContent = "Cadastrar Cliente";
    botaoSalvar.lastChild.textContent = "Cadastrar Cliente";
}

function iniciarEdicao(cliente) {
    emEdicao = cliente;
    titulo.lastChild.textContent = "Editar Cliente";
    botaoSalvar.lastChild.textContent = "Salvar alterações";

    campo("client-name").value = cliente.nome;
    campo("client-cpf").value = cliente.cpf;
    campo("client-phone").value = cliente.telefone;

    campo("client-name").focus();
}

async function excluir(cliente) {
    if (!window.confirm(`Excluir o cliente "${cliente.nome}"?`)) return;

    if (emEdicao?.id === cliente.id) sairDaEdicao();
    await excluirCliente(cliente.id);
    await recarregar();
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    await salvarCliente({
        ...emEdicao,
        nome: campo("client-name").value.trim(),
        cpf: campo("client-cpf").value.trim(),
        telefone: campo("client-phone").value.trim(),
    });

    sairDaEdicao();
    await recarregar();
});

async function iniciar() {
    busca.addEventListener("input", () => irParaPagina(1));
    await recarregar();
}

preencherSidebar();
iniciar();
