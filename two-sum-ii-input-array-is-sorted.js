/*
 * Two Sum II: Sorted Input
 *
 * https://coddy.tech/problems/ru/two-sum-ii-input-array-is-sorted
 *
 * Легко Два указателя Бинарный поиск +10
 * Дан массив целых чисел numbers, отсортированный в неубывающем порядке, и целое число target. Ровно одна пара разных позиций содержит два значения, сумма которых равна target. Верните эти две позиции в виде индексов с отсчётом от 0, сначала меньший индекс.
 * Функция
 * twoSumSorted ( numbers : integer-array , target : integer ) → integer-array
 * numbers integer-array
 * отсортированный массив целых чисел
 * target integer
 * сумма двух значений, которой нужно достичь
 * Возвращает integer-array
 * два индекса с нумерацией от 0 [i, j], где i < j и numbers[i] + numbers[j] == target
 * Ограничения
 * - 2 ≤ numbers.length ≤ 10^4
 * - -5 × 10^8 ≤ numbers[i] ≤ 5 × 10^8
 * - -10^9 ≤ target ≤ 10^9
 * - numbers отсортирован по неубыванию.
 * - Ровно одна пара индексов i < j удовлетворяет условию numbers[i] + numbers[j] == target.
 */

function twoSumSorted(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    let sum = numbers[left] + numbers[right];
    if (sum === target) {
      return [left, right];
    } else if (sum > target) {
      right--;
    } else {
      left++;
    }
  }
}

module.exports = twoSumSorted;
