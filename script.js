/* ================== SANAPAKETIT =================== */
const PACKS = {
  // UUSI OLETUSPAKKA
  "ÄI01": [
    { word: "analysoiminen", explanation: "Tekstin tai ilmiön erittelyä osiin ja merkitysten tarkkaa tarkastelua." },
    { word: "havainto", explanation: "Aistein tai lähteistä tehty huomio, joka toimii tulkinnan lähtökohtana." },
    { word: "päätelmä", explanation: "Havaintojen ja perustelujen pohjalta tehty johtopäätös." },
    { word: "tulkitseminen", explanation: "Merkitysten rakentamista omien tietojen ja kontekstin avulla." },
    { word: "kulttuurinen ja kriittinen lukeminen", explanation: "Tekstien tarkastelua arvojen, valtasuhteiden ja kulttuuristen taustojen läpi." },
    { word: "tekstilaji", explanation: "Tarkoitukseen vakiintunut esitystapa, jota ohjaavat tietyt konventiot." },
    { word: "käsite", explanation: "Yleistävä nimitys asialle tai ilmiölle, joka auttaa jäsentämään tietoa." },
    { word: "konteksti", explanation: "Aika, paikka ja tilanne, jotka antavat tekstille merkityksen." },
    { word: "analyyttisyys", explanation: "Kyky eritellä, vertailla ja perustella havaintoja järjestelmällisesti." },
    { word: "yleissivistys", explanation: "Laaja-alainen tietopohja ja ymmärrys yhteiskunnasta ja kulttuurista." },
    { word: "tulkinta", explanation: "Perusteltu näkemys siitä, mitä teksti tarkoittaa." },
    { word: "teksti", explanation: "Merkityksiä välittävä kokonaisuus, joka voi olla kirjoitettu, kuvallinen tai audiovisuaalinen." },
    { word: "multimodaalinen teksti", explanation: "Teksti, joka yhdistää esimerkiksi sanan, kuvan, äänen ja liikkeen." },
    { word: "otsikko", explanation: "Tiivis nimi, joka herättää kiinnostuksen ja suuntaa lukemista." },
    { word: "ingressi", explanation: "Johdantojakso, joka tiivistää sisällön tärkeimmät asiat." },
    { word: "julkaisuaika", explanation: "Ajankohta, jolloin teksti on julkaistu ja joka vaikuttaa sen tulkintaan." },
    { word: "kuva", explanation: "Visuaalinen esitys, joka välittää tietoa, tunnelmaa tai argumentteja." },
    { word: "video", explanation: "Liikkuvan kuvan ja äänen kokonaisuus, joka rakentaa merkitystä ajassa." },
    { word: "kuvaajatieto", explanation: "Tiedot kuvan tekijästä ja oikeuksista." },
    { word: "kuvateksti", explanation: "Lyhyt selostus, joka avaa tai täydentää kuvan merkitystä." },
    { word: "tekijätieto", explanation: "Tiedot teoksen laatijasta, jotka tukevat arviointia ja viittaamista." },
    { word: "jakopainikkeet", explanation: "Sivun elementit, joilla sisältöä voi jakaa eri palveluihin." },
    { word: "leipäteksti", explanation: "Varsinainen tekstiosuus, jossa asia perustellaan ja selitetään." },
    { word: "linkki", explanation: "Viittaus toiseen sisältöön, joka avautuu klikatessa." },
    { word: "grafiikka", explanation: "Piirros, kaavio tai infografiikka, joka jäsentää tietoa visuaalisesti." },
    { word: "sisältö", explanation: "Tekstin informaatio ja ideat — mitä sanotaan." },
    { word: "rakenne", explanation: "Tekstin jäsentely ja osien järjestys." },
    { word: "kieli", explanation: "Sanavalinnat, tyyli ja kieliopilliset ratkaisut, joilla merkitys rakentuu." },
    { word: "kertova teksti", explanation: "Teksti, joka kuvaa tapahtumia ja juonta tietystä näkökulmasta." },
    { word: "kuvaava teksti", explanation: "Teksti, joka havainnollistaa kohdetta aistimuksin ja yksityiskohdin." },
    { word: "kantaa ottava teksti", explanation: "Teksti, joka esittää mielipiteen ja pyrkii vaikuttamaan lukijaan." },
    { word: "pohtiva teksti", explanation: "Teksti, joka punnitsee näkökulmia ja tarkastelee aihetta monipuolisesti." },
    { word: "ohjaileva teksti", explanation: "Teksti, joka antaa ohjeita tai kehottaa toimimaan tietyllä tavalla." },
    { word: "kontekstointi", explanation: "Taustojen ja suhteiden avaamista, jotta sisältö ymmärretään oikein." },
    { word: "kohderyhmä", explanation: "Se yleisö, jolle teksti on ensisijaisesti suunnattu." },
    { word: "tavoite", explanation: "Se, mitä tekstillä halutaan saada aikaan lukijassa." },
    { word: "intertekstuaalisuus", explanation: "Tekstien väliset suhteet ja viittaukset toisiin teksteihin." },
    { word: "intertekstuaalinen viittaus", explanation: "Suora tai epäsuora maininta toisesta teoksesta merkityksen rakentamiseksi." },
    { word: "kirjoittajan ääni", explanation: "Tekstin tyyli ja asenne, joka tekee ilmaisusta tunnistettavan." },
    { word: "visuaaliset keinot", explanation: "Kuvan ja taiton valinnat, joilla ohjataan huomiota ja tulkintaa." },
    { word: "sommittelu", explanation: "Elementtien sijoittelu kokonaisuudeksi kuvan tai sivun pinnalla." },
    { word: "linjat", explanation: "Kuvaan syntyvät suuntaa ja liikettä ohjaavat viivat tai reunat." },
    { word: "muoto", explanation: "Kohteiden ääriviivat ja perusfiguurit, jotka rakentavat hahmoja." },
    { word: "liike", explanation: "Koettu tai todellinen liikkeen vaikutelma kuvassa tai videossa." },
    { word: "kuvakulma", explanation: "Kameran näkökulma ja korkeustaso, jotka ohjaavat tulkintaa." },
    { word: "terävyys", explanation: "Se, kuinka tarkkoina yksityiskohdat piirtyvät kuvassa." },
    { word: "valo", explanation: "Valon määrä ja suunta, jotka luovat tunnelman ja erottavat kohteet." },
    { word: "varjo", explanation: "Valon puutteesta syntyvät tummat alueet, jotka muotoilevat kohteita." },
    { word: "kuvan laji", explanation: "Kuvan tyyppi, kuten valokuva, piirros tai kaavio." },
    { word: "rajaus", explanation: "Se, mitä jätetään kuvaan ja mitä sen ulkopuolelle." },
    { word: "otos", explanation: "Yhtenäinen kameran käynnissäoloaika elokuvassa tai videossa." },
    { word: "kohtaus", explanation: "Useista otoksista koostuva jakso, joka kuvaa yhden tapahtumakokonaisuuden." },
    { word: "leikkaus", explanation: "Otosten yhdistäminen yhtenäiseksi jatkumoksi." },
    { word: "rytmi", explanation: "Keston, leikkausten ja liikkeen muodostama tempon tunne." },
    { word: "kameran liikkeet", explanation: "Panoroinnit, ajot ja muut liikkeet, jotka muuttavat katselukulmaa." },
    { word: "erikoistehoste", explanation: "Visuaalinen tai äänellinen efekti, jota ei saada aikaan pelkällä kuvauksella." },
    { word: "hidastus", explanation: "Liikkeen tahallinen hidastaminen korostuksen tai tunnelman vuoksi." },
    { word: "nopeutus", explanation: "Liikkeen tahallinen nopeuttaminen tehon tai komiikan vuoksi." },
    { word: "äänet", explanation: "Tehosteet ja äänimaisema, jotka tukevat kerrontaa." },
    { word: "puhe", explanation: "Dialogi tai selostus, joka välittää tietoa ja suhteita." },
    { word: "musiikki", explanation: "Sävellys, joka luo tunnelmaa ja tukee rytmiä." },
    { word: "kertojaääni", explanation: "Kertoja puhuu tekstin tai videon yli ja ohjaa tulkintaa." },
    { word: "subjektiivinen otos", explanation: "Kuvakulma, joka näyttää tapahtumat jonkun henkilön silmin." }
  ],

  /* Muut esimerkkipakat voi jättää tai poistaa; oletus on nyt ÄI01. */
  "Peruspakka": [
    { word: "Catalyst", explanation: "Aine, joka nopeuttaa kemiallista reaktiota itse muuttumatta pysyvästi." },
    { word: "Gravity", explanation: "Voima, joka vetää esineitä kohti Maan keskustaa." }
  ]
   "RUB11": [
  { word: "Sverige", explanation: "Ruotsi" },
  { word: "ett land", explanation: "maa" },
  { word: "landet", explanation: "maa (määräinen muoto)" },
  { word: "länder", explanation: "maita" },
  { word: "länderna", explanation: "maat (määräinen monikko)" },
  { word: "där", explanation: "jossa, siellä" },
  { word: "lagom", explanation: "kohtuullinen, sopiva" },
  { word: "vara", explanation: "olla" },
  { word: "är", explanation: "on" },
  { word: "var", explanation: "oli" },
  { word: "varit", explanation: "ollut" },
  { word: "bäst", explanation: "paras" },
  { word: "vår", explanation: "meidän" },
  { word: "vårt", explanation: "meidän (ett-sanojen kanssa)" },
  { word: "våra", explanation: "meidän (monikko)" },
  { word: "kär", explanation: "rakas" },
  { word: "ett grannland", explanation: "naapurimaa" },
  { word: "vi", explanation: "me" },
  { word: "ha", explanation: "olla, omistaa" },
  { word: "har", explanation: "on (omistaa)" },
  { word: "hade", explanation: "oli (omisti)" },
  { word: "haft", explanation: "ollut (omistanut)" },
  { word: "gemensamt", explanation: "yhteistä" },
  { word: "med", explanation: "kanssa" },
  { word: "en svensk", explanation: "ruotsalainen (henkilö)" },
  { word: "men", explanation: "mutta" },
  { word: "hur mycket", explanation: "kuinka paljon" },
  { word: "veta", explanation: "tietää" },
  { word: "vet", explanation: "tietää (preesens)" },
  { word: "visste", explanation: "tiesi" },
  { word: "vetat", explanation: "tiennyt" },
  { word: "egentligen", explanation: "oikeastaan" },
  { word: "dem", explanation: "heidät, heitä, heille" },
  { word: "hurdan", explanation: "millainen" },
  { word: "artig", explanation: "kohtelias" },
  { word: "de", explanation: "he, ne" },
  { word: "säga", explanation: "sanoa" },
  { word: "säger", explanation: "sanoo" },
  { word: "sade", explanation: "sanoi" },
  { word: "sagt", explanation: "sanonut" },
  { word: "alltid", explanation: "aina" },
  { word: "tack", explanation: "kiitos" },
  { word: "ursäkta", explanation: "anteeksi" },
  { word: "och", explanation: "ja" },
  { word: "var så god", explanation: "ole hyvä" },
  { word: "punktlig", explanation: "täsmällinen" },
  { word: "i", explanation: "-ssa, -ssä" },
  { word: "viktig", explanation: "tärkeä" },
  { word: "komma", explanation: "tulla" },
  { word: "kommer", explanation: "tulee" },
  { word: "kom", explanation: "tuli" },
  { word: "kommit", explanation: "tullut" },
  { word: "i tid", explanation: "ajoissa" },
  { word: "diplomatisk", explanation: "diplomaattinen" },
  { word: "tycka om", explanation: "pitää, tykätä jostakin" },
  { word: "en konflikt", explanation: "konflikti, ristiriita" },
  { word: "eller", explanation: "tai, vai" },
  { word: "bråka", explanation: "riidellä" },
  { word: "med andra människor", explanation: "muiden ihmisten kanssa" },
  { word: "en människa", explanation: "ihminen" },
  { word: "gilla", explanation: "pitää, tykätä jostakin" },
  { word: "göra", explanation: "tehdä" },
  { word: "småprata", explanation: "jutella" },
  { word: "pinsam", explanation: "kiusallinen, piinallinen" },
  { word: "om", explanation: "jos" },
  { word: "tyst", explanation: "hiljainen, äänetön" },
  { word: "kommentera", explanation: "kommentoida" },
  { word: "också", explanation: "myös" },
  { word: "gärna", explanation: "mielellään" },
  { word: "andra", explanation: "muut, toiset" },
  { word: "sporta", explanation: "urheilla" },
  { word: "idrott", explanation: "urheilu" },
  { word: "en del av", explanation: "osa jostakin" },
  { word: "de flesta", explanation: "useimmat" },
  { word: "ett liv", explanation: "elämä" },
  { word: "den populäraste sporten", explanation: "suosituin urheilulaji" },
  { word: "fotboll", explanation: "jalkapallo" },
  { word: "syssla med", explanation: "puuhata, puuhailla jonkin kanssa" },
  { word: "musik", explanation: "musiikki" },
  { word: "älska", explanation: "rakastaa" },
  { word: "allsång", explanation: "yhteislaulu" },
  { word: "många", explanation: "monet, moni" },
  { word: "känd", explanation: "tunnettu" },
  { word: "en artist", explanation: "artisti" },
  { word: "en låtskrivare", explanation: "lauluntekijä" },
  { word: "från", explanation: "-sta, -stä" },
  { word: "vara bra på", explanation: "olla hyvä jossakin" },
  { word: "utveckla", explanation: "kehittää" },
  { word: "en app", explanation: "sovellus" },
  { word: "ett spel", explanation: "peli" },
  { word: "till exempel", explanation: "esimerkiksi" },
  { word: "ge", explanation: "antaa" },
  { word: "ger", explanation: "antaa (preesens)" },
  { word: "gav", explanation: "antoi" },
  { word: "gett", explanation: "antanut" },
  { word: "positiv", explanation: "positiivinen" },
  { word: "en kommentar", explanation: "kommentti" },
  { word: "ofta", explanation: "usein" },
  { word: "snäll", explanation: "kiltti, ystävällinen" },
  { word: "en sak", explanation: "asia" },
  { word: "till varandra", explanation: "toisilleen" },
  { word: "äta", explanation: "syödä" },
  { word: "äter", explanation: "syö" },
  { word: "åt", explanation: "söi" },
  { word: "ätit", explanation: "syönyt" },
  { word: "sötsaker", explanation: "makeiset" },
  { word: "mest", explanation: "eniten" },
  { word: "godis", explanation: "karkki" },
  { word: "i hela världen", explanation: "koko maailmassa" },
  { word: "per person", explanation: "henkeä kohden" },
  { word: "på ett år", explanation: "vuodessa" },
  { word: "ett år", explanation: "vuosi" }
  ]
};

