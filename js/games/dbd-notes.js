const KILLER_NOTES_STORAGE_KEY = 'dbd-killer-notes';
const KILLER_TIERS = ['', 'S', 'A', 'B', 'C', 'D'];

function loadKillerNotes() {
  try {
    const raw = localStorage.getItem(KILLER_NOTES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveKillerNotes(notes) {
  localStorage.setItem(KILLER_NOTES_STORAGE_KEY, JSON.stringify(notes));
}

function updateKillerNote(killer, changes) {
  const notes = loadKillerNotes();
  notes[killer] = Object.assign({ tier: '', note: '' }, notes[killer], changes);
  saveKillerNotes(notes);
}

function renderKillerNotes() {
  const container = document.getElementById('killer-notes-list');
  container.innerHTML = '';
  const notes = loadKillerNotes();

  DBD_KILLERS.forEach((killer, index) => {
    const entry = notes[killer] || { tier: '', note: '' };
    const row = document.createElement('div');
    row.className = 'notes-row';
    applyStagger(row, index, 15, 30);

    const header = document.createElement('div');
    header.className = 'notes-row-header';

    const name = document.createElement('span');
    name.className = 'notes-killer-name';
    name.textContent = killer;

    const tierSelect = document.createElement('select');
    tierSelect.className = 'notes-tier-select';
    KILLER_TIERS.forEach((tier) => {
      const option = document.createElement('option');
      option.value = tier;
      option.textContent = tier === '' ? '–' : tier;
      if (tier === entry.tier) option.selected = true;
      tierSelect.appendChild(option);
    });
    tierSelect.addEventListener('change', () => {
      updateKillerNote(killer, { tier: tierSelect.value });
    });

    header.appendChild(name);
    header.appendChild(tierSelect);

    const textarea = document.createElement('textarea');
    textarea.className = 'notes-textarea';
    textarea.placeholder = 'Notizen zu diesem Killer...';
    textarea.value = entry.note;
    textarea.addEventListener('input', () => {
      updateKillerNote(killer, { note: textarea.value });
    });

    row.appendChild(header);
    row.appendChild(textarea);
    container.appendChild(row);
  });
}

function initDbdNotes() {
  renderKillerNotes();
}
