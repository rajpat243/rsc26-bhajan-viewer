// Memory Match
// Plain JavaScript. No frameworks, no build step, no internet needed.
//
// Stage 3: difficulty levels + selectable card sets.

// ===========================================================================
// PART 1 - THE CONTENT
// ===========================================================================
//
// >>> CONTENT LEAD: this whole section is yours. <<<
//
// Every card set is a list of PAIRS. Each pair has two sides:
//   a = what shows on one card
//   b = what shows on its partner card
// The game matches them by their position in the list, so the two sides do
// NOT have to look alike -- that is how "term <-> meaning" works.
//
// To add a pair, copy a line and change the text. To remove one, delete the
// line. Nothing else in the file needs to change.
//
// !!! ACCURACY CHECK REQUIRED BEFORE THE GALA !!!
// Every guru name, sant name, murti name and mandir name below was written
// from widely-published, commonly-used satsang sources, but it has NOT been
// checked by a person. Getting a name or spelling wrong is disrespectful, so
// the Content lead must read every line below out loud against a trusted
// source (a mandir publication or a sanstha website) and correct anything
// that is off. Lines marked "VERIFY" are the ones to look at hardest.

const CARD_SETS = [
  // -------------------------------------------------------------------------
  // SET 1 - Symbols. No names, so nothing here needs fact-checking.
  // This is the safe default set: if the other sets are not signed off in
  // time, the game still works perfectly with this one.
  // -------------------------------------------------------------------------
  {
    id: "symbols",
    name: "Diyas & Symbols",
    description: "Match each symbol to its twin. Easiest to pick up - good for younger players.",
    pairs: [
      { a: "🪔", b: "🪔" },
      { a: "🪷", b: "🪷" },
      { a: "🔔", b: "🔔" },
      { a: "📿", b: "📿" },
      { a: "🥥", b: "🥥" },
      { a: "🌸", b: "🌸" },
      { a: "🕉️", b: "🕉️" },
      { a: "🍎", b: "🍎" },
      { a: "🌿", b: "🌿" },
      { a: "🎺", b: "🎺" },
      { a: "🥁", b: "🥁" },
      { a: "⭐", b: "⭐" },
      { a: "🌙", b: "🌙" },
      { a: "☀️", b: "☀️" },
      { a: "🦚", b: "🦚" },
      { a: "🐘", b: "🐘" },
      { a: "🏵️", b: "🏵️" },
      { a: "🕯️", b: "🕯️" }
    ]
  },

  // -------------------------------------------------------------------------
  // SET 2 - Gurus and sants: a portrait matched to a name.
  //
  // >>> MEDIA TEAM: TODO - real portraits go here. <<<
  // Right now side "a" is the word "portrait:" plus initials, and the game
  // draws a decorative frame around it (see .card-portrait in style.css).
  // To use real images instead:
  //   1. Put the photos in a new folder called  img/gurus/
  //   2. Change a pair's "a" from  "SM"  to  "img/gurus/shastriji.jpg"
  //   3. Add  isImage: true  to that pair, like:
  //        { a: "img/gurus/shastriji.jpg", isImage: true, b: "Shastriji Maharaj" }
  // Keep the images IN this repo. Do NOT link to a photo on a website -- the
  // gala wifi may not work, and the cards would come up blank.
  // Please use respectful, good-quality, officially-published portraits only.
  //
  // >>> CONTENT LEAD: check every name and spelling below. <<<
  // -------------------------------------------------------------------------
  {
    id: "gurus",
    name: "Gurus & Sants",
    description: "Match each portrait to the name of the guru or sant. Please check all spellings before the gala.",
    pairs: [
      // The guru parampara.
      { a: "BS", b: "Bhagwan Swaminarayan" },
      { a: "GS", b: "Aksharbrahman Gunatitanand Swami" },
      { a: "BM", b: "Bhagatji Maharaj" },
      { a: "SM", b: "Shastriji Maharaj" },
      { a: "YM", b: "Yogiji Maharaj" },
      { a: "PSM", b: "Pramukh Swami Maharaj" },
      { a: "MSM", b: "Mahant Swami Maharaj" },

      // Senior paramhansas of Bhagwan Swaminarayan's time. Several of these
      // sants wrote the kirtans your teammates are singing at the gala.
      { a: "GoS", b: "Gopalanand Swami" },
      { a: "MuS", b: "Muktanand Swami" },
      { a: "BrS", b: "Brahmanand Swami" },
      { a: "PrS", b: "Premanand Swami" },
      { a: "NiS", b: "Nishkulanand Swami" },
      { a: "DeS", b: "Devanand Swami" },
      { a: "DaS", b: "Dayanand Swami" },      // VERIFY spelling
      { a: "BhS", b: "Bhumanand Swami" },     // VERIFY spelling
      { a: "MaS", b: "Manjukeshanand Swami" },// VERIFY spelling
      { a: "NtS", b: "Nityanand Swami" },     // VERIFY spelling
      { a: "ShS", b: "Shukanand Swami" }      // VERIFY spelling
    ]
  },

  // -------------------------------------------------------------------------
  // SET 3 - Murtis matched to the mandir they are enshrined in.
  //
  // >>> CONTENT LEAD: THIS IS THE SET THAT NEEDS THE MOST CARE. <<<
  // Which murti sits in which mandir is a matter of fact, not opinion, and it
  // is easy to get wrong. Every line below should be confirmed against a
  // trusted source before the gala. If you cannot confirm a line, DELETE it
  // rather than leave it in -- a shorter, correct set is better than a longer,
  // wrong one.
  //
  // This set deliberately has only 9 pairs, because 9 is as far as we could go
  // without guessing. That means it currently only supports the 4x4 grid.
  //   - Add 1 more confirmed pair  -> the 5x4 grid unlocks.
  //   - Add 9 more confirmed pairs -> the 6x6 grid unlocks.
  // The game handles this on its own and tells the player, so it is safe to
  // leave as-is.
  //
  // >>> MEDIA TEAM: TODO - murti photographs can replace the "a" side here
  // using the same  isImage: true  trick described in the set above. <<<
  // -------------------------------------------------------------------------
  {
    id: "mandirs",
    name: "Murtis & Mandirs",
    description: "Match each murti to its mandir. Content lead: every pair here needs confirming.",
    pairs: [
      { a: "Nar Narayan Dev", b: "Shri Swaminarayan Mandir, Ahmedabad (Kalupur)" },
      { a: "Lakshmi Narayan Dev", b: "Shri Swaminarayan Mandir, Vadtal" },
      { a: "Gopinathji Maharaj", b: "Shri Swaminarayan Mandir, Gadhada" },
      { a: "Madan Mohan Dev", b: "Shri Swaminarayan Mandir, Dholera" },       // VERIFY
      { a: "Radha Raman Dev", b: "Shri Swaminarayan Mandir, Junagadh" },      // VERIFY
      { a: "Radha Krishna Dev", b: "Shri Swaminarayan Mandir, Muli" },        // VERIFY
      { a: "Kashtabhanjan Dev Hanumanji", b: "Salangpur" },
      { a: "Akshar Deri", b: "Gondal" },
      { a: "Neelkanth Varni", b: "Swaminarayan Akshardham, New Delhi" }       // VERIFY
    ]
  },

  // -------------------------------------------------------------------------
  // SET 4 - Satsang words matched to their meanings.
  // These are everyday, widely-used satsang words. The meanings are written
  // short and simple on purpose, so they fit on a card and so a guest who has
  // never been to a mandir can still follow along.
  //
  // >>> CONTENT LEAD: check the meanings read well in plain English. <<<
  // -------------------------------------------------------------------------
  {
    id: "terms",
    name: "Satsang Words",
    description: "Match each word to what it means. A nice one for guests who are new to satsang.",
    pairs: [
      { a: "Satsang", b: "Keeping the company of the holy and the true" },
      { a: "Bhakti", b: "Loving devotion to God" },
      { a: "Seva", b: "Selfless service" },
      { a: "Guru", b: "A spiritual teacher and guide" },
      { a: "Murti", b: "The sacred image of God in a mandir" },
      { a: "Mandir", b: "A temple; the house of God" },
      { a: "Darshan", b: "Beholding the sacred murti" },
      { a: "Aarti", b: "Waving lighted wicks before the murti" },
      { a: "Prasad", b: "Food offered to God, then shared" },
      { a: "Kirtan", b: "A devotional song sung in praise of God" },
      { a: "Katha", b: "A spiritual discourse" },
      { a: "Dharma", b: "Righteous living and duty" },
      { a: "Gnan", b: "Spiritual knowledge" },
      { a: "Vairagya", b: "Detachment from worldly things" },
      { a: "Prarthana", b: "Prayer" },
      { a: "Atma", b: "The soul" },
      { a: "Paramatma", b: "The supreme soul; God" },
      { a: "Moksha", b: "Freedom from the cycle of birth and death" }
    ]
  }
];

