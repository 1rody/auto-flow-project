package br.ucsal.autoflow.model;

import java.math.BigDecimal;

public class Service {
    private int idService;
    private String name;
    private String description;
    private BigDecimal laborPrice;

    public Service() {}

    public Service(int idService, String name, String description, BigDecimal laborPrice) {
        this.idService = idService;
        this.name = name;
        this.description = description;
        this.laborPrice = laborPrice;
    }

    public int getIdService() {
        return idService;
    }

    public void setIdService(int idService) {
        this.idService = idService;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getLaborPrice() {
        return laborPrice;
    }

    public void setLaborPrice(BigDecimal laborPrice) {
        this.laborPrice = laborPrice;
    }
}
