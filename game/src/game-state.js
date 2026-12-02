// game-state.js — one run of Morphway: which level, the chain built so
// far, moves left, score and streak. Pure logic, no DOM, so it can be
// exercised from Node as well as from the page.

import { LEVELS, moveLimit } from './levels.js';
import { judgeMove, describeEdit } from './morph-rules.js';
import { stepsToTarget, shortestPath } from './pathfinder.js';

export function newRun() {
  return {
    levelIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    solved: 0,
    phase: 'playing', // playing | level-won | level-lost | finished
    chain: [LEVELS[0].start],
    movesLeft: moveLimit(LEVELS[0]),
    hintsUsed: 0,
    feedback: 'Morph the start word into the target, one letter at a time.',
    feedbackKind: 'info',
  };
}

export function levelOf(state) {
  return LEVELS[state.levelIndex];
}

export function currentWord(state) {
  return state.chain[state.chain.length - 1];
}

export function distanceLeft(state) {
  return stepsToTarget(currentWord(state), levelOf(state).target, state.chain);
}

// Attempt one morph. Mutates state and returns it; feedback always says
// exactly what happened and why.
export function attemptMove(state, rawGuess) {
  if (state.phase !== 'playing') return state;
  const level = levelOf(state);
  const verdict = judgeMove(currentWord(state), rawGuess, state.chain);
  if (!verdict.ok) {
    state.feedback = verdict.reason;
    state.feedbackKind = 'bad';
    return state;
  }
  const before = currentWord(state);
  state.chain.push(verdict.guess);
  state.movesLeft -= 1;
  const editNote = describeEdit(verdict.edit, before, verdict.guess);
  if (verdict.guess === level.target) {
    const parBonus = Math.max(0, level.par - (state.chain.length - 1)) * 25;
    const spareBonus = state.movesLeft * 10;
    const gained = 100 + parBonus + spareBonus;
    state.score += gained;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.solved += 1;
    state.phase = state.levelIndex === LEVELS.length - 1 ? 'finished' : 'level-won';
    state.feedback = `${editNote} Target reached in ${state.chain.length - 1} moves: +${gained} points.`;
    state.feedbackKind = 'great';
    return state;
  }
  if (state.movesLeft <= 0) {
    state.streak = 0;
    state.phase = 'level-lost';
    state.feedback = `${editNote} Out of moves — ${level.target.toUpperCase()} was still ${distanceLeft(state)} steps away.`;
    state.feedbackKind = 'bad';
    return state;
  }
  const distance = distanceLeft(state);
  state.feedback = distance === null
    ? `${editNote} Careful: no route to ${level.target.toUpperCase()} from here — undo a step.`
    : `${editNote} ${distance} step${distance === 1 ? '' : 's'} from ${level.target.toUpperCase()}.`;
  state.feedbackKind = distance === null ? 'bad' : 'good';
  return state;
}

// Take back the last morph (not allowed once the level has ended).
export function undoMove(state) {
  if (state.phase !== 'playing' || state.chain.length <= 1) return state;
  const dropped = state.chain.pop();
  state.movesLeft += 1;
  state.feedback = `Undid ${dropped.toUpperCase()}. Back at ${currentWord(state).toUpperCase()}.`;
  state.feedbackKind = 'info';
  return state;
}

// A hint names the next word on a shortest route and costs 15 points.
export function takeHint(state) {
  if (state.phase !== 'playing') return state;
  const path = shortestPath(currentWord(state), levelOf(state).target, state.chain);
  if (!path || path.length < 2) {
    state.feedback = 'No route from here — undo a step and try another letter.';
    state.feedbackKind = 'bad';
    return state;
  }
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 15);
  state.feedback = `Hint (−15): try ${path[1].toUpperCase()} next.`;
  state.feedbackKind = 'info';
  return state;
}

// Move on after a won or lost level; losing replays the same puzzle.
export function advanceLevel(state) {
  if (state.phase === 'level-won') state.levelIndex += 1;
  if (state.phase === 'finished') return state;
  const level = levelOf(state);
  state.chain = [level.start];
  state.movesLeft = moveLimit(level);
  state.phase = 'playing';
  state.feedback = `Level ${state.levelIndex + 1}: morph ${level.start.toUpperCase()} into ${level.target.toUpperCase()} in ${moveLimit(level)} moves or fewer.`;
  state.feedbackKind = 'info';
  return state;
}

export function restartRun(state) {
  Object.assign(state, newRun());
  return state;
}
