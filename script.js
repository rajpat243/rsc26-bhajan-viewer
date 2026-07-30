// ===========================================================================
// MEMORY MATCH  ·  Dradh Priti
// Plain JavaScript. No frameworks, no build step, no npm, nothing downloaded
// from the internet. Double-click index.html and it runs.
//
// HOW TO READ THIS FILE
// It is split into numbered parts. If you are new to JavaScript, start at
// PART 1 (the content, which is just lists) and PART 10 (the matching logic,
// which is the heart of the game). Everything else is rules and polish.
//
// WHAT MAKES THIS HARDER THAN A NORMAL MEMORY GAME
// 1. The two halves of a pair never look the same. You cannot match by shape;
//    you have to know that "Vairagya" goes with "Detachment from worldly
//    things". Remembering where a card is only gets you half way.
// 2. Points, not just a timer. A run of correct matches is worth more, and a
//    wrong guess costs you.
// 3. The harder levels flip cards back faster, put you on a countdown, and
//    move the unmatched cards around mid-game.
// ===========================================================================


// ===========================================================================
// PART 1 - THE CONTENT
// ===========================================================================
//
// >>> CONTENT LEAD: this whole section is yours. <<<
//
// The card sets follow the four pillars of the Dradh Priti theme:
//     SHASTRA · SIDDHANT · SANSTHA · SATPURUSH
// plus one lighter set of festivals.
//
// Every card set is a list of PAIRS. Each pair has two sides:
//   a = what shows on one card   (the short prompt)
//   b = what shows on its partner (the answer)
// The game matches them by their position in the list, so the two sides are
// deliberately NOT alike. That is the whole point: the player has to know the
// connection, not just spot a matching picture.
//
// To add a pair, copy a line and change the text. To remove one, delete the
// whole line. Nothing else in this file needs to change. If a set ends up too
// small for a grid size, the game notices and drops to a smaller grid on its
// own, so you cannot break it by removing a line.
//
// !!! ACCURACY CHECK REQUIRED BEFORE THE GALA !!!
// Everything below was written from widely-published, commonly-used sources,
// but it has NOT been checked by a person. Getting a name, a spelling or a
// fact wrong is disrespectful, so the Content lead must read every line
// against a trusted source (a mandir publication or an official sanstha
// website) and correct anything that is off.
//   - Lines marked "VERIFY" are the ones to check hardest.
//   - If you cannot confirm a line, DELETE it. A shorter correct set is much
//     better than a longer wrong one.

