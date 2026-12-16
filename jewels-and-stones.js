/*
 * Jewels and Stones
 *
 * https://coddy.tech/problems/ru/jewels-and-stones
 *
 * Новичок Хеширование +10
 * У тебя есть две строки из букв. Каждая буква в jewels обозначает один вид драгоценного камня, и ни одна буква не повторяется. Каждая буква в stones обозначает один камень, который у тебя есть. Верни количество твоих камней, которые являются драгоценными. Регистр букв имеет значение: "a" и "A" — это разные виды.
 * Функция
 * numJewelsInStones ( jewels : string , stones : string ) → integer
 * jewels string
 * виды камней, которые считаются драгоценными, по одной букве для каждого
 * stones string
 * имеющиеся у тебя камни, по одной букве на каждый
 * Возвращает integer
 * количество камней, буква которых встречается в драгоценностях
 * Ограничения
 * - 1 ≤ jewels.length ≤ 52
 * - 1 ≤ stones.length ≤ 10^4
 * - Обе строки содержат только английские буквы, строчные и заглавные.
 * - Все буквы в jewels разные.
 */

function numJewelsInStones(jewels, stones) {
  let j = new Set(jewels.split(''));
  let count = 0;
  for (let ch of stones) {
    if (j.has(ch)) {
      count++;
    }
  }

  return count;
}

module.exports = numJewelsInStones;
