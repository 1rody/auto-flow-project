package br.ucsal.autoflow.model;

public class Client {
    private int idClient;
    private String name;
    private String telephone;
    private String email;
    private String cpf;

    public Client() {}

    public Client(int idClient, String name, String telephone, String email, String cpf) {
        this.idClient = idClient;
        this.name = name;
        this.telephone = telephone;
        this.email = email;
        this.cpf = cpf;
    }

    public int getIdClient() {
        return idClient;
    }

    public void setIdClient(int idClient) {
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

    public String getCpf() {
        return cpf;
    }

    public void setCpf(String cpf) {
        this.cpf = cpf;
    }
}
