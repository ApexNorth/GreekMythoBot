/**
 * Alex's gift list, copied from the database (god.giftGroupID, giftGroup and gifts tables).
 * The Quiz page uses it to pick a gift from the god's own gift group, then saves it with POST /api/gift/addGift.
 * TODO BACKEND: once there is a quiz route, the server should pick the gift itself.
 */

// Which gift group each god likes (Aphrodite + Rhea and Athena + Prometheus share one)
export const godGiftGroups = {
  Aphrodite: 'Gems', Ares: 'Weapons', Athena: 'Scrolls', Hermes: 'Coins', Poseidon: 'Pearls', Zeus: 'Gold',
  Atlas: 'Relics', Hyperion: 'Crystals', Kronos: 'Artifacts', Prometheus: 'Scrolls', Rhea: 'Gems', Themis: 'Incense',
  Chaos: 'Curiosities', Chronos: 'Hourglasses', Gaia: 'Stones', Nyx: 'Obsidian', Tartarus: 'Iron', Ouranos: 'Starlight',
};

// The gifts in each group
export const giftGroups = {
  Gems: ['Cut Ruby Ring', 'Raw Emerald Shard', 'Imperial Topaz Brooch'],
  Weapons: ['Bronze Dagger', 'Steel Broadsword', 'Engraved Hunting Bow'],
  Scrolls: ['Faded Papyrus Note', 'Illuminated Philosophy Scroll', 'Ancient Star Chart'],
  Coins: ['Worn Copper Coin', 'Silver Denarius', 'Mint-Condition Gold Sovereign'],
  Pearls: ['Freshwater Seed Pearl', 'Lustrous Akoya Pearl Necklace', 'Rare Black Tahitian Pearl'],
  Gold: ['Gold Filigree Hairpin', 'Hammered Gold Bullion Bar', 'Gilded Laurel Wreath'],
  Relics: ['Weathered Shrine Bell', 'Carved Ivory Reliquary'],
  Crystals: ['Clear Quartz Cluster', 'Amethyst Geode', 'Faceted Citrine Prism'],
  Artifacts: ['Terracotta Amphora Fragment', 'Bronze Astrolabe', 'Inlaid Mosaic Tile'],
  Incense: ['Frankincense Resin Bundle', 'Sandalwood Incense Cones', 'Aged Myrrh Tears'],
  Curiosities: ['Glass Cabinet of Oddities', 'Clockwork Brass Compass', 'Fossilized Nautilus Shell'],
  Hourglasses: ['Pocket Sand Timer', 'Brass and Glass Hourglass'],
  Stones: ['Smooth River Pebble', 'Polished Marble Slab', 'Jade Carving Stone'],
  Obsidian: ['Volcanic Obsidian Blade', 'Mirrored Obsidian Tablet'],
  Iron: ['Forged Wrought-Iron Ingot', 'Meteoric Iron Horseshoe'],
  Starlight: ['Phosphorescent Mineral Sample', 'Aventurine Sparkle Stone'],
};

// Each gift's giftID in the database (gifts table; the numbers start at 2), needed by POST /api/gift/addGift
export const giftIds = {
  'Cut Ruby Ring': 2, 'Raw Emerald Shard': 3, 'Imperial Topaz Brooch': 4, 'Bronze Dagger': 5,
  'Steel Broadsword': 6, 'Engraved Hunting Bow': 7, 'Faded Papyrus Note': 8,
  'Illuminated Philosophy Scroll': 9, 'Ancient Star Chart': 10, 'Worn Copper Coin': 11,
  'Silver Denarius': 12, 'Mint-Condition Gold Sovereign': 13, 'Freshwater Seed Pearl': 14,
  'Lustrous Akoya Pearl Necklace': 15, 'Rare Black Tahitian Pearl': 16, 'Gold Filigree Hairpin': 17,
  'Hammered Gold Bullion Bar': 18, 'Gilded Laurel Wreath': 19, 'Weathered Shrine Bell': 20,
  'Carved Ivory Reliquary': 21, 'Clear Quartz Cluster': 22, 'Amethyst Geode': 23,
  'Faceted Citrine Prism': 24, 'Terracotta Amphora Fragment': 25, 'Bronze Astrolabe': 26,
  'Inlaid Mosaic Tile': 27, 'Frankincense Resin Bundle': 28, 'Sandalwood Incense Cones': 29,
  'Aged Myrrh Tears': 30, 'Glass Cabinet of Oddities': 31, 'Clockwork Brass Compass': 32,
  'Fossilized Nautilus Shell': 33, 'Pocket Sand Timer': 34, 'Brass and Glass Hourglass': 35,
  'Smooth River Pebble': 36, 'Polished Marble Slab': 37, 'Jade Carving Stone': 38,
  'Volcanic Obsidian Blade': 39, 'Mirrored Obsidian Tablet': 40, 'Forged Wrought-Iron Ingot': 41,
  'Meteoric Iron Horseshoe': 42, 'Phosphorescent Mineral Sample': 43, 'Aventurine Sparkle Stone': 44,
};
