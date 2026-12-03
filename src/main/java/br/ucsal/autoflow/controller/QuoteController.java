
package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.QuoteDAO;
import br.ucsal.autoflow.model.Quote;
import br.ucsal.autoflow.model.QuoteStatus;
import br.ucsal.autoflow.model.ServiceOrder;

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

@WebServlet("/quotes")
public class QuoteController extends HttpServlet {

    private final QuoteDAO quoteDAO = new QuoteDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String idServiceOrder = request.getParameter("idServiceOrder");

            List<Quote> quotes;

            if (idServiceOrder != null && !idServiceOrder.isBlank()) {
                quotes = quoteDAO.findByServiceOrder(Integer.parseInt(idServiceOrder));
            } else {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                response.getWriter().write(
                        "{\"success\":false,\"message\":\"idServiceOrder is required\"}"
                );
                return;
            }

            StringBuilder json = new StringBuilder("[");

            for (int i = 0; i < quotes.size(); i++) {
                Quote quote = quotes.get(i);

                if (i > 0) json.append(",");

                json.append("{")
                        .append("\"idQuote\":").append(quote.getIdQuote()).append(",")
                        .append("\"idServiceOrder\":").append(quote.getServiceOrder().getIdServiceOrder()).append(",")
                        .append("\"creationDate\":\"").append(quote.getCreationDate()).append("\",")
                        .append("\"totalAmount\":").append(quote.getTotalAmount()).append(",")
                        .append("\"status\":\"").append(quote.getStatus().name()).append("\"")
                        .append("}");
            }

            json.append("]");
            response.getWriter().write(json.toString());

        } catch (SQLException | IllegalArgumentException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write(
                    "{\"success\":false,\"message\":\"Error retrieving quotes\"}"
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
            String id = request.getParameter("idQuote");

            Quote quote = new Quote();

            quote.setIdQuote(
                    id == null || id.isBlank() ? 0 : Integer.parseInt(id)
            );

            ServiceOrder order = new ServiceOrder();
            order.setIdServiceOrder(
                    Integer.parseInt(request.getParameter("idServiceOrder"))
            );

            quote.setServiceOrder(order);

            String creationDate = request.getParameter("creationDate");

            quote.setCreationDate(
                    creationDate == null || creationDate.isBlank()
                            ? LocalDateTime.now()
                            : LocalDateTime.parse(creationDate)
            );

            quote.setTotalAmount(
                    new BigDecimal(request.getParameter("totalAmount"))
            );

            quote.setStatus(
                    QuoteStatus.valueOf(request.getParameter("status"))
            );

            if (quote.getIdQuote() == 0) {
                int generatedId = quoteDAO.save(quote);

                response.getWriter().write(
                        "{\"success\":true,\"idQuote\":" + generatedId + "}"
                );
            } else {
                boolean updated = quoteDAO.update(quote);

                if (!updated) {
                    response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                    response.getWriter().write(
                            "{\"success\":false,\"message\":\"Quote not found\"}"
                    );
                    return;
                }

                response.getWriter().write("{\"success\":true}");
            }

            response.setStatus(HttpServletResponse.SC_OK);

        } catch (SQLException | IllegalArgumentException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write(
                    "{\"success\":false,\"message\":\"Invalid quote data\"}"
            );
        }
    }
}
