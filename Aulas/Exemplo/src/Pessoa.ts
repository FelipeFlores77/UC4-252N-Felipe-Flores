// Classe base
class Pessoa     {
    nome: string;
  
    constructor(nome: string) {
      this.nome = nome;
    }
  
    apresentar() {
      console.log(`${this.nome} está se movendo.`);
    }
  }
  
  // Classes filhas
    class Professor extends Pessoa {
    ensinar() {
      console.log(`${this.nome} esta ensinando`);
    }}
    
    class Aluno extends Pessoa {
    estudar() {
        console.log(`${this.nome} esta estudando`);
    }}
  
  class Funcionario extends Pessoa {
        nome:string;
        salario:number;

        constructor(nome: string) {
            this.nome = nome
        }
    
        constructor(salario: number) {
        this.salario = salario;
        } 
        mostrarsalario() {
            console.log(`O salario de ${this.nome} é ${this.salario}!!`);
        }}

        class Gerente extends Pessoa {
            aumentarsalario() {
              console.log(`${this.nome} esta ensinando`);
            }

            class estagiario extends Pessoa 
                receberAjudaDeCusto() {
                  console.log(`${this.nome} esta recebendo ajuda de custo!!`);
                }}
  
  const Professor = new professor("Daniel");
  const ProfessorIngles = new professorIngles("Leo");
  
  professorIngles.ensinar();
  professor.ensinar();