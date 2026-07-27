// This is where your team writes your JavaScript

// ---- Bhajan data ----
// Content teammates: add/replace bhajans here.
// Each bhajan needs: title, category, gujarati lyrics, and english transliteration.
// Use "\n" inside the strings for line breaks.
const bhajans = [
  {
    title: "Jay Sadguru Swami",
    category: "Guru Bhakti",
    gujarati: "જય સદ્‍ગુરુ સ્વામી,\nજય સદ્‍ગુરુ સ્વામી,\nઅંતર્યામી જગ સુખકારી,\nસફળ કરો સેવા અમારી.",
    english: "Jay Sadguru Swami,\nJay Sadguru Swami,\nAntaryami jag sukhkari,\nSaphad karo seva amari."
  },
  {
    title: "Ghanshyam Mukhda",
    category: "Murti Bhakti",
    gujarati: "ઘનશ્યામ મુખડા દેખ,\nમારે ધરવ ન થાય,\nપ્રભુજી મુખડા દેખ,\nમારે ધરવ ન થાય.",
    english: "Ghanshyam mukhda dekh,\nMare dharav na thay,\nPrabhuji mukhda dekh,\nMare dharav na thay."
  },
  {
    title: "Muni Bhagat",
    category: "Vairagya",
    gujarati: "મુનિ ભગત ભલા ભાવસુ,\nસમજી લેજો સાર,\nસત્સંગમાં જ સાચું સુખ,\nબીજું બધું અસાર.",
    english: "Muni Bhagat bhala bhavsu,\nSamji lejo saar,\nSatsangma ja sachu sukh,\nBiju badhu asaar."
  }
];

// ---- Grab elements from the page ----
const select = document.getElementById("bhajan-select");
const placeholderMessage = document.getElementById("placeholder-message");
const lyricsContent = document.getElementById("lyrics-content");
const bhajanTitle = document.getElementById("bhajan-title");
const lyricsGujarati = document.getElementById("lyrics-gujarati");
const lyricsEnglish = document.getElementById("lyrics-english");

// ---- Fill the dropdown with bhajan titles ----
function populateDropdown() {
  bhajans.forEach((bhajan, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = bhajan.title;
    select.appendChild(option);
  });
}

// ---- Show the selected bhajan's lyrics ----
function showBhajan(index) {
  // If nothing is selected, show the placeholder and hide lyrics
  if (index === "") {
    placeholderMessage.hidden = false;
    lyricsContent.hidden = true;
    return;
  }

  const bhajan = bhajans[index];

  bhajanTitle.textContent = bhajan.title;
  lyricsGujarati.textContent = bhajan.gujarati;
  lyricsEnglish.textContent = bhajan.english;

  placeholderMessage.hidden = true;
  lyricsContent.hidden = false;
}

// ---- Wire it up ----
select.addEventListener("change", (event) => {
  showBhajan(event.target.value);
});

populateDropdown();