/* ========= STATE ========= */
let gameMode = null; // 'classic' | 'type' | 'alias'
let words = [];       // valitun sanapaketin kopio
let score = 0;
let currentWordIndex = 0;
let correctWords = [];
let wrongWords = [];
let answerRevealed = false;
let typedAnswer = "";

// Alias/pelaajat
const players = new Map(); // nimi -> pisteet (max 6)
let timerInterval = null;
let remainingSeconds = 180;
window.ALIAS_TIMER_SECONDS = 180;
window.__soundEnabled = false;
let currentPackKey = "ÄI01";

/* ========= DOM ========= */
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const scoreScreen = document.getElementById("score-screen");

const startClassicBtn = document.getElementById("start-classic");
const startTypeBtn    = document.getElementById("start-type");
const startAliasBtn   = document.getElementById("start-alias");

const currentPackLabel = document.getElementById("current-pack-label");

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
const quickPlayersWrap = document.getElementById("quick-players");

const quitBtn = document.getElementById("quit-btn");
const finalScoreText = document.getElementById("final-score");
const correctList = document.getElementById("correct-list");
const wrongList = document.getElementById("wrong-list");
const playersBoard = document.getElementById("players-board");
const restartBtn = document.getElementById("restart-btn");
const confettiWrap = document.getElementById("confetti");

