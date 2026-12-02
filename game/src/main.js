// main.js — wires the page: keyboard and mouse input, buttons, and the
// ?shot= staging modes used to take the entry's screenshots from real
// gameplay states (cover, how-to, mid-game rejection, finished run).

import { newRun, attemptMove, undoMove, takeHint, advanceLevel, restartRun } from './game-state.js';
import { renderHowTo, renderGame } from './render.js';

const state = newRun();
const gameRoot = document.getElementById('game');
const guessInput = document.getElementById('guess');
const nextButton = document.getElementById('next');
const restartButton = document.getElementById('restart');

function refresh() {
  renderGame(gameRoot, state);
  nextButton.hidden = !(state.phase === 'level-won' || state.phase === 'level-lost');
  nextButton.textContent = state.phase === 'level-lost' ? 'Retry level ↺' : 'Next level →';
  restartButton.hidden = state.phase !== 'finished';
  guessInput.disabled = state.phase !== 'playing';
  if (state.phase === 'playing') guessInput.focus();
}

document.getElementById('controls').addEventListener('submit', (event) => {
  event.preventDefault();
  attemptMove(state, guessInput.value);
  guessInput.value = '';
  refresh();
});
document.getElementById('undo').addEventListener('click', () => { undoMove(state); refresh(); });
document.getElementById('hint').addEventListener('click', () => { takeHint(state); refresh(); });
nextButton.addEventListener('click', () => { advanceLevel(state); refresh(); });
restartButton.addEventListener('click', () => { restartRun(state); refresh(); });

// Screenshot staging: play real moves through the same code path a player
// uses, so every shot is an honest render of the game.
function playMoves(moves) {
  for (const move of moves) {
    if (move === '>') advanceLevel(state);
    else attemptMove(state, move);
  }
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'cover') {
  playMoves(['cot', 'cog', 'dog', '>', 'son', 'soon', 'moon', '>', 'cord', 'word']);
  guessInput.value = 'ward';
} else if (shot === 'mid') {
  playMoves(['cot', 'cog', 'dog', '>', 'son', 'soon', 'moon', '>', 'cord', 'word', 'ward', 'warm', '>',
    'cove', 'cave', 'have', 'hate', '>', 'held', 'hell', 'tell', 'hell']);
} else if (shot === 'end') {
  playMoves(['cot', 'cog', 'dog', '>', 'son', 'soon', 'moon', '>', 'cord', 'word', 'ward', 'warm', '>',
    'cove', 'cave', 'have', 'hate', '>', 'held', 'hell', 'tell', 'tall', 'tail', '>',
    'four', 'sour', 'soar', 'roar', 'rear', 'read', 'bread']);
}

renderHowTo(document.getElementById('howto'));
refresh();
