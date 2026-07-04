function showView(name) {
  document.querySelectorAll('.view').forEach((view) => {
    view.hidden = view.id !== `view-${name}`;
  });
  document.querySelectorAll('.switcher-button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.switchGame === name);
  });
}

function initNavigation() {
  document.querySelectorAll('[data-game]').forEach((btn) => {
    btn.addEventListener('click', () => showView(btn.dataset.game));
  });
  document.querySelectorAll('[data-action="back"]').forEach((btn) => {
    btn.addEventListener('click', () => showView('home'));
  });
  document.querySelectorAll('[data-switch-game]').forEach((btn) => {
    btn.addEventListener('click', () => showView(btn.dataset.switchGame));
  });
}

function initSoundToggle() {
  const btn = document.getElementById('sound-toggle-button');

  function render() {
    const enabled = isSoundEnabled();
    btn.textContent = enabled ? '🔊' : '🔇';
    btn.classList.toggle('is-muted', !enabled);
  }

  btn.addEventListener('click', () => {
    localStorage.setItem('sound-enabled', isSoundEnabled() ? 'false' : 'true');
    render();
  });

  render();
}

initNavigation();
initDbdView();
initR6sView();
initRippleEffects();
initSoundToggle();
