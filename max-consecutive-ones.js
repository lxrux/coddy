/*
 * Max Consecutive Ones
 *
 * https://coddy.tech/problems/ru/max-consecutive-ones
 *
 * Новичок Массивы и строки +10
 * Тебе дан массив nums, в котором каждое значение — 0 или 1. Серия — это последовательность единиц, расположенных подряд, без 0 между ними. Верни длину самой длинной серии или 0, если в массиве нет ни одной единицы.
 * Функция
 * findMaxConsecutiveOnes ( nums : integer-array ) → integer
 * nums integer-array
 * массив из 0 и 1
 * Возвращает integer
 * длина самой длинной последовательности подряд идущих единиц
 * Ограничения
 * - 1 ≤ nums.length ≤ 2 × 10^4
 * - Каждый nums[i] равен 0 или 1.
 */

function findMaxConsecutiveOnes(nums) {
  let current = 0;
  let max = 0;

  for (let num of nums.map(Number)) {
    if (num === 1) {
      current++;
    } else {
      current = 0;
    }

    if (current > max) {
      max = current;
    }
  }

  return max;
}

module.exports = findMaxConsecutiveOnes;
