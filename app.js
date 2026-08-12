/* ============ Storage ============ */
const LS_WORDS = 'wk_custom_words';
const LS_SRS = 'wk_srs';

function loadCustomWords(){
  try { return JSON.parse(localStorage.getItem(LS_WORDS) || '[]'); } catch(e){ return []; }
}
function saveCustomWords(list){ localStorage.setItem(LS_WORDS, JSON.stringify(list)); }

function loadSRS(){
  try { return JSON.parse(localStorage.getItem(LS_SRS) || '{}'); } catch(e){ return {}; }
}
function saveSRS(data){ localStorage.setItem(LS_SRS, JSON.stringify(data)); }

let customWords = loadCustomWords();
let srs = loadSRS();
let allWords = WORDS.concat(customWords);

/* ============ Plural / diff helpers ============ */
function boldDiff(a, b){
  // LCS-based diff: bolds the parts of b that are NOT shared (in order) with a,
  // so umlauts, insertions, and endings are highlighted precisely.
  if(!a || !b) return b || '';
  const n = a.length, m = b.length;
  const dp = Array.from({length:n+1}, () => new Array(m+1).fill(0));
  for(let i=1;i<=n;i++){
    for(let j=1;j<=m;j++){
      dp[i][j] = a[i-1]===b[j-1] ? dp[i-1][j-1]+1 : Math.max(dp[i-1][j], dp[i][j-1]);
    }
  }
  let i=n, j=m;
  const matchedB = new Array(m).fill(false);
  while(i>0 && j>0){
    if(a[i-1]===b[j-1]){ matchedB[j-1]=true; i--; j--; }
    else if(dp[i-1][j] >= dp[i][j-1]) i--;
    else j--;
  }
  let out='', k=0;
  while(k<m){
    if(matchedB[k]){ out+=b[k]; k++; }
    else { let start=k; while(k<m && !matchedB[k]) k++; out += `<b>${b.slice(start,k)}</b>`; }
  }
  return out;
}

function superlativeDiffHTML(word, superlative){
  const m = /^am\s+(.+)$/i.exec(superlative || '');
  if(!m) return boldDiff(word, superlative);
  return 'am ' + boldDiff(word, m[1]);
}

/* ============ Dictionary index (for click-to-lookup) ============ */
let dictIndex = {};
function buildDictIndex(){
  dictIndex = {};
  const add = (key, entry) => {
    if(!key) return;
    const k = key.toLowerCase().replace(/[.,!?;:]/g,'');
    if(!dictIndex[k]) dictIndex[k] = [];
    if(!dictIndex[k].includes(entry)) dictIndex[k].push(entry);
  };
  allWords.forEach(w => {
    if(w.type === 'noun'){
      add(w.singular, w);
      if(w.plural) add(w.plural, w);
      if(w.feminine){ add(w.feminine.singular, w); add(w.feminine.plural, w); }
    } else if(w.type === 'verb'){
      add(w.infinitive, w);
      [w.transitive, w.intransitive].forEach(c => {
        if(!c) return;
        [c.present3, c.past, c.perfect].forEach(form => {
          if(!form) return;
          form.split(' ').forEach(part => add(part, w));
        });
      });
      if(w.prefix) add(w.prefix, w);
    } else if(w.type === 'adj'){
      add(w.word, w); add(w.comparative, w); add(w.superlative, w);
      add(w.word.replace('am ',''), w);
    }
  });
}
buildDictIndex();

/* ============ View state ============ */
let currentView = 'browse';
let filters = { type:'', level:'', theme:'', prep:'', q:'' };
let reviewMode = 'cards'; // 'cards' | 'sentences'
let reviewDirection = localStorage.getItem('wk_direction') || 'mixed'; // 'de2en' | 'en2de' | 'mixed'
let reviewQueue = [];
let reviewIdx = 0;
let currentReviewWord = null;
let currentReviewSense = null;

const root = document.getElementById('app');

/* ============ Rendering: headword markup ============ */
function nounHeadwordHTML(w){
  const article = `<span class="article">${w.article}</span>`;
  return `${article} ${w.singular}`;
}
function verbHeadwordHTML(w){
  let base;
  if(w.separable && w.prefix && w.infinitive.startsWith(w.prefix)){
    const stem = w.infinitive.slice(w.prefix.length);
    base = `<span class="prefix">${w.prefix}</span><span class="dot">·</span>${stem}`;
  } else {
    base = w.infinitive;
  }
  return w.reflexive ? `<span class="reflexive-sich">sich</span> ${base}` : base;
}

function verbRoot(w){
  if(w.separable && w.prefix && w.infinitive.startsWith(w.prefix)) return w.infinitive.slice(w.prefix.length);
  return w.infinitive;
}

function prepChipsHTML(m){
  if(!m.prepGroups || !m.prepGroups.length) return '';
  return m.prepGroups.map(g => `<button class="prep-chip" data-prep="${escapeAttr(g)}">${g}</button>`).join(' ');
}

function patternLineHTML(m){
  if(!m.pattern) return '';
  return `<div class="pattern-badge">${m.pattern}${m.prepGroups && m.prepGroups.length ? ` ${prepChipsHTML(m)}` : ''}</div>`;
}

