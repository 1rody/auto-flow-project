import { preencherSidebar } from "../components/Sidebar.js";
import { criarLinhaDashboard } from "../components/OrderRow.js";
import { desenharGrafico } from "../components/LineChart.js";
import { buscarResumo } from "../services/DashboardService.js";
import { criar, icone, preencher } from "../utils/Dom.js";
import { moeda, numero } from "../utils/Format.js";

function criarItemEstoque(peca) {
    return criar("li", { class: "flex items-center justify-between text-sm font-bold" },
        criar("span", { class: "flex items-center gap-4 font-krona-one" }, icone("Package"), peca.nome),
        criar("span", { class: "badge rounded-full", texto: `${peca.quantidade} un.` }),
    );
}

async function iniciar() {
    let resumo;

    try {
        resumo = await buscarResumo();
    } catch (erro) {
        document.querySelector("main").prepend(criar("p", { role: "status", class: "text-sm", texto: erro.message }));
        return;
    }

    preencher(document, {
        "orders-total": numero(resumo.pedidosTotal),
        "done-total": numero(resumo.concluidosTotal),
        "profit-total": moeda(resumo.lucroTotal),
        "parts-total": numero(resumo.pecasEmEstoque),
        "revenue-total": moeda(resumo.faturamento.total),
        "net-total": moeda(resumo.lucroLiquido.total),
    });

    const recentes = [...resumo.pedidos].sort((a, b) => b.id - a.id).slice(0, 7);
    document.querySelector("#recent-orders").replaceChildren(...recentes.map(criarLinhaDashboard));
    document.querySelector("#low-stock").replaceChildren(...resumo.estoqueBaixo.map(criarItemEstoque));

    desenharGrafico(document.querySelector("#chart-revenue"), resumo.faturamento.serie, "Faturamento");
    desenharGrafico(document.querySelector("#chart-profit"), resumo.lucroLiquido.serie, "Lucro líquido");
}

preencherSidebar();
iniciar();
