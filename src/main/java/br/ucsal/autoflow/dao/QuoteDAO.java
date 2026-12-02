
package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.Quote;
import br.ucsal.autoflow.model.QuoteStatus;
import br.ucsal.autoflow.model.ServiceOrder;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class QuoteDAO {

    public int save(Quote quote) throws SQLException {
        String sql = """
                INSERT INTO quote (
                    id_service_order,
                    creation_date,
                    total_amount,
                    status
                ) VALUES (?, ?, ?, ?)
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setInt(1, quote.getServiceOrder().getIdServiceOrder());
            statement.setTimestamp(2, Timestamp.valueOf(quote.getCreationDate()));
            statement.setBigDecimal(3, quote.getTotalAmount());
            statement.setString(4, quote.getStatus().name());

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }
        }

        return 0;
    }

    public Quote findById(int id) throws SQLException {
        String sql = """
                SELECT *
                FROM quote
                WHERE id_quote = ?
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

    public List<Quote> findByServiceOrder(int idServiceOrder)
            throws SQLException {

        List<Quote> quotes = new ArrayList<>();

        String sql = """
                SELECT *
                FROM quote
                WHERE id_service_order = ?
                ORDER BY creation_date
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idServiceOrder);

            try (ResultSet result = statement.executeQuery()) {
                while (result.next()) {
                    quotes.add(mapResult(result));
                }
            }
        }

        return quotes;
    }

    public boolean update(Quote quote) throws SQLException {
        String sql = """
                UPDATE quote
                SET total_amount = ?,
                    status = ?
                WHERE id_quote = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setBigDecimal(1, quote.getTotalAmount());
            statement.setString(2, quote.getStatus().name());
            statement.setInt(3, quote.getIdQuote());

            return statement.executeUpdate() > 0;
        }
    }

    private Quote mapResult(ResultSet result) throws SQLException {
        ServiceOrder order = new ServiceOrder();
        order.setIdServiceOrder(result.getInt("id_service_order"));

        Timestamp timestamp = result.getTimestamp("creation_date");

        return new Quote(
                result.getInt("id_quote"),
                order,
                timestamp != null ? timestamp.toLocalDateTime() : null,
                result.getBigDecimal("total_amount"),
                QuoteStatus.valueOf(result.getString("status"))
        );
    }
}
