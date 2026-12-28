/* ==========================================================================
   Talkbuddy — Beijing 3-World Game Map + Route B Western Flagship Stage Engine
   ========================================================================== */

const STORAGE_KEY = 'talkbuddy_beijing_demo_state_v3';
const SYNC_CHANNEL_NAME = 'talkbuddy_beijing_sync_v3';
const COPILOT_OPEN_KEY = 'talkbuddy_copilot_open_v2';

const urlParams = new URLSearchParams(window.location.search);
const windowRole = urlParams.get('role') || 'studio'; // 'studio' | 'learner-popout'

let syncChannel = null;
if ('BroadcastChannel' in window) {
  syncChannel = new BroadcastChannel(SYNC_CHANNEL_NAME);
}

/* Crisp Minimalist SVG Icons (Zero System Emoji Clutter on Learner Stage!) */
const ICONS = {
  play: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>`,
  back: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`,
  prev: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  next: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`,
  check: `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
  cam: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`
};

function makeDefaultStageSession(worldId, stageId) {
  const base = {
    vibePick: null,
    activePhraseIdx: 0, // 0..3 for focused Route B single-card flipper
    phraseViewMode: 'single', // 'single' | 'grid'
    unlockedPhrases: [],
    twistVisible: false,
    twistSolved: false,
    questDone: { q1: false, q2: false, q3: false },
    lastPlayedMove: null,
    nextBranch: null,
    memoryTags: worldId === 'travel'
      ? ['🧋 嗜甜奶茶党', '✈️ 计划来北京旅游']
      : worldId === 'romance'
        ? ['☕ 爱喝冰美式', '🎬 爱看东亚剧/动漫']
        : ['💻 互联网/科技打工人', '☕ 爱喝冰美式'],
    buddyNote: ''
  };
  if (worldId === 'travel' && stageId === 1) {
    base.boba = { iceP: 'shǎo bīng', iceH: '少冰', sugarP: 'wēi táng', sugarH: '微糖', topP: 'nǎigài', topH: '奶盖' };
  }
  if (worldId === 'romance') {
    base.chemistry = 42;
    base.romancePromptIdx = 0;
  }
  if (worldId === 'rant') {
    base.battery = 18;
    base.moyuPick = null;
    base.liveFeed = [
      { tag: 'Chen', text: '“I literally mō yú in the Beijing library every afternoon lol”' }
    ];
  }
  return base;
}

function getDefaultState() {
  return {
    worldId: 'travel',
    stageId: 1,
    view: 'map', // 'map' | 'stage'
    selectedNodeByWorld: { travel: 1, romance: 1, rant: 1 },
    clearedStagesByWorld: { travel: [], romance: [], rant: [] },
    phaseIndex: 0, // 0..4
    xp: 60,
    zoomCleanMode: false,
    showAllEnglish: true, // Crisp English clearly readable by default in Route B, toggleable to mask!
    safetyAlert: null,
    stageSessions: {}
  };
}

let state = loadState();
let splitOpen = windowRole === 'studio'
  ? (localStorage.getItem(COPILOT_OPEN_KEY) !== null
      ? localStorage.getItem(COPILOT_OPEN_KEY) === '1'
      : true)
  : false;

let sessionTimerSeconds = 25 * 60;
let timerInterval = null;
let localWebcamStream = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...getDefaultState(), ...JSON.parse(raw) };
  } catch (e) {}
  return getDefaultState();
}

function saveAndBroadcast(fxEvent = null) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  if (syncChannel) syncChannel.postMessage({ type: 'STATE_SYNC', state, fxEvent });
}

if (syncChannel) {
  syncChannel.onmessage = (e) => {
    const msg = e.data;
    if (!msg) return;
    if (msg.type === 'STATE_SYNC' && msg.state) {
      state = msg.state;
      renderAll();
      if (msg.fxEvent) playLocalFx(msg.fxEvent);
    }
  };
}

window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY && e.newValue) {
    try {
      state = { ...getDefaultState(), ...JSON.parse(e.newValue) };
      renderAll();
    } catch (err) {}
  }
});

/* Helpers */
function getWorld(id = state.worldId) {
  return window.TALKBUDDY_WORLDS.find(w => w.id === id) || window.TALKBUDDY_WORLDS[0];
}

function getBuddyCam(worldId = state.worldId) {
  if (worldId === 'travel') return 'assets/cams/leo.jpg';
  if (worldId === 'romance') return 'assets/cams/mia.jpg';
  return 'assets/cams/chen.jpg';
}

function getStageContent(worldId = state.worldId, stageId = state.stageId) {
  const world = getWorld(worldId);
  if (stageId === 1) {
    return {
      sceneImage: world.sceneImage,
      questChecklist: world.questChecklist,
      phases: world.phases
    };
  }
  const extra = (window.TALKBUDDY_EXTRA_STAGES || {})[`${worldId}:${stageId}`];
  return extra || { sceneImage: world.sceneImage, questChecklist: world.questChecklist, phases: world.phases };
}

function getSession(worldId = state.worldId, stageId = state.stageId) {
  const key = `${worldId}:${stageId}`;
  if (!state.stageSessions[key]) {
    state.stageSessions[key] = makeDefaultStageSession(worldId, stageId);
  }
  return state.stageSessions[key];
}

function isStageCleared(worldId, stageId) {
  return (state.clearedStagesByWorld[worldId] || []).includes(stageId);
}

function getTotalStars() {
  const c = state.clearedStagesByWorld;
  return ((c.travel || []).length + (c.romance || []).length + (c.rant || []).length) * 3;
}

function getLevel() {
  return Math.max(1, 1 + Math.floor(state.xp / 100));
}

/* Real Local Webcam Toggle for Bottom Video Window */
async function toggleRealWebcam() {
  if (localWebcamStream) {
    localWebcamStream.getTracks().forEach(t => t.stop());
    localWebcamStream = null;
    renderLearnerStage();
    showXpToast('Camera paused · Back to preview');
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showXpToast('Camera API unavailable in this browser context');
    return;
  }
  try {
    localWebcamStream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 360 }, audio: false });
    renderLearnerStage();
    showXpToast('Live camera connected!');
  } catch (err) {
    showXpToast('Camera permission declined · Showing preview');
  }
}

function attachLocalWebcamIfActive() {
  if (!localWebcamStream) return;
  const vid = document.getElementById('live-user-video');
  if (vid && vid.srcObject !== localWebcamStream) {
    vid.srcObject = localWebcamStream;
  }
}

/* Natural Neural Human Voice Engine */
let activeAudioEl = null;

function playAudio(clipId, slow = false, fallbackText = '') {
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl = null;
  }
  const hasSlowDedicated = slow && clipId && clipId.length === 2;
  const src = clipId ? `assets/audio/${clipId}${hasSlowDedicated ? '_slow' : ''}.mp3` : null;

  const frame = document.getElementById('ed-art-frame');
  if (frame) frame.classList.add('speaking');

  if (src) {
    const audio = new Audio(src);
    if (slow && !hasSlowDedicated) {
      audio.playbackRate = 0.78;
      audio.preservesPitch = true;
    }
    activeAudioEl = audio;
    audio.onended = () => { if (frame) frame.classList.remove('speaking'); };
    audio.onerror = () => {
      if (frame) frame.classList.remove('speaking');
      if (fallbackText) speakFallback(fallbackText, slow);
    };
    audio.play().catch(() => {
      if (frame) frame.classList.remove('speaking');
      if (fallbackText) speakFallback(fallbackText, slow);
    });
  } else if (fallbackText) {
    speakFallback(fallbackText, slow);
  }
}

function speakFallback(text, slow = false) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-CN';
  utter.rate = slow ? 0.68 : 0.94;
  window.speechSynthesis.speak(utter);
}

function getBobaAudioId(b) {
  const iceMap = { '少冰': 'shao', '去冰': 'qu', '正常冰': 'zheng' };
  const sugarMap = { '微糖': 'wei', '半糖': 'ban', '无糖': 'wu' };
  const topMap = { '珍珠': 'zhenzhu', '奶盖': 'naigai', '椰果': 'yeguo' };
  return `boba_${iceMap[b.iceH] || 'shao'}_${sugarMap[b.sugarH] || 'wei'}_${topMap[b.topH] || 'naigai'}`;
}

function playLiveBobaOrder(slow = false) {
  const b = getSession('travel', 1).boba;
  const fullHanzi = `我要一杯奶茶，${b.iceH}，${b.sugarH}，加${b.topH}！`;
  playAudio(getBobaAudioId(b), slow, fullHanzi);
}

/* FX */
function triggerFx(fxEvent) {
  playLocalFx(fxEvent);
  saveAndBroadcast(fxEvent);
}

function playLocalFx(fx) {
  if (!fx) return;
  if (fx.emoji) burstEmoji(fx.emoji, fx.count || 5);
  if (fx.toast) showXpToast(fx.toast);
}

function burstEmoji(emoji, count = 5) {
  const layer = document.getElementById('burst-layer');
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'floating-emoji';
    el.textContent = emoji;
    el.style.left = (15 + Math.random() * 70) + '%';
    el.style.bottom = (28 + Math.random() * 44) + 'px';
    el.style.animationDelay = (i * 0.08) + 's';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 2100);
  }
}

let toastTimer = null;
function showXpToast(message) {
  const box = document.getElementById('xp-toast-container');
  if (!box) return;
  box.innerHTML = `<div class="xp-toast">${message}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { box.innerHTML = ''; }, 2400);
}

