// render.js — paints the whole game from state: the how-to panel, the
// start-to-target banner, the chain of letter tiles, feedback and stats.
// The changed letter of each step is highlighted so the morph is visible.

import { LEVELS, moveLimit } from './levels.js';
import { classifyEdit } from './morph-rules.js';
import { levelOf, currentWord, distanceLeft } from './game-state.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function wordTiles(word, highlightAt, tone) {
  const row = el('div', `tiles ${tone}`);
  [...word].forEach((ch, i) => {
    row.append(el('span', i === highlightAt ? 'tile changed' : 'tile', ch.toUpperCase()));
  });
  return row;
}

export function renderHowTo(root) {
  root.replaceChildren(
    el('h1', 'logo', 'MORPHWAY'),
    el('p', 'tagline', 'One letter at a time, a word becomes another word.'),
    el('h2', null, 'How to play'),
    el('p', null, 'Morph the START word into the TARGET word. Every step must change exactly one letter: swap it, add one, or remove one — and every step must be a real word.'),
    el('div', 'example'),
    el('p', null, 'Reach the target before your moves run out. Fewer moves and spare moves earn bonus points; a hint costs 15.'),
    el('h2', null, 'Controls'),
    el('p', null, 'Type a word and press Enter (or tap Morph). Undo takes a step back. Hint names the next word on a shortest route.'),
    el('p', 'twist', 'The twist: words can grow and shrink, so CAT can become CATS, CART, CARE… The meter always tells you how many steps you are from the target.'),
  );
  const example = root.querySelector('.example');
  example.append(
    wordTiles('cat', -1, 'small'),
    el('span', 'arrow', '→'),
    wordTiles('cot', 1, 'small'),
    el('span', 'arrow', '→'),
    wordTiles('cog', 2, 'small'),
    el('span', 'arrow', '→'),
    wordTiles('dog', 0, 'small target-tone'),
  );
}

export function renderGame(root, state) {
  const level = levelOf(state);
  const distance = state.phase === 'playing' ? distanceLeft(state) : 0;
  root.replaceChildren();

  const stats = el('div', 'stats');
  stats.append(
    el('span', 'stat', `Level ${state.levelIndex + 1}/${LEVELS.length} · ${level.title}`),
    el('span', 'stat', `Score ${state.score}`),
    el('span', 'stat', `Streak ${state.streak}`),
    el('span', 'stat', `Moves left ${state.movesLeft}`),
  );
  root.append(stats);

  const banner = el('div', 'banner');
  banner.append(
    wordTiles(level.start, -1, 'banner-word'),
    el('span', 'banner-arrow', `⟶ ${distance === null ? 'no route!' : `${distance} steps away`} ⟶`),
    wordTiles(level.target, -1, 'banner-word target-tone'),
  );
  root.append(banner);
  root.append(el('p', 'par', `Par ${level.par} moves · limit ${moveLimit(level)} · now at ${currentWord(state).toUpperCase()}`));

  const chain = el('div', state.chain.length > 5 ? 'chain compact' : 'chain');
  state.chain.forEach((word, i) => {
    const edit = i === 0 ? null : classifyEdit(state.chain[i - 1], word);
    const tone = word === level.target ? 'target-tone' : i === state.chain.length - 1 ? 'current-tone' : '';
    const row = el('div', 'chain-row');
    row.append(el('span', 'step-no', i === 0 ? 'start' : `${i}`), wordTiles(word, edit ? edit.at : -1, tone));
    chain.append(row);
  });
  root.append(chain);

  root.append(el('p', `feedback ${state.feedbackKind}`, state.feedback));

  if (state.phase === 'finished') {
    const end = el('div', 'end-card');
    end.append(
      el('h2', null, 'You morphed them all!'),
      el('p', null, `Final score ${state.score} · ${state.solved} of ${LEVELS.length} puzzles solved · best streak ${state.bestStreak} · hints used ${state.hintsUsed}.`),
    );
    root.append(end);
  } else if (state.phase === 'level-won' || state.phase === 'level-lost') {
    const end = el('div', 'end-card');
    end.append(el('h2', null, state.phase === 'level-won' ? 'Target reached!' : 'Out of moves'));
    root.append(end);
  }
}
