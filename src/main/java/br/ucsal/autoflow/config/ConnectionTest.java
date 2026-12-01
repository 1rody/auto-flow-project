
package br.ucsal.autoflow.config;

import java.sql.Connection;

public class ConnectionTest {

    public static void main(String[] args) {

        try (Connection connection = DatabaseConnection.getConnection()) {
            System.out.println("Conexao realizada com sucesso!");
            System.out.println("Banco: " + connection.getCatalog());

        } catch (Exception e) {
            System.out.println("Erro ao conectar com o banco!");
            e.printStackTrace();
        }
    }
}
