package br.ucsal.autoflow.model;

public class Client {
    private Long idClient;
    private String name;
    private String telephone;
    private String email;

    public Client() {}

    public Client(Long idClient, String name, String telephone, String email) {
        this.idClient = idClient;
        this.name = name;
        this.telephone = telephone;
        this.email = email;
    }

    public Long getIdClient() {
        return idClient;
    }

    public void setIdClient(Long idClient) {
        this.idClient = idClient;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getTelephone() {
        return telephone;
    }

    public void setTelephone(String telephone) {
        this.telephone = telephone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}
