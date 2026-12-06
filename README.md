# Mercusuar Senja

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/gibalers-rgb/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/gibalers-rgb/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Mercusuar Senja** is an original point and click game, built for make.fun's
"Make the best point and click game" bounty. You are Mira, apprentice to Bram
the old lighthouse keeper, in his cottage on the sea cliff at dusk. The
lantern has gone out, a ship is near the rocks, and the night will not wait:
look through the brass telescope, open the locked sea chest with the key you
already carry, and light the lantern with the oil inside — following the code
on your torn map — before the ship runs aground. Everything is drawn and
played by our own code — no libraries, no assets from anywhere else, no
network requests, and all sound is synthesised WebAudio.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome. Or serve `game/` with any
static server and open `index.html`.

## Play

The puzzle is a chain, not a combination hunt: each step follows from the
story, and Bram remembers what you have already done — his lines change after
every step, so the same hotspot never repeats itself.

- **Win** — light the lantern: the light returns and the ship sees its way home
- **Step 1** — click the brass telescope: Mira spots the ship and reads the code on her torn map (three short, one long)
- **Step 2** — click the sea chest: her brass key opens it, and the lantern oil is inside
- **Step 3** — click the lantern: with the oil, the flame catches and the room fills with light
- **Stuck?** — click the lantern too early and Bram nudges you toward the next step instead of repeating himself

## Controls

- **Mouse** — hover a hotspot to see what it answers (Lihat / Buka / Nyalakan), click to use it
- **Click an inventory slot** — select the key, the torn map, or the lantern oil
- **1 / 2 / 3** — use the telescope, the sea chest, the lantern
- **R** — play again · **M** — mute

## Layout

| File | What it holds |
| --- | --- |
| `main.ts` | The entrypoint: copies `game/` + `screenshots/` to `/output`, writes `dossier.json` |
| `serve.ts` | Tiny static server for local play (`node serve.ts`, port 8080) |
| `vendor/makefun-game.ts` | make.fun's dossier library, copied from the kit unchanged |
| `game/index.html` | The page that loads the game |
| `game/src/main.js` | Boot, input wiring and the game loop |
| `game/src/state.js` | The puzzle state: step, inventory, what Bram remembers |
| `game/src/scene.js` | The painted cottage: window, sea, fireplace, Mira and Bram |
| `game/src/hotspots.js` | The three hotspots, their verbs and the puzzle chain |
| `game/src/dialogue.js` | Every spoken line, and the dialogue box |
| `game/src/inventory.js` | What Mira carries, and the inventory strip |
| `game/src/audio.js` | Synthesised WebAudio sounds (no audio files) |
| `game/src/shots.js` | Deterministic starting states for screenshots (`?shot=...`) |

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
