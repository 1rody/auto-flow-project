import { preencherSidebar } from "../components/Sidebar.js";
import { criarLinhaDashboard } from "../components/OrderRow.js";
import { desenharGrafico } from "../components/LineChart.js";
import { listarPedidos } from "../services/OrderService.js";
import { buscarResumo } from "../services/DashboardService.js";
import { criar, icone, preencher } from "../utils/Dom.js";
import { moeda, numero, tendencia } from "../utils/Format.js";

function criarItemEstoque(peca) {
    return criar("li", { class: "flex items-center justify-between text-sm font-bold" },
        criar("span", { class: "flex items-center gap-4 font-krona-one" }, icone("Package"), peca.nome),
        criar("span", { class: "badge rounded-full", texto: `${peca.quantidade} un.` }),
    );
}

async function iniciar() {
    const [resumo, pedidos] = await Promise.all([buscarResumo(), listarPedidos()]);

    preencher(document, {
        "orders-total": numero(resumo.pedidos.total),
        "orders-trend": tendencia(resumo.pedidos.variacao),
        "done-total": numero(resumo.concluidos.total),
        "done-trend": tendencia(resumo.concluidos.variacao),
        "profit-total": moeda(resumo.lucro.total),
        "profit-trend": tendencia(resumo.lucro.variacao),
        "parts-total": numero(resumo.pecasEmEstoque),
        "revenue-total": moeda(resumo.faturamento.total),
        "revenue-trend": tendencia(resumo.faturamento.variacao),
        "net-total": moeda(resumo.lucroLiquido.total),
        "net-trend": tendencia(resumo.lucroLiquido.variacao),
    });

    const recentes = [...pedidos].sort((a, b) => b.id - a.id).slice(0, 7);
    document.querySelector("#recent-orders").replaceChildren(...recentes.map(criarLinhaDashboard));
    document.querySelector("#low-stock").replaceChildren(...resumo.estoqueBaixo.map(criarItemEstoque));

    desenharGrafico(document.querySelector("#chart-revenue"), resumo.faturamento.serie, "Faturamento");
    desenharGrafico(document.querySelector("#chart-profit"), resumo.lucroLiquido.serie, "Lucro líquido");
}

preencherSidebar();
iniciar();
