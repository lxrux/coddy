const path = require('path');
const { isDeepStrictEqual } = require('util');

const solutionFile = path.join(__dirname, 'chocolate-distribution-problem.js');
const solution = require(solutionFile);

const tests = [
  {
    name: "Тест #1",
    input: [[9,3,15,7,11,4],"3"],
    expected: 4,
  },
  {
    name: "Тест #2",
    input: [[20,5,18,6,19],"2"],
    expected: 1,
  },
  {
    name: "Тест #3",
    input: [[8,1,5],"3"],
    expected: 7,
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
