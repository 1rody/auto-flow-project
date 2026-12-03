import { criar, icone } from "../utils/Dom.js";

export function criarLinhaCliente(cliente, { aoEditar }) {
    return criar("tr", {},
        criar("td", { texto: cliente.nome }),
        criar("td", { texto: cliente.cpf }),
        criar("td", { texto: cliente.telefone }),
        criar("td", {},
            criar("div", { class: "flex items-center gap-2" },
                criar("button", { type: "button", class: "icon-btn flex items-center justify-center", "aria-label": "Editar", aoClicar: () => aoEditar(cliente) }, icone("pencil")),
                criar("button", { type: "button", class: "icon-btn flex items-center justify-center", "aria-label": "Excluir", title: "Exclusão ainda não disponível no servidor", disabled: "" }, icone("trash")),
            ),
        ),
    );
}
