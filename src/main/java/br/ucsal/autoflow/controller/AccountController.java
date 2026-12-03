package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.UserDAO;
import br.ucsal.autoflow.model.User;
import br.ucsal.autoflow.service.AuthService;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.mindrot.jbcrypt.BCrypt;

import java.io.IOException;
import java.sql.SQLException;

@WebServlet({"/change-password", "/change-email"})
public class AccountController extends HttpServlet {

    private final UserDAO userDAO = new UserDAO();
    private final AuthService authService = new AuthService();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            HttpSession session = request.getSession(false);
            User user = userDAO.findByEmail(String.valueOf(session.getAttribute("userEmail")));

            String currentPassword = request.getParameter("currentPassword");

            if (user == null || currentPassword == null
                    || !BCrypt.checkpw(currentPassword, user.getPasswordHash())) {
                response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                response.getWriter().write("{\"success\":false,\"message\":\"Current password is incorrect\"}");
                return;
            }

            if (request.getServletPath().equals("/change-password")) {
                String newPassword = request.getParameter("newPassword");

                if (newPassword == null || newPassword.length() < 8) {
                    response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                    response.getWriter().write("{\"success\":false,\"message\":\"Invalid new password\"}");
                    return;
                }

                user.setPasswordHash(authService.hashPassword(newPassword));
                userDAO.update(user);
            } else {
                String newEmail = request.getParameter("newEmail");

                if (newEmail == null || !newEmail.contains("@") || newEmail.length() > 120) {
                    response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                    response.getWriter().write("{\"success\":false,\"message\":\"Invalid new email\"}");
                    return;
                }

                user.setEmail(newEmail.trim());
                userDAO.update(user);
                session.setAttribute("userEmail", user.getEmail());
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write("{\"success\":true}");

        } catch (SQLException e) {
            if ("23505".equals(e.getSQLState())) {
                response.setStatus(HttpServletResponse.SC_CONFLICT);
                response.getWriter().write("{\"success\":false,\"message\":\"Email already registered\"}");
                return;
            }

            throw new ServletException("Error updating account", e);
        }
    }
}
