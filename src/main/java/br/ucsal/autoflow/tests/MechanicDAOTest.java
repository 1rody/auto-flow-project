
package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.MechanicDAO;
import br.ucsal.autoflow.model.Mechanic;

import java.sql.SQLException;

public class MechanicDAOTest {

    public static void main(String[] args) {
        MechanicDAO mechanicDAO = new MechanicDAO();

        try {
            // Test findById
            System.out.println("=== BUSCAR MECANICO POR ID ===");

            Mechanic mechanic = mechanicDAO.findById(4);

            if (mechanic != null) {
                System.out.println("ID: " + mechanic.getIdMechanic());
                System.out.println("Nome: " + mechanic.getName());
                System.out.println("Telefone: " + mechanic.getTelephone());
                System.out.println("Especialidade: " + mechanic.getSpeciality());
            } else {
                System.out.println("Mecanico nao encontrado.");
            }

            // Test findAll
            System.out.println("\n=== LISTAR MECANICOS ===");

            Mechanic[] mechanics = mechanicDAO.findAll();

            for (Mechanic currentMechanic : mechanics) {
                System.out.println(
                        currentMechanic.getIdMechanic() + " - " +
                                currentMechanic.getName() + " - " +
                                currentMechanic.getSpeciality()
                );
            }

            System.out.println("Total de mecanicos: " + mechanics.length);

            // Test update
            System.out.println("\n=== ATUALIZAR MECANICO ===");

            Mechanic mechanicToUpdate = mechanicDAO.findById(4);

            if (mechanicToUpdate != null) {
                mechanicToUpdate.setSpeciality("Motor e Injeção Eletrônica");

                mechanicDAO.update(mechanicToUpdate);

                Mechanic updatedMechanic = mechanicDAO.findById(4);

                System.out.println("Especialidade atualizada: "
                        + updatedMechanic.getSpeciality());
            }

        } catch (SQLException e) {
            System.out.println("Erro ao consultar mecanicos.");
            e.printStackTrace();
        }


    }
}
