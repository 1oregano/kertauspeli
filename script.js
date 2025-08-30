// ----------------- Sanat -----------------
const words = [
  { word: "Catalyst",       explanation: "Aine, joka nopeuttaa kemiallista reaktiota itse muuttumatta pysyvästi." },
  { word: "Gravity",        explanation: "Voima, joka vetää esineitä kohti Maan keskustaa." },
  { word: "Democracy",      explanation: "Hallintojärjestelmä, jossa valta on kansalla tai edustajilla." },
  { word: "Photosynthesis", explanation: "Prosessi, jossa kasvit valmistavat ravintoa valon avulla." },
  { word: "Algorithm",      explanation: "Ohjeiden tai laskutoimitusten vaiheittainen sarja ongelman ratkaisuun." },
  { word: "Momentum",       explanation: "Liikemäärä; massan ja nopeuden tulo." },
  { word: "Ecosystem",      explanation: "Eliöyhteisö ja sen eloton ympäristö vuorovaikutuksessa." }
];

// ----------------- Tila -----------------
let gameMode = null; // 'classic' | 'type' | 'alias'
let score = 0;
let currentWordIndex = 0;
let correctWords = [];
let wrongWords = [];
let answerRevealed = false;
let typedAnswer = "";

// Alias (Selitä kaverille)
const players = new Map(); // nimi -> pisteet (max 6 eri nimeä)
let timerInterval = null;
let remainingSeconds = 180;

// ----------------- DOM -----------------
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const scoreScreen = document.getElementById("score-screen");

const startClassicBtn = document.getElementById("start-classic");
const startTypeBtn = document.getElementById("start-type");
const startAliasBtn = document.getElementById("start-alias");

const roundText = document.getElementById("round-text");
const scoreText = document.getElementById("score-text");
const progressFill = document.getElementById("progress-fill");
const wordTitle = document.getElementById("word-title");
const explanationText = document.getElementById("explanation-text");
const timerText = document.getElementById("timer-text");

const classicControls = document.getElementById("classic-controls");
const showAnswerClassic = document.getElementById("show-answer-classic");
const classicSelfEval = document.getElementById("classic-self-eval");
const classicKnown = document.getElementById("classic-known");
const classicUnknown = document.getElementById("classic-unknown");

const typeControls = document.getElementById("type-controls");
const answerInput = document.getElementById("answer-input");
const readyBtn = document.getElementById("ready-btn");
const skipAnswerBtn = document.getElementById("skip-answer");
const typeSelfEval = document.getElementById("type-self-eval");
const typeKnown = document.getElementById("type-known");
const typeUnknown = document.getElementById("type-unknown");
const typedAnswerDisplay = document.getElementById("typed-answer-display");
const typedAnswerText = document.getElementById("typed-answer-text");

const aliasControls = document.getElementById("alias-controls");
const aliasGuessed = document.getElementById("alias-guessed");
const aliasNotGuessed = document.getElementById("alias-notguessed");
const guesserSection = document.getElementById("guesser-section");
const guesserInput = document.getElementById("guesser-input");
const assignPointBtn = document.getElementById("assign-point-btn");
const playerError = document.getElementById("player-error");

const quitBtn = document.getElementById("quit-btn");

const finalScoreText = document.getElementById("final-score");
const correctList = document.getElementById("correct-list");
const wrongList = document.getElementById("wrong-list");
const playersBoard = document.getElementById("players-board");
const restartBtn = document.getElementById("restart-btn");
const confettiWrap = document.getElementById("confetti");

// ----------------- Apurit -----------------
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function formatTime(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const ss = Math.floor(s % 60).toString().padStart(2, "0");
  return `${m}:${ss}`;
}

function clearTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function startTimer() {
  clearTimer();
  remainingSeconds = 180; // 3 min
  timerText.textContent = `Aikaa jäljellä: ${formatTime(remainingSeconds)}`;
  timerText.classList.remove("hidden");

  timerInterval = setInterval(() => {
    remainingSeconds -= 1;
    timerText.textContent = `Aikaa jäljellä: ${formatTime(remainingSeconds)}`;

    if (remainingSeconds <= 0) {
      clearTimer();
      // Aika loppui -> ei arvattu, siirry eteenpäin
      markUnknown();
      goNext();
    }
  }, 1000);
}

