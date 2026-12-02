export function criarRepositorio(chave, seed) {
    function ler() {
        try {
            const dados = JSON.parse(localStorage.getItem(chave));
            if (Array.isArray(dados)) return dados;
        } catch {}

        return structuredClone(seed);
    }

    function gravar(lista) {
        try {
            localStorage.setItem(chave, JSON.stringify(lista));
        } catch {}
    }

    return {
        async listar() {
            return ler();
        },

        async salvar(item) {
            const lista = ler();
            const posicao = lista.findIndex((atual) => atual.id === item.id);

            if (posicao >= 0) {
                lista[posicao] = item;
            } else {
                item.id = Math.max(0, ...lista.map((atual) => atual.id)) + 1;
                lista.unshift(item);
            }

            gravar(lista);
            return item;
        },

        async excluir(id) {
            gravar(ler().filter((item) => item.id !== id));
        },
    };
}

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
