// Campaign ladder, puzzle trials, achievements and tutorial for Starfall Duels.
// 12 named opponents with rising AI tiers, hero health and deck power;
// 8 one-turn puzzle trials; 24 achievements; a 6-step guided tutorial.
export const OPPONENTS = [
  { name: 'Pip the Spark', title: 'Apprentice of Embers', suit: 'ember', hp: 22, tier: 1, gold: 40, deck: 0, face: '☺', taunt: 'I practised all morning!', lose: 'Okay… maybe one more practice.' },
  { name: 'Brine Tom', title: 'Harbour Cardsharp', suit: 'tide', hp: 24, tier: 1, gold: 50, deck: 1, face: '⚓', taunt: 'The tide owes me money.', lose: 'Washed out. Fair enough.' },
  { name: 'Old Fernwick', title: 'Keeper of the Grove', suit: 'grove', hp: 26, tier: 2, gold: 60, deck: 2, face: '♣', taunt: 'Mind the roots, child.', lose: 'The grove bows to you.' },
  { name: 'Sister Lumen', title: 'Lantern Knight', suit: 'star', hp: 28, tier: 2, gold: 70, deck: 3, face: '✦', taunt: 'Stand in the light or fall.', lose: 'Your star burns brighter.' },
  { name: 'Captain Rook', title: 'Sky-Pirate Duelist', suit: 'ember', hp: 30, tier: 2, gold: 85, deck: 0, face: '♞', taunt: 'Your deck, or your dignity!', lose: 'Keep both. This time.' },
  { name: 'Madame Abyss', title: 'Oracle of the Deep', suit: 'tide', hp: 30, tier: 3, gold: 100, deck: 1, face: '◉', taunt: 'I have seen how this ends.', lose: '…I did not see that.' },
  { name: 'Thornmother', title: 'Witch of the Briar', suit: 'grove', hp: 32, tier: 3, gold: 115, deck: 2, face: '❀', taunt: 'Every rose here bites.', lose: 'Pruned, and properly.' },
  { name: 'Prince Eclipse', title: 'Heir of Two Skies', suit: 'void', hp: 32, tier: 3, gold: 130, deck: 3, face: '☾', taunt: 'Day and night both kneel.', lose: 'An eclipse… of me?' },
  { name: 'General Magma', title: 'The Living Siege', suit: 'ember', hp: 34, tier: 3, gold: 150, deck: 0, face: '♜', taunt: 'Walls melt. So will you.', lose: 'Cooled. For now.' },
  { name: 'The Drowned Choir', title: 'Voices Under Water', suit: 'tide', hp: 36, tier: 4, gold: 175, deck: 1, face: '♫', taunt: 'Sing with us. Forever.', lose: 'The song… stops.' },
  { name: 'Aurora, Star Queen', title: 'Sovereign of Dawn', suit: 'star', hp: 38, tier: 4, gold: 210, deck: 3, face: '♛', taunt: 'Kneel, or be outshone.', lose: 'A new dawn, then.' },
  { name: 'THE HOLLOW KING', title: 'Final Boss of the Starfall', suit: 'void', hp: 42, tier: 4, gold: 300, deck: 3, face: '♚', taunt: 'Every star you love is already dead.', lose: 'Impossible. The dark… yields.' },
];
export const PUZZLES = [
  { name: 'First Blood', goal: 'Deal lethal this turn: enemy hero at 4 HP.', enemyHp: 4, energy: 5, hand: ['Ember Duelist', 'Cinder Imp'], board: ['Ash Hound'], enemyBoard: [], hint: 'Swift minions attack at once.' },
  { name: 'Through the Guard', goal: 'Enemy hero at 3 HP behind a Guard. Find lethal.', enemyHp: 3, energy: 6, hand: ['Flame Juggler', 'Cinder Imp'], board: ['Ember Duelist'], enemyBoard: ['Reef Guardian'], hint: 'Arrival damage ignores Guard.' },
  { name: 'Venom Lesson', goal: 'Destroy the 9/9 Titan with one small card.', enemyHp: 20, energy: 4, hand: ['Void Moth', 'Seedling Sprite'], board: [], enemyBoard: ['Volcano Titan'], hint: 'Venom cares not for size.' },
  { name: 'Rally the Line', goal: 'Enemy hero at 9 HP. Your board is wide — make it tall.', enemyHp: 9, energy: 4, hand: ['Wildfire Sprite'], board: ['Ash Hound', 'Wave Dancer', 'Fern Stalker'], enemyBoard: [], hint: 'Rally first, then attack.' },
  { name: 'Frozen Throne', goal: 'Survive: freeze the 10-Attack Leviathan and heal.', enemyHp: 25, energy: 6, hand: ['Frostbite Fox', 'Honey Druid'], board: ['Grove Ranger'], enemyBoard: ['Storm Leviathan'], hint: 'Frost buys a whole turn.' },
  { name: 'Echo Chamber', goal: 'Enemy hero at 7 HP, only 3 Energy. Spend it twice.', enemyHp: 7, energy: 3, hand: ['Orbit Scholar', 'Comet Rider'], board: ['Star Squire'], enemyBoard: [], hint: 'Echo refunds Energy.' },
  { name: 'Shield Wall', goal: 'Enemy hero at 6 HP behind two Guards. Blast through.', enemyHp: 6, energy: 8, hand: ['Pyre Phoenix', 'Flame Juggler'], board: [], enemyBoard: ['Glacier Warden', 'Ancient Treant'], hint: 'Two Arrivals, no attacks needed.' },
  { name: 'The Hollow Puzzle', goal: 'Final trial: enemy hero at 12 HP. Everything must connect.', enemyHp: 12, energy: 9, hand: ['Inferno Herald', 'Cinder Imp'], board: ['Ember Duelist', 'Ash Hound'], enemyBoard: ['Crypt Warden'], hint: 'Rally, Swift, then swing.' },
];
export const ACHIEVEMENTS = [
  ['First Victory', 'Win any duel.'], ['Campaign Climber', 'Beat 4 campaign opponents.'],
  ['Halfway Hero', 'Beat 6 campaign opponents.'], ['Starfall Champion', 'Beat all 12 opponents.'],
  ['Boss Slayer', 'Defeat THE HOLLOW KING.'], ['Puzzle Solver', 'Solve 1 puzzle trial.'],
  ['Puzzle Master', 'Solve all 8 puzzle trials.'], ['Tower Runner', 'Reach Tower floor 5.'],
  ['Tower Legend', 'Reach Tower floor 10.'], ['Deck Architect', 'Save a custom deck.'],
  ['Collector', 'Own 40 different cards.'], ['Full Constellation', 'Own all 72 cards.'],
  ['Rich Duelist', 'Hold 500 gold at once.'], ['Level 5', 'Reach duelist level 5.'],
  ['Level 10', 'Reach duelist level 10.'], ['Swift Justice', 'Win with a Swift minion dealing lethal.'],
  ['Guard Breaker', 'Destroy 25 Guard minions.'], ['Venom Fang', 'Destroy 10 minions with Venom.'],
  ['Shield Bearer', 'Have a Shield absorb 10 hits.'], ['Comeback King', 'Win a duel at 5 HP or less.'],
  ['Flawless', 'Win a duel at full health.'], ['Marathon', 'Play 25 duels.'],
  ['Centurion', 'Play 100 duels.'], ['Big Board', 'Control 5 minions at once.'],
];
export const TUTORIAL = [
  { title: 'Welcome to Starfall Duels', body: 'Two heroes, 30 Health each. Reduce the enemy hero to 0 before they do the same to you. Click NEXT, or press Enter.' },
  { title: 'Energy', body: 'You gain one more Energy crystal every turn, refilled each turn. A card\'s cost is the gold number in its top-left corner.' },
  { title: 'Playing cards', body: 'Click a card in your hand (or press 1–9) to play it if you can afford it. Minions land on your side of the table, up to five.' },
  { title: 'Attacking', body: 'Click one of your ready minions (green glow), then click an enemy minion or the enemy hero. Minions usually wait a turn — Swift ones attack at once.' },
  { title: 'Keywords', body: 'Guard must be attacked first. Shield ignores one hit. Venom destroys anything it damages. Arrival effects fire when a card is played.' },
  { title: 'Modes & progress', body: 'Climb the 12-opponent Campaign, solve 8 Puzzles, brave the Endless Tower, build decks from 72 cards and earn 24 achievements. Good duelling!' },
];
export const MODES = [
  { id: 'campaign', name: 'CAMPAIGN', desc: '12 named rivals, rising AI', icon: '♜' },
  { id: 'quick', name: 'QUICK DUEL', desc: 'Instant match, any deck', icon: '⚔' },
  { id: 'puzzle', name: 'PUZZLE TRIALS', desc: '8 lethal-brain teasers', icon: '✦' },
  { id: 'tower', name: 'ENDLESS TOWER', desc: 'How high can you climb?', icon: '♖' },
  { id: 'collection', name: 'COLLECTION', desc: '72 cards · build your deck', icon: '▦' },
  { id: 'achievements', name: 'ACHIEVEMENTS', desc: '24 honours to earn', icon: '★' },
];
