/*
 * Last Stone Weight
 * 
 * https://coddy.tech/problems/ru/last-stone-weight
 * 
 * Легко Куча +10
 * У тебя есть куча камней, а stones[i] — это вес камня i. В каждом раунде бери два самых тяжёлых камня и разбивай их друг о друга. Если они весят одинаково, оба уничтожаются. Если нет, более лёгкий камень уничтожается, а более тяжёлый уменьшается на разницу между их весами.
 * Напиши lastStoneWeight, которая проводит раунды, пока не останется не более одного камня, и возвращает его вес или 0, если камней не осталось.
 * Функция
 * lastStoneWeight ( stones : integer-array ) → integer
 * stones integer-array
 * веса камней в куче
 * Возвращает integer
 * вес последнего камня или 0, если камней не осталось
 * Ограничения
 * - 1 ≤ stones.length ≤ 10^4
 * - 1 ≤ stones[i] ≤ 1000
 */

function lastStoneWeight(stones) {
  while (stones.length > 1) {
    stones.sort((a,b) => a - b);
    let fighterOne = stones.pop();
    let fighterTwo = stones.pop();
    
    let result = Math.abs(fighterOne - fighterTwo);
    if (result !== 0) {
      stones.push(result);
    }
  }

  return stones.length === 0 ? 0 : stones[0];
}

module.exports = lastStoneWeight;
