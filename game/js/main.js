// Almost Twins — boot, hunt state machine, mouse and keyboard input, and the
// render loop that paints both twin panels from one shared scene function.

import { FESTIVAL_SCENES, DIFFICULTY_LEVELS, differencesForLevel, changedIdsForLevel } from './levels.js';
import { PANEL_WIDTH, PANEL_HEIGHT, INK, roundedRectPath, drawRoundedBox } from './scene-kit.js';
import {
  findDifferenceAtPoint, findFoundMarkerAtPoint, drawFoundMarker, pulseHintRing,
  drawShowMeRing, drawWrongRipple, drawFoundSparkles, drawKeyboardReticle,
  drawMagnifyingLens,
} from './markers.js';
import {
  collectHudElements, updateSceneSubtitle, updateRemainingCounter,
  updateTimerDisplay, updateScoreDisplay, updateHintButton, showToast,
  renderFoundChips, markActiveTabs, formatClockTime,
} from './hud.js';
import { createFestivalAudio } from './audio.js';

const PANEL_GAP = 16;
const PANEL_ORIGINS = [0, PANEL_WIDTH + PANEL_GAP];
const HINTS_PER_HUNT = 3;
const HINT_COST = 150;
const WRONG_CLICK_PENALTY_SECONDS = 5;

const canvas = document.getElementById('twin-panels');
const ctx = canvas.getContext('2d');
const hud = collectHudElements();
const festivalAudio = createFestivalAudio();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const overlays = {
  pause: document.getElementById('pause-overlay'),
  win: document.getElementById('win-overlay'),
  timeout: document.getElementById('timeout-overlay'),
};

const hunt = {
  sceneIndex: 0,
  levelId: 'classic',
  differences: [],
  changedIds: new Set(),
  foundIds: new Set(),
  foundOrder: [],
  phase: 'playing',
  score: 0,
  comboStreak: 0,
  mistakes: 0,
  hintsLeft: HINTS_PER_HUNT,
  hintsUsed: 0,
  hintTargetId: null,
  hintExpiresAt: 0,
  timeLeft: 240,
  elapsed: 0,
  clockOverride: null,
};

const pointer = { x: 0, y: 0, panelIndex: -1, panelX: 0, panelY: 0, inside: false };
const reticle = { panelIndex: 0, x: PANEL_WIDTH / 2, y: PANEL_HEIGHT / 2, visible: false };
let lensOn = false;
let ambientClock = 0;
let lastFrameAt = performance.now();
let shakeUntil = 0;
const activeEffects = [];
const markerPopBornAt = new Map();

function currentScene() {
  return FESTIVAL_SCENES[hunt.sceneIndex];
}

function currentLevel() {
  return DIFFICULTY_LEVELS[hunt.levelId];
}

function isTimedHunt() {
  return currentLevel().timeLimitSeconds > 0;
}

function readBestScore() {
  try {
    const stored = window.localStorage.getItem(`almost-twins-best-${currentScene().id}-${hunt.levelId}`);
    return stored ? Number(stored) : 0;
  } catch {
    return 0;
  }
}

function storeBestScore(score) {
  try {
    if (score > readBestScore()) {
      window.localStorage.setItem(`almost-twins-best-${currentScene().id}-${hunt.levelId}`, String(score));
    }
  } catch {
    // Storage can be blocked where the game is hosted; the hunt goes on.
  }
}

function hideAllOverlays() {
  overlays.pause.hidden = true;
  overlays.win.hidden = true;
  overlays.timeout.hidden = true;
}

function refreshHud(celebrateCounter = false) {
  updateRemainingCounter(hud, hunt.foundIds.size, hunt.differences.length, celebrateCounter);
  updateScoreDisplay(hud, hunt.score, hunt.comboStreak);
  updateHintButton(hud, hunt.hintsLeft);
  renderFoundChips(hud, hunt.foundOrder);
  refreshTimerHud();
}

function refreshTimerHud() {
  if (isTimedHunt()) {
    updateTimerDisplay(hud, hunt.timeLeft, hunt.timeLeft / currentLevel().timeLimitSeconds, true);
  } else {
    updateTimerDisplay(hud, hunt.elapsed, 1, false);
  }
}

