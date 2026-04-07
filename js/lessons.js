let currentLesson = null;
let lessonAudio = null;

function renderLessons() {
  const state = loadState();
  const available = LESSONS.filter(l => l.phase <= state.phase);

  document.getElementById('view-lessons').innerHTML = `
    <div class="lessons">
      <h1>Lecciones FSI</h1>
      <p style="color:var(--color-muted);margin-bottom:var(--space-lg)">Audio levantino con transcripción en árabe. Toca cualquier frase para escucharla.</p>
      ${available.length === 0 ? '<div class="card"><p>Completa el alfabeto primero.</p></div>' : ''}
      <div class="lesson-list">
        ${available.map(l => `
          <div class="lesson-item card ${state.lessonsCompleted.includes(l.id)?'completed':''}" onclick="openLesson('${l.id}')">
            <div class="lesson-arabic arabic">${l.title}</div>
            <div class="lesson-title-es">${l.titleEs}</div>
            ${state.lessonsCompleted.includes(l.id) ? '<span class="lesson-done">✓ Completada</span>' : '<span class="lesson-start">Empezar →</span>'}
          </div>
        `).join('')}
      </div>
      <div id="lesson-player" style="display:none"></div>
    </div>`;
}

function openLesson(lessonId) {
  currentLesson = LESSONS.find(l => l.id === lessonId);
  if (!currentLesson) return;

  if (lessonAudio) { lessonAudio.pause(); lessonAudio = null; }
  lessonAudio = createAudioElement(currentLesson.audio);

  const player = document.getElementById('lesson-player');
  player.style.display = 'block';
  player.innerHTML = `
    <div class="lesson-player-card tile">
      <div class="player-header">
        <div class="arabic" style="font-size:1.5rem">${currentLesson.title}</div>
        <div>${currentLesson.titleEs}</div>
      </div>
      <div class="player-controls">
        <button class="btn btn-ghost" onclick="setSpeed(0.5)">0.5×</button>
        <button class="btn btn-primary" onclick="togglePlay()">▶ Reproducir</button>
        <button class="btn btn-ghost" onclick="setSpeed(0.75)">0.75×</button>
        <button class="btn btn-ghost" onclick="setSpeed(1.0)">1×</button>
      </div>
      <div class="transcript">
        ${currentLesson.segments.map(seg => `
          <div class="segment" id="seg-${seg.id}" onclick="playSegment(${seg.start}, ${seg.end})">
            <div class="seg-arabic arabic">${seg.ar}</div>
            <div class="seg-spanish">${seg.es}</div>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-secondary" style="margin-top:var(--space-lg);width:100%" onclick="markLessonDone('${currentLesson.id}')">
        Marcar como completada ✓
      </button>
    </div>`;

  lessonAudio.addEventListener('timeupdate', highlightCurrentSegment);
}

function togglePlay() {
  if (!lessonAudio) return;
  lessonAudio.paused ? lessonAudio.play() : lessonAudio.pause();
}

function setSpeed(rate) {
  if (lessonAudio) lessonAudio.playbackRate = rate;
}

function playSegment(start, end) {
  if (!lessonAudio) return;
  lessonAudio.currentTime = start;
  lessonAudio.play();
  const check = setInterval(() => {
    if (lessonAudio.currentTime >= end) { lessonAudio.pause(); clearInterval(check); }
  }, 100);
}

function highlightCurrentSegment() {
  if (!currentLesson || !lessonAudio) return;
  const t = lessonAudio.currentTime;
  currentLesson.segments.forEach(seg => {
    const el = document.getElementById(`seg-${seg.id}`);
    if (el) el.classList.toggle('active', t >= seg.start && t < seg.end);
  });
}

function markLessonDone(lessonId) {
  const state = loadState();
  if (!state.lessonsCompleted.includes(lessonId)) {
    updateState({ lessonsCompleted: [...state.lessonsCompleted, lessonId] });
  }
  renderLessons();
}
