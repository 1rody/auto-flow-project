(() => {
    const pagina = document.querySelector("main.workers");
    if (!pagina) return;

    const formulario = pagina.querySelector("form");
    const nome = formulario.querySelector("#worker-name");
    const cargo = formulario.querySelector("#worker-role");
    const cpf = formulario.querySelector("#worker-cpf");
    const telefone = formulario.querySelector("#worker-phone");
    const rotuloCpf = formulario.querySelector('label[for="worker-cpf"]');
    const titulo = formulario.querySelector("h2");
    const botaoSalvar = formulario.querySelector('button[type="submit"]');
    const rotuloSalvar = botaoSalvar.lastChild;

    const busca = pagina.querySelector("#worker-search");
    const lista = pagina.querySelector(".worker-list");
    const modelo = lista.querySelector(".worker").cloneNode(true);
    const resumo = pagina.querySelector(".table-footer > span");
    const paginacao = pagina.querySelector(".pagination");
    const anterior = paginacao.querySelector('[aria-label="Página anterior"]');
    const proxima = paginacao.querySelector('[aria-label="Próxima página"]');
    const modeloPagina = paginacao.querySelector(".page").cloneNode(true);

    const chave = "autoflow-funcionarios";
    const porPagina = 3;

    const cargos = new Map(
        [...cargo.options]
            .filter((opcao) => opcao.value)
            .map((opcao) => [opcao.value, opcao.textContent.trim()])
    );
    const codigos = new Map([...cargos].map(([codigo, rotulo]) => [rotulo, codigo]));

    // Lê os três funcionários de exemplo do HTML.
    const exemplos = [...lista.querySelectorAll(".worker")].map((cartao, indice) => ({
        id: indice + 1,
        nome: cartao.querySelector('[data-field="name"]').textContent.trim(),
        cargo: codigos.get(cartao.querySelector('[data-field="role"]').textContent.trim()),
        cpf: "",
        telefone: "",
        foto: "",
    }));

    function carregar() {
        try {
            const salvos = JSON.parse(localStorage.getItem(chave));
            if (!Array.isArray(salvos)) return exemplos;

            return salvos.filter((item) =>
                Number.isInteger(item?.id) &&
                typeof item.nome === "string" &&
                cargos.has(item.cargo) &&
                typeof item.cpf === "string" &&
                typeof item.telefone === "string" &&
                typeof item.foto === "string" &&
                (!item.foto || /^data:image\/(webp|jpeg|png);base64,/.test(item.foto))
            );
        } catch {
            return exemplos;
        }
    }

    let funcionarios = carregar();
    let paginaAtual = 1;
    let editando = null;
    let fotoAtual = "";
    let versaoFoto = 0;

    const aviso = document.createElement("p");
    aviso.className = "muted text-sm";
    aviso.setAttribute("role", "status");
    aviso.hidden = true;
    formulario.append(aviso);

    function informar(texto) {
        aviso.hidden = false;
        aviso.textContent = texto;
    }

    function salvar(proximos) {
        try {
            localStorage.setItem(chave, JSON.stringify(proximos));
            funcionarios = proximos;
            return true;
        } catch {
            informar("O navegador não conseguiu salvar as mudanças.");
            return false;
        }
    }

    // Seleção e prévia da foto.
    const botaoFoto = formulario.querySelector(".photo");
    const iconeFoto = botaoFoto.querySelector("img");
    const iconeOriginal = iconeFoto.getAttribute("src");

    const arquivoFoto = document.createElement("input");
    arquivoFoto.type = "file";
    arquivoFoto.accept = "image/*";
    arquivoFoto.hidden = true;
    formulario.append(arquivoFoto);

    function mostrarFoto() {
        iconeFoto.src = fotoAtual || iconeOriginal;
        iconeFoto.classList.toggle("invert-dark", !fotoAtual);
        iconeFoto.style.cssText = fotoAtual
            ? "width:3rem; height:3rem; object-fit:cover; border-radius:50%;"
            : "";
    }

    async function prepararFoto(arquivo) {
        const imagem = await createImageBitmap(arquivo);

        try {
            const escala = Math.min(1, 256 / Math.max(imagem.width, imagem.height));
            const tela = document.createElement("canvas");

            tela.width = Math.max(1, Math.round(imagem.width * escala));
            tela.height = Math.max(1, Math.round(imagem.height * escala));

            const contexto = tela.getContext("2d");
            contexto.drawImage(imagem, 0, 0, tela.width, tela.height);

            return tela.toDataURL("image/webp", 0.82);
        } finally {
            imagem.close();
        }
    }

    botaoFoto.addEventListener("click", () => arquivoFoto.click());

    arquivoFoto.addEventListener("change", async () => {
        const arquivo = arquivoFoto.files[0];
        if (!arquivo) return;

        arquivoFoto.value = "";
        const versao = ++versaoFoto;
        botaoSalvar.disabled = true;

        try {
            const foto = await prepararFoto(arquivo);
            if (versao !== versaoFoto) return;

            fotoAtual = foto;
            mostrarFoto();
            informar("Foto selecionada.");
        } catch {
            if (versao === versaoFoto) {
                informar("Não foi possível abrir essa imagem. Escolha outra foto.");
            }
        } finally {
            if (versao === versaoFoto) botaoSalvar.disabled = false;
        }
    });

    // Máscara e validação do CPF.
    function formatarCpf(texto) {
        return texto.replace(/\D/g, "").slice(0, 11)
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }

    function cpfValido(digitos) {
        if (digitos.length !== 11 || /^(\d)\1{10}$/.test(digitos)) return false;

        for (const tamanho of [9, 10]) {
            let soma = 0;

            for (let i = 0; i < tamanho; i++) {
                soma += Number(digitos[i]) * (tamanho + 1 - i);
            }

            const verificador = ((soma * 10) % 11) % 10;
            if (verificador !== Number(digitos[tamanho])) return false;
        }

        return true;
    }

    cpf.inputMode = "numeric";
    cpf.addEventListener("input", () => {
        cpf.value = formatarCpf(cpf.value);
    });

    const cancelar = document.createElement("button");
    cancelar.type = "button";
    cancelar.className = "btn-outline text-sm";
    cancelar.textContent = "Cancelar edição";

    function preencher(funcionario = null) {
        versaoFoto++;
        formulario.reset();

        editando = funcionario;
        nome.value = funcionario?.nome ?? "";
        cargo.value = funcionario?.cargo ?? "";
        cpf.value = formatarCpf(funcionario?.cpf ?? "");
        telefone.value = funcionario?.telefone ?? "";
        fotoAtual = funcionario?.foto ?? "";
        mostrarFoto();

        // Os registros de exemplo do HTML vieram sem CPF.
        cpf.required = !funcionario || Boolean(funcionario.cpf);
        rotuloCpf.textContent = cpf.required ? "CPF *" : "CPF";
        titulo.textContent = funcionario ? "Editar Funcionário" : "Adicionar Funcionário";
        rotuloSalvar.textContent = funcionario ? "Salvar alterações" : "Cadastrar Funcionário";
        botaoSalvar.disabled = false;

        if (funcionario) {
            botaoSalvar.after(cancelar);
            nome.focus();
        } else {
            cancelar.remove();
        }
    }

    cancelar.addEventListener("click", () => {
        preencher();
        informar("Edição cancelada.");
    });

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        if (botaoSalvar.disabled) return;

        const nomeCompleto = nome.value.trim();
        const digitos = cpf.value.replace(/\D/g, "");

        if (!nomeCompleto || !cargos.has(cargo.value)) {
            informar("Preencha o nome completo e selecione o cargo.");
            return;
        }

        if ((cpf.required || digitos) && !cpfValido(digitos)) {
            informar("Digite um CPF válido.");
            cpf.focus();
            return;
        }

        const duplicado = digitos && funcionarios.some((item) =>
            item.cpf === digitos && item.id !== editando?.id
        );

        if (duplicado) {
            informar("Já existe um funcionário cadastrado com esse CPF.");
            cpf.focus();
            return;
        }

        const id = editando?.id ?? Math.max(0, ...funcionarios.map((item) => item.id)) + 1;
        const registro = {
            id,
            nome: nomeCompleto,
            cargo: cargo.value,
            cpf: digitos,
            telefone: telefone.value.trim(),
            foto: fotoAtual,
        };

        const eraEdicao = Boolean(editando);
        const proximos = eraEdicao
            ? funcionarios.map((item) => item.id === id ? registro : item)
            : [registro, ...funcionarios];

        if (!salvar(proximos)) return;

        if (!eraEdicao) {
            busca.value = "";
            paginaAtual = 1;
        }

        preencher();
        renderizar();
        informar(eraEdicao ? "Funcionário atualizado." : "Funcionário cadastrado.");
    });

    function excluir(funcionario) {
        if (!window.confirm(`Excluir "${funcionario.nome}"?`)) return;

        const proximos = funcionarios.filter((item) => item.id !== funcionario.id);
        if (!salvar(proximos)) return;

        if (editando?.id === funcionario.id) preencher();

        renderizar();
        informar("Funcionário excluído.");
    }

    function montarCartao(funcionario) {
        const cartao = modelo.cloneNode(true);
        cartao.querySelector('[data-field="name"]').textContent = funcionario.nome;
        cartao.querySelector('[data-field="role"]').textContent = cargos.get(funcionario.cargo);

        if (funcionario.foto) {
            const avatar = cartao.querySelector(".avatar img");
            avatar.src = funcionario.foto;
            avatar.classList.remove("invert-dark");
            avatar.style.cssText =
                "width:100%; height:100%; object-fit:cover; border-radius:50%;";
        }

        cartao.querySelector('[aria-label="Editar"]').addEventListener("click", () => {
            preencher(funcionario);
            informar(`Editando ${funcionario.nome}.`);
        });

        cartao.querySelector('[aria-label="Excluir"]').addEventListener("click", () => {
            excluir(funcionario);
        });

        return cartao;
    }

    function normalizar(texto) {
        return texto.normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }

    function renderizar() {
        const termo = normalizar(busca.value);
        const filtrados = funcionarios.filter((item) =>
            normalizar(`${item.nome} ${cargos.get(item.cargo)}`).includes(termo)
        );

        const total = filtrados.length;
        const totalPaginas = Math.ceil(total / porPagina);
        paginaAtual = Math.min(Math.max(1, paginaAtual), Math.max(1, totalPaginas));

        const inicio = (paginaAtual - 1) * porPagina;
        const fim = Math.min(inicio + porPagina, total);
        lista.replaceChildren(...filtrados.slice(inicio, fim).map(montarCartao));

        if (total) {
            const tipo = total === 1 ? "funcionário" : "funcionários";
            resumo.textContent = `Mostrando ${inicio + 1}–${fim} de ${total} ${tipo}`;
        } else {
            const vazio = document.createElement("p");
            vazio.className = "muted text-sm";
            vazio.textContent = "Nenhum funcionário encontrado.";
            lista.append(vazio);
            resumo.textContent = "Mostrando 0 funcionários";
        }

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

    function mudarPagina(numero) {
        paginaAtual = numero;
        renderizar();
    }

    busca.setAttribute("aria-label", "Buscar funcionário por nome ou cargo");
    busca.addEventListener("input", () => mudarPagina(1));
    anterior.addEventListener("click", () => mudarPagina(paginaAtual - 1));
    proxima.addEventListener("click", () => mudarPagina(paginaAtual + 1));

    renderizar();
})();