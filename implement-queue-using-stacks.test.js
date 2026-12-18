const path = require('path');
const { isDeepStrictEqual } = require('util');

const solutionFile = path.join(__dirname, 'implement-queue-using-stacks.js');
const solution = require(solutionFile);

const tests = [
  {
    name: "Тест #1",
    input: [["push","push","peek","pop","empty"],[1,2,0,0,0]],
    expected: ["null","null","1","1","false"],
  },
  {
    name: "Тест #2",
    input: [["push","push","pop","push","pop","pop","empty"],[4,7,0,9,0,0,0]],
    expected: ["null","null","4","null","7","9","true"],
  },
  {
    name: "Тест #3",
    input: [["empty","push","peek","pop","empty"],[0,-3,0,0,0]],
    expected: ["true","null","-3","-3","true"],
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