function resetState() {
  score = 0;
  currentWordIndex = 0;
  correctWords = [];
  wrongWords = [];
  answerRevealed = false;
  typedAnswer = "";
  players.clear();
  clearTimer();

  // UI reset
  wordTitle.textContent = "";
  explanationText.textContent = "";
  scoreText.textContent = "Score: 0";
  roundText.textContent = `Sanoja jäljellä: ${words.length}`;
  progressFill.style.width = "0%";
  timerText.classList.add("hidden");

  // Type-mode reset
  if (answerInput) {
    answerInput.value = "";
    answerInput.disabled = false;
  }
  typedAnswerText.textContent = "";
  typedAnswerDisplay.classList.add("hidden");
  typeSelfEval.classList.add("hidden");

  // Classic reset
  classicSelfEval.classList.add("hidden");
  showAnswerClassic.classList.remove("hidden");

  // Alias reset
  guesserInput.value = "";
  guesserSection.classList.add("hidden");
  playerError.classList.add("hidden");
}

function startGame(mode) {
  gameMode = mode;
  shuffleArray(words);
  resetState();

  startScreen.classList.add("hidden");
  scoreScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  // Näytä vain valitun moodin kontrollit
  classicControls.classList.add("hidden");
  typeControls.classList.add("hidden");
  aliasControls.classList.add("hidden");

  if (gameMode === "classic") {
    classicControls.classList.remove("hidden");
  } else if (gameMode === "type") {
    typeControls.classList.remove("hidden");
  } else if (gameMode === "alias") {
    aliasControls.classList.remove("hidden");
  }

  updateUI();
}

function updateUI() {
  if (currentWordIndex >= words.length) {
    endGame();
    return;
  }

  const w = words[currentWordIndex];
  wordTitle.textContent = w.word;

  if (!answerRevealed) {
    explanationText.textContent = (gameMode === "classic" || gameMode === "type")
      ? 'Selitys piilossa — paina "Näytä vastaus" tai "Valmis".'
      : "Selitä sana kaverille ilman, että mainitset sanan!";
  } else {
    explanationText.textContent = w.explanation;
  }

  // Laskurit
  const remaining = words.length - currentWordIndex; // sisältää nykyisen sanan
  roundText.textContent = `Sanoja jäljellä: ${remaining}`;
  scoreText.textContent = `Score: ${score}`;
  const donePct = Math.floor((currentWordIndex / words.length) * 100);
  progressFill.style.width = `${donePct}%`;

  // Moodikohtaiset tilat
  if (gameMode === "classic") {
    classicSelfEval.classList.add("hidden");
    showAnswerClassic.classList.remove("hidden");
    timerText.classList.add("hidden");
    clearTimer();
  }

  if (gameMode === "type") {
    answerInput.disabled = false;
    answerInput.value = "";
    typedAnswer = "";
    typedAnswerText.textContent = "";
    typedAnswerDisplay.classList.add("hidden");
    typeSelfEval.classList.add("hidden");
    readyBtn.classList.remove("hidden");
    skipAnswerBtn.classList.remove("hidden");
    timerText.classList.add("hidden");
    clearTimer();
  }

  if (gameMode === "alias") {
    // Aina aloitetaan 3 min ajastin per sana
    guesserInput.value = "";
    guesserSection.classList.add("hidden");
    playerError.classList.add("hidden");
    startTimer();
  }
}

function revealExplanation() {
  answerRevealed = true;
  explanationText.textContent = words[currentWordIndex].explanation;
}

function goNext() {
  clearTimer();
  answerRevealed = false;
  currentWordIndex += 1;
  updateUI();
}

function markKnown() {
  score += 1;
  correctWords.push(words[currentWordIndex].word);
}

function markUnknown() {
  wrongWords.push(words[currentWordIndex].word);
}

function renderPlayersBoard() {
  // Sorttaa pisteiden mukaan
  const arr = Array.from(players.entries()); // [ [nimi, pisteet], ... ]
  arr.sort((a, b) => b[1] - a[1]);

  if (arr.length === 0) {
    playersBoard.innerHTML = "";
    return;
  }

  const top = arr[0];
  const rows = arr.map(([name, pts], idx) => {
    const isWinner = pts === top[1];
    return `
      <div class="flex items-center justify-between rounded-lg border p-3 ${isWinner ? "bg-emerald-50" : "bg-white"}">
        <div class="flex items-center gap-3">
          <div class="h-8 w-8 rounded-full flex items-center justify-center ${isWinner ? "bg-emerald-600 text-white winner-badge" : "bg-slate-200 text-slate-700"}">
            ${idx + 1}
          </div>
          <p class="font-medium">${name}</p>
        </div>
        <p class="font-bold">${pts}</p>
      </div>
    `;
  }).join("");

  playersBoard.innerHTML = `
    <h2 class="text-xl font-bold mb-3">Pelaajapisteet</h2>
    <div class="grid gap-2">
      ${rows}
    </div>
  `;

  // Konfetti voittajalle jos on vähintään yksi piste
  if (top[1] > 0) {
    launchConfetti();
  }
}

