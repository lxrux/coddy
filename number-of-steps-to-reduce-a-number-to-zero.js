/*
 * Steps to Reduce a Number to Zero
 *
 * https://coddy.tech/problems/ru/number-of-steps-to-reduce-a-number-to-zero
 *
 * Новичок Битовые операции Математика и моделирование +10
 * Начните с неотрицательного целого числа n и повторяйте одно правило, пока не достигнете 0: если число чётное, разделите его на 2; если нечётное, вычтите 1. Каждое применение правила — это один шаг. Верните количество шагов, которое для этого потребуется.
 * Функция
 * numberOfSteps ( n : integer ) → integer
 * n integer
 * начальное число
 * Возвращает integer
 * количество шагов до тех пор, пока число не достигнет 0
 * Ограничения
 * - 0 ≤ n ≤ 2^31 - 1
 */

function numberOfSteps(n) {
  let count = 0;
  while (n !== 0) {
    if (n % 2 === 0) {
      n /= 2;
    } else {
      n--;
    }

    count++;
  }

  return count;
}

module.exports = numberOfSteps;
