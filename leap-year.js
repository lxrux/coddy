/*
 * Leap Year
 *
 * https://coddy.tech/problems/ru/leap-year
 *
 * Новичок Математика и моделирование +10
 * Дан год year григорианского календаря. Верните true, если это високосный год, в котором есть 29 февраля, и false в противном случае.
 * Год является високосным, если он делится на 4, за исключением годов, делящихся на 100: они не являются високосными, если также не делятся на 400.
 * Функция
 * isLeapYear ( year : integer ) → boolean
 * year integer
 * год для проверки
 * Возвращает boolean
 * true, если в году есть 29 февраля, иначе false
 * Ограничения
 * - 1 ≤ year ≤ 10^6
 */

function isLeapYear(year) {
  return year % 4 === 0 && !(year % 100 === 0 && year % 400 !== 0);
}

module.exports = isLeapYear;
