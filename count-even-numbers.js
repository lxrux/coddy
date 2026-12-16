/*
 * Count Even Numbers
 *
 * https://coddy.tech/problems/ru/count-even-numbers
 *
 * Новичок Массивы и строки Математика и моделирование +10
 * Дан непустой список целых чисел nums. Верните количество чётных значений в нём. Число является чётным, если при делении на 2 не остаётся остатка; к таким числам относятся 0 и отрицательные числа, например -4.
 * Функция
 * countEvens ( nums : integer-array ) → integer
 * nums integer-array
 * список целых чисел для проверки
 * Возвращает integer
 * количество чётных значений в nums
 * Ограничения
 * - 1 ≤ nums.length ≤ 5000
 * - -10^9 ≤ nums[i] ≤ 10^9
 */

function countEvens(nums) {
  let count = 0;

  for (let num of nums.map(Number)) {
    if (num % 2 === 0) {
      count++;
    }
  }

  return count;
}

module.exports = countEvens;
