// Задание: кофейня
// Запуск: node cafe.js

// ===== Часть 1. Напитки =====
class Drink {
  constructor(name) {
    this.name = name;
  }

  // у обычного напитка цены нет, наследники её переопределят
  price() {
    return 0;
  }

  // общий метод для всех напитков
  describe() {
    return `${this.name} — ${this.price()} руб.`;
  }
}

class Coffee extends Drink {
  price() {
    return 150;
  }
}

class Tea extends Drink {
  price() {
    return 100;
  }
}

// ===== Часть 2. Латте =====
class Latte extends Coffee {
  price() {
    return super.price() + 50;
  }
}

// ===== Часть 3. Оплата =====
class Cafe {
  constructor(payment) {
    this.payment = payment; // способ оплаты пришёл снаружи
  }

  order(drink) {
    return `${drink.describe()} ${this.payment.pay(drink.price())}`;
  }
}

class CardPayment {
  pay(sum) {
    return `Оплачено картой: ${sum} руб.`;
  }
}

class CashPayment {
  pay(sum) {
    return `Оплачено наличными: ${sum} руб.`;
  }
}

// ===== Проверки, не трогайте =====
console.log(new Coffee('Кофе').describe()); // Кофе — 150 руб.
console.log(new Tea('Чай').describe());     // Чай — 100 руб.
console.log(new Latte('Латте').describe()); // Латте — 200 руб.

const cafe1 = new Cafe(new CardPayment());
const cafe2 = new Cafe(new CashPayment());

console.log(cafe1.order(new Latte('Латте'))); // Латте — 200 руб. Оплачено картой: 200 руб.
console.log(cafe2.order(new Tea('Чай')));     // Чай — 100 руб. Оплачено наличными: 100 руб.
