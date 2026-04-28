// Classe base (superclasse)
class Animal {
    nome: string;
  
    constructor(nome: string) {
      this.nome = nome;
    }
  
    comer() {
      console.log(`${this.nome} está comendo.`);
    }
  }
  
  // Classe filha (subclasse)
  class Cachorro extends Animal {
    latir() {
      console.log(`${this.nome} está latindo: Au au!`);
    }
  }
  
  class Gato extends Animal {
    miar() {
      console.log(`${this.nome} está miando: Miau!`);
    }
  }
  
  // Criando instâncias
  const bruno = new Cachorro("Bruno");
  const dudu = new Gato("Dudu");
  
  bruno.comer();   // Bruno está comendo.
  bruno.latir();   // Bruno está latindo: Au au!
  dudu.comer(); // Dudu está comendo.
  dudu.miar();  // Dudu está miando: Miau!

  