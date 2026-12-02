const pastaIcones = new URL("../../assets/icons/", import.meta.url);

export function criar(tag, atributos = {}, ...filhos) {
    const elemento = document.createElement(tag);

    for (const [nome, valor] of Object.entries(atributos)) {
        if (nome === "texto") {
            elemento.textContent = valor;
        } else if (nome === "aoClicar") {
            elemento.addEventListener("click", valor);
        } else {
            elemento.setAttribute(nome, valor);
        }
    }

    elemento.append(...filhos);
    return elemento;
}

export function icone(nome, classe = "invert-dark") {
    return criar("img", {
        src: new URL(`${nome}.svg`, pastaIcones).href,
        alt: "",
        class: classe,
    });
}

export function preencher(raiz, valores) {
    for (const [campo, valor] of Object.entries(valores)) {
        const alvo = raiz.querySelector(`[data-field="${campo}"]`);
        if (alvo) alvo.textContent = valor;
    }
}
