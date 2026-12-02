
package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.ServiceOrderServiceDAO;
import br.ucsal.autoflow.model.ServiceOrderService;

import java.math.BigDecimal;
import java.sql.SQLException;

public class ServiceOrderServiceDAOTest {

    public static void main(String[] args) {
        ServiceOrderServiceDAO dao = new ServiceOrderServiceDAO();

        try {
            // Find by ID
            ServiceOrderService item = dao.findById(4);

            System.out.println("=== Serviço encontrado ===");
            System.out.println("ID: " + item.getIdServiceOrderService());
            System.out.println("OS: " + item.getServiceOrder().getIdServiceOrder());
            System.out.println("Serviço: " + item.getService().getName());
            System.out.println("Quantidade: " + item.getQuantity());
            System.out.println("Valor da mão de obra: " + item.getLaborPrice());

            // Find by Service Order
            System.out.println("\n=== Serviços da OS 4 ===");

            for (ServiceOrderService service : dao.findByServiceOrder(4)) {
                System.out.println(
                        service.getService().getName() +
                                " - Quantidade: " + service.getQuantity()
                );
            }

            // Update
            item.setQuantity(2);
            item.setLaborPrice(new BigDecimal("160.00"));
            dao.update(item);

            System.out.println("\n=== Associação atualizada ===");

            ServiceOrderService updatedItem = dao.findById(4);

            System.out.println("Nova quantidade: " + updatedItem.getQuantity());
            System.out.println("Novo valor: " + updatedItem.getLaborPrice());

        } catch (SQLException e) {
            System.out.println("Erro ao testar ServiceOrderServiceDAO.");
            e.printStackTrace();
        }
    }
}
