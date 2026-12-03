
package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.Part;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class PartDAO {

    public int save(Part part) throws SQLException {
        String sql = """
                INSERT INTO part (
                    name, description, quantity_in_stock, cost_price, sale_price
                ) VALUES (?, ?, ?, ?, ?)
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setString(1, part.getName());
            statement.setString(2, part.getDescription());
            statement.setInt(3, part.getQuantityInStock());
            statement.setBigDecimal(4, part.getCostPrice());
            statement.setBigDecimal(5, part.getSalePrice());

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }
        }

        throw new SQLException("Failed to retrieve generated part ID");
    }

    public Part findById(int idPart) throws SQLException {
        String sql = "SELECT * FROM part WHERE id_part = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idPart);

            try (ResultSet result = statement.executeQuery()) {
                if (result.next()) {
                    return mapResult(result);
                }
            }
        }

        return null;
    }

    public Part[] findAll() throws SQLException {
        String sql = "SELECT * FROM part ORDER BY name";
        List<Part> parts = new ArrayList<>();

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet result = statement.executeQuery()) {

            while (result.next()) {
                parts.add(mapResult(result));
            }
        }

        return parts.toArray(new Part[0]);
    }

    public void update(Part part) throws SQLException {
        String sql = """
                UPDATE part
                SET name = ?, description = ?, quantity_in_stock = ?,
                    cost_price = ?, sale_price = ?
                WHERE id_part = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, part.getName());
            statement.setString(2, part.getDescription());
            statement.setInt(3, part.getQuantityInStock());
            statement.setBigDecimal(4, part.getCostPrice());
            statement.setBigDecimal(5, part.getSalePrice());
            statement.setInt(6, part.getIdPart());

            statement.executeUpdate();
        }
    }

    public boolean delete(int idPart) throws SQLException {
        String sql = "DELETE FROM part WHERE id_part = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idPart);

            return statement.executeUpdate() > 0;
        }
    }

    private Part mapResult(ResultSet result) throws SQLException {
        Part part = new Part();

        part.setIdPart(result.getInt("id_part"));
        part.setName(result.getString("name"));
        part.setDescription(result.getString("description"));
        part.setQuantityInStock(result.getInt("quantity_in_stock"));
        part.setCostPrice(result.getBigDecimal("cost_price"));
        part.setSalePrice(result.getBigDecimal("sale_price"));

        return part;
    }
}
