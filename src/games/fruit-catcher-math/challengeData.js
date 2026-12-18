import { FRUITS, getFruitLevel, getFruitMode } from './fruitData';

/**
 * Challenge pools for every mode and level.
 * Each run picks three different challenges, so a level feels fresh every time
 * while every problem stays inside the friendly range of that level.
 */

const COUNTING = {
  1: [
    { fruit: 'apple', n: 3 },
    { fruit: 'banana', n: 5 },
    { fruit: 'orange', n: 4 },
    { fruit: 'grape', n: 5 },
    { fruit: 'pear', n: 2 },
    { fruit: 'apple', n: 4 },
    { fruit: 'banana', n: 3 },
    { fruit: 'strawberry', n: 5 },
  ],
  2: [
    { fruit: 'strawberry', n: 7 },
    { fruit: 'grape', n: 10 },
    { fruit: 'apple', n: 8 },
    { fruit: 'orange', n: 6 },
    { fruit: 'banana', n: 9 },
    { fruit: 'pear', n: 7 },
    { fruit: 'watermelon', n: 10 },
    { fruit: 'pineapple', n: 8 },
  ],
  3: [
    { fruit: 'apple', n: 10 },
    { fruit: 'strawberry', n: 9 },
    { fruit: 'grape', n: 12 },
    { fruit: 'orange', n: 11 },
    { fruit: 'banana', n: 12 },
    { fruit: 'watermelon', n: 10 },
    { fruit: 'pear', n: 11 },
  ],
  4: [
    { fruit: 'apple', n: 12 },
    { fruit: 'grape', n: 14 },
    { fruit: 'strawberry', n: 13 },
    { fruit: 'orange', n: 15 },
    { fruit: 'pineapple', n: 12 },
    { fruit: 'watermelon', n: 14 },
  ],
  5: [
    { fruit: 'apple', n: 15 },
    { fruit: 'grape', n: 18 },
    { fruit: 'banana', n: 16 },
    { fruit: 'strawberry', n: 17 },
    { fruit: 'orange', n: 20 },
    { fruit: 'pineapple', n: 15 },
  ],
};

const ADDITION = {
  1: [
    { a: 2, b: 3, fruit: 'apple' },
    { a: 4, b: 2, fruit: 'banana' },
    { a: 1, b: 2, fruit: 'orange' },
    { a: 2, b: 2, fruit: 'strawberry' },
    { a: 3, b: 1, fruit: 'pear' },
    { a: 1, b: 3, fruit: 'apple' },
    { a: 2, b: 1, fruit: 'banana' },
  ],
  2: [
    { a: 5, b: 5, fruit: 'apple' },
    { a: 7, b: 3, fruit: 'orange' },
    { a: 4, b: 3, fruit: 'banana' },
    { a: 6, b: 2, fruit: 'strawberry' },
    { a: 5, b: 4, fruit: 'pear' },
    { a: 3, b: 5, fruit: 'apple' },
    { a: 4, b: 4, fruit: 'grape' },
  ],
  3: [
    { a: 8, b: 4, fruit: 'apple' },
    { a: 10, b: 5, fruit: 'orange' },
    { a: 7, b: 5, fruit: 'banana' },
    { a: 9, b: 3, fruit: 'strawberry' },
    { a: 8, b: 6, fruit: 'pear' },
    { a: 6, b: 6, fruit: 'apple' },
    { a: 9, b: 4, fruit: 'grape' },
  ],
  4: [
    { a: 12, b: 6, fruit: 'apple' },
    { a: 10, b: 8, fruit: 'orange' },
    { a: 9, b: 7, fruit: 'banana' },
    { a: 11, b: 5, fruit: 'strawberry' },
    { a: 10, b: 6, fruit: 'pear' },
    { a: 8, b: 9, fruit: 'apple' },
    { a: 12, b: 4, fruit: 'grape' },
  ],
  5: [
    { a: 12, b: 8, fruit: 'apple' },
    { a: 11, b: 9, fruit: 'orange' },
    { a: 10, b: 10, fruit: 'banana' },
    { a: 13, b: 7, fruit: 'strawberry' },
    { a: 14, b: 6, fruit: 'pear' },
    { a: 12, b: 9, fruit: 'apple' },
    { a: 15, b: 5, fruit: 'grape' },
  ],
};

