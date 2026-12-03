import { buscarUsuario } from "../services/UserService.js";
import { preencher } from "../utils/Dom.js";
import { diaMes } from "../utils/Format.js";

const urlLogout = new URL("../../logout", import.meta.url);
const urlLogin = new URL("../../index.html", import.meta.url);

async function sair() {
    try {
        await fetch(urlLogout, { method: "POST", credentials: "include" });
    } catch {}

    try {
        sessionStorage.removeItem("autoflow-usuario");
    } catch {}

    window.location.href = urlLogin.href;
}

export async function preencherSidebar() {
    const sidebar = document.querySelector("#sidebar");
    if (!sidebar) return;

    sidebar.querySelector('button[type="button"]')?.addEventListener("click", sair);

    try {
        const usuario = await buscarUsuario();

        preencher(sidebar, {
            username: usuario.nome,
            "last-login": usuario.ultimoLogin ? `Último login ${diaMes(usuario.ultimoLogin)}` : "",
        });
    } catch {}
}
