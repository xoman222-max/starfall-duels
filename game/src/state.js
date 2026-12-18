// Persistent progress for Starfall Duels: level, gold, collection,
// campaign/puzzle/tower progress, achievements, stats and settings.
import { CARDS, PRESET_DECKS } from './data-cards.js';
import { ACHIEVEMENTS } from './data-opponents.js';
const KEY = 'starfall-duels-v1';
export function defaultSave() {
  const owned = new Set();
  PRESET_DECKS.forEach((d) => d.cards.forEach((n) => owned.add(n)));
  return { level: 1, xp: 0, gold: 250, owned: [...owned], customDeck: [], deckIndex: 0,
    beaten: 0, puzzlesSolved: [], towerBest: 0, achievements: [],
    stats: { duels: 0, wins: 0, guards: 0, venom: 0, shield: 0 },
    settings: { sound: true, animations: true } };
}
export function loadSave() {
  try { const raw = localStorage.getItem(KEY); if (raw) return { ...defaultSave(), ...JSON.parse(raw) }; }
  catch { /* private mode: play unsaved */ }
  return defaultSave();
}
export function storeSave(save) { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* ignore */ } }
export function xpForLevel(level) { return 100 + (level - 1) * 60; }
export function grantRewards(save, { gold = 0, xp = 0 }) {
  save.gold += gold; save.xp += xp;
  let leveled = false;
  while (save.xp >= xpForLevel(save.level)) { save.xp -= xpForLevel(save.level); save.level++; leveled = true; }
  return leveled;
}
export function currentDeckNames(save) {
  if (save.deckIndex === 4 && save.customDeck.length === 20) return save.customDeck;
  return PRESET_DECKS[save.deckIndex % 4].cards;
}
export function checkAchievements(save, duel) {
  const fresh = [];
  const has = (i) => save.achievements.includes(i);
  const give = (i, cond) => { if (cond && !has(i)) { save.achievements.push(i); fresh.push(ACHIEVEMENTS[i][0]); } };
  give(0, save.stats.wins >= 1); give(1, save.beaten >= 4); give(2, save.beaten >= 6);
  give(3, save.beaten >= 12); give(4, save.beaten >= 12);
  give(5, save.puzzlesSolved.length >= 1); give(6, save.puzzlesSolved.length >= 8);
  give(7, save.towerBest >= 5); give(8, save.towerBest >= 10);
  give(9, save.customDeck.length === 20); give(10, save.owned.length >= 40);
  give(11, save.owned.length >= CARDS.length); give(12, save.gold >= 500);
  give(13, save.level >= 5); give(14, save.level >= 10);
  give(21, save.stats.duels >= 25); give(22, save.stats.duels >= 100);
  give(16, save.stats.guards >= 25); give(17, save.stats.venom >= 10); give(18, save.stats.shield >= 10);
  if (duel && duel.over === 'player') {
    give(15, duel.stats.swiftLethal); give(19, duel.player.hp <= 5);
    give(20, duel.player.hp >= duel.player.maxHp); give(23, duel.stats.maxBoard >= 5);
  }
  return fresh;
}
export function openStarPack(save, rng) {
  if (save.gold < 100) return null;
  save.gold -= 100;
  const missing = CARDS.filter((c) => !save.owned.includes(c.name));
  const pulled = [];
  for (let i = 0; i < 5; i++) {
    const pool = missing.length ? missing : CARDS;
    const card = pool[Math.floor(rng() * pool.length)];
    pulled.push(card.name);
    if (!save.owned.includes(card.name)) save.owned.push(card.name);
    const at = missing.indexOf(card); if (at >= 0) missing.splice(at, 1);
  }
  return pulled;
}
