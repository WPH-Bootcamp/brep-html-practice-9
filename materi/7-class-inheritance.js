class Manusia {
  constructor(nama, umur) {
    this.nama = nama;
    this.umur = umur;
  }

  sayHello() {
    return `Hello my name is ${this.nama}`;
  }
}

class Siswa extends Manusia {
  constructor(nama, umur, nis) {
    super(nama, umur);
    this.nis = nis;
  }

  info() {
    return `Nama : ${this.nama} - Umur : ${this.umur}`;
  }
}

const ucup = new Siswa("Ucup", 20, "12031923");
console.log(ucup.nama);
console.log(ucup.nis);
console.log(ucup.sayHello());
console.log(ucup.info());

console.log("-----------");

class Guru extends Manusia {
  constructor(nama, nik) {
    super(nama);
    this.nik = nik;
  }
}

const dicky = new Guru("Dicky", "12983189231");
console.log(dicky.nama);
console.log(dicky.nik);
console.log(dicky.sayHello());

console.log("-----------");

class Admin extends Manusia {}
const rara = new Admin("Rara");
console.log(rara.nama);
