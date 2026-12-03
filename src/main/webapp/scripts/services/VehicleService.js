import { requisitar } from "./Api.js";

function paraInterface(veiculo) {
    return {
        id: veiculo.idVehicle,
        idCliente: veiculo.idClient,
        placa: veiculo.licensePlate,
        modelo: veiculo.model,
        marca: veiculo.brand,
        ano: veiculo.year,
        tipo: veiculo.type,
    };
}

async function listarVeiculos() {
    const veiculos = await requisitar("vehicles");
    return veiculos.map(paraInterface);
}

const mesmaPlaca = (placa) => (veiculo) =>
    veiculo.placa.trim().toUpperCase() === placa.trim().toUpperCase();

export async function garantirVeiculo({ idCliente, placa, modelo, marca, ano, tipo }) {
    const existente = (await listarVeiculos()).find(mesmaPlaca(placa));

    if (existente) {
        if (existente.idCliente !== idCliente) {
            throw new Error("Esta placa já está cadastrada para outro cliente.");
        }

        return existente.id;
    }

    await requisitar("vehicles", {
        metodo: "POST",
        parametros: {
            idClient: idCliente,
            licensePlate: placa,
            model: modelo,
            brand: marca,
            year: ano,
            type: tipo,
        },
    });

    const criado = (await listarVeiculos()).find(mesmaPlaca(placa));
    if (!criado) throw new Error("Não foi possível confirmar o cadastro do veículo.");

    return criado.id;
}
