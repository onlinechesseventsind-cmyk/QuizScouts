# Little Learners — Play · Learn · Grow

A playful, responsive educational gaming platform for children (Nursery – Class 6), built with **React 18 + Vite**. Two games are fully playable — **Hanuman's Word Jump** and **🍎 Fruit Catcher Math** — and four more are shown as "Coming Soon" cards, ready to be plugged in through the game registry.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production bundle in dist/
npm run preview   # preview the production build
```

> If `npm install` skips esbuild's postinstall script on your machine, run `npm rebuild esbuild` or `npm approve-scripts` and reinstall.

## What's inside

| Route | Page |
| --- | --- |
| `/` | Home — hero, stats, game library, "why parents trust us", how it works |
| `/games` | All games with category filters |
| `/games/hanuman-word-jump` | Hanuman's Word Jump (start → levels → play → complete) |
| `/games/fruit-catcher-math` | 🍎 Fruit Catcher Math (start → modes → levels → play → complete) |
| `/progress` | My Progress — separate stats, levels, badges and recent runs for both games, plus reset |
| `/about` | About, safety notes and FAQ |
| `*` | Friendly 404 page |

### Hanuman's Word Jump

Help Hanuman cross the river by tapping the floating letter stones in the right order. There are five levels, each with its own word bank and rules:

| Level | Name | Suggested class | Words / round | Extra stones | Hints | Optional timer |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Little Beginner | Nursery – KG | 4 | 1 | 3 | — |
| 2 | Word Explorer | Class 1 | 5 | 2 | 2 | — |
| 3 | Smart Speller | Class 2 – 3 | 5 | 2 | 2 | — |
| 4 | Word Champion | Class 4 – 5 | 5 | 3 | 1 | 45 s |
| 5 | Word Master | Class 6 | 5 | 4 | 1 | 40 s |

- **Gentle feedback** — a wrong tap gives a soft splash, a wobble and a kind message; never a red "wrong" state.
- **Show first & last, hide the rest** — the word panel only reveals the first and last letter at first; middle letters stay hidden and pop in as the child taps the right stones one by one.
- **Every letter is spoken** — tapping a letter stone says that letter's name (tap **T** and hear “T”), so children connect the letter they see with the sound it makes.
- **Picture clue from the start** — every new word appears with its emoji at the top right, beside the prompt, and the whole word is said aloud clearly at a natural pace (not fast, not slow). **Hear it** repeats the word, and the emoji also appears with the word on the celebration popup.
- **Stars & coins** — every word earns 1–3 stars and 5–10 coins. Finishing a round gives a bonus (more for a splash-free round).
- **Progression** — complete a level to unlock the next. Grown-ups can also use **Unlock all levels** on the level screen.
- **Hints, "Hear it", pause & keyboard** — hints give level-aware clues (the next letter, a meaning clue, or the word) and glow the right stone; **Hear it** pronounces the word as a whole word via the Web Speech API where available (never spelled out letter by letter); `Esc` pauses, letter keys play.
- **Auto-advance** — after a word, the celebration popup moves on by itself after a few seconds, or tap the button.
- **Accessibility** — clear labels, large touch targets, visible focus rings and `prefers-reduced-motion` support.

### 🍎 Fruit Catcher Math

Guide a cheerful basket under the fruit trees, catch the right falling fruit and solve a fruity math puzzle. There are four modes — all open at every unlocked level — and five fruit-garden levels:

| Mode | What your child does | Example |
| --- | --- | --- |
| 🍎 Count the Fruits | Catch exactly as many fruits as the basket asks for | “Catch 5 Apples!” |
| ➕ Addition Adventure | Catch two groups of fruit and find the total | “Catch 2 + 3 Apples!” → `2 + 3 = 5` |
| ➖ Subtraction Challenge | Start with a full basket, catch the fruits to take away, and see what is left | “You have 8 apples. Catch 3 apples!” → `8 − 3 = 5` |
| ✖️ Multiplication Master | Catch equal groups of fruit and turn repeated addition into times tables | “Catch 3 groups of 2 apples!” → `2 + 2 + 2 = 6`, `3 × 2 = 6` |

| Level | Name | Suggested class | Gentle timer |
| --- | --- | --- | --- |
| 1 | Little Fruit Picker | Nursery – KG | — |
| 2 | Counting Explorer | Class 1 | — |
| 3 | Addition Champion | Class 2 – 3 | — |
| 4 | Math Superstar | Class 4 – 5 | optional (can be hidden) |
| 5 | Fruit Math Master | Class 6 | optional (can be hidden) |

- **Simple controls** — move the basket with the **← / →** arrow keys or **A / D**, with the mouse, with on-screen **LEFT / RIGHT** hold buttons, or by dragging a finger across the garden on touch screens.
- **Every run is three challenges** — each challenge earns 1–3 stars and coins; finishing a run gives a bonus and unlocks the next level. Grown-ups can also choose **Unlock all levels**.
- **Gentle feedback** — catching the wrong fruit gives a soft wobble and a kind message; it never ends the game. Hints explain the puzzle in child-friendly words.
- **Celebration after every challenge** — the answer is shown solved (e.g. `2 + 3 = 5`), with an explanation, stars, coins, score and any new badges.
- **Pause, sound & accessibility** — `Esc` or the pause button pauses (and a gentle timer on levels 4–5 never ends the game), sound is **off by default**, touch targets are at least 44px, and `prefers-reduced-motion` is respected.\n- **Read-aloud fruit names** — with sound on, every fruit is named aloud as it falls (e.g. “apple”, “banana”) and each catch is counted with its fruit name (“one apple”, “two apples”, …), while wrong catches get a gentle spoken correction. Speech uses the device's built-in English voice, pauses when the game pauses, and stops when sound is turned off or you leave the game.
- **Separate progress** — Fruit Catcher Math saves under its own key, so it never overwrites Hanuman's stars, badges or levels. My Progress shows both games side by side.

### Saving progress

Everything is stored locally in the browser — no accounts, no ads, no tracking.

| LocalStorage key | Contents |
| --- | --- |
| `littlelearners.progress.v1` | Hanuman's Word Jump: unlocked levels, stars, coins, words, mistakes, rounds, achievements, streak, best scores, recent rounds |
| `littlelearners.progress.fruit-catcher-math.v1` | Fruit Catcher Math: unlocked levels, last mode/level, fruits, challenges, stars, coins, correct/wrong catches, per-mode challenge counts, achievements, streak, best scores, recent runs |
| `littlelearners.sound.v1` | Sound preference (`on` / `off`; **off by default**) |

Progress for both games can be cleared at any time from **My Progress → Reset progress** (with a confirmation step).

### Badges

**Hanuman's Word Jump**

1. **First Jump** — spell your first word
2. **Word Explorer** — spell 10 words
3. **Spelling Star** — spell 20 words
4. **River Champion** — finish a whole level
5. **Perfect Jumper** — finish a level without a single splash
6. **Coin Collector** — collect 100 coins
7. **Three-Day Streak** — play on three days in a row
8. **Word Master** — finish Level 5

**Fruit Catcher Math**

1. **First Catch** — catch your very first fruit
2. **Fruit Collector** — collect 25 fruits
3. **Counting Star** — complete 10 counting challenges
4. **Addition Hero** — complete 10 addition challenges
5. **Subtraction Expert** — complete 10 subtraction challenges
6. **Multiplication Master** — complete 10 multiplication challenges
7. **Perfect Basket** — finish a challenge without a wrong catch or a missed target fruit
8. **Fruit Garden Champion** — complete all five fruit-garden levels

## Project structure

```
src/
  App.jsx                 Routes, site layout, game route loader
  main.jsx                Entry; imports global + page styles
  components/             Header, Footer, GameCard, GameGrid, LevelCard, ProgressBar,
                          RewardPopup, RiverScene, LetterStone, HanumanCharacter, Confetti
  games/
    registry.js           Central game list built from each game's own config + upcoming cards
    progressHelpers.js    Shared streak growing and achievement stamping
    hanuman-word-jump/
      gameConfig.js       Name, metadata, route, levels, badges, progress adapter & card/progress views
      levels.js           Hanuman's 5 levels and star helpers
      achievements.js     Badges and unlock rules for Hanuman's Word Jump
      progress.js         Storage key, defaults, normaliser and progress actions
      ProgressSection.jsx Hanuman's section on My Progress
      CardArt.jsx         Hanuman's games-library card illustration
      HanumanWordJump.jsx Stage controller (start → levels → play → complete)
      GameStart.jsx       Start screen
      LevelSelection.jsx  Level cards + grown-up "Unlock all levels"
      Gameplay.jsx        Word panel, bridge, stones, hints, timer, pause, popup
      GameComplete.jsx    Celebration, stats, badges, next actions
      gameLogic.js        Pure game rules (rounds, stones, hints, scoring helpers)
      wordData.js         Word bank per level (word, emoji, meaning, hint)
      game.css / gameplay.css
    fruit-catcher-math/
      gameConfig.js       Name, metadata, route, modes, levels, badges, progress adapter & card/progress views
      achievements.js     Badges and unlock rules for Fruit Catcher Math
      progress.js         Separate storage key, defaults, normaliser and progress actions
      ProgressSection.jsx Fruit Catcher Math's section on My Progress
      CardArt.jsx         Fruit Catcher Math's games-library card illustration
      FruitCatcherMath.jsx Stage controller (start → modes → levels → play → complete)
      GameIntro.jsx       Start screen with fruit-garden art, mode picks & explanation
      ModeSelection.jsx   Four mode cards (Counting, Addition, Subtraction, Multiplication)
      LevelSelection.jsx  Shared level cards + grown-up "Unlock all levels"
      Gameplay.jsx        Fall loop (DOM + transform), basket controls, catching, hints, pause, celebration
      GameComplete.jsx    Celebration, stats, badges, unlock banner, next actions
      FruitGarden.jsx / Basket.jsx / Fruit.jsx  Decorative fruit-garden art
      fruitData.js        Fruits, modes and the five fruit-garden levels
      challengeData.js    Challenge pools per mode & level + run builder
      gameLogic.js        Pure gameplay rules (stars, coins, collision, spawning, helpers)
      fruit-catcher.css   All `fcm-` prefixed styles, responsive & reduced-motion rules
    upcoming/
      index.js            Coming-soon cards
      alphabetAdventure.js / multiplicationMaster.js / memoryMatch.js / vocabularyQuest.js
  hooks/
    useSound.jsx          Web Audio sound engine + provider
    useGameProgress.jsx   Registry-driven progress engine (one slice per game) + saves & reset
  pages/                  Home, Games, MyProgress, About, NotFound (all read from the registry)
  styles/                 variables.css, global.css, home.css, pages.css, progress.css, about.css, level-card.css
  utils/
    storage.js            Generic defensive LocalStorage helpers + sound preference key
    gameHelpers.js        Shared helpers (shuffle, dates, stars, bridge position, speech)
```

## Adding a new game

Every game owns its own folder: metadata, levels, badges, progress key/rules and My Progress section all live there. The shared pages never hard-code a game's name.

1. Create `src/games/<your-game>/` with your game component, then add a `gameConfig.js` that exports the game's metadata (id, name, emoji, category, description, route, accent…), a lazy `Component`, optional `CardArt` and `ProgressSection`, plus its `achievements`, `levels` and `progress` adapter.
2. In `src/games/<your-game>/progress.js`, give the game its own LocalStorage key and export `createDefault`, `normalize`, `load`, `save`, `clear`, `isFresh` and the action functions (`startSession`, `recordStep`, `completeRun`, `unlockAll`). Export them together as the game's `progress` object.
3. Add the game's config to `PLAYABLE_GAMES` in `src/games/registry.js`.
4. That's it — `/games/<game-id>` loads it through `GameRoute`, and the home page, games library, footer, My Progress section and Reset progress all pick it up automatically.

Coming-soon cards live in `src/games/upcoming/` and intentionally have no component, so their buttons never look clickable when they aren't.
