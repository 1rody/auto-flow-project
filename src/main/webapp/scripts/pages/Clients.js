(() => {
    const campoBusca = document.querySelector("#buscar-cliente");
    const listaClientes = document.querySelector("#lista-clientes");
    const totalClientes = document.querySelector("#total-clientes");
    const avisoVazio = document.querySelector("#clientes-vazio");

    if (!campoBusca || !listaClientes || !totalClientes || !avisoVazio) return;

    function normalizar(texto) {
        return texto
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }

    function filtrarClientes() {
        const termo = normalizar(campoBusca.value);
        let totalVisivel = 0;

        for (const linha of listaClientes.rows) {
            const [nome, veiculo] = linha.cells;
            const texto = normalizar(`${nome.textContent} ${veiculo.textContent}`);
            const encontrou = texto.includes(termo);

            linha.hidden = !encontrou;

            if (encontrou) totalVisivel += 1;
        }

        totalClientes.textContent =
            totalVisivel === 1 ? "1 cliente" : `${totalVisivel} clientes`;

        avisoVazio.hidden = totalVisivel > 0;
    }

    campoBusca.addEventListener("input", filtrarClientes);
    filtrarClientes();
})();