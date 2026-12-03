import { requisitar } from "./Api.js";

function paraInterface(mechanic) {
    return {
        id: mechanic.idMechanic,
        nome: mechanic.name,
        telefone: mechanic.telephone ?? "",
        especialidade: mechanic.speciality ?? "Mecânica geral",
        cargo: mechanic.speciality ?? "Mecânico",
        ativo: true,
    };
}

export async function listarFuncionarios() {
    return (await requisitar("mechanics")).map(paraInterface);
}

export async function salvarFuncionario(funcionario) {
    return requisitar("mechanics", {
        metodo: "POST",
        parametros: {
            idMechanic: funcionario.id,
            name: funcionario.nome,
            telephone: funcionario.telefone,
            speciality: funcionario.especialidade ?? funcionario.cargo,
        },
    });
}

export async function excluirFuncionario(id) {
    return requisitar(`mechanics?idMechanic=${encodeURIComponent(id)}`, { metodo: "DELETE" });
}

export async function listarCargos() {
    const funcionarios = await listarFuncionarios();
    const especialidades = [...new Set(funcionarios.map((item) => item.especialidade).filter(Boolean))];
    return especialidades.map((nome) => ({ codigo: nome, nome }));
}
