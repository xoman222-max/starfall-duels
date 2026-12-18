// Starfall Duels app shell: screen routing, duel flow, input (mouse +
// keyboard), rewards and persistence. Engine/AI/render live in siblings.
import { PRESET_DECKS, CARDS } from './data-cards.js';
import { OPPONENTS, PUZZLES } from './data-opponents.js';
import { newDuel, playCard, attack, endTurn, legalTargets, setupPuzzleDuel, checkOver } from './engine.js';
import { aiTakeTurn, AI_TIER_NAMES } from './ai.js';
import { loadSave, storeSave, grantRewards, currentDeckNames, checkAchievements, openStarPack, defaultSave } from './state.js';
import * as R from './render.js';
import { sfx, setMuted } from './audio.js';
import { shotState } from './shots.js';

const app = document.getElementById('app');
let save = loadSave();
let screen = 'title', filter = 'all', tutStep = 0;
let duel = null, ui = { selected: null, targets: [], label: '', enemySub: '', deckName: '', level: 1, toast: '' };
let duelContext = null, result = null, busy = false;
setMuted(!save.settings.sound);

function render() {
  let body = '';
  if (screen === 'title') body = R.titleScreen(save);
  else if (screen === 'campaign') body = R.campaignScreen(save);
  else if (screen === 'puzzle') body = R.puzzleScreen(save);
  else if (screen === 'collection') body = R.collectionScreen(save, filter);
  else if (screen === 'tower') body = R.towerScreen(save);
  else if (screen === 'achievements') body = R.achievementsScreen(save);
  else if (screen === 'tutorial') body = R.tutorialScreen(tutStep);
  else if (screen === 'settings') body = R.settingsScreen(save);
  else if (screen === 'battle' && duel) body = R.battleScreen(duel, ui);
  else if (screen === 'result' && duel && result) body = R.resultScreen(duel, result);
  app.innerHTML = R.topBar(save, screen) + body;
}
function toast(msg) { ui.toast = msg; render(); setTimeout(() => { ui.toast = ''; if (screen === 'battle') render(); }, 2400); }
function deckLabel() { return save.deckIndex === 4 ? 'My Custom Deck' : PRESET_DECKS[save.deckIndex].name; }

function startDuel(context) {
  duelContext = context; result = null; ui.selected = null; ui.targets = [];
  const myDeck = currentDeckNames(save);
  if (context.kind === 'puzzle') {
    const p = PUZZLES[context.index];
    duel = setupPuzzleDuel(p, myDeck);
    ui.label = 'PUZZLE TRIAL ' + (context.index + 1) + ' · ' + p.name.toUpperCase();
    ui.enemySub = 'Trial Keeper · solve it this turn';
  } else {
    const o = context.opponent;
    duel = newDuel({ mode: context.kind, opponent: o, playerDeck: myDeck,
      enemyDeck: PRESET_DECKS[o.deck].cards, enemyHp: o.hp, enemyName: o.name, enemyFace: o.face,
      seed: context.seed });
    ui.label = context.label;
    ui.enemySub = o.title + ' · AI ' + AI_TIER_NAMES[o.tier];
    setTimeout(() => toast('“' + o.taunt + '” — ' + o.name), 350);
  }
  ui.deckName = deckLabel(); ui.level = save.level;
  screen = 'battle'; sfx.draw(); render();
}
function finishDuel() {
  const won = duel.over === 'player';
  const ctx = duelContext || { kind: 'quick' };
  let gold = won ? 30 : 10, xp = won ? 40 : 15;
  if (ctx.kind === 'campaign' && won) {
    gold = ctx.opponent.gold; xp = 60 + ctx.index * 10;
    if (ctx.index === save.beaten) save.beaten = Math.min(12, save.beaten + 1);
  }
  if (ctx.kind === 'puzzle' && won) { gold = 60; xp = 50; if (!save.puzzlesSolved.includes(ctx.index)) save.puzzlesSolved.push(ctx.index); }
  if (ctx.kind === 'tower') {
    if (won) { gold = 25 + ctx.floor * 10; xp = 45; save.towerBest = Math.max(save.towerBest, ctx.floor); }
  }
  save.stats.duels++; if (won) save.stats.wins++;
  save.stats.guards += duel.stats.guardsKilled;
  save.stats.venom += duel.stats.venomKills;
  save.stats.shield += duel.stats.shieldHits;
  const leveled = grantRewards(save, { gold, xp });
  const fresh = checkAchievements(save, duel);
  storeSave(save);
  result = { won, gold, xp, leveled, fresh, quote: ctx.opponent ? ctx.opponent.lose : '' };
  if (won) { sfx.win(); sfx.coin(); } else sfx.lose();
  setTimeout(() => { screen = 'result'; render(); }, 900);
}
function afterPlayerAction() {
  ui.selected = null; ui.targets = [];
  if (checkOver(duel)) { render(); finishDuel(); return; }
  render();
}
function enemyTurn() {
  if (!duel || duel.over || busy) return;
  busy = true; render();
  const tier = duelContext && duelContext.opponent ? duelContext.opponent.tier : 2;
  setTimeout(() => {
    aiTakeTurn(duel, tier);
    sfx.attack();
    if (checkOver(duel)) { busy = false; render(); finishDuel(); return; }
    endTurn(duel); busy = false; sfx.draw(); render();
    if (duelContext && duelContext.kind === 'puzzle') toast('The trial resets — try another line!');
  }, save.settings.animations ? 750 : 60);
}
function doPlayCard(i) {
  if (!duel || duel.active !== 'player' || busy) return;
  const card = duel.player.hand[i];
  if (!card) return;
  if (card.cost > duel.player.energy) { toast('Not enough Energy for ' + card.name + ' (cost ' + card.cost + ').'); return; }
  if (duel.player.board.length >= 5) { toast('Your side of the table is full (5 minions).'); return; }
  if (playCard(duel, 'player', i)) { sfx.play(); afterPlayerAction(); }
}
function doSelectMinion(uid) {
  if (!duel || duel.active !== 'player' || busy) return;
  const m = duel.player.board.find((x) => x.uid === Number(uid));
  if (!m) return;
  if (!m.ready) { toast(m.card.name + ' cannot attack yet' + (m.frozen ? ' — it is frozen!' : ' — it just arrived.')); return; }
  if (m.atk <= 0) { toast(m.card.name + ' has 0 Attack.'); return; }
  ui.selected = ui.selected === m.uid ? null : m.uid;
  ui.targets = ui.selected ? legalTargets(duel, 'player') : [];
  sfx.click(); render();
  if (ui.selected) toast('Choose a target for ' + m.card.name + ' (⚔ ' + m.atk + ').');
}
function doAttack(target) {
  if (!duel || ui.selected == null || busy) return;
  if (attack(duel, 'player', ui.selected, target)) { sfx.hit(); afterPlayerAction(); }
  else toast('That target is protected — attack the Guard first!');
}

