/*
 * Binary Search
 *
 * https://coddy.tech/problems/ru/binary-search
 *
 * Легко Бинарный поиск +10
 * Дан список целых чисел nums, отсортированный по возрастанию, без повторяющихся значений, и целое число target. Верните индекс target в nums, считая с 0, или -1, если его нет в списке. Стремитесь к времени выполнения O(log n), то есть вы не можете позволить себе проверять каждый элемент.
 * Функция
 * search ( nums : integer-array , target : integer ) → integer
 * nums integer-array
 * отсортированный список различных целых чисел
 * target integer
 * значение, которое нужно найти
 * Возвращает integer
 * индекс target в nums или -1, если он отсутствует
 * Ограничения
 * - 1 ≤ nums.length ≤ 10^4
 * - -10^4 ≤ nums[i], target ≤ 10^4
 * - Массив nums отсортирован в строго возрастающем порядке, поэтому каждое значение встречается один раз.
 */

function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (target === nums[mid]) {
      return mid;
    }
    else if (target > nums[mid]) {
      left = mid + 1;
    }
    else {
      right = mid - 1;
    }
  }
  return -1;
}

module.exports = search;
