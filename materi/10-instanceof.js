class Animal {}

class Dog extends Animal {}
const anjing = new Dog();

console.log(anjing instanceof Dog);
console.log(anjing instanceof Animal);
console.log(anjing instanceof Object);

class Cat {}
const kucing = new Cat();

console.log(kucing instanceof Cat);
console.log(kucing instanceof Animal);
console.log(kucing instanceof Object);
