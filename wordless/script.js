const COLORS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
const CODE_LENGTH = 4;
const MAX_ATTEMPTS = 6;

let secret = [];
let guesses = [];
let currentGuess = [];
let gameOver = false;

const boardEl = document.getElementById('board');
const paletteEl = document.getElementById('palette');
const submitBtn = document.getElementById('submitBtn');
const undoBtn = document.getElementById('undoBtn');
const newGameBtn = document.getElementById('newGameBtn');
const messageEl = document.getElementById('message');

function randomSecret() {
  const code = [];
  for (let i = 0; i < CODE_LENGTH; i++) {
    code.push(COLORS[Math.floor(Math.random() * COLORS.length)]);
  }
  return code;
}

function newGame() {
  secret = randomSecret();
  guesses = [];
  currentGuess = [];
  gameOver = false;
  messageEl.textContent = '';
  messageEl.className = 'message';
  render();
}

function scoreGuess(guess) {
  let black = 0;
  const secretLeft = [];
  const guessLeft = [];

  for (let i = 0; i < CODE_LENGTH; i++) {
    if (guess[i] === secret[i]) {
      black++;
    } else {
      secretLeft.push(secret[i]);
      guessLeft.push(guess[i]);
    }
  }

  let white = 0;
  const used = new Array(secretLeft.length).fill(false);
  for (const g of guessLeft) {
    const idx = secretLeft.findIndex((s, i) => s === g && !used[i]);
    if (idx !== -1) {
      used[idx] = true;
      white++;
    }
  }

  return { black, white };
}

function render() {
  renderPalette();
  renderBoard();
  updateControls();
}

function renderPalette() {
  paletteEl.innerHTML = '';
  COLORS.forEach((c) => {
    const btn = document.createElement('button');
    btn.className = `swatch ${c}`;
    btn.disabled = gameOver || currentGuess.length >= CODE_LENGTH;
    btn.addEventListener('click', () => addPeg(c));
    paletteEl.appendChild(btn);
  });
}

function addPeg(color) {
  if (gameOver || currentGuess.length >= CODE_LENGTH) return;
  currentGuess.push(color);
  render();
}

function undoPeg() {
  if (gameOver || currentGuess.length === 0) return;
  currentGuess.pop();
  render();
}

function renderBoard() {
  boardEl.innerHTML = '';
  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    const row = document.createElement('div');
    row.className = 'row';
    const isActive = !gameOver && i === guesses.length;
    if (isActive) row.classList.add('active');

    const indexEl = document.createElement('div');
    indexEl.className = 'row-index';
    indexEl.textContent = i + 1;
    row.appendChild(indexEl);

    const pegsEl = document.createElement('div');
    pegsEl.className = 'pegs';

    const rowData = guesses[i] ? guesses[i].guess : (isActive ? currentGuess : []);
    for (let j = 0; j < CODE_LENGTH; j++) {
      const slot = document.createElement('div');
      slot.className = 'slot';
      if (rowData[j]) {
        slot.classList.add('filled', rowData[j]);
      }
      pegsEl.appendChild(slot);
    }
    row.appendChild(pegsEl);

    const feedbackEl = document.createElement('div');
    feedbackEl.className = 'feedback';
    if (guesses[i]) {
      const { black, white } = guesses[i];
      const dots = [
        ...Array(black).fill('black'),
        ...Array(white).fill('white'),
        ...Array(CODE_LENGTH - black - white).fill(null),
      ];
      dots.forEach((d) => {
        const dot = document.createElement('div');
        dot.className = 'dot' + (d ? ` ${d}` : '');
        feedbackEl.appendChild(dot);
      });
    }
    row.appendChild(feedbackEl);

    row.dataset.rowIndex = i;
    boardEl.appendChild(row);
  }
}

function updateControls() {
  submitBtn.disabled = gameOver || currentGuess.length !== CODE_LENGTH;
  undoBtn.disabled = gameOver || currentGuess.length === 0;
}

function submitGuess() {
  if (gameOver || currentGuess.length !== CODE_LENGTH) return;

  const { black, white } = scoreGuess(currentGuess);
  guesses.push({ guess: [...currentGuess], black, white });

  if (black === CODE_LENGTH) {
    gameOver = true;
    messageEl.textContent = `Wygrana! Zgadłeś w ${guesses.length} ${guesses.length === 1 ? 'próbie' : 'próbach'}.`;
    messageEl.className = 'message win';
  } else if (guesses.length === MAX_ATTEMPTS) {
    gameOver = true;
    messageEl.textContent = 'Koniec prób. Sekret odkryty poniżej.';
    messageEl.className = 'message lose';
  }

  currentGuess = [];
  render();

  if (gameOver && messageEl.className.includes('lose')) {
    revealSecret();
  }
}

function revealSecret() {
  const row = document.createElement('div');
  row.className = 'row';
  const label = document.createElement('div');
  label.className = 'row-index';
  label.textContent = '?';
  row.appendChild(label);

  const pegsEl = document.createElement('div');
  pegsEl.className = 'pegs';
  secret.forEach((c) => {
    const slot = document.createElement('div');
    slot.className = `slot filled ${c}`;
    pegsEl.appendChild(slot);
  });
  row.appendChild(pegsEl);
  boardEl.appendChild(row);
}

submitBtn.addEventListener('click', submitGuess);
undoBtn.addEventListener('click', undoPeg);
newGameBtn.addEventListener('click', newGame);

newGame();
