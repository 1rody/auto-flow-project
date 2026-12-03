import { requisitar } from "./Api.js";

export async function buscarUsuario() {
    const sessao = await requisitar("me");
    let ultimoLogin = null;

    try {
        ultimoLogin = JSON.parse(sessionStorage.getItem("autoflow-usuario"))?.ultimoLogin ?? null;
    } catch {}

    return { nome: sessao.email, ultimoLogin };
}