const SUBTRACTION = {
  1: [
    { start: 3, take: 1, fruit: 'apple' },
    { start: 4, take: 2, fruit: 'pear' },
    { start: 5, take: 2, fruit: 'apple' },
    { start: 4, take: 1, fruit: 'orange' },
    { start: 5, take: 3, fruit: 'banana' },
    { start: 3, take: 2, fruit: 'strawberry' },
  ],
  2: [
    { start: 5, take: 2, fruit: 'apple' },
    { start: 8, take: 3, fruit: 'pear' },
    { start: 6, take: 2, fruit: 'orange' },
    { start: 7, take: 4, fruit: 'banana' },
    { start: 9, take: 5, fruit: 'apple' },
    { start: 8, take: 5, fruit: 'orange' },
  ],
  3: [
    { start: 10, take: 4, fruit: 'apple' },
    { start: 12, take: 5, fruit: 'pear' },
    { start: 9, take: 6, fruit: 'orange' },
    { start: 11, take: 7, fruit: 'banana' },
    { start: 10, take: 3, fruit: 'apple' },
    { start: 12, take: 4, fruit: 'orange' },
  ],
  4: [
    { start: 12, take: 5, fruit: 'apple' },
    { start: 15, take: 7, fruit: 'pear' },
    { start: 14, take: 6, fruit: 'orange' },
    { start: 13, take: 8, fruit: 'banana' },
    { start: 16, take: 9, fruit: 'apple' },
    { start: 11, take: 6, fruit: 'orange' },
  ],
  5: [
    { start: 15, take: 7, fruit: 'apple' },
    { start: 20, take: 8, fruit: 'pear' },
    { start: 18, take: 9, fruit: 'orange' },
    { start: 16, take: 7, fruit: 'banana' },
    { start: 20, take: 9, fruit: 'apple' },
    { start: 17, take: 8, fruit: 'orange' },
    { start: 20, take: 10, fruit: 'grape' },
  ],
};

const MULTIPLICATION = {
  1: [
    { groups: 2, per: 2, fruit: 'apple' },
    { groups: 2, per: 3, fruit: 'banana' },
    { groups: 3, per: 2, fruit: 'orange' },
    { groups: 2, per: 4, fruit: 'strawberry' },
    { groups: 4, per: 2, fruit: 'grape' },
  ],
  2: [
    { groups: 3, per: 3, fruit: 'apple' },
    { groups: 4, per: 2, fruit: 'banana' },
    { groups: 3, per: 4, fruit: 'orange' },
    { groups: 5, per: 3, fruit: 'strawberry' },
    { groups: 4, per: 3, fruit: 'grape' },
  ],
  3: [
    { groups: 5, per: 3, fruit: 'apple' },
    { groups: 4, per: 4, fruit: 'banana' },
    { groups: 5, per: 4, fruit: 'orange' },
    { groups: 6, per: 3, fruit: 'strawberry' },
    { groups: 4, per: 5, fruit: 'grape' },
  ],
  4: [
    { groups: 6, per: 4, fruit: 'apple' },
    { groups: 5, per: 5, fruit: 'banana' },
    { groups: 7, per: 3, fruit: 'orange' },
    { groups: 6, per: 5, fruit: 'strawberry' },
    { groups: 7, per: 4, fruit: 'grape' },
    { groups: 8, per: 3, fruit: 'pear' },
  ],
  5: [
    { groups: 8, per: 6, fruit: 'apple' },
    { groups: 7, per: 5, fruit: 'banana' },
    { groups: 8, per: 4, fruit: 'orange' },
    { groups: 7, per: 7, fruit: 'strawberry' },
    { groups: 9, per: 5, fruit: 'grape' },
    { groups: 8, per: 5, fruit: 'pear' },
    { groups: 6, per: 6, fruit: 'apple' },
  ],
};

