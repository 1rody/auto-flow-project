package br.ucsal.autoflow.service;

import br.ucsal.autoflow.dao.UserDAO;
import br.ucsal.autoflow.model.User;
import org.mindrot.jbcrypt.BCrypt;

import java.sql.SQLException;

public class AuthService {

    private final UserDAO userDAO = new UserDAO();

    public User login(String email, String password) throws SQLException {
        User user = userDAO.findByEmail(email);

        if(user == null || !user.isActive()) {
            return null;
        }

        String storedHash = user.getPasswordHash();
        if (password == null || storedHash == null || storedHash.isBlank()) {
            return null;
        }

        try {
            if (!BCrypt.checkpw(password, storedHash)) {
                return null;
            }
        } catch (IllegalArgumentException invalidHash) {
            return null;
        }

        return user;
    }

    public String hashPassword(String password) {
        return BCrypt.hashpw(password, BCrypt.gensalt());
    }
}
