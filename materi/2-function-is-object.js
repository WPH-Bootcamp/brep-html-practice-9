// 1. Disimpan di variabel
const sayHello = function () {
  return "Hellooo";
};

console.log(sayHello());

// 2. Dikirim ke Parameter
function execute(ucup) {
  ucup();
}

execute(function () {
  console.log("Sudah berjalan....");
});

// 3. Dikembalikan dari function
function makeGreeting() {
  return function () {
    console.log("HALOOO.....");
  };
}

const greet = makeGreeting();
greet();

console.log(makeGreeting instanceof Object);

// 4. Function bisa punya property
function greeting(name) {
  return "Halo " + name;
}

greeting.language = "Bahasa Indonesia";
console.log(greeting.language);
console.log(greeting("Ucup"));
