/*
 * Summary Ranges
 * 
 * https://coddy.tech/problems/ru/summary-ranges
 * 
 * Легко Интервалы Массивы и строки +10
 * Дан отсортированный массив nums различных целых чисел. Разбейте его на минимальное количество диапазонов последовательных целых чисел так, чтобы каждое значение входило ровно в один диапазон. Запишите диапазон a..b в виде текста "a->b" или просто "a", если он содержит одно значение. Верните диапазоны в порядке возрастания.
 * Функция
 * summaryRanges ( nums : integer-array ) → string-array
 * nums integer-array
 * отсортированный массив различных целых чисел
 * Возвращает string-array
 * диапазоны в виде текста, от наименьших значений к наибольшим
 * Ограничения
 * - 1 ≤ nums.length ≤ 5000
 * - -10^9 ≤ nums[i] ≤ 10^9
 * - nums отсортирован по возрастанию и не содержит дубликатов.
 */

function summaryRanges(nums) {
  let ans = [];
  let startInt = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i - 1] + 1 !== nums[i]) {
      ans.push(`${startInt === nums[i - 1] ? startInt : startInt + '->' + nums[i - 1]}`);
      startInt = nums[i];
    }
  }

  ans.push(`${startInt === nums[nums.length - 1] ? startInt : startInt + '->' + nums[nums.length - 1]}`);

  return ans;
}

module.exports = summaryRanges;
