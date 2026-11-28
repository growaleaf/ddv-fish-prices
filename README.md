# Disney Dreamlight Valley: Fish Sell Price & Energy Reference

Static page. Type a fish name to look it up, or sort/filter the full table by coins, energy, biome, or coins-per-energy to decide what to sell and what to eat.

## Data

Parsed from `../source_charlieintel.html` (charlieintel.com, "All Disney Dreamlight Valley Fish Locations & Sell Prices", guide published 2022-11-04, fetched 2026-11-28) via `../parse.py` into `../parsed.json`, then embedded in `data.js`.

43 fish listings parsed across 7 biomes, de-duplicated into 24 unique fish (several fish, e.g. Seaweed and Cod, appear in multiple biomes at the same price). No cross-biome price anomalies found. Spot-checked against primagames.com: Anglerfish 1,500 coins matches.

The source is from 2022, so it covers only the biomes and fish in that guide; any fish or biome added to the game afterward is not included here. This is disclosed on the page itself.

## Files

- `index.html` — the page
- `data.js` — the 24 fish's energy/coins/biome data (also usable from Node via `module.exports`)
- `test.js` — known-answer tests, run with `node test.js`

## Caveat

Single source, 2022 guide, one spot-check against a second source. Coins-per-energy is a simple ratio and does not account for recipe or quest value. Verify in-game.