const POOLS = {
  counting: COUNTING,
  addition: ADDITION,
  subtraction: SUBTRACTION,
  multiplication: MULTIPLICATION,
};

/** Distractor fruits that can share the sky with a target fruit. */
const DISTRACTORS = {
  apple: ['banana', 'orange', 'grape', 'pear', 'strawberry'],
  banana: ['apple', 'orange', 'strawberry', 'grape', 'pear'],
  orange: ['apple', 'banana', 'pear', 'grape', 'watermelon'],
  grape: ['apple', 'orange', 'pear', 'pineapple', 'banana'],
  strawberry: ['banana', 'orange', 'grape', 'pear', 'apple'],
  pear: ['apple', 'orange', 'banana', 'grape', 'pineapple'],
  watermelon: ['apple', 'orange', 'banana', 'strawberry', 'pear'],
  pineapple: ['banana', 'orange', 'apple', 'grape', 'pear'],
};

function shuffled(list, rng) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function entryKey(modeId, entry) {
  if (modeId === 'counting') return `${entry.fruit}-${entry.n}`;
  if (modeId === 'addition') return `${entry.a}+${entry.b}-${entry.fruit}`;
  if (modeId === 'subtraction') return `${entry.start}-${entry.take}-${entry.fruit}`;
  return `${entry.groups}x${entry.per}-${entry.fruit}`;
}

/** Turn one pool entry into a complete, ready-to-play challenge. */
export function makeChallenge(modeId, levelId, entry) {
  const mode = getFruitMode(modeId);
  const level = getFruitLevel(levelId);
  const fruit = FRUITS[entry.fruit] ?? FRUITS.apple;
  const distractorKeys = (DISTRACTORS[fruit.key] ?? ['banana', 'orange', 'pear']).slice(0, 3);

  const base = {
    mode: mode.id,
    modeName: mode.name,
    modeEmoji: mode.emoji,
    levelId: level.id,
    fruitKey: fruit.key,
    fruitEmoji: fruit.emoji,
    distractorKeys: level.distractorChance > 0 ? distractorKeys : [],
    barColor: mode.barColor,
  };

  if (mode.id === 'counting') {
    return {
      ...base,
      id: `counting-${entry.fruit}-${entry.n}`,
      targetCount: entry.n,
      prompt: `Catch ${entry.n} ${fruit.plural}!`,
      equation: null,
      progressLabel: `${fruit.plural}`,
      hint: `Count the ${fruit.lower} one by one as they land in your basket!`,
      explanation: `You caught all ${entry.n} ${fruit.lower} — great counting!`,
    };
  }

  if (mode.id === 'addition') {
    const total = entry.a + entry.b;
    return {
      ...base,
      id: `addition-${entry.a}-${entry.b}-${entry.fruit}`,
      targetCount: total,
      a: entry.a,
      b: entry.b,
      prompt: `Catch ${entry.a} + ${entry.b} ${fruit.plural}!`,
      equation: {
        before: `${entry.a} + ${entry.b} = ?`,
        after: `${entry.a} + ${entry.b} = ${total}`,
      },
      progressLabel: `${fruit.plural}`,
      hint: `${entry.a} ${fruit.lower} plus ${entry.b} more ${fruit.lower}. How many ${fruit.lower} altogether?`,
      explanation: `${entry.a} ${fruit.lower} and ${entry.b} more ${fruit.lower} make ${total} ${fruit.lower} altogether!`,
    };
  }

  if (mode.id === 'subtraction') {
    const left = entry.start - entry.take;
    return {
      ...base,
      id: `subtraction-${entry.start}-${entry.take}-${entry.fruit}`,
      targetCount: entry.take,
      start: entry.start,
      take: entry.take,
      prompt: `You have ${entry.start} ${fruit.lower}. Catch ${entry.take} ${fruit.lower}!`,
      equation: {
        before: `${entry.start} - ${entry.take} = ?`,
        after: `${entry.start} - ${entry.take} = ${left}`,
      },
      progressLabel: `${fruit.plural} to take away`,
      hint: `Start with ${entry.start} ${fruit.lower}. Take away ${entry.take}. How many are left?`,
      explanation: `You started with ${entry.start} ${fruit.lower} and took away ${entry.take}. ${left} ${fruit.lower} are left!`,
    };
  }

  const total = entry.groups * entry.per;
  const repeated = Array.from({ length: entry.groups }, () => entry.per).join(' + ');
  return {
    ...base,
    id: `multiplication-${entry.groups}-${entry.per}-${entry.fruit}`,
    targetCount: total,
    groups: entry.groups,
    perGroup: entry.per,
    prompt: `Catch ${entry.groups} groups of ${entry.per} ${fruit.lower}!`,
    equation: {
      before: `${repeated} = ?`,
      after: `${entry.groups} × ${entry.per} = ${total}`,
    },
    progressLabel: `${fruit.plural}`,
    hint: `${entry.groups} groups of ${entry.per} means ${repeated}. Add them to find the total!`,
    explanation: `${entry.groups} groups of ${entry.per} ${fruit.lower} make ${total} ${fruit.lower} — that is ${entry.groups} × ${entry.per} = ${total}!`,
  };
}

