
package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.ClientDAO;
import br.ucsal.autoflow.model.Client;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;

@WebServlet("/clients")
public class ClientController extends HttpServlet {

    private final ClientDAO clientDAO = new ClientDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            Client[] clients = clientDAO.findAll();
            StringBuilder json = new StringBuilder("[");

            for (int i = 0; i < clients.length; i++) {
                Client client = clients[i];

                if (i > 0) json.append(",");

                json.append("{")
                        .append("\"idClient\":").append(client.getIdClient()).append(",")
                        .append("\"name\":\"").append(escape(client.getName())).append("\",")
                        .append("\"telephone\":\"").append(escape(client.getTelephone())).append("\",")
                        .append("\"email\":\"").append(escape(client.getEmail())).append("\",")
                        .append("\"cpf\":\"").append(escape(client.getCpf())).append("\"")
                        .append("}");
            }

            json.append("]");
            response.getWriter().write(json.toString());

        } catch (SQLException e) {
            throw new ServletException("Error retrieving clients", e);
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String id = request.getParameter("idClient");

            Client client = new Client(
                    id == null || id.isBlank() ? 0 : Integer.parseInt(id),
                    request.getParameter("name"),
                    request.getParameter("telephone"),
                    request.getParameter("email"),
                    request.getParameter("cpf")
            );

            if (client.getIdClient() == 0) {
                int generatedId = clientDAO.save(client);
                client.setIdClient(generatedId);
            } else {
                clientDAO.update(client);
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write("{\"success\":true}");

        } catch (SQLException e) {
            if ("23505".equals(e.getSQLState())) {
                response.setStatus(HttpServletResponse.SC_CONFLICT);
                response.getWriter().write("{\"success\":false,\"message\":\"CPF or email already registered\"}");
                return;
            }

            if ("22001".equals(e.getSQLState())) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                response.getWriter().write("{\"success\":false,\"message\":\"Client data too long\"}");
                return;
            }

            throw new ServletException("Error saving client", e);
        } catch (NumberFormatException e) {
            throw new ServletException("Error saving client", e);
        }
    }

    @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            int id = Integer.parseInt(request.getParameter("idClient"));

            if (!clientDAO.delete(id)) {
                response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                response.getWriter().write("{\"success\":false,\"message\":\"Client not found\"}");
                return;
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write("{\"success\":true}");

        } catch (NumberFormatException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write("{\"success\":false,\"message\":\"Invalid client id\"}");
        } catch (SQLException e) {
            if ("23503".equals(e.getSQLState())) {
                response.setStatus(HttpServletResponse.SC_CONFLICT);
                response.getWriter().write("{\"success\":false,\"message\":\"Client is in use and cannot be deleted\"}");
                return;
            }

            throw new ServletException("Error deleting client", e);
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
