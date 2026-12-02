package br.ucsal.autoflow.dao;

import br.ucsal.autoflow.model.Client;

import java.sql.SQLException;

public class ClientDAO {

    public void save(Client client) throws SQLException {
        // TODO: Insert client into database
    }

    public Client findById(int idClient) throws SQLException {
        // TODO: Find client by ID
        return null;
    }

    public Client[] findAll() throws SQLException {
        // TODO: Find all clients
        return null;
    }

    public void update(Client client) throws SQLException{
        // TODO: Update client information
    }

//    public void deactivate(int idClient) throws SQLException{
//        // TODO: Deactivate client
//    }
}