// ===========================================================================
// PART 2 - THE DIFFICULTY LEVELS
// ===========================================================================
//
// columns x rows must always come to an EVEN number of cards, because every
// card needs a partner. pairs is simply half the cards.

const DIFFICULTIES = [
  { id: "easy",   name: "Easy (4 x 4)",   columns: 4, rows: 4, pairs: 8 },
  { id: "medium", name: "Medium (5 x 4)", columns: 5, rows: 4, pairs: 10 },
  { id: "hard",   name: "Hard (6 x 6)",   columns: 6, rows: 6, pairs: 18 }
];

// ===========================================================================
// PART 3 - WHAT THE GAME REMEMBERS WHILE IT RUNS
// ===========================================================================

let firstCard = null;    // the first card of the current turn (or null)
let secondCard = null;   // the second card of the current turn (or null)
let lockBoard = false;   // true while we are waiting to hide a wrong guess
let pairsFound = 0;      // how many pairs have been matched so far
let pairsInGame = 0;     // how many pairs this game has in total
let moves = 0;           // one move = one complete turn (two cards flipped)
let seconds = 0;         // how long this game has been running
let timerId = null;      // the id of the running timer, so we can stop it
let currentCardSet = CARD_SETS[0];  // the card set being played right now

// Grab the parts of the page we need to talk to.
const board = document.getElementById("board");
const statPairs = document.getElementById("stat-pairs");
const statMoves = document.getElementById("stat-moves");
const statTime = document.getElementById("stat-time");
const winScreen = document.getElementById("win-screen");
const winSummary = document.getElementById("win-summary");
const playAgainButton = document.getElementById("play-again");
const newGameButton = document.getElementById("new-game");
const difficultySelect = document.getElementById("difficulty-select");
const cardSetSelect = document.getElementById("cardset-select");
const setDescription = document.getElementById("set-description");

