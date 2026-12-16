/*
 * First Unique Character in a String
 *
 * https://coddy.tech/problems/ru/first-unique-character-in-a-string
 *
 * Легко Хеширование +10
 * Дана строка s, состоящая из строчных английских букв. Найдите первый символ, который встречается во всей строке ровно один раз, и верните его индекс, считая с 0. Если каждый символ встречается больше одного раза, верните -1.
 * Функция
 * firstUniqChar ( s : string ) → integer
 * s string
 * строка для поиска, только строчные буквы
 * Возвращает integer
 * индекс первой буквы, которая встречается ровно один раз, или -1, если такой нет
 * Ограничения
 * - 1 ≤ s.length ≤ 5 × 10^4
 * - s содержит только строчные английские буквы (a–z).
 */

function firstUniqChar(s) {
  let ans = Infinity;

  let dict = new Map();
  for (let i = 0; i < s.length; i++) {
    let arr = dict.get(s[i]) ?? [];
    arr.push(i);
    dict.set(s[i], arr);
  }

  for (let arr of dict.values()) {
    if (arr.length === 1 && arr[0] < ans) {
      ans = arr[0];
    }
  }

  return ans === Infinity ? -1 : ans;
}

module.exports = firstUniqChar;
