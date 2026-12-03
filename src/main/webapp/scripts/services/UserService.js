export async function buscarUsuario() {
    try {
        const usuario = JSON.parse(sessionStorage.getItem("autoflow-usuario"));
        if (usuario?.nome) return usuario;
    } catch {}

    return null;
}