const openSettings = document.getElementById("open-settings");
const settingsModal = document.getElementById("settings-modal");
const closeSettings = document.getElementById("close-settings");
const saveSettings = document.getElementById("save-settings");
const timerSelect = document.getElementById("timer-select");
const soundToggle = document.getElementById("sound-toggle");
const packSelect = document.getElementById("pack-select");
const darkToggle = document.getElementById("dark-toggle");
const darkStateText = document.getElementById("dark-state");

/* ========= UTILS ========= */
function shuffleArray(arr){ for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]]; } }
function formatTime(s){ const m = Math.floor(s/60).toString().padStart(2,"0"); const ss = Math.floor(s%60).toString().padStart(2,"0"); return `${m}:${ss}`; }

function beep(){
  if(!window.__soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = 880;
    o.connect(g); g.connect(ctx.destination);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime+0.02);
    o.start();
    setTimeout(()=>{ g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime+0.02); o.stop(); ctx.close(); }, 180);
  } catch(e){}
}

function clearTimer(){ if(timerInterval){ clearInterval(timerInterval); timerInterval = null; } }
function startTimer(){
  clearTimer();
  remainingSeconds = window.ALIAS_TIMER_SECONDS || 180;
  timerText.textContent = `Aikaa jäljellä: ${formatTime(remainingSeconds)}`;
  timerText.classList.remove("hidden");
  timerInterval = setInterval(()=>{
    remainingSeconds -= 1;
    timerText.textContent = `Aikaa jäljellä: ${formatTime(remainingSeconds)}`;
    if(remainingSeconds<=0){
      clearTimer(); beep();
      markUnknown(); goNext();
    }
  },1000);
}

