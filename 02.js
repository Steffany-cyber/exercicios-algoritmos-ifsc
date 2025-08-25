import java.util.Scanner;

public class ReajusteSalarial {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Solicita o salário atual do funcionário
        System.out.print("Digite o salário atual do funcionário: R$ ");
        double salarioAtual = scanner.nextDouble();

        // Solicita o percentual de aumento
        System.out.print("Digite o percentual de aumento (%): ");
        double percentualAumento = scanner.nextDouble();

        // Calcula o novo salário com base no percentual informado
        double novoSalario = salarioAtual * (1 + percentualAumento / 100);

        // Exibe o novo salário
        System.out.printf("O novo salário com aumento de %.2f%% é: R$ %.2f%n", percentualAumento, novoSalario);

        // Fecha o scanner
        scanner.close();
    }
}
