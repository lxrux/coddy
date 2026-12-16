/*
 * Richest Customer Wealth
 *
 * https://coddy.tech/problems/ru/richest-customer-wealth
 *
 * Новичок Массивы и строки +10
 * Банк хранит таблицу accounts с m строками — по одной на каждого клиента — и n столбцами — по одному на каждый банк: accounts[i][j] — это сумма денег, которую клиент i хранит в банке j. Состояние клиента — это сумма значений в его строке. Верните состояние самого богатого клиента.
 * Функция
 * maximumWealth ( accounts : integer-2d-array ) → integer
 * accounts integer-2d-array
 * сетка балансов: одна строка на клиента и один столбец на банк
 * Возвращает integer
 * наибольшая сумма в строке
 * Ограничения
 * - 1 ≤ accounts.length ≤ 100
 * - 1 ≤ accounts[i].length ≤ 100, и все строки имеют одинаковую длину.
 * - 0 ≤ accounts[i][j] ≤ 10^4
 */

function maximumWealth(accounts) {
  return accounts.reduce(
    (max, client) =>
      (max = Math.max(
        max,
        client.reduce((a, i) => (a += i), 0),
      )),
    0,
  );
}

module.exports = maximumWealth;
