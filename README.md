# Little Learners — Play · Learn · Grow

A playful, responsive educational gaming platform for children (Nursery – Class 6), built with **React 18 + Vite**. Four games are fully playable — **Hanuman's Word Jump**, **🍎 Fruit Catcher Math**, **🪢 Tug of War: Mathematics** and **🧩 Emoji Word Mix** — and more are shown as "Coming Soon" cards, ready to be plugged in through the game registry.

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
| `/games/tug-of-war-mathematics` | 🪢 Tug of War: Mathematics (start → setup → play → winner) |
| `/games/emoji-word-mix` | 🧩 Emoji Word Mix (start → setup → play → complete) |
| `/progress` | My Progress — separate stats, levels, badges and recent runs for every game, plus reset |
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
- **Pause, sound & accessibility** — `Esc` or the pause button pauses (and a gentle timer on levels 4–5 never ends the game), sound is **off by default**, touch targets are at least 44px, and `prefers-reduced-motion` is respected.
- **Read-aloud fruit names** — with sound on, every fruit is named aloud as it falls (e.g. “apple”, “banana”) and each catch is counted with its fruit name (“one apple”, “two apples”, …), while wrong catches get a gentle spoken correction. Speech uses the device's built-in English voice, pauses when the game pauses, and stops when sound is turned off or you leave the game.
- **Separate progress** — Fruit Catcher Math saves under its own key, so it never overwrites Hanuman's stars, badges or levels. My Progress shows every game side by side.

### 🪢 Tug of War: Mathematics

Two teams, two players or a solo tug against the friendly Rope Monster, one rope and lots of happy maths practice. Blue Team plays on the left and Red Team plays on the right — every round both teams answer the same question and pull the rope towards their side with correct answers. In Single Player you take on the Rope Monster by yourself.

| Difficulty | Suggested class | Question range | Optional round timer |
| --- | --- | --- | --- |
| 🌱 Easy | Class 1 – 2 | Addition/subtraction up to 10, tables 1–5, simple whole-number division | 30 s |
| 🌿 Medium | Class 2 – 3 | Addition/subtraction up to 50, tables 1–10, simple division | 20 s |
| 🌳 Hard | Class 4 – 5 | Addition/subtraction up to 100, tables up to 12, larger division | 15 s |
| 🚀 Expert | Class 5 – 6 | Multi-step calculations, larger numbers and mixed operations | 10 s |

