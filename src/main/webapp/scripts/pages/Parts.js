import { preencherSidebar } from "../components/Sidebar.js";
import { desenharPaginacao, paginar, textoResumo } from "../components/Pagination.js";
import { criarLinhaPeca } from "../components/PartRow.js";
import { excluirPeca, listarPecas, salvarPeca } from "../services/PartService.js";
import { criar } from "../utils/Dom.js";
import { normalizar } from "../utils/Format.js";

const porPagina = 5;

const busca = document.querySelector("#part-search");
const tabela = document.querySelector("#parts-list");
const resumo = document.querySelector("#parts-summary");
const paginacao = document.querySelector("#parts-pagination");
const formulario = document.querySelector("#part-form");
const titulo = document.querySelector("#part-form-title");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const campo = (nome) => formulario.elements.namedItem(nome);
const aviso = criar("p", { role: "status", class: "text-sm" });

formulario.append(aviso);

let pecas = [];
let paginaAtual = 1;
let emEdicao = null;

function desenhar() {
    const termo = normalizar(busca.value);
    const filtradas = pecas.filter((peca) => normalizar(peca.nome).includes(termo));

    const resultado = paginar(filtradas, paginaAtual, porPagina);
    paginaAtual = resultado.pagina;

    tabela.replaceChildren(
        ...resultado.itens.map((peca) => criarLinhaPeca(peca, { aoEditar: iniciarEdicao, aoExcluir: excluir })),
    );
    resumo.textContent = textoResumo(resultado, "peça", "peças");
    desenharPaginacao(paginacao, resultado, irParaPagina);
}

function irParaPagina(numero) {
    paginaAtual = numero;
    desenhar();
}

async function recarregar() {
    try {
        pecas = await listarPecas();
        desenhar();
    } catch (erro) {
        aviso.textContent = erro.message;
    }
}

function sairDaEdicao() {
    emEdicao = null;
    formulario.reset();
    titulo.textContent = "Adicionar peça";
    botaoSalvar.textContent = "SALVAR";
}

function iniciarEdicao(peca) {
    emEdicao = peca;
    aviso.textContent = "";
    titulo.textContent = "Editar peça";
    botaoSalvar.textContent = "SALVAR ALTERAÇÕES";

    campo("part-name").value = peca.nome;
    campo("part-description").value = peca.descricao ?? "";
    campo("part-quantity").value = peca.quantidade;
    campo("part-cost").value = peca.custo;
    campo("part-price").value = peca.preco;

    campo("part-name").focus();
}

async function excluir(peca) {
    if (!window.confirm(`Excluir a peça "${peca.nome}"?`)) return;

    aviso.textContent = "";

    try {
        await excluirPeca(peca.id);
        if (emEdicao?.id === peca.id) sairDaEdicao();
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
        await salvarPeca({
            id: emEdicao?.id,
            nome: campo("part-name").value.trim(),
            descricao: campo("part-description").value.trim(),
            quantidade: campo("part-quantity").value,
            custo: campo("part-cost").value,
            preco: campo("part-price").value,
        });

        sairDaEdicao();
        await recarregar();
    } catch (erro) {
        aviso.textContent = erro.message;
    }

    botaoSalvar.disabled = false;
});

busca.addEventListener("input", () => irParaPagina(1));
document.querySelector("#part-cancel").addEventListener("click", sairDaEdicao);

preencherSidebar();
recarregar();
