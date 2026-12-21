import { EMOJI_WORD_MIX_GAME } from './emoji-word-mix/gameConfig';
import { FRUIT_GAME } from './fruit-catcher-math/gameConfig';
import { HANUMAN_GAME } from './hanuman-word-jump/gameConfig';
import { TUG_OF_WAR_GAME } from './tug-of-war-mathematics/gameConfig';
import { UPCOMING_GAMES } from './upcoming';

/**
 * Central game registry — the single list every page reads from.
 *
 * To add a new playable game later:
 *   1. Build it inside `src/games/<game-id>/` with its own `gameConfig.js`
 *      (metadata, lazy `Component`, levels, achievements and `progress`).
 *   2. Add that config to `PLAYABLE_GAMES` below.
 * That is all — routing, home, library, footer and My Progress pick it up.
 */
export const PLAYABLE_GAMES = [HANUMAN_GAME, FRUIT_GAME, TUG_OF_WAR_GAME, EMOJI_WORD_MIX_GAME];

export const GAMES = [...PLAYABLE_GAMES, ...UPCOMING_GAMES];

export const AVAILABLE_GAMES = PLAYABLE_GAMES.filter(
  (game) => game.status === 'available' && Boolean(game.Component)
);

export const GAME_CATEGORIES = ['All', ...new Set(GAMES.map((game) => game.category))];

export function getGameById(id) {
  return GAMES.find((game) => game.id === id) ?? null;
}

export function getPlayableGameById(id) {
  return PLAYABLE_GAMES.find((game) => game.id === id) ?? null;
}

export function getAchievement(id) {
  for (const game of PLAYABLE_GAMES) {
    const found = game.achievements?.find((achievement) => achievement.id === id);
    if (found) return found;
  }
  return null;
}

export { EMOJI_WORD_MIX_GAME, FRUIT_GAME, HANUMAN_GAME, TUG_OF_WAR_GAME };
