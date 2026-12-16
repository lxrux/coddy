/*
 * Longest Palindrome
 *
 * https://coddy.tech/problems/ru/longest-palindrome
 *
 * Легко Хеширование Жадные алгоритмы +10
 * Дана строка s, состоящая из заглавных и строчных букв. Переставьте её буквы, чтобы составить самый длинный возможный палиндром, и верните длину этого палиндрома. Вы можете расположить буквы в любом порядке и пропустить некоторые из них, но каждую букву можно использовать не больше раз, чем она встречается в s.
 * Заглавные и строчные буквы считаются разными, поэтому Aa — не палиндром.
 * Функция
 * longestPalindrome ( s : string ) → integer
 * s string
 * буквы, которые вы можете использовать, в верхнем и нижнем регистре
 * Возвращает integer
 * длина самого длинного палиндрома, который можно составить из этих букв
 * Ограничения
 * - 1 ≤ s.length ≤ 5 × 10^4
 * - s содержит только английские буквы: от a до z и от A до Z.
 * - Необязательно использовать все буквы.
 */

function longestPalindrome(s) {
  let dict = new Map();
  for (let char of s) {
    dict.set(char, (dict.get(char) ?? 0) + 1);
  }

  let ans = 0;
  let hasOne = false;
  for (let k of dict.values()) {
    if (k > 1) {
      let rest = k % 2;
      if (rest === 1 && !hasOne) {
        hasOne = true;
      }
      ans += k - rest;
    }
  }

  return hasOne || ans === 0 ? ans + 1 : ans;
}

module.exports = longestPalindrome;
