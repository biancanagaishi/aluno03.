
export class Aluno {

    // 1. Atributos do aluno
    public nome: string;
    private matricula: string;
    private notaFinal: number;

    // 2. Construtor
    constructor(nome: string, matricula: string) {
        this.nome = nome;
        this.matricula = matricula;
        this.notaFinal = 0;
    }

    // 3. Método para consultar a nota
    public getNota(): number {
        return this.notaFinal;
    }

    // 4. Método para cadastrar a nota
    public setNota(valor: number): void {

        if (valor < 0 || valor > 20) {
            console.log("[ALERTA] Nota inválida! Digite uma nota entre 0 e 20.");
        } else {
            this.notaFinal = valor;
            console.log("Nota registrada com sucesso!");
        }

    }

    // 5. Verificando a situação do aluno
    public verificarAprovacao(): string {

        if (this.notaFinal >= 10) {
            return "Aprovado!";
        } else {
            return "Reprovado!";
        }

    }

    // 6. Exibindo relatório do aluno
    public exibirRelatorio(): void {

        console.log("\n--- FICHA DO ALUNO ---");
        console.log(`Nome: ${this.nome}`);
        console.log(`Matrícula: ${this.matricula}`);
        console.log(`Nota final: ${this.notaFinal}`);
        console.log(`Situação: ${this.verificarAprovacao()}`);
        console.log("----------------------\n");

    }

}
