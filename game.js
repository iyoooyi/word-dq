// =========================================================================
// WORD QUEST 英語勇者傳說 - 核心遊戲邏輯引擎 (地圖 / 心智圖 / 六大戰鬥 / 補考SRS)
// =========================================================================

const SHOP_ITEMS = [
  { id: 'sword_iron', name: '青銅單字劍', type: 'weapon', power: 10, price: 80, icon: '🗡️', desc: '攻擊力 +10，輕鬆斬開基礎拼字護盾。' },
  { id: 'sword_steel', name: '白銀文法聖劍', type: 'weapon', power: 25, price: 220, icon: '⚔️', desc: '攻擊力 +25，對中 Boss 造成強力暴擊！' },
  { id: 'shield_oak', name: '橡木記憶盾', type: 'armor', hpBonus: 30, price: 90, icon: '🛡️', desc: '最大 HP +30，答錯時大幅減少生命損耗。' },
  { id: 'armor_knight', name: '皇家騎士鎧甲', type: 'armor', hpBonus: 70, price: 250, icon: '🦺', desc: '最大 HP +70，挑戰大魔王必備防具。' },
  { id: 'potion_heal', name: '賢者生命聖水', type: 'consumable', heal: 60, price: 40, icon: '🧪', desc: '立即恢復 60 點 HP。' }
];

const DEFAULT_STATE = {
  route: 'jr',
  jrChapter: 1,
  heroX: 2,
  heroY: 3,
  level: 1,
  exp: 0,
  gold: 150,
  hp: 100,
  maxHp: 100,
  atk: 20,
  equippedWeapon: null,
  equippedArmor: null,
  ownedItems: [],
  simDay: 1,
  clearedUnits: [],
  openedChests: [],
  wordProgress: {
    77: { status: 'retest', retestStreak: 0, nextReviewDay: 1, interval: 1 }
  }
};

const MAP_NODES = {
  sr: [
    { unit: 101, x: 6, y: 2, title: '天空龍之島：高中 4,000 字精選 (Lv.3~6)', badge: '進階支線', color: '#8b5cf6', icon: '🐉' }
  ],
  final: [
    { unit: 999, x: 7, y: 2, title: '暗黑大魔王城：6,000 詞條最終總考驗', badge: '最終大魔王 (≥95%)', color: '#be123c', icon: '👑', isGrandBoss: true }
  ]
};

const MAP_CHESTS = [
  { id: 'c1', x: 4, y: 4, gold: 40 },
  { id: 'c2', x: 9, y: 1, gold: 50 }
];

let state = JSON.parse(JSON.stringify(DEFAULT_STATE));
let currentUnitId = 1;
let battleState = null;
let speechTimer = null;
let battleTimerInterval = null;

function getVocabDB() {
  return window.VOCAB_DB || [];
}

function getChapterCatalog() {
  return window.CHAPTER_CATALOG || [];
}

function getPictureListeningDB() {
  return window.PICTURE_LISTENING_DB || [];
}

function playDQSound(type) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;

    if (type === 'step') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now); osc.stop(now + 0.05);
    } else if (type === 'hit') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now); osc.stop(now + 0.18);
    } else if (type === 'hurt') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(95, now + 0.25);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.start(now); osc.stop(now + 0.26);
    } else if (type === 'coin') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(987, now);
      osc.frequency.setValueAtTime(1318, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now); osc.stop(now + 0.25);
    } else if (type === 'fanfare') {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'square';
        o.connect(g); g.connect(ctx.destination);
        o.frequency.setValueAtTime(freq, now + idx * 0.1);
        g.gain.setValueAtTime(0.09, now + idx * 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.25);
        o.start(now + idx * 0.1);
        o.stop(now + idx * 0.1 + 0.25);
      });
    }
  } catch (e) {}
}

