
package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.ServiceOrderDAO;
import br.ucsal.autoflow.model.*;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;
import java.time.LocalDateTime;

@WebServlet("/service-orders")
public class ServiceOrderController extends HttpServlet {

    private final ServiceOrderDAO serviceOrderDAO = new ServiceOrderDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            ServiceOrder[] orders = serviceOrderDAO.findAll();
            StringBuilder json = new StringBuilder("[");

            for (int i = 0; i < orders.length; i++) {
                ServiceOrder order = orders[i];

                if (i > 0) json.append(",");

                json.append("{")
                        .append("\"idServiceOrder\":").append(order.getIdServiceOrder()).append(",")
                        .append("\"idVehicle\":").append(order.getVehicle().getIdVehicle()).append(",")
                        .append("\"licensePlate\":\"").append(escape(order.getVehicle().getLicensePlate())).append("\",")
                        .append("\"vehicleModel\":\"").append(escape(order.getVehicle().getModel())).append("\",")
                        .append("\"vehicleBrand\":\"").append(escape(order.getVehicle().getBrand())).append("\",")
                        .append("\"vehicleYear\":").append(order.getVehicle().getYear()).append(",")
                        .append("\"vehicleType\":\"").append(order.getVehicle().getType().name()).append("\",")
                        .append("\"clientTelephone\":\"").append(escape(order.getVehicle().getClient().getTelephone())).append("\",")
                        .append("\"clientEmail\":\"").append(escape(order.getVehicle().getClient().getEmail())).append("\",")
                        .append("\"idClient\":").append(order.getVehicle().getClient().getIdClient()).append(",")
                        .append("\"clientName\":\"").append(escape(order.getVehicle().getClient().getName())).append("\",")
                        .append("\"idMechanic\":").append(order.getMechanic().getIdMechanic()).append(",")
                        .append("\"mechanicName\":\"").append(escape(order.getMechanic().getName())).append("\",")
                        .append("\"openingDate\":\"").append(order.getOpeningDate()).append("\",")
                        .append("\"completionDate\":");

                if (order.getCompletionDate() != null) {
                    json.append("\"").append(order.getCompletionDate()).append("\"");
                } else {
                    json.append("null");
                }

                json.append(",")
                        .append("\"description\":\"").append(escape(order.getDescription())).append("\",")
                        .append("\"status\":\"").append(order.getStatus().name()).append("\"")
                        .append("}");
            }

            json.append("]");
            response.getWriter().write(json.toString());

        } catch (SQLException e) {
            throw new ServletException("Error retrieving service orders", e);
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String id = request.getParameter("idServiceOrder");
            String openingDate = request.getParameter("openingDate");
            String completionDate = request.getParameter("completionDate");

            Vehicle vehicle = new Vehicle();
            vehicle.setIdVehicle(Integer.parseInt(request.getParameter("idVehicle")));

            Mechanic mechanic = new Mechanic();
            mechanic.setIdMechanic(Integer.parseInt(request.getParameter("idMechanic")));

            ServiceOrder order = new ServiceOrder();

            order.setIdServiceOrder(
                    id == null || id.isBlank() ? 0 : Integer.parseInt(id)
            );

            order.setVehicle(vehicle);
            order.setMechanic(mechanic);

            order.setOpeningDate(
                    openingDate == null || openingDate.isBlank()
                            ? LocalDateTime.now()
                            : LocalDateTime.parse(openingDate)
            );

            order.setCompletionDate(
                    completionDate == null || completionDate.isBlank()
                            ? null
                            : LocalDateTime.parse(completionDate)
            );

            order.setDescription(request.getParameter("description"));
            order.setStatus(
                    ServiceOrderStatus.valueOf(request.getParameter("status"))
            );

            int savedId = order.getIdServiceOrder();
            if (savedId == 0) {
                savedId = serviceOrderDAO.save(order);
            } else {
                serviceOrderDAO.update(order);
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write("{\"success\":true,\"idServiceOrder\":" + savedId + "}");

        } catch (SQLException | IllegalArgumentException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write(
                    "{\"success\":false,\"message\":\"Invalid service order data\"}"
            );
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
