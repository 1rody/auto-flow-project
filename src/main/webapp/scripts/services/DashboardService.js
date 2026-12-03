import { listarPecas } from "./PartService.js";
import { listarPedidos } from "./OrderService.js";

const meses = 6;

function ultimosMeses() {
    const hoje = new Date();

    return Array.from({ length: meses }, (_, indice) => {
        const data = new Date(hoje.getFullYear(), hoje.getMonth() - (meses - 1 - indice), 1);
        return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, "0")}`;
    });
}

function serie(concluidos, campo) {
    return ultimosMeses().map((mes) =>
        concluidos
            .filter((pedido) => (pedido.conclusao ?? pedido.abertura).startsWith(mes))
            .reduce((soma, pedido) => soma + pedido[campo], 0)
    );
}

const soma = (lista, campo) => lista.reduce((total, item) => total + item[campo], 0);

export async function buscarResumo() {
    const [pedidos, pecas] = await Promise.all([listarPedidos(), listarPecas()]);
    const concluidos = pedidos.filter((pedido) => pedido.status === "COMPLETED");

    return {
        pedidos,
        pedidosTotal: pedidos.length,
        concluidosTotal: concluidos.length,
        lucroTotal: soma(concluidos, "lucro"),
        pecasEmEstoque: soma(pecas, "quantidade"),
        faturamento: { total: soma(concluidos, "valor"), serie: serie(concluidos, "valor") },
        lucroLiquido: { total: soma(concluidos, "lucro"), serie: serie(concluidos, "lucro") },
        estoqueBaixo: pecas
            .filter((peca) => peca.quantidade < 5)
            .sort((a, b) => a.quantidade - b.quantidade)
            .slice(0, 5),
    };
}
