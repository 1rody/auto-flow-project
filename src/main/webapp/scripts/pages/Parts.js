import { preencherSidebar } from "../components/Sidebar.js";
import { desenharPaginacao, paginar, textoResumo } from "../components/Pagination.js";
import { criarLinhaPeca } from "../components/PartRow.js";
import { excluirPeca, listarCategorias, listarPecas, salvarPeca } from "../services/PartService.js";
import { criar } from "../utils/Dom.js";
import { normalizar } from "../utils/Format.js";

const porPagina = 5;

const busca = document.querySelector("#part-search");
const filtro = document.querySelector("#part-category");
const tabela = document.querySelector("#parts-list");
const resumo = document.querySelector("#parts-summary");
const paginacao = document.querySelector("#parts-pagination");
const formulario = document.querySelector("#part-form");
const titulo = document.querySelector("#part-form-title");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const campo = (nome) => formulario.elements.namedItem(nome);

let pecas = [];
let categorias = new Map();
let paginaAtual = 1;
let emEdicao = null;

function desenhar() {
    const termo = normalizar(busca.value);
    const filtradas = pecas.filter((peca) =>
        normalizar(peca.nome).includes(termo) &&
        (!filtro.value || peca.categoria === filtro.value)
    );

    const resultado = paginar(filtradas, paginaAtual, porPagina);
    paginaAtual = resultado.pagina;

    tabela.replaceChildren(
        ...resultado.itens.map((peca) =>
            criarLinhaPeca(peca, categorias.get(peca.categoria), { aoEditar: iniciarEdicao, aoExcluir: excluir })
        ),
    );
    resumo.textContent = textoResumo(resultado, "peça", "peças");
    desenharPaginacao(paginacao, resultado, irParaPagina);
}

function irParaPagina(numero) {
    paginaAtual = numero;
    desenhar();
}

async function recarregar() {
    pecas = await listarPecas();
    desenhar();
}

function sairDaEdicao() {
    emEdicao = null;
    formulario.reset();
    titulo.textContent = "Adicionar peça";
    botaoSalvar.textContent = "SALVAR";
}

function iniciarEdicao(peca) {
    emEdicao = peca;
    titulo.textContent = "Editar peça";
    botaoSalvar.textContent = "SALVAR ALTERAÇÕES";

    campo("part-name").value = peca.nome;
    campo("part-form-category").value = peca.categoria;
    campo("part-quantity").value = peca.quantidade;
    campo("part-cost").value = peca.custo ?? 0;
    campo("part-price").value = peca.preco;

    campo("part-name").focus();
}

async function excluir(peca) {
    if (!window.confirm(`Excluir a peça "${peca.nome}"?`)) return;

    if (emEdicao?.id === peca.id) sairDaEdicao();
    try {
        await excluirPeca(peca.id);
        await recarregar();
    } catch (erro) {
        window.alert(erro.message);
    }
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    try {
        await salvarPeca({
            ...emEdicao,
            nome: campo("part-name").value.trim(),
            categoria: campo("part-form-category").value,
            quantidade: Number(campo("part-quantity").value),
            custo: Number(campo("part-cost").value),
            preco: Number(campo("part-price").value),
        });
        sairDaEdicao();
        await recarregar();
    } catch (erro) {
        window.alert(erro.message);
    }
});

async function iniciar() {
    const listaCategorias = await listarCategorias();
    categorias = new Map(listaCategorias.map((categoria) => [categoria.codigo, categoria.nome]));

    const opcoes = () => listaCategorias.map((categoria) =>
        criar("option", { value: categoria.codigo, texto: categoria.nome })
    );
    filtro.append(...opcoes());
    campo("part-form-category").append(...opcoes());

    busca.addEventListener("input", () => irParaPagina(1));
    filtro.addEventListener("change", () => irParaPagina(1));
    document.querySelector("#part-cancel").addEventListener("click", sairDaEdicao);

    await recarregar();
}

preencherSidebar();
iniciar();
