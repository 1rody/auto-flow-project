
package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.ServiceDAO;
import br.ucsal.autoflow.model.Service;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;

@WebServlet("/services")
public class ServiceController extends HttpServlet {

    private final ServiceDAO serviceDAO = new ServiceDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            Service[] services = serviceDAO.findAll();
            StringBuilder json = new StringBuilder("[");

            for (int i = 0; i < services.length; i++) {
                Service service = services[i];

                if (i > 0) json.append(",");

                json.append("{")
                        .append("\"idService\":").append(service.getIdService()).append(",")
                        .append("\"name\":\"").append(escape(service.getName())).append("\",")
                        .append("\"description\":\"").append(escape(service.getDescription())).append("\",")
                        .append("\"laborPrice\":").append(service.getLaborPrice())
                        .append("}");
            }

            json.append("]");
            response.getWriter().write(json.toString());

        } catch (SQLException e) {
            throw new ServletException("Error retrieving services", e);
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String id = request.getParameter("idService");

            Service service = new Service();
            service.setIdService(
                    id == null || id.isBlank() ? 0 : Integer.parseInt(id)
            );
            service.setName(request.getParameter("name"));
            service.setDescription(request.getParameter("description"));
            service.setLaborPrice(
                    new BigDecimal(request.getParameter("laborPrice"))
            );

            if (service.getIdService() == 0) {
                serviceDAO.save(service);
            } else {
                serviceDAO.update(service);
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write("{\"success\":true}");

        } catch (SQLException | IllegalArgumentException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write("{\"success\":false,\"message\":\"Invalid service data\"}");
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
