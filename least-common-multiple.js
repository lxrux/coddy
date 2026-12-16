/*
 * Least Common Multiple
 *
 * https://coddy.tech/problems/ru/least-common-multiple
 *
 * Новичок Математика и моделирование +10
 * Даны два положительных целых числа a и b. Верните их наименьшее общее кратное: наименьшее положительное целое число, которое делится и на a, и на b без остатка.
 * Функция
 * lcm ( a : integer , b : integer ) → integer
 * a integer
 * первое положительное целое число
 * b integer
 * второе положительное целое число
 * Возвращает integer
 * наименьшее положительное целое число, кратное и a, и b
 * Ограничения
 * - 1 ≤ a ≤ 10^6
 * - 1 ≤ b ≤ 10^6
 * - Ответ помещается в знаковое 32-битное целое число: lcm(a, b) ≤ 2^31-1. Произведение a × b может не помещаться.
 */

function lcm(a, b) {
  let current = Math.min(a, b);
  while (true) {
    if (current % a === 0 && current % b === 0) {
      return current;
    }

    current++;
  }
}

module.exports = lcm;
