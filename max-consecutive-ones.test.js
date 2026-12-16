const path = require('path');
const { isDeepStrictEqual } = require('util');

const solutionFile = path.join(__dirname, 'max-consecutive-ones.js');
const solution = require(solutionFile);

const tests = [
  {
    name: "Тест #1",
    input: [[1,1,0,1,1,1,0,1]],
    expected: 3,
  },
  {
    name: "Тест #2",
    input: [[0,1,0,1,1]],
    expected: 2,
  },
  {
    name: "Тест #3",
    input: [[0,0,0]],
    expected: 0,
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
