'use strict';

class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  getInfo() {
    return `${this.name}, зарплата ${this.salary} ₽`;
  }
}

class Manager extends Employee {
  constructor(name, salary, teamSize) {
    super(name, salary);
    this.teamSize = teamSize;
  }

  getInfo() {
    return `${super.getInfo()}, руководит командой из ${this.teamSize} человек`;
  }
}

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

console.log(new Employee('Иван', 60000).getInfo());
console.log(new Manager('Ольга', 120000, 7).getInfo());
[new Circle(3), new Rectangle(4, 5), new Triangle(3, 4, 5)].forEach((s) => console.log(String(s)));
