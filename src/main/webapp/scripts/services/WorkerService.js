
const cargos = [
    { codigo: "mechanic", nome: "Mecânico" },
    { codigo: "attendant", nome: "Atendente" },
    { codigo: "assistant", nome: "Assistente Administrativo" },
];

import { criarRepositorio } from "../utils/Store.js";

const repositorio = criarRepositorio("autoflow-funcionarios", []);

export const listarFuncionarios = () => repositorio.listar();
export const salvarFuncionario = (funcionario) => repositorio.salvar(funcionario);
export const excluirFuncionario = (id) => repositorio.excluir(id);

export async function listarCargos() {
    return cargos;
}
