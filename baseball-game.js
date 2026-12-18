/*
 * Baseball Game
 * 
 * https://coddy.tech/problems/ru/baseball-game
 * 
 * Легко Стек +10
 * Ты ведёшь счёт в необычной игре. Читай operations слева направо; каждая запись меняет список очков. Целое число, например "7" или "-2", добавляет это количество очков. "+" добавляет сумму двух последних очков, "D" добавляет удвоенное последнее количество очков, а "C" навсегда удаляет последние очки.
 * Напиши функцию с именем calPoints, которая возвращает сумму очков, оставшихся в списке после последней операции. Сумма пустого списка равна 0.
 * Функция
 * calPoints ( operations : string-array ) → integer
 * operations string-array
 * операции по порядку: целые числа в виде текста или "+", "D", "C"
 * Возвращает integer
 * сумма баллов, которые остаются в записи на конец
 * Ограничения
 * - 1 ≤ operations.length ≤ 5000
 * - Каждая запись — это "+", "D", "C" или целое число, записанное в десятичной системе, где -3 × 10^4 ≤ value ≤ 3 × 10^4.
 * - Каждая операция допустима: "+" встречается только тогда, когда в записи есть как минимум две оценки, а "D" и "C" — только когда в ней есть как минимум одна.
 * - Каждый балл в записи и итоговая сумма помещаются в 32-битное целое число со знаком.
 */

function calPoints(operations) {
  let stack = [];
  let result = 0;

  for (let op of operations) {
    if (op === 'D') {
      let el = stack[stack.length - 1] * 2;
      stack.push(el);
      result += el;
    }
    else if (op === '+') {
      let el = stack[stack.length - 1] + stack[stack.length - 2];
      stack.push(el);
      result += el;
    }
    else if (op === 'C') {
      let el = stack.pop();
      result -= el;
    }
    else {
      let el = Number(op);
      stack.push(el);
      result += el;
    }
  }

  return result;
}

module.exports = calPoints;
