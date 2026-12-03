
import { criarRepositorio } from "../utils/Store.js";

const repositorio = criarRepositorio("autoflow-pedidos", []);

export const listarPedidos = () => repositorio.listar();
export const salvarPedido = (pedido) => repositorio.salvar(pedido);
export const excluirPedido = (id) => repositorio.excluir(id);