function startHunt(sceneIndex, levelId, clockOverride = null) {
  hunt.sceneIndex = sceneIndex;
  hunt.levelId = levelId;
  hunt.differences = differencesForLevel(currentScene(), levelId);
  hunt.changedIds = changedIdsForLevel(currentScene(), levelId);
  hunt.foundIds = new Set();
  hunt.foundOrder = [];
  hunt.phase = 'playing';
  hunt.score = 0;
  hunt.comboStreak = 0;
  hunt.mistakes = 0;
  hunt.hintsLeft = HINTS_PER_HUNT;
  hunt.hintsUsed = 0;
  hunt.hintTargetId = null;
  hunt.elapsed = 0;
  hunt.clockOverride = clockOverride;
  if (isTimedHunt()) {
    hunt.timeLeft = clockOverride !== null ? clockOverride : currentLevel().timeLimitSeconds;
  } else if (clockOverride !== null) {
    hunt.elapsed = clockOverride;
  }
  activeEffects.length = 0;
  markerPopBornAt.clear();
  reticle.panelIndex = 0;
  reticle.x = PANEL_WIDTH / 2;
  reticle.y = PANEL_HEIGHT / 2;
  reticle.visible = false;
  hideAllOverlays();
  updateSceneSubtitle(hud, currentScene().name, currentLevel().name);
  markActiveTabs(sceneIndex, levelId);
  showToast(hud, `${currentLevel().blurb} Click either picture.`);
  refreshHud();
}

function panelChangedIds(panelIndex) {
  return panelIndex === 0 ? new Set() : hunt.changedIds;
}

function drawPanelLabel(panelIndex) {
  const label = panelIndex === 0 ? 'ORIGINAL' : 'TWIN';
  ctx.font = '900 15px "Trebuchet MS", Verdana, sans-serif';
  const width = ctx.measureText(label).width + 26;
  drawRoundedBox(ctx, 14, 12, width, 28, 14, 'rgba(25,27,64,0.82)', 3);
  ctx.fillStyle = '#ffd166';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 14 + width / 2, 27);
  ctx.textBaseline = 'alphabetic';
}

function drawMarkersOnPanel(panelIndex) {
  for (const difference of hunt.foundOrder) {
    const bornAt = markerPopBornAt.get(difference.id) ?? -10;
    const age = ambientClock - bornAt;
    const popScale = reducedMotion || age > 0.35 ? 1 : 1.3 - (age / 0.35) * 0.3;
    drawFoundMarker(ctx, difference.x, difference.y, popScale);
    if (!reducedMotion && age < 0.7) drawFoundSparkles(ctx, difference.x, difference.y, age);
  }
  if (hunt.hintTargetId && ambientClock < hunt.hintExpiresAt) {
    const target = hunt.differences.find((difference) => difference.id === hunt.hintTargetId);
    if (target && !hunt.foundIds.has(target.id)) pulseHintRing(ctx, target.x, target.y, ambientClock);
  }
  if (hunt.phase === 'showme') {
    for (const difference of hunt.differences) {
      if (!hunt.foundIds.has(difference.id)) drawShowMeRing(ctx, difference.x, difference.y);
    }
  }
  for (const effect of activeEffects) {
    if (effect.panelIndex !== panelIndex) continue;
    const age = ambientClock - effect.bornAt;
    if (effect.kind === 'wrong-ripple') drawWrongRipple(ctx, effect.x, effect.y, age, isTimedHunt());
  }
  if (reticle.visible && reticle.panelIndex === panelIndex && hunt.phase === 'playing') {
    drawKeyboardReticle(ctx, reticle.x, reticle.y, ambientClock);
  }
}

function paintTwinPanels() {
  ctx.fillStyle = '#191b40';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const shaking = !reducedMotion && ambientClock < shakeUntil;
  const shakeX = shaking ? Math.sin(ambientClock * 70) * 2.5 : 0;
  const sceneClock = reducedMotion ? 1.25 : ambientClock;

  for (let panelIndex = 0; panelIndex < 2; panelIndex++) {
    ctx.save();
    ctx.translate(PANEL_ORIGINS[panelIndex] + shakeX, 0);
    roundedRectPath(ctx, 2, 2, PANEL_WIDTH - 4, PANEL_HEIGHT - 4, 18);
    ctx.clip();
    currentScene().drawScene(ctx, panelChangedIds(panelIndex), sceneClock);
    drawMarkersOnPanel(panelIndex);
    drawPanelLabel(panelIndex);
    ctx.restore();
    ctx.save();
    ctx.translate(PANEL_ORIGINS[panelIndex] + shakeX, 0);
    roundedRectPath(ctx, 2, 2, PANEL_WIDTH - 4, PANEL_HEIGHT - 4, 18);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.restore();
  }

  if (isTimedHunt() && hunt.phase === 'playing' && hunt.timeLeft <= 30) {
    const pulseAlpha = 0.25 + Math.sin(ambientClock * 6) * 0.12;
    ctx.strokeStyle = `rgba(255,83,71,${pulseAlpha})`;
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);
  }

  if (lensOn && pointer.inside && hunt.phase === 'playing') {
    drawMagnifyingLens(ctx, {
      x: pointer.x,
      y: pointer.y,
      panelX: pointer.panelX,
      panelY: pointer.panelY,
    }, () => {
      currentScene().drawScene(ctx, panelChangedIds(pointer.panelIndex), sceneClock);
      for (const difference of hunt.foundOrder) drawFoundMarker(ctx, difference.x, difference.y, 1);
    });
  }
}

