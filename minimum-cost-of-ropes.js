/*
 * Minimum Cost of Ropes
 *
 * https://coddy.tech/problems/ru/minimum-cost-of-ropes
 *
 * Легко Куча Жадные алгоритмы +10
 * У вас есть несколько верёвок, и ropes[i] — это длина верёвки i. Вы можете соединить любые две верёвки в одну, длина которой будет равна сумме их длин, а стоимость соединения будет равна той же сумме. Продолжайте соединять верёвки, пока не останется одна.
 * Напишите функцию с именем minCostRopes, которая возвращает наименьшую общую стоимость соединения всех верёвок в одну или 0, если изначально есть только одна верёвка.
 * Функция
 * minCostRopes ( ropes : integer-array ) → integer
 * ropes integer-array
 * длина каждой верёвки
 * Возвращает integer
 * минимальная общая стоимость соединения всех верёвок в одну
 * Ограничения
 * - 1 ≤ ropes.length ≤ 10^4
 * - 1 ≤ ropes[i] ≤ 100
 * - Ответ помещается в 32-битное знаковое целое число.
 */

function minCostRopes(ropes) {
  let totalCost = 0;

  while (ropes.length > 1) {
    ropes.sort((a, b) => a - b);

    const first = ropes.shift();
    const second = ropes.shift();

    const sum = first + second;

    totalCost += sum;
    ropes.push(sum);
  }

  return totalCost;
}

module.exports = minCostRopes;
