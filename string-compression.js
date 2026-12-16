/*
 * String Compression
 *
 * https://coddy.tech/problems/ru/string-compression
 *
 * Легко Два указателя Массивы и строки +10
 * Дана строка s, состоящая из английских букв. Сожми её: каждую последовательность из двух или более одинаковых подряд идущих букв замени этой буквой, за которой следует длина последовательности, а отдельную букву оставь без изменений. Например, aabccc превращается в a2bc3. Верни сжатую строку.
 * Заглавные и строчные буквы считаются разными: aA — это две последовательности длиной 1.
 * Функция
 * compress ( s : string ) → string
 * s string
 * строка для сжатия, только английские буквы
 * Возвращает string
 * сжатая строка, каждый повтор записывается как буква и её количество, если количество больше 1
 * Ограничения
 * - 1 ≤ s.length ≤ 2 × 10^4
 * - s содержит только английские буквы: от a до z и от A до Z.
 * - Длина серии записывается в десятичной системе и может состоять из нескольких цифр.
 */

function compress(s) {
  let currentChar = '';
  let currentCount = 0;
  let ans = '';

  for (let index = 0; index < s.length; index++) {
    if (s[index] !== currentChar) {
      ans += currentChar + (currentCount > 1 ? currentCount : '');
      currentChar = s[index];
      currentCount = 1;
    }
    else {
      currentCount++;
    }

    if (index === s.length - 1) {
      ans += currentChar + (currentCount > 1 ? currentCount : '');
    }
  }

  return ans;
}

module.exports = compress;
