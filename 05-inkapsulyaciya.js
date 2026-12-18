'use strict';

class Person {
  #age;

  constructor(name, age) {
    this.name = name;
    this.age = age; // проходит через сеттер с проверкой
  }

  get age() {
    return this.#age;
  }

  set age(value) {
    if (typeof value !== 'number' || value < 0) {
      throw new Error('Возраст не может быть отрицательным');
    }
    this.#age = value;
  }
}

class BankAccount {
  #balance;

  constructor(owner, balance = 0) {
    this.owner = owner;
    this.#balance = balance;
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error('Сумма пополнения должна быть положительной');
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error('Сумма снятия должна быть положительной');
    if (amount > this.#balance) throw new Error('Недостаточно средств на счёте');
    this.#balance -= amount;
    return this.#balance;
  }
}

class Password {
  #hash;

  constructor(password) {
    this.#hash = Password.#makeHash(password);
  }

  // имитация хеширования — разворот строки
  static #makeHash(str) {
    return str.split('').reverse().join('');
  }

  checkPassword(input) {
    return Password.#makeHash(input) === this.#hash;
  }
}

const p = new Person('Аня', 20);
p.age = 21;
console.log(p.name, p.age);
try {
  p.age = -5;
} catch (e) {
  console.log('Ошибка:', e.message);
}

const acc = new BankAccount('Иван', 1000);
acc.deposit(500);
acc.withdraw(300);
console.log('Баланс:', acc.balance);
try {
  acc.withdraw(10000);
} catch (e) {
  console.log('Ошибка:', e.message);
}

const pass = new Password('qwerty123');
console.log(pass.checkPassword('qwerty123'), pass.checkPassword('12345'));
console.log(pass); // хеш наружу не виден: Password {}
