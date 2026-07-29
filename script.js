// Memory Match - MVP + stretch goals (moves, timer, shuffle, win screen)
// Plain JavaScript. No frameworks, no build step.

// ---------------------------------------------------------------------------
// 1. The content
// ---------------------------------------------------------------------------

// Eight symbols. Each one appears twice, which gives us 8 pairs / 16 cards.
const symbols = ["🪔", "🌸", "🔔", "🥥", "🪷", "📿", "🕉️", "🍎"];

// ---------------------------------------------------------------------------
// 2. Things the game needs to remember while it runs
// ---------------------------------------------------------------------------

let firstCard = null;    // the first card of the current turn (or null)
let secondCard = null;   // the second card of the current turn (or null)
let lockBoard = false;   // true while we are waiting to hide a wrong guess
let pairsFound = 0;      // how many pairs have been matched so far
let moves = 0;           // one move = one complete turn (two cards flipped)
let seconds = 0;         // how long this game has been running
let timerId = null;      // the id of the running timer, so we can stop it

// Grab the parts of the page we need to talk to.
const board = document.getElementById("board");
const statPairs = document.getElementById("stat-pairs");
const statMoves = document.getElementById("stat-moves");
const statTime = document.getElementById("stat-time");
const winScreen = document.getElementById("win-screen");
const winSummary = document.getElementById("win-summary");
const playAgainButton = document.getElementById("play-again");

// ---------------------------------------------------------------------------
// 3. Shuffling
// ---------------------------------------------------------------------------

// Put the items of a list into a random order.
// This is the Fisher-Yates shuffle: walk backwards through the list and swap
// each item with a randomly chosen item at or before it.
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    // Swap the items at positions i and j.
    const temp = list[i];
    list[i] = list[j];
    list[j] = temp;
  }
  return list;
}

// ---------------------------------------------------------------------------
// 4. Build the board
// ---------------------------------------------------------------------------

function buildBoard() {
  // Empty the board first, so "Play Again" doesn't stack a second grid on top.
  board.innerHTML = "";

  // Put each symbol in the list twice, then shuffle so the layout is new
  // every single game.
  const deck = shuffle(symbols.concat(symbols));

  // Make one button per card and put it on the board.
  deck.forEach(function (symbol) {
    const card = document.createElement("button");
    card.className = "card";
    card.textContent = symbol;

    // Remember which symbol this card is holding.
    card.dataset.symbol = symbol;

    card.addEventListener("click", function () {
      flipCard(card);
    });

    board.appendChild(card);
  });
}

// ---------------------------------------------------------------------------
// 5. Flipping cards
// ---------------------------------------------------------------------------

function flipCard(card) {
  // Ignore clicks we should not act on.
  if (lockBoard) return;                              // showing a wrong guess
  if (card === firstCard) return;                     // same card clicked twice
  if (card.classList.contains("is-matched")) return;  // already solved

  // The clock starts on the very first flip, not when the page loads.
  startTimer();

  card.classList.add("is-face-up");

  // First card of the turn: just remember it and wait for the second.
  if (firstCard === null) {
    firstCard = card;
    return;
  }

  // Second card of the turn: that counts as a move, so compare them.
  secondCard = card;
  moves = moves + 1;
  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;

  if (isMatch) {
    // Leave both cards showing and mark them as solved.
    firstCard.classList.add("is-matched");
    secondCard.classList.add("is-matched");

    pairsFound = pairsFound + 1;
    endTurn();
    updateStats();

    // Was that the last pair?
    if (pairsFound === symbols.length) {
      winGame();
    }
  } else {
    // Not a match: let the player see them, then turn both back over.
    lockBoard = true;

    // Hold on to the two cards, because endTurn() clears the variables.
    const cardA = firstCard;
    const cardB = secondCard;
    endTurn();
    updateStats();

    setTimeout(function () {
      cardA.classList.remove("is-face-up");
      cardB.classList.remove("is-face-up");
      lockBoard = false;
    }, 900);
  }
}

// Clear the two "current turn" slots so the next turn starts fresh.
function endTurn() {
  firstCard = null;
  secondCard = null;
}

// ---------------------------------------------------------------------------
// 6. The timer
// ---------------------------------------------------------------------------

function startTimer() {
  // If a timer is already running, leave it alone.
  if (timerId !== null) return;

  timerId = setInterval(function () {
    seconds = seconds + 1;
    updateStats();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// Turn a number of seconds into text like "2:05".
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const remainder = totalSeconds % 60;

  // padStart adds a leading "0" so we get "2:05" instead of "2:5".
  return minutes + ":" + String(remainder).padStart(2, "0");
}

// ---------------------------------------------------------------------------
// 7. Scoreboard
// ---------------------------------------------------------------------------

function updateStats() {
  statPairs.textContent = pairsFound + " / " + symbols.length;
  statMoves.textContent = moves;
  statTime.textContent = formatTime(seconds);
}

// ---------------------------------------------------------------------------
// 8. Winning
// ---------------------------------------------------------------------------

function winGame() {
  stopTimer();
  winSummary.textContent =
    "You found all " + symbols.length + " pairs in " + moves +
    " moves and " + formatTime(seconds) + ".";
  winScreen.classList.remove("hidden");
}

// ---------------------------------------------------------------------------
// 9. Starting (and restarting) the game
// ---------------------------------------------------------------------------

function newGame() {
  // Reset everything back to the start.
  stopTimer();
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  pairsFound = 0;
  moves = 0;
  seconds = 0;

  winScreen.classList.add("hidden");
  buildBoard();
  updateStats();
}

playAgainButton.addEventListener("click", newGame);

newGame();
