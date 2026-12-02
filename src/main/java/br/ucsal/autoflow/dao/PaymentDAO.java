
package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.config.DatabaseConnection;
import br.ucsal.autoflow.model.Payment;
import br.ucsal.autoflow.model.PaymentMethod;
import br.ucsal.autoflow.model.Quote;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class PaymentDAO {

    public int save(Payment payment) throws SQLException {
        String sql = """
                INSERT INTO payment (
                    id_quote,
                    payment_date,
                    amount,
                    payment_method
                ) VALUES (?, ?, ?, ?)
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(
                     sql, Statement.RETURN_GENERATED_KEYS)) {

            statement.setInt(1, payment.getQuote().getIdQuote());
            statement.setTimestamp(2, Timestamp.valueOf(payment.getPaymentDate()));
            statement.setBigDecimal(3, payment.getAmount());
            statement.setString(4, payment.getPaymentMethod().name());

            statement.executeUpdate();

            try (ResultSet result = statement.getGeneratedKeys()) {
                if (result.next()) {
                    return result.getInt(1);
                }
            }
        }

        return 0;
    }

    public Payment findById(int id) throws SQLException {
        String sql = """
                SELECT *
                FROM payment
                WHERE id_payment = ?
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

    public List<Payment> findByQuote(int idQuote) throws SQLException {
        List<Payment> payments = new ArrayList<>();

        String sql = """
                SELECT *
                FROM payment
                WHERE id_quote = ?
                ORDER BY payment_date
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, idQuote);

            try (ResultSet result = statement.executeQuery()) {
                while (result.next()) {
                    payments.add(mapResult(result));
                }
            }
        }

        return payments;
    }

    public boolean update(Payment payment) throws SQLException {
        String sql = """
                UPDATE payment
                SET amount = ?,
                    payment_method = ?
                WHERE id_payment = ?
                """;

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setBigDecimal(1, payment.getAmount());
            statement.setString(2, payment.getPaymentMethod().name());
            statement.setInt(3, payment.getIdPayment());

            return statement.executeUpdate() > 0;
        }
    }

    private Payment mapResult(ResultSet result) throws SQLException {
        Quote quote = new Quote();
        quote.setIdQuote(result.getInt("id_quote"));

        Timestamp timestamp = result.getTimestamp("payment_date");

        return new Payment(
                result.getInt("id_payment"),
                quote,
                timestamp != null ? timestamp.toLocalDateTime() : null,
                result.getBigDecimal("amount"),
                PaymentMethod.valueOf(result.getString("payment_method"))
        );
    }
}
