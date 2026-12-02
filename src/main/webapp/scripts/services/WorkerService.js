const cargos = [
    { codigo: "mechanic", nome: "Mecânico" },
    { codigo: "attendant", nome: "Atendente" },
    { codigo: "assistant", nome: "Assistente Administrativo" },
];

import { criarRepositorio } from "../utils/Store.js";

const seed = [
    { id: 1, nome: "João Souza", cargo: "mechanic", ativo: true },
    { id: 2, nome: "Maria Oliveira", cargo: "attendant", ativo: true },
    { id: 3, nome: "Carlos Mendes", cargo: "assistant", ativo: true },
];

const repositorio = criarRepositorio("autoflow-funcionarios", seed);

export const listarFuncionarios = () => repositorio.listar();
export const salvarFuncionario = (funcionario) => repositorio.salvar(funcionario);
export const excluirFuncionario = (id) => repositorio.excluir(id);

export async function listarCargos() {
    return cargos;
}
