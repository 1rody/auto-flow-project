import { criar } from "../utils/Dom.js";
import { data, moeda } from "../utils/Format.js";

export const rotulosStatus = {
    pendente: "Aguardando aprovação",
    aprovado: "Aprovado",
    andamento: "Em Andamento",
    finalizado: "Concluído",
    recusado: "Recusado",
};

function celulaVeiculo(pedido) {
    return criar("td", { texto: pedido.veiculo },
        criar("small", { texto: `PLACA: ${pedido.placa}` }),
    );
}

export function criarLinhaDashboard(pedido) {
    return criar("tr", {},
        criar("td", { texto: `#${pedido.id}` }),
        criar("td", { texto: pedido.cliente }),
        celulaVeiculo(pedido),
        criar("td", { texto: pedido.servico }),
        criar("td", { texto: rotulosStatus[pedido.status] }),
        criar("td", { texto: data(pedido.data) }),
    );
}

export function criarLinhaHistorico(pedido) {
    return criar("tr", {},
        criar("td", { texto: `#${pedido.id}` }),
        criar("td", { texto: pedido.cliente }),
        celulaVeiculo(pedido),
        criar("td", { texto: moeda(pedido.valor) }),
        criar("td", { texto: rotulosStatus[pedido.status] }),
        criar("td", { texto: data(pedido.data) }),
    );
}