- **Setup** — choose Two Teams, Two Players or Single Player, edit the team names (or just your own name in Single Player), pick a difficulty, a category (Addition, Subtraction, Multiplication, Division or Mixed Mathematics), 5 / 10 / 15 rounds or Unlimited, and switch the optional round timer on or off. Friendly defaults let you start straight away.
- **Single Player mode** — a clean solo layout with just one player panel and the arena. You pull against the friendly **Rope Monster**: every correct answer pulls the rope 10% towards your side, while a wrong answer or time-out lets the Rope Monster pull it 10% the other way. Reach your side of the rope — or have the higher score when the rounds finish — to win. Solo matches are saved separately from Blue/Red team totals and never inflate them.
- **Three-column play** - Blue panel, live rope arena and Red panel. Both teams see the same shared question each round and a number pad (`0`–`9`, **Clear** and **Backspace**) — no multiple-choice options — type their own answer and tap **Submit Answer**. The first team to submit a correct answer wins the round at once: the rope pulls 10% towards them, their panel is highlighted as the round winner, and the next question appears automatically for both teams after a quick result flash — there is no waiting for the other team or the timer. A wrong answer locks that team for the round while the other team can still type and submit; submitted controls stay locked until the next question. Answers are limited to three digits and leading zeros are not stored.
- **Rope rules** - the rope starts at 50%. A correct winning answer pulls it 10% towards that team (Blue wins at 0%, Red wins at 100%). If neither team answers correctly (both wrong, or time runs out), the rope stays still. If all configured rounds finish first, the higher score wins; equal scores are a friendly draw.
- **Clear round feedback** - the arena moves smoothly, the characters react, and a message says exactly which team answered correctly first, how the rope moved and that the next question is coming. A wrong answer locks that team for the round without giving the answer away while the other team can still answer; when the round ends, the question itself fills in the correct answer (for example `8 × 7 = 56`) and, when no one was right, the banner says what the answer was. If both teams are wrong or time runs out, the same correct answer is shown on both panels before the next question. Only the team that won the round gets the highlighted panel and **Round winner!** badge while the other panel steps back. Correct/incorrect is never shown by colour alone (icons, labels and text are always included).
- **Optional timer** - switched on by default with a difficulty-based length (Easy 30 s, Medium 20 s, Hard 15 s, Expert 10 s) and can be turned off by a teacher during setup for a calm, no-rush game. When time runs out before a correct answer, any team that has not submitted is marked incorrect, the round is completed and the next question appears automatically.
- **Winner screen** — winning team or friendly draw, celebrating characters, confetti, final scoreboard, correct/incorrect answers, rounds completed, final rope position, any new badges and **Play Again**, **Change Difficulty** and **Back to Home**.
- **Sound & accessibility** — soft click, correct, incorrect, rope-pull, round and victory effects (sound is **off by default** with a master toggle), keyboard-friendly controls, large touch targets, clear labels, `How to Play` popup with six illustrated steps, and `prefers-reduced-motion` support.
- **Responsive, built for two players sharing one screen** — three columns on desktop; on tablets the arena sits on top with the two team panels side by side; on phones a compact arena sits above two side-by-side team panels (Blue left, Red right) so both players can see the shared question, number pad, typed answer and Submit button together without scrolling. Phones drop the redundant arena caption, default middle instruction banner, mode pill and panel hints during play so both Submit buttons stay on screen even after a wrong-answer lock-out — the waiting banner and result feedback still appear. Short phones (around 640–740 px tall) tighten spacing and keypad height further so Submit stays in view in every state, while landscape phones show the arena between the two panels. In Single Player the arena and one panel sit side by side on desktop, stack cleanly on phones, and the Rope Monster takes the place of the Red Team in the arena and on the result screen.
- **Separate progress** — Tug of War: Mathematics saves under its own key, never touching Hanuman's, Fruit Catcher Math's or Emoji Word Mix's data.

### 🧩 Emoji Word Mix

Two teams, two players or a solo player, one shared clue and a race to pick the right compound word. Every puzzle shows two emoji clues that mix into one word — like ☀️ + 🌸 = Sunflower or 🧈 + 🪰 = Butterfly.

| Puzzle level | Suggested class | Puzzles | Optional round timer |
| --- | --- | --- | --- |
| 🌈 Medium | Class 1 – 3 | 25 everyday compound words (Sunflower, Rainbow, Cupcake…) | 25 s |
| 🚀 Hard | Class 3 – 5 | 25 longer, trickier words (Thunderstorm, Skyscraper, Strawberry…) | 20 s |
| 🎲 Mixed | Class 1 – 5 | All 50 puzzles, alternating Medium and Hard | 22 s |

