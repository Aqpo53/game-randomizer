function getSelectedR6sRole() {
  const checked = document.querySelector('input[name="r6s-role"]:checked');
  return checked ? checked.value : 'both';
}

function getSelectedGadgetRole() {
  const checked = document.querySelector('input[name="r6s-gadget-role"]:checked');
  return checked ? checked.value : 'attacker';
}

function refreshR6sHistory() {
  renderHistoryPanel('r6s', 'r6s-history-list', 'r6s-favorites-list');
}

function rollOperator() {
  const el = document.getElementById('result-operator');
  const role = getSelectedR6sRole();
  const banned = new Set(loadBannedOperators());
  const pool = (role === 'both' ? R6S_OPERATORS : R6S_OPERATORS.filter((op) => op.role === role))
    .filter((op) => !banned.has(op.name));

  if (pool.length === 0) {
    el.textContent = 'Alle passenden Operatoren sind aktuell gebannt.';
    return;
  }

  rollWithSpinEffect(el, pool, () => {
    const operator = pickRandom(pool);
    const roleLabel = operator.role === 'attacker' ? 'Attacker' : 'Defender';
    el.textContent = `${operator.name} (${roleLabel})`;
    playRevealAnimation(document.getElementById('card-operator'));
    recordHistory('r6s', `Operator: ${operator.name} (${roleLabel})`);
    refreshR6sHistory();
  });
}

function rollWeapon() {
  const el = document.getElementById('result-weapon');
  rollWithSpinEffect(el, R6S_PRIMARY_WEAPON_TYPES, () => {
    const primary = pickRandom(R6S_PRIMARY_WEAPON_TYPES);
    const secondary = pickRandom(R6S_SECONDARY_WEAPON_TYPES);
    el.textContent = `${primary} + ${secondary}`;
    playRevealAnimation(document.getElementById('card-weapon'));
    recordHistory('r6s', `Waffen-Loadout: ${primary} + ${secondary}`);
    refreshR6sHistory();
  });
}

function rollGadget() {
  const el = document.getElementById('result-gadget');
  const role = getSelectedGadgetRole();
  const pool = role === 'attacker' ? R6S_ATTACKER_GADGETS : R6S_DEFENDER_GADGETS;
  rollWithSpinEffect(el, pool, () => {
    const gadget = pickRandom(pool);
    el.textContent = gadget;
    playRevealAnimation(document.getElementById('card-gadget'));
    recordHistory('r6s', `Gadget: ${gadget}`);
    refreshR6sHistory();
  });
}

function rollR6sMap() {
  const el = document.getElementById('result-r6s-map');
  rollWithSpinEffect(el, R6S_MAPS, () => {
    const map = pickRandom(R6S_MAPS).name;
    el.textContent = map;
    playRevealAnimation(document.getElementById('card-r6s-map'));
    recordHistory('r6s', `Map: ${map}`);
    refreshR6sHistory();
  });
}

function populateMapSelect() {
  const select = document.getElementById('r6s-map-select');
  R6S_MAPS.forEach((map) => {
    const option = document.createElement('option');
    option.value = map.name;
    option.textContent = map.name;
    select.appendChild(option);
  });
}

function renderMapDetail() {
  const select = document.getElementById('r6s-map-select');
  const map = R6S_MAPS.find((m) => m.name === select.value) || R6S_MAPS[0];

  const floorRow = document.getElementById('r6s-map-floors');
  floorRow.innerHTML = '';
  map.floors.forEach((floor, index) => {
    const pill = document.createElement('span');
    pill.className = 'floor-pill';
    pill.textContent = floor;
    applyStagger(pill, index, 40, 10);
    floorRow.appendChild(pill);
  });

  const calloutGrid = document.getElementById('r6s-map-callouts');
  calloutGrid.innerHTML = '';
  map.callouts.forEach((callout, index) => {
    const tag = document.createElement('span');
    tag.className = 'callout-tag';
    tag.textContent = callout;
    applyStagger(tag, index, 25, 15);
    calloutGrid.appendChild(tag);
  });
}

function initR6sView() {
  setPlaceholder(document.getElementById('result-operator'), 'Noch nicht gewürfelt...');
  setPlaceholder(document.getElementById('result-weapon'), 'Noch nicht gewürfelt...');
  setPlaceholder(document.getElementById('result-gadget'), 'Noch nicht gewürfelt...');
  setPlaceholder(document.getElementById('result-r6s-map'), 'Noch nicht gewürfelt...');

  document.querySelector('#view-r6s [data-roll="operator"]').addEventListener('click', rollOperator);
  document.querySelector('#view-r6s [data-roll="weapon"]').addEventListener('click', rollWeapon);
  document.querySelector('#view-r6s [data-roll="gadget"]').addEventListener('click', rollGadget);
  document.querySelector('#view-r6s [data-roll="r6s-map"]').addEventListener('click', rollR6sMap);

  populateMapSelect();
  document.getElementById('r6s-map-select').addEventListener('change', renderMapDetail);
  renderMapDetail();

  initSubTabs('view-r6s');
  initR6sLoadouts();
  initR6sBans();
  refreshR6sHistory();
}
