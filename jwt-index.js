// Задание «Проверь бейдж»: JWT своими руками
// Запуск: node index.js
const crypto = require('crypto');

const SECRET = 'super-secret';
const encode = obj => Buffer.from(JSON.stringify(obj)).toString('base64url');
const makeSignature = data => crypto.createHmac('sha256', SECRET).update(data).digest('base64url');

function sign(payload) {
  const header = encode({ alg: 'HS256', typ: 'JWT' });
  const body = encode(payload);
  return `${header}.${body}.${makeSignature(`${header}.${body}`)}`;
}

function verify(token) {
  const [header, body, signature] = token.split('.');
  if (signature !== makeSignature(`${header}.${body}`)) {
    throw new Error('Подпись не совпадает — токен подделан!');
  }
  const payload = JSON.parse(Buffer.from(body, 'base64url').toString());
  if (Date.now() / 1000 > payload.exp) {
    throw new Error('Токен просрочен');
  }
  return payload;
}

// ШАГ 1. Что видно в токене
const exp = Math.floor(Date.now() / 1000) + 60;
const token = sign({ userId: 1, role: 'student', name: 'Кирилл', exp });
console.log('Шаг 1. Токен:', token);
console.log('Шаг 1. Проверка:', verify(token));

// ВОПРОС 1: Вы не вводили на jwt.io секрет, а имя всё равно видно. Почему?
// Можно ли класть в токен пароль?
// ОТВЕТ: payload не шифруется, он просто закодирован в base64url, и раскодировать его
// может кто угодно без секрета. Секрет нужен только для подписи. Поэтому пароль и другие
// секретные данные класть в токен нельзя, их прочитает любой, у кого есть токен.

// ШАГ 2. Бейдж с коротким сроком
const shortExp = Math.floor(Date.now() / 1000) + 3;
const shortToken = sign({ userId: 1, role: 'student', exp: shortExp });
console.log('Шаг 2. Сразу:', verify(shortToken));

setTimeout(() => {
  try {
    verify(shortToken);
    console.log('Шаг 2. Через 5 секунд: токен всё ещё действует?!');
  } catch (e) {
    console.log('Шаг 2. Через 5 секунд:', e.message);
  }
}, 5000);

// ВОПРОС 2: Что вывелось сразу, а что через 5 секунд?
//           В какой строке функции verify это проверяется?
// ОТВЕТ: сразу вывелся payload { userId: 1, role: 'student', exp: ... }, то есть токен
// действует. Через 5 секунд вывелось «Токен просрочен». Это проверяет строка
// if (Date.now() / 1000 > payload.exp): она сравнивает текущее время со сроком exp.

// ШАГ 3. Взлом с чужим секретом
const [h] = token.split('.');
const hackBody = encode({ userId: 1, role: 'admin', exp });
const hackSig = crypto.createHmac('sha256', 'hacker-secret').update(`${h}.${hackBody}`).digest('base64url');
try {
  verify(`${h}.${hackBody}.${hackSig}`);
  console.log('Шаг 3. Взлом удался?!');
} catch (e) {
  console.log('Шаг 3. Взлом:', e.message);
}

// ВОПРОС 3: Почему взлом не удался?
//           Что должно было бы быть у хакера, чтобы подделка прошла?
// ОТВЕТ: сервер пересчитал подпись своим секретом super-secret, а она не совпала с
// подписью хакера, сделанной ключом hacker-secret. Чтобы подделка прошла, хакеру нужен
// настоящий секретный ключ сервера.

// ИТОГ. Ответьте в 1–2 предложениях
// 4. Из каких трёх частей состоит JWT?
// ОТВЕТ: header (алгоритм и тип), payload (данные) и signature (подпись), разделённые точками.
//
// 5. Чем base64url отличается от шифрования?
// ОТВЕТ: base64url — это кодирование: его можно раскодировать без ключа, так что данные
// не скрыты. Шифрование без ключа не прочитать.
//
// 6. Какие две вещи проверяет verify?
// ОТВЕТ: что подпись совпадает (токен не подделан) и что срок exp ещё не истёк.