/* Layout & Navigation */
function applyLayoutMode() {
  const shell = document.getElementById('app-shell');
  const pane = document.getElementById('learner-pane');
  const world = getWorld();
  shell.classList.remove('theme-travel', 'theme-romance', 'theme-rant', 'mode-learner-only', 'mode-split', 'mode-copilot-only');
  shell.classList.add(world.themeClass);
  pane.classList.toggle('is-editorial-stage', state.view === 'stage');

  const toggleBtn = document.getElementById('toggle-copilot-btn');
  const floatHandle = document.getElementById('copilot-floating-handle');

  if (windowRole === 'learner-popout') {
    shell.classList.add('mode-learner-only');
    if (toggleBtn) toggleBtn.style.display = 'none';
    if (floatHandle) floatHandle.classList.remove('visible');
  } else if (splitOpen) {
    shell.classList.add('mode-split');
    if (toggleBtn) {
      toggleBtn.style.display = '';
      toggleBtn.textContent = state.view === 'stage' ? '收起教练窗' : '✕ 收起教练窗';
    }
    if (floatHandle) floatHandle.classList.remove('visible');
  } else {
    shell.classList.add('mode-learner-only');
    if (toggleBtn) {
      toggleBtn.style.display = '';
      toggleBtn.textContent = state.view === 'stage' ? '教练副驾驶' : '🎛️ 教练副驾驶';
    }
    if (floatHandle) floatHandle.classList.add('visible');
  }
}

function setCopilotOpen(open) {
  splitOpen = !!open;
  try { localStorage.setItem(COPILOT_OPEN_KEY, splitOpen ? '1' : '0'); } catch (e) {}
  applyLayoutMode();
  if (splitOpen) renderCopilot();
}

function toggleSplitMode() { setCopilotOpen(!splitOpen); }

window.addEventListener('keydown', (e) => {
  if (e.shiftKey && (e.key === 'C' || e.key === 'c')) {
    if (windowRole !== 'learner-popout') toggleSplitMode();
  }
});

function popoutLearnerWindow() {
  const url = `${window.location.pathname}?role=learner-popout`;
  window.open(url, 'TalkbuddyLearnerStage', 'width=1280,height=780,menubar=no,toolbar=no');
  showXpToast('已弹出纯净老外投屏窗 · Zoom 共享该窗口即可实时联动');
}

function toggleZoomCleanMode() {
  state.zoomCleanMode = !state.zoomCleanMode;
  saveAndBroadcast();
  renderAll();
}

function selectWorld(worldId) {
  state.worldId = worldId;
  state.view = 'map';
  state.phaseIndex = 0;
  saveAndBroadcast();
  renderAll();
}

function goMap() {
  state.view = 'map';
  stopTimer();
  saveAndBroadcast();
  renderAll();
}

function selectMapNode(nodeId) {
  state.selectedNodeByWorld[state.worldId] = nodeId;
  saveAndBroadcast();
  renderAll();
}

function enterStage(nodeId = 1) {
  const world = getWorld();
  const node = world.mapNodes.find(n => n.id === nodeId);
  if (!node) return;
  state.stageId = nodeId;
  state.selectedNodeByWorld[world.id] = nodeId;
  state.view = 'stage';
  state.phaseIndex = 0;
  state.safetyAlert = null;
  sessionTimerSeconds = 25 * 60;
  startTimer();
  saveAndBroadcast({ toast: `Entered ${node.title} · 25 min session` });
  renderAll();
}

function setPhase(idx) {
  const stage = getStageContent();
  state.phaseIndex = Math.max(0, Math.min(stage.phases.length - 1, idx));
  saveAndBroadcast();
  renderAll();
}

function setActivePhrase(idx) {
  const stage = getStageContent();
  const s = getSession();
  const list = stage.phases[1].phrases;
  s.activePhraseIdx = (idx + list.length) % list.length;
  saveAndBroadcast();
  renderLearnerStage();
}

function setPhraseViewMode(mode) {
  const s = getSession();
  s.phraseViewMode = mode;
  saveAndBroadcast();
  renderLearnerStage();
}

