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

        if(!BCrypt.checkpw(password, user.getPasswordHash())) {
            return null;
        }

        return user;
    }

    public String hashPassword(String password) {
        return BCrypt.hashpw(password, BCrypt.gensalt());
    }
}
