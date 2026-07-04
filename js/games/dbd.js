function renderPerkTiles(container, perks) {
  container.innerHTML = '';
  perks.forEach((perk, index) => {
    const tile = createPerkTile(perk);
    applyStagger(tile, index, 25, 20);
    container.appendChild(tile);
  });
}

function renderAddonTags(container, addons) {
  container.innerHTML = '';
  addons.forEach((addon, index) => {
    const tag = document.createElement('span');
    tag.className = 'callout-tag';
    const info = DBD_RARITY[addon.rarity];
    tag.textContent = `${addon.name} (${info.label})`;
    tag.style.borderColor = info.color;
    tag.style.color = info.color;
    applyStagger(tag, index, 40, 10);
    container.appendChild(tag);
  });
}

function refreshDbdHistory() {
  renderHistoryPanel('dbd', 'dbd-history-list', 'dbd-favorites-list');
}

function rollSurvivorPerks() {
  const el = document.getElementById('result-survivor-perks');
  rollWithSpinEffect(el, DBD_SURVIVOR_PERKS, () => {
    const perks = pickRandomUnique(DBD_SURVIVOR_PERKS, 4);
    renderPerkTiles(el, perks);
    playRevealAnimation(document.getElementById('card-survivor-perks'));
    recordHistory('dbd', `Survivor-Perks: ${perks.map((p) => p.name).join(', ')}`);
    refreshDbdHistory();
  });
}

function rollKiller() {
  const el = document.getElementById('result-killer');
  rollWithSpinEffect(el, DBD_KILLERS, () => {
    const killer = pickRandom(DBD_KILLERS);
    el.textContent = killer;
    playRevealAnimation(document.getElementById('card-killer'));
    recordHistory('dbd', `Killer: ${killer}`);
    refreshDbdHistory();
  });
}

function rollKillerPerks() {
  const el = document.getElementById('result-killer-perks');
  rollWithSpinEffect(el, DBD_KILLER_PERKS, () => {
    const perks = pickRandomUnique(DBD_KILLER_PERKS, 4);
    renderPerkTiles(el, perks);
    playRevealAnimation(document.getElementById('card-killer-perks'));
    recordHistory('dbd', `Killer-Perks: ${perks.map((p) => p.name).join(', ')}`);
    refreshDbdHistory();
  });
}

function rollItem() {
  const nameEl = document.getElementById('result-item');
  rollWithSpinEffect(nameEl, DBD_ITEMS, () => {
    const item = pickRandom(DBD_ITEMS);
    const addons = pickRandomUnique(item.addons, 2);
    nameEl.textContent = item.name;
    renderAddonTags(document.getElementById('result-item-addons'), addons);
    playRevealAnimation(document.getElementById('card-item'));
    recordHistory('dbd', `Item: ${item.name} (+ ${addons.map((a) => a.name).join(', ')})`);
    refreshDbdHistory();
  });
}

function rollMap() {
  const el = document.getElementById('result-map');
  rollWithSpinEffect(el, DBD_MAPS, () => {
    const map = pickRandom(DBD_MAPS);
    el.textContent = map;
    playRevealAnimation(document.getElementById('card-map'));
    recordHistory('dbd', `Map: ${map}`);
    refreshDbdHistory();
  });
}

function rollOffering() {
  const el = document.getElementById('result-offering');
  rollWithSpinEffect(el, DBD_OFFERINGS, () => {
    const offering = pickRandom(DBD_OFFERINGS);
    el.innerHTML = '';
    el.appendChild(document.createTextNode(`${offering.name} `));
    el.appendChild(rarityBadge(offering.rarity));
    playRevealAnimation(document.getElementById('card-offering'));
    recordHistory('dbd', `Offering: ${offering.name}`);
    refreshDbdHistory();
  });
}

function renderPerkBrowser() {
  const role = document.querySelector('input[name="dbd-perk-role"]:checked').value;
  const query = document.getElementById('dbd-perk-search').value.trim().toLowerCase();
  const pool = role === 'survivor' ? DBD_SURVIVOR_PERKS : DBD_KILLER_PERKS;
  const filtered = pool.filter((p) => p.name.toLowerCase().includes(query));
  const container = document.getElementById('dbd-perk-browser-list');
  container.innerHTML = '';
  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'browser-empty';
    empty.textContent = 'Keine Perks gefunden.';
    container.appendChild(empty);
    return;
  }
  renderPerkTiles(container, filtered);
}

function initDbdView() {
  setPlaceholder(document.getElementById('result-survivor-perks'), 'Noch nicht gewürfelt...');
  setPlaceholder(document.getElementById('result-killer-perks'), 'Noch nicht gewürfelt...');
  setPlaceholder(document.getElementById('result-killer'), 'Noch nicht gewürfelt...');
  setPlaceholder(document.getElementById('result-item'), 'Noch nicht gewürfelt...');
  setPlaceholder(document.getElementById('result-map'), 'Noch nicht gewürfelt...');
  setPlaceholder(document.getElementById('result-offering'), 'Noch nicht gewürfelt...');

  document.querySelector('#view-dbd [data-roll="survivor-perks"]').addEventListener('click', rollSurvivorPerks);
  document.querySelector('#view-dbd [data-roll="killer"]').addEventListener('click', rollKiller);
  document.querySelector('#view-dbd [data-roll="killer-perks"]').addEventListener('click', rollKillerPerks);
  document.querySelector('#view-dbd [data-roll="item"]').addEventListener('click', rollItem);
  document.querySelector('#view-dbd [data-roll="map"]').addEventListener('click', rollMap);
  document.querySelector('#view-dbd [data-roll="offering"]').addEventListener('click', rollOffering);

  document.querySelectorAll('input[name="dbd-perk-role"]').forEach((input) => {
    input.addEventListener('change', renderPerkBrowser);
  });
  document.getElementById('dbd-perk-search').addEventListener('input', renderPerkBrowser);
  renderPerkBrowser();

  initSubTabs('view-dbd');
  initDbdBuilds();
  initDbdNotes();
  initDbdChallenges();
  refreshDbdHistory();
}
