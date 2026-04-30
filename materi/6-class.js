const obj = {
  sayHello: function () {},
};

// Cara Lama
function Person(nama) {
  this.nama = nama;
}

Person.prototype.sayHello = function () {
  return "Helloo, " + this.nama;
};

const ucup = new Person("Ucup");
console.log(ucup.sayHello());

console.log("------------");

// Cara Baru
class Manusia {
  constructor(nama, umur, alamat) {
    this.nama = nama;
    this.umur = umur;
    this.alamat = alamat;
  }

  greet() {
    return "Hello saya adalah " + this.nama;
  }
}
const dicky = new Manusia("Dicky", 75, "Jl Untung Jawa");
console.log(dicky.nama);
console.log(dicky.greet());
