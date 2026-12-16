const path = require('path');
const { isDeepStrictEqual } = require('util');

const solutionFile = path.join(__dirname, 'isomorphic-strings.js');
const solution = require(solutionFile);

const tests = [
  {
    name: "Тест #1",
    input: ["noon","deed"],
    expected: true,
  },
  {
    name: "Тест #2",
    input: ["moon","deed"],
    expected: false,
  },
  {
    name: "Тест #3",
    input: ["r2d2","c3p3"],
    expected: true,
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