function setCurrentPack(key){
  currentPackKey = key;
  words = (PACKS[key] || []).map(x => ({...x})); // kopio
  currentPackLabel.textContent = key;
  if (roundText) roundText.textContent = `Sanoja jäljellä: ${words.length}`;
}

function resetState(){
  score = 0; currentWordIndex = 0; correctWords=[]; wrongWords=[]; answerRevealed=false; typedAnswer="";
  clearTimer();
  wordTitle.textContent=""; explanationText.textContent="";
  scoreText.textContent="Score: 0";
  roundText.textContent=`Sanoja jäljellä: ${words.length}`;
  progressFill.style.width="0%"; timerText.classList.add("hidden");

  if(answerInput){ answerInput.value=""; answerInput.disabled=false; }
  typedAnswerText.textContent=""; typedAnswerDisplay.classList.add("hidden"); typeSelfEval.classList.add("hidden");
  classicSelfEval.classList.add("hidden"); showAnswerClassic.classList.remove("hidden");

  guesserInput.value=""; guesserSection.classList.add("hidden"); playerError.classList.add("hidden");
  renderQuickPlayers();
}

function startGame(mode){
  if(!words || words.length===0){ alert("Valitussa sanapaketissa ei ole sanoja."); return; }
  gameMode = mode;
  shuffleArray(words);
  resetState();

  startScreen.classList.add("hidden");
  scoreScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  classicControls.classList.add("hidden");
  typeControls.classList.add("hidden");
  aliasControls.classList.add("hidden");

  if(gameMode==="classic") classicControls.classList.remove("hidden");
  if(gameMode==="type")    typeControls.classList.remove("hidden");
  if(gameMode==="alias")   aliasControls.classList.remove("hidden");

  updateUI();
}

