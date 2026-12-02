package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.Client;
import br.ucsal.autoflow.model.Vehicle;
import br.ucsal.autoflow.model.VehicleType;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class VehicleDAO {

    public int save(Vehicle vehicle) throws SQLException {
        String sql = """
                INSERT INTO vehicle (
                    license_plate, model, brand, year, type, id_client
                ) VALUES (?, ?, ?, ?, ?, ?)
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setString(1, vehicle.getLicensePlate());
            statement.setString(2, vehicle.getModel());
            statement.setString(3, vehicle.getBrand());
            statement.setInt(4, vehicle.getYear());
            statement.setString(5, vehicle.getType().name());
            statement.setInt(6, vehicle.getClient().getIdClient());

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }
        }

        throw new SQLException("Failed to retrieve generated vehicle ID");
    }

    public Vehicle findById(int idVehicle) throws SQLException {
        String sql = """
                SELECT v.*, c.name AS client_name
                FROM vehicle v
                INNER JOIN client c ON v.id_client = c.id_client
                WHERE v.id_vehicle = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idVehicle);

            try (ResultSet result = statement.executeQuery()) {
                if (result.next()) {
                    return mapResult(result);
                }
            }
        }

        return null;
    }


    public Vehicle[] findAll() throws SQLException {
        String sql = """
                SELECT v.*, c.name AS client_name
                FROM vehicle v
                INNER JOIN client c ON v.id_client = c.id_client
                ORDER BY v.license_plate
                """;

        List<Vehicle> vehicles = new ArrayList<>();

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet result = statement.executeQuery()) {

            while (result.next()) {
                vehicles.add(mapResult(result));
            }
        }

        return vehicles.toArray(new Vehicle[0]);
    }

    public void update(Vehicle vehicle) throws SQLException {
        String sql = """
                UPDATE vehicle
                SET license_plate = ?, model = ?, brand = ?,
                    year = ?, type = ?, id_client = ?
                WHERE id_vehicle = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, vehicle.getLicensePlate());
            statement.setString(2, vehicle.getModel());
            statement.setString(3, vehicle.getBrand());
            statement.setInt(4, vehicle.getYear());
            statement.setString(5, vehicle.getType().name());
            statement.setInt(6, vehicle.getClient().getIdClient());
            statement.setInt(7, vehicle.getIdVehicle());

            statement.executeUpdate();
        }
    }


    private Vehicle mapResult(ResultSet result) throws SQLException {
        Client client = new Client();
        client.setIdClient(result.getInt("id_client"));
        client.setName(result.getString("client_name"));

        Vehicle vehicle = new Vehicle();
        vehicle.setIdVehicle(result.getInt("id_vehicle"));
        vehicle.setLicensePlate(result.getString("license_plate"));
        vehicle.setModel(result.getString("model"));
        vehicle.setBrand(result.getString("brand"));
        vehicle.setYear(result.getInt("year"));
        vehicle.setType(VehicleType.valueOf(result.getString("type")));
        vehicle.setClient(client);

        return vehicle;
    }
}
