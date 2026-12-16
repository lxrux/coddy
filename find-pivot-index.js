/*
 * Find Pivot Index
 *
 * https://coddy.tech/problems/ru/find-pivot-index
 *
 * Легко Префиксные суммы +10
 * Дан массив целых чисел nums. Индексом опоры называется индекс, для которого сумма значений слева от него равна сумме значений справа от него. Значение в самом индексе опоры не относится ни к одной из сторон, а сумма значений на стороне, где их нет, равна 0.
 * Верните самый левый индекс опоры или -1, если такого индекса нет.
 * Функция
 * pivotIndex ( nums : integer-array ) → integer
 * nums integer-array
 * массив целых чисел для балансировки
 * Возвращает integer
 * индекс самого левого опорного элемента или -1, если такого нет
 * Ограничения
 * - 1 ≤ nums.length ≤ 10^4
 * - -1000 ≤ nums[i] ≤ 1000
 */

function pivotIndex(nums) {
  let totalSum = nums.reduce((acc, el) => (acc += el), 0);
  let leftSum = 0;
  for (let i = 0; i < nums.length; i++) {
    if (leftSum === totalSum - leftSum - nums[i]) {
      return i;
    } else {
      leftSum += nums[i];
    }
  }

  return -1;
}

module.exports = pivotIndex;
