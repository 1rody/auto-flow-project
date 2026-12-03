import { preencherSidebar } from "../components/Sidebar.js";
import { criarCartaoAprovacao, criarCartaoConclusao } from "../components/OrderCard.js";
import { criarLinhaHistorico } from "../components/OrderRow.js";
import { listarClientes } from "../services/ClientService.js";
import { listarFuncionarios } from "../services/WorkerService.js";
import { garantirVeiculo } from "../services/VehicleService.js";
import { agora, listarPedidos, salvarPedido } from "../services/OrderService.js";
import { criar, preencher } from "../utils/Dom.js";
import { hoje } from "../utils/Format.js";

const formulario = document.querySelector(".order-form");
const titulo = formulario.querySelector("h1");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const campo = (nome) => formulario.elements.namedItem(nome);
const camposVeiculo = formulario.querySelectorAll("[data-vehicle]");
const aviso = criar("p", { role: "status", class: "text-sm" });

formulario.append(aviso);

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
        pedidos.filter((pedido) => pedido.status === "OPEN"),
        criarCartaoAprovacao,
        {
            aoAprovar: (pedido) => mudarStatus(pedido, "IN_PROGRESS"),
            aoRecusar: (pedido) => mudarStatus(pedido, "CANCELLED"),
            aoEditar: iniciarEdicao,
        },
    );
    mostrar(
        document.querySelector("#orders-approved"),
        pedidos.filter((pedido) => pedido.status === "IN_PROGRESS"),
        criarCartaoConclusao,
        { aoConcluir: concluir },
    );

    const historico = pedidos
        .filter((pedido) => ["COMPLETED", "CANCELLED"].includes(pedido.status))
        .sort((a, b) => b.id - a.id)
        .slice(0, 5);

    document.querySelector("#order-history").replaceChildren(...historico.map(criarLinhaHistorico));
}

async function recarregar() {
    try {
        pedidos = await listarPedidos();
        desenhar();
    } catch (erro) {
        aviso.textContent = erro.message;
    }
}

async function mudarStatus(pedido, status, extras = {}) {
    aviso.textContent = "";

    try {
        await salvarPedido({ ...pedido, status, ...extras });
        await recarregar();
    } catch (erro) {
        aviso.textContent = erro.message;
    }
}

function concluir(pedido, observacao) {
    return mudarStatus(pedido, "COMPLETED", {
        conclusao: agora(),
        descricao: observacao ? `${pedido.descricao} | Conclusão: ${observacao}` : pedido.descricao,
    });
}

function sairDaEdicao() {
    emEdicao = null;
    formulario.reset();
    for (const item of camposVeiculo) item.disabled = false;
    campo("order-client").disabled = false;
    titulo.textContent = "Novo orçamento";
    botaoSalvar.textContent = "REGISTRAR PEDIDO";
}

function iniciarEdicao(pedido) {
    emEdicao = pedido;
    aviso.textContent = "";
    titulo.textContent = `Editar orçamento #${pedido.id}`;
    botaoSalvar.textContent = "SALVAR ALTERAÇÕES";

    campo("order-client").value = String(pedido.idCliente);
    campo("order-client").disabled = true;
    for (const item of camposVeiculo) item.disabled = true;

    campo("order-mechanic").value = String(pedido.idMecanico);
    campo("order-description").value = pedido.descricao ?? "";

    formulario.scrollIntoView({ behavior: "smooth" });
    campo("order-description").focus();
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    aviso.textContent = "";
    botaoSalvar.disabled = true;

    try {
        const dados = {
            idMecanico: Number(campo("order-mechanic").value),
            descricao: campo("order-description").value.trim(),
        };

        if (emEdicao) {
            await salvarPedido({ ...emEdicao, ...dados });
        } else {
            const idVeiculo = await garantirVeiculo({
                idCliente: Number(campo("order-client").value),
                placa: campo("vehicle-plate").value.trim(),
                modelo: campo("vehicle-model").value.trim(),
                marca: campo("vehicle-brand").value.trim(),
                ano: campo("vehicle-year").value,
                tipo: campo("vehicle-type").value,
            });

            await salvarPedido({ ...dados, idVeiculo, status: "OPEN" });
        }

        sairDaEdicao();
        await recarregar();
    } catch (erro) {
        aviso.textContent = erro.message;
    }

    botaoSalvar.disabled = false;
});

document.querySelector("#order-cancel").addEventListener("click", sairDaEdicao);

async function iniciar() {
    preencher(document, { date: hoje() });

    try {
        const [clientes, mecanicos] = await Promise.all([listarClientes(), listarFuncionarios()]);

        campo("order-client").append(...clientes.map((cliente) =>
            criar("option", { value: String(cliente.id), texto: cliente.nome })
        ));
        campo("order-mechanic").append(...mecanicos.map((mecanico) =>
            criar("option", { value: String(mecanico.id), texto: mecanico.nome })
        ));
    } catch (erro) {
        aviso.textContent = erro.message;
    }

    await recarregar();
}

preencherSidebar();
iniciar();
