/*
 * Count Digits
 *
 * https://coddy.tech/problems/ru/count-digits
 *
 * Новичок Математика и моделирование +10
 * Для заданного неотрицательного целого числа n верни количество цифр в его записи в десятичной системе счисления без ведущих нулей. Ноль записывается одной цифрой 0, поэтому в нём одна цифра.
 * Функция
 * countDigits ( n : integer ) → integer
 * n integer
 * неотрицательное целое число для измерения
 * Возвращает integer
 * количество десятичных цифр в n
 * Ограничения
 * - 0 ≤ n ≤ 2^31-1
 */

function countDigits(n) {
  if (n === 0) return 1;

  let count = 0;
  while (n > 0) {
    count++;
    n = Math.floor(n / 10);
  }

  return count;
}

module.exports = countDigits;
