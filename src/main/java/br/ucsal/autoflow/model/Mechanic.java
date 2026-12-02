package br.ucsal.autoflow.model;

public class Mechanic {
    private int idMechanic;
    private String name;
    private String telephone;
    private String speciality;

    public Mechanic() {}

    public Mechanic(int idMechanic, String name, String telephone, String speciality) {
        this.idMechanic = idMechanic;
        this.name = name;
        this.telephone = telephone;
        this.speciality = speciality;
    }

    public int getIdMechanic() {
        return idMechanic;
    }

    public void setIdMechanic(int idMechanic) {
        this.idMechanic = idMechanic;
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

    public String getSpeciality() {
        return speciality;
    }

    public void setSpeciality(String speciality) {
        this.speciality = speciality;
    }
}
