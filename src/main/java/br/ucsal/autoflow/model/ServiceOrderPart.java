package br.ucsal.autoflow.model;

import java.math.BigDecimal;

public class ServiceOrderPart {
    private int idServiceOrderPart;
    private ServiceOrder serviceOrder;
    private Part part;
    private BigDecimal unitPrice;
    private BigDecimal unitCost;
    private int quantity;

    public ServiceOrderPart() {}

    public ServiceOrderPart(int idServiceOrderPart, ServiceOrder serviceOrder, Part part,
                            BigDecimal unitPrice, BigDecimal unitCost, int quantity) {
        this.idServiceOrderPart = idServiceOrderPart;
        this.serviceOrder = serviceOrder;
        this.part = part;
        this.unitPrice = unitPrice;
        this.quantity = quantity;
        this.unitCost = unitCost;
    }

    public int getIdServiceOrderPart() {
        return idServiceOrderPart;
    }

    public void setIdServiceOrderPart(int idServiceOrderPart) {
        this.idServiceOrderPart = idServiceOrderPart;
    }

    public ServiceOrder getServiceOrder() {
        return serviceOrder;
    }

    public void setServiceOrder(ServiceOrder serviceOrder) {
        this.serviceOrder = serviceOrder;
    }

    public Part getPart() {
        return part;
    }

    public void setPart(Part part) {
        this.part = part;
    }

    public BigDecimal getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(BigDecimal unitPrice) {
        this.unitPrice = unitPrice;
    }

    public BigDecimal getUnitCost() { return unitCost; }

    public void setUnitCost(BigDecimal unitCost) { this.unitCost = unitCost; }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }


}