function updateUI(){
  if(currentWordIndex>=words.length){ endGame(); return; }
  const w = words[currentWordIndex];
  wordTitle.textContent = w.word;

  if(!answerRevealed){
    explanationText.textContent = (gameMode==="classic" || gameMode==="type")
      ? 'Selitys piilossa — paina "Näytä vastaus" tai "Valmis".'
      : 'Selitä sana kaverille ilman, että mainitset sanan!';
  } else { explanationText.textContent = w.explanation; }

  const remaining = words.length - currentWordIndex;
  roundText.textContent = `Sanoja jäljellä: ${remaining}`;
  scoreText.textContent = `Score: ${score}`;
  const donePct = Math.floor((currentWordIndex/words.length)*100);
  progressFill.style.width = `${donePct}%`;

  if(gameMode==="classic"){
    classicSelfEval.classList.add("hidden"); showAnswerClassic.classList.remove("hidden");
    timerText.classList.add("hidden"); clearTimer();
  }
  if(gameMode==="type"){
    answerInput.disabled=false; answerInput.value="";
    typedAnswer=""; typedAnswerText.textContent=""; typedAnswerDisplay.classList.add("hidden");
    typeSelfEval.classList.add("hidden");
    readyBtn.classList.remove("hidden"); skipAnswerBtn.classList.remove("hidden");
    timerText.classList.add("hidden"); clearTimer();
  }
  if(gameMode==="alias"){
    guesserInput.value=""; guesserSection.classList.add("hidden"); playerError.classList.add("hidden");
    renderQuickPlayers();
    startTimer();
  }
}

