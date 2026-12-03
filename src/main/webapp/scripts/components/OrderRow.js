import { criar } from "../utils/Dom.js";
import { data, moeda } from "../utils/Format.js";
import { registrarPagamento } from "../services/OrderService.js";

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

function celulaPagamento(pedido) {
    if (pedido.status !== "finalizado") return criar("td", { texto: "—" });
    if (pedido.pago) return criar("td", { texto: "Pago" });
    if (!(Number(pedido.valor) > 0)) return criar("td", { texto: "Sem valor" });

    const metodo = criar("select", { class: "text-sm", "aria-label": "Forma de pagamento" },
        criar("option", { value: "PIX", texto: "PIX" }),
        criar("option", { value: "CASH", texto: "Dinheiro" }),
        criar("option", { value: "CREDIT_CARD", texto: "Crédito" }),
        criar("option", { value: "DEBIT_CARD", texto: "Débito" }),
        criar("option", { value: "BANK_TRANSFER", texto: "Transferência" }),
    );
    const botao = criar("button", {
        type: "button",
        class: "btn-outline text-xs",
        texto: "Receber",
        aoClicar: async () => {
            botao.disabled = true;
            try {
                await registrarPagamento(pedido.id, metodo.value);
                window.location.reload();
            } catch (erro) {
                window.alert(erro.message);
                botao.disabled = false;
            }
        },
    });
    return criar("td", { class: "flex items-center gap-2" }, metodo, botao);
}

export function criarLinhaHistorico(pedido) {
    return criar("tr", {},
        criar("td", { texto: `#${pedido.id}` }),
        criar("td", { texto: pedido.cliente }),
        celulaVeiculo(pedido),
        criar("td", { texto: moeda(pedido.valor) }),
        criar("td", { texto: rotulosStatus[pedido.status] }),
        criar("td", { texto: data(pedido.data) }),
        celulaPagamento(pedido),
    );
}
