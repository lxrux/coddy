/*
 * Transpose Matrix
 *
 * https://coddy.tech/problems/ru/transpose-matrix
 *
 * Новичок Массивы и строки +10
 * Тебе дана матрица целых чисел в виде списка строк: matrix[i][j] — это значение в строке i, столбце j. Верни её транспонированный вариант: значение из строки i, столбца j перемещается в строку j, столбец i, так что каждая строка становится столбцом. Матрица не обязательно должна быть квадратной: матрица размера m × n становится матрицей размера n × m.
 * Функция
 * transpose ( matrix : integer-2d-array ) → integer-2d-array
 * matrix integer-2d-array
 * матрица m × n в виде списка из m строк по n целых чисел
 * Возвращает integer-2d-array
 * транспонированная матрица размером n × m в виде списка из n строк по m целых чисел
 * Ограничения
 * - 1 ≤ m, n ≤ 1000, где m = matrix.length и n = matrix[i].length
 * - m × n ≤ 5000
 * - Каждая строка имеет одинаковую длину n.
 * - -1000 ≤ matrix[i][j] ≤ 1000
 */

function transpose(matrix) {
  let result = [];
  for (let j = 0; j < matrix[0].length; j++) {
    let arr = [];
    for (let i = 0; i < matrix.length; i++) {
      arr.push(matrix[i][j]);
    }
    result.push(arr);
  }

  return result;
}

module.exports = transpose;
