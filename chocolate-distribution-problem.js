/*
 * Chocolate Distribution Problem
 *
 * https://coddy.tech/problems/ru/chocolate-distribution-problem
 *
 * Легко Сортировка Скользящее окно +10
 * У тебя есть несколько пакетов шоколада, а packets[i] — количество шоколадок в пакете i. Каждый из m учеников получает ровно один пакет, поэтому раздают m разных пакетов. Выбери их так, чтобы разница между самым большим и самым маленьким из розданных пакетов была как можно меньше.
 * Напиши функцию с именем minDifference, которая возвращает наименьшую возможную разницу.
 * Функция
 * minDifference ( packets : integer-array , m : integer ) → integer
 * packets integer-array
 * количество шоколадок в каждой упаковке
 * m integer
 * число учеников, каждый из которых получает по одному пакету
 * Возвращает integer
 * наименьшая возможная разница между самым большим и самым маленьким выданными пакетами
 * Ограничения
 * - 2 ≤ m ≤ packets.length ≤ 10^4
 * - 1 ≤ packets[i] ≤ 10^5
 * - В двух упаковках может быть одинаковое количество шоколадок.
 */

function minDifference(packets, m) {
  let min = Number.MAX_SAFE_INTEGER;
  let index = 0;
  packets.sort((a, b) => a - b);
  while (index + m - 1 < packets.length) {
    let diff = packets[m + index - 1] - packets[index];
    if (diff < min) {
      min = diff;
    }
    index++;
  }

  return min;
}

module.exports = minDifference;
