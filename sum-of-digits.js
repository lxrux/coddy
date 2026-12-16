/*
 * Sum of Digits
 *
 * https://coddy.tech/problems/ru/sum-of-digits
 *
 * Новичок Математика и моделирование +10
 * Тебе дано неотрицательное целое число n. Верни сумму его десятичных цифр. Например, цифры числа 482 — это 4, 8 и 2, поэтому ответ — 14.
 * Функция
 * sumOfDigits ( n : integer ) → integer
 * n integer
 * неотрицательное целое число, цифры которого ты складываешь
 * Возвращает integer
 * сумма десятичных цифр числа n
 * Ограничения
 * - 0 ≤ n ≤ 2^31-1
 */

function sumOfDigits(n) {
  let sum = 0;

  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }

  return sum;
}

module.exports = sumOfDigits;
