'use strict';

const noiseLevels = [
  42, 55, 61, 78, 83, 67, 49, 72, 91, 58, 64, 76,
  53, 47, 88, 69, 74, 82, 95, 51, 71, -1, 85, 63,
  79, 39, 141, 86
];

const warningLevel = 70;
const criticalLevel = 85;
const minValidLevel = 30;
const maxValidLevel = 130;

function isValidLevel(level, min, max) {
  return Number.isFinite(level) && level >= min && level <= max;
}

const statusLabel = value => `Рівень: ${value} dB`;

const isAbove = (value, threshold) => value > threshold;

function calculateAverage(data, min, max) {
  let sum = 0;
  let count = 0;

  for (const level of data) {
    if (!isValidLevel(level, min, max)) {
      continue;
    }
    sum += level;
    count++;
  }

  if (count === 0) {
    return null;
  }
  return sum / count;
}

function findMinimum(data, min, max) {
  let result = null;

  for (const level of data) {
    if (!isValidLevel(level, min, max)) {
      continue;
    }
    if (result === null || level < result) {
      result = level;
    }
  }
  return result;
}

function findMaximum(data, min, max) {
  let result = null;

  for (const level of data) {
    if (!isValidLevel(level, min, max)) {
      continue;
    }
    if (result === null || level > result) {
      result = level;
    }
  }
  return result;
}

const countByCategory = function (data, limits) {
  const counts = { total: 0, valid: 0, invalid: 0, normal: 0, warning: 0, critical: 0 };

  for (const level of data) {
    counts.total++;

    if (!isValidLevel(level, limits.min, limits.max)) {
      counts.invalid++;
      continue;
    }

    counts.valid++;

    if (level <= limits.warning) {
      counts.normal++;
    } else if (level <= limits.critical) {
      counts.warning++;
    } else {
      counts.critical++;
    }
  }
  return counts;
};

function findFirstCritical(data, limits) {
  for (let i = 0; i < data.length; i++) {
    const level = data[i];

    if (isValidLevel(level, limits.min, limits.max) && isAbove(level, limits.critical)) {
      return { value: level, index: i, position: i + 1 };
    }
  }
  return null;
}

function findRecovery(data, limits) {
  const firstCritical = findFirstCritical(data, limits);

  if (firstCritical === null) {
    return null;
  }

  let i = firstCritical.index + 1;
  let safeInRow = 0;

  while (i < data.length) {
    const level = data[i];

    if (isValidLevel(level, limits.min, limits.max) && !isAbove(level, limits.warning)) {
      safeInRow++;
      if (safeInRow === 3) {
        return { value: level, position: i + 1 };
      }
    } else {
      safeInRow = 0;
    }

    i++;
  }
  return null;
}

function findFirstValid(data, min, max) {
  if (data.length === 0) {
    return null;
  }

  let i = 0;
  do {
    if (isValidLevel(data[i], min, max)) {
      return { value: data[i], position: i + 1 };
    }
    i++;
  } while (i < data.length);

  return null;
}

function findInvalidRecords(data, min, max) {
  const invalid = [];

  for (let i = 0; i < data.length; i++) {
    if (!isValidLevel(data[i], min, max)) {
      invalid.push({ position: i + 1, value: data[i] });
    }
  }
  return invalid;
}

function analyze(data, limits, counter) {
  return counter(data, limits);
}

function formatLevel(value) {
  if (value === null) {
    return 'немає даних';
  }
  return `${value.toFixed(2).replace('.', ',')} dB`;
}

function printReport(data, limits) {
  const counts = analyze(data, limits, countByCategory);
  const average = calculateAverage(data, limits.min, limits.max);
  const minimum = findMinimum(data, limits.min, limits.max);
  const maximum = findMaximum(data, limits.min, limits.max);
  const firstCritical = findFirstCritical(data, limits);
  const recovery = findRecovery(data, limits);
  const invalidRecords = findInvalidRecords(data, limits.min, limits.max);

  console.group('Акустична варта — звіт моніторингу');

  console.log(`Пороги: попередження > ${limits.warning} dB; критичний рівень > ${limits.critical} dB`);
  console.log(`Усього вимірювань: ${counts.total}`);
  console.log(`Коректних: ${counts.valid}`);
  console.log(`Некоректних: ${counts.invalid}`);

  console.table([
    { 'Категорія': 'Без перевищення', 'Кількість': counts.normal },
    { 'Категорія': 'Попередження', 'Кількість': counts.warning },
    { 'Категорія': 'Критичні', 'Кількість': counts.critical }
  ]);

  console.log(`Середній рівень: ${formatLevel(average)}`);
  console.log(`Мінімальний рівень: ${minimum === null ? 'немає даних' : minimum + ' dB'}`);
  console.log(`Максимальний рівень: ${maximum === null ? 'немає даних' : maximum + ' dB'}`);

  if (firstCritical !== null) {
    console.log(`Перше критичне вимірювання: ${firstCritical.value} dB, позиція ${firstCritical.position}`);
  } else {
    console.log('Перше критичне вимірювання: не знайдено');
  }

  if (recovery !== null) {
    console.log(`Відновлення — три безпечні вимірювання поспіль: позиція ${recovery.position}`);
  } else {
    console.log('Відновлення — три безпечні вимірювання поспіль: не знайдено');
  }

  const exceeded = counts.warning + counts.critical;
  if (exceeded > 0) {
    console.warn(`Поріг ${limits.warning} dB перевищено у ${exceeded} вимірюваннях.`);
  }

  if (invalidRecords.length > 0) {
    const list = [];
    for (const record of invalidRecords) {
      list.push(`позиція ${record.position} (${record.value} dB)`);
    }
    console.error(`Некоректні дані: ${list.join(', ')}.`);
  }

  if (counts.critical > 0) {
    const recoveryText = recovery === null
      ? 'після першого з них стійкого відновлення не виявлено.'
      : `стійке відновлення зафіксовано на позиції ${recovery.position}.`;
    console.log(`Висновок: зафіксовано ${counts.critical} критичні вимірювання; ${recoveryText}`);
  } else {
    console.log('Висновок: критичних вимірювань не зафіксовано.');
  }

  console.groupEnd();
}

const limits = {
  min: minValidLevel,
  max: maxValidLevel,
  warning: warningLevel,
  critical: criticalLevel
};

printReport(noiseLevels, limits);

console.groupCollapsed('Тестові набори даних');

const testSets = [
  { name: '[]', data: [] },
  { name: '[-1, 141]', data: [-1, 141] },
  { name: '[70, 85, 86]', data: [70, 85, 86] },
  { name: 'серія переривається', data: [90, 60, 65, 75, 50, 55, 70] }
];

for (const set of testSets) {
  const counts = countByCategory(set.data, limits);
  const firstValid = findFirstValid(set.data, limits.min, limits.max);
  const firstCritical = findFirstCritical(set.data, limits);
  const recovery = findRecovery(set.data, limits);

  console.log(
    `${set.name}: коректних ${counts.valid}, ` +
    `без перевищення ${counts.normal}, попередження ${counts.warning}, критичних ${counts.critical}; ` +
    `середнє ${formatLevel(calculateAverage(set.data, limits.min, limits.max))}; ` +
    `перше коректне ${firstValid === null ? 'null' : statusLabel(firstValid.value)}; ` +
    `перше критичне ${firstCritical === null ? 'null' : 'позиція ' + firstCritical.position}; ` +
    `відновлення ${recovery === null ? 'null' : 'позиція ' + recovery.position}`
  );
}

console.groupEnd();
