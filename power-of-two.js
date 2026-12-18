/*
 * Power of Two
 * 
 * https://coddy.tech/problems/ru/power-of-two
 * 
 * Легко Битовые операции +10
 * Дано целое число n. Верните true, если n является степенью двойки, то есть n = 2^k для некоторого целого числа k ≥ 0, и false в противном случае. Таким образом, подходят 1, 2, 4 и 8, а 0, 6 и все отрицательные числа — нет.
 * Функция
 * isPowerOfTwo ( n : integer ) → boolean
 * n integer
 * целое число для проверки, которое может быть нулём или отрицательным
 * Возвращает boolean
 * истинно, если n равно 2^k для некоторого k ≥ 0, иначе ложно
 * Ограничения
 * - -2^31 ≤ n ≤ 2^31-1
 */

function isPowerOfTwo(n) {
  if (n < 1) return false;

  return (n & (n - 1)) === 0;
}

module.exports = isPowerOfTwo;
