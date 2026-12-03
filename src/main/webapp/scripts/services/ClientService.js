
const API_URL = `${window.location.pathname.substring(0, window.location.pathname.indexOf("/", 1))}/clients`;

export async function listarClientes() {
    const response = await fetch(API_URL, {
        credentials: "include"
    });

    if (!response.ok) {
        throw new Error("Failed to retrieve clients.");
    }

    const dados = await response.json();

    return dados.map((cliente) => ({
        id: cliente.idClient,
        nome: cliente.name,
        cpf: cliente.cpf,
        telefone: cliente.telephone,
        email: cliente.email
    }));
}

export async function salvarCliente(cliente) {
    const dados = new URLSearchParams();

    if (cliente.id) {
        dados.append("idClient", cliente.id);
    }

    dados.append("name", cliente.nome ?? "");
    dados.append("telephone", cliente.telefone ?? "");
    dados.append("email", cliente.email ?? "");
    dados.append("cpf", cliente.cpf ?? "");

    const response = await fetch(API_URL, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: dados.toString()
    });

    if (!response.ok) {
        throw new Error("Failed to save client.");
    }

    return await response.json();
}

export async function excluirCliente(id) {
    throw new Error("Client deletion is not available yet.");
}
