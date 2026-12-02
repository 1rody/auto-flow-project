package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.UserDAO;
import br.ucsal.autoflow.model.User;

import java.sql.SQLException;

public class UserDAOTest {
    public static void main(String[] args) {
        UserDAO userDAO = new UserDAO();

        try {
            User user = userDAO.findByEmail("admin@autoflow.com");

            if (user != null) {
                System.out.println("Usuario encontrado!");
                System.out.println("ID: " + user.getIdUser());
                System.out.println("Email: " + user.getEmail());
                System.out.println("Papel: " + user.getUserRole());
                System.out.println("Ativo: " + user.isActive());

                if (user.getMechanic() != null) {
                    System.out.println("Mecanico: " + user.getMechanic().getName());
                }
            } else {
                System.out.println("Usuario nao encontrado.");
            }

        } catch (SQLException e) {
            System.out.println("Erro ao consultar usuario.");
            e.printStackTrace();
        }
    }
}