function revealExplanation(){ answerRevealed=true; explanationText.textContent=words[currentWordIndex].explanation; }
function goNext(){ clearTimer(); answerRevealed=false; currentWordIndex+=1; updateUI(); }
function markKnown(){ score+=1; correctWords.push(words[currentWordIndex].word); }
function markUnknown(){ wrongWords.push(words[currentWordIndex].word); }

function renderPlayersBoard(){
  const arr = Array.from(players.entries());
  arr.sort((a,b)=>b[1]-a[1]);
  if(arr.length===0){ playersBoard.innerHTML=""; return; }
  const top = arr[0];
  const rows = arr.map(([name,pts],idx)=>`
    <div class="flex items-center justify-between rounded-lg border dark:border-slate-800 p-3 ${pts===top[1] ? "bg-emerald-50 dark:bg-emerald-900/20" : "bg-white dark:bg-slate-900"}">
      <div class="flex items-center gap-3">
        <div class="h-9 w-9 rounded-full flex items-center justify-center ${pts===top[1] ? "bg-emerald-600 text-white winner-badge" : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}">
          ${idx+1}
        </div>
        <p class="font-medium">${name}</p>
      </div>
      <p class="font-bold">${pts}</p>
    </div>
  `).join("");
  playersBoard.innerHTML = `<h2 class="text-xl font-bold mb-3">Pelaajapisteet</h2><div class="grid gap-2">${rows}</div>`;
  if(top[1]>0) launchConfetti();
}

function renderQuickPlayers(){
  if(players.size===0){ quickPlayersWrap.classList.add("hidden"); quickPlayersWrap.innerHTML=""; return; }
  quickPlayersWrap.classList.remove("hidden");
  quickPlayersWrap.innerHTML="";
  Array.from(players.keys()).slice(0,6).forEach((name,idx)=>{
    const b=document.createElement("button");
    b.className="px-3 py-1 rounded border dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm";
    b.textContent = `${idx+1}. ${name}`;
    b.addEventListener("click", ()=>{
      players.set(name, (players.get(name)||0)+1);
      markKnown(); savePlayersToStorage(); goNext();
    });
    quickPlayersWrap.appendChild(b);
  });
}

function launchConfetti(){
  if(!confettiWrap) return;
  confettiWrap.innerHTML=""; confettiWrap.classList.remove("hidden");
  const colors = ["#137fec","#22c55e","#f59e0b","#ef4444","#8b5cf6","#06b6d4","#e11d48"];
  const pieces = 140;
  for(let i=0;i<pieces;i++){
    const el=document.createElement("div"); el.className="confetti";
    const size = 6 + Math.random()*8;
    el.style.width=`${size}px`; el.style.height=`${size*1.6}px`;
    el.style.left=`${Math.random()*100}%`;
    el.style.background=colors[Math.floor(Math.random()*colors.length)];
    const duration = 3 + Math.random()*3; const delay = Math.random()*0.6;
    el.style.animationDuration=`${duration}s`; el.style.animationDelay=`${delay}s`;
    confettiWrap.appendChild(el);
  }
  setTimeout(()=>confettiWrap.classList.add("hidden"), 7000);
}

function endGame(){
  clearTimer();
  gameScreen.classList.add("hidden");
  scoreScreen.classList.remove("hidden");
  finalScoreText.textContent = score;

  renderPlayersBoard();

  correctList.innerHTML = correctWords.length
    ? correctWords.map(w=>`
      <div class="flex items-center gap-3 rounded-md bg-green-50 dark:bg-green-900/20 p-3">
        <svg class="h-5 w-5 text-green-600" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>
        <p class="text-sm font-medium">${w}</p>
      </div>`).join("")
    : `<p class="text-sm text-slate-500">Ei oikein arvattuja sanoja.</p>`;

  wrongList.innerHTML = wrongWords.length
    ? wrongWords.map(w=>`
      <div class="flex items-center gap-3 rounded-md bg-red-50 dark:bg-red-900/20 p-3">
        <svg class="h-5 w-5 text-red-600" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm3.6 13.4-1.4 1.4L12 13.4l-2.2 3.4-1.4-1.4L10.6 12 7.4 8.8l1.4-1.4L12 10.6l2.2-3.2 1.4 1.4L13.4 12l2.2 3.4z"/></svg>
        <p class="text-sm font-medium">${w}</p>
      </div>`).join("")
    : `<p class="text-sm text-slate-500">Ei väärin/arvattuja sanoja.</p>`;
}