const CARD_SETS = [
  // -------------------------------------------------------------------------
  // PILLAR 1 - SHASTRA. The scriptures, matched to what each one is.
  //
  // >>> CONTENT LEAD: these are one-line summaries of very large works, so
  // check that each is fair as well as correct. <<<
  // -------------------------------------------------------------------------
  {
    id: "shastra",
    name: "Shastra",
    tagline: "Scriptures",
    accent: "amber",
    description: "The scriptures, matched to what each one is. The toughest set for most players — read the cards carefully.",
    pairs: [
      { a: "Vachanamrut",      b: "The collected discourses of Bhagwan Swaminarayan" },      // VERIFY
      { a: "Shikshapatri",     b: "A letter of verses on daily conduct" },                   // VERIFY
      { a: "Swamini Vato",     b: "The spiritual talks of Gunatitanand Swami" },             // VERIFY
      { a: "Bhaktachintamani", b: "Nishkulanand Swami's account of Bhagwan Swaminarayan" },  // VERIFY
      { a: "Satsangi Jivan",   b: "A Sanskrit account of Bhagwan Swaminarayan's life" },     // VERIFY
      { a: "Harililamrut",     b: "A Gujarati epic on Bhagwan Swaminarayan's life" },        // VERIFY
      { a: "Bhagavad Gita",    b: "Bhagwan Krishna's teaching to Arjun" },
      { a: "Ramayan",          b: "The story of Bhagwan Ram" },
      { a: "Mahabharat",       b: "The great epic that contains the Bhagavad Gita" },
      { a: "Upanishads",       b: "Ancient texts on the soul and God" },
      { a: "Vedas",            b: "The oldest of the Hindu scriptures" },
      { a: "Puranas",          b: "Ancient collections of stories of God" }
    ]
  },

  // -------------------------------------------------------------------------
  // PILLAR 2 - SIDDHANT. The core principles, matched to their meaning.
  //
  // >>> CONTENT LEAD: these are doctrinal terms, not everyday words. Please
  // have a senior volunteer read every line. Some of these are understood
  // differently by different groups - if a line does not match how your group
  // teaches it, change or remove it. <<<
  // -------------------------------------------------------------------------
  {
    id: "siddhant",
    name: "Siddhant",
    tagline: "Principles",
    accent: "violet",
    description: "The core principles, matched to what they mean. Needs a clear head — several of these are close in meaning.",
    pairs: [
      { a: "Atma",          b: "The soul" },
      { a: "Paramatma",     b: "The supreme soul; God" },
      { a: "Aksharbrahman", b: "The eternal, ideal devotee of God" },                  // VERIFY
      { a: "Bhakti",        b: "Loving devotion to God" },
      { a: "Dharma",        b: "Righteous living and duty" },
      { a: "Gnan",          b: "Spiritual knowledge" },
      { a: "Vairagya",      b: "Detachment from worldly things" },
      { a: "Ekantik Dharma", b: "Dharma, gnan, vairagya and bhakti held together" },   // VERIFY
      { a: "Moksha",        b: "Freedom from the cycle of birth and death" },
      { a: "Maya",          b: "What keeps the soul from knowing God" },               // VERIFY
      { a: "Karma",         b: "Action, and the results it brings" },                  // VERIFY
      { a: "Nishtha",       b: "Steadfast faith" }                                     // VERIFY
    ]
  },

  // -------------------------------------------------------------------------
  // PILLAR 3 - SANSTHA. Satsang life and the things that hold it together.
  //
  // >>> CONTENT LEAD: check these are the words your group actually uses.
  // Names for groups and activities vary between sansthas and between
  // countries. <<<
  // -------------------------------------------------------------------------
  {
    id: "sanstha",
    name: "Sanstha",
    tagline: "Community",
    accent: "teal",
    description: "The words of satsang life — the people, places and gatherings that hold it together.",
    pairs: [
      { a: "Satsang",     b: "Keeping the company of the holy and the true" },
      { a: "Mandir",      b: "A temple; the house of God" },
      { a: "Murti",       b: "The sacred image of God in a mandir" },
      { a: "Darshan",     b: "Beholding the sacred murti" },
      { a: "Aarti",       b: "Waving lighted wicks before the murti" },
      { a: "Prasad",      b: "Food offered to God, then shared" },
      { a: "Seva",        b: "Selfless service" },
      { a: "Sabha",       b: "A satsang assembly" },                        // VERIFY
      { a: "Ghar Sabha",  b: "A satsang assembly held at home as a family" },// VERIFY
      { a: "Katha",       b: "A spiritual discourse" },
      { a: "Kirtan",      b: "A devotional song sung in praise of God" },
      { a: "Karyakar",    b: "A volunteer who gives their time to serve" }   // VERIFY
    ]
  },

  // -------------------------------------------------------------------------
  // PILLAR 4 - SATPURUSH. The gurus and sants, matched to what they are
  // known for.
  //
  // >>> CONTENT LEAD: READ THIS ONE BEFORE THE GALA. <<<
  // This set carries the most risk, for two reasons:
  //   1. These are short summaries of whole lives. Every one should be checked
  //      by a senior volunteer, not just spell-checked.
  //   2. The guru parampara below follows the BAPS Swaminarayan Sanstha
  //      tradition. Other Swaminarayan groups understand the line of gurus
  //      differently. If your group follows a different tradition, change or
  //      remove this set rather than leaving it as it is.
  // If in doubt about any single line, delete that line.
  //
  // >>> MEDIA TEAM: any pair can show a picture instead of text. Put the file
  // path in "a" and add  isImage: true , like:
  //     { a: "img/gurus/shastriji-maharaj.jpg", isImage: true,
  //       b: "Shastriji Maharaj" },
  // Keep the image files INSIDE this repo, in a folder called img/. Do NOT
  // paste in a link to a photo on a website: the gala wifi may not work and
  // every card would come up blank. Use respectful, officially published
  // portraits only, and check with a senior volunteer first. <<<
  // -------------------------------------------------------------------------
  {
    id: "satpurush",
    name: "Satpurush",
    tagline: "Gurus & sants",
    accent: "orange",
    description: "Each guru and sant, matched to what they are known for. Content lead: every line here still needs signing off.",
    pairs: [
      { a: "Bhagwan Swaminarayan",  b: "Born Ghanshyam; travelled India as the young yogi Nilkanth Varni" },  // VERIFY
      { a: "Gunatitanand Swami",    b: "Served many years as mahant of the Junagadh mandir" },                // VERIFY
      { a: "Bhagatji Maharaj",      b: "A tailor by trade from Mahuva who became a great devotee" },          // VERIFY
      { a: "Shastriji Maharaj",     b: "Built the first BAPS mandirs, beginning at Bochasan" },               // VERIFY
      { a: "Yogiji Maharaj",        b: "Began the children's and youth satsang activities" },                 // VERIFY
      { a: "Pramukh Swami Maharaj", b: "Inspired Swaminarayan Akshardham and mandirs worldwide" },            // VERIFY
      { a: "Mahant Swami Maharaj",  b: "The present guru of BAPS" },                                          // VERIFY
      { a: "Gopalanand Swami",      b: "The senior sant appointed to guide the Satsang" },                    // VERIFY
      { a: "Muktanand Swami",       b: "Known as the 'mother of the Satsang'" },                              // VERIFY
      { a: "Brahmanand Swami",      b: "Poet-sant who also oversaw the building of mandirs" },                // VERIFY
      { a: "Premanand Swami",       b: "Poet-sant renowned for his singing" },                                // VERIFY
      { a: "Nishkulanand Swami",    b: "Poet-sant and carpenter who wrote the Bhaktachintamani" }             // VERIFY
    ]
  },

  // -------------------------------------------------------------------------
  // BONUS SET - Festivals and utsavs, matched to what they mark.
  // The lightest set of the five, and the best one for guests who are new.
  //
  // >>> CONTENT LEAD: check each description matches how your group observes
  // the festival. Some are marked slightly differently in different places.
  // -------------------------------------------------------------------------
  {
    id: "festivals",
    name: "Festivals",
    tagline: "Utsavs",
    accent: "pink",
    description: "Each festival, matched to what it marks. The friendliest set to start with — expect some friendly arguing at the table.",
    pairs: [
      { a: "Diwali",           b: "The festival of lights" },
      { a: "Annakut",          b: "A mountain of food offered to God" },
      { a: "Holi",             b: "The festival of colours" },
      { a: "Janmashtami",      b: "The birth of Bhagwan Krishna" },
      { a: "Ram Navmi",        b: "The birth of Bhagwan Ram" },
      { a: "Swaminarayan Jayanti", b: "The birth of Bhagwan Swaminarayan" },  // VERIFY
      { a: "Guru Purnima",     b: "A day of devotion to the guru" },
      { a: "Navratri",         b: "Nine nights of devotion" },
      { a: "Raksha Bandhan",   b: "A sacred thread tied for protection" },
      { a: "Sharad Purnima",   b: "The autumn full-moon festival" },          // VERIFY
      { a: "Makar Sankranti",  b: "Marks the sun's turn to the north" },      // VERIFY
      { a: "Ekadashi",         b: "A day of fasting" },
      { a: "Chaturmas",        b: "Four especially sacred months" },          // VERIFY
      { a: "Vasant Panchami",  b: "Marks the beginning of spring" }           // VERIFY
    ]
  }
];


// ===========================================================================
// PART 2 - THE DIFFICULTY LEVELS
// ===========================================================================
//
// Each level is a little rule book, not just a grid size:
//   columns / rows  the shape of the board (must give an EVEN card count)
//   pairs           half the cards
//   peekMs          how long a wrong pair stays visible before flipping back.
//                   Less time = you have to memorise faster.
//   timeLimit       countdown in seconds. 0 means no time limit at all.
//   shuffleEvery    after this many wrong guesses, the unmatched cards swap
//                   places. 0 means never.
//   peeks           how many times the player may reveal the whole board.
//                   Each peek costs points, so it is a real decision.
//
// Expert is deliberately a SMALL board. It is not hard because there is more
// to remember - it is hard because the clock is short, the cards flip back
// almost immediately, and they keep moving. A small board keeps it winnable.

