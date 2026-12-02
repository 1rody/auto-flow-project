package br.ucsal.autoflow.tests;

import br.ucsal.autoflow.service.AuthService;
import java.util.Scanner;

public class PasswordHashGenerator {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Digite a senha do administrador: ");
        String password = scanner.nextLine();

        AuthService authService = new AuthService();
        String hash = authService.hashPassword(password);

        System.out.println("\nHash gerado:");
        System.out.println(hash);

        scanner.close();
    }
}