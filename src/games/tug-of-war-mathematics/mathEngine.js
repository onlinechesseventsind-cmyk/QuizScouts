/**
 * Tug of War: Mathematics — question generator.
 * Pure functions only: each question has one whole-number answer and three
 * mathematically reasonable distractors. No negative subtraction answers and
 * no decimal division answers are ever generated.
 */

const OPERATIONS = ['addition', 'subtraction', 'multiplication', 'division'];

function randInt(min, max) {
  const low = Math.ceil(Math.min(min, max));
  const high = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (high - low + 1)) + low;
}

function pick(list) {
  return list[randInt(0, list.length - 1)];
}

function shuffle(list) {
  const items = [...list];
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = randInt(0, i);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function makeAddition(difficulty) {
  if (difficulty === 'easy') {
    const a = randInt(1, 9);
    const b = randInt(1, 10 - a);
    return { expression: `${a} + ${b}`, answer: a + b };
  }
  if (difficulty === 'medium') {
    const a = randInt(10, 40);
    const b = randInt(5, 50 - a);
    return { expression: `${a} + ${b}`, answer: a + b };
  }
  if (difficulty === 'hard') {
    const a = randInt(20, 80);
    const b = randInt(10, 100 - a);
    return { expression: `${a} + ${b}`, answer: a + b };
  }
  const a = randInt(15, 55);
  const b = randInt(10, 45);
  const c = randInt(5, 35);
  return { expression: `${a} + ${b} + ${c}`, answer: a + b + c };
}

function makeSubtraction(difficulty) {
  if (difficulty === 'easy') {
    const a = randInt(3, 10);
    const b = randInt(1, a);
    return { expression: `${a} - ${b}`, answer: a - b };
  }
  if (difficulty === 'medium') {
    const a = randInt(15, 50);
    const b = randInt(3, a - 2);
    return { expression: `${a} - ${b}`, answer: a - b };
  }
  if (difficulty === 'hard') {
    const a = randInt(30, 100);
    const b = randInt(10, a - 5);
    return { expression: `${a} - ${b}`, answer: a - b };
  }

  const variant = randInt(0, 2);
  if (variant === 0) {
    const a = randInt(20, 60);
    const b = randInt(10, 40);
    const c = randInt(5, Math.min(35, a + b - 5));
    return { expression: `${a} + ${b} - ${c}`, answer: a + b - c };
  }
  if (variant === 1) {
    const a = randInt(45, 95);
    const b = randInt(5, a - 15);
    const c = randInt(5, 30);
    return { expression: `${a} - ${b} + ${c}`, answer: a - b + c };
  }
  const a = randInt(60, 100);
  const b = randInt(10, 25);
  const c = randInt(10, 30);
  return { expression: `${a} - ${b} - ${c}`, answer: a - b - c };
}

function makeMultiplication(difficulty) {
  if (difficulty === 'easy') {
    const a = randInt(1, 5);
    const b = randInt(1, 5);
    return { expression: `${a} × ${b}`, answer: a * b };
  }
  if (difficulty === 'medium') {
    const a = randInt(2, 10);
    const b = randInt(2, 10);
    return { expression: `${a} × ${b}`, answer: a * b };
  }
  if (difficulty === 'hard') {
    const a = randInt(2, 12);
    const b = randInt(3, 12);
    return { expression: `${a} × ${b}`, answer: a * b };
  }

  const variant = randInt(0, 2);
  if (variant === 0) {
    const a = randInt(4, 12);
    const b = randInt(4, 12);
    const c = randInt(3, 25);
    return { expression: `${a} × ${b} + ${c}`, answer: a * b + c };
  }
  if (variant === 1) {
    const a = randInt(4, 12);
    const b = randInt(4, 12);
    const c = randInt(2, Math.min(25, a * b - 3));
    return { expression: `${a} × ${b} - ${c}`, answer: a * b - c };
  }
  const a = randInt(3, 9);
  const b = randInt(3, 9);
  const c = randInt(2, 6);
  return { expression: `(${a} + ${c}) × ${b}`, answer: (a + c) * b };
}

function divisorsOf(number) {
  const result = [];
  for (let d = 2; d <= number; d += 1) {
    if (number % d === 0) result.push(d);
  }
  return result;
}

function makeDivision(difficulty) {
  if (difficulty === 'easy') {
    const divisor = randInt(2, 5);
    const quotient = randInt(1, 9);
    return { expression: `${divisor * quotient} ÷ ${divisor}`, answer: quotient };
  }
  if (difficulty === 'medium') {
    const divisor = randInt(2, 10);
    const quotient = randInt(2, 10);
    return { expression: `${divisor * quotient} ÷ ${divisor}`, answer: quotient };
  }
  if (difficulty === 'hard') {
    const divisor = randInt(3, 12);
    const quotient = randInt(3, 12);
    return { expression: `${divisor * quotient} ÷ ${divisor}`, answer: quotient };
  }

  if (randInt(0, 1) === 0) {
    const divisor = randInt(4, 12);
    const quotient = randInt(6, 15);
    return { expression: `${divisor * quotient} ÷ ${divisor}`, answer: quotient };
  }
  const a = pick([4, 6, 8, 9, 10, 12]);
  const b = randInt(4, 12);
  const divisor = pick(divisorsOf(a).filter((item) => item < a));
  return {
    expression: `(${a} × ${b}) ÷ ${divisor}`,
    answer: (a * b) / divisor,
  };
}

function buildQuestion(operation, difficulty) {
  switch (operation) {
    case 'subtraction':
      return { ...makeSubtraction(difficulty), operation };
    case 'multiplication':
      return { ...makeMultiplication(difficulty), operation };
    case 'division':
      return { ...makeDivision(difficulty), operation };
    case 'addition':
    default:
      return { ...makeAddition(difficulty), operation: 'addition' };
  }
}

/** Four unique, non-negative options with exactly one correct answer. */
export function buildOptions(answer, { operation, difficulty } = {}) {
  const safeAnswer = Math.max(0, Math.round(answer));
  const spread = safeAnswer >= 40 ? [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 10, -10, 20, -20] : [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 10, -10];
  const options = [];

  for (const offset of shuffle(spread)) {
    const candidate = safeAnswer + offset;
    if (candidate < 0 || candidate === safeAnswer || options.includes(candidate)) continue;
    options.push(candidate);
    if (options.length === 3) break;
  }

  let extra = 1;
  while (options.length < 3) {
    const candidate = safeAnswer + extra;
    if (candidate !== safeAnswer && !options.includes(candidate)) options.push(candidate);
    extra += 1;
  }

  return shuffle([safeAnswer, ...options]);
}

/**
 * Generate one fresh question for a team.
 * `exclude` is a Set of prompts already used in this match; the generator
 * makes a good-faith effort to avoid repeats, falling back gracefully once a
 * category/difficulty pool is exhausted (for example during Unlimited play).
 */
export function generateQuestion({ difficulty = 'easy', category = 'mixed', exclude } = {}) {
  const hasExclude = (prompt) => {
    if (!exclude) return false;
    if (typeof exclude.has === 'function') return exclude.has(prompt);
    if (Array.isArray(exclude)) return exclude.includes(prompt);
    return false;
  };

  let question = null;
  for (let attempt = 0; attempt < 70; attempt += 1) {
    const operation = category === 'mixed' ? pick(OPERATIONS) : category;
    const built = buildQuestion(operation, difficulty);
    const prompt = `${built.expression} = ?`;
    question = { ...built, prompt, options: buildOptions(built.answer, built) };
    if (!hasExclude(prompt)) break;
  }

  return question;
}

export function isCorrectAnswer(question, option) {
  return Boolean(question) && option === question.answer;
}

export { OPERATIONS };
