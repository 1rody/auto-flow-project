import { criar, icone } from "../utils/Dom.js";
import { moeda } from "../utils/Format.js";

function situacao(quantidade) {
    if (quantidade === 0) return { texto: "Sem estoque", classe: "badge-warning" };
    if (quantidade < 5) return { texto: "Estoque baixo", classe: "badge-warning" };
    return { texto: "Em estoque", classe: "badge-success" };
}

export function criarLinhaPeca(peca, nomeCategoria, { aoEditar, aoExcluir }) {
    const estado = situacao(peca.quantidade);

    return criar("tr", {},
        criar("td", {}, criar("span", { class: "part-image flex items-center justify-center rounded-lg" }, icone("Package"))),
        criar("td", { texto: peca.nome }),
        criar("td", { texto: nomeCategoria }),
        criar("td", { texto: String(peca.quantidade) }),
        criar("td", { texto: moeda(peca.preco) }),
        criar("td", {}, criar("span", { class: `badge ${estado.classe} inline-block rounded-full p-1 px-3`, texto: estado.texto })),
        criar("td", {},
            criar("div", { class: "flex items-center gap-2" },
                criar("button", { type: "button", class: "icon-btn flex items-center justify-center", "aria-label": "Editar", aoClicar: () => aoEditar(peca) }, icone("pencil")),
                criar("button", { type: "button", class: "icon-btn flex items-center justify-center", "aria-label": "Excluir", aoClicar: () => aoExcluir(peca) }, icone("trash")),
            ),
        ),
    );
}
