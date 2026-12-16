/*
 * Second Largest Number
 *
 * https://coddy.tech/problems/ru/second-largest-number
 *
 * Новичок Массивы и строки +10
 * Дан список целых чисел nums. Верните второе по величине уникальное значение: наибольшее значение, которое строго меньше максимального. Значения могут повторяться, поэтому для [5, 5, 3] ответ — 3, а не 5. В списке всегда есть как минимум два разных значения.
 * Функция
 * secondLargest ( nums : integer-array ) → integer
 * nums integer-array
 * список целых чисел, содержащий как минимум два различных значения
 * Возвращает integer
 * наибольшее значение, которое меньше максимального
 * Ограничения
 * - 2 ≤ nums.length ≤ 5000
 * - -10^9 ≤ nums[i] ≤ 10^9
 * - nums содержит как минимум два различных значения.
 */

function secondLargest(nums) {
  let max1 = Number.MIN_SAFE_INTEGER;
  let max2 = Number.MIN_SAFE_INTEGER;

  for (let num of nums.map(Number)) {
    if (num > max1 && num !== max1) {
      max2 = max1;
      max1 = num;
    } else if (num < max1 && num > max2) {
      max2 = num;
    }
  }

  return max2;
}

module.exports = secondLargest;
