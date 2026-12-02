
package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.Service;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class ServiceDAO {

    public int save(Service service) throws SQLException {
        String sql = """
                INSERT INTO service (name, description, labor_price)
                VALUES (?, ?, ?)
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setString(1, service.getName());
            statement.setString(2, service.getDescription());
            statement.setBigDecimal(3, service.getLaborPrice());

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }
        }

        throw new SQLException("Failed to retrieve generated service ID");
    }

    public Service findById(int idService) throws SQLException {
        String sql = "SELECT * FROM service WHERE id_service = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idService);

            try (ResultSet result = statement.executeQuery()) {
                if (result.next()) {
                    return mapResult(result);
                }
            }
        }

        return null;
    }

    public Service[] findAll() throws SQLException {
        String sql = "SELECT * FROM service ORDER BY name";
        List<Service> services = new ArrayList<>();

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet result = statement.executeQuery()) {

            while (result.next()) {
                services.add(mapResult(result));
            }
        }

        return services.toArray(new Service[0]);
    }

    public void update(Service service) throws SQLException {
        String sql = """
                UPDATE service
                SET name = ?, description = ?, labor_price = ?
                WHERE id_service = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, service.getName());
            statement.setString(2, service.getDescription());
            statement.setBigDecimal(3, service.getLaborPrice());
            statement.setInt(4, service.getIdService());

            statement.executeUpdate();
        }
    }

    private Service mapResult(ResultSet result) throws SQLException {
        Service service = new Service();

        service.setIdService(result.getInt("id_service"));
        service.setName(result.getString("name"));
        service.setDescription(result.getString("description"));
        service.setLaborPrice(result.getBigDecimal("labor_price"));

        return service;
    }
}
