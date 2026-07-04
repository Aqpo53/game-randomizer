function fillChallengeTemplate(challenge) {
  let text = challenge.template;
  if (challenge.type === 'rarity') {
    const rarityKey = pickRandom(DBD_RARITY_ORDER);
    text = text.replace('{rarity}', DBD_RARITY[rarityKey].label);
  } else if (challenge.type === 'killer') {
    text = text.replace('{killer}', pickRandom(DBD_KILLERS));
  } else if (challenge.type === 'item') {
    text = text.replace('{item}', pickRandom(DBD_ITEMS).name);
  }
  return text;
}

function rollChallenge() {
  const el = document.getElementById('result-challenge');
  const labels = DBD_CHALLENGES.map((c) => c.template);
  rollWithSpinEffect(el, labels, () => {
    const challenge = pickRandom(DBD_CHALLENGES);
    el.textContent = fillChallengeTemplate(challenge);
    playRevealAnimation(document.getElementById('card-challenge'));
  });
}

function initDbdChallenges() {
  setPlaceholder(document.getElementById('result-challenge'), 'Noch keine Challenge gewürfelt...');
  document.getElementById('roll-challenge-button').addEventListener('click', rollChallenge);
}
