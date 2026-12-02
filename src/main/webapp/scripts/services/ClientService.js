import { criarRepositorio } from "../utils/Store.js";

const seed = [
    { id: 1, nome: "Mariana Souza", cpf: "444.444.444-44", telefone: "(71) 99999-1111" },
    { id: 2, nome: "Roberto Mendes", cpf: "555.555.555-55", telefone: "(71) 98888-2222" },
    { id: 3, nome: "Fernanda Lima", cpf: "666.666.666-66", telefone: "(71) 97777-3333" },
];

const repositorio = criarRepositorio("autoflow-clientes", seed);

export const listarClientes = () => repositorio.listar();
export const salvarCliente = (cliente) => repositorio.salvar(cliente);
export const excluirCliente = (id) => repositorio.excluir(id);
