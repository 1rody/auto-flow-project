
package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.PaymentDAO;
import br.ucsal.autoflow.model.Payment;
import br.ucsal.autoflow.model.PaymentMethod;

import java.math.BigDecimal;
import java.sql.SQLException;

public class PaymentDAOTest {

    public static void main(String[] args) {
        PaymentDAO dao = new PaymentDAO();

        try {
            // Find by ID
            Payment payment = dao.findById(3);

            System.out.println("=== Pagamento encontrado ===");
            System.out.println("ID: " + payment.getIdPayment());
            System.out.println("Orçamento: " + payment.getQuote().getIdQuote());
            System.out.println("Data: " + payment.getPaymentDate());
            System.out.println("Valor: " + payment.getAmount());
            System.out.println("Método: " + payment.getPaymentMethod());

            // Find by Quote
            System.out.println("\n=== Pagamentos do orçamento 4 ===");

            for (Payment item : dao.findByQuote(4)) {
                System.out.println(
                        "Pagamento " + item.getIdPayment() +
                                " - Valor: " + item.getAmount() +
                                " - Método: " + item.getPaymentMethod()
                );
            }

            // Update
            payment.setAmount(new BigDecimal("250.00"));
            payment.setPaymentMethod(PaymentMethod.CREDIT_CARD);
            dao.update(payment);

            System.out.println("\n=== Pagamento atualizado ===");

            Payment updatedPayment = dao.findById(3);

            System.out.println("Novo valor: " + updatedPayment.getAmount());
            System.out.println("Novo método: " + updatedPayment.getPaymentMethod());

        } catch (SQLException e) {
            System.out.println("Erro ao testar PaymentDAO.");
            e.printStackTrace();
        }
    }
}
