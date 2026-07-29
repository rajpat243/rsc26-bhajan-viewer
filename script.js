// Memory Match - MVP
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

// Grab the two parts of the page we need to talk to.
const board = document.getElementById("board");
const score = document.getElementById("score");

// ---------------------------------------------------------------------------
// 3. Build the board
// ---------------------------------------------------------------------------

function buildBoard() {
  // Put each symbol in the list twice, so every card has a partner.
  const deck = symbols.concat(symbols);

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
// 4. Flipping cards
// ---------------------------------------------------------------------------

function flipCard(card) {
  // Ignore clicks we should not act on.
  if (lockBoard) return;                              // showing a wrong guess
  if (card === firstCard) return;                     // same card clicked twice
  if (card.classList.contains("is-matched")) return;  // already solved

  card.classList.add("is-face-up");

  // First card of the turn: just remember it and wait for the second.
  if (firstCard === null) {
    firstCard = card;
    return;
  }

  // Second card of the turn: time to compare.
  secondCard = card;
  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;

  if (isMatch) {
    // Leave both cards showing and mark them as solved.
    firstCard.classList.add("is-matched");
    secondCard.classList.add("is-matched");

    pairsFound = pairsFound + 1;
    updateScore();

    endTurn();
  } else {
    // Not a match: let the player see them, then turn both back over.
    lockBoard = true;

    // Hold on to the two cards, because endTurn() clears the variables.
    const cardA = firstCard;
    const cardB = secondCard;
    endTurn();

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
// 5. Scoreboard
// ---------------------------------------------------------------------------

function updateScore() {
  score.textContent = "Pairs found: " + pairsFound + " of " + symbols.length;
}

// ---------------------------------------------------------------------------
// 6. Start the game
// ---------------------------------------------------------------------------

buildBoard();
updateScore();
