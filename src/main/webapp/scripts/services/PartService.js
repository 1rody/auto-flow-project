
const categorias = [
    { codigo: "freios", nome: "Freios" },
    { codigo: "oleos", nome: "Óleos" },
    { codigo: "pneus", nome: "Pneus" },
    { codigo: "baterias", nome: "Baterias" },
    { codigo: "filtros", nome: "Filtros" },
];

import { criarRepositorio } from "../utils/Store.js";

const repositorio = criarRepositorio("autoflow-pecas", []);

export const listarPecas = () => repositorio.listar();
export const salvarPeca = (peca) => repositorio.salvar(peca);
export const excluirPeca = (id) => repositorio.excluir(id);

export async function listarCategorias() {
    return categorias;
}
