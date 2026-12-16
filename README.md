# Forged SMP site - Season 3

The Season 3 site, at the root. Season 2's site is kept at `/s2/`; `/dev/` (the old preview address) redirects here.

- **Home / Rules:** "Season 3" in the hero; until `SITE.launch` is set it says "starting soon", then counts down, then
  shows the day. The Rules page has the season timeline (grace, PvP and the Rift, the Nether, the border, the Forge,
  Tracking Hour, red rifts, the gem vault tiers, the Cold Forge) and counts down to each step once the
  launch date is set. The End is shown as closed.
- **Gems:** the eleven gems with the live status of every one-of-a-kind item.
- **Rift:** rare portals, downed and revive, red rifts, the 11 gem vaults and their keys.
- **Forge:** the crafted Forge and Cold Forge blocks and their recipes, grades, buffs, frost techniques and runes.
- **Bosses:** the rift bosses and the 11 gem guardians.
- **Items:** Starsteel & Riftborn, the reworked relics, the new potions.

Hidden on purpose: the anomaly rift and its step on the timeline are glitched; HATE and staff events aren't mentioned.

Secret: `#/supreme` (or type "supreme" or "omega" anywhere) is a page for the Extreme God Suprime Gem, the HonoredOne gem
with no ability at all: its animated texture (`img/gems/supreme.png`, the resource pack's 32-frame strip), the in-game
tooltip, and F / Sneak + F buttons that do nothing. One visit to the Gems page in 20 (always with `?supreme` in the
address) it also turns up on the shelf and in the gem list, everything rainbow and its whole rarity on one badge.
It's in `js/supreme.js` and `css/supreme.css`.

Live status reads `items.json` (version 2) from `Nantag/forged-smp-data`, which the server's WeaponTracker plugin
writes (`website.path: items.json`). It names who has each item, never where it is.

Before the start: set `SITE.launch` in `js/data.js` (e.g. `'2026-12-12T18:30:00+01:00'`) and the hero counts down to it.
