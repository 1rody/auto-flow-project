
package br.ucsal.autoflow.controller;

import br.ucsal.autoflow.dao.VehicleDAO;
import br.ucsal.autoflow.model.Client;
import br.ucsal.autoflow.model.Vehicle;
import br.ucsal.autoflow.model.VehicleType;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;

@WebServlet("/vehicles")
public class VehicleController extends HttpServlet {

    private final VehicleDAO vehicleDAO = new VehicleDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            Vehicle[] vehicles = vehicleDAO.findAll();
            StringBuilder json = new StringBuilder("[");

            for (int i = 0; i < vehicles.length; i++) {
                Vehicle vehicle = vehicles[i];

                if (i > 0) json.append(",");

                json.append("{")
                        .append("\"idVehicle\":").append(vehicle.getIdVehicle()).append(",")
                        .append("\"idClient\":").append(vehicle.getClient().getIdClient()).append(",")
                        .append("\"clientName\":\"").append(escape(vehicle.getClient().getName())).append("\",")
                        .append("\"licensePlate\":\"").append(escape(vehicle.getLicensePlate())).append("\",")
                        .append("\"model\":\"").append(escape(vehicle.getModel())).append("\",")
                        .append("\"brand\":\"").append(escape(vehicle.getBrand())).append("\",")
                        .append("\"year\":").append(vehicle.getYear()).append(",")
                        .append("\"type\":\"").append(vehicle.getType().name()).append("\"")
                        .append("}");
            }

            json.append("]");
            response.getWriter().write(json.toString());

        } catch (SQLException e) {
            throw new ServletException("Error retrieving vehicles", e);
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        try {
            String id = request.getParameter("idVehicle");

            Client client = new Client();
            client.setIdClient(Integer.parseInt(request.getParameter("idClient")));

            Vehicle vehicle = new Vehicle();
            vehicle.setIdVehicle(
                    id == null || id.isBlank() ? 0 : Integer.parseInt(id)
            );
            vehicle.setClient(client);
            vehicle.setLicensePlate(request.getParameter("licensePlate"));
            vehicle.setModel(request.getParameter("model"));
            vehicle.setBrand(request.getParameter("brand"));
            vehicle.setYear(Integer.parseInt(request.getParameter("year")));
            vehicle.setType(VehicleType.valueOf(request.getParameter("type")));

            int savedId = vehicle.getIdVehicle();
            if (savedId == 0) {
                savedId = vehicleDAO.save(vehicle);
            } else {
                vehicleDAO.update(vehicle);
            }

            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write("{\"success\":true,\"idVehicle\":" + savedId + "}");

        } catch (SQLException | IllegalArgumentException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write("{\"success\":false,\"message\":\"Invalid vehicle data\"}");
        }
    }

    private String escape(String value) {
        if (value == null) return "";

        return value.replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r");
    }
}
