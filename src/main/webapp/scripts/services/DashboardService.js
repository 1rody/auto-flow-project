import { requisitar } from "./Api.js";

const mesChave = (iso) => (iso ?? "").slice(0, 7);
const nomesMeses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

export async function buscarResumo() {
    const [orders, parts] = await Promise.all([
        requisitar("service-orders"),
        requisitar("parts"),
    ]);

    const meses = [];
    const agora = new Date();
    for (let i = 5; i >= 0; i--) {
        const date = new Date(agora.getFullYear(), agora.getMonth() - i, 1);
        meses.push({ chave: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`, label: nomesMeses[date.getMonth()] });
    }

    const faturamentoPorMes = new Map(meses.map((m) => [m.chave, 0]));
    const lucroPorMes = new Map(meses.map((m) => [m.chave, 0]));
    let faturamentoTotal = 0;
    let lucroTotal = 0;

    await Promise.all(orders.map(async (order) => {
        if (order.status === "CANCELLED") return { paid: 0, orderProfitEstimate: 0 };
        const [quotes, orderParts, orderServices] = await Promise.all([
            requisitar(`quotes?idServiceOrder=${order.idServiceOrder}`),
            requisitar(`service-order-parts?idServiceOrder=${order.idServiceOrder}`),
            requisitar(`service-order-services?idServiceOrder=${order.idServiceOrder}`),
        ]);
        const quote = quotes.at(-1);
        const payments = quote ? await requisitar(`payments?idQuote=${quote.idQuote}`) : [];
        const paid = payments.reduce((sum, item) => sum + Number(item.amount || 0), 0);
        const marginParts = orderParts.reduce((sum, item) => sum + (Number(item.unitPrice) - Number(item.unitCost)) * Number(item.quantity), 0);
        const laborRevenue = orderServices.reduce((sum, item) => sum + Number(item.laborPrice) * Number(item.quantity), 0);
        const orderProfitEstimate = marginParts + laborRevenue;
        faturamentoTotal += paid;
        lucroTotal += orderProfitEstimate;

        for (const payment of payments) {
            const paymentMonth = mesChave(payment.paymentDate);
            if (faturamentoPorMes.has(paymentMonth)) {
                faturamentoPorMes.set(paymentMonth, faturamentoPorMes.get(paymentMonth) + Number(payment.amount || 0));
            }
        }
        const orderMonth = mesChave(order.openingDate);
        if (lucroPorMes.has(orderMonth)) {
            lucroPorMes.set(orderMonth, lucroPorMes.get(orderMonth) + orderProfitEstimate);
        }
        return { paid, orderProfitEstimate };
    }));

    const concluídos = orders.filter((order) => order.status === "COMPLETED").length;
    const estoqueBaixo = parts.filter((part) => Number(part.quantityInStock) < 5).map((part) => ({
        nome: part.name,
        quantidade: Number(part.quantityInStock),
    }));
    const serieFaturamento = meses.map((m) => Number(faturamentoPorMes.get(m.chave).toFixed(2)));
    const serieLucro = meses.map((m) => Number(lucroPorMes.get(m.chave).toFixed(2)));

    return {
        pedidos: { total: orders.length, variacao: 0 },
        concluidos: { total: concluídos, variacao: 0 },
        lucro: { total: Number(lucroTotal.toFixed(2)), variacao: 0 },
        pecasEmEstoque: parts.reduce((sum, part) => sum + Number(part.quantityInStock), 0),
        faturamento: { total: Number(faturamentoTotal.toFixed(2)), variacao: 0, serie: serieFaturamento },
        lucroLiquido: { total: Number(lucroTotal.toFixed(2)), variacao: 0, serie: serieLucro },
        estoqueBaixo,
    };
}
