const animal = {
  jenis: "hewan",
  hidup: true,
  bersuara() {
    return "...";
  },
};

const dog = Object.create(animal);
dog.name = "Blacky";
dog.bersuara = function () {
  return "Guk guk guk";
};

console.log(dog.name);
console.log(dog.bersuara());
console.log(dog.jenis);

console.log("==========");
const cat = Object.create(animal);
cat.name = "Kattie";
cat.bersuara = function () {
  return "Miaw miaw...";
};
console.log(cat.name);
console.log(cat.bersuara());

console.log("==========");
const puppy = Object.create(dog);
console.log(puppy.hidup);
console.log(puppy.name);
