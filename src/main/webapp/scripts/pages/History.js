import { preencherSidebar } from "../components/Sidebar.js";
import { desenharPaginacao, paginar, textoResumo } from "../components/Pagination.js";
import { criarLinhaHistorico, rotulosStatus } from "../components/OrderRow.js";
import { listarPedidos } from "../services/OrderService.js";
import { criar } from "../utils/Dom.js";
import { normalizar } from "../utils/Format.js";

const porPagina = 10;

const busca = document.querySelector("#history-search");
const filtro = document.querySelector("#history-status");
const filtroData = document.querySelector("#history-date");
const tabela = document.querySelector("#history-list");
const resumo = document.querySelector("#history-summary");
const paginacao = document.querySelector("#history-pagination");

let pedidos = [];
let paginaAtual = 1;

function desenhar() {
    const termo = normalizar(busca.value);
    const filtrados = pedidos
        .filter((pedido) =>
            normalizar(`${pedido.id} ${pedido.cliente} ${pedido.placa ?? ""}`).includes(termo) &&
            (!filtro.value || pedido.status === filtro.value) &&
            (!filtroData.value || pedido.data === filtroData.value)
        )
        .sort((a, b) => b.id - a.id);

    const resultado = paginar(filtrados, paginaAtual, porPagina);
    paginaAtual = resultado.pagina;

    tabela.replaceChildren(...resultado.itens.map(criarLinhaHistorico));
    resumo.textContent = textoResumo(resultado, "pedido", "pedidos");
    desenharPaginacao(paginacao, resultado, irParaPagina);
}

function irParaPagina(numero) {
    paginaAtual = numero;
    desenhar();
}

async function iniciar() {
    pedidos = await listarPedidos();

    filtro.append(...Object.entries(rotulosStatus).map(([codigo, nome]) =>
        criar("option", { value: codigo, texto: nome })
    ));

    busca.addEventListener("input", () => irParaPagina(1));
    filtro.addEventListener("change", () => irParaPagina(1));
    filtroData.addEventListener("change", () => irParaPagina(1));
    desenhar();
}

preencherSidebar();
iniciar();
