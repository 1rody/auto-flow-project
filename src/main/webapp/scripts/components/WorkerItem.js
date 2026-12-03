import { criar, icone } from "../utils/Dom.js";

export function criarItemFuncionario(funcionario, { aoEditar, aoExcluir }) {
    return criar("article", { class: "worker flex items-center gap-4 py-4" },
        criar("span", { class: "avatar flex items-center justify-center rounded-full" }, icone("user")),
        criar("div", { class: "flex flex-col w-full" },
            criar("strong", { class: "font-krona-one text-base", texto: funcionario.nome }),
            criar("span", { class: "muted", texto: funcionario.especialidade }),
        ),
        criar("button", { type: "button", class: "icon-btn flex items-center justify-center", "aria-label": "Editar", aoClicar: () => aoEditar(funcionario) }, icone("pencil")),
        criar("button", { type: "button", class: "icon-btn flex items-center justify-center", "aria-label": "Excluir", aoClicar: () => aoExcluir(funcionario) }, icone("trash")),
    );
}
