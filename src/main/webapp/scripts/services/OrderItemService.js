import { requisitar } from "./Api.js";

export async function listarItens(idPedido) {
    const consulta = `?idServiceOrder=${idPedido}`;
    const [pecas, servicos] = await Promise.all([
        requisitar(`service-order-parts${consulta}`),
        requisitar(`service-order-services${consulta}`),
    ]);

    return [
        ...pecas.map((item) => ({
            tipo: "Peça",
            nome: item.partName,
            quantidade: item.quantity,
            unitario: item.unitPrice,
        })),
        ...servicos.map((item) => ({
            tipo: "Serviço",
            nome: item.serviceName,
            quantidade: item.quantity,
            unitario: item.laborPrice,
        })),
    ];
}

export async function adicionarPeca(idPedido, peca, quantidade) {
    const itens = await requisitar(`service-order-parts?idServiceOrder=${idPedido}`);
    const existente = itens.find((item) => item.idPart === peca.id);

    await requisitar("service-order-parts", {
        metodo: "POST",
        parametros: {
            idServiceOrderPart: existente?.idServiceOrderPart,
            idServiceOrder: idPedido,
            idPart: peca.id,
            unitPrice: existente?.unitPrice ?? peca.preco,
            unitCost: existente?.unitCost ?? peca.custo,
            quantity: (existente?.quantity ?? 0) + quantidade,
        },
    });
}

export async function adicionarServico(idPedido, servico, quantidade) {
    const itens = await requisitar(`service-order-services?idServiceOrder=${idPedido}`);
    const existente = itens.find((item) => item.idService === servico.id);

    await requisitar("service-order-services", {
        metodo: "POST",
        parametros: {
            idServiceOrderService: existente?.idServiceOrderService,
            idServiceOrder: idPedido,
            idService: servico.id,
            laborPrice: existente?.laborPrice ?? servico.preco,
            quantity: (existente?.quantity ?? 0) + quantidade,
        },
    });
}
