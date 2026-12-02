
package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.VehicleDAO;
import br.ucsal.autoflow.model.Vehicle;

import java.sql.SQLException;

public class VehicleDAOTest {

    public static void main(String[] args) {
        VehicleDAO vehicleDAO = new VehicleDAO();

        try {
            // Test findById
            System.out.println("=== BUSCAR VEICULO POR ID ===");

            Vehicle vehicle = vehicleDAO.findById(5);

            if (vehicle != null) {
                System.out.println("ID: " + vehicle.getIdVehicle());
                System.out.println("Placa: " + vehicle.getLicensePlate());
                System.out.println("Modelo: " + vehicle.getModel());
                System.out.println("Marca: " + vehicle.getBrand());
                System.out.println("Ano: " + vehicle.getYear());
                System.out.println("Tipo: " + vehicle.getType());
                System.out.println("Cliente: " + vehicle.getClient().getName());
            } else {
                System.out.println("Veiculo nao encontrado.");
            }

            // Test findAll
            System.out.println("\n=== LISTAR VEICULOS ===");

            Vehicle[] vehicles = vehicleDAO.findAll();

            for (Vehicle currentVehicle : vehicles) {
                System.out.println(
                        currentVehicle.getLicensePlate() + " - " +
                                currentVehicle.getModel() + " - " +
                                currentVehicle.getClient().getName()
                );
            }

            System.out.println("Total de veiculos: " + vehicles.length);

            // Test update
            System.out.println("\n=== ATUALIZAR VEICULO ===");

            Vehicle vehicleToUpdate = vehicleDAO.findById(5);

            if (vehicleToUpdate != null) {
                vehicleToUpdate.setModel("Civic Touring");
                vehicleToUpdate.setYear(2023);

                vehicleDAO.update(vehicleToUpdate);

                Vehicle updatedVehicle = vehicleDAO.findById(5);

                System.out.println("Modelo atualizado: "
                        + updatedVehicle.getModel());
                System.out.println("Ano atualizado: "
                        + updatedVehicle.getYear());
            }

        } catch (SQLException e) {
            System.out.println("Erro ao consultar veiculos.");
            e.printStackTrace();
        }
    }
}
