/*
 * Remove Duplicates from Sorted Array
 *
 * https://coddy.tech/problems/ru/remove-duplicates-from-sorted-array
 *
 * Легко Два указателя +10
 * Дан массив целых чисел nums, отсортированный в неубывающем порядке, поэтому одинаковые значения располагаются рядом. Верните различные значения nums — каждое по одному разу, в порядке их появления. Например, [2, 2, 5] дает [2, 5].
 * Функция
 * removeDuplicates ( nums : integer-array ) → integer-array
 * nums integer-array
 * целые числа, отсортированные в порядке неубывания
 * Возвращает integer-array
 * уникальные значения nums в порядке возрастания
 * Ограничения
 * - 1 ≤ nums.length ≤ 10^4
 * - -10^4 ≤ nums[i] ≤ 10^4
 * - Массив nums отсортирован в неубывающем порядке.
 */

function removeDuplicates(nums) {
  let prev = nums[0];
  let result = [prev];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== prev) {
      result.push(nums[i]);
      prev = nums[i];
    }
  }

  return result;
}

module.exports = removeDuplicates;
