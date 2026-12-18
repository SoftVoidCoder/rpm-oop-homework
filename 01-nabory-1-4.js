'use strict';

// ===== Группа 1 =====
// 1) sum, multiply, isEven тремя способами
function sumDecl(a, b) { return a + b; }
function multiplyDecl(a, b) { return a * b; }
function isEvenDecl(num) { return num % 2 === 0; }

const sumExpr = function (a, b) { return a + b; };
const multiplyExpr = function (a, b) { return a * b; };
const isEvenExpr = function (num) { return num % 2 === 0; };

const sumArrow = (a, b) => a + b;
const multiplyArrow = (a, b) => a * b;
const isEvenArrow = (num) => num % 2 === 0;

console.log(sumDecl(2, 3), sumExpr(2, 3), sumArrow(2, 3));
console.log(multiplyDecl(2, 3), multiplyExpr(2, 3), multiplyArrow(2, 3));
console.log(isEvenDecl(4), isEvenExpr(5), isEvenArrow(6));

// 2) greet и greetArrow
const user = {
  name: 'Аня',
  greet: function () { console.log(`Привет, я ${this.name}`); },
  greetArrow: () => { console.log(`Привет, я ${this.name}`); },
};
user.greet();      // Привет, я Аня
user.greetArrow(); // Привет, я undefined
// Разница: у обычной функции this определяется при вызове — вызвали как user.greet(),
// значит this = user. У стрелочной функции своего this нет, она берёт this
// из места, где была создана (уровень модуля), а там this не user, поэтому name = undefined.

// 3) Потеря this в setTimeout
const timer = {
  name: 'Таймер',
  sayName() { console.log(`Я ${this.name}`); },
};
// Ошибка: setTimeout(timer.sayName, 100) — метод передаётся без объекта, this теряется.
// Исправление: привязать this через bind (или обернуть в стрелку () => timer.sayName()).
setTimeout(timer.sayName.bind(timer), 100);

// ===== Группа 2 =====
// 1) product
const product = {
  name: 'Ноутбук',
  price: 50000,
  quantity: 3,
  getTotalPrice() { return this.price * this.quantity; },
};
console.log('Итого за товар:', product.getTotalPrice());

// 2) student
const student = {
  name: 'Иван',
  grades: { математика: 5, физика: 4, информатика: 5 },
  getAverageGrade() {
    const values = Object.values(this.grades);
    return values.reduce((s, g) => s + g, 0) / values.length;
  },
};
console.log('Средний балл:', student.getAverageGrade().toFixed(2));
const { name, grades } = student;
console.log(name, grades);

// 3) mergeObjects через for...in
function mergeObjects(obj1, obj2) {
  const result = {};
  for (const key in obj1) result[key] = obj1[key];
  for (const key in obj2) result[key] = obj2[key];
  return result;
}
console.log(mergeObjects({ a: 1, b: 2 }, { b: 3, c: 4 }));

// ===== Группа 3 =====
const goods = [
  { name: 'Телефон', price: 25000, category: 'electronics' },
  { name: 'Наушники', price: 3000, category: 'electronics' },
  { name: 'Ноутбук', price: 60000, category: 'electronics' },
  { name: 'Мышь', price: 800, category: 'electronics' },
  { name: 'Клавиатура', price: 1500, category: 'electronics' },
  { name: 'Хлеб', price: 50, category: 'food' },
  { name: 'Сыр', price: 700, category: 'food' },
  { name: 'Кофе', price: 1200, category: 'food' },
  { name: 'Икра', price: 3500, category: 'food' },
  { name: 'Футболка', price: 900, category: 'clothes' },
  { name: 'Куртка', price: 7000, category: 'clothes' },
  { name: 'Кроссовки', price: 5500, category: 'clothes' },
  { name: 'Носки', price: 200, category: 'clothes' },
  { name: 'Книга', price: 600, category: 'books' },
  { name: 'Энциклопедия', price: 2500, category: 'books' },
];

// 1) названия товаров дороже 1000
const expensiveNames = goods.filter((g) => g.price > 1000).map((g) => g.name);
console.log('Дороже 1000:', expensiveNames);

// 2) reduce: общая стоимость и количество по категориям
const totalCost = goods.reduce((sum, g) => sum + g.price, 0);
const countByCategory = goods.reduce((acc, g) => {
  acc[g.category] = (acc[g.category] || 0) + 1;
  return acc;
}, {});
console.log('Общая стоимость:', totalCost);
console.log('По категориям:', countByCategory);

// 3) сортировка по цене и группировка одним reduce
const sorted = [...goods].sort((a, b) => a.price - b.price);
const grouped = sorted.reduce((acc, g) => {
  (acc[g.category] = acc[g.category] || []).push(g);
  return acc;
}, {});
console.log('Сгруппировано:', grouped);

// ===== Группа 4 =====
const catalog = [
  { id: 1, title: 'Ведьмак 3', genre: 'RPG', price: 1500, rating: 9.5 },
  { id: 2, title: 'Minecraft', genre: 'Sandbox', price: 1800, rating: 9.0 },
  { id: 3, title: 'Doom Eternal', genre: 'Shooter', price: 2000, rating: 8.8 },
  { id: 4, title: 'Hades', genre: 'Roguelike', price: 900, rating: 9.3 },
  { id: 5, title: 'Stardew Valley', genre: 'Sim', price: 500, rating: 9.1 },
  { id: 6, title: 'Portal 2', genre: 'Puzzle', price: 400, rating: 9.4 },
  { id: 7, title: 'Hollow Knight', genre: 'Metroidvania', price: 600, rating: 9.2 },
  { id: 8, title: 'Celeste', genre: 'Platformer', price: 700, rating: 8.9 },
];

function addItem(item) {
  const id = catalog.length ? Math.max(...catalog.map((i) => i.id)) + 1 : 1;
  const newItem = { id, ...item };
  catalog.push(newItem);
  return newItem;
}

function removeItem(id) {
  const index = catalog.findIndex((i) => i.id === id);
  if (index === -1) return false;
  catalog.splice(index, 1);
  return true;
}

function updateItem(id, changes) {
  const item = findItem(id);
  if (!item) return null;
  Object.assign(item, changes, { id });
  return item;
}

function findItem(id) {
  return catalog.find((i) => i.id === id) || null;
}

function findByField(field, value) {
  return catalog.filter((i) => i[field] === value);
}

function getStats() {
  const count = catalog.length;
  const avg = (field) => (count ? catalog.reduce((s, i) => s + i[field], 0) / count : 0);
  return {
    count,
    averagePrice: avg('price'),
    averageRating: avg('rating'),
    maxPrice: count ? Math.max(...catalog.map((i) => i.price)) : 0,
    minPrice: count ? Math.min(...catalog.map((i) => i.price)) : 0,
  };
}

// (*) универсальная сортировка
function sortBy(field, order = 'asc') {
  const dir = order === 'desc' ? -1 : 1;
  return [...catalog].sort((a, b) => {
    if (a[field] > b[field]) return dir;
    if (a[field] < b[field]) return -dir;
    return 0;
  });
}

addItem({ title: 'Terraria', genre: 'Sandbox', price: 300, rating: 9.0 });
updateItem(3, { price: 1700 });
removeItem(8);
console.log(findItem(3));
console.log(findByField('genre', 'Sandbox'));
console.log(getStats());
console.log(sortBy('rating', 'desc').map((i) => i.title));
