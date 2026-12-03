import { criar } from "../utils/Dom.js";

export function desenharGrafico(area, valores, titulo) {
    if (!area) return;

    const tela = criar("canvas", {
        width: "420",
        height: "112",
        style: "display:block;width:100%;height:100%",
        role: "img",
        "aria-label": titulo,
    });
    const contexto = tela.getContext("2d");
    if (!contexto) return;

    const base = tela.height - 7;
    const maior = Math.max(...valores) || 1;
    const passo = (tela.width - 14) / (valores.length - 1);
    const pontos = valores.map((valor, indice) => [
        7 + indice * passo,
        base - (valor / maior) * (base - 12),
    ]);

    const tinta = getComputedStyle(area).color;
    contexto.strokeStyle = tinta;
    contexto.fillStyle = tinta;
    contexto.lineWidth = 2;
    contexto.lineJoin = "round";

    contexto.beginPath();
    contexto.moveTo(...pontos[0]);
    for (const ponto of pontos.slice(1)) contexto.lineTo(...ponto);
    contexto.stroke();

    contexto.lineTo(pontos.at(-1)[0], base);
    contexto.lineTo(pontos[0][0], base);
    contexto.closePath();
    contexto.globalAlpha = 0.17;
    contexto.fill();

    area.replaceChildren(tela);
}