- **Setup** — choose Two Teams, Two Players or Single Player, edit both names (or just your own name in Single Player), pick a puzzle level (Medium, Hard or Mixed), 5 / 8 / 10 / 12 puzzles and switch the optional round timer on or off. Friendly defaults let you start straight away. A fresh set of puzzles is picked every match without repeats.
- **Single Player mode** — a clean solo layout with one centered player panel beside the clue stage. Every puzzle is yours: pick a word and tap **Submit Answer** to close the round at once. A correct pick scores a point, a wrong pick or time-out reveals the answer and counts as a gentle miss, and the match counts as a solo win when you get at least 70% of the puzzles right. Solo matches are tracked separately from Blue/Red team totals.
- **Shared puzzle, fair choices** — each round both sides get the same emoji clue. Both panels show the same four word choices, shuffled into a different order per side. Tap a word (or use Tab + Enter/Space) to select it, then tap **Submit Answer**; options stay locked once submitted.
- **First correct word wins** — the first team to submit the correct word wins the round instantly (+1 point), gets a **Round winner!** badge and panel highlight, and the next puzzle appears automatically after a quick result flash. There is no waiting for the other team or the timer.
- **Wrong picks stay hidden** — a wrong submission locks only that team with a gentle "not quite" hint while the other team can still pick the right word and win the round. The answer is never revealed early: the solved word fills in on the clue stage only when the round ends (a correct pick, both wrong, or time runs out). Both-wrong and time-out results show the answer and split it into its two word parts (for example **Sun** + **flower**), then auto-advance.
- **Optional timer** — on by default with a level-based length (Medium 25 s, Hard 20 s, Mixed 22 s); turn it off in setup for a calm, no-rush game. Time-outs resolve the round with a clear status for each side.
- **Celebration screen** — winner or friendly draw, confetti, final scoreboard, quick stats, a "Words from this mix" review of every clue and answer, any new badges, plus **Play Again**, **Change Setup** and **Back to Home**.
- **Sound & accessibility** — sound is **off by default**; with sound on, the correct word is read aloud when a round ends and **Hear it** repeats it. Speech stops when sound is turned off, the round changes or you leave the game. Clear labels, large tap targets, visible focus rings, keyboard-friendly controls, text/icon feedback (never colour alone), and `prefers-reduced-motion` support.
- **Responsive, built for two players sharing one screen** — three columns on desktop (Blue panel, clue stage, Red panel); on tablets and phones the clue stage sits above two side-by-side team panels so both players can see the shared clues, options and Submit buttons together. Phone layouts tighten spacing so the key controls stay in the first viewport on small screens. In Single Player the clue stage and one panel sit side by side on desktop and stack on phones.
- **Separate progress** — Emoji Word Mix saves under its own key, never touching Hanuman's, Fruit Catcher Math's or Tug of War's data.

### Saving progress

Everything is stored locally in the browser — no accounts, no ads, no tracking.

| LocalStorage key | Contents |
| --- | --- |
| `littlelearners.progress.v1` | Hanuman's Word Jump: unlocked levels, stars, coins, words, mistakes, rounds, achievements, streak, best scores, recent rounds |
| `littlelearners.progress.fruit-catcher-math.v1` | Fruit Catcher Math: unlocked levels, last mode/level, fruits, challenges, stars, coins, correct/wrong catches, per-mode challenge counts, achievements, streak, best scores, recent runs |
| `littlelearners.progress.tug-of-war-mathematics.v1` | Tug of War: Mathematics: last setup, matches played, Blue/Red/draw totals, solo matches/wins, correct/wrong answers, rounds, perfect rounds, rope wins, expert wins, best scores, per-difficulty counts, achievements, recent matches |
| `littlelearners.progress.emoji-word-mix.v1` | Emoji Word Mix: last mode/puzzle level, matches played, Blue/Red/draw totals, solo matches/wins, correct/wrong words, rounds, perfect rounds, Hard wins, best score, per-level counts, achievements, recent matches |
| `littlelearners.sound.v1` | Sound preference (`on` / `off`; **off by default**) |

Progress for every game can be cleared at any time from **My Progress → Reset progress** (with a confirmation step).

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

**Tug of War: Mathematics**

1. **First Tug** — finish your first match
2. **Winning Pull** — win a match with either team, as a pair or solo
3. **Perfect Round** - win a round by submitting the correct answer first
4. **Rope Master** — win a match by pulling the rope to the winning boundary
5. **Math Star** — answer 25 questions correctly in total
6. **Expert Champion** — win a match on Expert difficulty
7. **Friendly Draw** — finish a match in a friendly draw
8. **Tug Regular** — finish 5 matches

**Emoji Word Mix**

