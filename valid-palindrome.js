/*
 * Valid Palindrome
 *
 * https://coddy.tech/problems/ru/valid-palindrome
 *
 * Легко Два указателя +10
 * Дана строка s. Оставьте в ней только буквы и цифры, считайте заглавные и строчные буквы одинаковыми и определите, читается ли оставшийся текст одинаково слева направо и справа налево. Верните true, если это так, и false в противном случае.
 * Все остальные символы, например ., !, ?, :, ;, - или _, игнорируются. Если в s нет ни букв, ни цифр, ничего не останется, а пустой текст считается палиндромом.
 * Функция
 * isPalindrome ( s : string ) → boolean
 * s string
 * текст для проверки, включая знаки препинания
 * Возвращает boolean
 * истинно, если буквы и цифры в s читаются одинаково в обоих направлениях без учёта регистра
 * Ограничения
 * - 1 ≤ s.length ≤ 5 × 10^4
 * - s содержит английские буквы, цифры и знаки препинания . ! ? : ; - _, без пробелов.
 */

function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    let lc = s[left].toLowerCase().charCodeAt(0);
    let rc = s[right].toLowerCase().charCodeAt(0);
    if ((lc < 97 || lc > 122) && (lc < 48 || lc > 57)) {
      left++;
    } else if ((rc < 97 || rc > 122) && (rc < 48 || rc > 57)) {
      right--;
    } else if (lc === rc) {
      left++;
      right--;
    } else {
      return false;
    }
  }

  return true;
}

module.exports = isPalindrome;
