import { criar, icone } from "../utils/Dom.js";

export function criarLinhaCliente(cliente, { aoEditar, aoExcluir }) {
    return criar("tr", {},
        criar("td", { texto: cliente.nome }),
        criar("td", { texto: cliente.cpf }),
        criar("td", { texto: cliente.telefone }),
        criar("td", {},
            criar("div", { class: "flex items-center gap-2" },
                criar("button", { type: "button", class: "icon-btn flex items-center justify-center", "aria-label": "Editar", aoClicar: () => aoEditar(cliente) }, icone("pencil")),
                criar("button", { type: "button", class: "icon-btn flex items-center justify-center", "aria-label": "Excluir", aoClicar: () => aoExcluir(cliente) }, icone("trash")),
            ),
        ),
    );
}
