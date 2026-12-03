import { requisitar } from "./Api.js";

export async function listarServicos() {
    const servicos = await requisitar("services");

    return servicos.map((servico) => ({
        id: servico.idService,
        nome: servico.name,
        descricao: servico.description,
        preco: servico.laborPrice,
    }));
}
