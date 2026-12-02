(() => {
    const painelDashboard = document.querySelector("#dashboard");
    const painelClientes = document.querySelector("#clientes");
    const linkDashboard = document.querySelector("#link-dashboard");
    const linkClientes = document.querySelector("#link-clientes");

    const chavePedidos = "autoflow-pedidos";
    const tabela = painelDashboard.querySelector(".orders-table tbody");
    const linhasExemplo = [...tabela.querySelectorAll("tr")];
    const codigoDaLinha = (linha) => linha.cells[0].textContent.trim();
    const codigosExemplo = new Set(linhasExemplo.map(codigoDaLinha));

    const [totalPedidos, totalConcluidos] = painelDashboard
        .querySelector("section")
        .querySelectorAll("article strong");

    const totalExemplo = Number(totalPedidos.textContent);
    const concluidosExemplo = Number(totalConcluidos.textContent);
    const numero = new Intl.NumberFormat("pt-BR");

    const situacoes = {
        pendente: "Aguardando aprovação",
        aprovado: "Aprovado",
        recusado: "Recusado",
        finalizado: "Concluído",
    };

    function marcarOpcao(link, ativa) {
        link.classList.toggle("selected", ativa);

        if (ativa) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    }

    function mostrarPainel() {
        const abrirClientes = window.location.hash === "#clientes";

        painelDashboard.hidden = abrirClientes;
        painelClientes.hidden = !abrirClientes;
        marcarOpcao(linkDashboard, !abrirClientes);
        marcarOpcao(linkClientes, abrirClientes);
        document.title = abrirClientes ? "Clientes | AutoFlow" : "AutoFlow";
    }

    function lerPedidos() {
        try {
            const dados = JSON.parse(localStorage.getItem(chavePedidos));
            if (!Array.isArray(dados)) return [];

            return dados.filter((pedido) =>
                Number.isInteger(pedido?.id) &&
                typeof pedido.dados?.["client-name"] === "string" &&
                typeof pedido.dados["vehicle-model"] === "string" &&
                typeof pedido.data === "string" &&
                Object.hasOwn(situacoes, pedido.status)
            );
        } catch {
            return [];
        }
    }

    function criarLinha(pedido) {
        const dados = pedido.dados;
        const veiculo = [dados["vehicle-brand"], dados["vehicle-model"]]
            .filter(Boolean)
            .join(" ");
        const linha = document.createElement("tr");

        const valores = [
            `#${pedido.id}`,
            dados["client-name"],
            veiculo,
            dados["order-description"] || "Orçamento",
            situacoes[pedido.status],
            pedido.data,
        ];

        for (const valor of valores) {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.append(celula);
        }

        if (dados["vehicle-plate"]) {
            const placa = document.createElement("small");
            placa.textContent = `PLACA: ${dados["vehicle-plate"]}`;
            linha.cells[2].append(placa);
        }

        return linha;
    }

    function atualizarPedidos() {
        const pedidos = lerPedidos().sort((a, b) => b.id - a.id);
        const adicionais = pedidos.filter((pedido) =>
            !codigosExemplo.has(`#${pedido.id}`)
        );
        const concluidos = adicionais.filter((pedido) =>
            pedido.status === "finalizado"
        ).length;

        totalPedidos.textContent = numero.format(totalExemplo + adicionais.length);
        totalConcluidos.textContent = numero.format(concluidosExemplo + concluidos);

        const codigosLocais = new Set(pedidos.map((pedido) => `#${pedido.id}`));
        const linhasNovas = pedidos.slice(0, 7).map(criarLinha);
        const exemplosVisiveis = linhasExemplo
            .filter((linha) => !codigosLocais.has(codigoDaLinha(linha)))
            .slice(0, 7 - linhasNovas.length);

        tabela.replaceChildren(...linhasNovas, ...exemplosVisiveis);
    }

    function desenharGrafico(id, valores, titulo) {
        const area = document.getElementById(id);
        if (!area) return;

        const tela = document.createElement("canvas");
        tela.width = 420;
        tela.height = 112;
        tela.style.display = "block";
        tela.style.width = "100%";
        tela.style.height = "100%";
        tela.setAttribute("role", "img");
        tela.setAttribute("aria-label", `${titulo}. Série ilustrativa.`);

        const contexto = tela.getContext("2d");
        if (!contexto) return;

        const base = tela.height - 7;
        const maior = Math.max(...valores);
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

        for (const ponto of pontos.slice(1)) {
            contexto.lineTo(...ponto);
        }

        contexto.stroke();
        contexto.lineTo(pontos.at(-1)[0], base);
        contexto.lineTo(pontos[0][0], base);
        contexto.closePath();

        contexto.globalAlpha = 0.17;
        contexto.fill();
        contexto.globalAlpha = 1;

        area.replaceChildren(tela);
    }

    window.addEventListener("hashchange", mostrarPainel);
    window.addEventListener("pageshow", atualizarPedidos);
    window.addEventListener("storage", (evento) => {
        if (evento.key === chavePedidos || evento.key === null) {
            atualizarPedidos();
        }
    });

    mostrarPainel();
    atualizarPedidos();

    desenharGrafico(
        "chart-revenue",
        [14, 23, 20, 35, 31, 48, 42, 58, 55, 72],
        "Faturamento"
    );
    desenharGrafico(
        "chart-profit",
        [9, 13, 20, 15, 31, 27, 49, 43, 51, 64],
        "Lucro líquido"
    );
})();