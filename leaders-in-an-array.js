/*
 * Leaders in an Array
 *
 * https://coddy.tech/problems/ru/leaders-in-an-array
 *
 * Легко Массивы и строки +10
 * Дан массив целых чисел nums. Элемент является лидером, если он больше или равен каждому элементу справа от него. Справа от последнего элемента ничего нет, поэтому он всегда является лидером. Верни все лидеры в том порядке, в котором они встречаются в nums, слева направо.
 * Функция
 * leaders ( nums : integer-array ) → integer-array
 * nums integer-array
 * массив целых чисел для поиска
 * Возвращает integer-array
 * лидеры nums, слева направо
 * Ограничения
 * - 1 ≤ nums.length ≤ 25000
 * - -10^9 ≤ nums[i] ≤ 10^9
 */

function leaders(nums) {
  let max = nums[nums.length - 1];
  let leaders = [max];
  for (let i = nums.length - 2; i >= 0; i--) {
    if (nums[i] >= max) {
      leaders.push(nums[i]);
      max = nums[i];
    }
  }

  return leaders.reverse();
}

module.exports = leaders;
