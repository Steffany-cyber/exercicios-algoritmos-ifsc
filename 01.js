import java.util.Scanner;

public class AumentoSalarial {
    public static void main(String[] args) {
        // Cria um objeto Scanner para leitura de dados do teclado
        Scanner scanner = new Scanner(System.in);

        // Solicita o salário atual do funcionário
        System.out.print("Digite o salário atual do funcionário: R$ ");
        double salarioAtual = scanner.nextDouble();

        // Calcula o novo salário com aumento de 25%
        double novoSalario = salarioAtual * 1.25;

        // Exibe o novo salário
        System.out.printf("O novo salário com aumento de 25%% é: R$ %.2f%n", novoSalario);

        // Fecha o scanner
        scanner.close();
    }
}