function familyChipsHTML(w){
  if(w.type !== 'verb') return '';
  const root = verbRoot(w);
  const relatives = allWords.filter(o => o.type === 'verb' && o.id !== w.id && verbRoot(o) === root);
  if(relatives.length === 0) return '';
  const chips = relatives.map(r => `<button class="family-chip" data-root="${escapeAttr(root)}">${verbHeadwordHTML(r)}</button>`).join(' ');
  return `<div class="family-block"><span class="mono" style="font-size:.62rem;color:var(--text-muted);text-transform:uppercase;">same root: ${root}</span><div class="family-chips">${chips}</div></div>`;
}

function nounSublineHTML(w){
  let parts = [];
  if(w.plural){
    parts.push(`die ${boldDiff(w.singular, w.plural)} ${speakBtn(w.plural, 'sm')}`);
  } else {
    parts.push('no plural');
  }
  if(w.genitive){ parts.push(`des ${boldDiff(w.singular, w.genitive)}`); }
  parts.push(`<span class="meaning">${w.meaning}</span>${w.meaning_fa ? ` &nbsp;·&nbsp; <span class="fa">${w.meaning_fa}</span>` : ''}`);
  return parts.join(' &nbsp;·&nbsp; ');
}

function speakTextFor(w){
  if(w.type === 'noun') return w.singular;
  if(w.type === 'verb') return w.reflexive ? `sich ${w.infinitive}` : w.infinitive;
  return w.word;
}

function escapeAttr(text){
  return String(text || '').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function speakBtn(text, size){
  if(!text) return '';
  return `<button class="speak-btn${size==='sm' ? ' speak-btn-sm' : ''}" data-speak="${escapeAttr(text)}" aria-label="Pronounce">🔊</button>`;
}

let speechRate = parseFloat(localStorage.getItem('wk_speed')) || 0.88;

let cachedVoices = [];
let voicesReady = false;
let pendingUtterance = null; // kept alive on purpose — Chrome/Android can silently drop
                              // an utterance if it's garbage-collected before it finishes

function primeVoices(){
  if(!('speechSynthesis' in window)) return;
  cachedVoices = window.speechSynthesis.getVoices();
  if(cachedVoices.length) voicesReady = true;
}
if('speechSynthesis' in window){
  primeVoices();
  window.speechSynthesis.onvoiceschanged = () => { primeVoices(); };
}

function speak(text){
  if(!text) return;
  if(!('speechSynthesis' in window)){
    alert('این مرورگر از قابلیت خواندن متن (Text-to-Speech) پشتیبانی نمی‌کند.');
    return;
  }
  const synth = window.speechSynthesis;
  const fire = () => {
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    utter.rate = speechRate;
    const voices = cachedVoices.length ? cachedVoices : synth.getVoices();
    const deVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('de'));
    if(deVoice) utter.voice = deVoice;
    let started = false;
    utter.onstart = () => { started = true; };
    utter.onend = () => { pendingUtterance = null; };
    utter.onerror = () => { pendingUtterance = null; showSpeechHint(); };
    pendingUtterance = utter; // hold a strong reference until it's done
    synth.speak(utter);
    setTimeout(() => { if(!started) showSpeechHint(); }, 1200);
  };
  // Chrome sometimes needs a beat after cancel() before speak() actually plays.
  setTimeout(fire, 30);
}

function showSpeechHint(){
  alert('صدای آلمانی روی این دستگاه پیدا نشد.\n\nراهنما: به Settings ← Language & input (یا General management) ← Text-to-speech output بروید، موتور را روی "Google Text-to-Speech Engine" بگذارید، روی آیکون تنظیمات آن بزنید و زبان "Deutsch (Germany)" را نصب کنید. سپس دوباره امتحان کنید.');
}