// ===========================================================================
// PART 4 - SMALL HELPERS
// ===========================================================================

// Put the items of a list into a random order.
// This is the Fisher-Yates shuffle: walk backwards through the list and swap
// each item with a randomly chosen item at or before it.
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    const temp = list[i];
    list[i] = list[j];
    list[j] = temp;
  }
  return list;
}

// Find an item in a list by its id. Returns the first one that matches.
function findById(list, id) {
  return list.find(function (item) {
    return item.id === id;
  });
}

// Turn a number of seconds into text like "2:05".
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const remainder = totalSeconds % 60;

  // padStart adds a leading "0" so we get "2:05" instead of "2:5".
  return minutes + ":" + String(remainder).padStart(2, "0");
}

// ===========================================================================
// PART 5 - FILLING IN THE DROPDOWNS
// ===========================================================================

function fillDropdowns() {
  DIFFICULTIES.forEach(function (difficulty) {
    const option = document.createElement("option");
    option.value = difficulty.id;
    option.textContent = difficulty.name;
    difficultySelect.appendChild(option);
  });

  CARD_SETS.forEach(function (cardSet) {
    const option = document.createElement("option");
    option.value = cardSet.id;
    option.textContent = cardSet.name;
    cardSetSelect.appendChild(option);
  });
}

// ===========================================================================
// PART 6 - BUILDING THE DECK AND THE BOARD
// ===========================================================================

// Work out how many pairs we can actually play.
// If the chosen card set is smaller than the chosen grid, we quietly drop down
// to the biggest grid that DOES fit, rather than showing broken cards.
function chooseGrid(cardSet, difficulty) {
  if (cardSet.pairs.length >= difficulty.pairs) {
    return { difficulty: difficulty, note: "" };
  }

  // Walk the difficulties from biggest to smallest and take the first that fits.
  const fitting = DIFFICULTIES.slice().reverse().find(function (option) {
    return cardSet.pairs.length >= option.pairs;
  });

  // If even the smallest grid is too big, just play with whatever we have.
  if (!fitting) {
    return {
      difficulty: { columns: 4, rows: 2, pairs: cardSet.pairs.length },
      note: "“" + cardSet.name + "” only has " + cardSet.pairs.length +
            " pairs, so this round is smaller than usual."
    };
  }

  return {
    difficulty: fitting,
    note: "“" + cardSet.name + "” only has " + cardSet.pairs.length +
          " pairs, so we are playing " + fitting.name + " instead."
  };
}