const DIFFICULTIES = [
  { id: "easy",   name: "Easy",   blurb: "Relaxed",
    columns: 4, rows: 4, pairs: 8,  peekMs: 1400, timeLimit: 0,   shuffleEvery: 0, peeks: 2 },

  { id: "medium", name: "Medium", blurb: "On the clock",
    columns: 5, rows: 4, pairs: 10, peekMs: 1000, timeLimit: 180, shuffleEvery: 0, peeks: 1 },

  { id: "hard",   name: "Hard",   blurb: "Big board",
    columns: 6, rows: 4, pairs: 12, peekMs: 750,  timeLimit: 240, shuffleEvery: 0, peeks: 1 },

  { id: "expert", name: "Expert", blurb: "Cards move",
    columns: 4, rows: 4, pairs: 8,  peekMs: 450,  timeLimit: 75,  shuffleEvery: 2, peeks: 0 }
];

// --- How points work -------------------------------------------------------
// Kept together here so the rules are easy to find and easy to tune.
const POINTS_PER_MATCH = 10;   // every correct pair
const STREAK_BONUS = 5;        // extra, per match in an unbroken run
const MISMATCH_PENALTY = 2;    // taken off for a wrong guess
const PEEK_COST = 15;          // taken off for revealing the board

// How long the start screen sits untouched before the demo cards start
// flipping, to attract people to the table.
const ATTRACT_DELAY = 30000;


// ===========================================================================
// PART 3 - WHAT THE GAME REMEMBERS WHILE IT IS RUNNING
// ===========================================================================

let firstCard = null;      // the first card of the current turn (or null)
let secondCard = null;     // the second card of the current turn (or null)
let lockBoard = false;     // true while the board must not accept clicks
let pairsFound = 0;        // pairs matched so far
let pairsInGame = 0;       // pairs in this game in total
let moves = 0;             // one move = one turn (two cards flipped)
let seconds = 0;           // seconds since the first flip
let score = 0;             // running points total
let streak = 0;            // how many matches in a row, right now
let bestStreak = 0;        // the longest run this game
let mismatches = 0;        // wrong guesses this game (drives the shuffle)
let peeksLeft = 0;         // peeks the player has not used yet
let timerId = null;        // id of the running clock, so we can stop it
let idleTimerId = null;    // id of the attract-mode countdown
let isMuted = false;       // is the sound switched off?
let gameIsOver = false;    // stops anything happening after the result screen

let currentCardSet = CARD_SETS[0];        // the set being played
let currentDifficulty = DIFFICULTIES[0];  // the level actually being played
let wantedDifficulty = DIFFICULTIES[0];   // the level the player asked for


// ===========================================================================
// PART 4 - THE BITS OF THE PAGE WE TALK TO
// ===========================================================================

const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const board = document.getElementById("board");
const difficultyOptions = document.getElementById("difficulty-options");
const difficultyRules = document.getElementById("difficulty-rules");
const cardSetOptions = document.getElementById("cardset-options");
const setDescription = document.getElementById("set-description");
const gameSetName = document.getElementById("game-set-name");

const statPairs = document.getElementById("stat-pairs");
const statScore = document.getElementById("stat-score");
const statMoves = document.getElementById("stat-moves");
const statTime = document.getElementById("stat-time");
const timeLabel = document.getElementById("time-label");
const streakNote = document.getElementById("streak-note");
const peekButton = document.getElementById("peek-button");
const progressBar = document.getElementById("progress-bar");

const startButton = document.getElementById("start-button");
const newGameButton = document.getElementById("new-game-button");
const settingsButton = document.getElementById("settings-button");
const muteToggle = document.getElementById("mute-toggle");

const resultScreen = document.getElementById("result-screen");
const resultTitle = document.getElementById("result-title");
const resultSub = document.getElementById("result-sub");
const resultPoints = document.getElementById("result-points");
const resultPairs = document.getElementById("result-pairs");
const resultTime = document.getElementById("result-time");
const resultMoves = document.getElementById("result-moves");
const resultStreak = document.getElementById("result-streak");
const resultRecord = document.getElementById("result-record");
const playAgainButton = document.getElementById("play-again");
const resultSettingsButton = document.getElementById("result-settings");
const confettiBox = document.getElementById("confetti");

const scoresBody = document.getElementById("scores-body");
const leaderboardSet = document.getElementById("leaderboard-set");
const clearScoresButton = document.getElementById("clear-scores");

const attractStrip = document.getElementById("attract-strip");
const announcer = document.getElementById("announcer");


// ===========================================================================
// PART 5 - SMALL HELPERS
// ===========================================================================

// Put the items of a list into a random order.
// This is the Fisher-Yates shuffle: walk backwards through the list and swap
// each item with a randomly chosen item at or before it. Doing it this way
// (rather than sort() with a random answer) gives a genuinely fair shuffle.
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    const temp = list[i];
    list[i] = list[j];
    list[j] = temp;
  }
  return list;
}

// Find an item in a list by its id.
function findById(list, id) {
  return list.find(function (item) {
    return item.id === id;
  });
}

// Turn a number of seconds into text like "2:05".
function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;

  // padStart adds a leading zero, so we get "2:05" and not "2:5".
  return minutes + ":" + String(remainder).padStart(2, "0");
}

// Say something out loud for screen reader users, without stealing the focus.
function announce(message) {
  announcer.textContent = message;
}

// Keep cards large enough to read on a phone. The pair count and difficulty
// rules stay the same; only the board flows into more rows.
function getBoardLayout(difficulty) {
  let columns = difficulty.columns;

  if (window.matchMedia("(max-width: 340px)").matches) {
    columns = Math.min(columns, 3);
  } else if (window.matchMedia("(max-width: 720px)").matches) {
    columns = Math.min(columns, 4);
  }

  return {
    columns: columns,
    rows: Math.ceil((difficulty.pairs * 2) / columns)
  };
}

// Write the chosen level's rules out as a short readable list.
function describeDifficulty(difficulty) {
  const parts = [];
  const layout = getBoardLayout(difficulty);
  parts.push(layout.columns + " × " + layout.rows + " board");
  parts.push((difficulty.peekMs / 1000) + "s to memorise a wrong guess");

  parts.push(difficulty.timeLimit > 0
    ? formatTime(difficulty.timeLimit) + " on the clock"
    : "no time limit");

  if (difficulty.shuffleEvery > 0) {
    parts.push("cards move every " + difficulty.shuffleEvery + " wrong guesses");
  }

  parts.push(difficulty.peeks > 0
    ? difficulty.peeks + (difficulty.peeks === 1 ? " peek" : " peeks")
    : "no peeks");

  return parts.join("   ·   ");
}


