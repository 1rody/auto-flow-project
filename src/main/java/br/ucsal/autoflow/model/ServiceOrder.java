package br.ucsal.autoflow.model;

import java.time.LocalDateTime;

public class ServiceOrder {
    private int idServiceOrder;
    private LocalDateTime openingDate;
    private LocalDateTime completionDate;
    private String description;
    private ServiceOrderStatus status;
    private Vehicle vehicle;
    private Mechanic mechanic;

    public ServiceOrder() {}

    public ServiceOrder(int idServiceOrder, LocalDateTime openingDate, LocalDateTime completionDate,
                        String description, ServiceOrderStatus status, Vehicle vehicle, Mechanic mechanic) {
        this.idServiceOrder = idServiceOrder;
        this.openingDate = openingDate;
        this.completionDate = completionDate;
        this.description = description;
        this.status = status;
        this.vehicle = vehicle;
        this.mechanic = mechanic;
    }

    public int getIdServiceOrder() {
        return idServiceOrder;
    }

    public void setIdServiceOrder(int idServiceOrder) {
        this.idServiceOrder = idServiceOrder;
    }

    public LocalDateTime getOpeningDate() {
        return openingDate;
    }

    public void setOpeningDate(LocalDateTime openingDate) {
        this.openingDate = openingDate;
    }

    public LocalDateTime getCompletionDate() {
        return completionDate;
    }

    public void setCompletionDate(LocalDateTime completionDate) {
        this.completionDate = completionDate;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public ServiceOrderStatus getStatus() {
        return status;
    }

    public void setStatus(ServiceOrderStatus status) {
        this.status = status;
    }

    public Vehicle getVehicle() {
        return vehicle;
    }

    public void setVehicle(Vehicle vehicle) {
        this.vehicle = vehicle;
    }

    public Mechanic getMechanic() {
        return mechanic;
    }

    public void setMechanic(Mechanic mechanic) {
        this.mechanic = mechanic;
    }
}
