/*
 * Count Vowels
 *
 * https://coddy.tech/problems/ru/count-vowels
 *
 * Новичок Массивы и строки +10
 * Для заданной строки s, состоящей из английских букв, верни количество гласных символов в ней. Гласные — это a, e, i, o и u в нижнем или верхнем регистре. Буква y не считается.
 * Функция
 * countVowels ( s : string ) → integer
 * s string
 * строка английских букв для сканирования
 * Возвращает integer
 * количество гласных в s, вместе в верхнем и нижнем регистре
 * Ограничения
 * - 1 ≤ s.length ≤ 5 × 10^4
 * - s содержит только английские буквы (от a до z, от A до Z).
 */

function countVowels(s) {
  let chars = {
    a: 0,
    e: 0,
    i: 0,
    o: 0,
    u: 0,
  };

  let count = 0;
  for (let ch of s) {
    let lch = ch.toLowerCase();
    if (lch in chars) {
      count++;
    }
  }

  return count;
}

module.exports = countVowels;
