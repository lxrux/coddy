/*
 * Single Number
 * 
 * https://coddy.tech/problems/ru/single-number
 * 
 * Легко Битовые операции +10
 * Дан список nums, в котором каждое значение встречается ровно дважды, кроме одного значения, которое встречается только один раз. Верните значение, которое встречается один раз.
 * Функция
 * singleNumber ( nums : integer-array ) → integer
 * nums integer-array
 * список, в котором каждое значение встречается дважды, кроме одного
 * Возвращает integer
 * значение, которое встречается только один раз
 * Ограничения
 * - 1 ≤ nums.length < 10^4
 * - -10^4 ≤ nums[i] ≤ 10^4
 * - Каждое значение встречается ровно дважды, кроме одного значения, которое встречается ровно один раз.
 */

function singleNumber(nums) {
  let doubles = new Set();
  for (let num of nums) {
    if (doubles.has(num)) {
      doubles.delete(num);
    }
    else {
      doubles.add(num);
    }
  }

  return [...doubles][0];
}

module.exports = singleNumber;