/* ====== SETTINGS & THEME ====== */
function populatePackSelect(){
  packSelect.innerHTML = "";
  Object.keys(PACKS).forEach(key=>{
    const opt = document.createElement("option");
    opt.value = key; opt.textContent = key;
    packSelect.appendChild(opt);
  });
}

function setTheme(mode){
  if(mode==="dark") document.documentElement.classList.add("dark");
  else document.documentElement.classList.remove("dark");
  darkStateText.textContent = document.documentElement.classList.contains("dark") ? "on" : "off";
}

function loadSettings(){
  const s = JSON.parse(localStorage.getItem("alias_settings")||"{}");
  const theme = s.theme || "light";
  setTheme(theme);

  // Oletuspakka = ÄI01 ellei tallennettu toisin
  const savedPack = s.packKey && PACKS[s.packKey] ? s.packKey : "ÄI01";
  packSelect.value = savedPack;
  setCurrentPack(savedPack);

  timerSelect.value = String(s.aliasTimer || 180);
  soundToggle.checked = !!s.sound;
  window.ALIAS_TIMER_SECONDS = Number(timerSelect.value);
  window.__soundEnabled = !!s.sound;
}

function saveSettingsToStorage(){
  const s = JSON.parse(localStorage.getItem("alias_settings")||"{}");
  const newS = {
    ...s,
    packKey: packSelect.value,
    aliasTimer: Number(timerSelect.value),
    sound: !!soundToggle.checked,
    theme: document.documentElement.classList.contains("dark") ? "dark" : "light"
  };
  localStorage.setItem("alias_settings", JSON.stringify(newS));
  window.ALIAS_TIMER_SECONDS = newS.aliasTimer;
  window.__soundEnabled = newS.sound;
  setCurrentPack(newS.packKey);
  currentPackLabel.textContent = newS.packKey;
}

/* ====== PERSISTENT PLAYERS ====== */
function loadPlayersFromStorage(){
  const raw = localStorage.getItem("alias_players");
  if(!raw) return;
  try {
    const obj = JSON.parse(raw);
    Object.entries(obj).forEach(([n,p])=> players.set(n, p));
  } catch {}
}
function savePlayersToStorage(){
  const obj={}; players.forEach((p,n)=> obj[n]=p);
  localStorage.setItem("alias_players", JSON.stringify(obj));
}

/* ====== EVENTS ====== */
startClassicBtn.addEventListener("click", ()=> startGame("classic"));
startTypeBtn.addEventListener("click",    ()=> startGame("type"));
startAliasBtn.addEventListener("click",   ()=> startGame("alias"));

// Classic
showAnswerClassic.addEventListener("click", ()=>{
  revealExplanation();
  showAnswerClassic.classList.add("hidden");
  classicSelfEval.classList.remove("hidden");
});
classicKnown.addEventListener("click", ()=>{ markKnown(); classicSelfEval.classList.add("hidden"); goNext(); });
classicUnknown.addEventListener("click", ()=>{ markUnknown(); classicSelfEval.classList.add("hidden"); goNext(); });

// Type
readyBtn.addEventListener("click", ()=>{
  typedAnswer = answerInput.value.trim();
  typedAnswerText.textContent = typedAnswer || "(Ei vastausta)";
  typedAnswerDisplay.classList.remove("hidden");
  revealExplanation();
  readyBtn.classList.add("hidden"); skipAnswerBtn.classList.add("hidden");
  typeSelfEval.classList.remove("hidden");
  answerInput.disabled = true;
});
skipAnswerBtn.addEventListener("click", ()=>{ markUnknown(); goNext(); });
typeKnown.addEventListener("click", ()=>{ markKnown(); typeSelfEval.classList.add("hidden"); goNext(); });
typeUnknown.addEventListener("click", ()=>{ markUnknown(); typeSelfEval.classList.add("hidden"); goNext(); });

