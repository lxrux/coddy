/*
 * Greatest Common Divisor
 *
 * https://coddy.tech/problems/ru/greatest-common-divisor
 *
 * Новичок Математика и моделирование +10
 * Даны два положительных целых числа a и b. Верните их наибольший общий делитель: наибольшее целое число, на которое оба числа делятся без остатка.
 * Например, числа, на которые делятся и 8, и 12, — это 1, 2 и 4, поэтому ответ — 4.
 * Функция
 * gcd ( a : integer , b : integer ) → integer
 * a integer
 * первое положительное целое число
 * b integer
 * второе положительное целое число
 * Возвращает integer
 * наибольшее целое число, на которое делятся и a, и b
 * Ограничения
 * - 1 ≤ a ≤ 10^9
 * - 1 ≤ b ≤ 10^9
 */

function gcd(a, b) {
  let firstDivs = [];
  if (a > b) {
    [a, b] = [b, a];
  }

  for (let i = 1; i <= a; i++) {
    if (a % i === 0) {
      firstDivs.push(i);
    }
  }

  let ans = 1;
  for (let i = firstDivs.length - 1; i > 0; i--) {
    if (b % firstDivs[i] === 0) {
      ans = firstDivs[i];
      break;
    }
  }

  return ans;
}

module.exports = gcd;
