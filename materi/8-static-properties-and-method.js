class Person {
  static species = "Homo sapiens";

  constructor(name) {
    this.name = name;
  }

  static createAnonymous() {
    return new Person("Anonymous");
  }
}

console.log(Person.species);
const userByClass = Person.createAnonymous();
console.log(userByClass);

const budi = new Person("Budi");
console.log(budi);
console.log(budi.name);
console.log(budi.species);

class Config {
  static API = "https://api.example.com";
}

