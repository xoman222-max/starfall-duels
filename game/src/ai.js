// Opponent AI for Starfall Duels: four readable tiers of duelling brains.
// Tier 1 plays at random, tier 2 curves out greedily, tier 3 trades well
// and respects Guard, tier 4 hunts lethal and protects its own board.
import { playCard, attack, legalTargets, guardsOf } from './engine.js';
export const AI_TIER_NAMES = ['', 'Novice', 'Adept', 'Veteran', 'Starlord'];
function playable(duel) {
  return duel.enemy.hand.map((c, i) => ({ c, i })).filter(({ c }) => c.cost <= duel.enemy.energy && duel.enemy.board.length < 5);
}
function chooseCard(duel, tier) {
  const options = playable(duel);
  if (!options.length) return -1;
  if (tier === 1 && duel.rng() < 0.45) return -1; // novices sometimes just pass
  const score = ({ c }) => c.cost * 2 + c.atk + c.hp + (c.keyword === 'guard' ? 3 : 0) + (tier >= 3 && c.keyword.startsWith('blast') ? 4 : 0);
  options.sort((a, b) => score(b) - score(a));
  return (tier === 1 ? options[Math.floor(duel.rng() * options.length)] : options[0]).i;
}
function boardPower(side) { return side.board.reduce((s, m) => s + m.atk + m.hp, 0); }
function chooseAttack(duel, tier, attacker) {
  const targets = legalTargets(duel, 'enemy');
  const heroLegal = targets.includes('hero');
  const minionTargets = duel.player.board.filter((m) => targets.includes(m.uid));
  // Lethal first: every tier above novice sees a killing blow.
  if (tier >= 2 && heroLegal && attacker.atk >= duel.player.hp) return 'hero';
  if (tier === 1) return targets[Math.floor(duel.rng() * targets.length)];
  // Kill a Guard, or trade up into something bigger that we survive / remove.
  const killable = minionTargets.filter((m) => m.hp <= attacker.atk || attacker.card.keyword === 'venom');
  if (killable.length) {
    killable.sort((a, b) => (b.atk + b.hp) - (a.atk + a.hp));
    const best = killable[0];
    if (tier >= 3 || best.card.keyword === 'guard' || best.atk >= 4) return best.uid;
  }
  if (tier >= 4 && heroLegal && boardPower(duel.enemy) > boardPower(duel.player)) return 'hero';
  if (tier >= 3 && !heroLegal && minionTargets.length) return minionTargets.sort((a, b) => a.hp - b.hp)[0].uid;
  if (heroLegal) return 'hero';
  return targets[0];
}
export function aiTakeTurn(duel, tier, onStep) {
  const steps = [];
  let guard = 0;
  while (!duel.over && guard++ < 24) {
    const idx = chooseCard(duel, tier);
    if (idx >= 0) { const m = playCard(duel, 'enemy', idx); if (m) { steps.push('play'); continue; } }
    break;
  }
  for (const m of [...duel.enemy.board]) {
    if (duel.over) break;
    if (!m.ready || m.atk <= 0) continue;
    const target = chooseAttack(duel, tier, m);
    if (target !== undefined && attack(duel, 'enemy', m.uid, target)) steps.push('attack');
  }
  // A second play phase: cards drawn by Arrival effects get used too.
  guard = 0;
  while (!duel.over && guard++ < 12) {
    const idx = chooseCard(duel, tier);
    if (idx < 0) break;
    if (!playCard(duel, 'enemy', idx)) break;
    steps.push('play');
  }
  if (onStep) onStep(steps);
  return steps;
}
export function aiPersonalityLine(opponent, moment) {
  if (!opponent) return '';
  if (moment === 'start') return opponent.taunt;
  if (moment === 'lose') return opponent.lose;
  if (moment === 'guard') return guardsOf ? 'You shall not pass my Guard!' : '';
  return '';
}