1. **First Mix** — finish your first Emoji Word Mix match
2. **Winning Mix** — win a match with a team, as a pair or solo
3. **Perfect Pick** — win a round by choosing the right word first
4. **Word Wizard** — choose 25 correct words in total
5. **Hard Mix Champion** — win a match on Hard difficulty
6. **Friendly Mix** — finish a match in a friendly draw
7. **Quick Mixer** — score 5 or more points in one match
8. **Word Mix Regular** — finish 5 matches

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
    tug-of-war-mathematics/
      gameConfig.js       Name, metadata, route, modes, difficulties, categories, badges, progress adapter & card/progress views
      gameData.js         Modes, difficulties (timer defaults), categories and round options
      achievements.js     Badges and unlock rules for Tug of War: Mathematics
      progress.js         Separate storage key, defaults, normaliser and progress actions
      ProgressSection.jsx Tug of War: Mathematics's section on My Progress
      TugCardArt.jsx      Games-library card illustration
      TugOfWarMath.jsx    Stage controller (home → setup → play → complete)
      TugTopBar.jsx       Top bar (title, sound toggle, All games back link)
      TugStartScreen.jsx  Start screen with arena illustration and How to Play
      TugSetupScreen.jsx  Mode, team names, difficulty, category, rounds and timer
      TugGameplay.jsx     First-correct round flow, auto-advance, timer & scoring
      TugTeamPanel.jsx    One team's score, question, number pad and Submit Answer
      TugArena.jsx / TugCharacter.jsx / TugMonster.jsx  Rope arena, team characters and Rope Monster animations
      TugCompleteScreen.jsx Winner/draw screen, stats, badges, confetti & next actions
      HowToPlayModal.jsx  Six-step illustrated rules popup
      mathEngine.js       Pure question generator per difficulty/category (no repeats, whole-number answers)
      gameLogic.js        Pure rope movement, direction and winner rules
      tug-of-war.css      All `tow-` prefixed styles, responsive & reduced-motion rules
    emoji-word-mix/
      gameConfig.js       Name, metadata, route, modes, difficulties, badges, progress adapter & card/progress views
      gameData.js         Modes (Two Teams / Two Players / Single Player), puzzle levels, timer defaults and round options
      puzzles.js          All 50 emoji compound-word puzzles (25 Medium, 25 Hard) with word parts
      gameLogic.js        Pure rules: seeded shuffles, distractor choices, match deck, winner helpers
      achievements.js     Badges and unlock rules for Emoji Word Mix
      progress.js         Separate storage key, defaults, normaliser and progress actions
      ProgressSection.jsx Emoji Word Mix's section on My Progress
      MixCardArt.jsx      Games-library card illustration
      EmojiWordMix.jsx    Stage controller (home → setup → play → complete)
      MixTopBar.jsx       Top bar (title, sound toggle, All games back link)
      MixStartScreen.jsx  Start screen with emoji-mix illustration and How to Play
      MixSetupScreen.jsx  Mode, names, puzzle level, number of puzzles and timer
      MixGameplay.jsx     Shared-puzzle round flow, first-correct scoring, timer, auto-advance & speech
      MixStage.jsx        Shared emoji clue stage with split-word answer reveal
      MixTeamPanel.jsx    One side's score, four word choices, Submit Answer and feedback hint
      MixCompleteScreen.jsx Winner/draw screen, word review, stats, badges, confetti & next actions
      HowToPlayModal.jsx  Six-step illustrated rules popup
      emoji-word-mix.css  All `ew-` prefixed styles, responsive & reduced-motion rules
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
2. In `src/games/<your-game>/progress.js`, give the game its own LocalStorage key and export `createDefault`, `normalize`, `load`, `save`, `clear`, `isFresh` and action functions (for example `startMatch`, `recordMatch`, or Hanuman's `startSession`, `recordStep`, `completeRun`, `unlockAll`). Export them together as the game's `progress` object. New games can use `useGameProgress()`'s generic `gameProgress[gameId]` and `runAction(gameId, actionName, ...args)` — no shared-hook changes needed.
3. Add the game's config to `PLAYABLE_GAMES` in `src/games/registry.js`.
4. That's it — `/games/<game-id>` loads it through `GameRoute`, and the home page, games library, footer, My Progress section and Reset progress all pick it up automatically.

Coming-soon cards live in `src/games/upcoming/` and intentionally have no component, so their buttons never look clickable when they aren't.
