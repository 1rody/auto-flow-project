package br.ucsal.autoflow.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class Quote {
    private int idQuote;
    private ServiceOrder serviceOrder;
    private LocalDateTime creationDate;
    private BigDecimal totalAmount;
    private QuoteStatus status;

    public Quote() {}

    public Quote(int idQuote, ServiceOrder serviceOrder, LocalDateTime creationDate,
                 BigDecimal totalAmount, QuoteStatus status) {
        this.idQuote = idQuote;
        this.serviceOrder = serviceOrder;
        this.creationDate = creationDate;
        this.totalAmount = totalAmount;
        this.status = status;
    }

    public int getIdQuote() {
        return idQuote;
    }

    public void setIdQuote(int idQuote) {
        this.idQuote = idQuote;
    }

    public ServiceOrder getServiceOrder() {
        return serviceOrder;
    }

    public void setServiceOrder(ServiceOrder serviceOrder) {
        this.serviceOrder = serviceOrder;
    }

    public LocalDateTime getCreationDate() {
        return creationDate;
    }

    public void setCreationDate(LocalDateTime creationDate) {
        this.creationDate = creationDate;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }

    public QuoteStatus getStatus() {
        return status;
    }

    public void setStatus(QuoteStatus status) {
        this.status = status;
    }
}
