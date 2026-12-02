package br.ucsal.autoflow.model;

import java.math.BigDecimal;

public class ServiceOrderService {
    private int idServiceOrderService;
    private ServiceOrder serviceOrder;
    private Service service;
    private BigDecimal laborPrice;
    private int quantity;

    public ServiceOrderService() {}

    public ServiceOrderService(int idServiceOrderService, ServiceOrder serviceOrder,
                               Service service, BigDecimal laborPrice, int quantity) {
        this.idServiceOrderService = idServiceOrderService;
        this.serviceOrder = serviceOrder;
        this.service = service;
        this.laborPrice = laborPrice;
        this.quantity = quantity;
    }

    public int getIdServiceOrderService() {
        return idServiceOrderService;
    }

    public void setIdServiceOrderService(int idServiceOrderService) {
        this.idServiceOrderService = idServiceOrderService;
    }

    public ServiceOrder getServiceOrder() {
        return serviceOrder;
    }

    public void setServiceOrder(ServiceOrder serviceOrder) {
        this.serviceOrder = serviceOrder;
    }

    public Service getService() {
        return service;
    }

    public void setService(Service service) {
        this.service = service;
    }

    public BigDecimal getLaborPrice() {
        return laborPrice;
    }

    public void setLaborPrice(BigDecimal laborPrice) {
        this.laborPrice = laborPrice;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }
}
