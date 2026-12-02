// levels.js — the six morphing puzzles, easiest first. Each pair was
// verified solvable against the embedded lexicon; par is the length of a
// known solution, and the move limit leaves room to wander a little.

export const LEVELS = [
  { start: 'cat', target: 'dog', par: 3, title: 'Pet to pet' },
  { start: 'sun', target: 'moon', par: 3, title: 'Day into night' },
  { start: 'cold', target: 'warm', par: 4, title: 'Thaw out' },
  { start: 'love', target: 'hate', par: 4, title: 'Feelings flip' },
  { start: 'head', target: 'tail', par: 5, title: 'Top to bottom' },
  { start: 'flour', target: 'bread', par: 7, title: 'Bake it' },
];

export function moveLimit(level) {
  return level.par + 3;
}
