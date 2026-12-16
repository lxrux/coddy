/*
 * Missing Number
 *
 * https://coddy.tech/problems/ru/missing-number
 *
 * Легко Битовые операции Математика и моделирование +10
 * Дан список nums из n различных целых чисел, каждое из которых находится в диапазоне от 0 до n. В диапазоне от 0 до n содержится n+1 число, поэтому ровно одного из них нет в списке. Верните это отсутствующее число.
 * Функция
 * missingNumber ( nums : integer-array ) → integer
 * nums integer-array
 * n различных целых чисел из диапазона от 0 до n в любом порядке
 * Возвращает integer
 * единственное число от 0 до n, которого нет в nums
 * Ограничения
 * - n == nums.length
 * - 1 ≤ n ≤ 10^4
 * - 0 ≤ nums[i] ≤ n
 * - Все значения в nums различны.
 */

function missingNumber(nums) {
  let arr = new Array(nums.length + 1).fill(1);
  for (let num of nums) {
    arr[num] = 0;
  }

  return arr.findIndex(i => i === 1);
}

module.exports = missingNumber;
