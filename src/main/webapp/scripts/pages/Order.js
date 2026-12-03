import { preencherSidebar } from "../components/Sidebar.js";
import { criarCartaoAprovacao, criarCartaoConclusao } from "../components/OrderCard.js";
import { criarLinhaHistorico } from "../components/OrderRow.js";
import { listarClientes } from "../services/ClientService.js";
import { listarFuncionarios } from "../services/WorkerService.js";
import { listarPecas } from "../services/PartService.js";
import { listarServicos } from "../services/ServiceService.js";
import { adicionarPeca, adicionarServico, listarItens } from "../services/OrderItemService.js";
import { garantirVeiculo } from "../services/VehicleService.js";
import { agora, listarPedidos, salvarPedido } from "../services/OrderService.js";
import { criar, preencher } from "../utils/Dom.js";
import { hoje, moeda } from "../utils/Format.js";

const formulario = document.querySelector(".order-form");
const titulo = formulario.querySelector("h1");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const campo = (nome) => formulario.elements.namedItem(nome);
const camposVeiculo = formulario.querySelectorAll("[data-vehicle]");
const aviso = criar("p", { role: "status", class: "text-sm" });

formulario.append(aviso);

const secaoItens = document.querySelector("#order-items");
const listaItens = document.querySelector("#order-items-list");

let pedidos = [];
let pecas = [];
let servicos = [];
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

async function desenharItens() {
    if (!emEdicao) return;

    try {
        const itens = await listarItens(emEdicao.id);

        listaItens.replaceChildren(...(itens.length === 0
            ? [criar("li", { class: "muted", texto: "Nenhum item neste pedido." })]
            : itens.map((item) => criar("li", {
                texto: `${item.tipo}: ${item.nome} x${item.quantidade} — ${moeda(item.unitario * item.quantidade)}`,
            }))));
    } catch (erro) {
        aviso.textContent = erro.message;
    }
}

async function adicionarItem(adicionar, lista, idCampo, idQuantidade) {
    aviso.textContent = "";

    const item = lista.find((atual) => String(atual.id) === campo(idCampo).value);
    const quantidade = Number(campo(idQuantidade).value);

    if (!item) return void (aviso.textContent = "Selecione o item.");
    if (!Number.isInteger(quantidade) || quantidade < 1) return void (aviso.textContent = "Informe uma quantidade válida.");

    try {
        await adicionar(emEdicao.id, item, quantidade);
        campo(idCampo).value = "";
        campo(idQuantidade).value = "1";
        await desenharItens();
        await recarregar();
        emEdicao = pedidos.find((pedido) => pedido.id === emEdicao.id) ?? emEdicao;
    } catch (erro) {
        aviso.textContent = erro.message;
    }
}

function sairDaEdicao() {
    emEdicao = null;
    secaoItens.hidden = true;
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

    secaoItens.hidden = false;
    desenharItens();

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
document.querySelector("#item-part-add").addEventListener("click", () =>
    adicionarItem(adicionarPeca, pecas, "item-part", "item-part-qty")
);
document.querySelector("#item-service-add").addEventListener("click", () =>
    adicionarItem(adicionarServico, servicos, "item-service", "item-service-qty")
);

async function iniciar() {
    preencher(document, { date: hoje() });

    try {
        const [clientes, mecanicos, listaPecas, listaServicos] = await Promise.all([
            listarClientes(),
            listarFuncionarios(),
            listarPecas(),
            listarServicos(),
        ]);

        pecas = listaPecas;
        servicos = listaServicos;

        campo("item-part").append(...pecas.map((peca) =>
            criar("option", { value: String(peca.id), texto: `${peca.nome} (${moeda(peca.preco)})` })
        ));
        campo("item-service").append(...servicos.map((servico) =>
            criar("option", { value: String(servico.id), texto: `${servico.nome} (${moeda(servico.preco)})` })
        ));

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