function starsForFinishedHunt() {
  const accuracy = hunt.foundIds.size / Math.max(1, hunt.foundIds.size + hunt.mistakes);
  let stars = 1;
  if (accuracy >= 0.8 && hunt.hintsUsed <= 1) stars += 1;
  const timeBonusEarned = isTimedHunt()
    ? hunt.timeLeft >= currentLevel().timeLimitSeconds * 0.22
    : hunt.elapsed <= 210;
  if (timeBonusEarned && hunt.mistakes <= 2) stars += 1;
  return Math.min(3, stars);
}

function finishHuntWithWin() {
  hunt.phase = 'won';
  const timeBonus = isTimedHunt()
    ? Math.ceil(hunt.timeLeft) * 5
    : Math.max(0, 240 - Math.floor(hunt.elapsed)) * 2;
  hunt.score += timeBonus;
  storeBestScore(hunt.score);
  festivalAudio.playWinArpeggio();
  const stars = starsForFinishedHunt();
  document.getElementById('win-stars').innerHTML =
    '★'.repeat(stars) + `<span class="dim-star">${'★'.repeat(3 - stars)}</span>`;
  document.getElementById('win-summary').textContent =
    `Score ${hunt.score} (time bonus +${timeBonus}) · ${hunt.mistakes} wrong clicks · best ${readBestScore()}`;
  showToast(hud, 'Every difference found. The twins can rest.');
  refreshHud(true);
  window.setTimeout(() => { if (hunt.phase === 'won') overlays.win.hidden = false; }, 750);
}

function finishHuntWithTimeout() {
  hunt.phase = 'timeout';
  hunt.timeLeft = 0;
  festivalAudio.playBellToll();
  const remaining = hunt.differences.length - hunt.foundIds.size;
  document.getElementById('timeout-summary').textContent =
    `${remaining} difference${remaining === 1 ? '' : 's'} slipped away at ${currentScene().name}.`;
  showToast(hud, 'The bell rang. Peek at the rest, or hunt again.');
  refreshHud();
  overlays.timeout.hidden = false;
}

function guessAtPanelPoint(panelIndex, x, y) {
  if (hunt.phase !== 'playing') return;
  festivalAudio.unlockOnGesture();
  const alreadyFound = findFoundMarkerAtPoint(hunt.differences, hunt.foundIds, x, y);
  if (alreadyFound) {
    showToast(hud, `Already found: ${alreadyFound.label}.`);
    markerPopBornAt.set(alreadyFound.id, ambientClock);
    return;
  }
  const difference = findDifferenceAtPoint(hunt.differences, hunt.foundIds, x, y);
  if (difference) {
    hunt.foundIds.add(difference.id);
    hunt.foundOrder.push(difference);
    hunt.comboStreak += 1;
    const gained = 100 + 25 * (hunt.comboStreak - 1);
    hunt.score += gained;
    markerPopBornAt.set(difference.id, ambientClock);
    if (hunt.hintTargetId === difference.id) hunt.hintTargetId = null;
    festivalAudio.playFoundPluck(hunt.comboStreak);
    showToast(hud, `Found: ${difference.label} (+${gained})`);
    refreshHud(true);
    if (hunt.foundIds.size === hunt.differences.length) finishHuntWithWin();
    return;
  }
  hunt.mistakes += 1;
  hunt.comboStreak = 0;
  activeEffects.push({ kind: 'wrong-ripple', panelIndex, x, y, bornAt: ambientClock });
  shakeUntil = ambientClock + 0.22;
  festivalAudio.playWrongThud();
  if (isTimedHunt()) {
    hunt.timeLeft -= WRONG_CLICK_PENALTY_SECONDS;
    showToast(hud, 'Not a difference — five seconds gone.');
    refreshHud();
    if (hunt.timeLeft <= 0) finishHuntWithTimeout();
  } else {
    showToast(hud, 'Not a difference — keep looking.');
    refreshHud();
  }
}

