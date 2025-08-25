public class RacaoGatos {
    public static void main(String[] args) {
        // Informações já definidas
        double pesoSacoKg = 5.0; // peso do saco de ração em kg
        double racaoPorGatoGramas = 100.0; // quantidade de ração diária por gato em gramas
        int numeroGatos = 2;
        int dias = 5;

        // Converter o peso do saco para gramas
        double pesoSacoGramas = pesoSacoKg * 1000;

        // Calcular o consumo total em 5 dias pelos dois gatos
        double consumoTotal = numeroGatos * racaoPorGatoGramas * dias;

        // Calcular quanto restará de ração no saco
        double racaoRestante = pesoSacoGramas - consumoTotal;

        // Mostrar o resultado
        System.out.printf("Peso inicial do saco: %.2f kg (%.0f gramas)%n", pesoSacoKg, pesoSacoGramas);
        System.out.printf("Cada gato consome %.0f gramas por dia%n", racaoPorGatoGramas);
        System.out.printf("Após %d dias, restará %.2f gramas (%.2f kg) de ração no saco.%n", 
                          dias, racaoRestante, racaoRestante / 1000);
    }
}
