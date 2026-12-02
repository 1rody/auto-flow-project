package br.ucsal.autoflow.model;

public class User {
    private int idUser;
    private String email;
    private String passwordHash;
    private UserRole userRole;
    private boolean active;
    private Mechanic mechanic;

    public User() {}

    public User(int idUser, String email, String passwordHash, UserRole userRole, boolean active, Mechanic mechanic) {
        this.idUser = idUser;
        this.email = email;
        this.passwordHash = passwordHash;
        this.userRole = userRole;
        this.active = active;
        this.mechanic = mechanic;
    }

    public int getIdUser() {
        return idUser;
    }

    public void setIdUser(int idUser) {
        this.idUser = idUser;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public UserRole getUserRole() {
        return userRole;
    }

    public void setUserRole(UserRole userRole) {
        this.userRole = userRole;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public Mechanic getMechanic() {
        return mechanic;
    }

    public void setMechanic(Mechanic mechanic) {
        this.mechanic = mechanic;
    }
}
