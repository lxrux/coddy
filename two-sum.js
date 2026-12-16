/*
 * Two Sum
 *
 * https://coddy.tech/problems/ru/two-sum
 *
 * Легко Хеширование +10
 * Дан массив целых чисел nums и целое число target. Ровно два элемента массива nums, находящиеся на разных позициях, в сумме дают target. Верните индексы этих двух элементов, сначала меньший индекс.
 * Функция
 * twoSum ( nums : integer-array , target : integer ) → integer-array
 * nums integer-array
 * массив целых чисел для поиска
 * target integer
 * сумма двух элементов должна достигать
 * Возвращает integer-array
 * два индекса, сначала меньший
 * Ограничения
 * - 2 ≤ nums.length ≤ 10^4
 * - -10^9 ≤ nums[i] ≤ 10^9
 * - -10^9 ≤ target ≤ 10^9
 * - Ровно одна пара различных позиций в сумме дает target.
 */

function twoSum(nums, target) {
  for (let i = 0; i < nums.length - 1; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
}

module.exports = twoSum;
