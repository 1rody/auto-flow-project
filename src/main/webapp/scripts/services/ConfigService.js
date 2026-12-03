import { requisitar } from "./Api.js";

const notificacoes = [
    { chave: "novos-pedidos", texto: "Notificações de novos pedidos", padrao: true },
    { chave: "estoque-baixo", texto: "Avisos de estoque em baixa", padrao: true },
    { chave: "manutencao", texto: "Lembretes de manutenção de veículos", padrao: false },
    { chave: "documentos", texto: "Alertas de vencimento de documentos", padrao: true },
];

const sobre = {
    subtitulo: "Lorem ipsum dolor sit amet.",
    versao: "1.0.0",
    paragrafos: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    ],
};

export async function buscarConfiguracao() {
    const salvas = await requisitar("settings");

    return {
        oficina: {
            nome: salvas["workshop.name"] ?? "",
            cnpj: salvas["workshop.cnpj"] ?? "",
            endereco: salvas["workshop.address"] ?? "",
            telefone: salvas["workshop.telephone"] ?? "",
        },
        notificacoes: notificacoes.map((item) => ({
            chave: item.chave,
            texto: item.texto,
            ativo: salvas[`notification.${item.chave}`] === undefined
                ? item.padrao
                : salvas[`notification.${item.chave}`] === "true",
        })),
        sobre,
    };
}

export async function salvarConfiguracao(configuracao) {
    const parametros = {
        "workshop.name": configuracao.oficina.nome,
        "workshop.cnpj": configuracao.oficina.cnpj,
        "workshop.address": configuracao.oficina.endereco,
        "workshop.telephone": configuracao.oficina.telefone,
    };

    for (const item of configuracao.notificacoes) {
        parametros[`notification.${item.chave}`] = String(item.ativo);
    }

    await requisitar("settings", { metodo: "POST", parametros });
}
