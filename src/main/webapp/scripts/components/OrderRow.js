import { criar } from "../utils/Dom.js";
import { data, moeda } from "../utils/Format.js";

export const rotulosStatus = {
    OPEN: "Aguardando aprovação",
    IN_PROGRESS: "Em Andamento",
    COMPLETED: "Concluído",
    CANCELLED: "Recusado",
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
        criar("td", { texto: pedido.descricao }),
        criar("td", { texto: rotulosStatus[pedido.status] }),
        criar("td", { texto: data(pedido.abertura) }),
    );
}

export function criarLinhaHistorico(pedido) {
    return criar("tr", {},
        criar("td", { texto: `#${pedido.id}` }),
        criar("td", { texto: pedido.cliente }),
        celulaVeiculo(pedido),
        criar("td", { texto: moeda(pedido.valor) }),
        criar("td", { texto: rotulosStatus[pedido.status] }),
        criar("td", { texto: data(pedido.abertura) }),
    );
}
