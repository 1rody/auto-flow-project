import { preencherSidebar } from "../components/Sidebar.js";
import { desenharPaginacao, paginar, textoResumo } from "../components/Pagination.js";
import { criarItemFuncionario } from "../components/WorkerItem.js";
import { excluirFuncionario, listarFuncionarios, salvarFuncionario } from "../services/WorkerService.js";
import { criar } from "../utils/Dom.js";
import { normalizar } from "../utils/Format.js";

const porPagina = 5;

const busca = document.querySelector("#worker-search");
const lista = document.querySelector("#worker-list");
const resumo = document.querySelector("#workers-summary");
const paginacao = document.querySelector("#workers-pagination");
const formulario = document.querySelector("main.workers form");
const titulo = formulario.querySelector("h2");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const campo = (nome) => formulario.elements.namedItem(nome);
const aviso = criar("p", { role: "status", class: "text-sm" });

formulario.append(aviso);

let funcionarios = [];
let paginaAtual = 1;
let emEdicao = null;

function desenhar() {
    const termo = normalizar(busca.value);
    const filtrados = funcionarios.filter((funcionario) =>
        normalizar(funcionario.nome).includes(termo)
    );

    const resultado = paginar(filtrados, paginaAtual, porPagina);
    paginaAtual = resultado.pagina;

    lista.replaceChildren(
        ...resultado.itens.map((funcionario) =>
            criarItemFuncionario(funcionario, { aoEditar: iniciarEdicao, aoExcluir: excluir })
        ),
    );
    resumo.textContent = textoResumo(resultado, "funcionário", "funcionários");
    desenharPaginacao(paginacao, resultado, irParaPagina);
}

function irParaPagina(numero) {
    paginaAtual = numero;
    desenhar();
}

async function recarregar() {
    try {
        funcionarios = await listarFuncionarios();
        desenhar();
    } catch (erro) {
        aviso.textContent = erro.message;
    }
}

function sairDaEdicao() {
    emEdicao = null;
    formulario.reset();
    titulo.textContent = "Adicionar Funcionário";
    botaoSalvar.lastChild.textContent = "Cadastrar Funcionário";
}

function iniciarEdicao(funcionario) {
    emEdicao = funcionario;
    aviso.textContent = "";
    titulo.textContent = "Editar Funcionário";
    botaoSalvar.lastChild.textContent = "Salvar alterações";

    campo("worker-name").value = funcionario.nome;
    campo("worker-speciality").value = funcionario.especialidade ?? "";
    campo("worker-phone").value = funcionario.telefone ?? "";

    campo("worker-name").focus();
}

async function excluir(funcionario) {
    if (!window.confirm(`Excluir o funcionário "${funcionario.nome}"?`)) return;

    aviso.textContent = "";

    try {
        await excluirFuncionario(funcionario.id);
        if (emEdicao?.id === funcionario.id) sairDaEdicao();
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
        await salvarFuncionario({
            id: emEdicao?.id,
            nome: campo("worker-name").value.trim(),
            especialidade: campo("worker-speciality").value.trim(),
            telefone: campo("worker-phone").value.trim(),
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
