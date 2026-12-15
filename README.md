# Almost Twins — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/xantuyz/spot-difference-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/xantuyz/spot-difference-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

At a small travelling festival, every stall has a twin — and the twins never
quite agree. You are the festival keeper: study the two pictures side by
side and click wherever they disagree, before the bell rings.

## The three scenes

- **Lantern River Market** — an indigo night market with paper lanterns, a
  sleepy cat on a crate, and a boat rocking on the river.
- **Clockwork Greenhouse** — cream glass arches, a monstera, a snail, a bee,
  and a cup of tea going slowly cold.
- **Harbor Bakery** — a pastel morning with a lighthouse, a sailboat, and a
  stall full of warm bread.

Each scene hides twelve differences: things that vanish, swap colours, lose
a stripe, turn around, or quietly change shape. Every difference is drawn
from the same scene function for both panels, so the pictures are true
twins — the only disagreements are the ones planted for you.

## How to play

- **Story** hunts 7 differences with no failing clock.
- **Classic** hunts 10 differences in 4:00.
- **Expert** hunts all 12 in 3:00.
- Click either picture. A find rings both panels, pops the counter down,
  and scores 100 points plus a growing combo bonus.
- A wrong click costs 5 seconds on timed hunts and breaks your combo.
- **Hint** (3 per hunt, 150 points) pulses a gold ring around one unfound
  difference. **Lens** gives you a 2x magnifying glass that follows the
  mouse.

Keyboard: arrow keys move the reticle, Tab switches picture, Enter or Space
marks a difference, H hint, L lens, P pause, M mute, R restart, 1–3 switch
scene. Sounds are small procedural WebAudio plucks that climb with your
combo; best scores are kept in local storage when the browser allows it.

## Running it locally

The game is plain static files with no build step and no network requests.
Serve the `game/` folder with any static server and open it in a desktop
browser, for example:

```sh
python3 -m http.server 8000 --directory game
# then visit localhost:8000
```

Optional link parameters pick a starting hunt, e.g.
`?scene=2&level=expert&clock=47` (scene 1–3, story/classic/expert, and
seconds left on timed hunts or seconds elapsed on Story) — handy for
sharing a challenge or testing the endgame.

`main.ts` at the repository root is the hand-in program: it copies `game/`
and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes
`dossier.json` using `vendor/makefun-game.ts`.

## Layout

- `game/index.html`, `game/styles.css` — the festival HUD around the panels.
- `game/js/main.js` — hunt state, input, and the render loop.
- `game/js/levels.js` — scene registry and the three difficulties.
- `game/js/scenes/` — one file per scene, each with its twelve differences.
- `game/js/scene-kit.js` — shared storybook shapes (lanterns, cats, awnings).
- `game/js/markers.js` — found rings, hint pulse, ripple, lens, reticle.
- `game/js/hud.js`, `game/js/audio.js` — counter/timer/chips and sounds.
- `screenshots/` — four real captures of hunts in progress.

MIT licensed; all art is procedural Canvas 2D drawn by the code above.
