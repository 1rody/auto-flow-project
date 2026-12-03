package br.ucsal.autoflow.filter;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebFilter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;

@WebFilter(urlPatterns = {
        "/pages/*", "/me", "/change-password", "/change-email", "/settings", "/clients", "/vehicles", "/mechanics", "/parts", "/services",
        "/service-orders", "/service-order-parts", "/service-order-services", "/quotes", "/payments"
})
public class AuthFilter implements Filter {
    @Override
    public void doFilter(jakarta.servlet.ServletRequest req, jakarta.servlet.ServletResponse res,
                         FilterChain chain) throws IOException, ServletException {
        HttpServletRequest request = (HttpServletRequest) req;
        HttpServletResponse response = (HttpServletResponse) res;
        HttpSession session = request.getSession(false);

        if (session == null || session.getAttribute("userId") == null) {
            String path = request.getServletPath();
            if (path.startsWith("/pages/")) {
                response.sendRedirect(request.getContextPath() + "/index.html");
            } else {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.setContentType("application/json");
                response.setCharacterEncoding("UTF-8");
                response.getWriter().write("{\"success\":false,\"message\":\"Authentication required\"}");
            }
            return;
        }
        chain.doFilter(req, res);
    }
}
