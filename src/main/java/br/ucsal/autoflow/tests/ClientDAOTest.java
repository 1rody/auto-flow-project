
package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.dao.ClientDAO;
import br.ucsal.autoflow.model.Client;

import java.sql.SQLException;

public class ClientDAOTest {

    public static void main(String[] args) {
        ClientDAO clientDAO = new ClientDAO();

        try {
            // Test findById
            System.out.println("=== BUSCAR CLIENTE POR ID ===");

            Client client = clientDAO.findById(5);

            if (client != null) {
                System.out.println("ID: " + client.getIdClient());
                System.out.println("Nome: " + client.getName());
                System.out.println("Telefone: " + client.getTelephone());
                System.out.println("Email: " + client.getEmail());
                System.out.println("CPF: " + client.getCpf());
            } else {
                System.out.println("Cliente nao encontrado.");
            }

            // Test findAll
            System.out.println("\n=== LISTAR CLIENTES ===");

            Client[] clients = clientDAO.findAll();

            for (Client currentClient : clients) {
                System.out.println(
                        currentClient.getIdClient() + " - " +
                                currentClient.getName()
                );
            }

            System.out.println("Total de clientes: " + clients.length);

            // Test update
            System.out.println("\n=== ATUALIZAR CLIENTE ===");

            Client clientToUpdate = clientDAO.findById(5);

            if (clientToUpdate != null) {
                clientToUpdate.setTelephone("71988887777");

                clientDAO.update(clientToUpdate);

                Client updatedClient = clientDAO.findById(5);

                System.out.println("Telefone atualizado: "
                        + updatedClient.getTelephone());
            }

        } catch (SQLException e) {
            System.out.println("Erro ao consultar clientes.");
            e.printStackTrace();
        }
    }
}
