const OWN_LOADOUTS_STORAGE_KEY = 'r6s-custom-loadouts';

function loadOwnLoadouts() {
  try {
    const raw = localStorage.getItem(OWN_LOADOUTS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveOwnLoadouts(loadouts) {
  localStorage.setItem(OWN_LOADOUTS_STORAGE_KEY, JSON.stringify(loadouts));
}

function populateLoadoutOperatorSelect() {
  const select = document.getElementById('loadout-operator-select');
  R6S_OPERATORS.forEach((op) => {
    const option = document.createElement('option');
    option.value = op.name;
    option.textContent = `${op.name} (${op.role === 'attacker' ? 'Attacker' : 'Defender'})`;
    select.appendChild(option);
  });
}

function populateLoadoutWeaponSelects() {
  const primary = document.getElementById('loadout-primary-select');
  const secondary = document.getElementById('loadout-secondary-select');
  primary.innerHTML = '';
  secondary.innerHTML = '';
  R6S_PRIMARY_WEAPON_TYPES.forEach((weapon) => {
    const option = document.createElement('option');
    option.value = weapon;
    option.textContent = weapon;
    primary.appendChild(option);
  });
  R6S_SECONDARY_WEAPON_TYPES.forEach((weapon) => {
    const option = document.createElement('option');
    option.value = weapon;
    option.textContent = weapon;
    secondary.appendChild(option);
  });
}

function populateLoadoutGadgetSelect() {
  const operatorSelect = document.getElementById('loadout-operator-select');
  const gadgetSelect = document.getElementById('loadout-gadget-select');
  const operator = R6S_OPERATORS.find((op) => op.name === operatorSelect.value) || R6S_OPERATORS[0];
  const pool = operator.role === 'attacker' ? R6S_ATTACKER_GADGETS : R6S_DEFENDER_GADGETS;
  gadgetSelect.innerHTML = '';
  pool.forEach((gadget) => {
    const option = document.createElement('option');
    option.value = gadget;
    option.textContent = gadget;
    gadgetSelect.appendChild(option);
  });
}

function renderLoadoutCard(loadout) {
  const card = document.createElement('article');
  card.className = 'build-card';

  const header = document.createElement('div');
  header.className = 'build-card-header';
  const title = document.createElement('div');
  title.className = 'build-card-title';
  title.textContent = loadout.name;
  const role = document.createElement('span');
  role.className = 'build-card-role';
  const operator = R6S_OPERATORS.find((op) => op.name === loadout.operator);
  role.textContent = operator ? (operator.role === 'attacker' ? 'Attacker' : 'Defender') : '';
  header.appendChild(title);
  header.appendChild(role);
  card.appendChild(header);

  const desc = document.createElement('p');
  desc.className = 'build-card-desc';
  desc.textContent = `${loadout.operator} — ${loadout.weaponPrimary} + ${loadout.weaponSecondary} — ${loadout.gadget}`;
  card.appendChild(desc);

  const actions = document.createElement('div');
  actions.className = 'build-card-actions';
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'button-secondary button-danger';
  deleteBtn.textContent = 'Löschen';
  deleteBtn.addEventListener('click', () => {
    const loadouts = loadOwnLoadouts().filter((l) => l.id !== loadout.id);
    saveOwnLoadouts(loadouts);
    renderOwnLoadouts();
  });
  actions.appendChild(deleteBtn);
  card.appendChild(actions);

  return card;
}

function renderOwnLoadouts() {
  const container = document.getElementById('own-loadouts-list');
  container.innerHTML = '';
  const loadouts = loadOwnLoadouts();
  if (loadouts.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'browser-empty';
    empty.textContent = 'Noch keine Loadouts gespeichert.';
    container.appendChild(empty);
    return;
  }
  loadouts.forEach((loadout, index) => {
    const card = renderLoadoutCard(loadout);
    applyStagger(card, index, 60, 10);
    container.appendChild(card);
  });
}

function handleSaveLoadout() {
  const operator = document.getElementById('loadout-operator-select').value;
  const weaponPrimary = document.getElementById('loadout-primary-select').value;
  const weaponSecondary = document.getElementById('loadout-secondary-select').value;
  const gadget = document.getElementById('loadout-gadget-select').value;
  const nameInput = document.getElementById('loadout-name-input');
  const loadouts = loadOwnLoadouts();
  const name = nameInput.value.trim() || `Mein Loadout ${loadouts.length + 1}`;

  loadouts.push({
    id: `loadout-${Date.now()}`,
    name,
    operator,
    weaponPrimary,
    weaponSecondary,
    gadget,
  });
  saveOwnLoadouts(loadouts);
  nameInput.value = '';
  renderOwnLoadouts();
}

function initR6sLoadouts() {
  populateLoadoutOperatorSelect();
  populateLoadoutWeaponSelects();
  populateLoadoutGadgetSelect();
  document.getElementById('loadout-operator-select').addEventListener('change', populateLoadoutGadgetSelect);
  document.getElementById('save-loadout-button').addEventListener('click', handleSaveLoadout);
  renderOwnLoadouts();
}
