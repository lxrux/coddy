/*
 * Palindrome String
 *
 * https://coddy.tech/problems/ru/palindrome-string
 *
 * Новичок Два указателя Массивы и строки +10
 * Строка является палиндромом, если она читается одинаково слева направо и справа налево, например level. Напиши функцию, которая получает строку s, состоящую из строчных английских букв, и возвращает true, если s — палиндром, и false в противном случае.
 * Функция
 * isPalindrome ( s : string ) → boolean
 * s string
 * строка в нижнем регистре для проверки
 * Возвращает boolean
 * true, когда s читается одинаково в обоих направлениях
 * Ограничения
 * - 1 ≤ s.length ≤ 5 × 10^4
 * - s содержит только строчные английские буквы (a–z).
 */

function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;
  while (left < s.length / 2) {
    if (s.charAt(left) === s.charAt(right)) {
      left++;
      right--;
    } else {
      return false;
    }
  }

  return true;
}

module.exports = isPalindrome;
