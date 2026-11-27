import { Aluno } from "./models/Aluno.js";

const aluno = new Aluno("Bianca", "12345");

console.log("===== REGISTRO DE ALUNOS =====");

console.log("\nTentando inserir nota inválida:");
aluno.setNota(25);

console.log("\nCorrigindo a nota:");
aluno.setNota(15);

console.log("\n===== RESULTADO FINAL =====");
aluno.exibirRelatorio();
