// HUD updates: the giant remaining counter, progress dots, timer bar,
// score and combo, toast line and the found-difference chips.

export function collectHudElements() {
  return {
    sceneSubtitle: document.getElementById('scene-subtitle'),
    remainingCount: document.getElementById('remaining-count'),
    progressDots: document.getElementById('progress-dots'),
    foundCount: document.getElementById('found-count'),
    timerReadout: document.getElementById('timer-readout'),
    timerFill: document.getElementById('timer-fill'),
    scoreReadout: document.getElementById('score-readout'),
    comboReadout: document.getElementById('combo-readout'),
    hintButton: document.getElementById('hint-button'),
    lensButton: document.getElementById('lens-button'),
    soundButton: document.getElementById('sound-button'),
    toastMessage: document.getElementById('toast-message'),
    foundChips: document.getElementById('found-chips'),
  };
}

export function updateSceneSubtitle(hud, sceneName, levelName) {
  hud.sceneSubtitle.textContent = `${sceneName} · ${levelName}`;
}

export function updateRemainingCounter(hud, foundTotal, huntTotal, celebrate = false) {
  const remaining = huntTotal - foundTotal;
  hud.remainingCount.textContent = remaining === 1 ? '1 LEFT' : `${remaining} LEFT`;
  hud.foundCount.textContent = `${foundTotal} of ${huntTotal} found`;
  hud.progressDots.replaceChildren();
  for (let i = 0; i < huntTotal; i++) {
    const dot = document.createElement('span');
    dot.className = i < foundTotal ? 'dot filled' : 'dot';
    hud.progressDots.appendChild(dot);
  }
  if (celebrate) {
    hud.remainingCount.classList.remove('pop');
    void hud.remainingCount.offsetWidth;
    hud.remainingCount.classList.add('pop');
  }
}

export function formatClockTime(totalSeconds) {
  const safe = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function updateTimerDisplay(hud, secondsShown, fractionLeft, isTimed) {
  hud.timerReadout.textContent = formatClockTime(secondsShown);
  hud.timerFill.style.width = `${Math.max(0, Math.min(1, fractionLeft)) * 100}%`;
  hud.timerFill.classList.toggle('amber', isTimed && fractionLeft <= 0.55 && fractionLeft > 0.3);
  hud.timerFill.classList.toggle('red', isTimed && fractionLeft <= 0.3);
  hud.timerReadout.classList.toggle('danger', isTimed && secondsShown <= 30 && secondsShown > 0);
}

export function updateScoreDisplay(hud, score, comboStreak) {
  hud.scoreReadout.textContent = String(score);
  hud.comboReadout.textContent = comboStreak >= 2 ? `COMBO ×${comboStreak - 1}` : 'SCORE';
}

export function updateHintButton(hud, hintsLeft) {
  hud.hintButton.textContent = `Hint ×${hintsLeft}`;
  hud.hintButton.disabled = hintsLeft <= 0;
}

export function showToast(hud, message) {
  hud.toastMessage.textContent = message;
}

export function renderFoundChips(hud, foundDifferences) {
  hud.foundChips.replaceChildren();
  for (const difference of foundDifferences) {
    const chip = document.createElement('span');
    chip.className = 'found-chip';
    chip.textContent = difference.chip;
    hud.foundChips.appendChild(chip);
  }
}

export function markActiveTabs(sceneIndex, levelId) {
  for (const tab of document.querySelectorAll('.scene-tab')) {
    tab.classList.toggle('is-active', Number(tab.dataset.scene) === sceneIndex);
  }
  for (const chip of document.querySelectorAll('.level-chip')) {
    chip.classList.toggle('is-active', chip.dataset.level === levelId);
  }
}
