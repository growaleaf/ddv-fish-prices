// Disney Dreamlight Valley fish: energy and coin sell price per fish, with the biome(s) it's caught in.
// Source: charlieintel.com, "All Disney Dreamlight Valley Fish Locations & Sell Prices"
// (https://charlieintel.com/all-disney-dreamlight-valley-fish-locations-sell-prices/208858),
// guide published 2022-11-04. Fetched 2026-11-28. Cross-checked: Anglerfish 1500 coins
// matches primagames.com's figure. Single source beyond that spot check; verify in-game.
var FISH = [
  { "name": "Anglerfish", "energy": 2000, "coins": 1500, "biomes": ["Forgotten Lands"] },
  { "name": "Bass", "energy": 150, "coins": 25, "biomes": ["Forest of Valor", "Frosted Heights", "Peaceful Meadow", "Sunlit Plateau"] },
  { "name": "Bream", "energy": 1300, "coins": 600, "biomes": ["Peaceful Meadow"] },
  { "name": "Carp", "energy": 800, "coins": 400, "biomes": ["Forest of Valor", "Sunlit Plateau"] },
  { "name": "Catfish", "energy": 1200, "coins": 550, "biomes": ["Peaceful Meadow"] },
  { "name": "Cod", "energy": 150, "coins": 35, "biomes": ["Dazzle Beach", "Forgotten Lands", "Glade of Trust"] },
  { "name": "Crab", "energy": 1200, "coins": 600, "biomes": ["Frosted Heights"] },
  { "name": "Fugu", "energy": 1700, "coins": 900, "biomes": ["Dazzle Beach"] },
  { "name": "Herring", "energy": 250, "coins": 65, "biomes": ["Dazzle Beach", "Glade of Trust"] },
  { "name": "Kingfish", "energy": 800, "coins": 450, "biomes": ["Dazzle Beach"] },
  { "name": "Lancetfish", "energy": 1300, "coins": 650, "biomes": ["Forgotten Lands"] },
  { "name": "Lobster", "energy": 1600, "coins": 950, "biomes": ["Glade of Trust"] },
  { "name": "Perch", "energy": 400, "coins": 80, "biomes": ["Forest of Valor", "Sunlit Plateau"] },
  { "name": "Pike", "energy": 1500, "coins": 800, "biomes": ["Forest of Valor"] },
  { "name": "Rainbow Trout", "energy": 300, "coins": 50, "biomes": ["Forest of Valor", "Peaceful Meadow"] },
  { "name": "Salmon", "energy": 500, "coins": 150, "biomes": ["Frosted Heights", "Sunlit Plateau"] },
  { "name": "Seaweed", "energy": 25, "coins": 20, "biomes": ["Dazzle Beach", "Forest of Valor", "Forgotten Lands", "Frosted Heights", "Glade of Trust", "Peaceful Meadow", "Sunlit Plateau"] },
  { "name": "Shrimp", "energy": 25, "coins": 200, "biomes": ["Dazzle Beach"] },
  { "name": "Sole", "energy": 500, "coins": 200, "biomes": ["Forgotten Lands"] },
  { "name": "Squid", "energy": 1000, "coins": 500, "biomes": ["Forgotten Lands", "Glade of Trust"] },
  { "name": "Swordfish", "energy": 1500, "coins": 700, "biomes": ["Dazzle Beach"] },
  { "name": "Tilapia", "energy": 1150, "coins": 600, "biomes": ["Frosted Heights", "Sunlit Plateau"] },
  { "name": "Tuna", "energy": 350, "coins": 95, "biomes": ["Forgotten Lands", "Glade of Trust"] },
  { "name": "Walleye", "energy": 1700, "coins": 1100, "biomes": ["Sunlit Plateau"] }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = FISH;
}
