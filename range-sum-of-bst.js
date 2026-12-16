/*
 * Range Sum of BST
 * 
 * https://coddy.tech/problems/ru/range-sum-of-bst
 * 
 * Легко Двоичное дерево поиска Обход деревьев +10
 * Двоичное дерево поиска хранится в массиве tree в порядке уровней: корень находится по индексу 0, потомки узла с индексом i находятся по индексам 2*i+1 (левый) и 2*i+2 (правый), а -1 обозначает пустое место. В двоичном дереве поиска каждое значение в левом поддереве узла меньше значения этого узла, а каждое значение в его правом поддереве больше.
 * Верните сумму значений всех узлов v, для которых low ≤ v ≤ high, или 0, если таких узлов нет.
 * Функция
 * rangeSumBST ( tree : integer-array , low : integer , high : integer ) → integer
 * tree integer-array
 * двоичное дерево поиска в порядке уровней, где -1 обозначает пустое место
 * low integer
 * минимальное значение для подсчёта
 * high integer
 * наибольшее значение, до которого нужно считать
 * Возвращает integer
 * сумма значений узлов между low и high, включая их
 * Ограничения
 * - 1 ≤ tree.length ≤ 32767
 * - Каждый tree[i] — это -1 или значение, для которого 0 ≤ tree[i] ≤ 10^5.
 * - tree[0] никогда не равно -1, поэтому в дереве есть как минимум один узел.
 * - После последнего узла в массиве могут находиться дополнительные элементы -1.
 * - Оба потомка пустого места тоже пусты, а глубина не превышает 14.
 * - Дерево является корректным двоичным деревом поиска, поэтому все его значения различны.
 * - 0 ≤ low ≤ high ≤ 10^5
 * - Ответ помещается в 32-битное знаковое целое число.
 */

function rangeSumBST(tree, low, high) {
    if (tree.length === 0 || tree[0] === -1) return 0;

    let queue = [0];
    let sum = 0;
    while (queue.length > 0) {
        let index = queue.pop();
        if (tree[index] >= low && tree[index] <= high) {
            sum += tree[index];
        }

        let left = 2 * index + 1;
        let right = 2 * index + 2;
        if (left < tree.length && tree[left] !== -1 && tree[index] > low) {
            queue.push(left);
        }
        if (right < tree.length && tree[right] !== -1 && tree[index] < high) {
            queue.push(right);
        }
    }

    return sum;
}

module.exports = rangeSumBST;