// ===========================================================================
// PART 6 - SOUND (made by the browser, so there are no sound files to load)
// ===========================================================================
//
// The Web Audio API lets us build simple beeps out of nothing. Browsers only
// allow it once the person has interacted with the page, which is why we set
// it up on the first tap rather than when the page loads.

let audioContext = null;

function ensureAudio() {
  try {
    if (audioContext === null) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;      // very old browser: just stay silent
      audioContext = new AudioContextClass();
    }
    if (audioContext.state === "suspended") {
      audioContext.resume();
    }
  } catch (error) {
    audioContext = null;                   // sound is nice to have, never vital
  }
}

// Play one short note.
//   frequency - pitch in hertz (bigger number = higher note)
//   delay     - seconds to wait before it starts
//   duration  - seconds the note lasts
//   type      - wave shape: "sine", "triangle", "square", "sawtooth"
//   volume    - 0 (silent) to 1 (full)
function playTone(frequency, delay, duration, type, volume) {
  if (isMuted || audioContext === null) return;

  const startAt = audioContext.currentTime + delay;

  const oscillator = audioContext.createOscillator();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startAt);

  // The gain node is the volume knob. Fading in and out stops the click you
  // would otherwise hear at each end of the note.
  const gain = audioContext.createGain();
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.03);
}

function playFlipSound() { playTone(520, 0, 0.09, "triangle", 0.12); }

function playMatchSound(currentStreak) {
  // The longer the run, the higher the little fanfare. A nice reward.
  const lift = Math.min(currentStreak - 1, 5) * 40;
  playTone(660 + lift, 0,    0.14, "sine", 0.16);
  playTone(880 + lift, 0.11, 0.22, "sine", 0.16);
}

function playMismatchSound() {
  playTone(200, 0,    0.13, "sawtooth", 0.08);
  playTone(150, 0.10, 0.18, "sawtooth", 0.08);
}

function playPeekSound() {
  playTone(880, 0, 0.10, "sine", 0.10);
  playTone(660, 0.08, 0.14, "sine", 0.10);
}

function playWinSound() {
  // A little rising phrase: sa - ga - pa - upper sa.
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach(function (frequency, index) {
    playTone(frequency, index * 0.14, 0.34, "sine", 0.17);
  });
}

function playLoseSound() {
  const notes = [392, 349.23, 293.66];
  notes.forEach(function (frequency, index) {
    playTone(frequency, index * 0.18, 0.4, "triangle", 0.14);
  });
}


// ===========================================================================
// PART 7 - BEST SCORES, SAVED IN THIS BROWSER
// ===========================================================================
//
// localStorage is a small box of text the browser keeps for this page, even
// after it is closed. It is per-device, so the tablet on table 4 keeps its own
// scores. Everything is wrapped in try/catch because some browsers block
// storage in private mode, and a blocked save must never break the game.

const SCORES_KEY = "memoryMatch.bestScores.v3";
const MUTE_KEY = "memoryMatch.muted.v1";

function loadScores() {
  try {
    return JSON.parse(localStorage.getItem(SCORES_KEY)) || {};
  } catch (error) {
    return {};
  }
}

function saveScores(scores) {
  try {
    localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  } catch (error) {
    // Storage is full or blocked. Nothing to do - the game plays on.
  }
}

// One record per card set + difficulty, e.g. "satpurush|hard".
function scoreKey(cardSetId, difficultyId) {
  return cardSetId + "|" + difficultyId;
}

// Save this game if it beat the old record. Returns which records were broken,
// so the result screen can celebrate them.
function recordScore(cardSetId, difficultyId, points, timeSeconds, moveCount) {
  const result = { newBestScore: false, newBestTime: false, newBestMoves: false };

  // Only record the real difficulties, not the odd small fallback grid.
  if (!findById(DIFFICULTIES, difficultyId)) return result;

  const scores = loadScores();
  const key = scoreKey(cardSetId, difficultyId);
  const best = scores[key] || {};

  if (best.points === undefined || points > best.points) {
    best.points = points;
    result.newBestScore = true;
  }
  if (best.timeSeconds === undefined || timeSeconds < best.timeSeconds) {
    best.timeSeconds = timeSeconds;
    result.newBestTime = true;
  }
  if (best.moves === undefined || moveCount < best.moves) {
    best.moves = moveCount;
    result.newBestMoves = true;
  }

  scores[key] = best;
  saveScores(scores);
  return result;
}

// Draw the leaderboard table for whichever card set is selected.
function renderLeaderboard() {
  const scores = loadScores();
  leaderboardSet.textContent = currentCardSet.name;
  scoresBody.innerHTML = "";

  DIFFICULTIES.forEach(function (difficulty) {
    const best = scores[scoreKey(currentCardSet.id, difficulty.id)] || {};
    const row = document.createElement("tr");

    // A dash means "nobody has finished this one yet".
    const cells = [
      difficulty.name,
      best.points === undefined ? "—" : best.points,
      best.timeSeconds === undefined ? "—" : formatTime(best.timeSeconds),
      best.moves === undefined ? "—" : best.moves
    ];

    cells.forEach(function (value, index) {
      const cell = document.createElement("td");
      cell.textContent = value;
      if (index === 0) cell.className = "scores-name";
      row.appendChild(cell);
    });

    scoresBody.appendChild(row);
  });
}


// ===========================================================================
// PART 8 - BUILDING THE DECK AND THE BOARD
// ===========================================================================

// Work out which grid we can actually play.
// If the chosen card set has fewer pairs than the chosen grid needs, we drop
// to the biggest grid that DOES fit, rather than showing broken cards.
function chooseGrid(cardSet, difficulty) {
  if (cardSet.pairs.length >= difficulty.pairs) {
    return { difficulty: difficulty, note: "" };
  }

  // Walk the levels from biggest to smallest and take the first one that fits.
  const fitting = DIFFICULTIES.slice()
    .sort(function (a, b) { return b.pairs - a.pairs; })
    .find(function (option) { return cardSet.pairs.length >= option.pairs; });

  if (!fitting) {
    // Even the smallest grid is too big. Play with whatever pairs exist, and
    // borrow the chosen level's rules so the game still feels right.
    const custom = Object.assign({}, difficulty, {
      id: "custom",
      name: "Short",
      columns: 4,
      rows: Math.ceil((cardSet.pairs.length * 2) / 4),
      pairs: cardSet.pairs.length
    });

    return {
      difficulty: custom,
      note: cardSet.name + " has only " + cardSet.pairs.length +
            " pairs, so this round uses a smaller board."
    };
  }

  // Keep the rules of the level the player asked for (the fast flip-back, the
  // countdown, the shuffle) but use the grid that fits.
  const adjusted = Object.assign({}, difficulty, {
    columns: fitting.columns,
    rows: fitting.rows,
    pairs: fitting.pairs
  });

  return {
    difficulty: adjusted,
    note: cardSet.name + " has only " + cardSet.pairs.length +
          " pairs, so this round is played on the " + fitting.columns + " × " +
          fitting.rows + " board."
  };
}

