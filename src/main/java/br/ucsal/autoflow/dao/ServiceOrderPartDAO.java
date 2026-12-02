
package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.*;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class ServiceOrderPartDAO {

    public int save(ServiceOrderPart item) throws SQLException {
        String sql = """
                INSERT INTO service_order_part (
                    id_service_order, id_part,
                    unit_price, unit_cost, quantity
                ) VALUES (?, ?, ?, ?, ?)
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setInt(1, item.getServiceOrder().getIdServiceOrder());
            statement.setInt(2, item.getPart().getIdPart());
            statement.setBigDecimal(3, item.getUnitPrice());
            statement.setBigDecimal(4, item.getUnitCost());
            statement.setInt(5, item.getQuantity());

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }
        }

        throw new SQLException("Failed to retrieve generated service order part ID");
    }

    public ServiceOrderPart findById(int idServiceOrderPart) throws SQLException {
        String sql = """
                SELECT sop.*, p.name AS part_name
                FROM service_order_part sop
                INNER JOIN part p ON sop.id_part = p.id_part
                WHERE sop.id_service_order_part = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idServiceOrderPart);

            try (ResultSet result = statement.executeQuery()) {
                if (result.next()) {
                    return mapResult(result);
                }
            }
        }

        return null;
    }

    public ServiceOrderPart[] findByServiceOrder(int idServiceOrder) throws SQLException {
        String sql = """
                SELECT sop.*, p.name AS part_name
                FROM service_order_part sop
                INNER JOIN part p ON sop.id_part = p.id_part
                WHERE sop.id_service_order = ?
                ORDER BY p.name
                """;

        List<ServiceOrderPart> items = new ArrayList<>();

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idServiceOrder);

            try (ResultSet result = statement.executeQuery()) {
                while (result.next()) {
                    items.add(mapResult(result));
                }
            }
        }

        return items.toArray(new ServiceOrderPart[0]);
    }

    public void update(ServiceOrderPart item) throws SQLException {
        String sql = """
                UPDATE service_order_part
                SET id_service_order = ?, id_part = ?,
                    unit_price = ?, unit_cost = ?, quantity = ?
                WHERE id_service_order_part = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, item.getServiceOrder().getIdServiceOrder());
            statement.setInt(2, item.getPart().getIdPart());
            statement.setBigDecimal(3, item.getUnitPrice());
            statement.setBigDecimal(4, item.getUnitCost());
            statement.setInt(5, item.getQuantity());
            statement.setInt(6, item.getIdServiceOrderPart());

            statement.executeUpdate();
        }
    }

    private ServiceOrderPart mapResult(ResultSet result) throws SQLException {
        ServiceOrderPart item = new ServiceOrderPart();

        item.setIdServiceOrderPart(result.getInt("id_service_order_part"));
        item.setUnitPrice(result.getBigDecimal("unit_price"));
        item.setUnitCost(result.getBigDecimal("unit_cost"));
        item.setQuantity(result.getInt("quantity"));

        ServiceOrder order = new ServiceOrder();
        order.setIdServiceOrder(result.getInt("id_service_order"));
        item.setServiceOrder(order);

        Part part = new Part();
        part.setIdPart(result.getInt("id_part"));
        part.setName(result.getString("part_name"));
        item.setPart(part);

        return item;
    }
}
