
package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.QuoteDAO;
import br.ucsal.autoflow.model.Quote;
import br.ucsal.autoflow.model.QuoteStatus;

import java.math.BigDecimal;
import java.sql.SQLException;

public class QuoteDAOTest {

    public static void main(String[] args) {
        QuoteDAO dao = new QuoteDAO();

        try {
            // Find by ID
            Quote quote = dao.findById(4);

            System.out.println("=== Orçamento encontrado ===");
            System.out.println("ID: " + quote.getIdQuote());
            System.out.println("OS: " + quote.getServiceOrder().getIdServiceOrder());
            System.out.println("Data: " + quote.getCreationDate());
            System.out.println("Valor: " + quote.getTotalAmount());
            System.out.println("Status: " + quote.getStatus());

            // Find by Service Order
            System.out.println("\n=== Orçamentos da OS 4 ===");

            for (Quote item : dao.findByServiceOrder(4)) {
                System.out.println(
                        "Orçamento " + item.getIdQuote() +
                                " - Valor: " + item.getTotalAmount() +
                                " - Status: " + item.getStatus()
                );
            }

            // Update
            quote.setTotalAmount(new BigDecimal("550.00"));
            quote.setStatus(QuoteStatus.APPROVED);
            dao.update(quote);

            System.out.println("\n=== Orçamento atualizado ===");

            Quote updatedQuote = dao.findById(4);

            System.out.println("Novo valor: " + updatedQuote.getTotalAmount());
            System.out.println("Novo status: " + updatedQuote.getStatus());

        } catch (SQLException e) {
            System.out.println("Erro ao testar QuoteDAO.");
            e.printStackTrace();
        }
    }
}