// Turn a card set into a shuffled list of individual cards.
function buildDeck(cardSet, pairCount) {
  // Shuffle the pairs FIRST, then take as many as this grid needs. That means
  // a big card set gives different content every game, not just a different
  // layout. (slice() copies the list so we never scramble the original.)
  const chosenPairs = shuffle(cardSet.pairs.slice()).slice(0, pairCount);

  const cards = [];
  chosenPairs.forEach(function (pair, index) {
    // Both cards of a pair share the same pairId. That is what "a match" means.
    cards.push({ pairId: index, label: pair.a, isImage: pair.isImage === true });
    cards.push({ pairId: index, label: pair.b, isImage: false });
  });

  // Then shuffle the individual cards, so partners are never side by side.
  return shuffle(cards);
}

// Build the "DRADH priti" wordmark out of two pieces of text, so the script
// word can sit across the block capitals the way it does in the real logo.
//
// >>> MEDIA TEAM: this is a rebuild of the logo in text, not the real artwork.
// If you want the actual logo file instead:
//   1. Save it in this repo as  img/logo.png  (keep it small, under ~40 KB)
//   2. In style.css, find the ".card-back" rule and add:
//        background-image: url("img/logo.png");
//        background-size: 74%;
//        background-position: center;
//        background-repeat: no-repeat;
//   3. In this function, delete the two appendChild lines, leaving the empty
//      wrapper behind.
// Keep the file INSIDE the repo. Do NOT link to it on a website: the gala wifi
// may not work and every card would come up blank. <<<
function createLogoMark() {
  const logo = document.createElement("span");
  logo.className = "logo-mark";

  const word = document.createElement("span");
  word.className = "logo-word";
  word.textContent = "DRADH";

  const script = document.createElement("span");
  script.className = "logo-script";
  script.textContent = "priti";

  logo.appendChild(word);
  logo.appendChild(script);
  return logo;
}

// Build one card. Each card is a real <button>, which is what makes Tab, Enter
// and Space work without us writing a single line of keyboard code.
function createCardElement(cardData, position, total) {
  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  card.dataset.pairId = cardData.pairId;
  card.dataset.position = position;
  card.dataset.total = total;
  card.dataset.faceName = cardData.isImage ? "picture card" : cardData.label;

  const inner = document.createElement("span");
  inner.className = "card-inner";

  // The back of every card carries the Dradh Priti wordmark.
  const back = document.createElement("span");
  back.className = "card-back";
  back.appendChild(createLogoMark());

  // The front is the thing the player has to read and remember.
  const front = document.createElement("span");
  front.className = "card-front";

  if (cardData.isImage) {
    // This branch runs if the Media team adds a picture-based card set.
    const image = document.createElement("img");
    image.src = cardData.label;
    image.alt = "";
    front.appendChild(image);
  } else {
    // One-word prompts get the bigger display treatment; sentence-length
    // answers stay smaller so they fit. Anything long comes down a size again
    // so it does not have to break across lines.
    if (!cardData.label.includes(" ")) front.classList.add("is-word");
    if (cardData.label.length >= 8) front.classList.add("is-long");
    front.textContent = cardData.label;
  }

  inner.appendChild(back);
  inner.appendChild(front);
  card.appendChild(inner);

  updateCardLabel(card, "down");

  card.addEventListener("click", function () {
    flipCard(card);
  });

  return card;
}

// Keep the spoken description of a card in step with what it looks like.
function updateCardLabel(card, state) {
  const position = card.dataset.position;
  const total = card.dataset.total;
  const face = card.dataset.faceName;

  if (state === "down") {
    card.setAttribute("aria-label", "Card " + position + " of " + total + ", face down");
  } else if (state === "up") {
    card.setAttribute("aria-label", "Card " + position + " of " + total + ", showing " + face);
  } else {
    card.setAttribute("aria-label", "Card " + position + " of " + total + ", matched, " + face);
  }
}

function buildBoard(cards, columns) {
  // Empty the board first, so a new game does not stack a second grid on top.
  board.innerHTML = "";

  // Tell the CSS how many columns to draw.
  board.style.setProperty("--columns", columns);

  cards.forEach(function (cardData, index) {
    board.appendChild(createCardElement(cardData, index + 1, cards.length));
  });
}


// ===========================================================================
// PART 9 - MOVING THE CARDS MID-GAME (the Expert twist)
// ===========================================================================
//
// Matched pairs stay where they are. Everything still in play gets dealt into
// the remaining slots in a new order, so a mental map of the board goes stale.

function reshuffleBoard() {
  const allCards = Array.from(board.children);

  // Which slots are still in play, and which cards are sitting in them.
  const openSlots = [];
  const cardsInPlay = [];

  allCards.forEach(function (card, index) {
    if (!card.classList.contains("is-matched")) {
      openSlots.push(index);
      cardsInPlay.push(card);
    }
  });

  // Nothing worth moving.
  if (cardsInPlay.length < 4) return;

  shuffle(cardsInPlay);

  // Put the shuffled cards back into the open slots, leaving matched pairs
  // exactly where they were.
  const newOrder = allCards.slice();
  openSlots.forEach(function (slot, i) {
    newOrder[slot] = cardsInPlay[i];
  });

  // appendChild on an element already in the page MOVES it, so appending each
  // card in the new order is all it takes to redraw the board.
  newOrder.forEach(function (card, index) {
    board.appendChild(card);
    card.dataset.position = index + 1;
    updateCardLabel(card, card.classList.contains("is-matched") ? "matched" : "down");

    if (!card.classList.contains("is-matched")) {
      card.classList.add("is-reshuffling");
      setTimeout(function () {
        card.classList.remove("is-reshuffling");
      }, 600);
    }
  });

  setStreakNote("The cards moved", "warn");
  announce("The unmatched cards have moved to new places.");
  playPeekSound();
}


