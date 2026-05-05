class Wallet {
  #balance = 0;
  #password;

  constructor(initialBalance, password) {
    this.#balance = initialBalance;
    this.#password = password;
  }

  getBalance() {
    return this.#balance;
  }

  deposit(amount) {}

  withdraw(amount) {
    if (amount > this.#balance) {
      return "Saldo tidak cukup";
      return;
    }

    if (amount <= 0) {
      console.log("Jumlah penarikan harus lebih besar dari 0");
      return;
    }

    this.#balance -= amount;
    console.log(`Berhasil menarik ${amount}. Sisa saldo: ${this.#balance}`);
  }
}

const myWallet = new Wallet(100, "123456");
console.log(myWallet.getBalance());

myWallet.withdraw(30);
