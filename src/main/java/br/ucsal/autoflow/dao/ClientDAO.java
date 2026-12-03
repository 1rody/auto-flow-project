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
        String sql = "SELECT * FROM client ORDER BY name";
        List<Client> clients = new ArrayList<>();

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet result = statement.executeQuery()) {

            while (result.next()) {
                clients.add(mapResult(result));
            }
        }

        return clients.toArray(new Client[0]);
    }

    public void update(Client client) throws SQLException{
        String sql = """
                UPDATE client
                SET name = ?, telephone = ?, email = ?, cpf = ?
                WHERE id_client = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, client.getName());
            statement.setString(2, client.getTelephone());
            statement.setString(3, client.getEmail());
            statement.setString(4, client.getCpf());
            statement.setInt(5, client.getIdClient());

            statement.executeUpdate();
        }
    }

    public boolean delete(int idClient) throws SQLException {
        String sql = "DELETE FROM client WHERE id_client = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idClient);

            return statement.executeUpdate() > 0;
        }
    }

    private Client mapResult(ResultSet result) throws SQLException {
        Client client = new Client();

        client.setIdClient(result.getInt("id_client"));
        client.setName(result.getString("name"));
        client.setTelephone(result.getString("telephone"));
        client.setEmail(result.getString("email"));
        client.setCpf(result.getString("cpf"));

        return client;
    }
}
