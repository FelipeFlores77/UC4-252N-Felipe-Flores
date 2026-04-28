// Classe base
class Veiculo {
    marca: string;
  
    constructor(marca: string) {
      this.marca = marca;
    }
  
    mover() {
      console.log(`${this.marca} está se movendo.`);
    }
  }
  
  // Classes filhas
  class Carro extends Veiculo {
    buzinar() {
      console.log(`${this.marca} está buzinando: Biii Biii!`);
    }
  }
  
  class Moto extends Veiculo {
    empinar() {
      console.log(`${this.marca} está empinando a moto!`);
    }
  }
  
  const carro = new Carro("Toyota");
  const moto = new Moto("Honda");
  
  carro.mover();   // Toyota está se movendo.
  carro.buzinar(); // Toyota está buzinando: Biii Biii!
  moto.mover();    // Honda está se movendo.
  moto.empinar();  // Honda está empinando a moto!