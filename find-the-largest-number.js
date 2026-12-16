/*
 * Find the Largest Number
 *
 * https://coddy.tech/problems/ru/find-the-largest-number
 *
 * Новичок Массивы и строки +10
 * Дан непустой список целых чисел nums. Верните наибольшее значение в нём. Значения могут быть отрицательными, поэтому ответ тоже может быть отрицательным. Найдите его, сравнивая значения самостоятельно, без встроенной функции поиска максимума, такой как max.
 * Функция
 * findMax ( nums : integer-array ) → integer
 * nums integer-array
 * список целых чисел для поиска
 * Возвращает integer
 * наибольшее значение в nums
 * Ограничения
 * - 1 ≤ nums.length ≤ 5000
 * - -10^9 ≤ nums[i] ≤ 10^9
 */

function findMax(nums) {
  let max = Number.MIN_SAFE_INTEGER;
  for (let num of nums.map(Number)) {
    if (num > max) {
      max = num;
    }
  }

  return max;
}

module.exports = findMax;
