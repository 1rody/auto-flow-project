
package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.ServiceOrderPartDAO;
import br.ucsal.autoflow.model.Part;
import br.ucsal.autoflow.model.ServiceOrder;
import br.ucsal.autoflow.model.ServiceOrderPart;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;

@WebServlet("/service-order-parts")
public class ServiceOrderPartController extends HttpServlet {

    private final ServiceOrderPartDAO dao = new ServiceOrderPartDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String id = request.getParameter("idServiceOrder");

            if (id == null || id.isBlank()) {
                response.sendError(HttpServletResponse.SC_BAD_REQUEST,
                        "idServiceOrder is required");
                return;
            }

            ServiceOrderPart[] items =
                    dao.findByServiceOrder(Integer.parseInt(id));

            StringBuilder json = new StringBuilder("[");

            for (int i = 0; i < items.length; i++) {
                ServiceOrderPart item = items[i];

                if (i > 0) json.append(",");

                json.append("{")
                        .append("\"idServiceOrderPart\":").append(item.getIdServiceOrderPart()).append(",")
                        .append("\"idServiceOrder\":").append(item.getServiceOrder().getIdServiceOrder()).append(",")
                        .append("\"idPart\":").append(item.getPart().getIdPart()).append(",")
                        .append("\"partName\":\"").append(escape(item.getPart().getName())).append("\",")
                        .append("\"unitPrice\":").append(item.getUnitPrice()).append(",")
                        .append("\"unitCost\":").append(item.getUnitCost()).append(",")
                        .append("\"quantity\":").append(item.getQuantity())
                        .append("}");
            }

            json.append("]");
            response.getWriter().write(json.toString());

        } catch (SQLException | IllegalArgumentException e) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, e.getMessage());
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String id = request.getParameter("idServiceOrderPart");

            ServiceOrderPart item = new ServiceOrderPart();

            if (id != null && !id.isBlank()) {
                item.setIdServiceOrderPart(Integer.parseInt(id));
            }

            ServiceOrder order = new ServiceOrder();
            order.setIdServiceOrder(
                    Integer.parseInt(request.getParameter("idServiceOrder"))
            );

            Part part = new Part();
            part.setIdPart(Integer.parseInt(request.getParameter("idPart")));

            item.setServiceOrder(order);
            item.setPart(part);
            item.setUnitPrice(new BigDecimal(request.getParameter("unitPrice")));
            item.setUnitCost(new BigDecimal(request.getParameter("unitCost")));
            item.setQuantity(Integer.parseInt(request.getParameter("quantity")));

            if (id == null || id.isBlank()) {
                int generatedId = dao.save(item);

                response.setStatus(HttpServletResponse.SC_CREATED);
                response.getWriter().write(
                        "{\"idServiceOrderPart\":" + generatedId + "}"
                );
            } else {
                dao.update(item);

                response.getWriter().write(
                        "{\"message\":\"Service order part updated successfully\"}"
                );
            }

        } catch (SQLException | IllegalArgumentException e) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, e.getMessage());
        }
    }

    private String escape(String value) {
        if (value == null) return "";

        return value.replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r");
    }
}
