package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.UserDAO;
import br.ucsal.autoflow.model.User;
import br.ucsal.autoflow.model.UserRole;
import br.ucsal.autoflow.service.AuthService;

import java.sql.SQLException;

public class UserDAOSaveTest {

    public static void main(String[] args) {
        UserDAO userDAO = new UserDAO();
        AuthService authService = new AuthService();

        try {
            String passwordHash = authService.hashPassword("Teste123");

            User user = new User(
                    0,
                    "mecanico.teste2@autoflow.com",
                    passwordHash,
                    UserRole.MECHANIC,
                    true,
                    null
            );

            int idUser = userDAO.save(user);

            System.out.println("Usuario cadastrado com sucesso!");
            System.out.println("ID gerado: " + idUser);

        } catch (SQLException e) {
            System.out.println("Erro ao cadastrar usuario.");
            e.printStackTrace();
        }
    }
}