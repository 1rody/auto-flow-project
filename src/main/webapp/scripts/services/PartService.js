const categorias = [
    { codigo: "freios", nome: "Freios" },
    { codigo: "oleos", nome: "Óleos" },
    { codigo: "pneus", nome: "Pneus" },
    { codigo: "baterias", nome: "Baterias" },
    { codigo: "filtros", nome: "Filtros" },
];

import { criarRepositorio } from "../utils/Store.js";

const seed = [
    { id: 1, nome: "Pastilha de Freio", categoria: "freios", quantidade: 12, preco: 89.9 },
    { id: 2, nome: "Óleo 5W30", categoria: "oleos", quantidade: 8, preco: 49.9 },
    { id: 3, nome: "Pneu 185/65 R15", categoria: "pneus", quantidade: 4, preco: 299.9 },
    { id: 4, nome: "Bateria 60Ah", categoria: "baterias", quantidade: 10, preco: 399.9 },
    { id: 5, nome: "Filtro de Óleo", categoria: "filtros", quantidade: 15, preco: 29.9 },
];

const repositorio = criarRepositorio("autoflow-pecas", seed);

export const listarPecas = () => repositorio.listar();
export const salvarPeca = (peca) => repositorio.salvar(peca);
export const excluirPeca = (id) => repositorio.excluir(id);

export async function listarCategorias() {
    return categorias;
}
