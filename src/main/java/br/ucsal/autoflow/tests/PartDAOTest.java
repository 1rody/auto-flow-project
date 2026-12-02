package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.PartDAO;
import br.ucsal.autoflow.model.Part;

import java.sql.SQLException;

public class PartDAOTest {

    public static void main(String[] args) {
        PartDAO partDAO = new PartDAO();

        try {
            // Find by ID
            Part part = partDAO.findById(5);

            System.out.println("=== Peça encontrada ===");
            System.out.println("Nome: " + part.getName());
            System.out.println("Estoque: " + part.getQuantityInStock());
            System.out.println("Preço de custo: " + part.getCostPrice());
            System.out.println("Preço de venda: " + part.getSalePrice());

            // Find all
            System.out.println("\n=== Todas as peças ===");

            for (Part item : partDAO.findAll()) {
                System.out.println(item.getIdPart() + " - " + item.getName());
            }

            // Update
            part.setQuantityInStock(15);
            partDAO.update(part);

            System.out.println("\n=== Peça atualizada ===");

            Part updatedPart = partDAO.findById(5);

            System.out.println("Nome: " + updatedPart.getName());
            System.out.println("Novo estoque: " + updatedPart.getQuantityInStock());

        } catch (SQLException e) {
            System.out.println("Erro ao testar PartDAO.");
            e.printStackTrace();
        }
    }
}