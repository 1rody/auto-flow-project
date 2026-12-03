
package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.MechanicDAO;
import br.ucsal.autoflow.model.Mechanic;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;

@WebServlet("/mechanics")
public class MechanicController extends HttpServlet {

    private final MechanicDAO mechanicDAO = new MechanicDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            Mechanic[] mechanics = mechanicDAO.findAll();
            StringBuilder json = new StringBuilder("[");

            for (int i = 0; i < mechanics.length; i++) {
                Mechanic mechanic = mechanics[i];

                if (i > 0) json.append(",");

                json.append("{")
                        .append("\"idMechanic\":").append(mechanic.getIdMechanic()).append(",")
                        .append("\"name\":\"").append(escape(mechanic.getName())).append("\",")
                        .append("\"telephone\":\"").append(escape(mechanic.getTelephone())).append("\",")
                        .append("\"speciality\":\"").append(escape(mechanic.getSpeciality())).append("\"")
                        .append("}");
            }

            json.append("]");
            response.getWriter().write(json.toString());

        } catch (SQLException e) {
            throw new ServletException("Error retrieving mechanics", e);
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String id = request.getParameter("idMechanic");

            Mechanic mechanic = new Mechanic();

            mechanic.setIdMechanic(
                    id == null || id.isBlank() ? 0 : Integer.parseInt(id)
            );

            mechanic.setName(request.getParameter("name"));
            mechanic.setTelephone(request.getParameter("telephone"));
            mechanic.setSpeciality(request.getParameter("speciality"));

            if (mechanic.getIdMechanic() == 0) {
                mechanicDAO.save(mechanic);
            } else {
                mechanicDAO.update(mechanic);
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write("{\"success\":true}");

        } catch (SQLException | IllegalArgumentException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write(
                    "{\"success\":false,\"message\":\"Invalid mechanic data\"}"
            );
        }
    }

    @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            int id = Integer.parseInt(request.getParameter("idMechanic"));

            if (!mechanicDAO.delete(id)) {
                response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                response.getWriter().write("{\"success\":false,\"message\":\"Mechanic not found\"}");
                return;
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write("{\"success\":true}");

        } catch (NumberFormatException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write("{\"success\":false,\"message\":\"Invalid mechanic id\"}");
        } catch (SQLException e) {
            if ("23503".equals(e.getSQLState())) {
                response.setStatus(HttpServletResponse.SC_CONFLICT);
                response.getWriter().write("{\"success\":false,\"message\":\"Mechanic is in use and cannot be deleted\"}");
                return;
            }

            throw new ServletException("Error deleting mechanic", e);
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
