const OWN_BUILDS_STORAGE_KEY = 'dbd-custom-builds';

function loadOwnBuilds() {
  try {
    const raw = localStorage.getItem(OWN_BUILDS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveOwnBuilds(builds) {
  localStorage.setItem(OWN_BUILDS_STORAGE_KEY, JSON.stringify(builds));
}

function findPerkByName(role, name) {
  const pool = role === 'survivor' ? DBD_SURVIVOR_PERKS : DBD_KILLER_PERKS;
  return pool.find((p) => p.name === name);
}

function populateBuildSelects(role) {
  const pool = role === 'survivor' ? DBD_SURVIVOR_PERKS : DBD_KILLER_PERKS;
  document.querySelectorAll('.build-slot-select').forEach((select) => {
    select.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = '-- Perk wählen --';
    select.appendChild(placeholder);
    pool.forEach((perk) => {
      const option = document.createElement('option');
      option.value = perk.name;
      option.textContent = perk.name;
      select.appendChild(option);
    });
  });
}

function renderBuildCard(build, mode) {
  const card = document.createElement('article');
  card.className = 'build-card';

  const header = document.createElement('div');
  header.className = 'build-card-header';
  const title = document.createElement('div');
  title.className = 'build-card-title';
  title.textContent = build.name;
  const role = document.createElement('span');
  role.className = 'build-card-role';
  role.textContent = build.role === 'survivor' ? 'Survivor' : 'Killer';
  header.appendChild(title);
  header.appendChild(role);
  card.appendChild(header);

  if (build.description) {
    const desc = document.createElement('p');
    desc.className = 'build-card-desc';
    desc.textContent = build.description;
    card.appendChild(desc);
  }

  const perksGrid = document.createElement('div');
  perksGrid.className = 'build-card-perks';
  build.perks.forEach((perkName) => {
    const perk = findPerkByName(build.role, perkName);
    if (perk) {
      perksGrid.appendChild(createPerkTile(perk));
    }
  });
  card.appendChild(perksGrid);

  const actions = document.createElement('div');
  actions.className = 'build-card-actions';
  if (mode === 'own') {
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'button-secondary button-danger';
    deleteBtn.textContent = 'Löschen';
    deleteBtn.addEventListener('click', () => {
      const builds = loadOwnBuilds().filter((b) => b.id !== build.id);
      saveOwnBuilds(builds);
      renderOwnBuilds();
    });
    actions.appendChild(deleteBtn);
  } else {
    const adoptBtn = document.createElement('button');
    adoptBtn.className = 'button-secondary';
    adoptBtn.textContent = 'In eigene Builds übernehmen';
    adoptBtn.addEventListener('click', () => {
      const builds = loadOwnBuilds();
      builds.push({
        id: `own-${Date.now()}`,
        name: build.name,
        role: build.role,
        perks: build.perks.slice(),
      });
      saveOwnBuilds(builds);
      renderOwnBuilds();
      adoptBtn.textContent = 'Übernommen!';
      setTimeout(() => {
        adoptBtn.textContent = 'In eigene Builds übernehmen';
      }, 1500);
    });
    actions.appendChild(adoptBtn);
  }
  card.appendChild(actions);

  return card;
}

function renderOwnBuilds() {
  const container = document.getElementById('own-builds-list');
  container.innerHTML = '';
  const builds = loadOwnBuilds();
  if (builds.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'browser-empty';
    empty.textContent = 'Noch keine eigenen Builds gespeichert.';
    container.appendChild(empty);
    return;
  }
  builds.forEach((build, index) => {
    const card = renderBuildCard(build, 'own');
    applyStagger(card, index, 60, 10);
    container.appendChild(card);
  });
}

function renderPopularBuilds() {
  const container = document.getElementById('popular-builds-list');
  container.innerHTML = '';
  DBD_POPULAR_BUILDS.forEach((build, index) => {
    const card = renderBuildCard(build, 'popular');
    applyStagger(card, index, 60, 10);
    container.appendChild(card);
  });
}

function handleSaveBuild() {
  const role = document.querySelector('input[name="build-role"]:checked').value;
  const selects = Array.from(document.querySelectorAll('.build-slot-select'));
  const chosen = selects.map((s) => s.value);
  const errorEl = document.getElementById('build-error');

  const hasEmpty = chosen.some((v) => v === '');
  const hasDuplicates = new Set(chosen).size !== chosen.length;
  if (hasEmpty || hasDuplicates) {
    errorEl.hidden = false;
    return;
  }
  errorEl.hidden = true;

  const nameInput = document.getElementById('build-name-input');
  const builds = loadOwnBuilds();
  const name = nameInput.value.trim() || `Mein Build ${builds.length + 1}`;

  builds.push({
    id: `own-${Date.now()}`,
    name,
    role,
    perks: chosen,
  });
  saveOwnBuilds(builds);
  nameInput.value = '';
  renderOwnBuilds();
}

function initDbdBuilds() {
  populateBuildSelects('survivor');

  document.querySelectorAll('input[name="build-role"]').forEach((input) => {
    input.addEventListener('change', () => populateBuildSelects(input.value));
  });

  document.getElementById('save-build-button').addEventListener('click', handleSaveBuild);

  renderOwnBuilds();
  renderPopularBuilds();

  initSubTabs('dbd-builds-subtabs');
}