// Alias
aliasGuessed.addEventListener("click", ()=>{
  clearTimer();
  guesserSection.classList.remove("hidden");
  playerError.classList.add("hidden");
  // Viivästetty fokus estää 'g':n lipsahtamisen nimeen
  setTimeout(()=> { guesserInput.focus(); }, 0);
  renderQuickPlayers();
});
aliasNotGuessed.addEventListener("click", ()=>{ markUnknown(); goNext(); });
assignPointBtn.addEventListener("click", ()=>{
  const name = guesserInput.value.trim();
  if(!name) return;
  if(!players.has(name) && players.size>=6){ playerError.classList.remove("hidden"); return; }
  playerError.classList.add("hidden");
  players.set(name, (players.get(name)||0)+1);
  savePlayersToStorage();
  markKnown();
  guesserInput.value=""; guesserSection.classList.add("hidden");
  goNext();
});
guesserInput.addEventListener("keydown", (e)=>{ if(e.key==="Enter") assignPointBtn.click(); });

/* --- Hotkeys, turvallisesti --- */
function isEditableTarget(el) {
  if (!el) return false;
  const tag = (el.tagName || "").toLowerCase();
  const isFormEl = tag === "input" || tag === "textarea" || tag === "select";
  const isCE = !!el.isContentEditable;
  const disabled = !!el.disabled || !!el.readOnly;
  return (isFormEl || isCE) && !disabled;
}

document.addEventListener("keydown", (e) => {
  const onGame = gameScreen && !gameScreen.classList.contains("hidden");
  if (!onGame) return;

  const typing = isEditableTarget(e.target);

  if (gameMode === "classic") {
    if (!typing && e.key === " ") {
      e.preventDefault();
      if (showAnswerClassic.classList.contains("hidden")) classicKnown.click();
      else showAnswerClassic.click();
    }
    if (!typing && e.key === "1") classicKnown.click();
    if (!typing && e.key === "2") classicUnknown.click();
    return;
  }

  if (gameMode === "type") {
    if (typing && e.target === answerInput && e.key === "Enter" && !readyBtn.classList.contains("hidden")) {
      readyBtn.click();
      return;
    }
    if (!typing && e.key.toLowerCase() === "s") { e.preventDefault(); skipAnswerBtn.click(); return; }
    if (!typing && e.key === "1") { typeKnown.click(); return; }
    if (!typing && e.key === "2") { typeUnknown.click(); return; }
    return;
  }

  if (gameMode === "alias") {
    const askingGuesser = !guesserSection.classList.contains("hidden");

    // G/N vain kun nimiä ei kirjoiteta eikä nimi-kysely ole auki
    if (!typing && !askingGuesser && e.key.toLowerCase() === "g") {
      e.preventDefault();
      aliasGuessed.click();
      return;
    }
    if (!typing && !askingGuesser && e.key.toLowerCase() === "n") {
      e.preventDefault();
      aliasNotGuessed.click();
      return;
    }

    // 1–6 pikapelaajille vain kun kysely auki ja ei kirjoiteta nimeä
    if (!typing && askingGuesser) {
      const n = Number(e.key);
      if (n >= 1 && n <= 6) {
        const btn = quickPlayersWrap.querySelectorAll("button")[n - 1];
        if (btn) btn.click();
      }
    }
  }
});

quitBtn.addEventListener("click", endGame);
restartBtn.addEventListener("click", ()=>{
  scoreScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  resetState();
});

openSettings.addEventListener("click", ()=> settingsModal.classList.remove("hidden"));
closeSettings.addEventListener("click", ()=> settingsModal.classList.add("hidden"));
saveSettings.addEventListener("click", ()=> { saveSettingsToStorage(); settingsModal.classList.add("hidden"); });

darkToggle.addEventListener("click", ()=>{
  const isDark = document.documentElement.classList.toggle("dark");
  darkStateText.textContent = isDark ? "on" : "off";
  const s = JSON.parse(localStorage.getItem("alias_settings")||"{}");
  s.theme = isDark ? "dark" : "light";
  localStorage.setItem("alias_settings", JSON.stringify(s));
});

/* ====== INIT ====== */
(function init(){
  // Täytä pakat ja lataa asetukset (oletus ÄI01)
  packSelect.innerHTML = "";
  Object.keys(PACKS).forEach(key=>{
    const opt = document.createElement("option");
    opt.value = key; opt.textContent = key;
    packSelect.appendChild(opt);
  });
  const s = JSON.parse(localStorage.getItem("alias_settings")||"{}");
  if (!s.packKey) { s.packKey = "ÄI01"; localStorage.setItem("alias_settings", JSON.stringify(s)); }
  loadSettings();

  loadPlayersFromStorage();
  renderQuickPlayers();
})();
