/*
 * Perfect Number
 *
 * https://coddy.tech/problems/ru/perfect-number
 *
 * Новичок Математика и моделирование +10
 * Собственный делитель n — это положительный делитель, меньший самого числа n. Совершенное число равно сумме своих собственных делителей: 6 = 1 + 2 + 3. Дан положительный целочисленный n. Верните true, если n — совершенное число, и false в противном случае.
 * Функция
 * isPerfect ( n : integer ) → boolean
 * n integer
 * положительное целое число для проверки
 * Возвращает boolean
 * true, если n равно сумме своих собственных делителей, иначе false
 * Ограничения
 * - 1 ≤ n ≤ 10^8
 */

function isPerfect(n) {
  let divArr = [];
  for (let i = 1; i <= n / 2; i++) {
    if (n % i === 0) {
      divArr.push(i);
    }
  }

  return divArr.reduce((a, i) => (a += i), 0) === n;
}

module.exports = isPerfect;
