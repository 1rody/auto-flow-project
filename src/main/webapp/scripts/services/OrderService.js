import { requisitar } from "./Api.js";

const estadosPorBanco = {
    OPEN: "pendente",
    IN_PROGRESS: "aprovado",
    COMPLETED: "finalizado",
    CANCELLED: "recusado",
};
const estadosParaBanco = {
    pendente: "OPEN",
    aprovado: "IN_PROGRESS",
    andamento: "IN_PROGRESS",
    finalizado: "COMPLETED",
    recusado: "CANCELLED",
};
const statusQuoteParaBanco = {
    pendente: "PENDING",
    aprovado: "APPROVED",
    andamento: "APPROVED",
    finalizado: "APPROVED",
    recusado: "REJECTED",
};

const texto = (valor) => valor ?? "";
const anoAtual = () => new Date().getFullYear();
const dataLocalISO = () => {
    const agora = new Date();
    const deslocado = new Date(agora.getTime() - agora.getTimezoneOffset() * 60000);
    return deslocado.toISOString().slice(0, 19);
};

async function obterQuote(idServiceOrder) {
    const quotes = await requisitar(`quotes?idServiceOrder=${idServiceOrder}`);
    return quotes.at(-1) ?? null;
}

function lerDescricao(descricao = "") {
    const linhas = String(descricao).split("\n");
    const servico = linhas.find((linha) => linha.startsWith("[SERVICO] "));
    const pecas = linhas.find((linha) => linha.startsWith("[PECAS] "));
    const prazo = linhas.find((linha) => linha.startsWith("[PRAZO] "));
    if (!servico && !pecas && !prazo) return { servico: descricao, pecas: "", prazo: "" };
    return {
        servico: servico ? servico.slice(10) : "Ordem de serviço",
        pecas: pecas ? pecas.slice(8) : "",
        prazo: prazo ? prazo.slice(8) : "",
    };
}

function paraInterface(order, quote) {
    const veiculo = [order.vehicleBrand, order.vehicleModel].filter(Boolean).join(" ");
    const detalhes = lerDescricao(order.description);
    return {
        id: order.idServiceOrder,
        idVehicle: order.idVehicle,
        idClient: order.idClient,
        idMechanic: order.idMechanic,
        cliente: order.clientName,
        email: order.clientEmail,
        telefone: order.clientTelephone,
        modelo: order.vehicleModel,
        marca: order.vehicleBrand,
        veiculo,
        placa: order.licensePlate,
        ano: order.vehicleYear,
        tipo: order.vehicleType,
        data: (order.openingDate ?? "").slice(0, 10),
        conclusao: order.completionDate,
        servico: detalhes.servico,
        pecas: detalhes.pecas,
        prazo: detalhes.prazo,
        valor: Number(quote?.totalAmount ?? 0),
        quoteId: quote?.idQuote ?? null,
        status: estadosPorBanco[order.status] ?? "pendente",
    };
}

export async function listarPedidos() {
    const orders = await requisitar("service-orders");
    return Promise.all(orders.map(async (order) => {
        const quote = await obterQuote(order.idServiceOrder);
        const payments = quote ? await requisitar(`payments?idQuote=${quote.idQuote}`) : [];
        return { ...paraInterface(order, quote), pago: payments.length > 0 };
    }));
}

async function obterOuCriarCliente(pedido) {
    const clientes = await requisitar("clients");
    const email = texto(pedido.email).trim().toLowerCase();
    const nome = texto(pedido.cliente).trim().toLowerCase();
    const telefone = texto(pedido.telefone).trim();
    const existente = clientes.find((cliente) =>
        (email && texto(cliente.email).trim().toLowerCase() === email) ||
        (!email && texto(cliente.name).trim().toLowerCase() === nome && texto(cliente.telephone).trim() === telefone)
    );
    if (existente) return existente.idClient;

    const salvo = await requisitar("clients", {
        metodo: "POST",
        parametros: { name: pedido.cliente, telephone: telefone, email, cpf: "" },
    });
    if (!salvo?.idClient) throw new Error("Não foi possível cadastrar o cliente da ordem.");
    return salvo.idClient;
}

