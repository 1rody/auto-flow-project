(() => {
    const pagina = document.querySelector("main.parts");
    if (!pagina) return;

    const busca = pagina.querySelector("#part-search");
    const filtro = pagina.querySelector("#part-category");
    const tabela = pagina.querySelector(".parts-table tbody");
    const modeloLinha = tabela.querySelector("tr").cloneNode(true);
    const botaoAdicionar = pagina.querySelector("header .btn-primary");
    const resumo = pagina.querySelector(".table-footer > span");
    const paginacao = pagina.querySelector(".pagination");
    const anterior = paginacao.querySelector('[aria-label="Página anterior"]');
    const proxima = paginacao.querySelector('[aria-label="Próxima página"]');
    const modeloPagina = paginacao.querySelector(".page").cloneNode(true);

    const chave = "autoflow-pecas";
    const porPagina = 5;
    const moeda = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

    const categorias = new Map(
        [...filtro.options]
            .filter((opcao) => opcao.value)
            .map((opcao) => [opcao.value, opcao.textContent.trim()])
    );

    function normalizar(texto) {
        return texto.normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }

    const codigos = new Map(
        [...categorias].map(([codigo, nome]) => [normalizar(nome), codigo])
    );

    // Lê as peças de exemplo da tabela original.
    const exemplos = [...tabela.querySelectorAll("tr")].map((linha, indice) => {
        const [, nome, categoria, quantidade, preco] = linha.cells;

        return {
            id: indice + 1,
            nome: nome.textContent.trim(),
            categoria: codigos.get(normalizar(categoria.textContent)),
            quantidade: Number(quantidade.textContent),
            preco: Number(preco.textContent.replace(/[^\d,]/g, "").replace(",", ".")),
        };
    });

    function carregarPecas() {
        try {
            const salvas = JSON.parse(localStorage.getItem(chave));
            if (!Array.isArray(salvas)) return exemplos;

            return salvas.filter((peca) =>
                Number.isInteger(peca?.id) &&
                typeof peca.nome === "string" &&
                categorias.has(peca.categoria) &&
                Number.isInteger(peca.quantidade) &&
                peca.quantidade >= 0 &&
                Number.isFinite(peca.preco) &&
                peca.preco >= 0
            );
        } catch {
            return exemplos;
        }
    }

    let pecas = carregarPecas();
    let paginaAtual = 1;
    let pecaEmEdicao = null;

    function salvarPecas(proximas) {
        try {
            localStorage.setItem(chave, JSON.stringify(proximas));
            pecas = proximas;
            return true;
        } catch {
            return false;
        }
    }

    busca.setAttribute("aria-label", "Buscar peça");
    filtro.setAttribute("aria-label", "Filtrar por categoria");

    const aviso = document.createElement("p");
    aviso.className = "text-sm";
    aviso.setAttribute("role", "status");
    aviso.hidden = true;
    resumo.closest("section").append(aviso);

    function informar(texto) {
        aviso.hidden = false;
        aviso.textContent = texto;
    }

    // Formulário usado tanto no cadastro quanto na edição.
    const dialogo = document.createElement("dialog");
    dialogo.className = "card rounded-2xl text-primary font-inter";
    dialogo.style.cssText =
        "position:fixed; inset:0; margin:auto; width:min(92vw, 32rem); max-height:90vh; overflow:auto;";
    dialogo.setAttribute("aria-labelledby", "titulo-form-peca");

    dialogo.innerHTML = `
        <form class="flex flex-col gap-4 p-6">
            <h2 id="titulo-form-peca" class="font-krona-one text-lg">Adicionar peça</h2>

            <label class="flex flex-col gap-2 text-sm">
                Nome da peça
                <input class="card rounded-lg p-3" name="nome" type="text" required>
            </label>

            <label class="flex flex-col gap-2 text-sm">
                Categoria
                <select class="card rounded-lg p-3" name="categoria" required>
                    <option value="">Selecione uma categoria</option>
                </select>
            </label>

            <label class="flex flex-col gap-2 text-sm">
                Quantidade
                <input class="card rounded-lg p-3" name="quantidade" type="number" min="0" step="1" required>
            </label>

            <label class="flex flex-col gap-2 text-sm">
                Preço unitário (R$)
                <input class="card rounded-lg p-3" name="preco" type="number" min="0" step="0.01" required>
            </label>

            <p class="text-sm" role="status"></p>
            <div class="flex gap-2">
                <button class="btn-primary text-sm" type="submit">Salvar peça</button>
                <button class="btn-outline text-sm" type="button">Cancelar</button>
            </div>
        </form>
    `;
    pagina.append(dialogo);

    const formulario = dialogo.querySelector("form");
    const campo = (nome) => formulario.elements.namedItem(nome);
    const erro = formulario.querySelector('[role="status"]');

    for (const [codigo, nome] of categorias) {
        const opcao = document.createElement("option");
        opcao.value = codigo;
        opcao.textContent = nome;
        campo("categoria").append(opcao);
    }

    function abrirFormulario(peca = null) {
        pecaEmEdicao = peca;
        formulario.reset();
        erro.textContent = "";
        dialogo.querySelector("h2").textContent = peca ? "Editar peça" : "Adicionar peça";

        if (peca) {
            campo("nome").value = peca.nome;
            campo("categoria").value = peca.categoria;
            campo("quantidade").value = peca.quantidade;
            campo("preco").value = peca.preco;
        }

        dialogo.showModal();
        campo("nome").focus();
    }

    botaoAdicionar.addEventListener("click", () => abrirFormulario());
    formulario.querySelector('[type="button"]').addEventListener("click", () => {
        dialogo.close();
    });

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nome = campo("nome").value.trim();
        const categoria = campo("categoria").value;
        const quantidade = campo("quantidade").valueAsNumber;
        const preco = campo("preco").valueAsNumber;

        if (
            !nome || !categorias.has(categoria) ||
            !Number.isInteger(quantidade) || quantidade < 0 ||
            !Number.isFinite(preco) || preco < 0
        ) {
            erro.textContent = "Informe nome, categoria, quantidade inteira e preço válido.";
            return;
        }

        const editando = pecaEmEdicao;
        const id = editando?.id ?? Math.max(0, ...pecas.map((peca) => peca.id)) + 1;
        const registro = { id, nome, categoria, quantidade, preco };

        const proximas = editando
            ? pecas.map((peca) => peca.id === id ? registro : peca)
            : [registro, ...pecas];

        if (!salvarPecas(proximas)) {
            erro.textContent = "O navegador não conseguiu salvar a peça.";
            return;
        }

        if (!editando) {
            busca.value = "";
            filtro.value = "";
            paginaAtual = 1;
        }

        renderizar();
        dialogo.close();
        botaoAdicionar.focus();
        informar(editando ? "Peça atualizada." : "Peça adicionada.");
    });

    function excluir(peca) {
        if (!window.confirm(`Excluir a peça "${peca.nome}" do estoque?`)) return;

        if (salvarPecas(pecas.filter((item) => item.id !== peca.id))) {
            renderizar();
            informar("Peça excluída.");
        } else {
            informar("O navegador não conseguiu excluir a peça.");
        }
    }

    function criarLinha(peca) {
        const linha = modeloLinha.cloneNode(true);
        const [, nome, categoria, quantidade, preco, status, acoes] = linha.cells;

        nome.textContent = peca.nome;
        categoria.textContent = categorias.get(peca.categoria);
        quantidade.textContent = peca.quantidade;
        preco.textContent = moeda.format(peca.preco);

        const badge = status.querySelector(".badge");
        const estoqueBaixo = peca.quantidade < 5;

        badge.classList.toggle("badge-warning", estoqueBaixo);
        badge.classList.toggle("badge-success", !estoqueBaixo);
        badge.textContent = estoqueBaixo ? "Estoque baixo" : "Em estoque";

        if (peca.quantidade === 0) {
            badge.textContent = "Sem estoque";
        }

        acoes.querySelector('[aria-label="Editar"]').addEventListener("click", () => {
            abrirFormulario(peca);
        });
        acoes.querySelector('[aria-label="Excluir"]').addEventListener("click", () => {
            excluir(peca);
        });

        return linha;
    }

    function atualizarPaginacao(totalPaginas) {
        anterior.disabled = paginaAtual <= 1;
        proxima.disabled = paginaAtual >= totalPaginas;

        const tinhaFoco = paginacao.contains(document.activeElement);
        const botoes = [];

        for (let numero = 1; numero <= totalPaginas; numero++) {
            const botao = modeloPagina.cloneNode(true);
            const selecionado = numero === paginaAtual;

            botao.textContent = numero;
            botao.classList.toggle("selected", selecionado);
            if (selecionado) botao.setAttribute("aria-current", "page");

            botao.addEventListener("click", () => mudarPagina(numero));
            botoes.push(botao);
        }

        paginacao.replaceChildren(anterior, ...botoes, proxima);

        if (tinhaFoco) {
            paginacao.querySelector('[aria-current="page"]')?.focus();
        }
    }

    function renderizar() {
        const termo = normalizar(busca.value);
        const filtradas = pecas.filter((peca) =>
            normalizar(peca.nome).includes(termo) &&
            (!filtro.value || peca.categoria === filtro.value)
        );

        const totalPaginas = Math.ceil(filtradas.length / porPagina);
        paginaAtual = Math.min(paginaAtual, Math.max(1, totalPaginas));

        const inicio = (paginaAtual - 1) * porPagina;
        const fim = Math.min(inicio + porPagina, filtradas.length);
        tabela.replaceChildren(...filtradas.slice(inicio, fim).map(criarLinha));

        if (filtradas.length === 0) {
            const linha = document.createElement("tr");
            const celula = document.createElement("td");

            celula.colSpan = 7;
            celula.textContent = "Nenhuma peça encontrada.";

            linha.append(celula);
            tabela.append(linha);
            resumo.textContent = "Mostrando 0 peças";
        } else {
            const unidade = filtradas.length === 1 ? "peça" : "peças";
            resumo.textContent = `Mostrando ${inicio + 1}–${fim} de ${filtradas.length} ${unidade}`;
        }

        atualizarPaginacao(totalPaginas);
    }

    function mudarPagina(numero) {
        paginaAtual = Math.max(1, numero);
        renderizar();
    }

    busca.addEventListener("input", () => mudarPagina(1));
    filtro.addEventListener("change", () => mudarPagina(1));
    anterior.addEventListener("click", () => mudarPagina(paginaAtual - 1));
    proxima.addEventListener("click", () => mudarPagina(paginaAtual + 1));

    renderizar();
})();