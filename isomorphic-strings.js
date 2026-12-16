/*
 * Isomorphic Strings
 *
 * https://coddy.tech/problems/ru/isomorphic-strings
 *
 * Легко Хеширование +10
 * Две строки изоморфны, если можно переименовать символы первой строки, чтобы получить вторую. Каждая копия символа получает одно и то же новое имя, два разных символа никогда не получают одно и то же имя, а символ может сохранить своё имя. Для двух строк s и t одинаковой длины верните true, если они изоморфны, и false, если нет.
 * Функция
 * isIsomorphic ( s : string , t : string ) → boolean
 * s string
 * строка для переименования, буквы и цифры
 * t string
 * строка, до которой нужно дойти, той же длины, что и s
 * Возвращает boolean
 * истинно, если взаимно-однозначное переименование символов s дает t
 * Ограничения
 * - 1 ≤ s.length ≤ 2 × 10^4
 * - t.length == s.length
 * - s и t содержат только английские буквы и цифры. Заглавные и строчные буквы считаются разными символами.
 */

function isIsomorphic(s, t) {
  let dict = new Map();
  for (let i = 0; i < s.length; i++) {
    if (
      (dict.has(s[i]) || dict.has(t[i])) &&
      (dict.get(s[i]) !== t[i] || dict.get(t[i]) !== s[i])
    ) {
      return false;
    } else {
      dict.set(s[i], t[i]);
      dict.set(t[i], s[i]);
    }
  }

  return true;
}

module.exports = isIsomorphic;
