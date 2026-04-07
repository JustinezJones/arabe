let shadowAudio = null;
let mediaRecorder = null;
let recordedChunks = [];
let userBlob = null;
let shadowSegments = [];
let shadowIdx = 0;

function renderShadowing() {
  document.getElementById('view-shadowing').innerHTML = `
    <div class="shadowing">
      <h1>Estudio de imitación</h1>
      <p style="color:var(--color-muted);margin-bottom:var(--space-lg)">
        Escucha una frase. Grábate repitiendo. Compara los dos audios.
      </p>

      <div class="card shadow-source">
        <h3>Selecciona una fuente</h3>
        <div class="source-options">
          ${LESSONS.map(l => `
            <button class="btn btn-ghost source-btn" onclick="loadShadowLesson('${l.id}')">
              <span class="arabic">${l.title}</span> — ${l.titleEs}
            </button>
          `).join('')}
        </div>
      </div>

      <div id="shadow-player"></div>
    </div>`;
}

function loadShadowLesson(lessonId) {
  const lesson = LESSONS.find(l => l.id === lessonId);
  if (!lesson) return;
  shadowSegments = lesson.segments;
  shadowIdx = 0;
  renderShadowPlayer();
}

function renderShadowPlayer() {
  const seg = shadowSegments[shadowIdx];
  if (!seg) return;

  document.getElementById('shadow-player').innerHTML = `
    <div class="shadow-stage tile">
      <div class="shadow-progress">${shadowIdx+1} / ${shadowSegments.length}</div>

      <div class="shadow-phrase arabic-xl">${seg.ar}</div>
      <div class="shadow-translation">${seg.es}</div>

      <div class="shadow-controls">
        <div class="shadow-col">
          <h4>Original</h4>
          <button class="btn btn-primary" id="btn-play-orig" onclick="playOriginal()">▶ Escuchar</button>
          <button class="btn btn-ghost" onclick="loopOriginal()">↻ Repetir (3×)</button>
        </div>
        <div class="shadow-divider"></div>
        <div class="shadow-col">
          <h4>Tu voz</h4>
          <button class="btn btn-secondary" id="btn-record" onclick="toggleRecord()">⏺ Grabar</button>
          <button class="btn btn-ghost" id="btn-play-user" onclick="playUser()" ${userBlob ? '' : 'disabled'}>▶ Escuchar mi voz</button>
        </div>
      </div>

      <div class="shadow-nav">
        <button class="btn btn-ghost" onclick="shadowIdx=Math.max(0,shadowIdx-1);userBlob=null;renderShadowPlayer()">← Anterior</button>
        <button class="btn btn-ghost" onclick="shadowIdx=Math.min(shadowSegments.length-1,shadowIdx+1);userBlob=null;renderShadowPlayer()">Siguiente →</button>
      </div>
    </div>`;
}

function playOriginal() {
  const lesson = LESSONS.find(l => l.segments.some(s => s.id === shadowSegments[shadowIdx]?.id));
  if (!lesson) return;
  if (shadowAudio) shadowAudio.pause();
  shadowAudio = createAudioElement(lesson.audio);
  const seg = shadowSegments[shadowIdx];
  shadowAudio.currentTime = seg.start;
  shadowAudio.play();
  const stop = setInterval(() => {
    if (shadowAudio.currentTime >= seg.end) { shadowAudio.pause(); clearInterval(stop); }
  }, 100);
}

function loopOriginal() {
  let count = 0;
  const seg = shadowSegments[shadowIdx];
  const duration = (seg.end - seg.start) * 1000 + 500;
  function playOnce() {
    if (count >= 3) return;
    playOriginal();
    count++;
    setTimeout(playOnce, duration);
  }
  playOnce();
}

function toggleRecord() {
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
    document.getElementById('btn-record').textContent = '⏺ Grabar';
    return;
  }
  navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
    recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = e => recordedChunks.push(e.data);
    mediaRecorder.onstop = () => {
      userBlob = new Blob(recordedChunks, { type: 'audio/webm' });
      stream.getTracks().forEach(t => t.stop());
      const btn = document.getElementById('btn-play-user');
      if (btn) btn.disabled = false;
    };
    mediaRecorder.start();
    document.getElementById('btn-record').textContent = '⏹ Detener';
  }).catch(() => alert('Permite el acceso al micrófono para grabar.'));
}

function playUser() {
  if (!userBlob) return;
  const url = URL.createObjectURL(userBlob);
  const el = createAudioElement(url);
  el.play().catch(err => console.warn('playUser blocked:', err));
}
