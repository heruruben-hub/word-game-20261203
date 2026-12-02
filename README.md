# Morphway — one letter at a time

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/heruruben-hub/word-game-20261203/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/heruruben-hub/word-game-20261203/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Morphway is a small original word game: morph a start word into a target
word by changing exactly one letter per step — swap a letter, add one, or
remove one — and every step must be a real word from the game's embedded
dictionary. Words can grow and shrink along the way (CAT → COT → COG → DOG,
SUN → SON → SOON → MOON). Six puzzles, a move limit per puzzle, a live
"steps from target" meter, plain-words feedback on every move and every
rejection, undo, paid hints, score and streak.

## How to run

Serve the `game/` folder with any static HTTP server and open `index.html`
in desktop Chrome — no install, no build step, no network requests:

```sh
python3 -m http.server --directory game 8080
# then open http://localhost:8080
```

Type a word and press Enter (or tap Morph). Undo takes a step back; Hint
names the next word on a shortest route for 15 points.

`main.ts` at the repository root is the make.fun hand-in program: it copies
`game/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and
writes `dossier.json` with the vendored library in `vendor/makefun-game.ts`.

Entered on make.fun with referral link https://make.fun/?ref=kh6903y0
