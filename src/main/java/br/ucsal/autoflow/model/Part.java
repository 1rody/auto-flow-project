package br.ucsal.autoflow.model;

import java.math.BigDecimal;

public class Part {
    private int idPart;
    private String name;
    private String description;
    private int quantityInStock;
    private BigDecimal costPrice;
    private BigDecimal salePrice;

    public Part() {}

    public Part(int idPart, String name, String description, int quantityInStock,
                BigDecimal costPrice, BigDecimal salePrice) {
        this.idPart = idPart;
        this.name = name;
        this.description = description;
        this.quantityInStock = quantityInStock;
        this.costPrice = costPrice;
        this.salePrice = salePrice;
    }

    public int getIdPart() {
        return idPart;
    }

    public void setIdPart(int idPart) {
        this.idPart = idPart;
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

    public int getQuantityInStock() {
        return quantityInStock;
    }

    public void setQuantityInStock(int quantityInStock) {
        this.quantityInStock = quantityInStock;
    }

    public BigDecimal getCostPrice() {
        return costPrice;
    }

    public void setCostPrice(BigDecimal costPrice) {
        this.costPrice = costPrice;
    }

    public BigDecimal getSalePrice() {
        return salePrice;
    }

    public void setSalePrice(BigDecimal salePrice) {
        this.salePrice = salePrice;
    }
}
