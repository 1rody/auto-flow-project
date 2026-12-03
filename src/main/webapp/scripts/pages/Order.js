import { preencherSidebar } from "../components/Sidebar.js";
import { criarCartaoAprovacao, criarCartaoConclusao } from "../components/OrderCard.js";
import { criarLinhaHistorico } from "../components/OrderRow.js";
import { listarPedidos, salvarPedido } from "../services/OrderService.js";
import { requisitar } from "../services/Api.js";
import { criar, preencher } from "../utils/Dom.js";
import { hoje } from "../utils/Format.js";

const formulario = document.querySelector(".order-form");
const titulo = formulario.querySelector("h1");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const campo = (nome) => formulario.elements.namedItem(nome);

let pedidos = [];
let emEdicao = null;

function mostrar(container, lista, criarCartao, acoes) {
    if (lista.length === 0) {
        container.replaceChildren(criar("p", { class: "muted text-center", texto: "Nenhum pedido." }));
        return;
    }

    container.replaceChildren(...lista.map((pedido) => criarCartao(pedido, acoes)));
}

function desenhar() {
    mostrar(
        document.querySelector("#orders-pending"),
        pedidos.filter((pedido) => pedido.status === "pendente"),
        criarCartaoAprovacao,
        {
            aoAprovar: (pedido) => mudarStatus(pedido, "aprovado"),
            aoRecusar: (pedido) => mudarStatus(pedido, "recusado"),
            aoEditar: iniciarEdicao,
        },
    );
    mostrar(
        document.querySelector("#orders-approved"),
        pedidos.filter((pedido) => ["aprovado", "andamento"].includes(pedido.status)),
        criarCartaoConclusao,
        { aoConcluir: concluir },
    );

    const historico = pedidos
        .filter((pedido) => ["finalizado", "recusado"].includes(pedido.status))
        .sort((a, b) => b.id - a.id)
        .slice(0, 5);

    document.querySelector("#order-history").replaceChildren(...historico.map(criarLinhaHistorico));
}

async function recarregar() {
    pedidos = await listarPedidos();
    desenhar();
}

async function mudarStatus(pedido, status, extras = {}) {
    try {
        await salvarPedido({ ...pedido, status, ...extras });
        await recarregar();
    } catch (erro) {
        window.alert(erro.message);
    }
}

function concluir(pedido, descricao) {
    const servico = descricao ? `${pedido.servico}\nConclusão: ${descricao}` : pedido.servico;
    return mudarStatus(pedido, "finalizado", { servico });
}

function sairDaEdicao() {
    emEdicao = null;
    formulario.reset();
    titulo.textContent = "Novo orçamento";
    botaoSalvar.textContent = "REGISTRAR PEDIDO";
    const mecanico = campo("order-mechanic");
    if (mecanico.options.length > 1) mecanico.selectedIndex = 1;
}

function iniciarEdicao(pedido) {
    emEdicao = pedido;
    titulo.textContent = `Editar orçamento #${pedido.id}`;
    botaoSalvar.textContent = "SALVAR ALTERAÇÕES";

    campo("client-name").value = pedido.cliente;
    campo("client-email").value = pedido.email ?? "";
    campo("client-phone").value = pedido.telefone ?? "";
    campo("vehicle-model").value = pedido.modelo ?? pedido.veiculo;
    campo("vehicle-brand").value = pedido.marca ?? "";
    campo("vehicle-plate").value = pedido.placa ?? "";
    campo("vehicle-year").value = pedido.ano ?? "";
    campo("vehicle-type").value = pedido.tipo ?? "CAR";
    campo("order-mechanic").value = String(pedido.idMechanic ?? "");
    campo("order-deadline").value = pedido.prazo ?? "";
    campo("order-value").value = pedido.valor;
    campo("order-parts").value = pedido.pecas ?? "";
    campo("order-description").value = pedido.servico ?? "";

    formulario.scrollIntoView({ behavior: "smooth" });
    campo("client-name").focus();
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const modelo = campo("vehicle-model").value.trim();
    const marca = campo("vehicle-brand").value.trim();
    const valor = Number(campo("order-value").value);

    const dados = {
        cliente: campo("client-name").value.trim(),
        email: campo("client-email").value.trim(),
        telefone: campo("client-phone").value.trim(),
        modelo,
        marca,
        veiculo: [marca, modelo].filter(Boolean).join(" "),
        placa: campo("vehicle-plate").value.trim(),
        ano: campo("vehicle-year").value,
        tipo: campo("vehicle-type").value,
        idMechanic: Number(campo("order-mechanic").value),
        prazo: campo("order-deadline").value.trim(),
        pecas: campo("order-parts").value.trim(),
        servico: campo("order-description").value.trim() || "Orçamento",
        valor: Number.isFinite(valor) ? valor : 0,
    };

    try {
        if (emEdicao) {
            await salvarPedido({ ...emEdicao, ...dados });
        } else {
            await salvarPedido({
                ...dados,
                status: "pendente",
                data: new Date().toLocaleDateString("sv-SE"),
            });
        }
        sairDaEdicao();
        await recarregar();
    } catch (erro) {
        window.alert(erro.message);
    }
});

async function iniciar() {
    preencher(document, { date: hoje() });
    const select = campo("order-mechanic");
    try {
        const mechanics = await requisitar("mechanics");
        select.append(...mechanics.map((mechanic) => criar("option", {
            value: String(mechanic.idMechanic),
            texto: mechanic.name,
        })));
        if (mechanics.length) select.value = String(mechanics[0].idMechanic);
        await recarregar();
    } catch (erro) {
        window.alert(erro.message);
    }
}

preencherSidebar();
iniciar();
