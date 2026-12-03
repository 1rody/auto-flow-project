package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.SettingDAO;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Map;

@WebServlet("/settings")
public class SettingController extends HttpServlet {

    private final SettingDAO settingDAO = new SettingDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            Map<String, String> settings = settingDAO.findAll();
            StringBuilder json = new StringBuilder("{");
            boolean first = true;

            for (Map.Entry<String, String> entry : settings.entrySet()) {
                if (!first) json.append(",");
                first = false;

                json.append("\"").append(escape(entry.getKey())).append("\":")
                        .append("\"").append(escape(entry.getValue())).append("\"");
            }

            json.append("}");
            response.getWriter().write(json.toString());

        } catch (SQLException e) {
            throw new ServletException("Error retrieving settings", e);
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            for (Map.Entry<String, String[]> entry : request.getParameterMap().entrySet()) {
                if (!entry.getKey().matches("[a-z][a-z0-9.\\-]{0,98}")) {
                    response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                    response.getWriter().write("{\"success\":false,\"message\":\"Invalid setting key\"}");
                    return;
                }
            }

            for (Map.Entry<String, String[]> entry : request.getParameterMap().entrySet()) {
                settingDAO.save(entry.getKey(), entry.getValue()[0]);
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write("{\"success\":true}");

        } catch (SQLException e) {
            throw new ServletException("Error saving settings", e);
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
