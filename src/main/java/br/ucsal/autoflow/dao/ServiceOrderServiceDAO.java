
package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.Service;
import br.ucsal.autoflow.model.ServiceOrder;
import br.ucsal.autoflow.model.ServiceOrderService;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class ServiceOrderServiceDAO {

    public int save(ServiceOrderService item) throws SQLException {
        String sql = """
                INSERT INTO service_order_service (
                    id_service_order,
                    id_service,
                    labor_price,
                    quantity
                ) VALUES (?, ?, ?, ?)
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setInt(1, item.getServiceOrder().getIdServiceOrder());
            statement.setInt(2, item.getService().getIdService());
            statement.setBigDecimal(3, item.getLaborPrice());
            statement.setInt(4, item.getQuantity());

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }
        }

        return 0;
    }

    public ServiceOrderService findById(int id) throws SQLException {
        String sql = """
                SELECT sos.*, s.name AS service_name
                FROM service_order_service sos
                INNER JOIN service s ON sos.id_service = s.id_service
                WHERE sos.id_service_order_service = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, id);

            try (ResultSet result = statement.executeQuery()) {
                if (result.next()) {
                    return mapResult(result);
                }
            }
        }

        return null;
    }

    public List<ServiceOrderService> findByServiceOrder(int idServiceOrder)
            throws SQLException {

        List<ServiceOrderService> items = new ArrayList<>();

        String sql = """
                SELECT sos.*, s.name AS service_name
                FROM service_order_service sos
                INNER JOIN service s ON sos.id_service = s.id_service
                WHERE sos.id_service_order = ?
                ORDER BY s.name
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idServiceOrder);

            try (ResultSet result = statement.executeQuery()) {
                while (result.next()) {
                    items.add(mapResult(result));
                }
            }
        }

        return items;
    }

    public boolean update(ServiceOrderService item) throws SQLException {
        String sql = """
                UPDATE service_order_service
                SET id_service_order = ?,
                    id_service = ?,
                    labor_price = ?,
                    quantity = ?
                WHERE id_service_order_service = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, item.getServiceOrder().getIdServiceOrder());
            statement.setInt(2, item.getService().getIdService());
            statement.setBigDecimal(3, item.getLaborPrice());
            statement.setInt(4, item.getQuantity());
            statement.setInt(5, item.getIdServiceOrderService());

            return statement.executeUpdate() > 0;
        }
    }

    private ServiceOrderService mapResult(ResultSet result) throws SQLException {
        ServiceOrder order = new ServiceOrder();
        order.setIdServiceOrder(result.getInt("id_service_order"));

        Service service = new Service();
        service.setIdService(result.getInt("id_service"));
        service.setName(result.getString("service_name"));

        return new ServiceOrderService(
                result.getInt("id_service_order_service"),
                order,
                service,
                result.getBigDecimal("labor_price"),
                result.getInt("quantity")
        );
    }
}
