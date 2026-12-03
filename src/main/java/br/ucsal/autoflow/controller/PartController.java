
package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.PartDAO;
import br.ucsal.autoflow.model.Part;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;

@WebServlet("/parts")
public class PartController extends HttpServlet {

    private final PartDAO partDAO = new PartDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            Part[] parts = partDAO.findAll();
            StringBuilder json = new StringBuilder("[");

            for (int i = 0; i < parts.length; i++) {
                Part part = parts[i];

                if (i > 0) json.append(",");

                json.append("{")
                        .append("\"idPart\":").append(part.getIdPart()).append(",")
                        .append("\"name\":\"").append(escape(part.getName())).append("\",")
                        .append("\"description\":\"").append(escape(part.getDescription())).append("\",")
                        .append("\"quantityInStock\":").append(part.getQuantityInStock()).append(",")
                        .append("\"costPrice\":").append(part.getCostPrice()).append(",")
                        .append("\"salePrice\":").append(part.getSalePrice())
                        .append("}");
            }

            json.append("]");
            response.getWriter().write(json.toString());

        } catch (SQLException e) {
            throw new ServletException("Error retrieving parts", e);
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String id = request.getParameter("idPart");

            Part part = new Part();
            part.setIdPart(id == null || id.isBlank() ? 0 : Integer.parseInt(id));
            part.setName(request.getParameter("name"));
            part.setDescription(request.getParameter("description"));
            part.setQuantityInStock(Integer.parseInt(request.getParameter("quantityInStock")));
            part.setCostPrice(new BigDecimal(request.getParameter("costPrice")));
            part.setSalePrice(new BigDecimal(request.getParameter("salePrice")));

            if (part.getIdPart() == 0) {
                partDAO.save(part);
            } else {
                partDAO.update(part);
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write("{\"success\":true}");

        } catch (SQLException | IllegalArgumentException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write("{\"success\":false,\"message\":\"Invalid part data\"}");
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
