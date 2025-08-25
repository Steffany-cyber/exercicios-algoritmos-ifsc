import java.util.Scanner;

public class CalculadoraIdade {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Solicita o ano de nascimento
        System.out.print("Digite o ano de nascimento: ");
        int anoNascimento = scanner.nextInt();

        // Solicita o ano atual
        System.out.print("Digite o ano atual: ");
        int anoAtual = scanner.nextInt();

        // Calcula a idade em anos
        int idadeAnos = anoAtual - anoNascimento;

        // Calcula idade aproximada em outras unidades
        int idadeMeses = idadeAnos * 12;
        int idadeDias = idadeAnos * 365; // Aproximação sem considerar anos bissextos
        int idadeSemanas = idadeDias / 7;

        // Exibe os resultados
        System.out.println("\nIdade aproximada:");
        System.out.println("Anos: " + idadeAnos);
        System.out.println("Meses: " + idadeMeses);
        System.out.println("Dias: " + idadeDias);
        System.out.println("Semanas: " + idadeSemanas);

        scanner.close();
    }
}