/**
 * Build a run of distinct challenges for one mode and level.
 * `rng` is injectable so tests can make the pick deterministic.
 */
export function buildRun(modeId, levelId, count = 3, rng = Math.random) {
  const level = getFruitLevel(levelId);
  const pool = POOLS[modeId]?.[level.id] ?? POOLS.counting[level.id];
  const chosen = [];
  const used = new Set();
  let bag = shuffled(pool, rng);

  while (chosen.length < count) {
    if (!bag.length) {
      bag = shuffled(
        pool.filter((entry) => !used.has(entryKey(modeId, entry))),
        rng
      );
      if (!bag.length) {
        used.clear();
        bag = shuffled(pool, rng);
      }
    }
    const entry = bag.pop();
    const key = entryKey(modeId, entry);
    if (used.has(key) && used.size < pool.length) continue;
    used.add(key);
    chosen.push(makeChallenge(modeId, level.id, entry));
  }

  return chosen;
}

export const CHALLENGE_EXAMPLES = {
  counting: [
    { fruit: 'apple', n: 3 },
    { fruit: 'banana', n: 5 },
    { fruit: 'orange', n: 4 },
    { fruit: 'strawberry', n: 7 },
    { fruit: 'grape', n: 10 },
  ],
  addition: [
    { a: 2, b: 3, fruit: 'apple' },
    { a: 4, b: 2, fruit: 'banana' },
    { a: 5, b: 5, fruit: 'apple' },
    { a: 7, b: 3, fruit: 'orange' },
    { a: 8, b: 4, fruit: 'apple' },
    { a: 10, b: 5, fruit: 'orange' },
    { a: 12, b: 6, fruit: 'apple' },
  ],
  subtraction: [
    { start: 5, take: 2, fruit: 'apple' },
    { start: 8, take: 3, fruit: 'pear' },
    { start: 10, take: 4, fruit: 'apple' },
    { start: 12, take: 5, fruit: 'pear' },
    { start: 15, take: 7, fruit: 'apple' },
    { start: 20, take: 8, fruit: 'pear' },
  ],
  multiplication: [
    { groups: 2, per: 2, fruit: 'apple' },
    { groups: 2, per: 3, fruit: 'banana' },
    { groups: 3, per: 3, fruit: 'apple' },
    { groups: 4, per: 2, fruit: 'banana' },
    { groups: 5, per: 3, fruit: 'apple' },
    { groups: 6, per: 4, fruit: 'apple' },
    { groups: 7, per: 5, fruit: 'banana' },
    { groups: 8, per: 6, fruit: 'apple' },
  ],
};
