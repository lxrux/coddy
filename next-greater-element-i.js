/*
 * Next Greater Element I
 * 
 * https://coddy.tech/problems/ru/next-greater-element-i
 * 
 * Легко Монотонный стек Хеширование +10
 * Даны два массива различных целых чисел, nums1 и nums2, причём каждое значение из nums1 также встречается в nums2. Следующий больший элемент значения x — это первое расположенное справа от x в nums2 значение, которое больше x, или -1, если такого значения нет.
 * Верните массив, содержащий следующие большие элементы каждого значения из nums1 в том же порядке, что и в nums1.
 * Функция
 * nextGreaterElement ( nums1 : integer-array , nums2 : integer-array ) → integer-array
 * nums1 integer-array
 * значения, которые нужно указать в ответе, все они найдены в nums2
 * nums2 integer-array
 * массив, в котором вы ищете справа от каждого значения
 * Возвращает integer-array
 * следующий больший элемент для каждого значения из nums1 или -1, в порядке следования nums1
 * Ограничения
 * - 1 ≤ nums1.length ≤ nums2.length ≤ 10^4
 * - 0 ≤ nums1[i], nums2[i] ≤ 10^4
 * - Все значения в nums1 различны, и все значения в nums2 различны.
 * - Каждое значение из nums1 встречается в nums2.
 */

function nextGreaterElement(nums1, nums2) {
  let stack = [];
  let nextEls = new Map();

  for (let num of nums2) {
    while (stack.length > 0 && num > stack[stack.length - 1]) {
      nextEls.set(stack.pop(), num);
    }

    stack.push(num);
  }

  for (let num of stack) {
    nextEls.set(num, -1);
  }

  return nums1.map(num => nextEls.get(num));
}

module.exports = nextGreaterElement;
