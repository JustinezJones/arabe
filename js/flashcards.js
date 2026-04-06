function sm2(card, quality) {
  let { interval = 1, easeFactor = 2.5, reps = 0 } = card;
  if (quality >= 3) {
    if (reps === 0) interval = 1;
    else if (reps === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    reps++;
    easeFactor = Math.max(1.3, easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  } else {
    reps = 0;
    interval = 1;
  }
  const nextReview = new Date(Date.now() + interval * 86400000).toISOString();
  return { interval, easeFactor, reps, nextReview };
}

function getDueCards() {
  const state = loadState();
  const now = new Date().toISOString();
  const seen = Object.keys(state.flashcards);
  const newCards = VOCABULARY.filter(w => !seen.includes(w.id)).slice(0, 5);
  const dueCards = VOCABULARY.filter(w => {
    const fc = state.flashcards[w.id];
    return fc && fc.nextReview <= now;
  });
  return shuffle([...dueCards, ...newCards]);
}

let flashQueue = [];
let flashIdx = 0;
let showingBack = false;

function renderFlashcards() {
  flashQueue = getDueCards();
  flashIdx = 0;
  showingBack = false;

  if (flashQueue.length === 0) {
    document.getElementById('view-flashcards').innerHTML = `
      <div class="card" style="text-align:center;padding:60px">
        <h2>¡Al día! 🌙</h2>
        <p style="margin-top:16px;color:var(--color-muted)">No hay tarjetas pendientes por ahora. Vuelve mañana.</p>
        <button class="btn btn-primary" style="margin-top:24px" onclick="navigate('dashboard')">Volver al inicio</button>
      </div>`;
    return;
  }

  document.getElementById('view-flashcards').innerHTML = `
    <div class="flashcards">
      <div class="fc-header">
        <h1>Tarjetas</h1>
        <div class="fc-count" id="fc-count">${flashIdx+1} / ${flashQueue.length}</div>
      </div>
      <div id="fc-area"></div>
    </div>`;

  renderCard();
}

function renderCard() {
  const word = flashQueue[flashIdx];
  document.getElementById('fc-count').textContent = `${flashIdx+1} / ${flashQueue.length}`;

  document.getElementById('fc-area').innerHTML = showingBack
    ? `<div class="fc-card tile back">
        <div class="fc-arabic arabic-xl">${word.ar}</div>
        <div class="divider"></div>
        <div class="fc-spanish">${word.es}</div>
        <button class="btn btn-secondary fc-audio" onclick="playWordAudio('${word.id}')">▶ Escuchar</button>
        <div class="fc-rating">
          <p>¿Qué tan bien lo recordaste?</p>
          <div class="rating-btns">
            <button class="btn rating-btn rating-0" onclick="rateCard('${word.id}',1)">Difícil</button>
            <button class="btn rating-btn rating-3" onclick="rateCard('${word.id}',3)">Bien</button>
            <button class="btn rating-btn rating-5" onclick="rateCard('${word.id}',5)">Fácil</button>
          </div>
        </div>
      </div>`
    : `<div class="fc-card tile front" onclick="flipCard()">
        <div class="fc-arabic arabic-xl">${word.ar}</div>
        <div class="fc-tap-hint">Toca para ver la traducción</div>
      </div>`;
}

function flipCard() {
  showingBack = true;
  renderCard();
}

function rateCard(wordId, quality) {
  const state = loadState();
  const existing = state.flashcards[wordId] || {};
  const updated = sm2(existing, quality);
  const flashcards = { ...state.flashcards, [wordId]: updated };

  let wordsMastered = state.wordsMastered;
  if (quality >= 4 && updated.reps >= 3 && !wordsMastered.includes(wordId)) {
    wordsMastered = [...wordsMastered, wordId];
    if (wordsMastered.length >= 300) updateState({ phase: 3 });
  }

  updateState({ flashcards, wordsMastered });
  flashIdx++;
  showingBack = false;
  if (flashIdx >= flashQueue.length) {
    document.getElementById('fc-area').innerHTML = `
      <div class="card" style="text-align:center;padding:40px">
        <h2>Sesión completada ✓</h2>
        <button class="btn btn-primary" style="margin-top:24px" onclick="navigate('dashboard')">Volver al inicio</button>
      </div>`;
  } else {
    renderCard();
  }
}

function playWordAudio(wordId) {
  const audio = new Audio(`audio/words/${wordId}.mp3`);
  audio.play().catch(() => {});
}
