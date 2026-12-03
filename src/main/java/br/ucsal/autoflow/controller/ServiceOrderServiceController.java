
package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.ServiceOrderServiceDAO;
import br.ucsal.autoflow.model.Service;
import br.ucsal.autoflow.model.ServiceOrder;
import br.ucsal.autoflow.model.ServiceOrderService;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.List;

@WebServlet("/service-order-services")
public class ServiceOrderServiceController extends HttpServlet {

    private final ServiceOrderServiceDAO dao = new ServiceOrderServiceDAO();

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

            List<ServiceOrderService> items =
                    dao.findByServiceOrder(Integer.parseInt(id));

            StringBuilder json = new StringBuilder("[");

            for (int i = 0; i < items.size(); i++) {
                ServiceOrderService item = items.get(i);

                if (i > 0) json.append(",");

                json.append("{")
                        .append("\"idServiceOrderService\":").append(item.getIdServiceOrderService()).append(",")
                        .append("\"idServiceOrder\":").append(item.getServiceOrder().getIdServiceOrder()).append(",")
                        .append("\"idService\":").append(item.getService().getIdService()).append(",")
                        .append("\"serviceName\":\"").append(escape(item.getService().getName())).append("\",")
                        .append("\"laborPrice\":").append(item.getLaborPrice()).append(",")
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
            String id = request.getParameter("idServiceOrderService");

            ServiceOrder order = new ServiceOrder();
            order.setIdServiceOrder(
                    Integer.parseInt(request.getParameter("idServiceOrder"))
            );

            Service service = new Service();
            service.setIdService(
                    Integer.parseInt(request.getParameter("idService"))
            );

            BigDecimal laborPrice =
                    new BigDecimal(request.getParameter("laborPrice"));

            int quantity =
                    Integer.parseInt(request.getParameter("quantity"));

            ServiceOrderService item = new ServiceOrderService(
                    id == null || id.isBlank() ? 0 : Integer.parseInt(id),
                    order,
                    service,
                    laborPrice,
                    quantity
            );

            if (id == null || id.isBlank()) {
                int generatedId = dao.save(item);

                response.setStatus(HttpServletResponse.SC_CREATED);
                response.getWriter().write(
                        "{\"idServiceOrderService\":" + generatedId + "}"
                );
            } else {
                boolean updated = dao.update(item);

                if (!updated) {
                    response.sendError(HttpServletResponse.SC_NOT_FOUND,
                            "Service order service not found");
                    return;
                }

                response.getWriter().write(
                        "{\"message\":\"Service order service updated successfully\"}"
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