function stopAllSpeech() {
  if (speechTimer) {
    clearTimeout(speechTimer);
    speechTimer = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function speakEnglish(text, rate = 0.92, onEnd = null) {
  stopAllSpeech();
  if (!('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = rate;
  utter.pitch = 1.02;
  const voices = window.speechSynthesis.getVoices();
  const usVoice = voices.find(v => v.lang === 'en-US' && (v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Natural')))
               || voices.find(v => v.lang.startsWith('en-US'));
  if (usVoice) utter.voice = usVoice;
  if (onEnd) utter.onend = onEnd;
  window.speechSynthesis.speak(utter);
}

function speakWordLikeMP3(wordObj, indexNum = null) {
  if (!wordObj) return;
  stopAllSpeech();
  const prefix = indexNum ? `${indexNum}. ` : '';
  speakEnglish(`${prefix}${wordObj.word}`, 0.88, () => {
    speechTimer = setTimeout(() => {
      speakEnglish(wordObj.sentence, 0.92);
    }, 420);
  });
}

function getCurrentMapNodes() {
  const catalog = getChapterCatalog();
  if (state.route === 'jr') {
    const chObj = catalog.find(c => c.ch === (state.jrChapter || 1)) || catalog[0];
    if (!chObj) return [];
    const total = chObj.units.length;
    return chObj.units.map((uObj, idx) => {
      const xPos = total === 1 ? 6 : Math.round(1.5 + (idx / Math.max(1, total - 1)) * 10.5);
      const yPos = idx % 2 === 0 ? 3 : 2;
      return {
        unit: uObj.u,
        x: Math.max(1, Math.min(12, xPos)),
        y: yPos,
        title: `Unit ${uObj.u}：${uObj.name}`,
        badge: uObj.isMidBoss ? '中 Boss 關' : chObj.title,
        color: uObj.isMidBoss ? '#e11d48' : '#10b981',
        icon: uObj.icon,
        isMidBoss: !!uObj.isMidBoss
      };
    });
  }
  return MAP_NODES[state.route] || [];
}

function getAllDefinedNodes() {
  const allJr = getChapterCatalog().flatMap(chObj =>
    chObj.units.map(uObj => ({
      unit: uObj.u,
      title: `Unit ${uObj.u}：${uObj.name}`,
      badge: uObj.isMidBoss ? '中 Boss 關' : chObj.title,
      icon: uObj.icon,
      isMidBoss: !!uObj.isMidBoss
    }))
  );
  return [...allJr, ...MAP_NODES.sr, ...MAP_NODES.final];
}

function initChapterSelector() {
  const sel = document.getElementById('jr-chapter-select');
  if (!sel) return;
  const catalog = getChapterCatalog();
  sel.innerHTML = catalog.map(c => {
    const firstU = c.units[0].u;
    const lastU = c.units[c.units.length - 1].u;
    //const statusTag = c.ch <= 3 ? '✅滿編完整' : '✅已擴充詞庫';
    const statusTag = '✅滿編完整';
    return `<option value="${c.ch}">${c.title} (Unit ${firstU}～${lastU}) [${statusTag}]</option>`;
  }).join('');
  sel.value = String(state.jrChapter || 1);
}

function selectJrChapter(chNum) {
  stopAllSpeech();
  state.jrChapter = chNum;
  const badge = document.getElementById('jr-chapter-badge');
  if (badge) {
    if (chNum <= 3) {
      badge.className = 'text-xs font-extrabold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800';
      badge.textContent = '✅ 本章全部單元單字已 100% 滿編收錄';
    } else {
      badge.className = 'text-xs font-extrabold px-2.5 py-1 rounded-full bg-sky-100 text-sky-800';
      badge.textContent = '✅ 本章各單元核心單字與例句已完整擴充就緒';
    }
  }
  const firstNode = getCurrentMapNodes()[0];
  if (firstNode) {
    state.heroX = firstNode.x;
    state.heroY = firstNode.y;
    selectNode(firstNode.unit);
  }
  renderStageCards();
  renderWorldMap();
}

function selectRoute(routeKey) {
  stopAllSpeech();
  state.route = routeKey;
  ['jr', 'sr', 'final'].forEach(r => {
    const btn = document.getElementById(`route-btn-${r}`);
    if (!btn) return;
    if (r === routeKey) {
      btn.className = 'dq-btn px-3 py-1 text-xs sm:text-sm bg-emerald-500 text-white';
    } else {
      btn.className = 'dq-btn px-3 py-1 text-xs sm:text-sm bg-slate-100 text-slate-700';
    }
  });
  const zoneBar = document.getElementById('jr-zone-bar');
  if (zoneBar) zoneBar.classList.toggle('hidden', routeKey !== 'jr');

  const firstNode = getCurrentMapNodes()[0];
  if (firstNode) {
    state.heroX = firstNode.x;
    state.heroY = firstNode.y;
    selectNode(firstNode.unit);
  }
  renderStageCards();
  renderWorldMap();
}

function selectNode(unitId) {
  currentUnitId = unitId;
  const allNodes = getAllDefinedNodes();
  const node = allNodes.find(n => n.unit === unitId);
  if (!node) return;
  document.getElementById('node-badge').textContent = node.badge;
  document.getElementById('node-title').textContent = `${node.icon} ${node.title}`;
  const req = unitId === 999 ? '95%' : '90%';
  document.getElementById('node-desc').textContent = `私立中學嚴格制度：本關卡正式考試正確率須達 ${req} 以上才算通關，錯題自動送入補考修練塔。`;
  renderStageCards();
}

function checkTileInteractions() {
  const nodes = getCurrentMapNodes();
  const hitNode = nodes.find(n => n.x === state.heroX && n.y === state.heroY);
  if (hitNode) {
    selectNode(hitNode.unit);
  }

  if (state.route === 'jr') {
    const chestKey = `ch${state.jrChapter}_${state.heroX}_${state.heroY}`;
    const chest = MAP_CHESTS.find(c => c.x === state.heroX && c.y === state.heroY);
    if (chest && !(state.openedChests || []).includes(chestKey)) {
      if (!state.openedChests) state.openedChests = [];
      state.openedChests.push(chestKey);
      state.gold += chest.gold;
      playDQSound('coin');
      updateHUD();
      saveGameProgress();
      showModal('🎁 發現冒險寶箱！', `勇者打開了草地上的寶箱，獲得 <b class="text-amber-600">+${chest.gold} G</b> 冒險賞金！`);
    }
  }
}

function moveHeroStep(dx, dy) {
  const cols = 14;
  const rows = 6;
  const nx = Math.max(0, Math.min(cols - 1, state.heroX + dx));
  const ny = Math.max(0, Math.min(rows - 1, state.heroY + dy));
  if (nx !== state.heroX || ny !== state.heroY) {
    state.heroX = nx;
    state.heroY = ny;
    playDQSound('step');
    checkTileInteractions();
    renderWorldMap();
  }
}

function renderWorldMap() {
  const canvas = document.getElementById('world-canvas');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(320, rect.width) * dpr;
  canvas.height = Math.max(240, rect.height) * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const W = rect.width || 640;
  const H = rect.height || 300;
  const cols = 14;
  const rows = 6;
  const tileW = W / cols;
  const tileH = H / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === 0) {
        ctx.fillStyle = '#bae6fd';
      } else if (r === rows - 1 && (c < 2 || c > 11)) {
        ctx.fillStyle = '#38bdf8';
      } else {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#86efac' : '#6ee7b7';
      }
      ctx.fillRect(c * tileW, r * tileH, tileW + 0.5, tileH + 0.5);
    }
  }

  ctx.fillStyle = '#ffffff';
  [[W * 0.22, tileH * 0.45], [W * 0.75, tileH * 0.4]].forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.arc(cx + 16, cy - 3, 17, 0, Math.PI * 2);
    ctx.arc(cx + 32, cy, 13, 0, Math.PI * 2);
    ctx.fill();
  });

  const nodes = getCurrentMapNodes();

  if (nodes.length > 1) {
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = Math.max(8, tileH * 0.26);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    nodes.forEach((n, idx) => {
      const px = (n.x + 0.5) * tileW;
      const py = (n.y + 0.5) * tileH;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  }

  if (state.route === 'jr') {
    MAP_CHESTS.forEach(ch => {
      const chestKey = `ch${state.jrChapter}_${ch.x}_${ch.y}`;
      const opened = (state.openedChests || []).includes(chestKey);
      const cx = (ch.x + 0.5) * tileW;
      const cy = (ch.y + 0.5) * tileH;
      ctx.font = `${Math.round(Math.min(tileW, tileH) * 0.52)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(opened ? '📭' : '🧰', cx, cy);
    });
  }

  nodes.forEach(n => {
    const cx = (n.x + 0.5) * tileW;
    const cy = (n.y + 0.5) * tileH;
    const radius = Math.min(tileW, tileH) * 0.42;
    const cleared = state.clearedUnits.includes(n.unit);
    const isSelected = currentUnitId === n.unit;

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = cleared ? '#d1fae5' : '#ffffff';
    ctx.fill();
    ctx.lineWidth = isSelected ? 4 : 2.5;
    ctx.strokeStyle = isSelected ? '#f59e0b' : (cleared ? '#10b981' : '#0284c7');
    ctx.stroke();

    ctx.font = `${Math.round(radius * 1.05)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(n.icon, cx, cy);

    ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.fillText(`U${n.unit}`, cx, cy + radius + 10);
  });

  const hx = (state.heroX + 0.5) * tileW;
  const hy = (state.heroY + 0.5) * tileH;
  ctx.beginPath();
  ctx.ellipse(hx, hy + tileH * 0.3, tileW * 0.25, tileH * 0.1, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.fill();

  ctx.font = `${Math.round(Math.min(tileW, tileH) * 0.72)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🧙‍♂️', hx, hy - 4);
}

function setupMapInteractions() {
  const canvas = document.getElementById('world-canvas');
  if (canvas) {
    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = Math.floor(((e.clientX - rect.left) / rect.width) * 14);
      const cy = Math.floor(((e.clientY - rect.top) / rect.height) * 6);
      state.heroX = Math.max(0, Math.min(13, cx));
      state.heroY = Math.max(0, Math.min(5, cy));
      playDQSound('step');
      checkTileInteractions();
      renderWorldMap();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (document.getElementById('screen-world').classList.contains('hidden')) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); moveHeroStep(0, -1); }
    else if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); moveHeroStep(0, 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); moveHeroStep(-1, 0); }
    else if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); moveHeroStep(1, 0); }
  });
}

function renderStageCards() {
  const grid = document.getElementById('stage-cards-grid');
  const nodes = getCurrentMapNodes();
  grid.innerHTML = nodes.map(n => {
    const cleared = state.clearedUnits.includes(n.unit);
    const active = currentUnitId === n.unit;
    return `
      <div onclick="state.heroX=${n.x};state.heroY=${n.y};selectNode(${n.unit});renderWorldMap();"
           class="p-3 rounded-xl border-2 cursor-pointer transition ${active ? 'bg-amber-50 border-amber-400 shadow-sm' : 'bg-slate-50 border-slate-200 hover:border-sky-300'}">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold px-2 py-0.5 rounded-full ${cleared ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'}">
            ${cleared ? '✅ 已通關' : n.badge}
          </span>
          <span class="text-lg">${n.icon}</span>
        </div>
        <div class="font-bold text-sm text-slate-800 mt-1.5">${n.title}</div>
      </div>
    `;
  }).join('');
}

function getWordsForUnit(unitId) {
  const db = getVocabDB();
  if (unitId === 999) return [...db];
  const allJrNodes = getAllDefinedNodes();
  const targetNode = allJrNodes.find(n => n.unit === unitId);
  if (targetNode?.isMidBoss && unitId <= 133) {
    const startU = Math.max(1, unitId - 5);
    const bossPool = db.filter(w => w.route === 'jr' && w.unit >= startU && w.unit <= unitId);
    if (bossPool.length > 0) return bossPool;
  }
  const exact = db.filter(w => w.unit === unitId);
  if (exact.length > 0) return exact;
  return db.filter(w => w.route === 'jr').slice(0, 12);
}

function openDojoForCurrentNode() {
  stopAllSpeech();
  switchScreen('dojo');
  const words = getWordsForUnit(currentUnitId);
  const allNodes = getAllDefinedNodes();
  const node = allNodes.find(n => n.unit === currentUnitId);
  document.getElementById('dojo-unit-title').textContent = node ? `${node.icon} ${node.title}` : '單字心智圖學習';

  const groups = {};
  words.forEach(w => {
    if (!groups[w.mindmapGroup]) groups[w.mindmapGroup] = [];
    groups[w.mindmapGroup].push(w);
  });

  const mmContainer = document.getElementById('mindmap-visual');
  mmContainer.innerHTML = `
    <div class="text-center mb-2">
      <span class="inline-block px-4 py-1.5 rounded-full bg-amber-400 text-slate-900 font-extrabold text-xs sm:text-sm shadow-xs">
        🧠 核心主題心智圖：${node ? node.title : ''}（共 ${words.length} 個單字）
      </span>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
      ${Object.entries(groups).map(([gName, gWords]) => `
        <div class="bg-white rounded-xl p-2.5 border-2 border-emerald-200 shadow-2xs">
          <div class="text-xs font-extrabold text-emerald-700 mb-1.5">🌿 分支概念：${gName}</div>
          <div class="flex flex-wrap gap-1.5">
            ${gWords.map(w => `
              <button onclick="speakWordLikeMP3(getVocabDB().find(x=>x.id===${w.id}))"
                      class="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-bold text-slate-800">
                <span class="font-en text-sky-700">${w.word}</span> ${w.zh} 🔊
              </button>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;

  const listEl = document.getElementById('dojo-word-list');
  listEl.innerHTML = words.map((w, idx) => {
    const prog = state.wordProgress[w.id];
    const badge = prog?.status === 'mastered'
      ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">已掌握</span>'
      : (prog?.status === 'retest'
        ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700">補考中</span>'
        : '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">新單字</span>');
    return `
      <div class="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 flex flex-col justify-between gap-2">
        <div>
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-baseline gap-2">
              <span class="text-xs font-black text-slate-400">#${idx + 1}</span>
              <span class="font-en font-extrabold text-xl text-sky-700">${w.word}</span>
              <span class="text-xs font-bold text-slate-500">${w.pos} ${w.ipa}</span>
            </div>
            <div class="flex items-center gap-1.5">
              ${badge}
              <button onclick="speakWordLikeMP3(getVocabDB().find(x=>x.id===${w.id}), ${idx + 1})"
                      class="dq-btn px-2.5 py-1 bg-sky-500 text-white text-xs">🔊 發音</button>
            </div>
          </div>
          <div class="text-sm font-extrabold text-amber-700 mt-1">${w.zh}</div>
          <div class="mt-2 p-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm">
            <div class="font-en font-semibold text-slate-800">${w.sentence}</div>
            <div class="text-slate-500 mt-0.5">${w.zhSentence}</div>
          </div>
        </div>
        <div class="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
          ✨ 延伸變化（${w.grammarType}）：${w.grammarPrompt} <span class="underline">${w.grammarAnswer}</span>
        </div>
      </div>
    `;
  }).join('');
}

function playUnitSequence() {
  stopAllSpeech();
  const words = getWordsForUnit(currentUnitId);
  let idx = 0;
  function next() {
    if (idx >= words.length) return;
    const w = words[idx];
    const num = idx + 1;
    idx++;
    speakEnglish(`${num}. ${w.word}`, 0.88, () => {
      speechTimer = setTimeout(() => {
        speakEnglish(w.sentence, 0.92, () => {
          speechTimer = setTimeout(next, 600);
        });
      }, 400);
    });
  }
  next();
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistractors(targetWord, count = 3) {
  const db = getVocabDB();
  let candidates = db.filter(w => w.id !== targetWord.id && w.pos === targetWord.pos && w.zh !== targetWord.zh);
  if (candidates.length < count) {
    const extra = db.filter(w => w.id !== targetWord.id && w.zh !== targetWord.zh && !candidates.includes(w));
    candidates = candidates.concat(extra);
  }
  return shuffle(candidates).slice(0, count);
}

function buildBattleDeck(mode) {
  const db = getVocabDB();
  const picDB = getPictureListeningDB();
  let pool = [];
  if (mode === 'retest') {
    const retestIds = Object.keys(state.wordProgress).filter(id => state.wordProgress[id].status === 'retest').map(Number);
    pool = db.filter(w => retestIds.includes(w.id));
    if (pool.length === 0) pool = getWordsForUnit(currentUnitId);
  } else {
    pool = getWordsForUnit(currentUnitId);
  }

  const shuffledPool = shuffle(pool);
  const allNodes = getAllDefinedNodes();
  const curNode = allNodes.find(n => n.unit === currentUnitId);
  const isBoss = curNode?.isMidBoss || curNode?.isGrandBoss;
  const count = mode === 'practice'
    ? Math.min(8, shuffledPool.length)
    : (isBoss ? Math.min(12, shuffledPool.length) : Math.min(10, shuffledPool.length));

  const deck = [];
  const qKinds = shuffle([0, 1, 2, 3, 4, 5]);

  for (let i = 0; i < count; i++) {
    const w = shuffledPool[i % shuffledPool.length];
    const qKind = qKinds[i % 6];

    if (qKind === 0) {
      const distractors = pickDistractors(w, 3);
      const options = shuffle([w, ...distractors]).map(item => ({
        label: `${item.zh} (${item.pos})`,
        isCorrect: item.id === w.id
      }));
      deck.push({
        kind: 0,
        tag: '① 四選一單字戰鬥（英翻中）',
        wordObj: w,
        allowPreAudio: true,
        prompt: `請選出英文單字「${w.word}」的正確中文解釋：`,
        subPrompt: `音標：${w.ipa} ｜ 詞性：${w.pos}`,
        options,
        explanation: `${w.word} (${w.pos}) 意為「${w.zh}」。例句：${w.sentence}（${w.zhSentence}）`
      });
    } else if (qKind === 1) {
      deck.push({
        kind: 1,
        tag: '② 聽音拼字咒文 Spell（100% 精準拼寫）',
        wordObj: w,
        allowPreAudio: true,
        prompt: `請仔細聆聽英文發音，並輸入正確的單字拼法：`,
        subPrompt: `點擊右上角「聆聽單字發音」可重複播放（須完全拼對）`,
        answerText: w.word,
        explanation: `正確拼法為「${w.word}」(${w.zh})。例句：${w.sentence}`
      });
    } else if (qKind === 2) {
      const distractors = pickDistractors(w, 3);
      const options = shuffle([w, ...distractors]).map(item => ({
        label: item.word,
        isCorrect: item.id === w.id
      }));
      deck.push({
        kind: 2,
        tag: '③ 情境克漏字（閱讀英文上下文選字）',
        wordObj: w,
        allowPreAudio: false,
        prompt: w.cloze,
        subPrompt: `請根據英文句子前後文語意，選出最適合填入空格的單字：`,
        options,
        explanation: `空格應填入「${w.word}」(${w.zh})。句意：${w.clozeZh}`
      });
    } else if (qKind === 3) {
      deck.push({
        kind: 3,
        tag: `④ 詞性與文法破盾戰（${w.grammarType}）`,
        wordObj: w,
        allowPreAudio: false,
        prompt: w.grammarPrompt,
        subPrompt: `詞義線索：${w.zh}（請依文法規則輸入完整變化後的英文單字）`,
        answerText: w.grammarAnswer,
        explanation: `文法變化正解為「${w.grammarAnswer}」（原字：${w.word}，${w.zh}）。`
      });
    } else if (qKind === 4) {
      const distractors = pickDistractors(w, 3);
      const options = shuffle([w, ...distractors]).map(item => ({
        label: `${item.word} (${item.pos})`,
        isCorrect: item.id === w.id
      }));
      deck.push({
        kind: 4,
        tag: '⑤ 詞義精準辨識（中翻英）',
        wordObj: w,
        allowPreAudio: false,
        prompt: `請選出符合中文「${w.zh}」(${w.pos}) 的英文單字：`,
        subPrompt: `從下方四個選項中選出正確拼法：`,
        options,
        explanation: `「${w.zh}」的英文為 ${w.word} (${w.pos})。例句：${w.sentence}`
      });
    } else {
      const pic = picDB[Math.floor(Math.random() * picDB.length)];
      deck.push({
        kind: 5,
        tag: '⑥ 圖片情境聽力',
        wordObj: w,
        allowPreAudio: false,
        picObj: pic,
        prompt: '請觀察下方情境插畫，點擊播放 (A)、(B)、(C) 三句英文，選出最符合圖片內容的一句：',
        options: pic.sentences.map((s, idx) => ({
          label: `選項 (${['A', 'B', 'C'][idx]})`,
          hiddenSentence: s,
          isCorrect: idx === pic.answerIndex
        })),
        explanation: `${pic.explanation}<br><span class="font-en text-xs text-slate-600">正解句：${pic.sentences[pic.answerIndex]}</span>`
      });
    }
  }
  return deck;
}

function startQuickListeningDemo() {
  stopAllSpeech();
  switchScreen('battle');
  const picDB = getPictureListeningDB();
  const db = getVocabDB();
  const pic = shuffle(picDB)[0];
  const w = db[0];
  battleState = {
    mode: 'listening_demo',
    deck: [{
      kind: 5,
      tag: '⑥ 圖片情境聽力特訓',
      wordObj: w,
      allowPreAudio: false,
      picObj: pic,
      prompt: '請觀察下方情境插畫，分別點擊聆聽 (A)、(B)、(C) 三句英語描述，選出正確答案：',
      options: pic.sentences.map((s, idx) => ({
        label: `選擇 (${['A', 'B', 'C'][idx]})`,
        hiddenSentence: s,
        isCorrect: idx === pic.answerIndex
      })),
      explanation: `${pic.explanation}<br><span class="font-en text-xs text-slate-600">正解句：${pic.sentences[pic.answerIndex]}</span>`
    }],
    index: 0,
    correct: 0,
    answered: false,
    monsterHp: 60,
    monsterMaxHp: 60
  };
  setupMonsterVisual('listening_demo');
  updateBattleHUD();
  renderBattleRound();
}

function startBattle(mode) {
  stopAllSpeech();
  if (state.hp <= 15) {
    state.hp = state.maxHp;
  }
  const deck = buildBattleDeck(mode);
  battleState = {
    mode,
    deck,
    index: 0,
    correct: 0,
    answered: false,
    monsterHp: deck.length * 25,
    monsterMaxHp: deck.length * 25
  };
  switchScreen('battle');
  setupMonsterVisual(mode);
  updateBattleHUD();
  renderBattleRound();
}

function setupMonsterVisual(mode) {
  const allNodes = getAllDefinedNodes();
  const curNode = allNodes.find(n => n.unit === currentUnitId);
  let monsterTitle = '詞彙藍史萊姆';
  let monsterSVG = `
    <svg viewBox="0 0 120 110" class="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
      <ellipse cx="60" cy="98" rx="38" ry="8" fill="rgba(15,23,42,0.18)" />
      <path d="M60 14 C64 26 98 44 98 72 C98 90 80 96 60 96 C40 96 22 90 22 72 C22 44 56 26 60 14 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="3.5" />
      <ellipse cx="43" cy="48" rx="7" ry="11" transform="rotate(-20 43 48)" fill="#bae6fd" opacity="0.8" />
      <circle cx="46" cy="66" r="6.5" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
      <circle cx="47" cy="66" r="3" fill="#0f172a" />
      <circle cx="74" cy="66" r="6.5" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
      <circle cx="73" cy="66" r="3" fill="#0f172a" />
      <path d="M44 79 Q60 90 76 79" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
    </svg>
  `;

  if (curNode?.isGrandBoss) {
    monsterTitle = '混沌詞彙暗黑大魔王';
    monsterSVG = `
      <svg viewBox="0 0 140 120" class="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-lg">
        <ellipse cx="70" cy="108" rx="46" ry="9" fill="rgba(15,23,42,0.22)" />
        <path d="M22 44 L8 22 L38 34 Z M118 44 L132 22 L102 34 Z" fill="#be123c" stroke="#4c0519" stroke-width="3" />
        <path d="M36 30 L28 10 L50 26 Z M104 30 L112 10 L90 26 Z" fill="#fbbf24" stroke="#78350f" stroke-width="2.5" />
        <circle cx="70" cy="64" r="38" fill="#9f1239" stroke="#4c0519" stroke-width="3.5" />
        <ellipse cx="55" cy="58" rx="7" ry="5" fill="#fef08a" stroke="#4c0519" stroke-width="2" />
        <ellipse cx="85" cy="58" rx="7" ry="5" fill="#fef08a" stroke="#4c0519" stroke-width="2" />
        <path d="M48 78 L58 72 L70 80 L82 72 L92 78" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
      </svg>
    `;
  } else if (curNode?.isMidBoss) {
    monsterTitle = '文法雙頭守衛中 Boss';
    monsterSVG = `
      <svg viewBox="0 0 130 115" class="w-26 h-26 sm:w-30 sm:h-30 drop-shadow-md">
        <ellipse cx="65" cy="104" rx="42" ry="8" fill="rgba(15,23,42,0.2)" />
        <rect x="26" y="34" width="78" height="64" rx="18" fill="#f59e0b" stroke="#92400e" stroke-width="3.5" />
        <path d="M38 34 L32 16 L50 30 Z M92 34 L98 16 L80 30 Z" fill="#fef3c7" stroke="#92400e" stroke-width="2.5" />
        <circle cx="48" cy="60" r="7" fill="#ffffff" stroke="#451a03" stroke-width="2" />
        <circle cx="48" cy="60" r="3" fill="#451a03" />
        <circle cx="82" cy="60" r="7" fill="#ffffff" stroke="#451a03" stroke-width="2" />
        <circle cx="82" cy="60" r="3" fill="#451a03" />
        <path d="M46 80 H84" stroke="#451a03" stroke-width="4" stroke-linecap="round" />
      </svg>
    `;
  } else if (mode === 'retest') {
    monsterTitle = '錯題封印石像鬼';
    monsterSVG = `
      <svg viewBox="0 0 120 110" class="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="60" cy="98" rx="36" ry="8" fill="rgba(15,23,42,0.2)" />
        <path d="M30 88 L38 28 L60 18 L82 28 L90 88 Z" fill="#818cf8" stroke="#3730a3" stroke-width="3.5" />
        <circle cx="48" cy="52" r="5.5" fill="#fef08a" stroke="#312e81" stroke-width="2" />
        <circle cx="72" cy="52" r="5.5" fill="#fef08a" stroke="#312e81" stroke-width="2" />
        <path d="M46 72 Q60 66 74 72" fill="none" stroke="#312e81" stroke-width="3" stroke-linecap="round" />
      </svg>
    `;
  } else if (mode === 'listening_demo') {
    monsterTitle = '音律小精靈';
    monsterSVG = `
      <svg viewBox="0 0 120 110" class="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="60" cy="98" rx="32" ry="7" fill="rgba(15,23,42,0.16)" />
        <path d="M32 54 C12 36 16 68 34 66 Z M88 54 C108 36 104 68 86 66 Z" fill="#fef08a" stroke="#eab308" stroke-width="2.5" />
        <circle cx="60" cy="58" r="28" fill="#34d399" stroke="#059669" stroke-width="3.5" />
        <circle cx="50" cy="54" r="4" fill="#064e3b" />
        <circle cx="70" cy="54" r="4" fill="#064e3b" />
        <path d="M50 66 Q60 75 70 66" fill="none" stroke="#064e3b" stroke-width="2.8" stroke-linecap="round" />
      </svg>
    `;
  }

  document.getElementById('monster-name').textContent = monsterTitle;
  document.getElementById('monster-sprite-box').innerHTML = monsterSVG;
}

function updateBattleHUD() {
  if (!battleState) return;
  const modeNames = {
    practice: '⚔️ 平常練習（答錯立即訂正）',
    exam: currentUnitId === 999 ? '👑 最終大魔王考試 (≥95%)' : '🏆 單元正式考試 (≥90%)',
    retest: '🔥 嚴格補考特訓（連對 2 次解除）',
    listening_demo: '🖼️ 圖片情境聽力體驗'
  };
  document.getElementById('battle-mode-tag').textContent = modeNames[battleState.mode] || '⚔️ 詞彙戰鬥';
  document.getElementById('battle-progress-text').textContent = `第 ${battleState.index + 1} / ${battleState.deck.length} 題`;
  document.getElementById('battle-correct-count').textContent = battleState.correct;
  document.getElementById('battle-hero-hp').textContent = state.hp;
  document.getElementById('battle-hero-maxhp').textContent = state.maxHp;
  document.getElementById('battle-hero-hpbar').style.width = `${Math.max(0, (state.hp / state.maxHp) * 100)}%`;

  document.getElementById('battle-monster-hp').textContent = Math.max(0, battleState.monsterHp);
  document.getElementById('battle-monster-maxhp').textContent = battleState.monsterMaxHp;
  document.getElementById('battle-monster-hpbar').style.width = `${Math.max(0, (battleState.monsterHp / battleState.monsterMaxHp) * 100)}%`;
}

function renderBattleRound() {
  stopAllSpeech();
  if (battleTimerInterval) { clearInterval(battleTimerInterval); battleTimerInterval = null; }

  const q = battleState.deck[battleState.index];
  battleState.answered = false;
  const qBox = document.getElementById('battle-question-box');
  const fbBox = document.getElementById('battle-feedback-box');
  fbBox.classList.add('hidden');

  const allNodes = getAllDefinedNodes();
  const curNode = allNodes.find(n => n.unit === currentUnitId);
  const timerBox = document.getElementById('battle-timer-box');
  if (battleState.mode === 'exam' && (curNode?.isMidBoss || curNode?.isGrandBoss)) {
    let sec = 25;
    timerBox.classList.remove('hidden');
    document.getElementById('battle-timer').textContent = sec;
    battleTimerInterval = setInterval(() => {
      sec--;
      document.getElementById('battle-timer').textContent = sec;
      if (sec <= 0) {
        clearInterval(battleTimerInterval);
        if (!battleState.answered) handleAnswer(false, '⏱️ 作答超時！');
      }
    }, 1000);
  } else {
    timerBox.classList.add('hidden');
  }

  const headerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
      <span class="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-sky-100 text-sky-800">${q.tag}</span>
      ${q.allowPreAudio ? `<button onclick="speakEnglish('${q.wordObj.word.replace(/'/g, "\\'")}', 0.88)" class="dq-btn px-3 py-1 bg-sky-500 text-white text-xs">🔊 聆聽單字發音</button>` : ''}
    </div>
  `;

  if (q.kind === 5 && q.picObj && typeof window.getSituationalIllustrationHTML === 'function') {
    qBox.innerHTML = `
      ${headerHTML}
      <p class="font-bold text-slate-800 text-sm sm:text-base mb-3">${q.prompt}</p>
      <div class="mb-4">${window.getSituationalIllustrationHTML(q.picObj.id)}</div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
        ${q.options.map((opt, idx) => `
          <button onclick="speakEnglish('${opt.hiddenSentence.replace(/'/g, "\\'")}', 0.92)"
                  class="dq-btn py-2.5 px-3 bg-indigo-500 text-white text-xs sm:text-sm flex items-center justify-center gap-1.5">
            <span>🔊 播放 (${['A', 'B', 'C'][idx]}) 句</span>
          </button>
        `).join('')}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        ${q.options.map((opt, idx) => `
          <button onclick="submitChoice(${idx})"
                  class="dq-btn py-3 px-4 bg-white hover:bg-amber-50 text-slate-800 border-2 border-amber-300 text-sm font-extrabold">
            ${opt.label}
          </button>
        `).join('')}
      </div>
    `;
    return;
  }

  if (q.kind === 1 || q.kind === 3) {
    if (q.kind === 1) {
      setTimeout(() => speakEnglish(q.wordObj.word, 0.86), 200);
    }
    qBox.innerHTML = `
      ${headerHTML}
      <div class="font-en font-extrabold text-lg sm:text-xl text-slate-800">${q.prompt}</div>
      <div class="text-sm font-bold text-slate-600 mt-1">${q.subPrompt}</div>
      <form onsubmit="event.preventDefault(); submitTextAnswer();" class="mt-4 flex flex-col sm:flex-row gap-2.5">
        <input id="spell-input" type="text" autocomplete="off" autocapitalize="none" spellcheck="false"
               placeholder="請在此輸入完整英文拼字..."
               class="font-en font-bold text-lg px-4 py-3 rounded-xl border-2 border-sky-400 focus:outline-none focus:border-amber-500 flex-1 bg-white text-slate-900" />
        <button type="submit" class="dq-btn px-6 py-3 bg-emerald-500 text-white text-sm sm:text-base">⚔️ 詠唱確認</button>
      </form>
    `;
    setTimeout(() => document.getElementById('spell-input')?.focus(), 100);
    return;
  }

  qBox.innerHTML = `
    ${headerHTML}
    <div class="font-en font-extrabold text-lg sm:text-xl text-slate-800 leading-snug">${q.prompt}</div>
    <div class="text-xs sm:text-sm font-bold text-slate-600 mt-1">${q.subPrompt}</div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
      ${q.options.map((opt, idx) => `
        <button onclick="submitChoice(${idx})"
                class="dq-btn p-3.5 bg-white hover:bg-amber-50 text-left text-slate-800 border-2 border-slate-200 hover:border-amber-400 text-sm sm:text-base flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-sky-100 text-sky-800 font-extrabold text-xs flex items-center justify-center shrink-0">${['A', 'B', 'C', 'D'][idx]}</span>
          <span class="font-en font-bold">${opt.label}</span>
        </button>
      `).join('')}
    </div>
  `;
}

function submitChoice(idx) {
  if (battleState.answered) return;
  const q = battleState.deck[battleState.index];
  const chosen = q.options[idx];
  handleAnswer(chosen.isCorrect, chosen.label);
}

function submitTextAnswer() {
  if (battleState.answered) return;
  const q = battleState.deck[battleState.index];
  const val = (document.getElementById('spell-input')?.value || '').trim();
  if (!val) return;
  const isCorrect = val.toLowerCase() === q.answerText.toLowerCase();
  handleAnswer(isCorrect, val);
}

function handleAnswer(isCorrect, userAnswerText) {
  if (battleState.answered) return;
  battleState.answered = true;
  if (battleTimerInterval) { clearInterval(battleTimerInterval); battleTimerInterval = null; }

  const q = battleState.deck[battleState.index];
  const w = q.wordObj;
  const fbBox = document.getElementById('battle-feedback-box');
  const arena = document.getElementById('battle-arena');

  if (!state.wordProgress[w.id]) {
    state.wordProgress[w.id] = { status: 'new', retestStreak: 0, nextReviewDay: state.simDay + 1, interval: 1 };
  }
  const prog = state.wordProgress[w.id];

  if (isCorrect) {
    battleState.correct++;
    const dmg = state.atk + (state.equippedWeapon ? state.equippedWeapon.power : 0);
    battleState.monsterHp = Math.max(0, battleState.monsterHp - dmg);
    playDQSound('hit');

    const slashEl = document.getElementById('battle-slash-fx');
    const dmgEl = document.getElementById('battle-dmg-fx');
    slashEl.classList.remove('hidden');
    slashEl.classList.add('animate-slash');
    dmgEl.textContent = `-${dmg} CRITICAL!`;
    dmgEl.classList.remove('hidden');
    dmgEl.classList.add('animate-dmg');
    setTimeout(() => {
      slashEl.classList.add('hidden');
      dmgEl.classList.add('hidden');
    }, 700);

    if (prog.status === 'retest') {
      prog.retestStreak = (prog.retestStreak || 0) + 1;
      if (prog.retestStreak >= 2) {
        prog.status = 'mastered';
        prog.interval = 2;
        prog.nextReviewDay = state.simDay + 2;
      }
    } else {
      prog.status = 'mastered';
      prog.interval = Math.min(14, (prog.interval || 1) * 2);
      prog.nextReviewDay = state.simDay + prog.interval;
    }

    fbBox.className = 'mt-3 p-4 rounded-2xl border-2 bg-emerald-50 border-emerald-400 text-emerald-950';
    fbBox.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="font-extrabold text-base text-emerald-700">✅ 命中要害！造成 ${dmg} 點傷害！</div>
        <button onclick="speakWordLikeMP3(getVocabDB().find(x=>x.id===${w.id}))" class="dq-btn px-3 py-1 bg-emerald-600 text-white text-xs">🔊 聆聽完整例句</button>
      </div>
      <p class="text-xs sm:text-sm mt-1.5 leading-relaxed">${q.explanation}</p>
      <div class="mt-3 text-right">
        <button onclick="nextBattleStep()" class="dq-btn px-5 py-2 bg-emerald-500 text-white text-sm">繼續前進 ▶</button>
      </div>
    `;
  } else {
    state.hp = Math.max(5, state.hp - 18);
    playDQSound('hurt');
    arena.classList.add('animate-shake');
    setTimeout(() => arena.classList.remove('animate-shake'), 400);

    prog.status = 'retest';
    prog.retestStreak = 0;

    fbBox.className = 'mt-3 p-4 rounded-2xl border-2 bg-rose-50 border-rose-400 text-rose-950';
    fbBox.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="font-extrabold text-base text-rose-700">❌ 攻擊偏離！你的回答：「${userAnswerText}」</div>
        <button onclick="speakWordLikeMP3(getVocabDB().find(x=>x.id===${w.id}))" class="dq-btn px-3 py-1 bg-rose-600 text-white text-xs">🔊 聽正確發音訂正</button>
      </div>
      <p class="text-xs sm:text-sm mt-1.5 leading-relaxed">${q.explanation}</p>
      <div class="mt-1.5 text-xs font-extrabold text-rose-700">⚠️ 已自動將「${w.word}」加入補考修練塔（需在不同回合連續答對 2 次才解除）！</div>
      <div class="mt-3 text-right">
        <button onclick="nextBattleStep()" class="dq-btn px-5 py-2 bg-rose-500 text-white text-sm">記住了，下一題 ▶</button>
      </div>
    `;
  }

  fbBox.classList.remove('hidden');
  updateBattleHUD();
  updateHUD();
  saveGameProgress();
}

function nextBattleStep() {
  stopAllSpeech();
  battleState.index++;
  if (battleState.index >= battleState.deck.length) {
    finishBattle();
  } else {
    renderBattleRound();
    updateBattleHUD();
  }
}

function finishBattle() {
  stopAllSpeech();
  const total = battleState.deck.length;
  const correct = battleState.correct;
  const rate = Math.round((correct / total) * 100);
  const reqRate = currentUnitId === 999 ? 95 : 90;

  if (battleState.mode === 'exam') {
    if (rate >= reqRate) {
      playDQSound('fanfare');
      const rewardGold = currentUnitId === 999 ? 500 : (currentUnitId === 6 ? 250 : 120);
      state.gold += rewardGold;
      state.level += 1;
      if (!state.clearedUnits.includes(currentUnitId)) {
        state.clearedUnits.push(currentUnitId);
      }
      updateHUD();
      saveGameProgress();
      renderStageCards();
      renderWorldMap();
      showModal('🎉 關卡考試合格通關！', `
        正確率：<b class="text-emerald-600 text-lg">${rate}%</b>（達標門檻 ${reqRate}%）<br>
        獲得通關賞金：<b class="text-amber-600">+${rewardGold} G</b> ｜ 勇者等級提升至 <b>Lv.${state.level}</b>！
      `, () => switchScreen('world'));
    } else {
      playDQSound('hurt');
      saveGameProgress();
      showModal('📜 私立中學嚴格考驗：未達及格標準', `
        本次正確率僅 <b class="text-rose-600 text-lg">${rate}%</b>（本關要求至少 <b>${reqRate}%</b>）。<br>
        未通過不得開啟下一關！錯題已全數送入「補考修練塔」，請先複習並完成補考後再戰！
      `, () => switchScreen('tower'));
    }
  } else {
    const rewardGold = correct * 12;
    state.gold += rewardGold;
    playDQSound('coin');
    updateHUD();
    saveGameProgress();
    showModal('⚔️ 特訓戰鬥結束！', `
      本次答對 <b>${correct} / ${total}</b> 題（正確率 ${rate}%）<br>
      獲得訓練賞金：<b class="text-amber-600">+${rewardGold} G</b>！
    `, () => switchScreen(battleState.mode === 'retest' ? 'tower' : 'world'));
  }
}

function exitBattleConfirm() {
  stopAllSpeech();
  if (battleTimerInterval) { clearInterval(battleTimerInterval); battleTimerInterval = null; }
  switchScreen('world');
}

function renderTower() {
  document.getElementById('tower-sim-day').textContent = state.simDay;
  const retestEl = document.getElementById('retest-list-container');
  const srsEl = document.getElementById('srs-list-container');
  const db = getVocabDB();

  const retestEntries = Object.entries(state.wordProgress).filter(([_, p]) => p.status === 'retest');
  if (retestEntries.length === 0) {
    retestEl.innerHTML = `<div class="p-3 rounded-xl bg-white text-xs font-bold text-emerald-700 border border-emerald-200">✨ 目前沒有待補考錯題，太棒了！</div>`;
  } else {
    retestEl.innerHTML = retestEntries.map(([id, p]) => {
      const w = db.find(x => x.id === Number(id));
      if (!w) return '';
      return `
        <div class="p-2.5 rounded-xl bg-white border border-rose-200 flex items-center justify-between">
          <div>
            <span class="font-en font-extrabold text-rose-700">${w.word}</span>
            <span class="text-xs text-slate-600 ml-1.5">${w.zh} (${w.grammarType}: ${w.grammarAnswer})</span>
          </div>
          <span class="text-xs font-extrabold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">連對進度 ${p.retestStreak || 0}/2</span>
        </div>
      `;
    }).join('');
  }

  const masteredEntries = Object.entries(state.wordProgress).filter(([_, p]) => p.status === 'mastered');
  if (masteredEntries.length === 0) {
    srsEl.innerHTML = `<div class="p-3 rounded-xl bg-white text-xs font-bold text-slate-500 border border-sky-200">尚未有已掌握單字，快去挑戰關卡吧！</div>`;
  } else {
    srsEl.innerHTML = masteredEntries.map(([id, p]) => {
      const w = db.find(x => x.id === Number(id));
      if (!w) return '';
      const due = state.simDay >= p.nextReviewDay;
      return `
        <div class="p-2.5 rounded-xl bg-white border ${due ? 'border-amber-400 bg-amber-50' : 'border-sky-200'} flex items-center justify-between">
          <div>
            <span class="font-en font-extrabold text-sky-800">${w.word}</span>
            <span class="text-xs text-slate-600 ml-1.5">${w.zh}</span>
          </div>
          <span class="text-xs font-extrabold px-2 py-0.5 rounded-full ${due ? 'bg-amber-400 text-slate-900' : 'bg-sky-100 text-sky-800'}">
            ${due ? '⏰ 今日到期需複習！' : `第 ${p.nextReviewDay} 天複習`}
          </span>
        </div>
      `;
    }).join('');
  }
}

function simulateNextDay() {
  state.simDay += 1;
  let dueCount = 0;
  Object.entries(state.wordProgress).forEach(([id, p]) => {
    if (p.status === 'mastered' && state.simDay >= p.nextReviewDay) {
      p.status = 'retest';
      p.retestStreak = 1;
      dueCount++;
    }
  });
  updateHUD();
  renderTower();
  saveGameProgress();
  showModal('📅 艾賓浩斯遺忘曲線推進 +1 天', `目前來到冒險第 <b>${state.simDay}</b> 天！<br>共有 <b>${dueCount}</b> 個已學會的單字到達複習週期，已自動排入補考修練塔以防遺忘。`);
}

function renderShop() {
  document.getElementById('shop-gold').textContent = state.gold;
  const grid = document.getElementById('shop-items-grid');
  grid.innerHTML = SHOP_ITEMS.map(item => {
    const owned = state.ownedItems.includes(item.id);
    return `
      <div class="p-4 rounded-2xl bg-slate-50 border-2 border-amber-200 flex flex-col justify-between gap-3">
        <div>
          <div class="flex items-center justify-between">
            <span class="text-3xl">${item.icon}</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800">${item.price} G</span>
          </div>
          <div class="font-extrabold text-base text-slate-800 mt-2">${item.name}</div>
          <p class="text-xs text-slate-600 mt-1">${item.desc}</p>
        </div>
        <button onclick="buyItem('${item.id}')"
                class="dq-btn w-full py-2 text-xs sm:text-sm ${owned && item.type !== 'consumable' ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-slate-900'}">
          ${owned && item.type !== 'consumable' ? '✅ 已裝備持有' : `💰 購買 (${item.price} G)`}
        </button>
      </div>
    `;
  }).join('');
}

function buyItem(itemId) {
  const item = SHOP_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  if (item.type !== 'consumable' && state.ownedItems.includes(item.id)) {
    showModal('⚔️ 已持有此裝備', `你已經裝備了「${item.name}」！`);
    return;
  }
  if (state.gold < item.price) {
    showModal('💰 金幣不足', `購買「${item.name}」需要 <b>${item.price} G</b>，快去通關贏取賞金吧！`);
    return;
  }
  state.gold -= item.price;
  playDQSound('coin');
  if (item.type === 'weapon') {
    state.ownedItems.push(item.id);
    state.equippedWeapon = item;
  } else if (item.type === 'armor') {
    state.ownedItems.push(item.id);
    state.equippedArmor = item;
    state.maxHp += item.hpBonus;
    state.hp = state.maxHp;
  } else if (item.type === 'consumable') {
    state.hp = Math.min(state.maxHp, state.hp + item.heal);
  }
  updateHUD();
  renderShop();
  saveGameProgress();
  showModal('✨ 購買成功！', `已獲得並套用「<b>${item.name}</b>」！`);
}

function saveGameProgress() {
  try {
    localStorage.setItem('WORD_QUEST_LOCAL_SAVE_V1', JSON.stringify(state));
  } catch (e) {}
  if (typeof window.syncStateToCloud === 'function') {
    window.syncStateToCloud();
  }
}

function loadLocalBackupProgress() {
  try {
    const raw = localStorage.getItem('WORD_QUEST_LOCAL_SAVE_V1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
      }
    }
  } catch (e) {}
}

window.getGameState = function () {
  return state;
};

window.applyLoadedGameState = function (loaded) {
  if (!loaded || typeof loaded !== 'object') return;
  state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), loaded);
  try {
    localStorage.setItem('WORD_QUEST_LOCAL_SAVE_V1', JSON.stringify(state));
  } catch (e) {}
  updateHUD();
  selectNode(currentUnitId);
  renderStageCards();
  renderWorldMap();
  if (!document.getElementById('screen-tower').classList.contains('hidden')) renderTower();
  if (!document.getElementById('screen-shop').classList.contains('hidden')) renderShop();
};

function openHeroAccountModal() {
  stopAllSpeech();
  document.getElementById('account-modal').classList.remove('hidden');
}

function closeHeroAccountModal() {
  document.getElementById('account-modal').classList.add('hidden');
}

function switchScreen(screenName) {
  stopAllSpeech();
  if (battleTimerInterval) { clearInterval(battleTimerInterval); battleTimerInterval = null; }

  ['world', 'dojo', 'battle', 'tower', 'shop'].forEach(s => {
    const el = document.getElementById(`screen-${s}`);
    if (el) el.classList.toggle('hidden', s !== screenName);
  });

  if (screenName === 'world') renderWorldMap();
  if (screenName === 'tower') renderTower();
  if (screenName === 'shop') renderShop();
}

function updateHUD() {
  document.getElementById('hud-level').textContent = `Lv.${state.level} 詞彙勇者`;
  document.getElementById('hud-hp').textContent = state.hp;
  document.getElementById('hud-maxhp').textContent = state.maxHp;
  document.getElementById('hud-gold').textContent = state.gold;

  const masteredCount = Object.values(state.wordProgress).filter(p => p.status === 'mastered').length;
  const retestCount = Object.values(state.wordProgress).filter(p => p.status === 'retest').length;
  document.getElementById('hud-mastered').textContent = masteredCount;

  const badge = document.getElementById('hud-retest-badge');
  if (retestCount > 0) {
    badge.textContent = retestCount;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  document.getElementById('hud-hero-avatar').innerHTML = `<span class="text-2xl">🧙‍♂️</span>`;
}

function showModal(title, htmlBody, onClose = null) {
  const modal = document.getElementById('custom-modal');
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = htmlBody;
  const actions = document.getElementById('modal-actions');
  actions.innerHTML = '';
  const btn = document.createElement('button');
  btn.className = 'dq-btn px-6 py-2 bg-sky-500 text-white text-sm';
  btn.textContent = '確定';
  btn.onclick = () => {
    modal.classList.add('hidden');
    if (onClose) onClose();
  };
  actions.appendChild(btn);
  modal.classList.remove('hidden');
}

window.addEventListener('resize', () => {
  if (!document.getElementById('screen-world').classList.contains('hidden')) {
    renderWorldMap();
  }
});

window.onload = function () {
  loadLocalBackupProgress();
  initChapterSelector();
  setupMapInteractions();
  updateHUD();
  selectNode(state.route === 'jr' ? (getCurrentMapNodes()[0]?.unit || 1) : 1);
  renderWorldMap();
};