async function obterOuCriarVeiculo(pedido, idClient) {
    const vehicles = await requisitar("vehicles");
    const placa = texto(pedido.placa).trim().toUpperCase();
    const existing = vehicles.find((vehicle) => vehicle.idVehicle === Number(pedido.idVehicle))
        ?? (placa ? vehicles.find((vehicle) => vehicle.licensePlate?.toUpperCase() === placa) : null);

    const salvo = await requisitar("vehicles", {
        metodo: "POST",
        parametros: {
            idVehicle: existing?.idVehicle,
            idClient,
            licensePlate: placa,
            model: pedido.modelo || "Não informado",
            brand: pedido.marca || "Não informado",
            year: Number(pedido.ano) || anoAtual(),
            type: pedido.tipo === "TRUCK" ? "TRUCK" : "CAR",
        },
    });
    if (!salvo?.idVehicle) throw new Error("Não foi possível cadastrar/atualizar o veículo da ordem.");
    return salvo.idVehicle;
}

async function obterMecanico(idAtual) {
    const mechanics = await requisitar("mechanics");
    if (!mechanics.length) throw new Error("Cadastre pelo menos um mecânico antes de abrir uma ordem.");
    return mechanics.find((item) => item.idMechanic === Number(idAtual)) ?? mechanics[0];
}

async function salvarOrdemBanco(pedido) {
    const idClient = await obterOuCriarCliente(pedido);
    const idVehicle = await obterOuCriarVeiculo(pedido, idClient);
    const mechanic = await obterMecanico(pedido.idMechanic);
    const statusBanco = estadosParaBanco[pedido.status ?? "pendente"] ?? "OPEN";
    const completionDate = statusBanco === "COMPLETED" ? (pedido.conclusao || dataLocalISO()) : "";

    const dados = await requisitar("service-orders", {
        metodo: "POST",
        parametros: {
            idServiceOrder: pedido.id,
            idVehicle,
            idMechanic: mechanic.idMechanic,
            completionDate,
            description: [
                `[SERVICO] ${pedido.servico || "Ordem de serviço"}`,
                pedido.pecas ? `[PECAS] ${pedido.pecas}` : "",
                pedido.prazo ? `[PRAZO] ${pedido.prazo}` : "",
            ].filter(Boolean).join("\n"),
            status: statusBanco,
        },
    });
    const idServiceOrder = pedido.id || dados?.idServiceOrder;
    if (!idServiceOrder) throw new Error("O servidor não retornou o número da ordem de serviço.");

    const quote = pedido.quoteId ? { idQuote: pedido.quoteId } : await obterQuote(idServiceOrder);
    const quoteParams = {
        idQuote: quote?.idQuote,
        idServiceOrder,
        totalAmount: Number(pedido.valor) || 0,
        status: statusQuoteParaBanco[pedido.status ?? "pendente"] ?? "PENDING",
    };
    await requisitar("quotes", { metodo: "POST", parametros: quoteParams });
    return { ...pedido, id: idServiceOrder, idVehicle, idClient, idMechanic: mechanic.idMechanic };
}

export async function salvarPedido(pedido) {
    return salvarOrdemBanco(pedido);
}

export async function registrarPagamento(idServiceOrder, paymentMethod) {
    const quote = await obterQuote(idServiceOrder);
    if (!quote) throw new Error("Esta ordem ainda não possui orçamento.");
    return requisitar("payments", {
        metodo: "POST",
        parametros: {
            idQuote: quote.idQuote,
            amount: quote.totalAmount,
            paymentMethod,
        },
    });
}

export async function excluirPedido() {
    throw new Error("Ordens de serviço são preservadas para manter o histórico.");
}
