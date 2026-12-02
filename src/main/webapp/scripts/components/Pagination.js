import { criar, icone } from "../utils/Dom.js";

export function paginar(lista, pagina, porPagina) {
    const totalPaginas = Math.max(1, Math.ceil(lista.length / porPagina));
    const atual = Math.min(Math.max(1, pagina), totalPaginas);
    const inicio = (atual - 1) * porPagina;
    const fim = Math.min(inicio + porPagina, lista.length);

    return {
        itens: lista.slice(inicio, fim),
        pagina: atual,
        totalPaginas,
        inicio,
        fim,
        total: lista.length,
    };
}

export function textoResumo(resultado, singular, plural) {
    if (resultado.total === 0) return `Mostrando 0 ${plural}`;

    const unidade = resultado.total === 1 ? singular : plural;
    return `Mostrando ${resultado.inicio + 1}–${resultado.fim} de ${resultado.total} ${unidade}`;
}

function botaoSeta(rotulo, nomeIcone, desabilitado, aoClicar) {
    const botao = criar("button", { type: "button", "aria-label": rotulo, aoClicar }, icone(nomeIcone));
    botao.disabled = desabilitado;
    return botao;
}

export function desenharPaginacao(container, resultado, aoMudar) {
    const { pagina, totalPaginas } = resultado;
    const numeros = [];

    for (let numero = 1; numero <= totalPaginas; numero++) {
        const selecionado = numero === pagina;
        const botao = criar("button", {
            type: "button",
            class: selecionado ? "page selected" : "page",
            texto: String(numero),
            aoClicar: () => aoMudar(numero),
        });

        if (selecionado) botao.setAttribute("aria-current", "page");
        numeros.push(botao);
    }

    container.replaceChildren(
        botaoSeta("Página anterior", "chevron-left", pagina <= 1, () => aoMudar(pagina - 1)),
        ...numeros,
        botaoSeta("Próxima página", "chevron-right", pagina >= totalPaginas, () => aoMudar(pagina + 1)),
    );
}
