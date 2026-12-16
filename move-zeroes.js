/*
 * Move Zeroes
 *
 * https://coddy.tech/problems/ru/move-zeroes
 *
 * Легко Два указателя +10
 * Дан массив целых чисел nums. Переместите все нули в конец массива, сохранив порядок остальных значений. Верните переставленный массив, длина которого совпадает с длиной nums.
 * Функция
 * moveZeroes ( nums : integer-array ) → integer-array
 * nums integer-array
 * массив целых чисел для перестановки
 * Возвращает integer-array
 * nums с ненулевыми значениями в начале, в исходном порядке, а все 0 — в конце
 * Ограничения
 * - 1 ≤ nums.length ≤ 5000
 * - -10^5 ≤ nums[i] ≤ 10^5
 */

function moveZeroes(nums) {
  let j = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[i], nums[j]] = [nums[j], nums[i]];
      j++;
    }
  }

  return nums;
}

module.exports = moveZeroes;
