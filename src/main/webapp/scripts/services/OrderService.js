import { criarRepositorio } from "../utils/Store.js";

const seed = [
    { id: 1029, cliente: "Pedro Alves", veiculo: "Honda Civic", placa: "PED-4821-2022", servico: "Alinhamento e Balanceamento", valor: 480, status: "pendente", data: "2026-11-25" },
    { id: 1028, cliente: "João Souza", veiculo: "Toyota Corolla", placa: "ABC-1234-2020", servico: "Revisão + Troca de Óleo", valor: 480, status: "finalizado", data: "2026-11-24" },
    { id: 1027, cliente: "Maria Oliveira", veiculo: "VW GOL", placa: "DEF-5678-2018", servico: "Troca de Pastilhas", valor: 320, status: "aprovado", data: "2026-11-23" },
    { id: 1026, cliente: "Yasmin Mikkelsen", veiculo: "Toyota SW4", placa: "GHI-9012-2021", servico: "Troca de Bomba d'Água", valor: 1250, status: "andamento", data: "2026-11-23" },
    { id: 1025, cliente: "Aline Ferreira", veiculo: "Scania 124", placa: "JKL-3456-2019", servico: "Revisão Geral", valor: 1250, status: "recusado", data: "2026-11-22" },
    { id: 1024, cliente: "Lucas Santos", veiculo: "Fiat Strada", placa: "MNO-7890-2015", servico: "Troca da Correia", valor: 380, status: "finalizado", data: "2026-11-22" },
    { id: 1023, cliente: "Ana Paulo Lima", veiculo: "Fiat Palio", placa: "PQR-1234-2016", servico: "Troca do Amortecedor", valor: 450, status: "finalizado", data: "2026-11-21" },
    { id: 1022, cliente: "Carlos Mendes", veiculo: "Peugeot 208", placa: "STU-567-2013", servico: "Reparo Completo", valor: 900, status: "finalizado", data: "2026-11-19" },
];

const repositorio = criarRepositorio("autoflow-pedidos", seed);

export const listarPedidos = () => repositorio.listar();
export const salvarPedido = (pedido) => repositorio.salvar(pedido);
export const excluirPedido = (id) => repositorio.excluir(id);
