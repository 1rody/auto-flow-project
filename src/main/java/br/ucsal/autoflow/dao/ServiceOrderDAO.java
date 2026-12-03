
package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.*;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class ServiceOrderDAO {

    public int save(ServiceOrder serviceOrder) throws SQLException {
        String sql = """
                INSERT INTO service_order (
                    opening_date, completion_date, description,
                    status, id_vehicle, id_mechanic
                ) VALUES (?, ?, ?, ?, ?, ?)
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setTimestamp(1, Timestamp.valueOf(serviceOrder.getOpeningDate()));

            if (serviceOrder.getCompletionDate() != null) {
                statement.setTimestamp(2, Timestamp.valueOf(serviceOrder.getCompletionDate()));
            } else {
                statement.setNull(2, Types.TIMESTAMP);
            }

            statement.setString(3, serviceOrder.getDescription());
            statement.setString(4, serviceOrder.getStatus().name());
            statement.setInt(5, serviceOrder.getVehicle().getIdVehicle());
            statement.setInt(6, serviceOrder.getMechanic().getIdMechanic());

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }
        }

        throw new SQLException("Failed to retrieve generated service order ID");
    }

    public ServiceOrder findById(int idServiceOrder) throws SQLException {
        String sql = """
                SELECT so.*,
                       v.license_plate, v.model, v.brand, v.year, v.type,
                       c.id_client, c.name AS client_name, c.telephone AS client_telephone, c.email AS client_email,
                       m.name AS mechanic_name, m.telephone, m.speciality
                FROM service_order so
                INNER JOIN vehicle v ON so.id_vehicle = v.id_vehicle
                INNER JOIN client c ON v.id_client = c.id_client
                INNER JOIN mechanic m ON so.id_mechanic = m.id_mechanic
                WHERE so.id_service_order = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idServiceOrder);

            try (ResultSet result = statement.executeQuery()) {
                if (result.next()) {
                    return mapResult(result);
                }
            }
        }

        return null;
    }

    public ServiceOrder[] findAll() throws SQLException {
        String sql = """
                SELECT so.*,
                       v.license_plate, v.model, v.brand, v.year, v.type,
                       c.id_client, c.name AS client_name, c.telephone AS client_telephone, c.email AS client_email,
                       m.name AS mechanic_name, m.telephone, m.speciality
                FROM service_order so
                INNER JOIN vehicle v ON so.id_vehicle = v.id_vehicle
                INNER JOIN client c ON v.id_client = c.id_client
                INNER JOIN mechanic m ON so.id_mechanic = m.id_mechanic
                ORDER BY so.opening_date DESC
                """;

        List<ServiceOrder> orders = new ArrayList<>();

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet result = statement.executeQuery()) {

            while (result.next()) {
                orders.add(mapResult(result));
            }
        }

        return orders.toArray(new ServiceOrder[0]);
    }

    public void update(ServiceOrder serviceOrder) throws SQLException {
        String sql = """
                UPDATE service_order
                SET completion_date = ?, description = ?,
                    status = ?, id_vehicle = ?, id_mechanic = ?
                WHERE id_service_order = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            if (serviceOrder.getCompletionDate() != null) {
                statement.setTimestamp(1, Timestamp.valueOf(serviceOrder.getCompletionDate()));
            } else {
                statement.setNull(1, Types.TIMESTAMP);
            }

            statement.setString(2, serviceOrder.getDescription());
            statement.setString(3, serviceOrder.getStatus().name());
            statement.setInt(4, serviceOrder.getVehicle().getIdVehicle());
            statement.setInt(5, serviceOrder.getMechanic().getIdMechanic());
            statement.setInt(6, serviceOrder.getIdServiceOrder());

            statement.executeUpdate();
        }
    }

    private ServiceOrder mapResult(ResultSet result) throws SQLException {
        ServiceOrder order = new ServiceOrder();

        order.setIdServiceOrder(result.getInt("id_service_order"));

        Timestamp openingDate = result.getTimestamp("opening_date");
        if (openingDate != null) {
            order.setOpeningDate(openingDate.toLocalDateTime());
        }

        Timestamp completionDate = result.getTimestamp("completion_date");
        if (completionDate != null) {
            order.setCompletionDate(completionDate.toLocalDateTime());
        }

        order.setDescription(result.getString("description"));
        order.setStatus(ServiceOrderStatus.valueOf(result.getString("status")));

        Client client = new Client();
        client.setIdClient(result.getInt("id_client"));
        client.setName(result.getString("client_name"));
        client.setTelephone(result.getString("client_telephone"));
        client.setEmail(result.getString("client_email"));

        Vehicle vehicle = new Vehicle();
        vehicle.setIdVehicle(result.getInt("id_vehicle"));
        vehicle.setLicensePlate(result.getString("license_plate"));
        vehicle.setModel(result.getString("model"));
        vehicle.setBrand(result.getString("brand"));
        vehicle.setYear(result.getInt("year"));
        vehicle.setType(VehicleType.valueOf(result.getString("type")));
        vehicle.setClient(client);

        Mechanic mechanic = new Mechanic();
        mechanic.setIdMechanic(result.getInt("id_mechanic"));
        mechanic.setName(result.getString("mechanic_name"));
        mechanic.setTelephone(result.getString("telephone"));
        mechanic.setSpeciality(result.getString("speciality"));

        order.setVehicle(vehicle);
        order.setMechanic(mechanic);

        return order;
    }
}
