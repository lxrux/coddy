#!/usr/bin/env node

'use strict';

const fs = require('fs');
const https = require('https');
const path = require('path');

const MAX_RESPONSE_SIZE = 5 * 1024 * 1024;
const MAX_REDIRECTS = 5;

function decodeHtmlEntities(value) {
  const namedEntities = {
    amp: '&',
    apos: "'",
    gt: '>',
    lt: '<',
    nbsp: ' ',
    quot: '"',
    le: '≤',
    ge: '≥',
  };

  return value
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
      if (code[0] === '#') {
        const isHex = code[1].toLowerCase() === 'x';
        const number = parseInt(code.slice(isHex ? 2 : 1), isHex ? 16 : 10);
        return Number.isFinite(number) ? String.fromCodePoint(number) : entity;
      }

      return namedEntities[code.toLowerCase()] || entity;
    })
    .replace(/\u00a0/g, ' ');
}

function htmlToText(html) {
  return decodeHtmlEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, '')
      .replace(/<sup\b[^>]*>([\s\S]*?)<\/sup\s*>/gi, '^$1')
      .replace(/<br\b[^>]*>/gi, '\n')
      .replace(/<\/a\s*>/gi, ' ')
      .replace(/<\/span\s*>/gi, ' ')
      .replace(/<img\b[^>]*>/gi, ' ')
      .replace(/<li\b[^>]*>/gi, '\n- ')
      .replace(/<(?:p|h[1-6]|pre|div|dt|dd|dl|ul|ol|section)\b[^>]*>/gi, '\n')
      .replace(/<\/(?:p|li|h[1-6]|pre|div|dt|dd|dl|ul|ol|section)\s*>/gi, '\n')
      .replace(/<[^>]+>/g, '')
  )
    .split(/\r?\n/)
    .map(line => line.replace(/[ \t]+/g, ' ').trim())
    .filter(Boolean)
    .join('\n')
    .trim();
}

function getProblemUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('Укажите ссылку, например https://coddy.tech/problems/squares-of-a-sorted-array');
  }

  const match = url.pathname.match(/^\/problems\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?([a-z0-9-]+)\/?$/i);
  if (url.protocol !== 'https:' || url.hostname !== 'coddy.tech' || !match) {
    throw new Error('Поддерживаются только ссылки вида https://coddy.tech/problems/<slug>.');
  }

  return {
    url: new URL(`https://coddy.tech/problems/ru/${match[1]}`),
    slug: match[1],
  };
}

function fetchPage(url, redirectsLeft) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, { headers: { 'User-Agent': 'coddy-cli/1.0' } }, response => {
      if ([301, 302, 303, 307, 308].includes(response.statusCode)) {
        const location = response.headers.location;
        response.resume();

        if (!location || redirectsLeft === 0) {
          reject(new Error('Слишком много перенаправлений при загрузке страницы.'));
          return;
        }

        const redirectedUrl = new URL(location, url);
        if (redirectedUrl.protocol !== 'https:' || redirectedUrl.hostname !== 'coddy.tech') {
          reject(new Error('Перенаправление ведет за пределы coddy.tech.'));
          return;
        }

        resolve(fetchPage(redirectedUrl, redirectsLeft - 1));
        return;
      }

      if (response.statusCode !== 200) {
        response.resume();
        reject(new Error(`Coddy вернул HTTP ${response.statusCode}.`));
        return;
      }

      const chunks = [];
      let size = 0;

      response.on('data', chunk => {
        size += chunk.length;
        if (size > MAX_RESPONSE_SIZE) {
          request.destroy(new Error('Размер страницы превышает допустимый предел.'));
          return;
        }
        chunks.push(chunk);
      });
      response.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      response.on('error', reject);
    });

    request.setTimeout(15000, () => request.destroy(new Error('Истекло время ожидания ответа Coddy.')));
    request.on('error', reject);
  });
}

function extractDescription(html) {
  const titleMatch = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1\s*>/i);
  const examplesHeading = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2\s*>/gi)]
    .find(match => htmlToText(match[1]).toLowerCase() === 'примеры');

  if (!titleMatch || !examplesHeading) {
    throw new Error('Не удалось найти описание задачи в HTML страницы.');
  }

  const statement = htmlToText(
    html.slice(titleMatch.index + titleMatch[0].length, examplesHeading.index)
  );
  if (!statement) {
    throw new Error('Не удалось извлечь описание задачи со страницы.');
  }

  return {
    title: htmlToText(titleMatch[1]),
    statement,
  };
}

