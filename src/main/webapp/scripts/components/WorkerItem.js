import { criar, icone } from "../utils/Dom.js";

export function criarItemFuncionario(funcionario, nomeCargo, { aoEditar, aoExcluir }) {
    const estado = funcionario.ativo
        ? { texto: "Ativo", classe: "badge-success" }
        : { texto: "Inativo", classe: "badge-warning" };

    return criar("article", { class: "worker flex items-center gap-4 py-4" },
        criar("span", { class: "avatar flex items-center justify-center rounded-full" }, icone("user")),
        criar("div", { class: "flex flex-col w-full" },
            criar("strong", { class: "font-krona-one text-base", texto: funcionario.nome }),
            criar("span", { class: "muted", texto: nomeCargo }),
        ),
        criar("span", { class: `badge ${estado.classe} inline-block rounded-full p-1 px-3`, texto: estado.texto }),
        criar("button", { type: "button", class: "icon-btn flex items-center justify-center", "aria-label": "Editar", aoClicar: () => aoEditar(funcionario) }, icone("pencil")),
        criar("button", { type: "button", class: "icon-btn flex items-center justify-center", "aria-label": "Excluir", aoClicar: () => aoExcluir(funcionario) }, icone("trash")),
    );
}
