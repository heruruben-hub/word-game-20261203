// pathfinder.js — breadth-first search over the lexicon. It powers the
// "steps from target" meter, the hint button, and the level check that
// proves every puzzle can actually be solved.

import { LEXICON } from './lexicon.js';
import { classifyEdit } from './morph-rules.js';

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

// Every lexicon word exactly one morph step away from `word`, found by
// generating all one-letter variants and keeping those in the dictionary.
export function neighboursOf(word) {
  const found = new Set();
  for (let i = 0; i < word.length; i++) {
    for (const ch of ALPHABET) {
      if (ch === word[i]) continue;
      const variant = word.slice(0, i) + ch + word.slice(i + 1);
      if (LEXICON.has(variant)) found.add(variant);
    }
    const shrunk = word.slice(0, i) + word.slice(i + 1);
    if (shrunk.length >= 3 && LEXICON.has(shrunk)) found.add(shrunk);
  }
  for (let i = 0; i <= word.length; i++) {
    for (const ch of ALPHABET) {
      const grown = word.slice(0, i) + ch + word.slice(i);
      if (LEXICON.has(grown)) found.add(grown);
    }
  }
  return [...found];
}

// Shortest morph chain from start to target (both included), or null when
// the dictionary offers no route. Blocked words are treated as walls, so
// hints never suggest stepping back into the player's own chain.
export function shortestPath(start, target, blocked = []) {
  if (start === target) return [start];
  const walls = new Set(blocked);
  walls.delete(target);
  const cameFrom = new Map([[start, null]]);
  const queue = [start];
  while (queue.length > 0) {
    const word = queue.shift();
    for (const next of neighboursOf(word)) {
      if (cameFrom.has(next) || walls.has(next)) continue;
      cameFrom.set(next, word);
      if (next === target) {
        const path = [target];
        let step = word;
        while (step !== null) {
          path.unshift(step);
          step = cameFrom.get(step);
        }
        return path;
      }
      queue.push(next);
    }
  }
  return null;
}

export function stepsToTarget(word, target, blocked = []) {
  const path = shortestPath(word, target, blocked);
  return path === null ? null : path.length - 1;
}

// Sanity helper used by tests: every hop in a chain is one legal edit.
export function chainIsLegal(chain) {
  for (let i = 1; i < chain.length; i++) {
    if (!classifyEdit(chain[i - 1], chain[i])) return false;
  }
  return true;
}
