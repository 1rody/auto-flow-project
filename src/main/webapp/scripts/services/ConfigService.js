import { gravarObjeto, lerObjeto } from "../utils/Store.js";

const chave = "autoflow-configuracao";

const seed = {
    oficina: {
        nome: "Auto Flow Oficina",
        cnpj: "12.345.678/0001-90",
        endereco: "Av. Exemplo, 123 - Salvador, BA",
        telefone: "(71) 98765-4321",
    },
    notificacoes: [
        { chave: "novos-pedidos", texto: "Notificações de novos pedidos", ativo: true },
        { chave: "estoque-baixo", texto: "Avisos de estoque em baixa", ativo: true },
        { chave: "manutencao", texto: "Lembretes de manutenção de veículos", ativo: false },
        { chave: "documentos", texto: "Alertas de vencimento de documentos", ativo: true },
    ],
    sobre: {
        subtitulo: "Lorem ipsum dolor sit amet.",
        versao: "1.0.0",
        paragrafos: [
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        ],
    },
};

export async function buscarConfiguracao() {
    return lerObjeto(chave, seed);
}

export async function salvarConfiguracao(configuracao) {
    gravarObjeto(chave, configuracao);
    return configuracao;
}
