
package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.ServiceOrderPartDAO;
import br.ucsal.autoflow.model.ServiceOrderPart;

import java.math.BigDecimal;
import java.sql.SQLException;

public class ServiceOrderPartDAOTest {

    public static void main(String[] args) {
        ServiceOrderPartDAO dao = new ServiceOrderPartDAO();

        try {
            // Find by ID
            ServiceOrderPart item = dao.findById(5);

            System.out.println("=== Associação encontrada ===");
            System.out.println("ID: " + item.getIdServiceOrderPart());
            System.out.println("OS: " + item.getServiceOrder().getIdServiceOrder());
            System.out.println("Peça: " + item.getPart().getName());
            System.out.println("Quantidade: " + item.getQuantity());
            System.out.println("Preço unitário: " + item.getUnitPrice());
            System.out.println("Custo unitário: " + item.getUnitCost());

            // Find by Service Order
            System.out.println("\n=== Peças da OS 4 ===");

            for (ServiceOrderPart part : dao.findByServiceOrder(4)) {
                System.out.println(
                        part.getPart().getName() +
                                " - Quantidade: " + part.getQuantity()
                );
            }

            // Update
            item.setQuantity(3);
            item.setUnitPrice(new BigDecimal("42.90"));
            dao.update(item);

            System.out.println("\n=== Associação atualizada ===");

            ServiceOrderPart updatedItem = dao.findById(5);

            System.out.println("Nova quantidade: " + updatedItem.getQuantity());
            System.out.println("Novo preço: " + updatedItem.getUnitPrice());

        } catch (SQLException e) {
            System.out.println("Erro ao testar ServiceOrderPartDAO.");
            e.printStackTrace();
        }
    }
}
