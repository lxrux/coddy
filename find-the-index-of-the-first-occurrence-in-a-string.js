/*
 * Find the First Occurrence in a String
 *
 * https://coddy.tech/problems/ru/find-the-index-of-the-first-occurrence-in-a-string
 *
 * Легко Массивы и строки Два указателя +10
 * Даны две строки: haystack и needle. Верните индекс в haystack, с которого начинается первое вхождение needle, считая с 0. Если needle ни разу не встречается в haystack, верните -1. Реализуйте поиск самостоятельно, а не вызывайте встроенный поиск подстроки, например find или indexOf.
 * Функция
 * strStr ( haystack : string , needle : string ) → integer
 * haystack string
 * текст для поиска
 * needle string
 * строка, которую нужно найти
 * Возвращает integer
 * индекс, с которого начинается первое вхождение needle, или -1, если его нет
 * Ограничения
 * - 1 ≤ haystack.length ≤ 5 × 10^4
 * - 1 ≤ needle.length ≤ 5 × 10^4
 * - Обе строки содержат только строчные буквы английского алфавита.
 * - needle может быть длиннее, чем haystack. Тогда она не может в нём содержаться, и ответ — -1.
 */

function strStr(haystack, needle) {
  if (haystack.length < needle.length) return -1;

  for (let i = 0; i <= haystack.length - needle.length; i++) {
    let j = 0;

    while (j < needle.length && haystack[i + j] === needle[j]) {
      j++;
    }

    if (j === needle.length) {
      return i;
    }
  }

  return -1;
}

module.exports = strStr;
