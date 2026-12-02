
package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.ServiceOrderDAO;
import br.ucsal.autoflow.model.*;

import java.sql.SQLException;
import java.time.LocalDateTime;

public class ServiceOrderDAOTest {

    public static void main(String[] args) {
        ServiceOrderDAO serviceOrderDAO = new ServiceOrderDAO();

        try {
            // Find by ID
            ServiceOrder order = serviceOrderDAO.findById(4);

            System.out.println("=== Ordem encontrada ===");
            System.out.println("ID: " + order.getIdServiceOrder());
            System.out.println("Descrição: " + order.getDescription());
            System.out.println("Status: " + order.getStatus());
            System.out.println("Veículo: " + order.getVehicle().getModel());
            System.out.println("Placa: " + order.getVehicle().getLicensePlate());
            System.out.println("Cliente: " + order.getVehicle().getClient().getName());
            System.out.println("Mecânico: " + order.getMechanic().getName());

            // Find all
            System.out.println("\n=== Todas as ordens ===");

            for (ServiceOrder item : serviceOrderDAO.findAll()) {
                System.out.println(
                        "OS " + item.getIdServiceOrder() +
                                " - " + item.getVehicle().getLicensePlate() +
                                " - " + item.getStatus()
                );
            }

            // Update
            order.setDescription("Motor apresenta ruído e precisa de avaliação.");
            order.setStatus(ServiceOrderStatus.IN_PROGRESS);
            serviceOrderDAO.update(order);

            System.out.println("\n=== Ordem atualizada ===");

            ServiceOrder updatedOrder = serviceOrderDAO.findById(4);

            System.out.println("Descrição: " + updatedOrder.getDescription());
            System.out.println("Status: " + updatedOrder.getStatus());

        } catch (SQLException e) {
            System.out.println("Erro ao testar ServiceOrderDAO.");
            e.printStackTrace();
        }
    }
}
