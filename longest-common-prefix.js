/*
 * Longest Common Prefix
 *
 * https://coddy.tech/problems/ru/longest-common-prefix
 *
 * Легко Массивы и строки +10
 * Дан массив слов strs. Верните самую длинную строку, с которой начинается каждое слово. Если не все слова начинаются с одной и той же буквы, верните пустую строку "". Слово считается префиксом самого себя, поэтому ответом для одного слова будет оно само.
 * Функция
 * longestCommonPrefix ( strs : string-array ) → string
 * strs string-array
 * слова для сравнения
 * Возвращает string
 * самый длинный префикс, общий для всех слов, или пустая строка
 * Ограничения
 * - 1 ≤ strs.length ≤ 200
 * - 1 ≤ strs[i].length ≤ 200
 * - Каждое слово содержит только строчные английские буквы.
 */

function longestCommonPrefix(strs) {
  let pref = '';
  let currentIndex = 0;
  while (currentIndex !== -1 && currentIndex < strs[0].length) {
    for (let i = 1; i < strs.length; i++) {
      if (strs[0][currentIndex] !== strs[i][currentIndex]) {
        return pref;
      }
    }

    pref += strs[0][currentIndex];
    currentIndex++;
  }

  return pref;
}

module.exports = longestCommonPrefix;
