/*
 * Contains Duplicate
 *
 * https://coddy.tech/problems/ru/contains-duplicate
 *
 * Легко Хеширование +10
 * Дан массив целых чисел nums. Верните true, если какое-либо значение встречается в нём как минимум дважды, и false, если все значения различны.
 * Функция
 * containsDuplicate ( nums : integer-array ) → boolean
 * nums integer-array
 * целые числа для проверки
 * Возвращает boolean
 * true, если какое-либо значение встречается не менее двух раз, в противном случае — false
 * Ограничения
 * - 1 ≤ nums.length ≤ 10^4
 * - -10^9 ≤ nums[i] ≤ 10^9
 */

function containsDuplicate(nums) {
  let maps = new Map();
  for (let num of nums) {
    let current = maps.get(num) ?? 0;
    if (current + 1 > 1) {
      return true;
    }
    maps.set(num, current + 1);
  }

  return false;
}

module.exports = containsDuplicate;
