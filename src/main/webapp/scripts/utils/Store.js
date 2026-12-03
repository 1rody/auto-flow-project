export function lerObjeto(chave, seed) {
    try {
        const dados = JSON.parse(localStorage.getItem(chave));
        if (dados && typeof dados === "object") return dados;
    } catch {}

    return structuredClone(seed);
}

export function gravarObjeto(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor));
    } catch {}
}
