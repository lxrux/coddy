/*
 * Intersection of Two Arrays
 *
 * https://coddy.tech/problems/ru/intersection-of-two-arrays
 *
 * Легко Хеширование +10
 * Тебе даны два массива целых чисел: nums1 и nums2. Верни все значения, которые встречаются в обоих массивах, в порядке возрастания. Каждое общее значение должно встречаться в ответе один раз, независимо от того, сколько раз оно повторяется в каждом из массивов.
 * Функция
 * intersection ( nums1 : integer-array , nums2 : integer-array ) → integer-array
 * nums1 integer-array
 * первый список целых чисел
 * nums2 integer-array
 * второй список целых чисел
 * Возвращает integer-array
 * значения, присутствующие в обоих списках, каждое по одному разу, в порядке возрастания
 * Ограничения
 * - 1 ≤ nums1.length, nums2.length ≤ 5000
 * - -10^5 ≤ nums1[i], nums2[i] ≤ 10^5
 * - Хотя бы одно значение присутствует в обоих массивах.
 */

function intersection(nums1, nums2) {
  let found = new Set();
  let nums1Set = new Set(nums1);

  for (let num of nums2) {
    if (nums1Set.has(num)) {
      found.add(num);
    }
  }

  let result = [...found];
  result.sort((a, b) => a - b);
  return result;
}

module.exports = intersection;
