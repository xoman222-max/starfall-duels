# starfall-duels

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/xoman222-max/starfall-duels/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/xoman222-max/starfall-duels/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Starfall Duels** — a complete original card game for desktop Chrome:
**72 cards in 5 suits, a 12-rival campaign, 8 puzzle trials, an endless
tower, deck building and 24 achievements.** Command Ember ◆, Tide ●,
Grove ▲, Starburst ★ and Void ☾ — every suit told apart by colour *and*
shape — and reduce the enemy hero from 30 Health to zero.

## How to play

- **Energy** grows by one crystal each turn and refills; a card's cost is
  the gold gem in its corner. Click a card in hand (or press `1`–`9`) to
  play it, up to five minions per side.
- **Attack:** click a ready minion (green glow), then an enemy minion or
  the enemy hero. `E` ends the turn, `Esc` deselects, `M` mutes.
- **Keywords:** Guard (must be attacked first), Swift (attacks at once),
  Shield (ignores one hit), Venom (destroys what it damages), and Arrival
  effects — Blast, Mend, Draw, Rally, Frost and Echo — that fire when a
  card lands, so sequencing a hand is the game.

## What's inside

- **Campaign:** 12 named rivals from Pip the Spark to THE HOLLOW KING,
  hero health 22→42, AI tiers Novice → Adept → Veteran → Starlord
  (random plays, greedy curve, good trades, lethal hunting).
- **Quick Duel** and **Endless Tower** (one duel per floor, ever stronger).
- **8 Puzzle Trials:** one-turn lethal brain-teasers with hints.
- **72-card pool** (Common/Rare/Epic/Legendary), 4 preset 20-card decks,
  a custom deck builder, Star Packs to complete the collection.
- **Progression:** duelist levels, XP, gold, 24 achievements, career
  stats, a 6-step tutorial, settings, WebAudio synth sound effects, and
  progress saved in `localStorage`. No network requests, no libraries.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` through any static file server. The entry
program hands the game in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Source layout: `game/src/data-cards.js` (the 72 cards and decks),
`data-opponents.js` (12 rivals, 8 puzzles, 24 achievements, tutorial),
`engine.js` (turns, combat, keywords), `ai.js` (four AI tiers),
`render.js` (every screen), `state.js` (save/progression), `audio.js`
(synth SFX), `main.js` (routing and input), `shots.js` (screenshot scenes).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
