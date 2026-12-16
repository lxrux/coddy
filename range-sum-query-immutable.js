/*
 * Range Sum Query
 *
 * https://coddy.tech/problems/ru/range-sum-query-immutable
 *
 * Легко Префиксные суммы +10
 * Вам дан массив целых чисел nums, который никогда не меняется, и список queries. Каждый запрос — это пара [left, right] индексов с отсчётом от 0, и он запрашивает сумму nums[left] + nums[left+1] + ... + nums[right], включая оба конца. Верните ответы в том же порядке, что и запросы.
 * Функция
 * sumRange ( nums : integer-array , queries : integer-2d-array ) → integer-array
 * nums integer-array
 * массив целых чисел, одинаковый для каждого запроса
 * queries integer-2d-array
 * диапазоны для суммирования, каждый — пара [left, right], где left ≤ right
 * Возвращает integer-array
 * сумма каждого диапазона, по одной на запрос, в порядке запросов
 * Ограничения
 * - 1 ≤ nums.length ≤ 10^4
 * - -10^4 ≤ nums[i] ≤ 10^4
 * - 1 ≤ queries.length ≤ 1500
 * - 0 ≤ left ≤ right < nums.length для каждого запроса [left, right]
 */

function sumRange(nums, queries) {
  let sumArr = [];
  let currentSum = 0;
  for (let num of nums) {
    currentSum += num;
    sumArr.push(currentSum);
  }

  let result = [];
  for (let pair of queries) {
    result.push(sumArr[pair[1]] - (pair[0] === 0 ? 0 : sumArr[pair[0] - 1]));
  }

  return result;
}

module.exports = sumRange;
