/*
 * Implement Queue Using Stacks
 * 
 * https://coddy.tech/problems/ru/implement-queue-using-stacks
 * 
 * Легко Очередь Стек +10
 * Создай очередь FIFO (первым пришёл — первым ушёл), используя для хранения только два стека. Стек может только добавлять элемент наверх, удалять верхний элемент, считывать верхний элемент и сообщать, пуст ли он. Очередь поддерживает операции push x (добавить x в конец), pop (удалить и вернуть первый элемент), peek (вернуть первый элемент) и empty (пустая ли очередь?).
 * Тебе даны операции в порядке выполнения в виде ops, при этом args[i] содержит значение для операции push и 0 для всех остальных операций. Выполни их для одной очереди, изначально пустой, и верни по одной строке для каждой операции: "null" для push, число в виде текста для pop или peek и "true" или "false" для empty.
 * Функция
 * queueOps ( ops : string-array , args : integer-array ) → string-array
 * ops string-array
 * операции в порядке их выполнения
 * args integer-array
 * значение для каждого push, 0 для всех остальных операций
 * Возвращает string-array
 * один ответ на операцию в виде текста
 * Ограничения
 * - 1 ≤ ops.length ≤ 2000
 * - args.length == ops.length
 * - Каждый ops[i] — это push, pop, peek или empty.
 * - -10^9 ≤ args[i] ≤ 10^9 для операции добавления в стек и args[i] == 0 для любой другой операции.
 * - pop и peek вызываются только тогда, когда в очереди есть хотя бы один элемент.
 */

class Stack {
  constructor() {
    this.first = [];
    this.second = [];
  }

  push(x) {
    this.first.push(x);

    return 'null';
  }

  pop() {
    if (this.second.length === 0) {
      while (this.first.length > 0) {
        this.second.push(this.first.pop());
      }
    }

    return '' + this.second.pop();
  }

  peek() {
    if (this.second.length > 0) {
      return '' + this.second[this.second.length - 1];
    }
    else {
      return '' + this.first[0];
    }
  }

  empty() {
    return '' + (this.first.length === 0 && this.second.length === 0);
  }
}

function queueOps(ops, args) {
  let stack = new Stack();
  let result = [];
  for (let i = 0; i < ops.length; i++) {
    result.push(stack[ops[i]](args[i]));
  }

  return result;
}

module.exports = queueOps;
