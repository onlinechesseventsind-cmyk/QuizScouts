import { clamp, numberToWords } from '../../utils/gameHelpers';
import { FRUITS } from './fruitData';

/** Pure gameplay rules for Fruit Catcher Math — easy to test on their own. */

export const CHALLENGES_PER_RUN = 3;
export const MAX_STARS_PER_CHALLENGE = 3;
export const MAX_STARS_PER_RUN = CHALLENGES_PER_RUN * MAX_STARS_PER_CHALLENGE;

/**
 * Stars for one challenge. Children always earn at least one star; wrong
 * catches and hints gently lower the bonus, they never take the fun away.
 */
export function starsForChallenge({ wrong = 0, hints = 0 } = {}) {
  let stars = 3;
  if (wrong > 0) stars -= 1;
  if (wrong > 2) stars -= 1;
  if (hints > 0) stars -= 1;
  return clamp(stars, 1, 3);
}

export function coinsForChallenge({ stars = 3, caught = 0 } = {}) {
  return stars * 5 + caught;
}

export function bonusForChallenge({ stars = 3, caught = 0 } = {}) {
  return 50 + stars * 20 + caught * 4;
}

/** Keep the basket safely inside the garden. */
export function basketLimits(fieldWidth, basketWidth) {
  const half = basketWidth / 2 + 8;
  if (fieldWidth <= half * 2) {
    return { min: fieldWidth / 2, max: fieldWidth / 2 };
  }
  return { min: half, max: fieldWidth - half };
}

/**
 * Forgiving collision test between a falling fruit and the basket's open top.
 * Fruit position is its top-left corner in field coordinates.
 */
export function isCaught(fruit, basket) {
  if (!fruit || !basket) return false;
  const radius = fruit.size * 0.3;
  const centerX = fruit.x + fruit.size / 2;
  const centerY = fruit.y + fruit.size / 2;
  const rimY = basket.y + basket.height * 0.08;
  const bottomY = basket.y + basket.height * 0.55;

  const withinX = Math.abs(centerX - basket.x) <= basket.width / 2 + radius * 0.4;
  const withinY = centerY + radius >= rimY && centerY - radius <= bottomY;
  return withinX && withinY;
}

/** A fruit that fell all the way past the grass is gone. */
export function isFruitGone(fruit, fieldHeight) {
  return fruit.y > fieldHeight + fruit.size * 0.4;
}

/** How often to drop the next fruit (faster for big targets, never frantic). */
export function spawnDelay(level, targetCount) {
  let scale = 1;
  if (targetCount > 24) scale = 3.4;
  else if (targetCount > 14) scale = 2.6;
  else if (targetCount > 8) scale = 1.8;
  else if (targetCount > 5) scale = 1.3;
  return clamp(level.baseInterval / scale, 150, level.baseInterval);
}

/** Random fall speed in field-height fractions per second. */
export function pickFallSpeed(level, rng = Math.random) {
  const [min, max] = level.speed;
  return min + (max - min) * rng();
}

/** Decide whether the next fruit should be a target or a friendly distractor. */
export function pickSpawnKind({ level, remaining, activeTargets, lastWasDistractor, hasDistractors, rng = Math.random }) {
  if (!hasDistractors || level.distractorChance <= 0) return 'target';
  if (remaining <= 2) return 'target';
  if (activeTargets === 0 && lastWasDistractor) return 'target';
  const targetChance = 1 - level.distractorChance;
  return rng() < targetChance ? 'target' : 'distractor';
}

/** Friendly score for a correct catch in a given level. */
export function pointsForCatch(level) {
  return 10 + (level?.id ?? 1) * 2;
}

/** Format seconds as m:ss for the gentle timer on higher levels. */
export function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

/** Friendly feedback lines shown after a catch. */
export function praiseForCatch(caught, targetCount) {
  if (caught >= targetCount) return 'You got them all!';
  if (caught === targetCount - 1) return 'Just one more to go!';
  const lines = ['Yum! Great catch!', 'Lovely catching!', 'Into the basket!', 'Super catch!'];
  return lines[caught % lines.length];
}

export function friendlyWrongCatch() {
  const lines = [
    'Oops, that fruit is not for this puzzle. Keep going!',
    'Not that one — check the fruit in your clue.',
    'Almost! Catch the fruit named in the clue.',
    'No worries! Every catch helps you learn.',
  ];
  return lines[Math.floor(Math.random() * lines.length)];
}

/* ------------------------------------------------ Read-aloud callouts */

/** Spoken when a fruit appears at the top of the garden: its own name. */
export function fruitComingCallout(fruitKey) {
  const fruit = FRUITS[fruitKey];
  return fruit ? fruit.name : '';
}

/**
 * Spoken when a fruit lands in the basket: how many have been collected so
 * far together with the fruit's name — "one apple", "two apples", "three pears".
 */
export function fruitCatchCallout(fruitKey, count) {
  const fruit = FRUITS[fruitKey];
  const amount = Math.max(0, Math.floor(Number(count) || 0));
  if (!fruit || amount < 1) return '';
  return `${numberToWords(amount)} ${amount === 1 ? fruit.name : fruit.lower}`;
}

/** Gentle spoken correction when the wrong fruit lands in the basket. */
export function fruitOopsCallout(fruitKey) {
  const fruit = FRUITS[fruitKey];
  if (!fruit) return 'oops, try again';
  const article = /^[aeiou]/i.test(fruit.name) ? 'an' : 'a';
  return `oops, that's ${article} ${fruit.name}`;
}

/**
 * Rough spoken length used only to avoid a falling-fruit name interrupting a
 * "two apples" count callout. Real `speechSynthesis` ending events are not
 * needed for this guard to work.
 */
export function estimateSpeechMs(text) {
  const phrase = String(text ?? '').trim();
  if (!phrase) return 0;
  const words = phrase.split(/\s+/).length;
  return Math.min(2400, Math.max(750, 260 + words * 250 + phrase.length * 24));
}
