import { requisitar } from "./Api.js";

const categorias = [
    { codigo: "freios", nome: "Freios" },
    { codigo: "oleos", nome: "Óleos" },
    { codigo: "pneus", nome: "Pneus" },
    { codigo: "baterias", nome: "Baterias" },
    { codigo: "filtros", nome: "Filtros" },
    { codigo: "outros", nome: "Outros" },
];

function inferirCategoria(descricao = "", nome = "") {
    const texto = `${descricao} ${nome}`.toLocaleLowerCase("pt-BR");
    if (/freio|pastilha|disco/.test(texto)) return "freios";
    if (/oleo|óleo|lubrificante/.test(texto)) return "oleos";
    if (/pneu|roda/.test(texto)) return "pneus";
    if (/bateria/.test(texto)) return "baterias";
    if (/filtro/.test(texto)) return "filtros";
    return "outros";
}

function paraInterface(item) {
    return {
        id: item.idPart,
        nome: item.name,
        categoria: inferirCategoria(item.description, item.name),
        descricao: item.description ?? "",
        quantidade: item.quantityInStock,
        custo: Number(item.costPrice ?? 0),
        preco: Number(item.salePrice ?? 0),
    };
}

export async function listarPecas() {
    return (await requisitar("parts")).map(paraInterface);
}

export async function salvarPeca(peca) {
    const categoria = categorias.find((item) => item.codigo === peca.categoria)?.nome ?? "Outros";
    return requisitar("parts", {
        metodo: "POST",
        parametros: {
            idPart: peca.id,
            name: peca.nome,
            description: categoria,
            quantityInStock: peca.quantidade,
            costPrice: peca.custo ?? 0,
            salePrice: peca.preco,
        },
    });
}

export async function excluirPeca(id) {
    return requisitar(`parts?idPart=${encodeURIComponent(id)}`, { metodo: "DELETE" });
}

export async function listarCategorias() {
    return categorias;
}
