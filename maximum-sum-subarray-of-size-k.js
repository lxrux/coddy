/*
 * Maximum Sum Subarray of Size K
 *
 * https://coddy.tech/problems/ru/maximum-sum-subarray-of-size-k
 *
 * Легко Скользящее окно +10
 * Дан массив целых чисел nums и длина окна k. Рассмотрите каждый непрерывный участок ровно из k соседних элементов и верните наибольшую сумму среди них. Значения могут быть отрицательными, поэтому и ответ может быть отрицательным.
 * Функция
 * maxSumSubarray ( nums : integer-array , k : integer ) → integer
 * nums integer-array
 * массив целых чисел
 * k integer
 * сколько соседних элементов содержит каждое окно
 * Возвращает integer
 * наибольшая сумма любых k последовательных элементов
 * Ограничения
 * - 1 ≤ k ≤ nums.length ≤ 10^4
 * - -10^4 ≤ nums[i] ≤ 10^4
 */

function maxSumSubarray(nums, k) {
  let current = 0;
  for (let i = 0; i < k; i++) {
    current += nums[i];
  }
  let max = current;
  for (let i = 1; i < nums.length - k + 1; i++) {
    current = current - nums[i - 1] + nums[i + k - 1];
    if (max < current) {
      max = current;
    }
  }

  return max;
}

module.exports = maxSumSubarray;
