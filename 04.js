public class RacaoGatos {
    public static void main(String[] args){
        double pesoSacoKg = 1.5;
        double racaoPorGatoporDia = 50;
        double pesoSacoGramas = pesoSacoKg * 1000;
        double consumoTotal = 2 * racaoPorGatoporDia * 5;
        double sobra = pesoSacoGramas - consumoTotal;
        System.out.println("Ração restante após 5 dias: ");
    }
}