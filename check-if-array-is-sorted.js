/*
 * Check if an Array Is Sorted
 *
 * https://coddy.tech/problems/ru/check-if-array-is-sorted
 *
 * Новичок Массивы и строки +10
 * Дан массив целых чисел nums. Верните true, если он упорядочен по неубыванию, то есть каждый элемент меньше или равен следующему за ним, и false в противном случае. Равные соседние элементы допустимы: [2, 2, 3] считается отсортированным массивом. Массив из одного элемента отсортирован.
 * Функция
 * isSorted ( nums : integer-array ) → boolean
 * nums integer-array
 * массив целых чисел для проверки
 * Возвращает boolean
 * true, если каждый элемент не больше следующего, иначе false
 * Ограничения
 * - 1 ≤ nums.length ≤ 5000
 * - -10^9 ≤ nums[i] ≤ 10^9
 */

function isSorted(nums) {
  let index = 1;
  while (index < nums.length) {
    if (nums[index] < nums[index - 1]) {
      return false;
    }

    index++;
  }

  return true;
}

module.exports = isSorted;
