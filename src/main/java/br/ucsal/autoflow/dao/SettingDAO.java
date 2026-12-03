package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.LinkedHashMap;
import java.util.Map;

public class SettingDAO {

    public Map<String, String> findAll() throws SQLException {
        String sql = "SELECT setting_key, setting_value FROM setting ORDER BY setting_key";
        Map<String, String> settings = new LinkedHashMap<>();

        try (Connection connection = DatabaseConnection.getConnection();
             Statement statement = connection.createStatement();
             ResultSet result = statement.executeQuery(sql)) {

            while (result.next()) {
                settings.put(result.getString("setting_key"), result.getString("setting_value"));
            }
        }

        return settings;
    }

    public void save(String key, String value) throws SQLException {
        String sql = """
                INSERT INTO setting (setting_key, setting_value)
                VALUES (?, ?)
                ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, key);
            statement.setString(2, value);

            statement.executeUpdate();
        }
    }
}
