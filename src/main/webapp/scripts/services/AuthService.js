const urlLogin = window.location.origin + "/AutoFlow-1.0-SNAPSHOT/login";

export async function entrar(email, senha) {
    const resposta = await fetch(urlLogin, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ email, password: senha }),
    });

    if (resposta.status === 401) return { ok: false, motivo: "credenciais" };
    if (!resposta.ok) return { ok: false, motivo: "servidor" };

    return { ok: true };
}
