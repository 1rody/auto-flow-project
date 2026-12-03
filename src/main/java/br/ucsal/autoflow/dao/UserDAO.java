package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.Mechanic;
import br.ucsal.autoflow.model.User;
import br.ucsal.autoflow.model.UserRole;

import java.sql.*;

public class UserDAO {

    public User findByEmail(String email) throws SQLException {
        String sql = """
                SELECT
                    u.id_user,
                    u.email,
                    u.password_hash,
                    u.user_role,
                    u.active,
                    m.id_mechanic,
                    m.name,
                    m.telephone,
                    m.speciality
                FROM app_user u
                LEFT JOIN mechanic m ON u.id_mechanic = m.id_mechanic
                WHERE u.email = ?
                """;

        try(Connection connection = DatabaseConnection.getConnection();
            PreparedStatement statement = connection.prepareStatement(sql)) {

                statement.setString(1, email);

                try(ResultSet result = statement.executeQuery()) {
                    if (result.next()) {
                        Mechanic mechanic = null;

                        int idMechanic = result.getInt("id_mechanic");

                        if (!result.wasNull()) {
                            mechanic = new Mechanic(
                                    idMechanic,
                                    result.getString("name"),
                                    result.getString("telephone"),
                                    result.getString("speciality")
                            );
                        }

                        return new User(
                                result.getInt("id_user"),
                                result.getString("email"),
                                result.getString("password_hash"),
                                UserRole.valueOf(result.getString("user_role")),
                                result.getBoolean("active"),
                                mechanic
                        );
                    }

                }

            return null;
        }
    }

    public int save(User user) throws SQLException {
        String sql = """
            INSERT INTO app_user (
                email,
                password_hash,
                user_role,
                active,
                id_mechanic
            ) VALUES (?, ?, ?, ?, ?)
            """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setString(1, user.getEmail());
            statement.setString(2, user.getPasswordHash());
            statement.setString(3, user.getUserRole().name());
            statement.setBoolean(4, user.isActive());

            if(user.getMechanic() != null) {
                statement.setInt(5, user.getMechanic().getIdMechanic());
            } else {
                statement.setNull(5, Types.INTEGER);
            }

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }
        }

        throw new SQLException("Failed to retrieve generated user ID");
    }

    public void update(User user) throws SQLException {
        String sql = """
                UPDATE app_user
                SET email = ?, password_hash = ?, user_role = ?, active = ?, id_mechanic = ?
                WHERE id_user = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, user.getEmail());
            statement.setString(2, user.getPasswordHash());
            statement.setString(3, user.getUserRole().name());
            statement.setBoolean(4, user.isActive());

            if (user.getMechanic() == null) {
                statement.setNull(5, Types.INTEGER);
            } else {
                statement.setInt(5, user.getMechanic().getIdMechanic());
            }

            statement.setInt(6, user.getIdUser());

            statement.executeUpdate();
        }
    }
}
