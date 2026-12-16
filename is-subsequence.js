/*
 * Is Subsequence
 *
 * https://coddy.tech/problems/ru/is-subsequence
 *
 * Легко Два указателя +10
 * Вам даны две строки: s и t. Верните true, если можно получить s из t, удалив некоторые буквы (возможно, ни одной), сохранив порядок оставшихся букв, и false в противном случае. Например, ace является подпоследовательностью abcde, а aec — нет.
 * Функция
 * isSubsequence ( s : string , t : string ) → boolean
 * s string
 * строка, которую нужно найти
 * t string
 * строка, из которой нужно удалить буквы
 * Возвращает boolean
 * true, если s можно прочитать внутри t по порядку, возможно, с пропусками
 * Ограничения
 * - 1 ≤ s.length ≤ 3 × 10^4
 * - 1 ≤ t.length ≤ 5 × 10^4
 * - s и t содержат только строчные английские буквы.
 */

function isSubsequence(s, t) {
  if (s.length > t.length) {
    return false;
  }

  let left = 0;
  for (let ch of t) {
    if (ch === s[left]) {
      left++;

      if (left === s.length) {
        return true;
      }
    }
  }

  return false;
}

module.exports = isSubsequence;
