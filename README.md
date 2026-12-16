# The Double Print

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rizalarkana77/best-spot-the-difference-game-20261216-0400-remake/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rizalarkana77/best-spot-the-difference-game-20261216-0400-remake/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference storybook built for the
[make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
"best spot the difference game" competition.

Every beloved place in this print shop was printed twice — and between
the two printings, ten small things quietly changed. The sun folded
away its rays, the parrot swapped its crest for a party hat, the cat
woke up wearing a bell. Find all ten in each pair, and the story
journal tells you what happened while nobody was looking.

## The four print pairs

1. **The Clockwork Aviary** — a glass dome at dusk: brass gears, a
   dome clock, seven birds, a fountain goldfish and a keeper's sign.
2. **The Midnight Bakery** — moonlit window, brick oven, a baker, a
   menu that changes its special and a cat asleep by the counter.
3. **The Sky Harbor** — hot-air balloons at dawn, a lighthouse island,
   a cottage with heart-shaped chimney smoke and a rope bridge.
4. **The Winter Night Market** — a ferris wheel over cocoa and toy
   stalls, a snowman whose carrot flips, and one great snowflake.

40 differences in all, each one a tiny story beat, written into the
journal by name as you find it.

## How it plays

- **Mirrored lens** — the aiming ring (with handle) appears on *both*
  prints at once: solid where you point, dashed on its twin, so your
  eye never has to jump between pictures.
- Click either print, or steer the lens with the arrow keys and press
  Enter. Tab switches print; 1–4 jump between pairs; H hint, Z zen,
  P pause, R restart, M mute.
- Streak scoring (+100, +25 more per link in the chain), a miss costs
  5 seconds and breaks the streak, 3 gold double-ring hints per pair
  (−40 points).
- A big "still hiding" counter in the HUD and on the spine between
  the prints, progress pips, a narrative story journal, three paces
  (Relaxed / Classic / Expert — clock and lens tolerance), Zen mode
  with no clock, pause, and a win card with score, best streak,
  accuracy and time bonus.
- Synthesised WebAudio chimes that climb in pitch with your streak,
  confetti on completion, reduced-motion respected, best scores and
  completed pairs remembered in localStorage.
- Shareable link state: `?scene=2&found=0,1,4&hint=6&lensx=300&lensy=180`
  reopens an exact moment of the hunt.
- All art is original procedural canvas drawing — seeded detail is
  identical between prints, so only the ten story differences change.

## Run it

Open `game/index.html` in a desktop browser — static files only, no
network, no build step. The hand-in program is `main.ts` (Node 22,
standard library only): it copies `game/` and `screenshots/` to
`/output` and writes `dossier.json` via `vendor/makefun-game.ts`.

## Screenshots

![The Clockwork Aviary](screenshots/1-aviary.png)
![The Midnight Bakery](screenshots/2-bakery.png)
![The Sky Harbor](screenshots/3-harbor.png)
![The Winter Night Market](screenshots/4-market.png)

MIT licensed — see [LICENSE](LICENSE). SPDX-License-Identifier: MIT
