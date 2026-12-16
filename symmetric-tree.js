/*
 * Symmetric Tree
 *
 * https://coddy.tech/problems/ru/symmetric-tree
 *
 * Легко Обход деревьев +10
 * Дано бинарное дерево, хранящееся в массиве tree в порядке уровней. Корень находится по индексу 0, потомки узла с индексом i находятся по индексам 2*i+1 (левый) и 2*i+2 (правый), -1 обозначает пустое место, а в конце массива могут быть дополнительные элементы -1. Верните true, если дерево является зеркальным отражением самого себя относительно вертикальной линии, проходящей через корень, и false в противном случае. Должны совпадать и форма, и значения.
 * Функция
 * isSymmetric ( tree : integer-array ) → boolean
 * tree integer-array
 * двоичное дерево в порядке уровней, где -1 обозначает пустое место
 * Возвращает boolean
 * true, если дерево зеркально симметрично, иначе false
 * Ограничения
 * - 1 ≤ tree.length ≤ 32767
 * - Каждый tree[i] равен -1 или значению, для которого 0 ≤ tree[i] ≤ 1000.
 * - tree[0] никогда не равно -1, поэтому в дереве есть как минимум один узел.
 * - Массив может заканчиваться дополнительными элементами -1 после последнего узла.
 * - Оба потомка пустого места тоже пусты, а глубина не превышает 14.
 */

function isSymmetric(tree) {
  let index = 0;
  while (index < tree.length) {
    let left = 2 ** index - 1;
    let right = left * 2;

    if (left >= tree.length) {
      break;
    }

    while (left < right) {
      const leftValue = tree[left] ?? -1;
      const rightValue = tree[right] ?? -1;

      if (leftValue !== rightValue) {
        return false;
      }

      left++;
      right--;
    }

    index++;
  }

  return true;
}

module.exports = isSymmetric;
