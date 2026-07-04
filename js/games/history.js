function createHistoryRow(gameKey, label, timestamp, historyListId, favoritesListId) {
  const row = document.createElement('div');
  row.className = 'history-row';

  const text = document.createElement('span');
  text.className = 'history-row-text';
  text.textContent = label;
  row.appendChild(text);

  if (timestamp) {
    const time = document.createElement('span');
    time.className = 'history-row-time';
    time.textContent = new Date(timestamp).toLocaleTimeString();
    row.appendChild(time);
  }

  const starBtn = document.createElement('button');
  starBtn.className = 'history-star-button';
  const fav = isFavorite(gameKey, label);
  starBtn.textContent = fav ? '★' : '☆';
  starBtn.classList.toggle('is-favorite', fav);
  starBtn.addEventListener('click', () => {
    toggleFavorite(gameKey, label);
    renderHistoryPanel(gameKey, historyListId, favoritesListId);
  });
  row.appendChild(starBtn);

  return row;
}

function renderHistoryPanel(gameKey, historyListId, favoritesListId) {
  const historyContainer = document.getElementById(historyListId);
  const favoritesContainer = document.getElementById(favoritesListId);
  if (!historyContainer || !favoritesContainer) return;

  const history = loadHistory(gameKey);
  const favorites = loadFavorites(gameKey);

  favoritesContainer.innerHTML = '';
  if (favorites.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'browser-empty';
    empty.textContent = 'Noch keine Favoriten markiert.';
    favoritesContainer.appendChild(empty);
  } else {
    favorites.forEach((label, index) => {
      const row = createHistoryRow(gameKey, label, null, historyListId, favoritesListId);
      applyStagger(row, index, 15, 20);
      favoritesContainer.appendChild(row);
    });
  }

  historyContainer.innerHTML = '';
  if (history.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'browser-empty';
    empty.textContent = 'Noch keine Ergebnisse gewürfelt.';
    historyContainer.appendChild(empty);
  } else {
    history.forEach((entry, index) => {
      const row = createHistoryRow(gameKey, entry.label, entry.timestamp, historyListId, favoritesListId);
      applyStagger(row, index, 15, 20);
      historyContainer.appendChild(row);
    });
  }
}
