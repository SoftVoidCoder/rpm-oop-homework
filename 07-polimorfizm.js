'use strict';

class Shape {
  constructor(name) {
    this.name = name;
  }

  getArea() {
    return 0;
  }

  getPerimeter() {
    return 0;
  }

  toString() {
    return `${this.name}: S = ${this.getArea().toFixed(2)}, P = ${this.getPerimeter().toFixed(2)}`;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super('Круг');
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius ** 2;
  }

  getPerimeter() {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super('Прямоугольник');
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }

  getPerimeter() {
    return 2 * (this.width + this.height);
  }
}

class Triangle extends Shape {
  constructor(a, b, c) {
    super('Треугольник');
    if (a + b <= c || a + c <= b || b + c <= a) throw new Error('Такого треугольника не бывает');
    this.a = a;
    this.b = b;
    this.c = c;
  }

  getArea() {
    const p = this.getPerimeter() / 2; // формула Герона
    return Math.sqrt(p * (p - this.a) * (p - this.b) * (p - this.c));
  }

  getPerimeter() {
    return this.a + this.b + this.c;
  }
}

// 1) суммарная площадь массива фигур
const shapes = [new Circle(1), new Rectangle(2, 3), new Triangle(3, 4, 5), new Circle(2)];
const totalArea = shapes.reduce((sum, s) => sum + s.getArea(), 0);
console.log('Суммарная площадь:', totalArea.toFixed(2));

// 2) Employee → Developer/Designer/Manager
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  calculateBonus() {
    return this.salary * 0.05;
  }
}

class Developer extends Employee {
  calculateBonus() {
    return this.salary * 0.15;
  }
}

class Designer extends Employee {
  calculateBonus() {
    return this.salary * 0.1;
  }
}

class Manager extends Employee {
  constructor(name, salary, teamSize) {
    super(name, salary);
    this.teamSize = teamSize;
  }

  calculateBonus() {
    return this.salary * 0.1 + this.teamSize * 2000;
  }
}

const staff = [
  new Developer('Иван', 150000),
  new Designer('Мария', 100000),
  new Manager('Олег', 180000, 5),
  new Employee('Света', 50000),
];
const totalBonus = staff.reduce((sum, e) => sum + e.calculateBonus(), 0);
console.log('Общая сумма бонусов:', totalBonus);

// 3) NotificationSender
class NotificationSender {
  send(message) {
    return `Уведомление: ${message}`;
  }
}

class EmailSender extends NotificationSender {
  constructor(email) {
    super();
    this.email = email;
  }

  send(message) {
    return `Email на ${this.email}: ${message}`;
  }
}

class SmsSender extends NotificationSender {
  constructor(phone) {
    super();
    this.phone = phone;
  }

  send(message) {
    return `SMS на ${this.phone}: ${message}`;
  }
}

class PushSender extends NotificationSender {
  constructor(device) {
    super();
    this.device = device;
  }

  send(message) {
    return `Push на ${this.device}: ${message}`;
  }
}

function notifyAll(senders, message) {
  return senders.map((s) => s.send(message));
}

const senders = [new EmailSender('test@mail.ru'), new SmsSender('+79990001122'), new PushSender('iPhone')];
notifyAll(senders, 'Ваш заказ отправлен').forEach((line) => console.log(line));
