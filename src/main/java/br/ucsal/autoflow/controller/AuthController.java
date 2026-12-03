package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.model.User;
import br.ucsal.autoflow.service.AuthService;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.sql.SQLException;

@WebServlet("/login")
public class AuthController extends HttpServlet {

    private final AuthService authService = new AuthService();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        String email = request.getParameter("email");
        String password = request.getParameter("password");

        try {
            User user = authService.login(email, password);

            if(user == null) {
                response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Invalid email or password");
                return;
            }

            HttpSession session = request.getSession(true);
            request.changeSessionId();

            session.setAttribute("userId", user.getIdUser());
            session.setAttribute("userEmail", user.getEmail());
            session.setAttribute("userRole", user.getUserRole());

            response.setStatus(HttpServletResponse.SC_OK);

        } catch (SQLException e) {
            throw new ServletException("Authentication error", e);
        }
    }
}