function startTimer() {
  stopTimer();
  timerInterval = setInterval(() => {
    if (sessionTimerSeconds > 0) {
      sessionTimerSeconds--;
      const el = document.getElementById('copilot-timer');
      if (el) el.textContent = formatTime(sessionTimerSeconds);
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

/* Gameplay Interactions */
function pickVibe(optionId) {
  const s = getSession();
  const world = getWorld();
  s.vibePick = optionId;
  if (world.id === 'romance') s.chemistry = Math.min(100, (s.chemistry || 42) + 12);
  state.xp += 15;
  saveAndBroadcast({ toast: '+15 XP · Ice broken!' });
  renderAll();
}

function updateBattery(val) {
  const s = getSession();
  s.battery = Number(val);
  saveAndBroadcast();
  renderAll();
}

function togglePhraseUnlock(phraseId) {
  const world = getWorld();
  const stage = getStageContent();
  const s = getSession();
  const idx = s.unlockedPhrases.indexOf(phraseId);
  if (idx === -1) {
    s.unlockedPhrases.push(phraseId);
    state.xp += 30;
    if (world.id === 'romance') s.chemistry = Math.min(100, (s.chemistry || 42) + 11);
    if (s.unlockedPhrases.length >= 3) s.questDone.q1 = true;
    const pIdx = stage.phases[1].phrases.findIndex(p => p.id === phraseId);
    if (pIdx >= 0) {
      s.activePhraseIdx = pIdx;
      const pObj = stage.phases[1].phrases[pIdx];
      playAudio(pObj.id, false, pObj.speak);
    }
    triggerFx({ toast: `Unlocked phrase +30 XP (${s.unlockedPhrases.length}/4)` });
  } else {
    s.unlockedPhrases.splice(idx, 1);
    saveAndBroadcast();
  }
  renderAll();
}

function toggleAllEnglish() {
  state.showAllEnglish = !state.showAllEnglish;
  saveAndBroadcast();
  renderAll();
}

function setBobaOption(kind, p, h) {
  const s = getSession('travel', 1);
  if (kind === 'ice') { s.boba.iceP = p; s.boba.iceH = h; }
  if (kind === 'sugar') { s.boba.sugarP = p; s.boba.sugarH = h; }
  if (kind === 'top') { s.boba.topP = p; s.boba.topH = h; }
  playLiveBobaOrder(false);
  saveAndBroadcast();
  renderAll();
}

function clinkBoba() {
  playAudio('t_clink', false, '干杯！太好喝了！真香！');
  state.xp += 20;
  triggerFx({ emoji: '🧋', count: 5, toast: 'Gān bēi! Cheers! +20 XP' });
  renderAll();
}

function playMoveCard(phraseObj) {
  const world = getWorld();
  const s = getSession();
  s.lastPlayedMove = phraseObj;
  if (world.id === 'romance') s.chemistry = Math.min(100, (s.chemistry || 42) + 14);
  if (!s.unlockedPhrases.includes(phraseObj.id)) {
    s.unlockedPhrases.push(phraseObj.id);
    if (s.unlockedPhrases.length >= 3) s.questDone.q1 = true;
  }
  playAudio(phraseObj.id, false, phraseObj.speak);
  triggerFx({ toast: `${phraseObj.hanzi} · +15 XP` });
  state.xp += 15;
  renderAll();
}

function pickMoyuMove(moveId, audioId, label, phrase) {
  const s = getSession();
  s.moyuPick = moveId;
  s.liveFeed.unshift({ tag: 'Alex', text: `confessed: “${label}” → ${phrase}` });
  if (s.liveFeed.length > 4) s.liveFeed.pop();
  s.questDone.q3 = true;
  playAudio(audioId, false, phrase);
  triggerFx({ toast: 'Mō yú move logged · +20 XP' });
  state.xp += 20;
  renderAll();
}

function hitRantSoundboard(emoji, audioId, cn, feedText) {
  const s = getSession();
  playAudio(audioId, false, cn);
  s.liveFeed.unshift({ tag: 'LIVE', text: feedText });
  if (s.liveFeed.length > 4) s.liveFeed.pop();
  triggerFx({ emoji, count: 4 });
  renderAll();
}

function triggerPlotTwist() {
  const s = getSession();
  s.twistVisible = !s.twistVisible;
  if (s.twistVisible) triggerFx({ toast: 'PLOT TWIST triggered!' });
  else saveAndBroadcast();
  renderAll();
}

function solveTwist(audioId, comebackSpeak, comebackHanzi) {
  const s = getSession();
  s.twistSolved = true;
  s.questDone.q2 = true;
  state.xp += 40;
  playAudio(audioId, false, comebackSpeak);
  triggerFx({ toast: `Twist cleared! ${comebackHanzi} (+40 XP)` });
  renderAll();
}

function toggleQuestCheck(qId) {
  const s = getSession();
  s.questDone[qId] = !s.questDone[qId];
  if (s.questDone[qId]) {
    state.xp += 25;
    triggerFx({ toast: 'Quest goal completed +25 XP' });
  } else {
    saveAndBroadcast();
  }
  renderAll();
}

function sendSafetySignal(type) {
  const map = {
    slower: { learner: 'Asked Buddy to speak slower', copilot: '🐢 老外点击了「说慢一点」，请放慢语速并用短句！' },
    repeat: { learner: 'Asked Buddy to repeat', copilot: '🔁 老外点击了「再说一遍」，请清晰再读一次刚刚的表达！' },
    hint: { learner: 'Requested a quick hint', copilot: '💡 老外点击了「Hint 求助」，可用简单英文提示他怎么说！' }
  };
  const info = map[type];
  state.safetyAlert = info.copilot;
  triggerFx({ toast: info.learner });
  renderAll();
}

function clearSafetyAlert() {
  state.safetyAlert = null;
  saveAndBroadcast();
  renderAll();
}

function selectNextBranch(branchId) {
  const s = getSession();
  s.nextBranch = branchId;
  saveAndBroadcast({ toast: 'Next Beijing episode saved!' });
  renderAll();
}

function toggleMemoryTag(tag) {
  const s = getSession();
  const idx = s.memoryTags.indexOf(tag);
  if (idx === -1) s.memoryTags.push(tag);
  else s.memoryTags.splice(idx, 1);
  saveAndBroadcast();
  renderAll();
}

function updateBuddyNote(val) {
  const s = getSession();
  s.buddyNote = val;
  saveAndBroadcast();
  if (state.view === 'stage' && state.phaseIndex === 4) renderLearnerStage();
}

function completeStageAndStampMap() {
  const world = getWorld();
  const node = world.mapNodes.find(n => n.id === state.stageId) || world.mapNodes[0];
  const s = getSession();
  s.questDone = { q1: true, q2: true, q3: true };

  if (!state.clearedStagesByWorld[world.id]) state.clearedStagesByWorld[world.id] = [];
  if (!state.clearedStagesByWorld[world.id].includes(state.stageId)) {
    state.clearedStagesByWorld[world.id].push(state.stageId);
    state.xp += 120;
  }

  const nextUnplayed = world.mapNodes.find(n => !state.clearedStagesByWorld[world.id].includes(n.id));
  state.selectedNodeByWorld[world.id] = nextUnplayed ? nextUnplayed.id : state.stageId;
  state.view = 'map';
  stopTimer();
  triggerFx({
    emoji: '🏆',
    count: 8,
    toast: `🏆 ${node.titleCn} 已盖章 CLEAR ⭐⭐⭐！`
  });
  renderAll();
}

function resetAllProgress() {
  state = getDefaultState();
  saveAndBroadcast({ toast: 'Progress reset' });
  renderAll();
}

/* ==========================================================================
   RENDERING — WORLD MAP (AAA GAME) vs STAGE VIEW (ROUTE B WESTERN EDITORIAL)
   ========================================================================== */

function renderAll() {
  applyLayoutMode();
  const world = getWorld();
  const stage = getStageContent();

  const backdrop = document.getElementById('art-backdrop');
  const fallbackGradients = {
    travel: 'linear-gradient(135deg, #1b3a4b 0%, #0d9488 50%, #f59e0b 100%)',
    romance: 'linear-gradient(135deg, #2d1b36 0%, #9d3c5c 52%, #f4a261 100%)',
    rant: 'linear-gradient(135deg, #0f1021 0%, #312e81 55%, #581c87 100%)'
  };
  backdrop.style.backgroundImage = `url('${world.mapImage}'), ${fallbackGradients[world.id]}`;
  backdrop.classList.toggle('is-stage-view', state.view === 'stage');

  document.getElementById('hud-city-clock').textContent =
    `${world.learner.city} ${world.learner.time} ↔ BEIJING ${world.buddy.time}`;
  document.getElementById('hud-stars').textContent = getTotalStars();
  document.getElementById('hud-level').textContent = getLevel();

  const centerSlot = document.getElementById('hud-center-slot');
  if (state.view === 'map') {
    centerSlot.innerHTML = window.TALKBUDDY_WORLDS.map(w => `
      <button onclick="selectWorld('${w.id}')" class="world-tab-btn ${w.id === state.worldId ? 'active' : ''}">
        ${w.tabLabel}
      </button>
    `).join('');
  } else {
    /* Route B Clean Fine-Line 5-Step Bar in Center Header */
    centerSlot.innerHTML = `
      <div class="ed-step-strip">
        <button onclick="goMap()" class="ed-back-btn" title="Back to Beijing World Map">${ICONS.back} Map</button>
        ${stage.phases.map((ph, idx) => `
          ${idx > 0 ? '<span class="ed-step-dot"></span>' : ''}
          <button onclick="setPhase(${idx})" class="ed-step-btn ${idx === state.phaseIndex ? 'active' : idx < state.phaseIndex ? 'done' : ''}">
            ${ph.short}
          </button>
        `).join('')}
      </div>
    `;
  }

  if (state.view === 'map') renderWorldMap();
  else renderLearnerStage();

  renderCopilot();
}

/* RENDER OPEN WORLD MAP (AAA BEIJING GAME MAPS) */
function renderWorldMap() {
  const world = getWorld();
  const clearedArr = state.clearedStagesByWorld[world.id] || [];
  const selectedId = state.selectedNodeByWorld[world.id] || 1;
  const selectedNode = world.mapNodes.find(n => n.id === selectedId) || world.mapNodes[0];
  const selectedCleared = clearedArr.includes(selectedNode.id);

  let pathHtml = '';
  for (let i = 0; i < world.mapNodes.length - 1; i++) {
    const a = world.mapNodes[i];
    const b = world.mapNodes[i + 1];
    const cx = (a.x + b.x) / 2;
    const cy = Math.min(a.y, b.y) - 10;
    const eitherCleared = clearedArr.includes(a.id) || clearedArr.includes(b.id);
    const strokeCol = eitherCleared ? '#34D399' : world.accentColor;
    pathHtml += `
      <path d="M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}" fill="none" stroke="${strokeCol}" stroke-opacity="${eitherCleared ? '0.45' : '0.24'}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}" class="route-glow-line" stroke="${strokeCol}" stroke-width="${eitherCleared ? '0.85' : '0.55'}"/>
    `;
  }

  const nodesHtml = world.mapNodes.map(node => {
    const cleared = clearedArr.includes(node.id);
    const st = cleared ? 'cleared' : 'active';
    const isSel = node.id === selectedId;
    const chipLabel = cleared ? 'CLEAR ⭐⭐⭐' : `${node.code} · PLAY`;
    return `
      <div class="map-node ${isSel ? 'selected' : ''}" style="left:${node.x}%; top:${node.y}%;" onclick="selectMapNode(${node.id})" ondblclick="enterStage(${node.id})">
        ${isSel ? `
          <div class="map-buddy-bubble">
            <img src="${getBuddyCam(world.id)}" alt="${world.buddy.name}" style="width:26px; height:26px; border-radius:50%; object-fit:cover;" />
            <span>${node.buddyLine}</span>
          </div>
        ` : ''}
        <div class="node-status-chip state-${st}">${chipLabel}</div>
        <div class="node-orb-wrap">
          ${isSel && !cleared ? '<div class="node-beacon"></div>' : ''}
          <div class="node-orb state-${st}">${node.icon}</div>
        </div>
        <div class="node-title-plate">
          <div class="node-title-en">${node.title}</div>
          <div class="node-title-cn">${node.titleCn}</div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('learner-main').innerHTML = `
    <div class="map-viewport">
      <div class="hud-glass world-header-card">
        <div class="world-eyebrow">${world.artStyleBadge} · 自由选关</div>
        <div class="world-title-main">${world.worldName}</div>
        <div style="font-size:12px; color:rgba(255,255,255,0.78); margin-top:4px;">
          ${world.worldNameCn} · 全开放自由挑着玩 · 已打卡 ${clearedArr.length}/4 站
        </div>
      </div>

      <svg class="map-route-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        ${pathHtml}
      </svg>

      ${nodesHtml}
    </div>
  `;

  const ctaText = selectedCleared
    ? `🔁 再玩一次 ${selectedNode.code} →`
    : `🎮 立即进入 ${selectedNode.code} →`;

  document.getElementById('learner-bottom').innerHTML = `
    <div class="map-bottom-dock">
      <div class="hud-glass quest-launch-bar">
        <div class="launch-left">
          <div class="launch-icon">${selectedNode.icon}</div>
          <div style="min-width:0;">
            <div class="launch-meta">
              <span style="color:${world.accentColor}; font-weight:800;">${selectedNode.code}</span>
              <span>·</span>
              <span>Co-op with <strong>${world.buddy.name}</strong> (${world.buddy.city})</span>
              <span>·</span>
              <span>25 min · 任意顺序可玩</span>
            </div>
            <div class="launch-title">${selectedNode.title} · ${selectedNode.titleCn}</div>
            <div class="launch-desc">${selectedNode.preview}</div>
          </div>
        </div>
        <button onclick="enterStage(${selectedNode.id})" class="cta-primary">
          ${ctaText}
        </button>
      </div>
    </div>
  `;
}

/* RENDER ROUTE B WESTERN FLAGSHIP EDITORIAL STAGE */
function renderLearnerStage() {
  const world = getWorld();
  const stage = getStageContent();
  const s = getSession();
  const phase = stage.phases[state.phaseIndex];
  const curNode = world.mapNodes.find(n => n.id === state.stageId) || world.mapNodes[0];

  let leftCardInner = '';

  /* PHASE 0: VIBE CHECK */
  if (phase.id === 'vibe') {
    const heroImg = stage.phases[1].phrases[0].imgFallback || `assets/phrases/${stage.phases[1].phrases[0].id}.jpg`;
    if (phase.isBatterySlider) {
      const b = s.battery;
      const bLabel = b < 30 ? 'Running on fumes · Tǎng píng' : b < 70 ? 'Stealth slacking · Mō yú' : 'Full hustle · Tài juǎn le';
      leftCardInner = `
        <div class="ed-card-topbar">
          <span class="ed-kicker">01 · Vibe Check · ${curNode.title}</span>
          <span style="font-family:var(--font-mono); font-size:11.5px; color:var(--stage-muted);">${phase.duration}</span>
        </div>
        <div class="ed-hero-wrap" style="gap:16px;">
          <div class="ed-art-frame" style="width:min(100%, 400px); cursor:default;">
            <img src="${heroImg}" alt="${phase.title}" />
          </div>
          <div>
            <h2 class="ed-title">${phase.title}</h2>
            <p class="ed-subtitle">${phase.subtitle}</p>
          </div>
          <div style="width:100%; max-width:520px; padding:16px 18px; border-radius:16px; background:#FAF8F4; border:1px solid var(--stage-border); text-align:left;">
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; margin-bottom:10px;">
              <span>Your Monday Battery</span>
              <span style="color:var(--stage-accent);">${b}% · ${bLabel}</span>
            </div>
            <input type="range" min="5" max="100" value="${b}" oninput="updateBattery(this.value)" style="width:100%; accent-color:var(--stage-accent); cursor:pointer;" />
            <div style="display:flex; justify-content:space-between; font-size:11.5px; color:var(--stage-muted); margin-top:6px;">
              <span>5% Exhausted</span><span>50% Slacking</span><span>100% Wired</span>
            </div>
          </div>
          <div class="ed-callout" style="width:100%; max-width:520px; text-align:left;">
            <strong>Chen (Beijing · 11:15 PM):</strong> “I’m sitting at 18% in my Wudaokou dorm right now. Ready to learn how Chinese students actually vent about Monday?”
          </div>
        </div>
      `;
    } else {
      const picked = phase.vibeOptions.find(o => o.id === s.vibePick);
      leftCardInner = `
        <div class="ed-card-topbar">
          <span class="ed-kicker">01 · Vibe Check · ${curNode.title}</span>
          <span style="font-family:var(--font-mono); font-size:11.5px; color:var(--stage-muted);">${phase.duration}</span>
        </div>
        <div class="ed-hero-wrap" style="gap:16px;">
          <div class="ed-art-frame" style="width:min(100%, 410px); cursor:default;">
            <img src="${heroImg}" alt="${phase.title}" />
          </div>
          <div>
            <h2 class="ed-title">${phase.title}</h2>
            <p class="ed-subtitle">${phase.subtitle}</p>
          </div>
          <div class="ed-choice-grid" style="width:100%;">
            ${phase.vibeOptions.map((o, i) => `
              <button onclick="pickVibe('${o.id}')" class="ed-choice-card ${s.vibePick === o.id ? 'selected' : ''}">
                <div style="font-family:var(--font-mono); font-size:11px; color:var(--stage-accent); font-weight:700;">OPTION 0${i + 1}</div>
                <div style="font-size:14.5px; font-weight:800; margin-top:5px;">${o.label}</div>
                <div style="font-size:12px; color:var(--stage-muted); margin-top:2px;">${o.cn}</div>
              </button>
            `).join('')}
          </div>
          ${picked ? `<div class="ed-callout" style="width:100%; text-align:left;"><strong>${world.buddy.name}:</strong> ${picked.reaction}</div>` : ''}
        </div>
      `;
    }
  }

  /* PHASE 1: PHRASES — EXACT ROUTE B SINGLE-CARD HERO + OPTIONAL ALL-4 GRID */
  if (phase.id === 'phrases') {
    const phrases = phase.phrases;
    const activeIdx = s.activePhraseIdx || 0;
    const p = phrases[activeIdx] || phrases[0];
    const unlocked = s.unlockedPhrases.includes(p.id);
    const imgSrc = p.imgFallback ? p.imgFallback : `assets/phrases/${p.id}.jpg`;
    const pinyinHtml = p.syllables.map(sy => `<span class="ed-t${sy.t}">${sy.p}</span>`).join('');

    const bodyContent = s.phraseViewMode === 'grid'
      ? `
        <div class="ed-mini-grid">
          ${phrases.map((item, idx) => {
            const isU = s.unlockedPhrases.includes(item.id);
            const src = item.imgFallback ? item.imgFallback : `assets/phrases/${item.id}.jpg`;
            return `
              <button onclick="setActivePhrase(${idx}); playAudio('${item.id}', false, '${item.speak}')" class="ed-mini-card ${idx === activeIdx ? 'active' : ''} ${isU ? 'unlocked' : ''}">
                <div class="ed-mini-img-wrap">
                  <img src="${src}" alt="${item.english}" />
                </div>
                <div class="ed-mini-text">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                    <span class="ed-mini-pinyin">${item.syllables.map(x=>x.p).join(' ')}</span>
                    ${isU ? '<span style="font-size:10px; font-weight:800; color:#0F766E; flex-shrink:0;">✓ Spoken</span>' : ''}
                  </div>
                  <div class="ed-mini-sub">${item.hanzi} · ${item.english}</div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      `
      : `
        <div class="ed-hero-wrap">
          <div id="ed-art-frame" class="ed-art-frame" onclick="playAudio('${p.id}', false, '${p.speak}')" title="Click artwork to hear ${world.buddy.name} speak">
            <img src="${imgSrc}" alt="${p.english}" />
          </div>

          <span class="ed-kicker">0${activeIdx + 1} / 0${phrases.length} · ${p.stepTag.replace(/^\d+\s*·\s*/, '')}</span>

          <div class="ed-pinyin-hero">${pinyinHtml}</div>

          <div class="ed-sub-meaning">
            <span>${p.hanzi}</span>
            <span style="margin:0 8px; opacity:.4;">·</span>
            <span class="en-part ${state.showAllEnglish ? '' : 'masked'}" title="Hover to peek English">${p.english}</span>
          </div>

          <div class="ed-controls-row">
            <button onclick="playAudio('${p.id}', false, '${p.speak}')" class="ed-play-circle" title="Play natural voice (${world.buddy.name})">
              ${ICONS.play}
            </button>
            <div class="ed-pill-dock">
              <button onclick="playAudio('${p.id}', true, '${p.speak}')">Slower</button>
              <button onclick="playAudio('${p.id}', false, '${p.speak}')">Repeat</button>
              <button onclick="sendSafetySignal('hint')">Hint</button>
            </div>
            <button onclick="togglePhraseUnlock('${p.id}')" class="${unlocked ? 'ed-btn-secondary' : 'ed-btn-primary'}" style="padding:8px 14px; font-size:12px;">
              ${unlocked ? 'Spoken ✓' : 'Mark Spoken (+30 XP)'}
            </button>
          </div>
        </div>
      `;

    leftCardInner = `
      <div class="ed-card-topbar">
        <span class="ed-kicker">Story Chain · ${phase.storyChainHint}</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <button onclick="toggleAllEnglish()" class="ed-btn-secondary" style="padding:5px 10px; font-size:11.5px;">
            ${state.showAllEnglish ? 'Hide English' : 'Show English'}
          </button>
          <div class="ed-view-toggle">
            <button onclick="setPhraseViewMode('single')" class="${s.phraseViewMode !== 'grid' ? 'active' : ''}">Focus</button>
            <button onclick="setPhraseViewMode('grid')" class="${s.phraseViewMode === 'grid' ? 'active' : ''}">All 4</button>
          </div>
        </div>
      </div>

      ${bodyContent}

      <div class="ed-filmstrip">
        <button onclick="setActivePhrase(${activeIdx - 1})" class="ed-btn-secondary" style="display:inline-flex; align-items:center; gap:4px; padding:6px 12px;">
          ${ICONS.prev} Prev
        </button>
        <div class="ed-dots">
          ${phrases.map((item, idx) => `
            <button onclick="setActivePhrase(${idx})" class="ed-dot-btn ${idx === activeIdx ? 'active' : ''} ${s.unlockedPhrases.includes(item.id) ? 'done' : ''}">
              0${idx + 1}${s.unlockedPhrases.includes(item.id) ? ' ✓' : ''}
            </button>
          `).join('')}
        </div>
        <button onclick="setActivePhrase(${activeIdx + 1})" class="ed-btn-secondary" style="display:inline-flex; align-items:center; gap:4px; padding:6px 12px;">
          Next ${ICONS.next}
        </button>
      </div>
    `;
  }

  /* PHASE 2: ROLEPLAY + PLOT TWIST */
  if (phase.id === 'roleplay') {
    const phrases = stage.phases[1].phrases;
    let roleplayMain = '';

    if (phase.roleplayType === 'bobaBuilder') {
      const b = s.boba;
      const fullPinyin = `Wǒ yào yī bēi nǎichá, ${b.iceP}, ${b.sugarP}, jiā ${b.topP}!`;
      const fullHanzi = `我要一杯奶茶，${b.iceH}，${b.sugarH}，加${b.topH}！`;
      roleplayMain = `
        <div style="display:grid; grid-template-columns: 220px minmax(0,1fr); gap:16px; align-items:center;">
          <div class="ed-art-frame" style="width:100%;" onclick="playLiveBobaOrder(false)">
            <img src="assets/phrases/t2.jpg" alt="Customize Beijing Boba" />
          </div>
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div>
              <div style="font-size:11.5px; font-weight:700; color:var(--stage-muted); margin-bottom:5px;">1. Ice Level</div>
              <div class="token-row">
                ${[['shǎo bīng','少冰','Less Ice'],['qù bīng','去冰','No Ice'],['zhèngcháng bīng','正常冰','Regular']].map(([p,h,en]) => `
                  <button onclick="setBobaOption('ice','${p}','${h}')" class="ed-chip ${b.iceP===p?'active':''}">${p} · ${en}</button>
                `).join('')}
              </div>
            </div>
            <div>
              <div style="font-size:11.5px; font-weight:700; color:var(--stage-muted); margin-bottom:5px;">2. Sugar Level</div>
              <div class="token-row">
                ${[['wēi táng','微糖','30%'],['bàn táng','半糖','50%'],['wú táng','无糖','0%']].map(([p,h,en]) => `
                  <button onclick="setBobaOption('sugar','${p}','${h}')" class="ed-chip ${b.sugarP===p?'active':''}">${p} · ${en}</button>
                `).join('')}
              </div>
            </div>
            <div>
              <div style="font-size:11.5px; font-weight:700; color:var(--stage-muted); margin-bottom:5px;">3. Topping</div>
              <div class="token-row">
                ${[['zhēnzhū','珍珠','Pearls'],['nǎigài','奶盖','Cheese Foam'],['yēguǒ','椰果','Coconut']].map(([p,h,en]) => `
                  <button onclick="setBobaOption('top','${p}','${h}')" class="ed-chip ${b.topP===p?'active':''}">${p} · ${en}</button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
        <div class="ed-order-receipt">
          <div>
            <div style="font-family:var(--font-mono); font-size:10.5px; font-weight:700; color:var(--stage-accent); text-transform:uppercase;">Hutong Tea House · Order #01</div>
            <div style="font-size:17px; font-weight:800; color:#18181B; margin-top:3px;">${fullPinyin}</div>
            <div style="font-size:12.5px; color:var(--stage-muted);">${fullHanzi}</div>
          </div>
          <div style="display:flex; gap:8px; flex-shrink:0;">
            <button onclick="playLiveBobaOrder(false)" class="ed-play-circle" title="Listen to Leo">${ICONS.play}</button>
            <button onclick="clinkBoba()" class="ed-btn-secondary">Cheers!</button>
          </div>
        </div>
      `;
    } else if (phase.roleplayType === 'romanceCards') {
      roleplayMain = `
        <div class="ed-callout">${phase.promptsList[s.romancePromptIdx % phase.promptsList.length]}</div>
        <div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:10px;">
          ${phrases.map(p => `
            <button onclick='playMoveCard(${JSON.stringify({id:p.id, hanzi:p.hanzi, speak:p.speak})})' class="ed-choice-card ${s.lastPlayedMove && s.lastPlayedMove.id === p.id ? 'selected' : ''}" style="padding:10px; display:flex; align-items:center; gap:10px;">
              <img src="assets/phrases/${p.id}.jpg" alt="${p.english}" style="width:78px; height:52px; object-fit:cover; border-radius:9px; flex-shrink:0;" />
              <div style="min-width:0;">
                <div style="font-size:13.5px; font-weight:800;">${p.syllables.map(x=>x.p).join(' ')}</div>
                <div style="font-size:11.5px; color:var(--stage-muted); margin-top:2px;">${p.hanzi} · ${p.english}</div>
              </div>
            </button>
          `).join('')}
        </div>
      `;
    } else if (phase.roleplayType === 'moyuArena') {
      roleplayMain = `
        <div class="ed-choice-grid">
          ${phase.moyuMoves.map(m => `
            <button onclick="pickMoyuMove('${m.id}','${m.audioId}','${m.title}','${m.phrase}')" class="ed-choice-card ${s.moyuPick === m.id ? 'selected' : ''}" style="padding:10px;">
              <img src="assets/phrases/${m.imgId}.jpg" alt="${m.title}" style="width:100%; aspect-ratio:16/9; object-fit:cover; border-radius:10px; margin-bottom:8px;" />
              <div style="font-size:13px; font-weight:800;">${m.title}</div>
              <div style="font-size:11.5px; color:var(--stage-muted); margin-top:2px;">${m.cn}</div>
              <div style="font-size:11.5px; color:var(--stage-accent); font-weight:700; margin-top:5px;">${m.phrase}</div>
            </button>
          `).join('')}
        </div>
        <div class="ed-callout" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
          <div style="font-size:12.5px;"><strong>Live Room:</strong> ${s.liveFeed[0] ? s.liveFeed[0].text : ''}</div>
          <div style="display:flex; gap:6px; flex-shrink:0;">
            <button onclick="hitRantSoundboard('🐟','n4','我在摸鱼','Alex played Mō yú!')" class="ed-chip">Mō yú</button>
            <button onclick="hitRantSoundboard('🔥','n2','太卷了','Alex yelled Tài juǎn le!')" class="ed-chip">Tài juǎn le</button>
          </div>
        </div>
      `;
    } else {
      roleplayMain = `
        <div class="ed-callout">${phase.sceneBanner || ''}</div>
        <div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:10px;">
          ${phrases.map(p => `
            <button onclick='playMoveCard(${JSON.stringify({id:p.id, hanzi:p.hanzi, speak:p.speak})})' class="ed-choice-card ${s.lastPlayedMove && s.lastPlayedMove.id === p.id ? 'selected' : ''}" style="padding:12px;">
              <div style="font-size:14.5px; font-weight:800;">${p.syllables.map(x=>x.p).join(' ')}</div>
              <div style="font-size:12px; color:var(--stage-muted); margin-top:3px;">${p.hanzi} · ${p.english}</div>
            </button>
          `).join('')}
        </div>
      `;
    }

    const twistBlock = s.twistVisible ? `
      <div class="ed-twist-banner">
        <span class="ed-twist-tag">PLOT TWIST</span>
        <div style="font-size:15.5px; font-weight:800;">${phase.twist.title}</div>
        <div style="font-size:12.5px; color:#57534E;">${phase.twist.cn}</div>
        <div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:10px; margin-top:2px;">
          ${phase.twist.comebacks.map(c => `
            <button onclick="solveTwist('${c.audioId}','${c.speak}','${c.hanzi}')" class="ed-choice-card" style="background:#FFFFFF; padding:11px;">
              <div style="font-size:14px; font-weight:800; color:#18181B;">${c.pinyin}</div>
              <div style="font-size:12px; color:var(--stage-muted); margin-top:2px;">${c.hanzi} · ${c.en}</div>
            </button>
          `).join('')}
        </div>
      </div>
    ` : `
      <div style="padding:12px 14px; border-radius:14px; border:1.5px dashed var(--stage-border); display:flex; align-items:center; justify-content:space-between; gap:12px;">
        <div>
          <div style="font-size:13px; font-weight:800;">Mystery Plot Twist Ready</div>
          <div style="font-size:12px; color:var(--stage-muted);">Flip now—or let ${world.buddy.name} drop it live from Buddy Copilot.</div>
        </div>
        <button onclick="triggerPlotTwist()" class="ed-btn-primary">Flip Twist</button>
      </div>
    `;

    leftCardInner = `
      <div class="ed-card-topbar">
        <span class="ed-kicker">03 · Live Roleplay · ${curNode.title}</span>
        <span style="font-family:var(--font-mono); font-size:11.5px; color:var(--stage-muted);">${phase.duration}</span>
      </div>
      <div>
        <h2 class="ed-title">${phase.title}</h2>
        <p class="ed-subtitle">${phase.subtitle}</p>
      </div>
      <div style="display:flex; flex-direction:column; gap:12px; flex:1; justify-content:center;">
        ${roleplayMain}
        ${twistBlock}
      </div>
    `;
  }

  /* PHASE 3: REAL TALK */
  if (phase.id === 'realtalk') {
    leftCardInner = `
      <div class="ed-card-topbar">
        <span class="ed-kicker">04 · Real Talk · Bilingual Flow</span>
        <span style="font-family:var(--font-mono); font-size:11.5px; color:var(--stage-muted);">${phase.duration}</span>
      </div>
      <div>
        <h2 class="ed-title">${phase.title}</h2>
        <p class="ed-subtitle">${phase.subtitle}</p>
      </div>
      <div style="display:flex; flex-direction:column; gap:14px; flex:1; justify-content:center;">
        ${phase.prompts.map((pr, idx) => `
          <div style="padding:18px 20px; border-radius:16px; background:#FAF8F4; border:1px solid var(--stage-border);">
            <div style="font-family:var(--font-mono); font-size:11px; font-weight:700; color:var(--stage-accent); text-transform:uppercase;">Topic 0${idx + 1}</div>
            <div style="font-size:17px; font-weight:800; color:#18181B; margin-top:6px; line-height:1.4;">${pr.q}</div>
            <div style="font-size:13px; color:var(--stage-muted); margin-top:6px;">${pr.hint}</div>
          </div>
        `).join('')}
        <div class="ed-callout">
          <strong>Chinglish Flow Encouraged:</strong> Drop today’s Mandarin phrases straight into your English sentences—just like hanging out with a real friend in Beijing.
        </div>
      </div>
    `;
  }

  /* PHASE 4: STAGE CLEAR & SOUVENIR STAMP */
  if (phase.id === 'wrap') {
    const unlockedObjs = stage.phases[1].phrases.filter(p => s.unlockedPhrases.includes(p.id));
    const displayPhrases = unlockedObjs.length ? unlockedObjs : stage.phases[1].phrases.slice(0, 3);
    const noteText = s.buddyNote.trim() || phase.defaultBuddyNote;

    leftCardInner = `
      <div class="ed-card-topbar">
        <span class="ed-kicker">05 · Episode Complete</span>
        <span style="font-family:var(--font-mono); font-size:11.5px; color:var(--stage-muted);">3 Stars Earned</span>
      </div>
      <div>
        <h2 class="ed-title">${phase.title}</h2>
        <p class="ed-subtitle">${phase.subtitle}</p>
      </div>
      <div class="ed-souvenir">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="ed-red-stamp">${phase.souvenirStamp}</span>
          <span style="font-size:12px; color:var(--stage-muted);">Audio Replay Souvenir</span>
        </div>
        <div class="token-row">
          ${displayPhrases.map(p => `
            <button onclick="playAudio('${p.id}', false, '${p.speak}')" class="ed-chip active" style="display:inline-flex; align-items:center; gap:6px;">
              ${ICONS.play} ${p.syllables.map(x=>x.p).join(' ')} (${p.hanzi})
            </button>
          `).join('')}
        </div>
        <div style="font-size:13px; color:#292524; line-height:1.55; padding-top:6px; border-top:1px solid var(--stage-border);">
          <strong>Note from ${world.buddy.name} (${world.buddy.city}):</strong> “${noteText}”
        </div>
      </div>
      <div>
        <div style="font-size:12.5px; font-weight:800; color:#44403C; margin-bottom:8px;">Where in Beijing next? (Pick any spot freely)</div>
        <div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:10px;">
          ${phase.nextBranches.map(br => `
            <button onclick="selectNextBranch('${br.id}')" class="ed-choice-card ${s.nextBranch === br.id ? 'selected' : ''}" style="padding:12px;">
              <div style="font-size:13.5px; font-weight:800;">${br.title}</div>
              <div style="font-size:12px; color:var(--stage-muted); margin-top:3px;">${br.desc}</div>
            </button>
          `).join('')}
        </div>
      </div>
      <div style="display:flex; justify-content:flex-end;">
        <button onclick="completeStageAndStampMap()" class="ed-btn-primary">
          Stamp ${curNode.code} Clear & Return to Map ${ICONS.next}
        </button>
      </div>
    `;
  }

  /* Bottom navigation inside left card for non-phrase phases */
  const stageNavFooter = phase.id !== 'phrases' && phase.id !== 'wrap' ? `
    <div class="ed-filmstrip">
      <div class="ed-pill-dock">
        <button onclick="sendSafetySignal('slower')">Slower</button>
        <button onclick="sendSafetySignal('repeat')">Repeat</button>
        <button onclick="sendSafetySignal('hint')">Hint</button>
      </div>
      <div style="display:flex; gap:8px;">
        ${state.phaseIndex > 0 ? `<button onclick="setPhase(${state.phaseIndex - 1})" class="ed-btn-secondary">Back</button>` : ''}
        ${state.phaseIndex < stage.phases.length - 1 ? `<button onclick="setPhase(${state.phaseIndex + 1})" class="ed-btn-primary">Continue ${ICONS.next}</button>` : ''}
      </div>
    </div>
  ` : '';

  /* Right 35% — Dual Live Video Cameras + TODAY'S QUEST */
  const doneCount = Object.values(s.questDone).filter(Boolean).length;
  const pct = Math.round((doneCount / stage.questChecklist.length) * 100);

  const userCamHtml = localWebcamStream
    ? `<video id="live-user-video" autoplay muted playsinline></video>`
    : `
      <div class="ed-cam-placeholder">
        <div class="ed-cam-icon-circle">${ICONS.cam}</div>
        <div class="ed-cam-ph-title">Learner Live Video</div>
        <div class="ed-cam-ph-sub">老外实时视频镜头占位<br/>支持点右下角开启本机摄像头</div>
      </div>
    `;

  document.getElementById('learner-main').innerHTML = `
    <div class="ed-grid ${state.zoomCleanMode ? 'zoom-clean-mode' : ''}">
      <section class="ed-stage-card" style="${phase.id === 'phrases' && s.phraseViewMode === 'grid' ? 'overflow:hidden;' : ''}">
        ${leftCardInner}
        ${stageNavFooter}
      </section>

      <aside class="ed-video-col">
        <!-- Buddy Live Video Placeholder -->
        <div class="ed-cam-card">
          <div class="ed-cam-placeholder">
            <div class="ed-cam-icon-circle">${ICONS.cam}</div>
            <div class="ed-cam-ph-title">Buddy Live Video</div>
            <div class="ed-cam-ph-sub">中国大学生实时视频镜头占位<br/>${world.buddy.name} · ${world.buddy.school}</div>
          </div>
          <div class="ed-cam-badge">
            <span class="ed-cam-dot"></span>
            <span>${world.buddy.name} · Beijing</span>
          </div>
        </div>

        <!-- Learner Live Video Window (Supports Real Laptop Webcam!) -->
        <div class="ed-cam-card">
          ${userCamHtml}
          <div class="ed-cam-badge">
            <span class="ed-cam-dot"></span>
            <span>${world.learner.name} · ${world.learner.city}</span>
          </div>
          <button onclick="toggleRealWebcam()" class="ed-cam-toggle" title="Toggle your real laptop webcam">
            ${ICONS.cam} ${localWebcamStream ? 'Cam On' : 'My Cam'}
          </button>
        </div>

        <!-- Clean TODAY'S QUEST Card -->
        <div class="ed-quest-card">
          <div class="ed-quest-label">
            <span>Today’s Quest</span>
            <span>${doneCount}/${stage.questChecklist.length}</span>
          </div>
          <div class="ed-quest-bar-track">
            <div class="ed-quest-bar-fill" style="width:${pct}%;"></div>
          </div>
          <div class="ed-quest-steps">
            ${stage.questChecklist.map(q => {
              const done = !!s.questDone[q.id];
              return `
                <div class="ed-quest-row ${done ? 'done' : ''}" onclick="toggleQuestCheck('${q.id}')">
                  <span class="ed-check-circle">${done ? ICONS.check : ''}</span>
                  <span>${q.label}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </aside>
    </div>
  `;

  document.getElementById('learner-bottom').innerHTML = '';
  attachLocalWebcamIfActive();
}

/* RENDER BUDDY COPILOT (B-SIDE DIRECTOR CONSOLE) */
function renderCopilot() {
  const world = getWorld();
  const stage = getStageContent();
  const s = getSession();
  const body = document.getElementById('copilot-body');
  if (!body) return;

  const zoomBtn = document.getElementById('btn-zoom-clean');
  if (zoomBtn) {
    zoomBtn.textContent = state.zoomCleanMode ? '🎥 恢复右侧双人镜头' : '🎥 Zoom 纯净投屏（隐去视频列）';
  }

  if (state.view === 'map') {
    const clearedArr = state.clearedStagesByWorld[world.id] || [];
    body.innerHTML = `
      <div class="copilot-card">
        <div class="copilot-card-title">
          <span>📍 自由选关大厅</span>
          <span style="color:${world.accentColor};">${world.worldNameCn}</span>
        </div>
        <div class="script-cn">
          你现在扮演北京大学生 <strong>${world.buddy.name}（${world.buddy.school}）</strong>。<br/>
          全地图 4 关全部开放，老外喜欢哪一集就点哪一集直接开玩！
        </div>
        <div style="display:flex; flex-direction:column; gap:6px; margin-top:4px;">
          ${world.mapNodes.map(n => {
            const done = clearedArr.includes(n.id);
            return `
              <button onclick="enterStage(${n.id})" class="dir-btn" style="text-align:left; display:flex; justify-content:space-between; align-items:center;">
                <span>${n.icon} ${n.code} · ${n.titleCn}</span>
                <span style="font-size:11px; color:${done ? '#34D399' : '#7DD3FC'};">${done ? '✅ 已通关' : '进入 →'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="copilot-card">
        <div class="copilot-card-title"><span>⚡ 快速切换 3 大北京世界</span></div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          ${window.TALKBUDDY_WORLDS.map(w => `
            <button onclick="selectWorld('${w.id}')" class="dir-btn" style="text-align:left; ${w.id === state.worldId ? 'border-color:#38BDF8; background:#1E293B;' : ''}">
              ${w.tabLabel} · ${w.worldNameCn}（已打卡 ${(state.clearedStagesByWorld[w.id] || []).length}/4 站）
            </button>
          `).join('')}
        </div>
      </div>

      <div class="copilot-card">
        <div class="copilot-card-title"><span>💡 Zoom 实战双窗演示指南</span></div>
        <div style="font-size:12px; color:#94A3B8; line-height:1.6;">
          1. 点右上角 <strong>「📺 Zoom 弹窗」</strong> 打开纯净老外窗；<br/>
          2. 在 Zoom/Discord 里<strong>仅共享弹出的老外窗口</strong>；<br/>
          3. 自己留在这个副驾驶窗口控场、点亮表达、甩反转卡，老外那边实时同步！
        </div>
      </div>
    `;
    return;
  }

  const phase = stage.phases[state.phaseIndex];
  const cp = phase.copilot;
  const phrases = stage.phases[1].phrases;
  const curNode = world.mapNodes.find(n => n.id === state.stageId) || world.mapNodes[0];

  body.innerHTML = `
    ${state.safetyAlert ? `
      <div class="copilot-alert">
        <span>${state.safetyAlert}</span>
        <button onclick="clearSafetyAlert()" style="font-size:11px; text-decoration:underline;">知道了</button>
      </div>
    ` : ''}

    <div class="copilot-card">
      <div class="copilot-card-title">
        <span>⏱ ${curNode.code} · 第 ${state.phaseIndex + 1}/5 幕</span>
        <span id="copilot-timer" style="font-family:var(--font-mono); color:#7DD3FC;">${formatTime(sessionTimerSeconds)}</span>
      </div>
      <div style="font-size:12px; color:#CBD5E1;">🎯 本幕目标：${cp.goal}</div>
      <div class="director-btn-grid">
        <button onclick="setPhase(${Math.max(0, state.phaseIndex - 1)})" class="dir-btn">← 上一幕</button>
        <button onclick="setPhase(${Math.min(4, state.phaseIndex + 1)})" class="dir-btn emerald">下一幕 →</button>
      </div>
    </div>

    <div class="copilot-card">
      <div class="copilot-card-title"><span>🎙️ 直接照念 · 中文破冰引导</span></div>
      <div class="script-cn">${cp.sayCn}</div>

      <div class="copilot-card-title" style="margin-top:4px;"><span>🇬🇧 极简英文救场句（四级水平直接读）</span></div>
      <div class="script-en">${cp.rescueEn}</div>

      <div class="copilot-card-title" style="margin-top:4px;"><span>🛟 防冷场二选一急救包</span></div>
      <div class="script-rescue">${cp.fallbackTwoChoice}</div>

      ${cp.safetyScript ? `<div class="script-safety">${cp.safetyScript}</div>` : ''}
      <div style="font-size:11.5px; color:#94A3B8;">💡 导演小贴士：${cp.tip}</div>
    </div>

    <div class="copilot-card">
      <div class="copilot-card-title"><span>🎮 导演遥控（同步老外屏）</span></div>
      <div class="director-btn-grid">
        <button onclick="triggerPlotTwist()" class="dir-btn accent">
          ${s.twistVisible ? '收起剧情反转卡' : '⚡ 甩出剧情反转卡'}
        </button>
        <button onclick="triggerFx({emoji:'🎉',count:6,toast:'Buddy loved your pronunciation! +15 XP'})" class="dir-btn">
          🎉 放礼花夸老外
        </button>
      </div>

      <div class="copilot-card-title" style="margin-top:6px;"><span>✅ 点亮老外已说出的地道表达</span></div>
      <div style="display:flex; flex-direction:column; gap:5px;">
        ${phrases.map((p, idx) => {
          const ok = s.unlockedPhrases.includes(p.id);
          return `
            <button onclick="setActivePhrase(${idx}); togglePhraseUnlock('${p.id}')" class="dir-btn" style="text-align:left; display:flex; justify-content:space-between; align-items:center; ${ok ? 'background:rgba(16,185,129,0.22); border-color:#34D399; color:#6EE7B7;' : ''}">
              <span>${ok ? '✅' : '⬜'} 0${idx + 1} · ${p.hanzi}</span>
              <span style="font-size:11px; opacity:.75;">${ok ? '已解锁 +30XP' : '切到此句并点亮'}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>

    <div class="copilot-card">
      <div class="copilot-card-title"><span>📝 30 秒交接小纸条（沉淀老外档案）</span></div>
      <div style="display:flex; flex-wrap:wrap; gap:5px;">
        ${window.MEMORY_PRESET_TAGS.map(t => `
          <button onclick="toggleMemoryTag('${t}')" class="memory-tag ${s.memoryTags.includes(t) ? 'active' : ''}">${t}</button>
        `).join('')}
      </div>
      <textarea class="copilot-textarea" placeholder="写一句夸老外的话或下集交接备忘（会直接显示在结尾战利品卡上）..." oninput="updateBuddyNote(this.value)">${s.buddyNote}</textarea>
      <button onclick="completeStageAndStampMap()" class="dir-btn emerald" style="width:100%;">
        🏆 给 ${curNode.code} 盖章通关 ⭐⭐⭐ 并返回地图
      </button>
    </div>
  `;
}

/* Boot */
renderAll();
