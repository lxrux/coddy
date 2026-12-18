/*
 * Activity Selection Problem
 * 
 * https://coddy.tech/problems/ru/activity-selection-problem
 * 
 * Легко Жадные алгоритмы Сортировка +10
 * Задание i длится с момента start[i] до момента finish[i]. Один человек выполняет только одно задание за раз, и следующее задание должно начинаться строго после завершения предыдущего: задание, начинающееся ровно в момент завершения другого, не может идти следом за ним.
 * Верните максимальное количество заданий, которые может выполнить один человек.
 * Функция
 * maxActivities ( start : integer-array , finish : integer-array ) → integer
 * start integer-array
 * время начала каждого действия
 * finish integer-array
 * время завершения каждого действия; finish[i] соответствует start[i]
 * Возвращает integer
 * наибольшее количество занятий, которые один человек может выполнять одно за другим
 * Ограничения
 * - 1 ≤ start.length == finish.length ≤ 5000
 * - 0 ≤ start[i] ≤ finish[i] ≤ 10^5
 * - Действие может начинаться и заканчиваться одновременно. Массивы не отсортированы.
 */

function maxActivities(start, finish) {
  let intervals = [];
  for (let i = 0; i < start.length; i++) {
    intervals.push([start[i], finish[i]]);
  }
  intervals.sort((a, b) => a[1] - b[1]);

  let count = 0;
  let end = -1;

  for (let i = 0; i < intervals.length; i++) {
    if (intervals[i][0] > end) {
      count++;
      end = intervals[i][1];
    }
  }

  return count;
}

module.exports = maxActivities;
