const MILESTONES = [
  { id: 'm1', labelAr: 'اليوم ١٤',   labelEs: 'Día 14',    desc: 'Puedes descifrar cualquier palabra árabe escrita', check: s => s.lettersLearned.length >= ALL_LETTERS.length },
  { id: 'm2', labelAr: 'الأسبوع ٦',  labelEs: 'Semana 6',  desc: '100 palabras aprendidas en árabe', check: s => s.wordsMastered.length >= 100 },
  { id: 'm3', labelAr: 'الأسبوع ١٢', labelEs: 'Semana 12', desc: '300 palabras — ~70% de conversación cotidiana', check: s => s.wordsMastered.length >= 300 },
  { id: 'm4', labelAr: 'الشهر ٣',    labelEs: 'Mes 3',     desc: 'Primera sesión de iTalki con hablante nativo', check: s => s.phase >= 3 },
  { id: 'm5', labelAr: 'الشهر ٦',    labelEs: 'Mes 6',     desc: 'Ver contenido levantino sin subtítulos', check: s => s.wordsMastered.length >= 500 },
  { id: 'm6', labelAr: 'السنة',       labelEs: 'Mes 12',    desc: 'Árabe levantino conversacional', check: s => s.phase >= 4 },
];

function renderProgress() {
  const state = loadState();
  document.getElementById('view-progress').innerHTML = `
    <div class="progress-view">
      <h1>Mapa de progreso</h1>
      <div class="divider"></div>

      <div class="milestone-path">
        ${MILESTONES.map((m, i) => {
          const done = m.check(state);
          return `
            <div class="milestone ${done ? 'done' : ''}">
              <div class="milestone-node">${done ? '✓' : (i+1)}</div>
              <div class="milestone-info">
                <div class="milestone-label-ar arabic">${m.labelAr}</div>
                <div class="milestone-label-es">${m.labelEs}</div>
                <div class="milestone-desc">${m.desc}</div>
              </div>
            </div>
            ${i < MILESTONES.length - 1 ? '<div class="milestone-connector"></div>' : ''}
          `;
        }).join('')}
      </div>

      <div class="stats-detail card">
        <h3>Estadísticas detalladas</h3>
        <div class="stat-rows">
          <div class="stat-row"><span>Fase actual</span><strong>${PHASE_NAMES[state.phase]}</strong></div>
          <div class="stat-row"><span>Letras dominadas</span><strong>${state.lettersLearned.length} / ${ALL_LETTERS.length}</strong></div>
          <div class="stat-row"><span>Palabras dominadas</span><strong>${state.wordsMastered.length}</strong></div>
          <div class="stat-row"><span>Lecciones completadas</span><strong>${state.lessonsCompleted.length}</strong></div>
          <div class="stat-row"><span>Racha actual</span><strong>${state.streak} días 🔥</strong></div>
        </div>
      </div>
    </div>`;
}
