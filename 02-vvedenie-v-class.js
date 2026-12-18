'use strict';

// 1) Car на синтаксисе class
class Car {
  constructor(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.speed = 0;
  }

  accelerate(value) {
    this.speed += value;
    return this.speed;
  }

  brake(value) {
    this.speed = Math.max(0, this.speed - value);
    return this.speed;
  }

  getInfo() {
    return `${this.brand} ${this.model} (${this.year}), скорость ${this.speed} км/ч`;
  }
}

// 2) Vehicle / Car / SportsCar — пока отдельные классы без extends
class Vehicle {
  constructor(type, wheels) {
    this.type = type;
    this.wheels = wheels;
  }

  move() {
    return `${this.type} едет на ${this.wheels} колёсах`;
  }
}

class PassengerCar {
  constructor(brand, seats) {
    this.type = 'Легковой автомобиль';
    this.wheels = 4;
    this.brand = brand;
    this.seats = seats;
  }

  move() {
    return `${this.brand} едет на ${this.wheels} колёсах`;
  }

  getSeats() {
    return `В ${this.brand} ${this.seats} мест`;
  }
}

class SportsCar {
  constructor(brand, seats, maxSpeed) {
    this.type = 'Спорткар';
    this.wheels = 4;
    this.brand = brand;
    this.seats = seats;
    this.maxSpeed = maxSpeed;
  }

  move() {
    return `${this.brand} едет на ${this.wheels} колёсах`;
  }

  getSeats() {
    return `В ${this.brand} ${this.seats} мест`;
  }

  turbo() {
    return `${this.brand} разгоняется до ${this.maxSpeed} км/ч`;
  }
}

// 3) TodoList
class TodoList {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  addTask(title) {
    const task = { id: this.nextId++, title, completed: false };
    this.tasks.push(task);
    return task;
  }

  removeTask(id) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  completeTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) task.completed = true;
  }

  getActiveTasks() {
    return this.tasks.filter((t) => !t.completed);
  }

  getCompletedTasks() {
    return this.tasks.filter((t) => t.completed);
  }
}

const car = new Car('Toyota', 'Camry', 2020);
car.accelerate(60);
car.brake(20);
console.log(car.getInfo());

console.log(new Vehicle('Велосипед', 2).move());
console.log(new PassengerCar('Lada', 5).getSeats());
console.log(new SportsCar('Ferrari', 2, 340).turbo());

const todo = new TodoList();
todo.addTask('Сделать домашку');
todo.addTask('Купить хлеб');
todo.addTask('Позвонить маме');
todo.completeTask(1);
todo.removeTask(3);
console.log('Активные:', todo.getActiveTasks());
console.log('Выполненные:', todo.getCompletedTasks());