/* ============ Card rendering (Browse) ============ */
function renderWordCard(w){
  const div = document.createElement('div');
  div.className = 'card';
  div.dataset.id = w.id;

  let headwordHTML, sublineHTML, detailHTML;

  if(w.type === 'noun'){
    headwordHTML = nounHeadwordHTML(w);
    sublineHTML = nounSublineHTML(w);
    let femHTML = '';
    if(w.feminine){
      femHTML = `<div class="sentence"><span class="mono" style="font-size:.68rem;color:var(--text-muted);text-transform:uppercase;">feminine</span><br>
        die ${w.feminine.singular} &nbsp;·&nbsp; die ${boldDiff(w.feminine.singular, w.feminine.plural)}</div>`;
    }
    detailHTML = `
      ${femHTML}
      <div class="sentence">${sentenceBlockHTML(w.example_de, w.example_en, w.example_fa)}</div>
    `;
  } else if(w.type === 'verb'){
    headwordHTML = verbHeadwordHTML(w);
    sublineHTML = `<span class="meaning">${w.meanings[0].sense}</span>${w.meanings[0].sense_fa ? ` &nbsp;·&nbsp; <span class="fa">${w.meanings[0].sense_fa}</span>` : ''}${w.separable ? ' &nbsp;·&nbsp; <span class="mono" style="font-size:.65rem;color:var(--rust);text-transform:uppercase;">separable</span>' : ''}${w.reflexive ? ' &nbsp;·&nbsp; <span class="mono" style="font-size:.65rem;color:var(--green);text-transform:uppercase;">reflexive</span>' : ''}`;
    const senseBlocks = w.meanings.map((m,i) => `
      <div class="sense-block">
        <span class="sense-num">${i+1}</span> <b>${m.sense}</b>${m.sense_fa ? ` &nbsp;·&nbsp; <span class="fa" style="display:inline;">${m.sense_fa}</span>` : ''}
        ${patternLineHTML(m)}
        <div class="sentence">${sentenceBlockHTML(m.example_de, m.example_en, m.example_fa)}</div>
      </div>`).join('');
    const conjRows = (label, c) => c ? `
      <tr><td class="mono" style="text-transform:uppercase;font-size:.68rem;color:var(--text-muted);">${label}</td><td>${c.present3} ${speakBtn(c.present3,'sm')}</td><td>${c.past} ${speakBtn(c.past,'sm')}</td><td>${c.perfect} ${speakBtn(c.perfect,'sm')}</td></tr>` : '';
    detailHTML = `
      ${senseBlocks}
      <table class="conj-table">
        <tr><th></th><th>present (er/sie/es)</th><th>simple past</th><th>perfect</th></tr>
        ${conjRows('intrans.', w.intransitive)}
        ${conjRows('trans.', w.transitive)}
      </table>
      ${familyChipsHTML(w)}
    `;
  } else { // adj
    headwordHTML = w.word;
    sublineHTML = `compar. ${boldDiff(w.word, w.comparative)} ${speakBtn(w.comparative,'sm')} &nbsp;·&nbsp; superl. ${superlativeDiffHTML(w.word, w.superlative)} ${speakBtn(w.superlative,'sm')} &nbsp;·&nbsp; <span class="meaning">${w.meaning}</span>${w.meaning_fa ? ` &nbsp;·&nbsp; <span class="fa">${w.meaning_fa}</span>` : ''}`;
    detailHTML = `<div class="sentence">${sentenceBlockHTML(w.example_de, w.example_en, w.example_fa)}</div>`;
  }
  if(w.grammar_fa){
    detailHTML += `<details class="grammar-note"><summary class="mono grammar-label">📌 نکته گرامری (لمس کنید)</summary><span class="fa">${w.grammar_fa}</span></details>`;
  }

  div.innerHTML = `
    <span class="tab">${w.theme}</span>
    <span class="level-stamp">${w.level}</span>
    <div class="headword">${headwordHTML} ${w.ipa ? `<span class="ipa">[${w.ipa}]</span>` : ''} <button class="speak-btn" data-speak="${speakTextFor(w)}" aria-label="Pronounce">🔊</button></div>
    <div class="subline">${sublineHTML}</div>
    <div class="detail">${detailHTML}</div>
  `;

  div.addEventListener('click', (e) => {
    if(e.target.closest('.word') || e.target.closest('.speak-btn') || e.target.closest('.family-chip') || e.target.closest('.prep-chip') || e.target.closest('.grammar-note')) return;
    div.classList.toggle('open');
  });

  return div;
}

function sentenceBlockHTML(de, en, fa){
  return `<span class="de-line">${linkifySentence(de)} ${speakBtn(de, 'sm')}</span><br><span class="en">${en}</span>${fa ? ` &nbsp;·&nbsp; <span class="fa">${fa}</span>` : ''}`;
}

