// Rendering for Starfall Duels: title, campaign, collection, achievements,
// tutorial, the duel table and the victory / defeat screens. Pure HTML
// builders — main.js owns state and wires every data-action button.
import { SUITS, CARDS, PRESET_DECKS } from './data-cards.js';
import { OPPONENTS, PUZZLES, ACHIEVEMENTS, TUTORIAL, MODES } from './data-opponents.js';
import { AI_TIER_NAMES } from './ai.js';
import { xpForLevel } from './state.js';
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function suitBadge(suit) { const s = SUITS[suit]; return `<span class="suit" style="color:${s.color}">${s.shape} ${s.name}</span>`; }
export function cardHtml(card, opts = {}) {
  const s = SUITS[card.suit];
  const cls = ['card', 'rarity-' + card.rarityIndex, opts.small ? 'card-small' : '', opts.playable ? 'playable' : '', opts.dim ? 'dim' : ''].join(' ');
  return `<div class="${cls}" ${opts.action ? `data-action="${opts.action}" data-arg="${opts.arg}"` : ''}
    style="--suit:${s.color};--deep:${s.deep}" title="${esc(card.name)} — ${esc(card.text)}">
    <div class="card-top"><span class="cost">${card.cost}</span><span class="card-name">${esc(card.name)}</span><span class="card-shape">${s.shape}</span></div>
    <div class="card-art"><span class="art-shape">${s.shape}</span><span class="art-rarity">${card.rarity}</span></div>
    <div class="card-text">${esc(card.text)}</div>
    <div class="card-stats"><span class="atk">⚔ ${card.atk}</span><span class="card-suit">${s.name}</span><span class="hp">♥ ${card.hp}</span></div>
  </div>`;
}
export function minionHtml(m, opts = {}) {
  const s = SUITS[m.card.suit];
  const kw = m.card.keyword;
  const tag = kw === 'guard' ? '🛡 GUARD' : kw === 'swift' ? '⚡ SWIFT' : kw === 'venom' ? '☠ VENOM' : m.shield ? '◈ SHIELD' : m.frozen ? '❄ FROZEN' : '';
  return `<div class="minion ${opts.ready ? 'ready' : ''} ${opts.target ? 'target' : ''} ${opts.selected ? 'selected' : ''}"
    data-action="${opts.action || ''}" data-arg="${m.uid}" style="--suit:${s.color};--deep:${s.deep}"
    title="${esc(m.card.name)} — ${esc(m.card.text)}">
    <div class="minion-name">${s.shape} ${esc(m.card.name)}</div>
    <div class="minion-art">${s.shape}</div>
    ${tag ? `<div class="minion-tag">${tag}</div>` : '<div class="minion-tag">&nbsp;</div>'}
    <div class="minion-stats"><span class="atk">⚔ ${m.atk}</span><span class="hp ${m.hp < m.maxHp ? 'hurt' : ''}">♥ ${m.hp}</span></div>
  </div>`;
}
function heroHtml(side, opts = {}) {
  return `<div class="hero ${opts.target ? 'target' : ''}" data-action="${opts.action || ''}" data-arg="hero">
    <div class="hero-face">${esc(side.face)}</div>
    <div class="hero-info"><div class="hero-name">${esc(side.name)}</div>
    <div class="hero-sub">${opts.sub || ''}</div></div>
    <div class="hero-hp">♥ ${side.hp}<small>/${side.maxHp}</small></div>
    <div class="hero-energy" title="Energy">◆ ${side.energy}<small>/${side.maxEnergy}</small></div>
    <div class="hero-deck" title="Cards left">▦ ${side.deck.length}</div>
  </div>`;
}
export function topBar(save, screen) {
  return `<header class="topbar">
    <button class="brand" data-action="goto" data-arg="title">★ STARFALL DUELS</button>
    <nav>${MODES.map((m) => `<button class="navbtn ${screen === m.id ? 'on' : ''}" data-action="goto" data-arg="${m.id}">${m.icon} ${m.name}</button>`).join('')}
    <button class="navbtn" data-action="goto" data-arg="tutorial">? HOW TO PLAY</button></nav>
    <div class="wallet"><span>Lv ${save.level}</span><span class="gold">● ${save.gold} gold</span>
    <button class="iconbtn" data-action="toggle-sound" title="Sound (M)">${save.settings.sound ? '♪' : '✕'}</button></div>
  </header>`;
}
export function titleScreen(save) {
  const fan = [CARDS[7], CARDS[20], CARDS[39], CARDS[47], CARDS[63]];
  return `<section class="title-screen">
    <div class="title-left">
      <div class="title-kicker">A COMPLETE CARD GAME · 72 CARDS · 5 SUITS</div>
      <h1>STARFALL<br><span>DUELS</span></h1>
      <p class="title-sub">Command Ember ◆, Tide ●, Grove ▲, Starburst ★ and Void ☾.
      Out-play 12 named rivals, crack 8 puzzle trials and climb the Endless Tower.</p>
      <div class="mode-grid">${MODES.map((m) => `
        <button class="mode-card" data-action="goto" data-arg="${m.id}">
          <span class="mode-icon">${m.icon}</span><span class="mode-name">${m.name}</span>
          <span class="mode-desc">${m.desc}</span></button>`).join('')}
      </div>
      <div class="title-actions">
        <button class="bigbtn gold" data-action="quick">⚔ QUICK DUEL — PLAY NOW</button>
        <button class="bigbtn" data-action="goto" data-arg="tutorial">? TUTORIAL</button>
        <button class="bigbtn" data-action="goto" data-arg="settings">⚙ SETTINGS &amp; STATS</button>
      </div>
    </div>
    <aside class="title-right">
      <div class="panel progress-panel">
        <h3>YOUR LEGEND</h3>
        <div class="stat-row"><span>Duelist level</span><b>${save.level}</b></div>
        <div class="xpbar"><i style="width:${Math.min(100, save.xp / xpForLevel(save.level) * 100)}%"></i></div>
        <div class="stat-row"><span>Gold</span><b>● ${save.gold}</b></div>
        <div class="stat-row"><span>Campaign</span><b>${save.beaten} / 12 rivals beaten</b></div>
        <div class="stat-row"><span>Puzzles</span><b>${save.puzzlesSolved.length} / 8 solved</b></div>
        <div class="stat-row"><span>Tower best</span><b>floor ${save.towerBest}</b></div>
        <div class="stat-row"><span>Collection</span><b>${save.owned.length} / 72 cards</b></div>
        <div class="stat-row"><span>Achievements</span><b>★ ${save.achievements.length} / 24</b></div>
        <div class="stat-row"><span>Record</span><b>${save.stats.wins}W – ${save.stats.duels - save.stats.wins}L</b></div>
      </div>
      <div class="fan">${fan.map((c, i) => `<div class="fan-card" style="transform:rotate(${(i - 2) * 9}deg) translateY(${Math.abs(i - 2) * 14}px)">${cardHtml(c, { small: true })}</div>`).join('')}</div>
      <p class="keys-hint">Mouse or keys: <b>1–9</b> play card · <b>E</b> end turn · <b>Esc</b> back · <b>M</b> mute</p>
    </aside>
  </section>`;
}
export function campaignScreen(save) {
  return `<section class="page"><h2>♜ CAMPAIGN — THE LADDER OF RIVALS</h2>
  <p class="page-sub">Beat each rival to unlock the next. AI grows from Novice to Starlord; hero health and gold rise with every rung.</p>
  <div class="opp-grid">${OPPONENTS.map((o, i) => {
    const locked = i > save.beaten, done = i < save.beaten;
    return `<button class="opp-card ${locked ? 'locked' : ''} ${done ? 'done' : ''}" data-action="campaign" data-arg="${i}" ${locked ? 'disabled' : ''}>
      <span class="opp-face" style="color:${SUITS[o.suit].color}">${o.face}</span>
      <span class="opp-name">${i + 1}. ${esc(o.name)}</span>
      <span class="opp-title">${esc(o.title)}</span>
      <span class="opp-meta">${suitBadge(o.suit)} · ♥ ${o.hp} · AI ${AI_TIER_NAMES[o.tier]}</span>
      <span class="opp-reward">${done ? '✓ BEATEN — rematch' : locked ? '🔒 Locked' : '● ' + o.gold + ' gold reward'}</span>
    </button>`; }).join('')}</div></section>`;
}
export function puzzleScreen(save) {
  return `<section class="page"><h2>✦ PUZZLE TRIALS — ONE TURN, ONE ANSWER</h2>
  <p class="page-sub">Every trial is winnable this turn. Read the board, sequence your cards, deal exact lethal.</p>
  <div class="opp-grid">${PUZZLES.map((p, i) => `
    <button class="opp-card ${save.puzzlesSolved.includes(i) ? 'done' : ''}" data-action="puzzle" data-arg="${i}">
      <span class="opp-face">✦</span><span class="opp-name">${i + 1}. ${esc(p.name)}</span>
      <span class="opp-title">${esc(p.goal)}</span>
      <span class="opp-meta">◆ ${p.energy} Energy · hand: ${p.hand.join(', ')}</span>
      <span class="opp-reward">${save.puzzlesSolved.includes(i) ? '✓ SOLVED' : '● 60 gold reward'}</span>
    </button>`).join('')}</div></section>`;
}
export function collectionScreen(save, filter) {
  const suits = ['all', ...Object.keys(SUITS)];
  const shown = CARDS.filter((c) => filter === 'all' || c.suit === filter);
  const deckName = save.deckIndex === 4 ? 'My Custom Deck (' + save.customDeck.length + '/20)' : PRESET_DECKS[save.deckIndex].name;
  return `<section class="page"><h2>▦ COLLECTION — ${save.owned.length} / 72 CARDS OWNED</h2>
  <div class="deck-bar">
    ${PRESET_DECKS.map((d, i) => `<button class="chip ${save.deckIndex === i ? 'on' : ''}" data-action="deck" data-arg="${i}">${SUITS[d.suit].shape} ${d.name}</button>`).join('')}
    <button class="chip ${save.deckIndex === 4 ? 'on' : ''}" data-action="deck" data-arg="4">✎ My Custom Deck (${save.customDeck.length}/20)</button>
    <button class="chip gold-chip" data-action="pack">★ Open Star Pack — 100 gold</button>
  </div>
  <p class="page-sub">Active deck: <b>${esc(deckName)}</b>. Click owned cards to add/remove them from your custom deck (max 2 copies, 20 cards).</p>
  <div class="deck-bar">${suits.map((s) => `<button class="chip ${filter === s ? 'on' : ''}" data-action="filter" data-arg="${s}">${s === 'all' ? 'All suits' : SUITS[s].shape + ' ' + SUITS[s].name}</button>`).join('')}</div>
  <div class="card-grid">${shown.map((c) => {
    const owned = save.owned.includes(c.name);
    const inDeck = save.customDeck.filter((n) => n === c.name).length;
    return `<div class="grid-slot">${cardHtml(c, { small: true, dim: !owned, action: owned ? 'toggle-card' : '', arg: esc(c.name) })}
      <div class="slot-note">${owned ? (inDeck ? 'in deck ×' + inDeck : 'owned') : 'not owned yet'}</div></div>`;
  }).join('')}</div></section>`;
}
export function towerScreen(save) {
  const floor = save.towerBest + 1;
  return `<section class="page"><h2>♖ ENDLESS TOWER — FLOOR ${floor}</h2>
  <p class="page-sub">One duel per floor, rivals grow stronger and healthier the higher you climb.
  Lose and the climb ends; win and the next floor awaits. Best so far: <b>floor ${save.towerBest}</b>.</p>
  <div class="panel wide">
    <div class="stat-row"><span>Next floor</span><b>${floor}</b></div>
    <div class="stat-row"><span>Reward on victory</span><b>● ${25 + floor * 10} gold + 45 XP</b></div>
    <div class="stat-row"><span>Milestones</span><b>★ Tower Runner (floor 5) · Tower Legend (floor 10)</b></div>
    <button class="bigbtn gold" data-action="tower" style="margin-top:16px">♖ CLIMB TO FLOOR ${floor}</button>
  </div></section>`;
}
export function achievementsScreen(save) {
  return `<section class="page"><h2>★ ACHIEVEMENTS — ${save.achievements.length} / 24 EARNED</h2>
  <div class="ach-grid">${ACHIEVEMENTS.map(([name, desc], i) => `
    <div class="ach ${save.achievements.includes(i) ? 'earned' : ''}">
      <span class="ach-star">${save.achievements.includes(i) ? '★' : '☆'}</span>
      <div><b>${esc(name)}</b><p>${esc(desc)}</p></div></div>`).join('')}</div></section>`;
}
export function tutorialScreen(step) {
  const t = TUTORIAL[step];
  return `<section class="page tutorial"><h2>? HOW TO PLAY — STEP ${step + 1} OF ${TUTORIAL.length}</h2>
  <div class="tut-card"><h3>${esc(t.title)}</h3><p>${esc(t.body)}</p>
  <div class="tut-dots">${TUTORIAL.map((_, i) => `<i class="${i === step ? 'on' : ''}"></i>`).join('')}</div>
  <div class="title-actions">
    <button class="bigbtn" data-action="tut" data-arg="-1" ${step === 0 ? 'disabled' : ''}>← BACK</button>
    ${step < TUTORIAL.length - 1
      ? `<button class="bigbtn gold" data-action="tut" data-arg="1">NEXT →</button>`
      : `<button class="bigbtn gold" data-action="quick">⚔ START DUELLING</button>`}
  </div></div>
  <div class="keyword-row">${['Guard', 'Swift', 'Shield', 'Venom', 'Arrival', 'Rally', 'Frost', 'Echo'].map((k) => `<span class="chip">${k}</span>`).join('')}</div>
  </section>`;
}
export function settingsScreen(save) {
  return `<section class="page"><h2>⚙ SETTINGS &amp; CAREER STATS</h2>
  <div class="panel wide">
    <div class="stat-row"><span>Sound effects</span><button class="chip ${save.settings.sound ? 'on' : ''}" data-action="toggle-sound">${save.settings.sound ? 'ON ♪' : 'OFF ✕'}</button></div>
    <div class="stat-row"><span>Card animations</span><button class="chip ${save.settings.animations ? 'on' : ''}" data-action="toggle-anim">${save.settings.animations ? 'ON' : 'OFF'}</button></div>
    <div class="stat-row"><span>Duels played</span><b>${save.stats.duels}</b></div>
    <div class="stat-row"><span>Duels won</span><b>${save.stats.wins}</b></div>
    <div class="stat-row"><span>Guards destroyed</span><b>${save.stats.guards}</b></div>
    <div class="stat-row"><span>Venom kills</span><b>${save.stats.venom}</b></div>
    <div class="stat-row"><span>Shield hits absorbed</span><b>${save.stats.shield}</b></div>
    <div class="stat-row"><span>Progress</span><b>saved automatically in your browser</b></div>
    <button class="bigbtn danger" data-action="reset-save">RESET ALL PROGRESS</button>
  </div></section>`;
}
export function battleScreen(duel, ui) {
  const foe = duel.enemy, me = duel.player;
  const myTurn = duel.active === 'player' && !duel.over;
  const targets = ui.selected != null ? ui.targets : [];
  const enemyBacks = foe.hand.map(() => '<div class="card-back">★</div>').join('');
  return `<section class="battle">
    <div class="battle-head">
      <span class="battle-title">★ STARFALL DUELS</span>
      <span class="battle-mode">${esc(ui.label)}</span>
      <span class="turn-pill ${myTurn ? 'mine' : ''}">${duel.over ? 'DUEL OVER' : myTurn ? 'YOUR TURN · ROUND ' + duel.turn : foe.name.toUpperCase() + ' IS THINKING…'}</span>
      <button class="chip" data-action="concede">Concede</button>
    </div>
    <div class="enemy-row">${heroHtml(foe, { sub: ui.enemySub, target: targets.includes('hero'), action: 'attack-hero' })}
      <div class="enemy-hand">${enemyBacks}<span class="hand-count">${foe.hand.length} cards</span></div></div>
    <div class="board enemy-board">${foe.board.length
      ? foe.board.map((m) => minionHtml(m, { target: targets.includes(m.uid), action: 'attack-minion' })).join('')
      : '<div class="empty-board">— enemy side of the table is empty —</div>'}</div>
    <div class="midline">
      <div class="log">${duel.log.slice(0, 2).map((l) => `<div>${esc(l)}</div>`).join('')}</div>
      <div class="energy-orbs">${Array.from({ length: me.maxEnergy }, (_, i) => `<i class="${i < me.energy ? 'full' : ''}">◆</i>`).join('')}
        <span>ENERGY ${me.energy}/${me.maxEnergy}</span></div>
      <button class="endturn" data-action="end-turn" ${myTurn ? '' : 'disabled'}>END TURN ▸<small>press E</small></button>
    </div>
    <div class="board player-board">${me.board.length
      ? me.board.map((m) => minionHtml(m, { ready: myTurn && m.ready && m.atk > 0, selected: ui.selected === m.uid, action: 'select-minion' })).join('')
      : '<div class="empty-board">— play a card from your hand to fill your side —</div>'}</div>
    <div class="player-row">${heroHtml(me, { sub: 'Level ' + ui.level + ' duelist · ' + esc(ui.deckName) })}
      <div class="hand">${me.hand.map((c, i) => cardHtml(c, {
        playable: myTurn && c.cost <= me.energy && me.board.length < 5,
        dim: !(myTurn && c.cost <= me.energy), action: 'play-card', arg: i })).join('')}
      </div></div>
    ${ui.toast ? `<div class="toast">${esc(ui.toast)}</div>` : ''}
  </section>`;
}
export function resultScreen(duel, result) {
  const won = result.won;
  return `<section class="result ${won ? 'won' : 'lost'}">
    <div class="result-icon">${won ? '★' : '☾'}</div>
    <h1>${won ? 'VICTORY!' : 'DEFEAT'}</h1>
    <p class="result-line">${won
      ? esc(duel.enemy.name) + ' is defeated — ' + esc(result.quote || 'The stars align for you.')
      : esc(duel.enemy.name) + ' wins this time. Shuffle up and take revenge.'}</p>
    <div class="result-stats">
      <div><b>${duel.turn}</b><span>rounds</span></div>
      <div><b>♥ ${Math.max(0, duel.player.hp)}</b><span>your health left</span></div>
      <div><b>${duel.stats.played}</b><span>cards played</span></div>
      <div><b>● ${result.gold}</b><span>gold earned</span></div>
      <div><b>+${result.xp} XP</b><span>experience</span></div>
    </div>
    ${result.fresh && result.fresh.length ? `<div class="fresh-ach">★ Achievement unlocked: ${result.fresh.map(esc).join(' · ')}</div>` : ''}
    ${result.leveled ? '<div class="fresh-ach">★ LEVEL UP! Your legend grows.</div>' : ''}
    <div class="title-actions center">
      <button class="bigbtn gold" data-action="rematch">↻ REMATCH</button>
      <button class="bigbtn" data-action="goto" data-arg="campaign">♜ CAMPAIGN</button>
      <button class="bigbtn" data-action="goto" data-arg="title">★ TITLE SCREEN</button>
    </div>
  </section>`;
}
