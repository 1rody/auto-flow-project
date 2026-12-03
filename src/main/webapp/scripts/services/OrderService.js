import { requisitar } from "./Api.js";

const dataLocal = (data) => {
    const dois = (numero) => String(numero).padStart(2, "0");
    return `${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(data.getDate())}T${dois(data.getHours())}:${dois(data.getMinutes())}:${dois(data.getSeconds())}`;
};

export const agora = () => dataLocal(new Date());

function totais(pecas, servicos) {
    const valorPecas = pecas.reduce((soma, item) => soma + item.unitPrice * item.quantity, 0);
    const lucroPecas = pecas.reduce((soma, item) => soma + (item.unitPrice - item.unitCost) * item.quantity, 0);
    const valorServicos = servicos.reduce((soma, item) => soma + item.laborPrice * item.quantity, 0);

    return { valor: valorPecas + valorServicos, lucro: lucroPecas + valorServicos };
}

async function paraInterface(pedido) {
    const consulta = `?idServiceOrder=${pedido.idServiceOrder}`;
    const [pecas, servicos] = await Promise.all([
        requisitar(`service-order-parts${consulta}`),
        requisitar(`service-order-services${consulta}`),
    ]);

    return {
        id: pedido.idServiceOrder,
        idVeiculo: pedido.idVehicle,
        idCliente: pedido.idClient,
        idMecanico: pedido.idMechanic,
        cliente: pedido.clientName,
        veiculo: pedido.vehicleModel,
        placa: pedido.licensePlate,
        mecanico: pedido.mechanicName,
        abertura: pedido.openingDate,
        conclusao: pedido.completionDate,
        descricao: pedido.description,
        status: pedido.status,
        ...totais(pecas, servicos),
    };
}

export async function listarPedidos() {
    const pedidos = await requisitar("service-orders");
    return Promise.all(pedidos.map(paraInterface));
}

export async function salvarPedido(pedido) {
    await requisitar("service-orders", {
        metodo: "POST",
        parametros: {
            idServiceOrder: pedido.id,
            idVehicle: pedido.idVeiculo,
            idMechanic: pedido.idMecanico,
            openingDate: pedido.abertura,
            completionDate: pedido.conclusao,
            description: pedido.descricao,
            status: pedido.status,
        },
    });
}
