
package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.PaymentDAO;
import br.ucsal.autoflow.model.Payment;
import br.ucsal.autoflow.model.PaymentMethod;
import br.ucsal.autoflow.model.Quote;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.util.List;

@WebServlet("/payments")
public class PaymentController extends HttpServlet {

    private final PaymentDAO paymentDAO = new PaymentDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String idQuote = request.getParameter("idQuote");

            if (idQuote == null || idQuote.isBlank()) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                response.getWriter().write(
                        "{\"success\":false,\"message\":\"idQuote is required\"}"
                );
                return;
            }

            List<Payment> payments =
                    paymentDAO.findByQuote(Integer.parseInt(idQuote));

            StringBuilder json = new StringBuilder("[");

            for (int i = 0; i < payments.size(); i++) {
                Payment payment = payments.get(i);

                if (i > 0) json.append(",");

                json.append("{")
                        .append("\"idPayment\":").append(payment.getIdPayment()).append(",")
                        .append("\"idQuote\":").append(payment.getQuote().getIdQuote()).append(",")
                        .append("\"paymentDate\":\"").append(payment.getPaymentDate()).append("\",")
                        .append("\"amount\":").append(payment.getAmount()).append(",")
                        .append("\"paymentMethod\":\"").append(payment.getPaymentMethod().name()).append("\"")
                        .append("}");
            }

            json.append("]");
            response.getWriter().write(json.toString());

        } catch (SQLException | IllegalArgumentException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write(
                    "{\"success\":false,\"message\":\"Error retrieving payments\"}"
            );
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String id = request.getParameter("idPayment");

            Payment payment = new Payment();

            payment.setIdPayment(
                    id == null || id.isBlank() ? 0 : Integer.parseInt(id)
            );

            Quote quote = new Quote();
            quote.setIdQuote(
                    Integer.parseInt(request.getParameter("idQuote"))
            );

            payment.setQuote(quote);

            String paymentDate = request.getParameter("paymentDate");

            payment.setPaymentDate(
                    paymentDate == null || paymentDate.isBlank()
                            ? LocalDateTime.now()
                            : LocalDateTime.parse(paymentDate)
            );

            payment.setAmount(
                    new BigDecimal(request.getParameter("amount"))
            );

            payment.setPaymentMethod(
                    PaymentMethod.valueOf(request.getParameter("paymentMethod"))
            );

            if (payment.getIdPayment() == 0) {
                int generatedId = paymentDAO.save(payment);

                response.getWriter().write(
                        "{\"success\":true,\"idPayment\":" + generatedId + "}"
                );
            } else {
                boolean updated = paymentDAO.update(payment);

                if (!updated) {
                    response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                    response.getWriter().write(
                            "{\"success\":false,\"message\":\"Payment not found\"}"
                    );
                    return;
                }

                response.getWriter().write("{\"success\":true}");
            }

            response.setStatus(HttpServletResponse.SC_OK);

        } catch (SQLException | IllegalArgumentException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write(
                    "{\"success\":false,\"message\":\"Invalid payment data\"}"
            );
        }
    }
}
