/*
 * Squares of a Sorted Array
 *
 * https://coddy.tech/problems/ru/squares-of-a-sorted-array
 *
 * Легко Два указателя Сортировка +10
 * Дан массив целых чисел nums, отсортированный в неубывающем порядке. В нём могут быть отрицательные значения. Возведите каждое значение в квадрат и верните квадраты в виде нового массива, также отсортированного в неубывающем порядке.
 * Функция
 * sortedSquares ( nums : integer-array ) → integer-array
 * nums integer-array
 * отсортированный массив целых чисел, отрицательные числа допускаются
 * Возвращает integer-array
 * квадраты каждого значения, отсортированные в порядке неубывания
 * Ограничения
 * - 1 ≤ nums.length ≤ 4000
 * - -10^4 ≤ nums[i] ≤ 10^4
 * - nums отсортирован по неубыванию.
 */

function sortedSquares(nums) {
  let result = [];
  let index = nums.length - 1;
  let left = 0;
  let right = index;

  while (index >= 0) {
    if (Math.abs(nums[left]) > Math.abs(nums[right])) {
      result[index] = nums[left] ** 2;
      left++;
    } else {
      result[index] = nums[right] ** 2;
      right--;
    }

    index--;
  }

  return result;
}

module.exports = sortedSquares;
