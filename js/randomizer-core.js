function pickRandom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function pickRandomUnique(array, count) {
  if (count > array.length) {
    throw new Error(`Kann nicht ${count} einzigartige Elemente aus einem Pool von ${array.length} ziehen.`);
  }
  const shuffled = array.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

function playRevealAnimation(el) {
  el.classList.remove('reveal');
  void el.offsetWidth;
  el.classList.add('reveal');
}

function setPlaceholder(el, text) {
  el.innerHTML = '';
  const hint = document.createElement('p');
  hint.className = 'result-placeholder';
  hint.textContent = text;
  el.appendChild(hint);
}

function applyStagger(el, index, stepMs, cap) {
  const step = stepMs || 25;
  const max = cap || 20;
  el.style.animationDelay = `${Math.min(index, max) * step}ms`;
}

function spawnRipple(el, x, y) {
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  const ripple = document.createElement('span');
  ripple.className = 'ripple-effect';
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${x - rect.left - size / 2}px`;
  ripple.style.top = `${y - rect.top - size / 2}px`;
  el.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

function initRippleEffects() {
  const selector = '.roll-button, .button-secondary, .game-card, .tab-button, .back-button';
  document.addEventListener('click', (event) => {
    const target = event.target.closest(selector);
    if (!target) return;
    spawnRipple(target, event.clientX, event.clientY);
  });
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function recordHistory(gameKey, label) {
  const key = `${gameKey}-history`;
  const history = loadJSON(key, []);
  history.unshift({ label, timestamp: Date.now() });
  if (history.length > 20) {
    history.length = 20;
  }
  saveJSON(key, history);
}

function loadHistory(gameKey) {
  return loadJSON(`${gameKey}-history`, []);
}

function isFavorite(gameKey, label) {
  return loadJSON(`${gameKey}-favorites`, []).includes(label);
}

function toggleFavorite(gameKey, label) {
  const key = `${gameKey}-favorites`;
  const favorites = loadJSON(key, []);
  const index = favorites.indexOf(label);
  if (index === -1) {
    favorites.unshift(label);
  } else {
    favorites.splice(index, 1);
  }
  saveJSON(key, favorites);
}

function loadFavorites(gameKey) {
  return loadJSON(`${gameKey}-favorites`, []);
}

let audioCtx = null;

function isSoundEnabled() {
  return localStorage.getItem('sound-enabled') !== 'false';
}

function playRollTick() {
  if (!isSoundEnabled()) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(500, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(700, audioCtx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.08);
  } catch (e) {
    // Web Audio nicht verfügbar - Sound einfach auslassen.
  }
}

function rollWithSpinEffect(el, candidatePool, onComplete) {
  const getLabel = typeof candidatePool[0] === 'string' ? (item) => item : (item) => item.name;
  let ticks = 0;
  const maxTicks = 12;
  let delay = 45;

  function tick() {
    el.textContent = getLabel(pickRandom(candidatePool));
    playRollTick();
    ticks += 1;
    delay = Math.min(140, delay * 1.18);
    if (ticks < maxTicks) {
      setTimeout(tick, delay);
    } else {
      onComplete();
    }
  }

  tick();
}

function initSubTabs(target) {
  const root = typeof target === 'string' ? document.getElementById(target) : target;
  const buttons = root.querySelectorAll(':scope > .tab-row > .tab-button');
  const panels = root.querySelectorAll(':scope > .tab-panel');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.tabpanel !== btn.dataset.tab;
      });
    });
  });
}
