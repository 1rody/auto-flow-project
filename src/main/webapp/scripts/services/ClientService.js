import { requisitar } from "./Api.js";

function paraInterface(cliente) {
    return {
        id: cliente.idClient,
        nome: cliente.name,
        telefone: cliente.telephone,
        email: cliente.email,
        cpf: cliente.cpf,
    };
}

export async function listarClientes() {
    const clientes = await requisitar("clients");
    return clientes.map(paraInterface);
}

export async function excluirCliente(id) {
    await requisitar(`clients?idClient=${id}`, { metodo: "DELETE" });
}

export async function salvarCliente(cliente) {
    await requisitar("clients", {
        metodo: "POST",
        parametros: {
            idClient: cliente.id,
            name: cliente.nome,
            telephone: cliente.telefone,
            email: cliente.email,
            cpf: cliente.cpf,
        },
    });
}
