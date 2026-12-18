// Starfall Duels card pool: 72 original cards across five star-suits.
// Each card: name, cost, attack, health, suit, rarity, keyword, rules text.
// Suits are told apart by colour AND shape: Ember diamond, Tide circle,
// Grove triangle, Starburst star, Void crescent.
export const SUITS = {
  ember: { name: 'Ember', shape: '◆', color: '#ff5a3c', deep: '#7a1d0e', motto: 'Burn bright, burn first.' },
  tide: { name: 'Tide', shape: '●', color: '#2ea8ff', deep: '#0d3d66', motto: 'The deep always answers.' },
  grove: { name: 'Grove', shape: '▲', color: '#3ddc74', deep: '#14532d', motto: 'Roots remember every storm.' },
  star: { name: 'Starburst', shape: '★', color: '#ffc93c', deep: '#7a5410', motto: 'Luck favours the lit.' },
  void: { name: 'Void', shape: '☾', color: '#b06bff', deep: '#3b1470', motto: 'Silence is a weapon too.' },
};
export const RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
export const KEYWORDS = {
  none: '', guard: 'Guard — enemies must attack this first.',
  swift: 'Swift — can attack the turn it is played.',
  shield: 'Shield — ignores the first damage it takes.',
  venom: 'Venom — destroys any minion it damages.',
  blast2: 'Arrival: deal 2 damage to the enemy hero.',
  blast3: 'Arrival: deal 3 damage to the enemy hero.',
  mend4: 'Arrival: restore 4 Health to your hero.',
  mend8: 'Arrival: restore 8 Health to your hero.',
  draw1: 'Arrival: draw a card.', draw2: 'Arrival: draw two cards.',
  rally: 'Arrival: your other minions gain +1 Attack.',
  frost: 'Arrival: freeze the strongest enemy minion.',
  echo: 'Arrival: gain 2 Energy this turn.',
};
// [name, cost, atk, hp, suit, rarityIndex, keyword]
const RAW = [
  ['Cinder Imp', 1, 2, 1, 'ember', 0, 'swift'], ['Ash Hound', 2, 3, 2, 'ember', 0, 'none'],
  ['Ember Duelist', 3, 4, 3, 'ember', 0, 'swift'], ['Magma Golem', 5, 5, 6, 'ember', 1, 'guard'],
  ['Pyre Phoenix', 6, 6, 5, 'ember', 2, 'blast3'], ['Flame Juggler', 2, 2, 3, 'ember', 0, 'blast2'],
  ['Cinder Witch', 4, 4, 4, 'ember', 1, 'blast2'], ['Volcano Titan', 8, 9, 9, 'ember', 3, 'blast3'],
  ['Spark Runner', 1, 1, 2, 'ember', 0, 'swift'], ['Forge Knight', 4, 3, 6, 'ember', 1, 'guard'],
  ['Wildfire Sprite', 3, 3, 2, 'ember', 1, 'rally'], ['Inferno Herald', 7, 7, 7, 'ember', 2, 'rally'],
  ['Coal Badger', 2, 2, 4, 'ember', 0, 'guard'], ['Sunforge Archer', 3, 3, 3, 'ember', 0, 'blast2'],
  ['Tide Pupil', 1, 1, 3, 'tide', 0, 'draw1'], ['Reef Guardian', 3, 2, 6, 'tide', 0, 'guard'],
  ['Wave Dancer', 2, 3, 2, 'tide', 0, 'swift'], ['Deep Oracle', 4, 3, 5, 'tide', 1, 'draw2'],
  ['Kraken Calf', 5, 5, 7, 'tide', 1, 'none'], ['Storm Leviathan', 9, 10, 10, 'tide', 3, 'frost'],
  ['Mist Archer', 3, 4, 2, 'tide', 0, 'none'], ['Pearl Cleric', 2, 2, 3, 'tide', 0, 'mend4'],
  ['Glacier Warden', 6, 4, 9, 'tide', 2, 'guard'], ['Riptide Rogue', 4, 5, 3, 'tide', 1, 'swift'],
  ['Coral Golem', 4, 3, 7, 'tide', 1, 'shield'], ['Abyss Singer', 5, 4, 6, 'tide', 2, 'draw2'],
  ['Frostbite Fox', 2, 2, 2, 'tide', 0, 'frost'], ['Tsunami Sage', 7, 6, 8, 'tide', 2, 'mend8'],
  ['Seedling Sprite', 1, 1, 2, 'grove', 0, 'mend4'], ['Thornback Bear', 4, 4, 6, 'grove', 0, 'guard'],
  ['Grove Ranger', 3, 3, 4, 'grove', 0, 'none'], ['Ancient Treant', 7, 6, 11, 'grove', 2, 'guard'],
  ['Pollen Pixie', 2, 2, 2, 'grove', 0, 'draw1'], ['Moss Giant', 6, 7, 8, 'grove', 1, 'none'],
  ['Briar Wolf', 3, 4, 3, 'grove', 0, 'venom'], ['Worldroot Elder', 9, 8, 12, 'grove', 3, 'mend8'],
  ['Fern Stalker', 2, 3, 1, 'grove', 0, 'swift'], ['Stonebark Knight', 5, 4, 8, 'grove', 1, 'shield'],
  ['Honey Druid', 3, 2, 5, 'grove', 1, 'mend4'], ['Canopy Archer', 4, 5, 4, 'grove', 1, 'none'],
  ['Spore Shaman', 4, 3, 5, 'grove', 1, 'rally'], ['Emerald Dragon', 8, 8, 9, 'grove', 3, 'rally'],
  ['Star Squire', 1, 2, 2, 'star', 0, 'shield'], ['Comet Rider', 3, 4, 3, 'star', 0, 'swift'],
  ['Dawn Paladin', 5, 5, 6, 'star', 1, 'shield'], ['Nova Archmage', 7, 7, 6, 'star', 2, 'blast3'],
  ['Lantern Keeper', 2, 1, 4, 'star', 0, 'draw1'], ['Solar Griffin', 5, 6, 5, 'star', 1, 'swift'],
  ['Constellation Guard', 4, 3, 7, 'star', 1, 'guard'], ['Aurora Queen', 8, 8, 8, 'star', 3, 'rally'],
  ['Meteor Pup', 2, 3, 2, 'star', 0, 'blast2'], ['Eclipse Duelist', 4, 4, 5, 'star', 1, 'shield'],
  ['Gilded Golem', 6, 6, 7, 'star', 1, 'guard'], ['Supernova Sprite', 3, 5, 2, 'star', 2, 'blast2'],
  ['Orbit Scholar', 3, 2, 4, 'star', 0, 'echo'], ['Zenith Herald', 6, 5, 7, 'star', 2, 'draw2'],
  ['Void Moth', 1, 2, 1, 'void', 0, 'venom'], ['Night Assassin', 3, 4, 2, 'void', 0, 'swift'],
  ['Umbral Knight', 4, 4, 5, 'void', 1, 'shield'], ['Dream Eater', 5, 5, 5, 'void', 1, 'draw1'],
  ['Eventide Reaper', 7, 8, 6, 'void', 2, 'venom'], ['The Hollow King', 9, 9, 11, 'void', 3, 'frost'],
  ['Gloom Bat', 2, 2, 2, 'void', 0, 'swift'], ['Shadow Oracle', 3, 3, 4, 'void', 1, 'draw2'],
  ['Crypt Warden', 5, 3, 8, 'void', 1, 'guard'], ['Phantom Lancer', 4, 5, 3, 'void', 1, 'swift'],
  ['Moonlit Witch', 4, 4, 4, 'void', 1, 'frost'], ['Abyssal Horror', 8, 9, 8, 'void', 2, 'blast3'],
  ['Whisper Thief', 2, 2, 3, 'void', 0, 'echo'], ['Starless Dragon', 8, 8, 10, 'void', 3, 'venom'],
  ['Wandering Comet', 4, 4, 4, 'star', 1, 'echo'], ['Tidepool Turtle', 2, 1, 6, 'tide', 0, 'guard'],
];
export const CARDS = RAW.map((r, i) => ({
  id: i, name: r[0], cost: r[1], atk: r[2], hp: r[3], suit: r[4],
  rarity: RARITIES[r[5]], rarityIndex: r[5], keyword: r[6],
  text: KEYWORDS[r[6]] || 'A steadfast fighter of the ' + SUITS[r[4]].name + ' suit.',
}));
export const cardByName = (name) => CARDS.find((c) => c.name === name);
export const cardsOfSuit = (suit) => CARDS.filter((c) => c.suit === suit);
// Four ready-made 20-card decks plus the pool the deck builder draws from.
export const PRESET_DECKS = [
  { name: 'Ember Rush', suit: 'ember', blurb: 'Fast, furious, first to burn.',
    cards: ['Cinder Imp', 'Spark Runner', 'Ash Hound', 'Flame Juggler', 'Ember Duelist', 'Sunforge Archer', 'Wildfire Sprite', 'Cinder Witch', 'Forge Knight', 'Magma Golem', 'Pyre Phoenix', 'Inferno Herald', 'Cinder Imp', 'Ash Hound', 'Ember Duelist', 'Flame Juggler', 'Coal Badger', 'Cinder Witch', 'Magma Golem', 'Volcano Titan'] },
  { name: 'Tide Control', suit: 'tide', blurb: 'Out-draw, out-last, drown them late.',
    cards: ['Tide Pupil', 'Pearl Cleric', 'Wave Dancer', 'Frostbite Fox', 'Tidepool Turtle', 'Reef Guardian', 'Mist Archer', 'Deep Oracle', 'Coral Golem', 'Riptide Rogue', 'Kraken Calf', 'Abyss Singer', 'Glacier Warden', 'Tsunami Sage', 'Tide Pupil', 'Reef Guardian', 'Deep Oracle', 'Kraken Calf', 'Abyss Singer', 'Storm Leviathan'] },
  { name: 'Grove Wall', suit: 'grove', blurb: 'A forest that hits back.',
    cards: ['Seedling Sprite', 'Pollen Pixie', 'Fern Stalker', 'Grove Ranger', 'Briar Wolf', 'Honey Druid', 'Thornback Bear', 'Spore Shaman', 'Canopy Archer', 'Stonebark Knight', 'Moss Giant', 'Ancient Treant', 'Seedling Sprite', 'Briar Wolf', 'Thornback Bear', 'Honey Druid', 'Moss Giant', 'Ancient Treant', 'Emerald Dragon', 'Worldroot Elder'] },
  { name: 'Star & Void', suit: 'star', blurb: 'Shields, shadows and sudden novas.',
    cards: ['Star Squire', 'Void Moth', 'Lantern Keeper', 'Meteor Pup', 'Comet Rider', 'Night Assassin', 'Orbit Scholar', 'Constellation Guard', 'Eclipse Duelist', 'Umbral Knight', 'Dawn Paladin', 'Solar Griffin', 'Dream Eater', 'Gilded Golem', 'Nova Archmage', 'Star Squire', 'Comet Rider', 'Umbral Knight', 'Eventide Reaper', 'Aurora Queen'] },
];