const actions = {
  goto: (arg) => { screen = arg; sfx.click(); render(); },
  quick: () => {
    const o = OPPONENTS[Math.min(save.beaten, 11)];
    startDuel({ kind: 'quick', opponent: o, label: 'QUICK DUEL vs ' + o.name.toUpperCase() });
  },
  campaign: (arg) => {
    const i = Number(arg);
    startDuel({ kind: 'campaign', index: i, opponent: OPPONENTS[i], label: 'CAMPAIGN ' + (i + 1) + '/12 vs ' + OPPONENTS[i].name.toUpperCase() });
  },
  puzzle: (arg) => startDuel({ kind: 'puzzle', index: Number(arg) }),
  tower: () => {
    const floor = save.towerBest + 1;
    const base = OPPONENTS[Math.min(11, Math.floor((floor - 1) / 2))];
    const o = { ...base, name: base.name + ' · Floor ' + floor, hp: base.hp + floor * 2, tier: Math.min(4, 1 + Math.floor(floor / 3)) };
    startDuel({ kind: 'tower', floor, opponent: o, label: 'ENDLESS TOWER · FLOOR ' + floor });
  },
  rematch: () => { if (duelContext) startDuel(duelContext); },
  concede: () => { if (duel && !duel.over) { duel.player.hp = 0; checkOver(duel); render(); finishDuel(); } },
  'play-card': (arg) => doPlayCard(Number(arg)),
  'select-minion': (arg) => doSelectMinion(arg),
  'attack-minion': (arg) => doAttack(Number(arg)),
  'attack-hero': () => doAttack('hero'),
  'end-turn': () => {
    if (!duel || duel.active !== 'player' || busy || duel.over) return;
    ui.selected = null; ui.targets = [];
    if (duelContext && duelContext.kind === 'puzzle') {
      toast('Out of moves — the trial resets. ' + PUZZLES[duelContext.index].hint);
      setTimeout(() => startDuel(duelContext), 1100); render(); return;
    }
    endTurn(duel); sfx.click(); enemyTurn();
  },
  deck: (arg) => { save.deckIndex = Number(arg); storeSave(save); sfx.click(); render(); },
  filter: (arg) => { filter = arg; render(); },
  'toggle-card': (arg) => {
    const copies = save.customDeck.filter((n) => n === arg).length;
    if (copies >= 2) save.customDeck = save.customDeck.filter((n) => n !== arg);
    else if (save.customDeck.length < 20) save.customDeck.push(arg);
    else { toast('Custom deck is full (20 cards).'); return; }
    checkAchievements(save, null); storeSave(save); sfx.click(); render();
  },
  pack: () => {
    const pulled = openStarPack(save, Math.random);
    if (!pulled) { toast('A Star Pack costs 100 gold — win duels to earn more.'); return; }
    checkAchievements(save, null); storeSave(save); sfx.coin();
    toast('Star Pack: ' + pulled.join(', ')); render();
  },
  tut: (arg) => { tutStep = Math.max(0, Math.min(5, tutStep + Number(arg))); sfx.click(); render(); },
  'toggle-sound': () => { save.settings.sound = !save.settings.sound; setMuted(!save.settings.sound); storeSave(save); render(); },
  'toggle-anim': () => { save.settings.animations = !save.settings.animations; storeSave(save); render(); },
  'reset-save': () => { save = defaultSave(); storeSave(save); screen = 'title'; render(); },
};
app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const fn = actions[el.dataset.action];
  if (fn) fn(el.dataset.arg);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { ui.selected = null; ui.targets = []; screen = screen === 'battle' ? 'battle' : 'title'; render(); }
  else if (e.key === 'm' || e.key === 'M') actions['toggle-sound']();
  else if (screen === 'battle' && (e.key === 'e' || e.key === 'E')) actions['end-turn']();
  else if (screen === 'battle' && /^[1-9]$/.test(e.key)) doPlayCard(Number(e.key) - 1);
  else if (screen === 'tutorial' && e.key === 'Enter') actions.tut('1');
  else if (screen === 'title' && e.key === 'Enter') actions.quick();
});

// Screenshot states (?shot=battle|title|victory|defeat) render a fixed,
// seeded scene so the maker's screenshots are real renders of this code.
const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  const s = shotState(shot, save);
  if (s) { save = s.save; screen = s.screen; duel = s.duel; ui = { ...ui, ...s.ui }; result = s.result; duelContext = s.context; }
}
render();
export { CARDS };