function linkifySentence(sentence){
  if(!sentence) return '';
  return sentence.split(/(\s+)/).map(tok => {
    if(/^\s+$/.test(tok) || tok === '') return tok;
    const clean = tok.replace(/[.,!?;:„“"]/g,'');
    if(!clean) return tok;
    return `<span class="word" data-lookup="${clean.toLowerCase()}">${tok}</span>`;
  }).join('');
}

/* ============ Browse view ============ */
function getThemes(){
  return [...new Set(allWords.map(w => w.theme))].sort();
}

function getPrepGroups(){
  const set = new Set();
  allWords.filter(w => w.type === 'verb').forEach(w => {
    (w.meanings||[]).forEach(m => (m.prepGroups||[]).forEach(g => set.add(g)));
  });
  return [...set].sort();
}

function wordHasPrepGroup(w, group){
  if(w.type !== 'verb') return false;
  return (w.meanings||[]).some(m => (m.prepGroups||[]).includes(group));
}

function filteredWords(){
  return allWords.filter(w => {
    if(filters.type && w.type !== filters.type) return false;
    if(filters.level && w.level !== filters.level) return false;
    if(filters.theme && w.theme !== filters.theme) return false;
    if(filters.prep && !wordHasPrepGroup(w, filters.prep)) return false;
    if(filters.q){
      const q = filters.q.toLowerCase();
      const hay = [w.singular,w.infinitive,w.word,w.meaning,w.theme].filter(Boolean).join(' ').toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderBrowse(){
  const themes = getThemes();
  const prepGroups = getPrepGroups();
  root.innerHTML = `
    <input class="searchbox" id="searchbox" placeholder="Search words or meanings…" value="${filters.q}">
    <div class="filters">
      <select id="f-type">
        <option value="">All types</option>
        <option value="noun">Nouns</option>
        <option value="verb">Verbs</option>
        <option value="adj">Adjectives</option>
      </select>
      <select id="f-level">
        <option value="">All levels</option>
        ${['A1','A2','B1','B2','C1','C2'].map(l=>`<option value="${l}">${l}</option>`).join('')}
      </select>
      <select id="f-theme">
        <option value="">All themes</option>
        ${themes.map(t=>`<option value="${t}">${t}</option>`).join('')}
      </select>
      <select id="f-prep">
        <option value="">All prepositions</option>
        ${prepGroups.map(g=>`<option value="${g}">Verben mit ${g}</option>`).join('')}
      </select>
    </div>
    <div class="count-line" id="count-line"></div>
    <div id="card-list"></div>
  `;
  document.getElementById('f-type').value = filters.type;
  document.getElementById('f-level').value = filters.level;
  document.getElementById('f-theme').value = filters.theme;
  document.getElementById('f-prep').value = filters.prep;

  document.getElementById('searchbox').addEventListener('input', e => { filters.q = e.target.value; renderCardList(); updateCount(); });
  document.getElementById('f-type').addEventListener('change', e => { filters.type = e.target.value; renderCardList(); updateCount(); });
  document.getElementById('f-level').addEventListener('change', e => { filters.level = e.target.value; renderCardList(); updateCount(); });
  document.getElementById('f-theme').addEventListener('change', e => { filters.theme = e.target.value; renderCardList(); updateCount(); });
  document.getElementById('f-prep').addEventListener('change', e => { filters.prep = e.target.value; renderCardList(); updateCount(); });

  renderCardList();
  updateCount();
}

function updateCount(){
  const n = filteredWords().length;
  document.getElementById('count-line').textContent = `${n} word${n===1?'':'s'}`;
}

function renderCardList(){
  const list = document.getElementById('card-list');
  list.innerHTML = '';
  const words = filteredWords();
  if(words.length === 0){
    list.innerHTML = `<div class="empty-state">No cards match these filters.</div>`;
    return;
  }
  words.forEach(w => list.appendChild(renderWordCard(w)));
  list.addEventListener('click', handleWordLookupClick);
}

/* ============ Lookup popup ============ */
function handleWordLookupClick(e){
  const el = e.target.closest('.word');
  if(!el) return;
  e.stopPropagation();
  openLookup(el.dataset.lookup);
}

async function openLookup(term){
  const overlay = document.getElementById('popup-overlay');
  const body = document.getElementById('popup-body');
  overlay.classList.remove('hidden');
  const local = dictIndex[term];
  if(local && local.length){
    const w = local[0];
    let quick = '';
    if(w.type==='noun') quick = `${w.article} ${w.singular}${w.plural ? ' · pl. '+w.plural : ''} — ${w.meaning}`;
    else if(w.type==='verb') quick = `${w.infinitive} — ${w.meanings[0].sense}`;
    else quick = `${w.word} — ${w.meaning}`;
    body.innerHTML = `<h3>${term}</h3><div class="src">from your deck</div><p>${quick}</p>`;
    return;
  }
  body.innerHTML = `<h3>${term}</h3><div class="src">looking up…</div>`;
  try{
    const res = await fetch(`https://de.wiktionary.org/api/rest_v1/page/summary/${encodeURIComponent(term)}`);
    if(!res.ok) throw new Error('not found');
    const data = await res.json();
    const extract = (data.extract || '').split('. ').slice(0,2).join('. ');
    body.innerHTML = `<h3>${data.title || term}</h3><div class="src">Wiktionary</div><p>${extract || 'No summary available.'}</p>`;
  } catch(err){
    body.innerHTML = `<h3>${term}</h3><div class="src">not found</div><p>Not in your deck, and the online dictionary couldn't be reached. Add it yourself from the + tab.</p>`;
  }
}

/* ============ Review mode ============ */
function isDue(id){
  const rec = srs[id];
  if(!rec) return true;
  return new Date(rec.due) <= new Date();
}

function buildReviewQueue(){
  reviewQueue = allWords.filter(w => isDue(w.id));
  // shuffle
  for(let i=reviewQueue.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [reviewQueue[i],reviewQueue[j]] = [reviewQueue[j],reviewQueue[i]];
  }
  reviewIdx = 0;
}

function scheduleWord(id, rating){
  const intervals = [0,1,3,7,14,30];
  let rec = srs[id] || { box:0 };
  if(rating === 'again') rec.box = 0;
  else if(rating === 'hard') rec.box = Math.max(0, rec.box);
  else if(rating === 'good') rec.box = Math.min(5, rec.box+1);
  else if(rating === 'easy') rec.box = Math.min(5, rec.box+2);
  const days = intervals[rec.box];
  const due = new Date();
  if(rating === 'again'){ due.setMinutes(due.getMinutes()+10); }
  else { due.setDate(due.getDate()+days); }
  rec.due = due.toISOString();
  srs[id] = rec;
  saveSRS(srs);
}

function renderReview(){
  root.innerHTML = `
    <div class="toggle-mode">
      <button id="mode-cards" class="${reviewMode==='cards'?'active':''}">Word cards</button>
      <button id="mode-sentences" class="${reviewMode==='sentences'?'active':''}">Sentences</button>
    </div>
    ${reviewMode==='cards' ? `
    <div class="toggle-mode" id="direction-toggle">
      <button data-dir="de2en" class="${reviewDirection==='de2en'?'active':''}">DE → EN</button>
      <button data-dir="en2de" class="${reviewDirection==='en2de'?'active':''}">EN → DE</button>
      <button data-dir="mixed" class="${reviewDirection==='mixed'?'active':''}">Mixed</button>
    </div>` : ''}
    <div class="review-shell" id="review-shell"></div>
  `;
  document.getElementById('mode-cards').onclick = () => { reviewMode='cards'; reviewIdx=0; buildReviewQueue(); renderReview(); };
  document.getElementById('mode-sentences').onclick = () => { reviewMode='sentences'; reviewIdx=0; buildReviewQueue(); renderReview(); };
  const dirToggle = document.getElementById('direction-toggle');
  if(dirToggle){
    dirToggle.querySelectorAll('button').forEach(btn => {
      btn.onclick = () => {
        reviewDirection = btn.dataset.dir;
        localStorage.setItem('wk_direction', reviewDirection);
        reviewIdx = 0;
        renderReview();
      };
    });
  }

  if(reviewQueue.length === 0 && reviewIdx === 0) buildReviewQueue();
  showReviewCard();
}

function cardDirectionFor(word){
  if(reviewDirection === 'mixed'){
    // stable per-card-per-session choice so it doesn't flicker on re-render
    if(!word._dir) word._dir = Math.random() < 0.5 ? 'de2en' : 'en2de';
    return word._dir;
  }
  return reviewDirection;
}

function showReviewCard(){
  const shell = document.getElementById('review-shell');
  if(!shell) return;
  if(reviewIdx >= reviewQueue.length){
    shell.innerHTML = `
      <div class="empty-state">
        ${reviewQueue.length===0 ? 'All caught up. No cards are due right now.' : 'Session complete — nice work.'}
      </div>
      <button class="btn btn-secondary" id="review-again-btn" style="margin-top:10px;">Review all words anyway</button>
    `;
    document.getElementById('review-again-btn').onclick = () => {
      reviewQueue = allWords.slice();
      for(let i=reviewQueue.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [reviewQueue[i],reviewQueue[j]]=[reviewQueue[j],reviewQueue[i]]; }
      reviewIdx = 0;
      showReviewCard();
    };
    return;
  }
  currentReviewWord = reviewQueue[reviewIdx];
  const w = currentReviewWord;

  if(reviewMode === 'cards'){
    const direction = cardDirectionFor(w);
    let promptWord, hint, directionLabel, showAudio = true;
    if(direction === 'de2en'){
      if(w.type==='noun'){ promptWord = w.singular; hint='Guess the article, plural & meaning'; }
      else if(w.type==='verb'){ promptWord = w.reflexive ? `sich ${w.infinitive}` : w.infinitive; hint='Guess the meaning & conjugation'; }
      else { promptWord = w.word; hint='Guess the meaning, comparative & superlative'; }
      directionLabel = `${w.type} · DE → EN`;
    } else {
      showAudio = false; // prompt text is English/Farsi here — nothing German to pronounce yet
      if(w.type==='noun'){ promptWord = w.meaning; hint='Guess the German word, article & plural'; }
      else if(w.type==='verb'){ promptWord = w.meanings[0].sense; hint='Guess the German infinitive'; }
      else { promptWord = w.meaning; hint='Guess the German word, comparative & superlative'; }
      directionLabel = `${w.type} · EN → DE`;
    }

    shell.innerHTML = `
      <div class="review-progress">${reviewIdx+1} / ${reviewQueue.length} · ${w.theme} · ${w.level}</div>
      <div class="review-card" id="rcard">
        <span class="tab">${w.theme}</span>
        <div class="prompt-label">${directionLabel}</div>
        <div class="prompt-word">${promptWord} ${showAudio ? speakBtn(w.type==='verb' ? speakTextFor(w) : promptWord, '') : ''}</div>
        ${showAudio && w.ipa ? `<div class="ipa" style="text-align:center;">[${w.ipa}]</div>` : ''}
        <div class="guess-hint">${hint}</div>
        <div class="answer" id="answer"></div>
      </div>
      <div class="btn-row" id="reveal-row"><button class="btn btn-primary" id="reveal-btn">Reveal</button></div>
      <div class="rate-row hidden" id="rate-row" style="display:none;"></div>
    `;
    document.getElementById('answer').innerHTML = buildCardAnswerHTML(w);
    document.getElementById('reveal-btn').onclick = revealCurrent;
  } else {
    // sentence mode
    const senseData = w.type==='verb' ? w.meanings[Math.floor(Math.random()*w.meanings.length)] : w;
    currentReviewSense = senseData;
    const deSentence = senseData.example_de;
    const enSentence = senseData.example_en;
    const faSentence = senseData.example_fa;
    shell.innerHTML = `
      <div class="review-progress">${reviewIdx+1} / ${reviewQueue.length} · ${w.theme} · ${w.level}</div>
      <div class="review-card" id="rcard">
        <span class="tab">${w.theme}</span>
        <div class="prompt-label">German sentence</div>
        <div class="sentence-block" id="de-sentence">${linkifySentence(deSentence)} ${speakBtn(deSentence,'sm')}</div>
        <div class="guess-hint">Guess the translation</div>
        <div class="answer" id="answer"><div class="sentence-block">${enSentence}${faSentence ? ` &nbsp;·&nbsp; <span class="fa">${faSentence}</span>` : ''}</div></div>
      </div>
      <div class="btn-row" id="reveal-row"><button class="btn btn-primary" id="reveal-btn">Reveal</button></div>
      <div class="rate-row hidden" id="rate-row" style="display:none;"></div>
    `;
    document.getElementById('de-sentence').addEventListener('click', handleWordLookupClick);
    document.getElementById('reveal-btn').onclick = revealCurrent;
  }
}

function buildCardAnswerHTML(w){
  let footer = w.grammar_fa ? `<details class="grammar-note"><summary class="mono grammar-label">📌 نکته گرامری (لمس کنید)</summary><span class="fa">${w.grammar_fa}</span></details>` : '';
  if(w.type === 'noun'){
    let out = `<div style="text-align:center;"><span class="headword" style="font-size:1.2rem;">${nounHeadwordHTML(w)}</span>${w.ipa ? ` <span class="ipa">[${w.ipa}]</span>` : ''} ${speakBtn(w.singular,'sm')}</div>`;
    out += `<div class="subline" style="text-align:center;">${nounSublineHTML(w)}</div>`;
    if(w.feminine){
      out += `<div class="subline" style="text-align:center;">feminine: die ${w.feminine.singular} · die ${boldDiff(w.feminine.singular, w.feminine.plural)}</div>`;
    }
    out += `<div class="sentence" style="text-align:center;">${sentenceBlockHTML(w.example_de, w.example_en, w.example_fa)}</div>`;
    return out + footer;
  }
  if(w.type === 'verb'){
    let out = `<div style="text-align:center;"><span class="headword" style="font-size:1.2rem;">${verbHeadwordHTML(w)}</span>${w.ipa ? ` <span class="ipa">[${w.ipa}]</span>` : ''} ${speakBtn(w.infinitive,'sm')}</div>`;
    out += w.meanings.map((m,i)=>`<div class="sense-block"><span class="sense-num">${i+1}</span> <b>${m.sense}</b>${m.sense_fa ? ` &nbsp;·&nbsp; <span class="fa" style="display:inline;">${m.sense_fa}</span>` : ''}${patternLineHTML(m)}</div>`).join('');
    const conjRows = (label,c) => c ? `<tr><td class="mono" style="text-transform:uppercase;font-size:.65rem;color:var(--text-muted);">${label}</td><td>${c.present3} ${speakBtn(c.present3,'sm')}</td><td>${c.past} ${speakBtn(c.past,'sm')}</td><td>${c.perfect} ${speakBtn(c.perfect,'sm')}</td></tr>` : '';
    out += `<table class="conj-table"><tr><th></th><th>present</th><th>past</th><th>perfect</th></tr>${conjRows('intrans.',w.intransitive)}${conjRows('trans.',w.transitive)}</table>`;
    out += familyChipsHTML(w);
    return out + footer;
  }
  // adj
  return `<div style="text-align:center;"><span class="headword" style="font-size:1.2rem;">${w.word}</span>${w.ipa ? ` <span class="ipa">[${w.ipa}]</span>` : ''} ${speakBtn(w.word,'sm')}</div>
    <div class="subline" style="text-align:center;">compar. ${boldDiff(w.word, w.comparative)} ${speakBtn(w.comparative,'sm')} · superl. ${superlativeDiffHTML(w.word, w.superlative)} ${speakBtn(w.superlative,'sm')} · <span class="meaning">${w.meaning}</span>${w.meaning_fa ? ` &nbsp;·&nbsp; <span class="fa" style="display:inline;">${w.meaning_fa}</span>` : ''}</div>
    <div class="sentence" style="text-align:center;">${sentenceBlockHTML(w.example_de, w.example_en, w.example_fa)}</div>${footer}`;
}

function revealCurrent(){
  document.getElementById('rcard').classList.add('revealed');
  document.getElementById('reveal-row').style.display = 'none';
  const rateRow = document.getElementById('rate-row');
  rateRow.style.display = 'grid';
  rateRow.innerHTML = `
    <button class="rate-btn rate-again" data-r="again">Again</button>
    <button class="rate-btn rate-hard" data-r="hard">Hard</button>
    <button class="rate-btn rate-good" data-r="good">Good</button>
    <button class="rate-btn rate-easy" data-r="easy">Easy</button>
  `;
  rateRow.querySelectorAll('.rate-btn').forEach(btn => {
    btn.onclick = () => {
      scheduleWord(currentReviewWord.id, btn.dataset.r);
      if(btn.dataset.r === 'again'){
        reviewQueue.push(currentReviewWord);
      }
      reviewIdx++;
      showReviewCard();
    };
  });
}

/* ============ Add word view ============ */
function renderAdd(){
  root.innerHTML = `
    <div class="section-title">Add a word to your deck</div>
    <div class="form-field">
      <label>Type</label>
      <select id="add-type">
        <option value="noun">Noun</option>
        <option value="verb">Verb</option>
        <option value="adj">Adjective</option>
      </select>
    </div>
    <div class="form-field"><label>Level</label>
      <select id="add-level">${['A1','A2','B1','B2','C1','C2'].map(l=>`<option value="${l}">${l}</option>`).join('')}</select>
    </div>
    <div class="form-field"><label>Theme</label><input id="add-theme" placeholder="e.g. Essen & Trinken"></div>
    <div class="form-field"><label>IPA pronunciation — optional</label><input id="add-ipa" placeholder="e.g. haʊs (without brackets)"></div>
    <div id="type-fields"></div>
    <button class="btn btn-primary" id="add-submit" style="width:100%;margin-top:6px;">Add to deck</button>
    <div class="form-hint">Words you add are saved on this device and appear immediately in Browse and Review. Example sentences should use simple vocabulary — that's what makes them easy to click through and understand.</div>
  `;
  const typeSel = document.getElementById('add-type');
  const renderFields = () => {
    const t = typeSel.value;
    const box = document.getElementById('type-fields');
    if(t === 'noun'){
      box.innerHTML = `
        <div class="form-field"><label>Article</label>
          <select id="f-article"><option value="der">der</option><option value="die">die</option><option value="das">das</option></select>
        </div>
        <div class="form-field"><label>Singular</label><input id="f-singular" placeholder="Haus"></div>
        <div class="form-field"><label>Plural (leave blank if none)</label><input id="f-plural" placeholder="Häuser"></div>
        <div class="form-field"><label>Genitive — only if irregular (der/das nouns), leave blank otherwise</label><input id="f-genitive" placeholder="e.g. Studenten"></div>
        <div class="form-field"><label>Feminine form (optional)</label><input id="f-fem-sg" placeholder="Studentin"><br><br><input id="f-fem-pl" placeholder="Studentinnen"></div>
        <div class="form-field"><label>Meaning (English)</label><input id="f-meaning" placeholder="house"></div>
        <div class="form-field"><label>Meaning (Farsi) — optional</label><input id="f-meaning-fa" placeholder="خانه" dir="rtl"></div>
        <div class="form-field"><label>Example sentence (German, simple)</label><textarea id="f-ex-de" placeholder="Das Haus ist groß."></textarea></div>
        <div class="form-field"><label>Example sentence (English)</label><textarea id="f-ex-en" placeholder="The house is big."></textarea></div>
        <div class="form-field"><label>Example sentence (Farsi) — optional</label><textarea id="f-ex-fa" placeholder="خانه بزرگ است." dir="rtl"></textarea></div>
        <div class="form-field"><label>Grammar note (Farsi) — optional</label><textarea id="f-grammar-fa" placeholder="نکته‌ی گرامری..." dir="rtl"></textarea></div>
      `;
    } else if(t === 'verb'){
      box.innerHTML = `
        <div class="form-field"><label>Infinitive</label><input id="f-infinitive" placeholder="aufstehen"></div>
        <div class="form-field"><label>Separable prefix (leave blank if not separable)</label><input id="f-prefix" placeholder="auf"></div>
        <div class="form-field"><label style="display:flex;align-items:center;gap:8px;flex-direction:row;text-transform:none;font-family:'Inter',sans-serif;font-size:0.85rem;color:var(--cream-text);"><input type="checkbox" id="f-reflexive" style="width:auto;"> Reflexive (sich ...)</label></div>
        <div class="form-field"><label>Meaning / sense</label><input id="f-meaning" placeholder="to get up"></div>
        <div class="form-field"><label>Meaning / sense (Farsi) — optional</label><input id="f-meaning-fa" placeholder="بلند شدن" dir="rtl"></div>
        <div class="form-field"><label>Case pattern — optional (e.g. "+ Akk." or "warten auf + Akk.")</label><input id="f-pattern" placeholder="+ Akk."></div>
        <div class="form-field"><label>Example sentence (German, simple)</label><textarea id="f-ex-de" placeholder="Ich stehe um sieben Uhr auf."></textarea></div>
        <div class="form-field"><label>Example sentence (English)</label><textarea id="f-ex-en" placeholder="I get up at seven o'clock."></textarea></div>
        <div class="form-field"><label>Example sentence (Farsi) — optional</label><textarea id="f-ex-fa" placeholder="من ساعت هفت بیدار می‌شوم." dir="rtl"></textarea></div>
        <div class="section-title">Intransitive conjugation (optional)</div>
        <div class="form-field"><label>3rd person present</label><input id="f-i-pres" placeholder="steht auf"></div>
        <div class="form-field"><label>Simple past</label><input id="f-i-past" placeholder="stand auf"></div>
        <div class="form-field"><label>Perfect</label><input id="f-i-perf" placeholder="ist aufgestanden"></div>
        <div class="section-title">Transitive conjugation (optional)</div>
        <div class="form-field"><label>3rd person present</label><input id="f-t-pres" placeholder=""></div>
        <div class="form-field"><label>Simple past</label><input id="f-t-past" placeholder=""></div>
        <div class="form-field"><label>Perfect</label><input id="f-t-perf" placeholder=""></div>
        <div class="form-field"><label>Grammar note (Farsi) — optional</label><textarea id="f-grammar-fa" placeholder="نکته‌ی گرامری..." dir="rtl"></textarea></div>
      `;
    } else {
      box.innerHTML = `
        <div class="form-field"><label>Word</label><input id="f-word" placeholder="groß"></div>
        <div class="form-field"><label>Comparative</label><input id="f-comp" placeholder="größer"></div>
        <div class="form-field"><label>Superlative</label><input id="f-sup" placeholder="am größten"></div>
        <div class="form-field"><label>Meaning (English)</label><input id="f-meaning" placeholder="big"></div>
        <div class="form-field"><label>Meaning (Farsi) — optional</label><input id="f-meaning-fa" placeholder="بزرگ" dir="rtl"></div>
        <div class="form-field"><label>Example sentence (German, simple)</label><textarea id="f-ex-de" placeholder="Das Haus ist groß."></textarea></div>
        <div class="form-field"><label>Example sentence (English)</label><textarea id="f-ex-en" placeholder="The house is big."></textarea></div>
        <div class="form-field"><label>Example sentence (Farsi) — optional</label><textarea id="f-ex-fa" placeholder="خانه بزرگ است." dir="rtl"></textarea></div>
      `;
    }
  };
  typeSel.addEventListener('change', renderFields);
  renderFields();

  document.getElementById('add-submit').onclick = () => {
    const t = typeSel.value;
    const level = document.getElementById('add-level').value;
    const theme = document.getElementById('add-theme').value.trim() || 'Sonstiges';
    const ipa = document.getElementById('add-ipa').value.trim() || undefined;
    const id = 'c' + Date.now();
    let word;
    if(t === 'noun'){
      const singular = document.getElementById('f-singular').value.trim();
      if(!singular){ alert('Please enter the singular form.'); return; }
      word = {
        id, type:'noun', level, theme, ipa,
        article: document.getElementById('f-article').value,
        singular,
        plural: document.getElementById('f-plural').value.trim() || null,
        genitive: document.getElementById('f-genitive').value.trim() || undefined,
        meaning: document.getElementById('f-meaning').value.trim(),
        meaning_fa: document.getElementById('f-meaning-fa').value.trim() || undefined,
        example_de: document.getElementById('f-ex-de').value.trim(),
        example_en: document.getElementById('f-ex-en').value.trim(),
        example_fa: document.getElementById('f-ex-fa').value.trim() || undefined,
      };
      const grammarFaNoun = document.getElementById('f-grammar-fa').value.trim();
      if(grammarFaNoun) word.grammar_fa = grammarFaNoun;
      const femSg = document.getElementById('f-fem-sg').value.trim();
      const femPl = document.getElementById('f-fem-pl').value.trim();
      if(femSg) word.feminine = { article:'die', singular:femSg, plural:femPl || femSg };
    } else if(t === 'verb'){
      const infinitive = document.getElementById('f-infinitive').value.trim();
      if(!infinitive){ alert('Please enter the infinitive.'); return; }
      const prefix = document.getElementById('f-prefix').value.trim();
      word = {
        id, type:'verb', level, theme, infinitive,
        separable: !!prefix, prefix: prefix || undefined,
        reflexive: document.getElementById('f-reflexive').checked || undefined,
        meanings: [{ sense: document.getElementById('f-meaning').value.trim(),
                     sense_fa: document.getElementById('f-meaning-fa').value.trim() || undefined,
                     pattern: document.getElementById('f-pattern').value.trim() || undefined,
                     example_de: document.getElementById('f-ex-de').value.trim(),
                     example_en: document.getElementById('f-ex-en').value.trim(),
                     example_fa: document.getElementById('f-ex-fa').value.trim() || undefined }],
      };
      const grammarFaVerb = document.getElementById('f-grammar-fa').value.trim();
      if(grammarFaVerb) word.grammar_fa = grammarFaVerb;
      const iPres = document.getElementById('f-i-pres').value.trim();
      if(iPres) word.intransitive = { present3:iPres, past:document.getElementById('f-i-past').value.trim(), perfect:document.getElementById('f-i-perf').value.trim() };
      const tPres = document.getElementById('f-t-pres').value.trim();
      if(tPres) word.transitive = { present3:tPres, past:document.getElementById('f-t-past').value.trim(), perfect:document.getElementById('f-t-perf').value.trim() };
    } else {
      const w = document.getElementById('f-word').value.trim();
      if(!w){ alert('Please enter the word.'); return; }
      word = {
        id, type:'adj', level, theme, word:w,
        comparative: document.getElementById('f-comp').value.trim(),
        superlative: document.getElementById('f-sup').value.trim(),
        meaning: document.getElementById('f-meaning').value.trim(),
        meaning_fa: document.getElementById('f-meaning-fa').value.trim() || undefined,
        example_de: document.getElementById('f-ex-de').value.trim(),
        example_en: document.getElementById('f-ex-en').value.trim(),
        example_fa: document.getElementById('f-ex-fa').value.trim() || undefined,
      };
    }
    customWords.push(word);
    saveCustomWords(customWords);
    allWords = WORDS.concat(customWords);
    buildDictIndex();
    switchView('browse');
  };
}

/* ============ View switching ============ */
function switchView(view){
  currentView = view;
  document.querySelectorAll('nav.bottom button').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  if(view === 'browse') renderBrowse();
  else if(view === 'review'){ reviewQueue = []; reviewIdx = 0; renderReview(); }
  else if(view === 'add') renderAdd();
}

/* ============ Init ============ */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('nav.bottom button').forEach(b => {
    b.addEventListener('click', () => switchView(b.dataset.view));
  });
  document.getElementById('popup-close').addEventListener('click', () => {
    document.getElementById('popup-overlay').classList.add('hidden');
  });
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.speak-btn');
    if(btn){ e.stopPropagation(); speak(btn.dataset.speak); }
  });
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.family-chip');
    if(chip){
      e.stopPropagation();
      filters = { type:'verb', level:'', theme:'', prep:'', q:chip.dataset.root };
      switchView('browse');
    }
  });
  document.addEventListener('click', (e) => {
    const pchip = e.target.closest('.prep-chip');
    if(pchip){
      e.stopPropagation();
      filters = { type:'verb', level:'', theme:'', prep:pchip.dataset.prep, q:'' };
      switchView('browse');
    }
  });
  const speedSel = document.getElementById('global-speed');
  if(speedSel){
    speedSel.value = String(speechRate);
    speedSel.addEventListener('change', () => {
      speechRate = parseFloat(speedSel.value);
      localStorage.setItem('wk_speed', String(speechRate));
    });
  }
  document.getElementById('popup-overlay').addEventListener('click', (e) => {
    if(e.target.id === 'popup-overlay') document.getElementById('popup-overlay').classList.add('hidden');
  });
  switchView('browse');

  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('./sw.js').catch(()=>{});
  }
});
