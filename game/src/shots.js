// Deterministic showcase scenes for the maker's screenshots (?shot=...).
// Each is a real render of the game's own screens with a seeded mid-duel
// board: both hands, both boards, readable costs/attack/health, hero totals.
import { cardByName, PRESET_DECKS } from './data-cards.js';
import { OPPONENTS } from './data-opponents.js';
import { newDuel, newMinion } from './engine.js';
function showcaseDuel() {
  const o = OPPONENTS[10]; // Aurora, Star Queen
  const duel = newDuel({ mode: 'campaign', opponent: o, seed: 20261218,
    playerDeck: PRESET_DECKS[3].cards, enemyDeck: PRESET_DECKS[3].cards,
    enemyHp: 38, enemyName: o.name, enemyFace: o.face });
  const put = (side, name, ready) => { const m = newMinion(cardByName(name)); m.ready = ready; m.justPlayed = false; side.board.push(m); return m; };
  duel.turn = 7; duel.active = 'player';
  duel.enemy.hp = 21; duel.player.hp = 24;
  duel.enemy.board = []; duel.player.board = [];
  put(duel.enemy, 'Constellation Guard', false);
  put(duel.enemy, 'Solar Griffin', false);
  const hurt = put(duel.enemy, 'Umbral Knight', false); hurt.hp = 3;
  put(duel.player, 'Dawn Paladin', true);
  put(duel.player, 'Comet Rider', true);
  put(duel.player, 'Gilded Golem', true);
  duel.player.hand = ['Nova Archmage', 'Eventide Reaper', 'Star Squire', 'Meteor Pup', 'Aurora Queen'].map(cardByName);
  duel.enemy.hand = PRESET_DECKS[3].cards.slice(0, 4).map(cardByName);
  duel.player.energy = 7; duel.player.maxEnergy = 7;
  duel.enemy.energy = 0; duel.enemy.maxEnergy = 7;
  duel.log = ['Comet Rider strikes Aurora, Star Queen for 4!',
    'Your Dawn Paladin\'s Shield absorbs the hit. Guard up, energy 7 — your move.'];
  return duel;
}
export function shotState(shot, save) {
  const richSave = { ...save, level: 8, xp: 240, gold: 640, beaten: 9,
    puzzlesSolved: [0, 1, 2, 3, 4, 5], towerBest: 7,
    achievements: Array.from({ length: 15 }, (_, i) => i),
    stats: { duels: 41, wins: 29, guards: 18, venom: 6, shield: 7 } };
  if (shot === 'title') return { save: richSave, screen: 'title', duel: null, ui: {}, result: null, context: null };
  const duel = showcaseDuel();
  const ui = { label: 'CAMPAIGN 11/12 vs AURORA, STAR QUEEN', enemySub: 'Sovereign of Dawn · AI Starlord',
    deckName: 'Star & Void', level: 8, selected: duel.player.board[1].uid, targets: [] };
  if (shot === 'battle') return { save: richSave, screen: 'battle', duel, ui, result: null, context: null };
  if (shot === 'victory') {
    duel.enemy.hp = 0; duel.over = 'player'; duel.stats.played = 14;
    return { save: richSave, screen: 'result', duel, ui,
      result: { won: true, gold: 210, xp: 160, leveled: true, fresh: ['Halfway Hero'], quote: OPPONENTS[10].lose }, context: null };
  }
  if (shot === 'defeat') {
    duel.player.hp = 0; duel.enemy.hp = 9; duel.over = 'enemy'; duel.stats.played = 11;
    return { save: richSave, screen: 'result', duel, ui,
      result: { won: false, gold: 10, xp: 15, leveled: false, fresh: [], quote: '' }, context: null };
  }
  return null;
}
