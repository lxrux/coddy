/*
 * Running Sum of an Array
 *
 * https://coddy.tech/problems/ru/running-sum-of-1d-array
 *
 * Новичок Префиксные суммы +10
 * Тебе дан массив целых чисел nums. Верни новый массив той же длины, элемент с индексом i в котором равен nums[0] + nums[1] + ... + nums[i], то есть сумме первых i+1 чисел.
 * Функция
 * runningSum ( nums : integer-array ) → integer-array
 * nums integer-array
 * числа, которые нужно сложить слева направо
 * Возвращает integer-array
 * текущие итоги — по одному для каждого элемента nums
 * Ограничения
 * - 1 ≤ nums.length ≤ 5000
 * - -10^4 ≤ nums[i] ≤ 10^4
 * - Каждая текущая сумма помещается в 32-битное целое число со знаком.
 */

function runningSum(nums) {
  for (let i = 1; i < nums.length; i++) {
    nums[i] = nums[i] + nums[i - 1];
  }

  return nums;
}

module.exports = runningSum;
