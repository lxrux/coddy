const path = require('path');
const { isDeepStrictEqual } = require('util');

const solutionFile = path.join(__dirname, 'kth-largest-element-in-a-stream.js');
const solution = require(solutionFile);

const tests = [
  {
    name: "Тест #1",
    input: ["3",[7,1,5],[3,9,6,2,8]],
    expected: [3,5,6,6,7],
  },
  {
    name: "Тест #2",
    input: ["1",[-2],[-5,0,-1,4]],
    expected: [-2,0,0,4],
  },
  {
    name: "Тест #3",
    input: ["4",[6,6,2],[6,1,9]],
    expected: [2,2,6],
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
