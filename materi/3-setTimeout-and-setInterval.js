// 1. setTimeout
console.log("Layani Customer");
setTimeout(() => {
  console.log("Process Pesanan");
}, 3000);
console.log("Layani Customer Lain");

// 2. setInterval
let count = 0;

const id = setInterval(() => {
  count++;
  console.log("Tick", count);
  if (count === 3) {
    clearInterval(id);
  }
}, 1000);
