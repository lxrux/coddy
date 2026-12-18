/*
 * Valid Parentheses
 * 
 * https://coddy.tech/problems/ru/valid-parentheses
 * 
 * Легко Стек +10
 * Дана строка s, состоящая только из символов скобок (, ), [, ], { и }. Верните true, если скобки сбалансированы: каждая закрывающая скобка закрывает последнюю из ещё открытых скобок, они одного типа, и в конце не остаётся незакрытых скобок. В противном случае верните false.
 * Функция
 * isValid ( s : string ) → boolean
 * s string
 * строка скобок для проверки
 * Возвращает boolean
 * сбалансированы ли скобки
 * Ограничения
 * - 1 ≤ s.length ≤ 10^4
 * - s содержит только символы (, ), [, ], { и }.
 */

function isValid(s) {
  let stack = [];
  let pairs = {
    '(': ')',
    '[': ']',
    '{': '}'
  }

  for (let el of s) {
    if (el === '(' || el === '[' || el === '{') {
      stack.push(el);
    }
    else {
      let last = stack.pop();
      if (pairs[last] !== el) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

module.exports = isValid;
