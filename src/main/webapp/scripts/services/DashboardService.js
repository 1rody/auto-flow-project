const resumo = {
    pedidos: { total: 28, variacao: 12 },
    concluidos: { total: 24, variacao: 8 },
    lucro: { total: 12480, variacao: 18 },
    pecasEmEstoque: 142,
    faturamento: {
        total: 48750,
        variacao: 18,
        serie: [14, 23, 20, 35, 31, 48, 42, 58, 55, 72],
    },
    lucroLiquido: {
        total: 23640,
        variacao: 20,
        serie: [9, 13, 20, 15, 31, 27, 49, 43, 51, 64],
    },
    estoqueBaixo: [
        { nome: "Pastilha de Freio", quantidade: 2 },
        { nome: "Bateria", quantidade: 1 },
        { nome: "Vela", quantidade: 3 },
    ],
};

export async function buscarResumo() {
    return resumo;
}
