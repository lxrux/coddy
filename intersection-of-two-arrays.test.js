const path = require('path');
const { isDeepStrictEqual } = require('util');

const solutionFile = path.join(__dirname, 'intersection-of-two-arrays.js');
const solution = require(solutionFile);

const tests = [
  {
    name: "Тест #1",
    input: [[6,2,9,2,4],[4,4,1,6]],
    expected: [4,6],
  },
  {
    name: "Тест #2",
    input: [[-3,0,7],[7,-3,-3,5]],
    expected: [-3,7],
  }
];

let passed = 0;
let failed = 0;

console.log(`\nЗапуск тестов: ${path.basename(solutionFile)}\n`);

for (const test of tests) {
  let actual;
  try {
    actual = solution(...test.input);
  } catch (error) {
    console.log(`❌ ${test.name}`);
    console.log(`   Ошибка: ${error.message}\n`);
    failed++;
    continue;
  }

  if (isDeepStrictEqual(actual, test.expected)) {
    console.log(`✅ ${test.name}`);
    passed++;
  } else {
    console.log(`❌ ${test.name}`);
    console.log(`   Ожидалось: ${JSON.stringify(test.expected)}`);
    console.log(`   Получено:  ${JSON.stringify(actual)}`);
    failed++;
  }
}

console.log('\n------------------------------');
console.log(`Всего тестов: ${tests.length}`);
console.log(`Успешно:      ${passed}`);
console.log(`Провалено:    ${failed}`);
console.log('------------------------------\n');

if (failed > 0) {
  process.exitCode = 1;
}
