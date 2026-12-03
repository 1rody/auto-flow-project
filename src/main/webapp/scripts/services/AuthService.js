import { gravarObjeto, lerObjeto } from "../utils/Store.js";

const urlLogin = new URL("../../login", import.meta.url);
const chaveUltimoLogin = "autoflow-ultimo-login";

export async function entrar(email, senha) {
    const resposta = await fetch(urlLogin, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ email, password: senha }),
    });

    if (resposta.status === 401) return { ok: false, motivo: "credenciais" };
    if (!resposta.ok) return { ok: false, motivo: "servidor" };

    const agora = new Date().toISOString();
    const anterior = lerObjeto(chaveUltimoLogin, { data: agora }).data;

    gravarObjeto(chaveUltimoLogin, { data: agora });
    try {
        sessionStorage.setItem("autoflow-usuario", JSON.stringify({ nome: email, ultimoLogin: anterior }));
    } catch {}

    return { ok: true };
}