function spendHint() {
  if (hunt.phase !== 'playing' || hunt.hintsLeft <= 0) return;
  const target = hunt.differences.find((difference) => !hunt.foundIds.has(difference.id));
  if (!target) return;
  festivalAudio.unlockOnGesture();
  hunt.hintsLeft -= 1;
  hunt.hintsUsed += 1;
  hunt.score = Math.max(0, hunt.score - HINT_COST);
  hunt.hintTargetId = target.id;
  hunt.hintExpiresAt = ambientClock + 4.5;
  festivalAudio.playHintChime();
  showToast(hud, 'Hint: look inside the gold ring.');
  refreshHud();
}

function togglePause() {
  if (hunt.phase === 'playing') {
    hunt.phase = 'paused';
    overlays.pause.hidden = false;
  } else if (hunt.phase === 'paused') {
    hunt.phase = 'playing';
    overlays.pause.hidden = true;
  }
}

function toggleLens() {
  lensOn = !lensOn;
  hud.lensButton.classList.toggle('is-on', lensOn);
  showToast(hud, lensOn ? 'Lens on — glide over a picture to zoom in.' : 'Lens off.');
}

function toggleSound() {
  const muted = festivalAudio.toggleMuted();
  hud.soundButton.textContent = muted ? 'Muted' : 'Sound';
  hud.soundButton.classList.toggle('is-off', muted);
}

function canvasPointFromEvent(event) {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
  const y = ((event.clientY - rect.top) / rect.height) * canvas.height;
  const panelIndex = x >= PANEL_ORIGINS[1] ? 1 : 0;
  const panelX = x - PANEL_ORIGINS[panelIndex];
  const inside = panelX >= 0 && panelX <= PANEL_WIDTH && y >= 0 && y <= PANEL_HEIGHT
    && !(panelIndex === 0 && panelX > PANEL_WIDTH);
  return { x, y, panelIndex, panelX, panelY: y, inside };
}

canvas.addEventListener('pointermove', (event) => {
  Object.assign(pointer, canvasPointFromEvent(event));
});

canvas.addEventListener('pointerleave', () => {
  pointer.inside = false;
});

canvas.addEventListener('pointerdown', (event) => {
  const point = canvasPointFromEvent(event);
  Object.assign(pointer, point);
  canvas.focus();
  if (point.inside) guessAtPanelPoint(point.panelIndex, point.panelX, point.panelY);
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const arrowStep = event.shiftKey ? 44 : 18;
  if (key.startsWith('arrow')) {
    event.preventDefault();
    reticle.visible = true;
    if (key === 'arrowleft') reticle.x -= arrowStep;
    if (key === 'arrowright') reticle.x += arrowStep;
    if (key === 'arrowup') reticle.y -= arrowStep;
    if (key === 'arrowdown') reticle.y += arrowStep;
    reticle.x = Math.max(24, Math.min(PANEL_WIDTH - 24, reticle.x));
    reticle.y = Math.max(24, Math.min(PANEL_HEIGHT - 24, reticle.y));
    return;
  }
  if (key === 'tab') {
    event.preventDefault();
    reticle.visible = true;
    reticle.panelIndex = reticle.panelIndex === 0 ? 1 : 0;
    return;
  }
  if (key === 'enter' || key === ' ') {
    if (document.activeElement === canvas || reticle.visible) {
      event.preventDefault();
      reticle.visible = true;
      guessAtPanelPoint(reticle.panelIndex, reticle.x, reticle.y);
    }
    return;
  }
  if (key === 'h') spendHint();
  else if (key === 'l') toggleLens();
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key === 'm') toggleSound();
  else if (key === 'r') startHunt(hunt.sceneIndex, hunt.levelId);
  else if (key >= '1' && key <= '3') startHunt(Number(key) - 1, hunt.levelId);
});