// Turn a card set into a shuffled list of individual cards.
function buildDeck(cardSet, pairCount) {
  // Shuffle the pairs first, then take as many as this grid needs. That means
  // a big card set gives you different content every game, not just a
  // different layout.
  const chosenPairs = shuffle(cardSet.pairs.slice()).slice(0, pairCount);

  const cards = [];
  chosenPairs.forEach(function (pair, index) {
    // Both cards of a pair share the same pairId. That is what "a match" means.
    cards.push({ pairId: index, label: pair.a, isImage: pair.isImage === true, side: "a" });
    cards.push({ pairId: index, label: pair.b, isImage: false, side: "b" });
  });

  return shuffle(cards);
}

function buildBoard(cards, columns) {
  // Empty the board first, so a new game doesn't stack a second grid on top.
  board.innerHTML = "";

  // Tell the CSS how many columns to draw.
  board.style.setProperty("--columns", columns);

  cards.forEach(function (cardData) {
    const card = document.createElement("button");
    card.className = "card";

    // Remember which pair this card belongs to.
    card.dataset.pairId = cardData.pairId;

    // The text (or picture) that shows when the card is face up.
    const face = document.createElement("span");
    face.className = "card-face";

    if (cardData.isImage) {
      // MEDIA TEAM: this is the branch that runs once you add real photos.
      const image = document.createElement("img");
      image.src = cardData.label;
      image.alt = "";
      face.appendChild(image);
    } else if (cardData.side === "a" && currentCardSet.id === "gurus") {
      // Placeholder portrait: initials inside a decorative frame.
      face.className = "card-face card-portrait";
      face.textContent = cardData.label;
    } else {
      face.textContent = cardData.label;
    }

    card.appendChild(face);

    card.addEventListener("click", function () {
      flipCard(card);
    });

    board.appendChild(card);
  });
}

// ===========================================================================
// PART 7 - FLIPPING CARDS AND CHECKING FOR MATCHES
// ===========================================================================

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
  const isMatch = firstCard.dataset.pairId === secondCard.dataset.pairId;

  if (isMatch) {
    // Leave both cards showing and mark them as solved.
    firstCard.classList.add("is-matched");
    secondCard.classList.add("is-matched");

    pairsFound = pairsFound + 1;
    endTurn();
    updateStats();

    // Was that the last pair?
    if (pairsFound === pairsInGame) {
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

// ===========================================================================
// PART 8 - THE TIMER AND THE SCOREBOARD
// ===========================================================================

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

function updateStats() {
  statPairs.textContent = pairsFound + " / " + pairsInGame;
  statMoves.textContent = moves;
  statTime.textContent = formatTime(seconds);
}

// ===========================================================================
// PART 9 - WINNING
// ===========================================================================

function winGame() {
  stopTimer();
  winSummary.textContent =
    "You found all " + pairsInGame + " pairs in " + moves +
    " moves and " + formatTime(seconds) + ".";
  winScreen.classList.remove("hidden");
}

// ===========================================================================
// PART 10 - STARTING (AND RESTARTING) A GAME
// ===========================================================================

function newGame() {
  // Read whatever the player picked in the dropdowns.
  currentCardSet = findById(CARD_SETS, cardSetSelect.value);
  const wantedDifficulty = findById(DIFFICULTIES, difficultySelect.value);

  // Fall back to a smaller grid if this card set is too small for the choice.
  const plan = chooseGrid(currentCardSet, wantedDifficulty);

  // Reset everything back to the start.
  stopTimer();
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  pairsFound = 0;
  moves = 0;
  seconds = 0;
  pairsInGame = plan.difficulty.pairs;

  setDescription.textContent = currentCardSet.description +
    (plan.note ? "  " + plan.note : "");

  winScreen.classList.add("hidden");
  buildBoard(buildDeck(currentCardSet, pairsInGame), plan.difficulty.columns);
  updateStats();
}

// ===========================================================================
// PART 11 - WIRING UP THE BUTTONS AND STARTING THE FIRST GAME
// ===========================================================================

playAgainButton.addEventListener("click", newGame);
newGameButton.addEventListener("click", newGame);
difficultySelect.addEventListener("change", newGame);
cardSetSelect.addEventListener("change", newGame);

fillDropdowns();
newGame();
