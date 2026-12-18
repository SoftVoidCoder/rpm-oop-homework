'use strict';

class Book {
  static count = 0;

  constructor(title, author) {
    this.title = title;
    this.author = author;
    Book.count++;
  }
}

class Employee {
  static INTERN_SALARY = 20000;

  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  static createIntern(name) {
    return new Employee(name, Employee.INTERN_SALARY);
  }
}

class MathUtils {
  constructor() {
    throw new Error('MathUtils нельзя создавать, используйте статические методы');
  }

  static sum(numbers) {
    return numbers.reduce((s, n) => s + n, 0);
  }

  static average(numbers) {
    return numbers.length ? MathUtils.sum(numbers) / numbers.length : 0;
  }

  static max(numbers) {
    return Math.max(...numbers);
  }
}

new Book('Война и мир', 'Толстой');
new Book('Отцы и дети', 'Тургенев');
new Book('Обломов', 'Гончаров');
console.log('Создано книг:', Book.count);

console.log(Employee.createIntern('Петя'));

const nums = [4, 8, 15, 16, 23, 42];
console.log(MathUtils.sum(nums), MathUtils.average(nums), MathUtils.max(nums));
