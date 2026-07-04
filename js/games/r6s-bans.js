const BANNED_OPERATORS_KEY = 'r6s-banned-operators';

function loadBannedOperators() {
  try {
    const raw = localStorage.getItem(BANNED_OPERATORS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveBannedOperators(list) {
  localStorage.setItem(BANNED_OPERATORS_KEY, JSON.stringify(list));
}

function renderBanList() {
  const container = document.getElementById('ban-operator-list');
  container.innerHTML = '';
  const banned = new Set(loadBannedOperators());

  R6S_OPERATORS.forEach((op, index) => {
    const row = document.createElement('label');
    row.className = 'ban-row';
    applyStagger(row, index, 8, 40);

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = banned.has(op.name);
    checkbox.addEventListener('change', () => {
      const current = new Set(loadBannedOperators());
      if (checkbox.checked) {
        current.add(op.name);
      } else {
        current.delete(op.name);
      }
      saveBannedOperators(Array.from(current));
    });

    const name = document.createElement('span');
    name.className = 'ban-row-name';
    name.textContent = op.name;

    const role = document.createElement('span');
    role.className = 'ban-row-role';
    role.textContent = op.role === 'attacker' ? 'ATK' : 'DEF';

    row.appendChild(checkbox);
    row.appendChild(name);
    row.appendChild(role);
    container.appendChild(row);
  });
}

function suggestRandomBans() {
  const picks = pickRandomUnique(R6S_OPERATORS, 2).map((op) => op.name);
  saveBannedOperators(picks);
  renderBanList();
}

function clearBans() {
  saveBannedOperators([]);
  renderBanList();
}

function initR6sBans() {
  renderBanList();
  document.getElementById('random-bans-button').addEventListener('click', suggestRandomBans);
  document.getElementById('clear-bans-button').addEventListener('click', clearBans);
}
