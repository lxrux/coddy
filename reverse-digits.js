/*
 * Reverse the Digits
 *
 * https://coddy.tech/problems/ru/reverse-digits
 *
 * Новичок Математика и моделирование +10
 * Дано неотрицательное целое число n. Верните число, полученное записью его десятичных цифр в обратном порядке. Нули, оказавшиеся в начале, пропускаются, поэтому 120 превращается в 21.
 * Функция
 * reverseDigits ( n : integer ) → integer
 * n integer
 * неотрицательное целое число, которое нужно перевернуть
 * Возвращает integer
 * цифры числа n в обратном порядке, как число
 * Ограничения
 * - 0 ≤ n < 10^9
 * - Перевёрнутое число также помещается в знаковое 32-битное целое число.
 */

function reverseDigits(n) {
  let result = '';
  let str = '' + n;
  for (let i = str.length - 1; i >= 0; i--) {
    result += str.charAt(i);
  }

  while (result.charAt(0) === '0' && result.length > 1) {
    result = result.substring(1);
  }

  return result;
}

module.exports = reverseDigits;
