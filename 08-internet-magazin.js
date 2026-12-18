'use strict';

class Product {
  constructor(name, price, stock) {
    if (!name) throw new Error('У товара должно быть название');
    if (price <= 0) throw new Error('Цена должна быть положительной');
    this.name = name;
    this.price = price;
    this.stock = stock;
  }
}

class User {
  #password;

  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.#password = password;
  }

  checkPassword(input) {
    return input === this.#password;
  }

  getDiscount() {
    return 0;
  }
}

class PremiumUser extends User {
  getDiscount() {
    return 0.1; // 10% скидка
  }
}

class DiscountCalculator {
  // скидка пользователя + промокоды
  static promoCodes = { SALE5: 0.05, NEWYEAR: 0.15 };

  static calculate(order, promoCode) {
    const userDiscount = order.user.getDiscount();
    const promoDiscount = DiscountCalculator.promoCodes[promoCode] || 0;
    const discount = Math.min(userDiscount + promoDiscount, 0.5); // не больше 50%
    return Math.round(order.total * (1 - discount));
  }
}

class Order {
  static count = 0;

  constructor(user, items) {
    Order.count++;
    this.id = Order.count;
    this.user = user;
    this.items = items;
    this.status = 'создан';
    this.total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  }

  applyDiscount(promoCode) {
    this.total = DiscountCalculator.calculate(this, promoCode);
    return this.total;
  }

  setStatus(status) {
    this.status = status;
  }
}

class Cart {
  constructor(user) {
    this.user = user;
    this.items = []; // { product, quantity }
  }

  add(product, quantity = 1) {
    const item = this.items.find((i) => i.product === product);
    const inCart = item ? item.quantity : 0;
    if (inCart + quantity > product.stock) {
      throw new Error(`Недостаточно товара «${product.name}» на складе`);
    }
    if (item) item.quantity += quantity;
    else this.items.push({ product, quantity });
  }

  remove(product, quantity = Infinity) {
    const item = this.items.find((i) => i.product === product);
    if (!item) return;
    item.quantity -= quantity;
    if (item.quantity <= 0) this.items = this.items.filter((i) => i !== item);
  }

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  }

  checkout() {
    if (!this.items.length) throw new Error('Корзина пуста');
    this.items.forEach((i) => { i.product.stock -= i.quantity; });
    const order = new Order(this.user, this.items);
    this.items = [];
    return order;
  }
}

const phone = new Product('Телефон', 30000, 5);
const case_ = new Product('Чехол', 1000, 10);
const charger = new Product('Зарядка', 2000, 3);

const ivan = new User('Иван', 'ivan@mail.ru', '123');
const anna = new PremiumUser('Анна', 'anna@mail.ru', 'qwe');

const cart1 = new Cart(ivan);
cart1.add(phone);
cart1.add(case_, 2);
cart1.add(case_);
cart1.remove(case_, 1);
console.log('Корзина Ивана:', cart1.getTotal());
const order1 = cart1.checkout();
console.log(`Заказ №${order1.id}:`, order1.total, '→ со скидкой', order1.applyDiscount('SALE5'));

const cart2 = new Cart(anna);
cart2.add(charger, 2);
cart2.add(phone);
const order2 = cart2.checkout();
order2.setStatus('оплачен');
console.log(`Заказ №${order2.id}:`, order2.total, '→ со скидкой', order2.applyDiscount('NEWYEAR'), order2.status);

try {
  new Cart(ivan).add(charger, 5);
} catch (e) {
  console.log('Ошибка:', e.message);
}
console.log('Всего заказов:', Order.count, '| Телефонов на складе:', phone.stock);
