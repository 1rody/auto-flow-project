package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.model.User;
import br.ucsal.autoflow.service.AuthService;

import java.sql.SQLException;

public class AuthServiceTest {

    public static void main(String[] args) {
        AuthService authService = new AuthService();

        try {
            User user = authService.login(
                    "admin@autoflow.com.br",
                    "AutoFlow@123"
            );

            if (user != null) {
                System.out.println("Login realizado com sucesso!");
                System.out.println("Usuario: " + user.getEmail());
                System.out.println("Papel: " + user.getUserRole());
            } else {
                System.out.println("Email ou senha incorretos.");
            }

        } catch (SQLException e) {
            System.out.println("Erro durante a autenticacao.");
            e.printStackTrace();
        }
    }
}