for (const tab of document.querySelectorAll('.scene-tab')) {
  tab.addEventListener('click', () => {
    festivalAudio.unlockOnGesture();
    startHunt(Number(tab.dataset.scene), hunt.levelId);
    canvas.focus();
  });
}
for (const chip of document.querySelectorAll('.level-chip')) {
  chip.addEventListener('click', () => {
    festivalAudio.unlockOnGesture();
    startHunt(hunt.sceneIndex, chip.dataset.level);
    canvas.focus();
  });
}

document.getElementById('hint-button').addEventListener('click', () => { spendHint(); canvas.focus(); });
document.getElementById('lens-button').addEventListener('click', () => { toggleLens(); canvas.focus(); });
document.getElementById('pause-button').addEventListener('click', () => { togglePause(); canvas.focus(); });
document.getElementById('sound-button').addEventListener('click', () => { toggleSound(); canvas.focus(); });
document.getElementById('resume-button').addEventListener('click', () => { togglePause(); canvas.focus(); });
document.getElementById('restart-from-pause-button').addEventListener('click', () => {
  startHunt(hunt.sceneIndex, hunt.levelId);
  canvas.focus();
});
document.getElementById('next-scene-button').addEventListener('click', () => {
  startHunt((hunt.sceneIndex + 1) % FESTIVAL_SCENES.length, hunt.levelId);
  canvas.focus();
});
document.getElementById('replay-button').addEventListener('click', () => {
  startHunt(hunt.sceneIndex, hunt.levelId);
  canvas.focus();
});
document.getElementById('try-again-button').addEventListener('click', () => {
  startHunt(hunt.sceneIndex, hunt.levelId);
  canvas.focus();
});
document.getElementById('show-me-button').addEventListener('click', () => {
  hunt.phase = 'showme';
  overlays.timeout.hidden = true;
  showToast(hud, 'The grey rings were hiding there. Press R to hunt again.');
  canvas.focus();
});

function advanceHuntClock(deltaSeconds) {
  if (hunt.phase !== 'playing') return;
  hunt.elapsed += deltaSeconds;
  if (isTimedHunt()) {
    hunt.timeLeft -= deltaSeconds;
    if (hunt.timeLeft <= 0) {
      finishHuntWithTimeout();
      return;
    }
  }
  refreshTimerHud();
}

function festivalFrame(now) {
  const deltaSeconds = Math.min(0.1, (now - lastFrameAt) / 1000);
  lastFrameAt = now;
  if (hunt.phase !== 'paused') ambientClock += deltaSeconds;
  advanceHuntClock(deltaSeconds);
  for (let i = activeEffects.length - 1; i >= 0; i--) {
    if (ambientClock - activeEffects[i].bornAt > 1.1) activeEffects.splice(i, 1);
  }
  paintTwinPanels();
  requestAnimationFrame(festivalFrame);
}

// Optional starting point for links and testing: ?scene=2&level=expert&clock=47
// (clock sets seconds left on timed hunts, seconds elapsed on Story).
function bootFromQueryString() {
  const params = new URLSearchParams(window.location.search);
  let sceneIndex = 0;
  const sceneParam = params.get('scene');
  if (sceneParam) {
    const byNumber = Number(sceneParam);
    if (byNumber >= 1 && byNumber <= FESTIVAL_SCENES.length) sceneIndex = byNumber - 1;
    const byId = FESTIVAL_SCENES.findIndex((scene) => scene.id === sceneParam);
    if (byId >= 0) sceneIndex = byId;
  }
  const levelParam = params.get('level');
  const levelId = DIFFICULTY_LEVELS[levelParam] ? levelParam : 'classic';
  const clockParam = params.get('clock');
  const clockOverride = clockParam !== null && Number.isFinite(Number(clockParam))
    ? Math.max(0, Number(clockParam))
    : null;
  startHunt(sceneIndex, levelId, clockOverride);
}

bootFromQueryString();
requestAnimationFrame(festivalFrame);

// A small read-only snapshot for automated play-testing.
window.almostTwinsState = () => ({
  scene: currentScene().id,
  level: hunt.levelId,
  phase: hunt.phase,
  found: hunt.foundIds.size,
  total: hunt.differences.length,
  remaining: hunt.differences.length - hunt.foundIds.size,
  score: hunt.score,
  comboStreak: hunt.comboStreak,
  mistakes: hunt.mistakes,
  hintsLeft: hunt.hintsLeft,
  timeLeft: Math.round(hunt.timeLeft * 10) / 10,
  elapsed: Math.round(hunt.elapsed * 10) / 10,
  timerText: formatClockTime(isTimedHunt() ? hunt.timeLeft : hunt.elapsed),
});
