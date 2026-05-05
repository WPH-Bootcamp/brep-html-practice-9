class Order {
  static totalOrders = 0;

  constructor(product) {
    this.product = product;
    Order.totalOrders++;
  }

  static getTotalOrders() {
    return `Order yang sudah dilakukan ada sebanyak : ${Order.totalOrders} Items`;
  }
}

class Consumen extends Order {}

const order1 = new Order("Keyboard");
const order2 = new Order("Mouse");
const order3 = new Order("Laptop");
const order4 = new Order("Laptop");
const order5 = new Order("Laptop");
const order6 = new Order("Rumah");

console.log(Order.getTotalOrders());

const order7 = new Consumen("Mobil");
console.log(Consumen.getTotalOrders());
