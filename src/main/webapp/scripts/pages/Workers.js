import { preencherSidebar } from "../components/Sidebar.js";
import { desenharPaginacao, paginar, textoResumo } from "../components/Pagination.js";
import { criarItemFuncionario } from "../components/WorkerItem.js";
import { excluirFuncionario, listarFuncionarios, salvarFuncionario } from "../services/WorkerService.js";
import { normalizar } from "../utils/Format.js";

const porPagina = 5;

const busca = document.querySelector("#worker-search");
const lista = document.querySelector("#worker-list");
const formulario = document.querySelector("main.workers form");
const titulo = formulario.querySelector("h2");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const campo = (nome) => formulario.elements.namedItem(nome);
const resumo = document.querySelector("#workers-summary");
const paginacao = document.querySelector("#workers-pagination");

let funcionarios = [];
let cargos = new Map();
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
            criarItemFuncionario(funcionario, cargos.get(funcionario.cargo), { aoEditar: iniciarEdicao, aoExcluir: excluir })
        ),
    );
    resumo.textContent = textoResumo(resultado, "mecânico", "mecânicos");
    desenharPaginacao(paginacao, resultado, irParaPagina);
}

function irParaPagina(numero) {
    paginaAtual = numero;
    desenhar();
}

async function recarregar() {
    funcionarios = await listarFuncionarios();
    desenhar();
}

function sairDaEdicao() {
    emEdicao = null;
    formulario.reset();
    titulo.textContent = "Adicionar Mecânico";
    botaoSalvar.lastChild.textContent = "Cadastrar Mecânico";
}

function iniciarEdicao(funcionario) {
    emEdicao = funcionario;
    titulo.textContent = "Editar Funcionário";
    botaoSalvar.lastChild.textContent = "Salvar alterações";

    campo("worker-name").value = funcionario.nome;
    campo("worker-role").value = funcionario.especialidade ?? funcionario.cargo ?? "Mecânica geral";
    campo("worker-phone").value = funcionario.telefone ?? "";

    campo("worker-name").focus();
}

async function excluir(funcionario) {
    if (!window.confirm(`Excluir o mecânico "${funcionario.nome}"?`)) return;

    if (emEdicao?.id === funcionario.id) sairDaEdicao();
    try {
        await excluirFuncionario(funcionario.id);
        await recarregar();
    } catch (erro) {
        window.alert(erro.message);
    }
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    try {
        await salvarFuncionario({
            ativo: true,
            ...emEdicao,
            nome: campo("worker-name").value.trim(),
            especialidade: campo("worker-role").value.trim(),
            telefone: campo("worker-phone").value.trim(),
        });
        sairDaEdicao();
        await recarregar();
    } catch (erro) {
        window.alert(erro.message);
    }
});

async function iniciar() {
    funcionarios = await listarFuncionarios();
    cargos = new Map(funcionarios.map((funcionario) => [funcionario.especialidade, funcionario.especialidade]));

    busca.addEventListener("input", () => irParaPagina(1));
    desenhar();
}

preencherSidebar();
iniciar();
