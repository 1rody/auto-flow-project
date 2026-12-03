import { requisitar } from "./Api.js";

export async function alterarSenha(senhaAtual, novaSenha) {
    await requisitar("change-password", {
        metodo: "POST",
        parametros: { currentPassword: senhaAtual, newPassword: novaSenha },
    });
}

export async function alterarEmail(senhaAtual, novoEmail) {
    await requisitar("change-email", {
        metodo: "POST",
        parametros: { currentPassword: senhaAtual, newEmail: novoEmail },
    });
}
