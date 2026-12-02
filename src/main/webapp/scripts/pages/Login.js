import { entrar } from "../services/AuthService.js";
import { criar } from "../utils/Dom.js";

const formulario = document.querySelector(".login-form");
const botao = formulario.querySelector('button[type="submit"]');
const aviso = criar("p", { role: "status", class: "text-sm mt-4" });

formulario.append(aviso);

const mensagens = {
    credenciais: "Email ou senha inválidos.",
    servidor: "Não foi possível falar com o servidor.",
};

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    aviso.textContent = "";
    botao.disabled = true;

    try {
        const resultado = await entrar(
            formulario.elements.namedItem("email").value.trim(),
            formulario.elements.namedItem("password").value,
        );

        if (resultado.ok) {
            window.location.href = "./pages/Dashboard.html";
            return;
        }

        aviso.textContent = mensagens[resultado.motivo];
    } catch {
        aviso.textContent = mensagens.servidor;
    }

    botao.disabled = false;
});
