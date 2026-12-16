/*
 * Check Prime Number
 *
 * https://coddy.tech/problems/ru/check-prime-number
 *
 * Новичок Математика и моделирование +10
 * Простое число — это целое число больше 1, единственными делителями которого являются 1 и оно само. Вам дано положительное целое число n. Верните true, если n — простое число, и false в противном случае. Число 1 не является простым.
 * Функция
 * isPrime ( n : integer ) → boolean
 * n integer
 * положительное целое число для проверки
 * Возвращает boolean
 * true, если n — простое число, иначе false
 * Ограничения
 * - 1 ≤ n ≤ 2^31 - 1
 */

function isPrime(n) {
  if (n <= 1) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;

  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}

module.exports = isPrime;
