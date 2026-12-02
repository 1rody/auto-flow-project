
(() => {
    const formulario = document.querySelector(".order-form");
    if (!formulario) return;

    
    const [filaAprovacao, filaConclusao] = document.querySelectorAll(".order-column");
    const modeloAprovacao = filaAprovacao.querySelector(".order-card");
    const modeloConclusao = filaConclusao.querySelector(".order-card");
    const historico = document.querySelector(".order-history tbody");
    const botaoSalvar = formulario.querySelector('button[type="submit"]');

    const campo = (nome) => formulario.elements.namedItem(nome);
    const moeda = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
    const formatoData = new Intl.DateTimeFormat("pt-BR");
    const chave = "autoflow-pedidos";
    const situacoes = {
        pendente: "Aguardando aprovação",
        aprovado: "Aprovado",
        recusado: "Recusado",
        finalizado: "Finalizado",
    };

    function carregarPedidos() {
        try {
            const salvos = JSON.parse(localStorage.getItem(chave));

            return Array.isArray(salvos)
                ? salvos.filter((pedido) =>
                    Number.isInteger(pedido?.id) &&
                    pedido.dados &&
                    typeof pedido.dados === "object" &&
                    Number.isFinite(pedido.valor) &&
                    typeof pedido.data === "string" &&
                    Object.hasOwn(situacoes, pedido.status)
                )
                : [];
        } catch {
            return [];
        }
    }

    let pedidos = carregarPedidos();
    let pedidoEmEdicao = null;
    const rascunhosConclusao = new Map();

    const idsDoHistorico = [...historico.querySelectorAll("tr")].map((linha) =>
        Number(linha.cells[0].textContent.trim().replace("#", "")) || 0
    );

    const mensagem = document.createElement("p");
    mensagem.className = "muted text-sm";
    mensagem.setAttribute("role", "status");
    mensagem.hidden = true;
    formulario.append(mensagem);

    const botaoCancelar = document.createElement("button");
    botaoCancelar.type = "button";
    botaoCancelar.className = "btn-outline font-krona-one text-sm";
    botaoCancelar.textContent = "CANCELAR EDIÇÃO";

    formulario.querySelector('[data-field="date"]').textContent =
        formatoData.format(new Date());

    campo("order-status").readOnly = true;
    campo("order-status").value = situacoes.pendente;

    for (const nome of ["client-name", "vehicle-model", "order-value"]) {
        campo(nome).required = true;
    }
    campo("order-value").min = "0";

    // Usa os cartões de exemplo do HTML como modelos.
    modeloAprovacao.remove();
    modeloConclusao.remove();

    function informar(texto) {
        mensagem.hidden = false;
        mensagem.textContent = texto;
    }

    function salvar(proximosPedidos) {
        try {
            localStorage.setItem(chave, JSON.stringify(proximosPedidos));
        } catch {
            informar("O navegador não conseguiu salvar o pedido.");
            return false;
        }

        pedidos = proximosPedidos;
        renderizar();
        return true;
    }

    function limparFormulario() {
        pedidoEmEdicao = null;
        formulario.reset();
        campo("order-status").value = situacoes.pendente;
        botaoSalvar.textContent = "REGISTRAR PEDIDO";
        botaoCancelar.remove();
    }

    botaoCancelar.addEventListener("click", () => {
        limparFormulario();
        informar("Edição cancelada.");
    });

    function editar(pedido) {
        pedidoEmEdicao = pedido.id;
        formulario.reset();

        for (const [nome, valor] of Object.entries(pedido.dados)) {
            const controle = campo(nome);
            if (controle) controle.value = valor;
        }

        botaoSalvar.textContent = "SALVAR ALTERAÇÕES";
        botaoSalvar.after(botaoCancelar);
        informar(`Editando o pedido #${pedido.id}.`);
        campo("client-name").focus();
    }

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const dados = Object.fromEntries(new FormData(formulario));
        for (const nome of Object.keys(dados)) {
            dados[nome] = dados[nome].trim();
        }

        const valor = campo("order-value").valueAsNumber;

        if (!dados["client-name"] || !dados["vehicle-model"] || !Number.isFinite(valor) || valor < 0) {
            informar("Preencha o nome do cliente, o modelo do veículo e um valor válido.");
            return;
        }

        const anterior = pedidos.find((pedido) => pedido.id === pedidoEmEdicao);
        const id = anterior?.id ??
            Math.max(0, ...idsDoHistorico, ...pedidos.map((pedido) => pedido.id)) + 1;

        const pedido = {
            id,
            dados,
            valor,
            data: anterior?.data ?? formatoData.format(new Date()),
            status: "pendente",
        };

        const proximos = anterior
            ? pedidos.map((item) => item.id === id ? pedido : item)
            : [pedido, ...pedidos];

        if (salvar(proximos)) {
            limparFormulario();
            informar(`Pedido #${id} ${anterior ? "atualizado" : "registrado"}.`);
        }
    });

    function mudarSituacao(pedido, status, descricaoConclusao = "") {
        const proximos = pedidos.map((item) =>
            item.id === pedido.id ? { ...item, status, descricaoConclusao } : item
        );

        if (salvar(proximos)) {
            rascunhosConclusao.delete(pedido.id);
            if (pedidoEmEdicao === pedido.id) limparFormulario();
            informar(`Pedido #${pedido.id}. ${situacoes[status]}.`);
        }
    }

    function nomeVeiculo(pedido) {
        return [pedido.dados["vehicle-brand"], pedido.dados["vehicle-model"]]
            .filter(Boolean)
            .join(" ");
    }

    function montarCartao(pedido) {
        const pendente = pedido.status === "pendente";
        const cartao = (pendente ? modeloAprovacao : modeloConclusao).cloneNode(true);

        cartao.querySelector('[data-field="id"]').textContent = `#${pedido.id}`;
        cartao.querySelector('[data-field="client"]').textContent = pedido.dados["client-name"];
        cartao.querySelector('[data-field="vehicle"]').textContent = nomeVeiculo(pedido);
        cartao.querySelector('[data-field="value"]').textContent = moeda.format(pedido.valor);

        if (pendente) {
            const [aprovar, recusar, editarPedido] = cartao.querySelectorAll("button");

            aprovar.addEventListener("click", () => mudarSituacao(pedido, "aprovado"));
            recusar.addEventListener("click", () => mudarSituacao(pedido, "recusado"));
            editarPedido.addEventListener("click", () => editar(pedido));

            filaAprovacao.append(cartao);
            return;
        }

        const descricao = cartao.querySelector("input");
        descricao.id = `finish-description-${pedido.id}`;
        cartao.querySelector("label").htmlFor = descricao.id;
        descricao.value = rascunhosConclusao.get(pedido.id) ?? "";

        descricao.addEventListener("input", () => {
            rascunhosConclusao.set(pedido.id, descricao.value);
        });

        cartao.querySelector("button").addEventListener("click", () => {
            mudarSituacao(pedido, "finalizado", descricao.value.trim());
        });

        filaConclusao.append(cartao);
    }

    function criarLinha(pedido) {
        const linha = document.createElement("tr");
        linha.dataset.pedidoCriado = "";

        const valores = [
            `#${pedido.id}`,
            pedido.dados["client-name"],
            nomeVeiculo(pedido),
            moeda.format(pedido.valor),
            situacoes[pedido.status],
            pedido.data,
        ];

        for (const valor of valores) {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.append(celula);
        }

        if (pedido.descricaoConclusao) {
            const descricao = document.createElement("small");
            descricao.textContent = pedido.descricaoConclusao;
            linha.cells[4].append(descricao);
        }

        return linha;
    }

    function renderizar() {
        for (const cartao of document.querySelectorAll(".order-column .order-card")) {
            cartao.remove();
        }

        for (const linha of historico.querySelectorAll("[data-pedido-criado]")) {
            linha.remove();
        }

        const linhas = document.createDocumentFragment();

        for (const pedido of pedidos) {
            if (pedido.status === "pendente" || pedido.status === "aprovado") {
                montarCartao(pedido);
            }

            if (pedido.status !== "pendente") {
                linhas.append(criarLinha(pedido));
            }
        }

        historico.prepend(linhas);
    }

    renderizar();
})();