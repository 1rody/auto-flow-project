import { requisitar } from "./Api.js";

function paraInterface(mecanico) {
    return {
        id: mecanico.idMechanic,
        nome: mecanico.name,
        telefone: mecanico.telephone,
        especialidade: mecanico.speciality,
    };
}

export async function listarFuncionarios() {
    const mecanicos = await requisitar("mechanics");
    return mecanicos.map(paraInterface);
}

export async function excluirFuncionario(id) {
    await requisitar(`mechanics?idMechanic=${id}`, { metodo: "DELETE" });
}

export async function salvarFuncionario(funcionario) {
    await requisitar("mechanics", {
        metodo: "POST",
        parametros: {
            idMechanic: funcionario.id,
            name: funcionario.nome,
            telephone: funcionario.telefone,
            speciality: funcionario.especialidade,
        },
    });
}
