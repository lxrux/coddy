/*
 * Kth Largest Element in a Stream
 * 
 * https://coddy.tech/problems/ru/kth-largest-element-in-a-stream
 * 
 * Легко Куча +10
 * Поток целых чисел начинается со значений в nums. Затем значения из adds поступают по одному. После каждого поступления записывай k-е по величине значение среди всех увиденных к этому моменту, считая равные значения отдельно. Верни записанные значения в том же порядке — по одному для каждого значения из adds.
 * В nums содержится как минимум k-1 значений, поэтому после первого поступления всегда будет как минимум k значений на выбор.
 * Функция
 * kthLargestStream ( k : integer , nums : integer-array , adds : integer-array ) → integer-array
 * k integer
 * ранг для вывода: 1 — для наибольшего значения
 * nums integer-array
 * значения, уже находящиеся в потоке
 * adds integer-array
 * значения, которые поступают, по порядку
 * Возвращает integer-array
 * k-е наибольшее значение после каждого поступления
 * Ограничения
 * - 1 ≤ nums.length ≤ 10^4
 * - 1 ≤ adds.length ≤ 10^4
 * - 1 ≤ k ≤ nums.length + 1
 * - -10^4 ≤ nums[i], adds[i] ≤ 10^4
 * - nums может быть в любом порядке, а одинаковые значения считаются отдельными значениями.
 */

function kthLargestStream(k, nums, adds) {
  let result = [];

  while (adds.length > 0) {
    nums.push(adds.shift());
    nums.sort((a,b) => b - a);
    result.push(nums[k - 1]);
  }

  return result;
}

module.exports = kthLargestStream;
