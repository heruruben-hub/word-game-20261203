// morph-rules.js — what counts as one legal morph step, and how the game
// explains a step (or a rejection) to the player in plain words.

import { isWord } from './lexicon.js';

// Classify the single-letter edit between two words, or return null when
// they differ by more (or less) than one letter.
export function classifyEdit(from, to) {
  if (from === to) return null;
  if (from.length === to.length) {
    const diffs = [];
    for (let i = 0; i < from.length; i++) {
      if (from[i] !== to[i]) diffs.push(i);
    }
    if (diffs.length !== 1) return null;
    const at = diffs[0];
    return { kind: 'change', at, was: from[at], now: to[at] };
  }
  if (to.length === from.length + 1) {
    for (let i = 0; i < to.length; i++) {
      if (to.slice(0, i) + to.slice(i + 1) === from) {
        return { kind: 'add', at: i, now: to[i] };
      }
    }
    return null;
  }
  if (to.length === from.length - 1) {
    for (let i = 0; i < from.length; i++) {
      if (from.slice(0, i) + from.slice(i + 1) === to) {
        return { kind: 'remove', at: i, was: from[i] };
      }
    }
    return null;
  }
  return null;
}

// Human-readable name for an edit, shown as feedback after every move.
export function describeEdit(edit, from, to) {
  const up = (s) => s.toUpperCase();
  if (edit.kind === 'change') {
    return `Changed ${up(edit.was)} to ${up(edit.now)}: ${up(from)} became ${up(to)}.`;
  }
  if (edit.kind === 'add') {
    const article = 'aeiou'.includes(edit.now) ? 'an' : 'a';
    return `Added ${article} ${up(edit.now)}: ${up(from)} grew into ${up(to)}.`;
  }
  return `Removed the ${up(edit.was)}: ${up(from)} shrank to ${up(to)}.`;
}

// Judge one attempted move. Returns { ok, edit } or { ok: false, reason }
// where reason is the exact sentence the player sees.
export function judgeMove(current, rawGuess, visited) {
  const guess = rawGuess.trim().toLowerCase();
  if (!guess) return { ok: false, reason: 'Type a word first, then press Enter.' };
  if (!/^[a-z]+$/.test(guess)) {
    return { ok: false, reason: 'Letters only — no spaces, numbers or punctuation.' };
  }
  if (guess === current) {
    return { ok: false, reason: `That is still ${current.toUpperCase()}. Change exactly one letter.` };
  }
  if (visited.includes(guess)) {
    return { ok: false, reason: `${guess.toUpperCase()} is already in your chain. Morph somewhere new.` };
  }
  const edit = classifyEdit(current, guess);
  if (!edit) {
    return {
      ok: false,
      reason: `${guess.toUpperCase()} is more than one letter away from ${current.toUpperCase()}. One letter per step.`,
    };
  }
  if (!isWord(guess)) {
    return {
      ok: false,
      reason: `${guess.toUpperCase()} is not in the Morphway word list. Try another letter.`,
    };
  }
  return { ok: true, guess, edit };
}
