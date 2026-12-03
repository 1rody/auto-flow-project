
const resumo = {
    pedidos: { total: 0, variacao: 0 },
    concluidos: { total: 0, variacao: 0 },
    lucro: { total: 0, variacao: 0 },
    pecasEmEstoque: 0,
    faturamento: {
        total: 0,
        variacao: 0,
        serie: [],
    },
    lucroLiquido: {
        total: 0,
        variacao: 0,
        serie: [],
    },
    estoqueBaixo: [],
};

export async function buscarResumo() {
    return resumo;
}
