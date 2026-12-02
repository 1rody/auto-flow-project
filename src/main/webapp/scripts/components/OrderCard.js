import { criar, icone } from "../utils/Dom.js";
import { moeda } from "../utils/Format.js";

function cabecalho(pedido) {
    return criar("div", { class: "flex items-start justify-between" },
        criar("div", { class: "flex flex-col" },
            criar("small", { class: "muted", texto: `id:${pedido.id}` }),
            criar("strong", { class: "font-krona-one text-lg", texto: pedido.cliente }),
            criar("small", { class: "muted", texto: pedido.veiculo }),
        ),
        criar("div", { class: "flex flex-col items-end" },
            criar("small", { class: "muted", texto: "VALOR ESTIMADO" }),
            criar("strong", { class: "font-krona-one text-lg", texto: moeda(pedido.valor) }),
        ),
    );
}

export function criarCartaoAprovacao(pedido, { aoAprovar, aoRecusar, aoEditar }) {
    return criar("article", { class: "order-card flex flex-col gap-4 p-4 rounded-2xl" },
        cabecalho(pedido),
        criar("div", { class: "flex gap-2" },
            criar("button", { type: "button", class: "btn-primary font-krona-one text-sm", texto: "APROVAR", aoClicar: () => aoAprovar(pedido) }),
            criar("button", { type: "button", class: "btn-primary font-krona-one text-sm", texto: "RECUSAR", aoClicar: () => aoRecusar(pedido) }),
            criar("button", { type: "button", class: "btn-outline flex items-center gap-2 font-krona-one text-sm", aoClicar: () => aoEditar(pedido) },
                icone("pencil"), "EDITAR",
            ),
        ),
    );
}

export function criarCartaoConclusao(pedido, { aoConcluir }) {
    const idCampo = `finish-description-${pedido.id}`;

    const campo = criar("input", { type: "text", id: idCampo, name: idCampo, placeholder: " " });

    return criar("article", { class: "order-card flex flex-col gap-4 p-4 rounded-2xl" },
        cabecalho(pedido),
        criar("div", { class: "flex items-center gap-2" },
            criar("fieldset", { class: "field finish-field" },
                campo,
                criar("label", { for: idCampo, texto: "Descrição" }),
            ),
            criar("button", { type: "button", class: "btn-primary font-krona-one text-sm", texto: "CONCLUIR", aoClicar: () => aoConcluir(pedido, campo.value.trim()) }),
        ),
    );
}
