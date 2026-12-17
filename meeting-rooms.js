/*
 * Meeting Rooms
 * 
 * https://coddy.tech/problems/ru/meeting-rooms
 * 
 * Легко Интервалы Сортировка +10
 * Тебе дан список встреч в виде двух массивов: встреча i длится с starts[i] до ends[i]. Один человек хочет посетить все встречи, поэтому никакие две встречи не должны пересекаться. Встреча может начаться ровно в тот момент, когда заканчивается другая. Верни true, если человек может посетить каждую встречу, и false в противном случае.
 * Функция
 * canAttendMeetings ( starts : integer-array , ends : integer-array ) → boolean
 * starts integer-array
 * время начала каждой встречи
 * ends integer-array
 * время окончания каждой встречи с тем же индексом, что и время её начала
 * Возвращает boolean
 * true, если никакие два собрания не пересекаются по времени, иначе false
 * Ограничения
 * - 1 ≤ starts.length == ends.length ≤ 5000
 * - 0 ≤ starts[i] < ends[i] ≤ 10^6
 * - Встречи не отсортированы. Две встречи могут быть одинаковыми.
 */

function canAttendMeetings(starts, ends) {
  let meets = [];
  for (let i = 0; i < starts.length; i++) {
    meets.push([starts[i], ends[i]]);
  }

  meets.sort((a,b) => a[0] - b[0]);
  for (let i = 1; i < meets.length; i++) {
    if (meets[i][0] < meets[i - 1][1]) {
      return false;
    }
  }

  return true;
}

module.exports = canAttendMeetings;