// ===========================================================================
// PART 10 - FLIPPING CARDS AND CHECKING FOR MATCHES
//           (this is the heart of the game)
// ===========================================================================

function flipCard(card) {
  // Ignore clicks we should not act on.
  if (gameIsOver) return;
  if (lockBoard) return;                              // a wrong guess is showing
  if (card === firstCard) return;                     // same card clicked twice
  if (card.classList.contains("is-matched")) return;  // already solved

  // Get the sound system going on the very first tap.
  ensureAudio();

  // The clock starts on the first flip, not when the page loads.
  startTimer();

  card.classList.add("is-face-up");
  updateCardLabel(card, "up");
  playFlipSound();

  // First card of the turn: remember it and wait for the second.
  if (firstCard === null) {
    firstCard = card;
    return;
  }

  // Second card of the turn: that is one move, so compare them.
  secondCard = card;
  moves = moves + 1;
  checkForMatch();
}

function checkForMatch() {
  // Two cards match when they came from the same pair in the card set.
  const isMatch = firstCard.dataset.pairId === secondCard.dataset.pairId;

  // Hold on to both cards, because endTurn() empties the variables.
  const cardA = firstCard;
  const cardB = secondCard;
  endTurn();

  if (isMatch) {
    handleMatch(cardA, cardB);
  } else {
    handleMismatch(cardA, cardB);
  }

  updateStats();
}

function handleMatch(cardA, cardB) {
  [cardA, cardB].forEach(function (card) {
    card.classList.add("is-matched");
    card.classList.remove("is-face-up");   // is-matched keeps it turned over
    updateCardLabel(card, "matched");
    card.disabled = true;                  // solved cards leave the Tab order
  });

  pairsFound = pairsFound + 1;
  streak = streak + 1;
  if (streak > bestStreak) bestStreak = streak;

  // The first match of a run is worth the base points; each further match in
  // the same run adds a bonus on top.
  const bonus = (streak - 1) * STREAK_BONUS;
  score = score + POINTS_PER_MATCH + bonus;

  playMatchSound(streak);

  setStreakNote(streak >= 2
    ? streak + " in a row   +" + (POINTS_PER_MATCH + bonus)
    : "+" + POINTS_PER_MATCH, "good");

  announce("Match. " + pairsFound + " of " + pairsInGame + " pairs found.");

  // Disabling a button throws the keyboard focus back to the top of the page,
  // which is jarring, so hand it to the next card still in play.
  moveFocusToNextPlayableCard(cardB);

  // Was that the last pair?
  if (pairsFound === pairsInGame) {
    endGame(true);
  }
}

function handleMismatch(cardA, cardB) {
  lockBoard = true;
  mismatches = mismatches + 1;
  streak = 0;
  score = Math.max(0, score - MISMATCH_PENALTY);

  cardA.classList.add("is-wrong");
  cardB.classList.add("is-wrong");
  playMismatchSound();

  setStreakNote("−" + MISMATCH_PENALTY, "bad");
  announce("Not a match.");

  // On the harder levels, every few wrong guesses the board rearranges itself.
  const shouldReshuffle = currentDifficulty.shuffleEvery > 0 &&
                          mismatches % currentDifficulty.shuffleEvery === 0;

  setTimeout(function () {
    [cardA, cardB].forEach(function (card) {
      card.classList.remove("is-face-up", "is-wrong");
      updateCardLabel(card, "down");
    });

    if (shouldReshuffle && !gameIsOver) reshuffleBoard();

    lockBoard = false;
    updateStats();
  }, currentDifficulty.peekMs);
}

// Clear the two "current turn" slots so the next turn starts fresh.
function endTurn() {
  firstCard = null;
  secondCard = null;
}

function moveFocusToNextPlayableCard(fromCard) {
  // Only bother if the keyboard focus was actually on the card we just
  // disabled - a mouse or touch player will neither notice nor care.
  if (document.activeElement !== document.body && document.activeElement !== fromCard) return;

  const playable = board.querySelector(".card:not([disabled])");
  if (playable) playable.focus();
}

// The little message under the scoreboard. "tone" colours it.
function setStreakNote(text, tone) {
  streakNote.textContent = text;
  streakNote.className = "streak-note" + (tone ? " is-" + tone : "");
}


// ===========================================================================
// PART 11 - THE PEEK
// ===========================================================================
//
// Reveals the whole board for a moment. It costs points and there are only so
// many, so using one is a real decision rather than a free hint.

function usePeek() {
  if (gameIsOver || lockBoard || peeksLeft <= 0) return;

  ensureAudio();
  startTimer();

  peeksLeft = peeksLeft - 1;
  score = Math.max(0, score - PEEK_COST);
  lockBoard = true;

  const revealed = Array.from(board.querySelectorAll(".card:not(.is-matched)"));
  revealed.forEach(function (card) {
    card.classList.add("is-face-up");
    updateCardLabel(card, "up");
  });

  playPeekSound();
  setStreakNote("Peek   −" + PEEK_COST, "warn");
  announce("Board revealed for a moment.");

  setTimeout(function () {
    revealed.forEach(function (card) {
      // The card the player had already turned over stays turned over.
      if (card === firstCard) return;
      card.classList.remove("is-face-up");
      updateCardLabel(card, "down");
    });
    lockBoard = false;
  }, currentDifficulty.peekMs);

  updatePeekButton();
  updateStats();
}

function updatePeekButton() {
  if (currentDifficulty.peeks === 0) {
    peekButton.hidden = true;
    return;
  }

  peekButton.hidden = false;
  peekButton.disabled = peeksLeft === 0;
  peekButton.textContent = peeksLeft > 0
    ? "Peek · " + peeksLeft + " left · −" + PEEK_COST
    : "No peeks left";
}


// ===========================================================================
// PART 12 - THE CLOCK AND THE SCOREBOARD
// ===========================================================================

