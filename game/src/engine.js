// Duel engine for Starfall Duels: turns, energy, combat, keywords, win checks.
// Pure state machine — rendering and AI live in their own modules.
import { cardByName } from './data-cards.js';
let uid = 1;
export function makeRng(seed) {
  let s = (seed >>> 0) || 123456789;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function shuffle(list, rng) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export function newMinion(card) {
  return { uid: uid++, card, atk: card.atk, hp: card.hp, maxHp: card.hp,
    ready: card.keyword === 'swift', shield: card.keyword === 'shield', frozen: false, justPlayed: true };
}
export function newDuel(opts) {
  const rng = makeRng(opts.seed || (Date.now() % 2147483647));
  const side = (deckNames, hp, name, face) => ({
    name, face, hp, maxHp: hp, energy: 0, maxEnergy: 0, fatigue: 0,
    deck: shuffle(deckNames.map(cardByName), rng), hand: [], board: [], discard: [],
  });
  const duel = {
    rng, turn: 1, active: 'player', over: null, log: [], mode: opts.mode || 'quick',
    opponent: opts.opponent || null, puzzle: opts.puzzle || null,
    player: side(opts.playerDeck, opts.playerHp || 30, 'You', '★'),
    enemy: side(opts.enemyDeck, opts.enemyHp || 30, opts.enemyName || 'Rival', opts.enemyFace || '☾'),
    stats: { played: 0, guardsKilled: 0, venomKills: 0, shieldHits: 0, swiftLethal: false, maxBoard: 0 },
  };
  drawCards(duel, duel.player, 3); drawCards(duel, duel.enemy, 4);
  startTurn(duel, 'player');
  logLine(duel, 'The duel begins. ' + duel.enemy.name + ' glares across the starlit table.');
  return duel;
}
export function logLine(duel, text) { duel.log.unshift(text); duel.log = duel.log.slice(0, 7); }
export function drawCards(duel, side, n) {
  for (let i = 0; i < n; i++) {
    if (side.deck.length === 0) { side.fatigue++; side.hp -= side.fatigue; logLine(duel, side.name + ' is out of cards! Fatigue ' + side.fatigue + '.'); }
    else if (side.hand.length < 10) side.hand.push(side.deck.pop());
  }
}
export function startTurn(duel, who) {
  duel.active = who;
  const side = duel[who];
  side.maxEnergy = Math.min(10, side.maxEnergy + 1);
  side.energy = side.maxEnergy;
  for (const m of side.board) { m.justPlayed = false; if (m.frozen) { m.frozen = false; m.ready = false; } else m.ready = true; }
  if (!(duel.turn === 1 && who === 'player')) drawCards(duel, side, 1);
  checkOver(duel);
}
export function endTurn(duel) {
  if (duel.over) return;
  if (duel.active === 'enemy') duel.turn++;
  startTurn(duel, duel.active === 'player' ? 'enemy' : 'player');
}
export function canPlay(duel, side, card) {
  return !duel.over && side.energy >= card.cost && side.board.length < 5;
}
export function playCard(duel, who, handIndex) {
  const side = duel[who], foe = duel[who === 'player' ? 'enemy' : 'player'];
  const card = side.hand[handIndex];
  if (!card || !canPlay(duel, side, card)) return null;
  side.hand.splice(handIndex, 1); side.energy -= card.cost;
  const m = newMinion(card); side.board.push(m);
  if (who === 'player') { duel.stats.played++; duel.stats.maxBoard = Math.max(duel.stats.maxBoard, side.board.length); }
  logLine(duel, side.name + ' plays ' + card.name + ' (' + card.atk + '/' + card.hp + ').');
  applyArrival(duel, who, m);
  checkOver(duel);
  return m;
}
function applyArrival(duel, who, m) {
  const side = duel[who], foe = duel[who === 'player' ? 'enemy' : 'player'];
  const kw = m.card.keyword;
  if (kw === 'blast2') damageHero(duel, foe, 2);
  else if (kw === 'blast3') damageHero(duel, foe, 3);
  else if (kw === 'mend4') side.hp = Math.min(side.maxHp, side.hp + 4);
  else if (kw === 'mend8') side.hp = Math.min(side.maxHp, side.hp + 8);
  else if (kw === 'draw1') drawCards(duel, side, 1);
  else if (kw === 'draw2') drawCards(duel, side, 2);
  else if (kw === 'rally') for (const o of side.board) if (o !== m) o.atk += 1;
  else if (kw === 'echo') side.energy = Math.min(10, side.energy + 2);
  else if (kw === 'frost' && foe.board.length) {
    const target = [...foe.board].sort((a, b) => b.atk - a.atk)[0];
    target.frozen = true; target.ready = false;
    logLine(duel, target.card.name + ' is frozen solid!');
  }
}
export function damageHero(duel, side, n) { side.hp -= n; logLine(duel, side.name + ' takes ' + n + ' damage.'); }
export function guardsOf(side) { return side.board.filter((m) => m.card.keyword === 'guard'); }
export function legalTargets(duel, who) {
  const foe = duel[who === 'player' ? 'enemy' : 'player'];
  const guards = guardsOf(foe);
  return guards.length ? guards.map((m) => m.uid) : [...foe.board.map((m) => m.uid), 'hero'];
}
export function attack(duel, who, attackerUid, targetUid) {
  const side = duel[who], foe = duel[who === 'player' ? 'enemy' : 'player'];
  const atk = side.board.find((m) => m.uid === attackerUid);
  if (!atk || !atk.ready || duel.over) return false;
  if (!legalTargets(duel, who).includes(targetUid)) return false;
  atk.ready = false;
  if (targetUid === 'hero') {
    damageHero(duel, foe, atk.atk);
    if (who === 'player' && foe.hp <= 0 && atk.card.keyword === 'swift') duel.stats.swiftLethal = true;
    logLine(duel, atk.card.name + ' strikes ' + foe.name + ' for ' + atk.atk + '!');
  } else {
    const def = foe.board.find((m) => m.uid === targetUid);
    logLine(duel, atk.card.name + ' attacks ' + def.card.name + '.');
    damageMinion(duel, who, foe, def, atk.atk, atk);
    damageMinion(duel, who === 'player' ? 'enemy' : 'player', side, atk, def.atk, def);
    sweepDead(duel);
  }
  checkOver(duel);
  return true;
}
function damageMinion(duel, attackerWho, ownerSide, m, n, source) {
  if (n <= 0) return;
  if (m.shield) { m.shield = false; if (ownerSide === duel.player) duel.stats.shieldHits++; logLine(duel, m.card.name + '\'s Shield absorbs the hit!'); return; }
  m.hp -= n;
  if (source && source.card.keyword === 'venom' && m.hp > 0) { m.hp = 0; if (attackerWho === 'player') duel.stats.venomKills++; }
}
function sweepDead(duel) {
  for (const who of ['player', 'enemy']) {
    const side = duel[who];
    for (const m of side.board.filter((x) => x.hp <= 0)) {
      logLine(duel, m.card.name + ' shatters into stardust.');
      if (who === 'enemy' && m.card.keyword === 'guard') duel.stats.guardsKilled++;
      side.discard.push(m.card);
    }
    side.board = side.board.filter((x) => x.hp > 0);
  }
}
export function checkOver(duel) {
  if (duel.over) return duel.over;
  if (duel.enemy.hp <= 0) duel.over = 'player';
  else if (duel.player.hp <= 0) duel.over = 'enemy';
  if (duel.over) logLine(duel, duel.over === 'player' ? 'Victory! The stars align for you.' : 'Defeat. The table goes dark.');
  return duel.over;
}
export function setupPuzzleDuel(puzzle, playerDeck) {
  const duel = newDuel({ mode: 'puzzle', puzzle, playerDeck, enemyDeck: playerDeck, enemyHp: puzzle.enemyHp, enemyName: 'Trial Keeper', enemyFace: '✦', seed: 777 });
  duel.player.hand = puzzle.hand.map(cardByName);
  duel.player.board = puzzle.board.map((n) => { const m = newMinion(cardByName(n)); m.ready = true; m.justPlayed = false; return m; });
  duel.enemy.board = puzzle.enemyBoard.map((n) => { const m = newMinion(cardByName(n)); m.ready = false; m.justPlayed = false; return m; });
  duel.player.energy = puzzle.energy; duel.player.maxEnergy = puzzle.energy;
  duel.log = ['Puzzle: ' + puzzle.goal, 'Hint: ' + puzzle.hint];
  return duel;
}
