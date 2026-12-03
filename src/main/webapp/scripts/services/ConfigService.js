
import { gravarObjeto, lerObjeto } from "../utils/Store.js";

const chave = "autoflow-configuracao";

const seed = {
    oficina: {
        nome: "",
        cnpj: "",
        endereco: "",
        telefone: "",
    },
    notificacoes: [
        { chave: "novos-pedidos", texto: "Notificações de novos pedidos", ativo: true },
        { chave: "estoque-baixo", texto: "Avisos de estoque em baixa", ativo: true },
        { chave: "manutencao", texto: "Lembretes de manutenção de veículos", ativo: false },
        { chave: "documentos", texto: "Alertas de vencimento de documentos", ativo: true },
    ],
    sobre: {
        subtitulo: "Sistema de gerenciamento de oficina mecânica.",
        versao: "1.0.0",
        paragrafos: [],
    },
};

export async function buscarConfiguracao() {
    return lerObjeto(chave, seed);
}

export async function salvarConfiguracao(configuracao) {
    gravarObjeto(chave, configuracao);
    return configuracao;
}