function startTimer() {
  if (timerId !== null || gameIsOver) return;   // already running: leave it be

  timerId = setInterval(function () {
    seconds = seconds + 1;

    // On a timed level, running out of clock ends the game.
    if (currentDifficulty.timeLimit > 0 && seconds >= currentDifficulty.timeLimit) {
      updateStats();
      endGame(false);
      return;
    }

    updateStats();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// On a timed level we show the time LEFT, counting down. Otherwise we show the
// time taken, counting up.
function timeRemaining() {
  return Math.max(0, currentDifficulty.timeLimit - seconds);
}

function updateStats() {
  statPairs.textContent = pairsFound + " / " + pairsInGame;
  statScore.textContent = score;
  statMoves.textContent = moves;

  const timed = currentDifficulty.timeLimit > 0;
  timeLabel.textContent = timed ? "Time left" : "Time";
  statTime.textContent = formatTime(timed ? timeRemaining() : seconds);

  // Turn the clock red for the last 20 seconds.
  statTime.parentElement.classList.toggle("is-urgent", timed && timeRemaining() <= 20);

  // The bar under the scoreboard fills up as pairs are found.
  const percent = pairsInGame === 0 ? 0 : (pairsFound / pairsInGame) * 100;
  progressBar.style.width = percent + "%";
}


// ===========================================================================
// PART 13 - ENDING THE GAME, AND THE CONFETTI
// ===========================================================================

function endGame(didWin) {
  if (gameIsOver) return;
  gameIsOver = true;
  lockBoard = true;
  stopTimer();

  // Finishing quickly is worth extra. On a timed level every second still on
  // the clock counts double; otherwise there is a bonus for a brisk game.
  let timeBonus = 0;
  if (didWin) {
    timeBonus = currentDifficulty.timeLimit > 0
      ? timeRemaining() * 2
      : Math.max(0, pairsInGame * 10 - seconds);
    score = score + timeBonus;
  }

  resultPoints.textContent = score;
  resultPairs.textContent = pairsFound + " / " + pairsInGame;
  resultTime.textContent = formatTime(seconds);
  resultMoves.textContent = moves;
  resultStreak.textContent = bestStreak;

  resultScreen.classList.toggle("is-loss", !didWin);

  if (didWin) {
    resultTitle.textContent = "Jay Swaminarayan!";
    resultSub.textContent = timeBonus > 0
      ? "Every pair found, including a " + timeBonus + " point speed bonus."
      : "You found every pair.";

    const records = recordScore(currentCardSet.id, currentDifficulty.id,
                                score, seconds, moves);
    const badges = [];
    if (records.newBestScore) badges.push("New high score");
    if (records.newBestTime) badges.push("New fastest time");
    if (records.newBestMoves) badges.push("New fewest moves");
    resultRecord.textContent = badges.join("   ·   ");

    playWinSound();
    makeConfetti();
    announce("You found every pair. " + score + " points.");
  } else {
    resultTitle.textContent = "Time's up";
    resultSub.textContent = "You found " + pairsFound + " of " +
                            pairsInGame + " pairs. Have another go.";
    resultRecord.textContent = "";

    playLoseSound();
    announce("Time is up. You found " + pairsFound + " of " + pairsInGame + " pairs.");
  }

  renderLeaderboard();
  resultScreen.hidden = false;
  document.body.classList.add("is-dialog-open");
  window.scrollTo(0, 0);

  // Send the keyboard straight to the Play Again button.
  playAgainButton.focus();
}

const CONFETTI_COLOURS = ["#f7941d", "#e0457b", "#8b5cf6", "#2ec4b6", "#f5c542"];

function makeConfetti() {
  confettiBox.innerHTML = "";

  // Skip the whole thing if the player has asked their device for less motion.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";

    // Every piece gets its own position, colour, speed and head start, so the
    // shower looks natural instead of marching in step.
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = CONFETTI_COLOURS[i % CONFETTI_COLOURS.length];
    piece.style.animationDuration = (2.4 + Math.random() * 2.2) + "s";
    piece.style.animationDelay = (Math.random() * 1.6) + "s";
    piece.style.width = (6 + Math.random() * 8) + "px";
    piece.style.height = (10 + Math.random() * 10) + "px";

    confettiBox.appendChild(piece);
  }
}


// ===========================================================================
// PART 14 - THE SETTINGS PANEL
// ===========================================================================

// Build a row of choices out of real radio buttons, so the arrow keys and
// screen readers work with no extra effort from us.
//   describe(item) returns the small grey line under the title, or "".
function buildOptions(container, groupName, items, selectedId, describe, onChange) {
  container.innerHTML = "";

  items.forEach(function (item) {
    const label = document.createElement("label");
    label.className = "option";
    if (item.accent) label.dataset.accent = item.accent;

    const input = document.createElement("input");
    input.type = "radio";
    input.name = groupName;
    input.value = item.id;

    // Browsers try to be helpful by restoring which radio was ticked when the
    // page is refreshed. That silently overrides the choice we just set here,
    // so the pill and the description can end up disagreeing. Turning
    // autocomplete off keeps this code the single source of truth.
    input.autocomplete = "off";
    input.checked = item.id === selectedId;

    // Modern browsers highlight the chosen option on their own, but we also
    // set a class so older tablets show the selection too.
    if (input.checked) label.classList.add("is-selected");

    input.addEventListener("change", function () {
      container.querySelectorAll(".option").forEach(function (other) {
        other.classList.remove("is-selected");
      });
      label.classList.add("is-selected");
      onChange(item);
    });

    const title = document.createElement("span");
    title.className = "option-title";
    title.textContent = item.name;

    const note = document.createElement("span");
    note.className = "option-note";
    note.textContent = describe(item);

    label.appendChild(input);
    label.appendChild(title);
    label.appendChild(note);
    container.appendChild(label);
  });
}

// Read the choice straight off the option that is actually selected.
//
// Browsers sometimes restore which radio was ticked when a page reloads, and
// that restoration can happen AFTER we set the default. Rather than fight it,
// we treat the highlighted option as the truth: whatever the player can see
// selected is what they get, so the screen and the game cannot disagree.
function syncSelectionFromDom() {
  const chosenDifficulty = difficultyOptions.querySelector("input:checked");
  const chosenCardSet = cardSetOptions.querySelector("input:checked");

  if (chosenDifficulty) {
    wantedDifficulty = findById(DIFFICULTIES, chosenDifficulty.value) || wantedDifficulty;
  }
  if (chosenCardSet) {
    currentCardSet = findById(CARD_SETS, chosenCardSet.value) || currentCardSet;
  }
}

function buildSettings() {
  buildOptions(difficultyOptions, "difficulty", DIFFICULTIES, wantedDifficulty.id,
    function (item) {
      return item.columns + "×" + item.rows + " · " + item.blurb;
    },
    function (item) {
      wantedDifficulty = item;
      refreshSetDescription();
    });

  buildOptions(cardSetOptions, "cardset", CARD_SETS, currentCardSet.id,
    function (item) {
      return item.tagline;
    },
    function (item) {
      currentCardSet = item;
      refreshSetDescription();
      renderLeaderboard();
    });

  refreshSetDescription();
}

// Show the blurb for the chosen set and the rules for the chosen level, plus a
// warning if the board will have to shrink.
function refreshSetDescription() {
  syncSelectionFromDom();

  const plan = chooseGrid(currentCardSet, wantedDifficulty);

  difficultyRules.textContent = describeDifficulty(plan.difficulty);
  setDescription.textContent = currentCardSet.description +
    (plan.note ? "  " + plan.note : "");
}


// ===========================================================================
// PART 15 - SWITCHING BETWEEN THE START SCREEN AND THE GAME
// ===========================================================================

function showStartScreen() {
  stopTimer();
  gameIsOver = false;
  startScreen.hidden = false;
  gameScreen.hidden = true;
  resultScreen.hidden = true;
  newGameButton.hidden = true;
  settingsButton.hidden = true;
  confettiBox.innerHTML = "";
  document.body.classList.remove("is-dialog-open", "is-game-active");

  buildSettings();
  renderLeaderboard();
  resetIdleTimer();
  startButton.focus();
}

// Deal a brand new board using whatever is currently selected.
function newGame() {
  syncSelectionFromDom();

  const plan = chooseGrid(currentCardSet, wantedDifficulty);
  currentDifficulty = plan.difficulty;

  // Reset everything back to the start.
  stopTimer();
  endTurn();
  lockBoard = false;
  gameIsOver = false;
  pairsFound = 0;
  pairsInGame = currentDifficulty.pairs;
  moves = 0;
  seconds = 0;
  score = 0;
  streak = 0;
  bestStreak = 0;
  mismatches = 0;
  peeksLeft = currentDifficulty.peeks;

  resultScreen.hidden = true;
  confettiBox.innerHTML = "";
  document.body.classList.remove("is-dialog-open");
  document.body.classList.add("is-game-active");
  startScreen.hidden = true;
  gameScreen.hidden = false;
  newGameButton.hidden = false;
  settingsButton.hidden = false;
  setStreakNote(" ", "");

  // Tint the game screen with the colour of the set being played.
  gameScreen.dataset.accent = currentCardSet.accent || "orange";

  const boardLayout = getBoardLayout(currentDifficulty);
  gameSetName.textContent = currentCardSet.name + " · " + currentDifficulty.name +
    " · " + boardLayout.columns + " × " + boardLayout.rows;

  buildBoard(buildDeck(currentCardSet, pairsInGame), boardLayout.columns);
  updatePeekButton();
  updateStats();
  renderLeaderboard();   // keep the panel showing THIS game's set
  stopAttractMode();

  announce("New game. " + pairsInGame + " pairs to find. " +
           describeDifficulty(currentDifficulty));
}


// ===========================================================================
// PART 16 - ATTRACT MODE
// ===========================================================================
//
// If the start screen sits untouched for 30 seconds, a row of demo cards
// starts flipping gently, to catch the eye of people walking past the table.

function buildAttractStrip() {
  // The four pillars, so anyone walking past can see what the game is about.
  const faces = ["Shastra", "Siddhant", "Sanstha", "Satpurush"];

  faces.forEach(function (face, index) {
    const card = document.createElement("div");
    card.className = "attract-card";

    const inner = document.createElement("div");
    inner.className = "card-inner";
    // Stagger the flips so they ripple along the row instead of moving as one.
    inner.style.animationDelay = (index * 0.4) + "s";

    const back = document.createElement("div");
    back.className = "card-back";
    back.appendChild(createLogoMark());

    const front = document.createElement("div");
    front.className = "card-front is-word is-long";
    front.textContent = face;

    inner.appendChild(back);
    inner.appendChild(front);
    card.appendChild(inner);
    attractStrip.appendChild(card);
  });
}

function stopAttractMode() {
  attractStrip.classList.remove("is-attracting");
  clearTimeout(idleTimerId);
  idleTimerId = null;
}

function resetIdleTimer() {
  stopAttractMode();

  // Attract mode only ever runs on the start screen.
  if (startScreen.hidden) return;

  idleTimerId = setTimeout(function () {
    attractStrip.classList.add("is-attracting");
  }, ATTRACT_DELAY);
}


// ===========================================================================
// PART 17 - THE MUTE BUTTON
// ===========================================================================

function applyMuteState() {
  muteToggle.setAttribute("aria-pressed", String(isMuted));
  muteToggle.textContent = isMuted ? "Sound off" : "Sound on";
}

function toggleMute() {
  isMuted = !isMuted;
  applyMuteState();

  try {
    localStorage.setItem(MUTE_KEY, isMuted ? "yes" : "no");
  } catch (error) {
    // Storage blocked. The setting just will not survive a refresh.
  }

  // A little confirmation beep when the sound comes back on.
  if (!isMuted) {
    ensureAudio();
    playFlipSound();
  }
}

function loadMuteState() {
  try {
    isMuted = localStorage.getItem(MUTE_KEY) === "yes";
  } catch (error) {
    isMuted = false;
  }
  applyMuteState();
}


// ===========================================================================
// PART 18 - WIRING THE BUTTONS UP, AND STARTING EVERYTHING
// ===========================================================================

startButton.addEventListener("click", newGame);
newGameButton.addEventListener("click", newGame);
playAgainButton.addEventListener("click", newGame);
settingsButton.addEventListener("click", showStartScreen);
resultSettingsButton.addEventListener("click", showStartScreen);
muteToggle.addEventListener("click", toggleMute);
peekButton.addEventListener("click", usePeek);

clearScoresButton.addEventListener("click", function () {
  try {
    localStorage.removeItem(SCORES_KEY);
  } catch (error) {
    // Nothing to do.
  }
  renderLeaderboard();
  announce("Best scores cleared.");
});

// Any sign of life on the start screen resets the attract-mode countdown.
["pointerdown", "keydown", "touchstart"].forEach(function (eventName) {
  document.addEventListener(eventName, resetIdleTimer, { passive: true });
});

buildAttractStrip();
loadMuteState();
showStartScreen();
