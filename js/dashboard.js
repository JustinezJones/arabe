function renderDashboard() {
  const state = checkStreak();
  const totalLetters = ALL_LETTERS.length;
  const phase = state.phase;
  const missions = getDailyMissions(state);

  document.getElementById('view-dashboard').innerHTML = `
    <div class="dashboard">
      <div class="dashboard-header">
        <h1>بِسْمِ اللّٰه</h1>
        <p class="subtitle">Tu camino al árabe levantino</p>
      </div>

      <div class="divider"></div>

      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-value">${state.streak}</div>
          <div class="stat-label">Racha 🔥</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${state.lettersLearned.length}/${totalLetters}</div>
          <div class="stat-label">Letras</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${state.wordsMastered.length}</div>
          <div class="stat-label">Palabras</div>
        </div>
        <div class="stat-card phase-card">
          <div class="stat-value">Fase ${phase}</div>
          <div class="stat-label">${PHASE_NAMES[phase]}</div>
        </div>
      </div>

      <div class="mission-card tile">
        <h2>Misión de hoy</h2>
        <div class="divider"></div>
        <ul class="mission-list">
          ${missions.map((m, i) => `
            <li class="mission-item" data-index="${i}">
              <span class="mission-check">○</span>
              <div>
                <div class="mission-title">${m.title}</div>
                <div class="mission-desc">${m.desc}</div>
              </div>
              <button class="btn btn-primary mission-btn" onclick="navigate('${m.route}')">Empezar</button>
            </li>
          `).join('')}
        </ul>
        <div class="mission-time">⏱ ~${missions.reduce((a,m)=>a+m.minutes,0)} minutos</div>
      </div>

      <div class="card phase-progress">
        <h3>Progreso — ${PHASE_NAMES[phase]}</h3>
        <div class="progress-bar-wrap">
          <div class="progress-bar-fill" style="width:${getPhaseProgress(state)}%"></div>
        </div>
        <p class="progress-label">${getPhaseProgressLabel(state)}</p>
      </div>
    </div>`;
}

const PHASE_NAMES = {
  1: 'Blitz del alfabeto',
  2: 'Fundamentos',
  3: 'Inmersión',
  4: 'Fluidez'
};

function getDailyMissions(state) {
  if (state.phase === 1) return [
    { title: 'Aprender letras nuevas', desc: 'Estudia 2-3 letras de hoy con audio y trazos', route: 'blitz', minutes: 10 },
    { title: 'Práctica de escritura', desc: 'Escribe cada letra en sus 4 formas', route: 'blitz', minutes: 10 },
    { title: 'Reconocimiento', desc: 'Prueba rápida de letras aprendidas', route: 'blitz', minutes: 10 },
  ];
  if (state.phase === 2) return [
    { title: 'Tarjetas de vocabulario', desc: '10 tarjetas — árabe → español', route: 'flashcards', minutes: 10 },
    { title: 'Lección FSI', desc: 'Audio + transcripción en árabe', route: 'lessons', minutes: 15 },
    { title: 'Imitación', desc: 'Repite una frase hasta que suene natural', route: 'shadowing', minutes: 10 },
    { title: 'Escritura a mano', desc: 'Escribe 5 palabras nuevas en árabe', route: 'blitz', minutes: 10 },
  ];
  return [
    { title: 'Tarjetas de repaso', desc: 'Repaso de vocabulario con repetición espaciada', route: 'flashcards', minutes: 10 },
    { title: 'Contenido levantino', desc: 'Mira/escucha con subtítulos en árabe', route: 'immersion', minutes: 15 },
    { title: 'Imitación de escena', desc: 'Elige una escena y repítela', route: 'shadowing', minutes: 15 },
  ];
}

function getPhaseProgress(state) {
  if (state.phase === 1) return Math.round((state.lettersLearned.length / ALL_LETTERS.length) * 100);
  if (state.phase === 2) return Math.round((state.wordsMastered.length / 300) * 100);
  return Math.min(100, state.wordsMastered.length);
}

function getPhaseProgressLabel(state) {
  if (state.phase === 1) return `${state.lettersLearned.length} de ${ALL_LETTERS.length} letras dominadas`;
  if (state.phase === 2) return `${state.wordsMastered.length} de 300 palabras`;
  return `Sigue con la inmersión diaria`;
}
