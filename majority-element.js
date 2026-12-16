/*
 * Majority Element
 *
 * https://coddy.tech/problems/ru/majority-element
 *
 * Легко Хеширование +10
 * Дан массив целых чисел nums длины n. Одно значение встречается в нём более n / 2 раз и называется элементом большинства. Верните его. Значение, встречающееся более чем в половине массива, всегда единственное, поэтому ответ ровно один.
 * Функция
 * majorityElement ( nums : integer-array ) → integer
 * nums integer-array
 * массив целых чисел, в котором одно значение занимает более половины элементов
 * Возвращает integer
 * значение, которое встречается более чем n / 2 раз
 * Ограничения
 * - 1 ≤ nums.length ≤ 10^4
 * - -10^9 ≤ nums[i] ≤ 10^9
 * - Одно значение встречается более чем nums.length / 2 раз.
 */

function majorityElement(nums) {
  let dict = new Map();
  let max = 0;
  let ans = -1;

  for (let num of nums) {
    let currentCount = dict.get(num) ?? 0;
    currentCount++;
    dict.set(num, currentCount);
    if (currentCount > max) {
      max = currentCount;
      ans = num;
    }
  }

  return ans;
}

module.exports = majorityElement;
