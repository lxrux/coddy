/*
 * Count a Character
 *
 * https://coddy.tech/problems/ru/count-character-occurrences
 *
 * Новичок Массивы и строки +10
 * Дана строка s и одна буква c. Верните количество появлений c в s. Сопоставление чувствительно к регистру: B и b — разные символы.
 * Функция
 * countChar ( s : string , c : string ) → integer
 * s string
 * строка английских букв для поиска
 * c string
 * единственная буква, которую нужно посчитать
 * Возвращает integer
 * сколько символов в s равны c
 * Ограничения
 * - 1 ≤ s.length ≤ 5 × 10^4
 * - s содержит только английские буквы (a–z, A–Z).
 * - c — это ровно одна английская буква.
 */

function countChar(s, c) {
  return s.split('').filter(char => c === char).length;
}

module.exports = countChar;
