/*
 * Merge Sorted Array
 *
 * https://coddy.tech/problems/ru/merge-sorted-array
 *
 * Легко Два указателя Сортировка +10
 * Тебе даны два массива целых чисел, nums1 и nums2. Каждый из них уже отсортирован в неубывающем порядке. Верни один массив, содержащий все значения из обоих массивов, также в неубывающем порядке. Значение, которое встречается в обоих массивах, должно встречаться в результате столько раз, сколько оно встречается в общей сложности.
 * Функция
 * merge ( nums1 : integer-array , nums2 : integer-array ) → integer-array
 * nums1 integer-array
 * первый отсортированный массив
 * nums2 integer-array
 * второй отсортированный массив
 * Возвращает integer-array
 * все значения обоих массивов в одном отсортированном массиве длиной nums1.length + nums2.length
 * Ограничения
 * - 1 ≤ nums1.length, nums2.length ≤ 2000
 * - -10^5 ≤ nums1[i], nums2[j] ≤ 10^5
 * - nums1 и nums2 отсортированы каждый в неубывающем порядке.
 */

function merge(nums1, nums2) {
  let result = [];
  let left = 0;
  let right = 0;

  while (left < nums1.length && right < nums2.length) {
    if (nums1[left] <= nums2[right]) {
      result.push(nums1[left]);
      left++;
    } else {
      result.push(nums2[right]);
      right++;
    }
  }

  while (left < nums1.length) {
    result.push(nums1[left]);
    left++;
  }

  while (right < nums2.length) {
    result.push(nums2[right]);
    right++;
  }

  return result;
}

module.exports = merge;
