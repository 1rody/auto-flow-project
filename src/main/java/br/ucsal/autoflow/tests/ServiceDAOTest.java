
package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.ServiceDAO;
import br.ucsal.autoflow.model.Service;

import java.sql.SQLException;
import java.math.BigDecimal;

public class ServiceDAOTest {

    public static void main(String[] args) {
        ServiceDAO serviceDAO = new ServiceDAO();

        try {
            // Find by ID
            Service service = serviceDAO.findById(4);

            System.out.println("=== Serviço encontrado ===");
            System.out.println("Nome: " + service.getName());
            System.out.println("Descrição: " + service.getDescription());
            System.out.println("Preço: " + service.getLaborPrice());

            // Find all
            System.out.println("\n=== Todos os serviços ===");

            for (Service item : serviceDAO.findAll()) {
                System.out.println(
                        item.getIdService() + " - " +
                                item.getName() + " - " +
                                item.getLaborPrice()
                );
            }

            // Update
            service.setLaborPrice(new BigDecimal("150.00"));
            serviceDAO.update(service);

            System.out.println("\n=== Serviço atualizado ===");

            Service updatedService = serviceDAO.findById(4);

            System.out.println("Nome: " + updatedService.getName());
            System.out.println("Novo preço: " + updatedService.getLaborPrice());

        } catch (SQLException e) {
            System.out.println("Erro ao testar ServiceDAO.");
            e.printStackTrace();
        }
    }
}