function launchConfetti() {
  if (!confettiWrap) return;
  confettiWrap.innerHTML = "";
  confettiWrap.classList.remove("hidden");

  const colors = ["#137fec","#22c55e","#f59e0b","#ef4444","#8b5cf6","#06b6d4","#e11d48"];
  const pieces = 140;

  for (let i = 0; i < pieces; i++) {
    const el = document.createElement("div");
    el.className = "confetti";
    const size = 6 + Math.random() * 8;
    el.style.width = `${size}px`;
    el.style.height = `${size*1.6}px`;
    el.style.left = `${Math.random() * 100}%`;
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    const duration = 3 + Math.random() * 3;   // 3–6s
    const delay = Math.random() * 0.6;        // 0–0.6s
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${delay}s`;
    confettiWrap.appendChild(el);
  }

  // Piilota konfetti hetken päästä
  setTimeout(() => confettiWrap.classList.add("hidden"), 7000);
}

function endGame() {
  clearTimer();

  gameScreen.classList.add("hidden");
  scoreScreen.classList.remove("hidden");

  finalScoreText.textContent = score;

  // Pelaajat
  renderPlayersBoard();

  // Sanalistat
  correctList.innerHTML = correctWords.length
    ? correctWords.map(w => `
      <div class="flex items-center gap-3 rounded-md bg-green-50 p-3">
        <svg class="h-5 w-5 text-green-500" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>
        <p class="text-sm font-medium">${w}</p>
      </div>`).join("")
    : `<p class="text-sm text-gray-500">Ei oikein arvattuja sanoja.</p>`;

  wrongList.innerHTML = wrongWords.length
    ? wrongWords.map(w => `
      <div class="flex items-center gap-3 rounded-md bg-red-50 p-3">
        <svg class="h-5 w-5 text-red-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm3.6 13.4-1.4 1.4L12 13.4l-2.2 3.4-1.4-1.4L10.6 12 7.4 8.8l1.4-1.4L12 10.6l2.2-3.2 1.4 1.4L13.4 12l2.2 3.4z"/></svg>
        <p class="text-sm font-medium">${w}</p>
      </div>`).join("")
    : `<p class="text-sm text-gray-500">Ei väärin/arvattuja sanoja.</p>`;
}

// ----------------- Tapahtumat -----------------
startClassicBtn.addEventListener("click", () => startGame("classic"));
startTypeBtn.addEventListener("click",    () => startGame("type"));
startAliasBtn.addEventListener("click",   () => startGame("alias"));

// Classic flow
showAnswerClassic.addEventListener("click", () => {
  revealExplanation();
  showAnswerClassic.classList.add("hidden");
  classicSelfEval.classList.remove("hidden");
});
classicKnown.addEventListener("click", () => {
  markKnown();
  classicSelfEval.classList.add("hidden");
  goNext();
});
classicUnknown.addEventListener("click", () => {
  markUnknown();
  classicSelfEval.classList.add("hidden");
  goNext();
});

// Type flow
readyBtn?.addEventListener("click", () => {
  typedAnswer = answerInput.value.trim();
  typedAnswerText.textContent = typedAnswer || "(Ei vastausta)";
  typedAnswerDisplay.classList.remove("hidden");
  revealExplanation();

  // Piilota ready/skip, näytä itsearvio
  readyBtn.classList.add("hidden");
  skipAnswerBtn.classList.add("hidden");
  typeSelfEval.classList.remove("hidden");
  answerInput.disabled = true;
});
skipAnswerBtn?.addEventListener("click", () => {
  markUnknown();
  goNext();
});
typeKnown.addEventListener("click", () => {
  markKnown();
  typeSelfEval.classList.add("hidden");
  goNext();
});
typeUnknown.addEventListener("click", () => {
  markUnknown();
  typeSelfEval.classList.add("hidden");
  goNext();
});

// Alias flow
aliasGuessed.addEventListener("click", () => {
  // Pysäytä ajastin, kysy kuka arvasi
  clearTimer();
  guesserSection.classList.remove("hidden");
  playerError.classList.add("hidden");
  guesserInput.focus();
});
aliasNotGuessed.addEventListener("click", () => {
  markUnknown();
  goNext();
});

assignPointBtn.addEventListener("click", () => {
  const name = guesserInput.value.trim();
  if (!name) return;

  if (!players.has(name) && players.size >= 6) {
    playerError.classList.remove("hidden");
    return;
  }
  playerError.classList.add("hidden");

  // Lisää piste pelaajalle
  const curr = players.get(name) || 0;
  players.set(name, curr + 1);

  // Merkitse sana oikein ja siirry
  markKnown();
  guesserInput.value = "";
  guesserSection.classList.add("hidden");
  goNext();
});

// Enter-näppäin lisää pisteen
guesserInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    assignPointBtn.click();
  }
});

// Quit & Restart
quitBtn.addEventListener("click", endGame);
restartBtn.addEventListener("click", () => {
  scoreScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  resetState();
});
