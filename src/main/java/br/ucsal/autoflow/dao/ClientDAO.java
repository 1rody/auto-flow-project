package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.Client;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class ClientDAO {

    public int save(Client client) throws SQLException {
        String sql = """
                INSERT INTO client (name, telephone, email, cpf)
                VALUES (?, ?, ?, ?)
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setString(1, client.getName());
            statement.setString(2, client.getTelephone());
            statement.setString(3, client.getEmail());
            statement.setString(4, client.getCpf());

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }

            throw new SQLException("Failed to retrieve generated client ID");
        }
    }

    public Client findById(int idClient) throws SQLException {
        String sql = "SELECT * FROM client WHERE id_client = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idClient);

            try (ResultSet result = statement.executeQuery()) {
                if (result.next()) {
                    return mapResult(result);
                }
            }
        }

        return null;
    }

    public Client[] findAll() throws SQLException {
        // TODO: Find all clients
        return null;
    }

    public void update(Client client) throws SQLException{
        // TODO: Update client information
    }

//    public void deactivate(int idClient) throws SQLException{
//        // TODO: Deactivate client
//    }
}
