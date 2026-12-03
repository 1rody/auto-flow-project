const formatoMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
});
const formatoNumero = new Intl.NumberFormat("pt-BR");

export const moeda = (valor) => formatoMoeda.format(valor);

export const numero = (valor) => formatoNumero.format(valor);

export const data = (iso) =>
    new Date(iso.length === 10 ? `${iso}T00:00:00` : iso).toLocaleDateString("pt-BR");

export const diaMes = (iso) =>
    new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });

export const hoje = () => new Date().toLocaleDateString("pt-BR");

export const tendencia = (percentual) =>
    `${percentual >= 0 ? "↑ +" : "↓ "}${percentual}%`;

export const normalizar = (texto) =>
    texto
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .trim();
