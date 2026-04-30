// const globalVariabel = "global";

// function outer() {
//   const localVariabel1 = "local1";
//   //   console.log(globalVariabel);
//   return localVariabel1;
// }

// function outer2() {
//   const localVariabel2 = "local2";
//   //   console.log(globalVariabel);

//   console.log(localVariabel2);
// }

// console.log(outer());
// outer2();

// // Scope Chain
// const globalVar = "global";

// function outer() {
//   const outerVar = "outer";
//   function inner() {
//     const innerVar = "inner";
//     console.log(innerVar, outerVar, globalVar);
//   }
//   inner();
// }

// outer();

// Closure -> ketika variabel mengingat tempat dia dilahirkan
function makeCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}

const counter = makeCounter();
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());
