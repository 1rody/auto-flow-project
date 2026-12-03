import { requisitar } from "./Api.js";

function paraInterface(peca) {
    return {
        id: peca.idPart,
        nome: peca.name,
        descricao: peca.description,
        quantidade: peca.quantityInStock,
        custo: peca.costPrice,
        preco: peca.salePrice,
    };
}

export async function listarPecas() {
    const pecas = await requisitar("parts");
    return pecas.map(paraInterface);
}

export async function excluirPeca(id) {
    await requisitar(`parts?idPart=${id}`, { metodo: "DELETE" });
}

export async function salvarPeca(peca) {
    await requisitar("parts", {
        metodo: "POST",
        parametros: {
            idPart: peca.id,
            name: peca.nome,
            description: peca.descricao,
            quantityInStock: peca.quantidade,
            costPrice: peca.custo,
            salePrice: peca.preco,
        },
    });
}