function extractTaskData(html, statement) {
  const nextDataMatch = html.match(
    /<script\b(?=[^>]*\bid="__NEXT_DATA__")[^>]*>([\s\S]*?)<\/script\s*>/i
  );
  if (!nextDataMatch) {
    throw new Error('В HTML страницы не найдены данные редактора Coddy.');
  }

  let pageData;
  try {
    pageData = JSON.parse(nextDataMatch[1]);
  } catch {
    throw new Error('Не удалось прочитать данные редактора Coddy.');
  }

  const task = pageData.props
    && pageData.props.pageProps
    && pageData.props.pageProps.problem
    && pageData.props.pageProps.problem.task;
  const starter = task && task.starters && task.starters.js;
  const functionName = task && task.signature && task.signature.name;

  if (typeof starter !== 'string' || !starter.trim()) {
    throw new Error('На странице не найден стартовый код JavaScript.');
  }

  if (typeof functionName !== 'string' || !/^[A-Za-z_$][\w$]*$/.test(functionName)) {
    throw new Error('Не удалось определить имя функции решения на странице.');
  }

  if (!Array.isArray(task.examples) || task.examples.length === 0) {
    throw new Error('В данных Coddy не найдены тестовые примеры.');
  }

  const returnsInteger = /(?:^|\n)Возвращает integer(?:\n|$)/i.test(statement);
  const examples = task.examples.map((example, index) => {
    if (
      !example
      || !Array.isArray(example.input)
      || !Object.prototype.hasOwnProperty.call(example, 'expected')
    ) {
      throw new Error(`Не удалось прочитать тестовый пример ${index + 1} из данных Coddy.`);
    }

    return {
      name: `Тест #${index + 1}`,
      input: example.input,
      expected: returnsInteger
        && typeof example.expected === 'string'
        && /^-?\d+$/.test(example.expected)
        ? Number(example.expected)
        : example.expected,
    };
  });

  return {
    starterCode: starter.trimEnd(),
    functionName,
    examples,
  };
}

function createSolutionFile(title, statement, url, starterCode, functionName) {
  const description = [title, url, statement]
    .join('\n\n')
    .replace(/\*\//g, '* /')
    .split('\n')
    .map(line => ` * ${line}`)
    .join('\n');

  return `/*
${description}
 */

${starterCode}

module.exports = ${functionName};
`;
}

function createTestFile(slug, examples) {
  const tests = examples.map(test => `  {
    name: ${JSON.stringify(test.name)},
    input: ${JSON.stringify(test.input)},
    expected: ${JSON.stringify(test.expected)},
  }`).join(',\n');

  return `const path = require('path');
const { isDeepStrictEqual } = require('util');

const solutionFile = path.join(__dirname, '${slug}.js');
const solution = require(solutionFile);

const tests = [
${tests}
];

let passed = 0;
let failed = 0;

console.log(\`\\nЗапуск тестов: \${path.basename(solutionFile)}\\n\`);

for (const test of tests) {
  let actual;
  try {
    actual = solution(...test.input);
  } catch (error) {
    console.log(\`❌ \${test.name}\`);
    console.log(\`   Ошибка: \${error.message}\\n\`);
    failed++;
    continue;
  }

  if (isDeepStrictEqual(actual, test.expected)) {
    console.log(\`✅ \${test.name}\`);
    passed++;
  } else {
    console.log(\`❌ \${test.name}\`);
    console.log(\`   Ожидалось: \${JSON.stringify(test.expected)}\`);
    console.log(\`   Получено:  \${JSON.stringify(actual)}\`);
    failed++;
  }
}

console.log('\\n------------------------------');
console.log(\`Всего тестов: \${tests.length}\`);
console.log(\`Успешно:      \${passed}\`);
console.log(\`Провалено:    \${failed}\`);
console.log('------------------------------\\n');

if (failed > 0) {
  process.exitCode = 1;
}
`;
}

async function main() {
  if (process.argv.length !== 3) {
    throw new Error('Использование: node coddy.js <ссылка-на-задачу>');
  }

  const { url, slug } = getProblemUrl(process.argv[2]);
  const solutionPath = path.join(process.cwd(), `${slug}.js`);
  const testPath = path.join(process.cwd(), `${slug}.test.js`);

  if (fs.existsSync(solutionPath) || fs.existsSync(testPath)) {
    throw new Error(`Файл ${slug}.js или ${slug}.test.js уже существует. Существующие файлы не перезаписываются.`);
  }

  const html = await fetchPage(url, MAX_REDIRECTS);
  const { title, statement } = extractDescription(html);
  const { starterCode, functionName, examples } = extractTaskData(html, statement);

  fs.writeFileSync(
    solutionPath,
    createSolutionFile(title, statement, url.href, starterCode, functionName),
    { flag: 'wx' }
  );
  try {
    fs.writeFileSync(testPath, createTestFile(slug, examples), { flag: 'wx' });
  } catch (error) {
    fs.unlinkSync(solutionPath);
    throw error;
  }

  console.log(`Созданы файлы:\n- ${solutionPath}\n- ${testPath}`);
}

main().catch(error => {
  console.error(`Ошибка: ${error.message}`);
  process.exitCode = 1;
});
