const raiz = new URL("../../", import.meta.url);
const paginaLogin = new URL("index.html", raiz);

export class ErroApi extends Error {
    constructor(status, mensagem) {
        super(mensagem);
        this.status = status;
    }
}

function montarCorpo(parametros) {
    const corpo = new URLSearchParams();

    for (const [nome, valor] of Object.entries(parametros)) {
        if (valor !== undefined && valor !== null && valor !== "") {
            corpo.set(nome, valor);
        }
    }

    return corpo;
}

const mensagens = {
    400: "Dados inválidos. Confira os campos e tente novamente.",
    403: "Senha atual incorreta.",
    404: "Registro não encontrado.",
    409: "Já existe um registro com esses dados (CPF ou email).",
};

const mensagemConflitoExclusao = "Este registro está em uso e não pode ser excluído.";

export async function requisitar(caminho, { metodo = "GET", parametros } = {}) {
    const opcoes = { method: metodo, credentials: "include" };

    if (parametros) {
        opcoes.headers = { "Content-Type": "application/x-www-form-urlencoded" };
        opcoes.body = montarCorpo(parametros);
    }

    let resposta;

    try {
        resposta = await fetch(new URL(caminho, raiz), opcoes);
    } catch {
        throw new ErroApi(0, "Não foi possível falar com o servidor.");
    }

    if (resposta.status === 401) {
        window.location.href = paginaLogin.href;
        throw new ErroApi(401, "Sessão expirada. Entre novamente.");
    }

    if (!resposta.ok) {
        throw new ErroApi(
            resposta.status,
            resposta.status === 409 && metodo === "DELETE"
                ? mensagemConflitoExclusao
                : mensagens[resposta.status] ?? "O servidor não conseguiu concluir a operação.",
        );
    }

    const tipo = resposta.headers.get("content-type") ?? "";
    return tipo.includes("json") ? resposta.json() : null;
}
