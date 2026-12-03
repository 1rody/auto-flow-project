package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.Mechanic;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class MechanicDAO {

    public int save(Mechanic mechanic) throws SQLException {
        String sql = """
                INSERT INTO mechanic (name, telephone, speciality)
                VALUES (?, ?, ?)
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setString(1, mechanic.getName());
            statement.setString(2, mechanic.getTelephone());
            statement.setString(3, mechanic.getSpeciality());

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }
        }

        throw new SQLException("Failed to retrieve generated mechanic ID");
    }

    public Mechanic findById(int idMechanic) throws SQLException {
        String sql = "SELECT * FROM mechanic WHERE id_mechanic = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idMechanic);

            try (ResultSet result = statement.executeQuery()) {
                if (result.next()) {
                    return mapResult(result);
                }
            }
        }

        return null;
    }

    public Mechanic[] findAll() throws SQLException {
        String sql = "SELECT * FROM mechanic ORDER BY name";
        List<Mechanic> mechanics = new ArrayList<>();

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet result = statement.executeQuery()) {

            while (result.next()) {
                mechanics.add(mapResult(result));
            }
        }

        return mechanics.toArray(new Mechanic[0]);
    }

    public void update(Mechanic mechanic) throws SQLException {
        String sql = """
                UPDATE mechanic
                SET name = ?, telephone = ?, speciality = ?
                WHERE id_mechanic = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, mechanic.getName());
            statement.setString(2, mechanic.getTelephone());
            statement.setString(3, mechanic.getSpeciality());
            statement.setInt(4, mechanic.getIdMechanic());

            statement.executeUpdate();
        }
    }

    public boolean delete(int idMechanic) throws SQLException {
        String sql = "DELETE FROM mechanic WHERE id_mechanic = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idMechanic);

            return statement.executeUpdate() > 0;
        }
    }

    private Mechanic mapResult(ResultSet result) throws SQLException {
        Mechanic mechanic = new Mechanic();

        mechanic.setIdMechanic(result.getInt("id_mechanic"));
        mechanic.setName(result.getString("name"));
        mechanic.setTelephone(result.getString("telephone"));
        mechanic.setSpeciality(result.getString("speciality"));

        return mechanic;
    }
}
