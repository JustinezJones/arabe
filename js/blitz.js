let blitzMode = 'learn';
let currentFamily = 0;
let currentLetterIdx = 0;

function renderBlitz() {
  const state = loadState();
  currentFamily = state.currentFamilyIndex || 0;
  currentLetterIdx = state.currentLetterIndex || 0;

  document.getElementById('view-blitz').innerHTML = `
    <div class="blitz">
      <div class="blitz-header">
        <h1>الأبجدية</h1>
        <p>Aprende el alfabeto árabe — sin transliteración</p>
        <div class="blitz-tabs">
          <button class="tab ${blitzMode==='learn'?'active':''}" onclick="setBlitzMode('learn')">Aprender</button>
          <button class="tab ${blitzMode==='trace'?'active':''}" onclick="setBlitzMode('trace')">Trazar</button>
          <button class="tab ${blitzMode==='quiz'?'active':''}" onclick="setBlitzMode('quiz')">Prueba</button>
        </div>
      </div>

      <div class="family-selector">
        ${LETTER_FAMILIES.map((f, i) => `
          <button class="family-btn ${i===currentFamily?'active':''}" onclick="selectFamily(${i})">${f.name}</button>
        `).join('')}
      </div>

      <div id="blitz-content"></div>
    </div>`;

  renderBlitzContent();
}

function setBlitzMode(mode) {
  blitzMode = mode;
  renderBlitz();
}

function selectFamily(idx) {
  currentFamily = idx;
  currentLetterIdx = 0;
  updateState({ currentFamilyIndex: idx, currentLetterIndex: 0 });
  renderBlitz();
}

function renderBlitzContent() {
  const family = LETTER_FAMILIES[currentFamily];
  const letter = family.letters[currentLetterIdx];
  const container = document.getElementById('blitz-content');

  if (blitzMode === 'learn') {
    container.innerHTML = `
      <div class="letter-stage">
        <div class="letter-card tile">
          <div class="arabic-xl letter-display">${letter.ar}</div>
          <div class="letter-name">${letter.name}</div>
          <div class="letter-desc">${letter.es}</div>
          <button class="btn btn-secondary" onclick="playLetterAudio('${letter.id}')">
            ▶ Escuchar pronunciación
          </button>
        </div>

        <div class="forms-grid">
          ${['Sola','Inicial','Medial','Final'].map((pos, i) => `
            <div class="form-card tile">
              <div class="form-position">${pos}</div>
              <div class="arabic" style="font-size:2rem;text-align:center">${letter.forms[i]}</div>
            </div>
          `).join('')}
        </div>

        <div class="family-context card">
          <h3>${family.name} — Misma forma base</h3>
          <div class="family-letters">
            ${family.letters.map((l, i) => `
              <div class="family-letter ${i===currentLetterIdx?'current':''}" onclick="goToLetter(${i})">
                <span class="arabic" style="font-size:1.8rem">${l.ar}</span>
                <span class="letter-name-small">${l.name}</span>
              </div>
            `).join('')}
          </div>
          <p class="family-hint">💡 Estas letras comparten la misma forma base — solo se diferencian por los puntos.</p>
        </div>

        <div class="letter-nav">
          <button class="btn btn-ghost" onclick="prevLetter()" ${currentLetterIdx===0&&currentFamily===0?'disabled':''}>← Anterior</button>
          <button class="btn btn-primary" onclick="markLetterLearned('${letter.id}')">Aprendida ✓</button>
          <button class="btn btn-ghost" onclick="nextLetter()">Siguiente →</button>
        </div>
      </div>`;

  } else if (blitzMode === 'trace') {
    container.innerHTML = `
      <div class="trace-stage">
        <div class="trace-instructions card">
          <h3>Traza la letra: <span class="arabic" style="font-size:2rem">${letter.ar}</span></h3>
          <p>Dibuja la letra en el área de abajo. Practica todas sus formas.</p>
        </div>
        <canvas id="trace-canvas" width="400" height="300"></canvas>
        <div class="trace-controls">
          <button class="btn btn-ghost" onclick="clearCanvas()">Limpiar</button>
          <button class="btn btn-secondary" onclick="downloadPracticeSheet()">Descargar hoja PDF</button>
          <button class="btn btn-primary" onclick="nextLetter()">Siguiente letra →</button>
        </div>
      </div>`;
    initCanvas();

  } else if (blitzMode === 'quiz') {
    renderLetterQuiz();
  }
}

function goToLetter(idx) {
  currentLetterIdx = idx;
  updateState({ currentLetterIndex: idx });
  renderBlitzContent();
}

function nextLetter() {
  const family = LETTER_FAMILIES[currentFamily];
  if (currentLetterIdx < family.letters.length - 1) {
    currentLetterIdx++;
  } else if (currentFamily < LETTER_FAMILIES.length - 1) {
    currentFamily++;
    currentLetterIdx = 0;
  }
  updateState({ currentFamilyIndex: currentFamily, currentLetterIndex: currentLetterIdx });
  renderBlitzContent();
}

function prevLetter() {
  if (currentLetterIdx > 0) {
    currentLetterIdx--;
  } else if (currentFamily > 0) {
    currentFamily--;
    currentLetterIdx = LETTER_FAMILIES[currentFamily].letters.length - 1;
  }
  updateState({ currentFamilyIndex: currentFamily, currentLetterIndex: currentLetterIdx });
  renderBlitzContent();
}

function markLetterLearned(letterId) {
  const state = loadState();
  if (!state.lettersLearned.includes(letterId)) {
    const learned = [...state.lettersLearned, letterId];
    updateState({ lettersLearned: learned });
    if (learned.length >= ALL_LETTERS.length) {
      updateState({ phase: 2 });
      alert('¡Felicidades! Completaste el Blitz del alfabeto. Ahora empieza la Fase 2: Fundamentos.');
    }
  }
  nextLetter();
}

function playLetterAudio(letterId) {
  const audio = new Audio(`audio/letters/${letterId}.mp3`);
  audio.play().catch(() => console.log('Audio not available yet'));
}

let isDrawing = false;
let ctx;

function initCanvas() {
  const canvas = document.getElementById('trace-canvas');
  if (!canvas) return;
  ctx = canvas.getContext('2d');
  ctx.strokeStyle = '#1B3D6E';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';

  const family = LETTER_FAMILIES[currentFamily];
  const letter = family.letters[currentLetterIdx];
  ctx.font = '160px Cairo Play';
  ctx.fillStyle = 'rgba(201,148,58,0.15)';
  ctx.textAlign = 'center';
  ctx.fillText(letter.ar, 200, 200);

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDraw);
  canvas.addEventListener('touchstart', e => { e.preventDefault(); startDraw(e.touches[0]); }, {passive:false});
  canvas.addEventListener('touchmove', e => { e.preventDefault(); draw(e.touches[0]); }, {passive:false});
  canvas.addEventListener('touchend', stopDraw);
}

function getCanvasPos(e) {
  const canvas = document.getElementById('trace-canvas');
  const rect = canvas.getBoundingClientRect();
  return { x: (e.clientX - rect.left) * (canvas.width/rect.width), y: (e.clientY - rect.top) * (canvas.height/rect.height) };
}

function startDraw(e) { isDrawing = true; const p = getCanvasPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }
function draw(e) { if (!isDrawing) return; const p = getCanvasPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); }
function stopDraw() { isDrawing = false; }
function clearCanvas() { const c = document.getElementById('trace-canvas'); c.getContext('2d').clearRect(0,0,c.width,c.height); initCanvas(); }

let quizLetters = [];
let quizIdx = 0;
let quizScore = 0;

function renderLetterQuiz() {
  const learned = loadState().lettersLearned;
  if (learned.length < 4) {
    document.getElementById('blitz-content').innerHTML = `
      <div class="card" style="text-align:center;padding:40px">
        <p>Aprende al menos 4 letras antes de hacer la prueba.</p>
      </div>`;
    return;
  }

  if (quizIdx === 0) {
    quizLetters = shuffle(ALL_LETTERS.filter(l => learned.includes(l.id))).slice(0, 10);
    quizScore = 0;
  }

  if (quizIdx >= quizLetters.length) {
    document.getElementById('blitz-content').innerHTML = `
      <div class="card" style="text-align:center;padding:40px">
        <h2>Resultado: ${quizScore}/${quizLetters.length}</h2>
        <p style="margin-top:16px">${quizScore >= 8 ? '¡Excelente!' : 'Sigue practicando.'}</p>
        <button class="btn btn-primary" style="margin-top:24px" onclick="quizIdx=0;renderLetterQuiz()">Repetir prueba</button>
      </div>`;
    return;
  }

  const target = quizLetters[quizIdx];
  const others = shuffle(ALL_LETTERS.filter(l => l.id !== target.id)).slice(0, 3);
  const options = shuffle([target, ...others]);

  document.getElementById('blitz-content').innerHTML = `
    <div class="quiz-stage">
      <div class="quiz-progress">${quizIdx+1} / ${quizLetters.length} — Puntos: ${quizScore}</div>
      <div class="quiz-question card">
        <p>¿Cuál es la letra <strong>${target.name}</strong>?</p>
        <div class="quiz-options">
          ${options.map(o => `
            <button class="quiz-option tile arabic-xl" onclick="answerQuiz('${o.id}','${target.id}')">${o.ar}</button>
          `).join('')}
        </div>
      </div>
    </div>`;
}

function answerQuiz(chosen, correct) {
  if (chosen === correct) quizScore++;
  quizIdx++;
  renderLetterQuiz();
}

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

function downloadPracticeSheet() {
  alert('Descarga disponible cuando jsPDF esté cargado. Por ahora, usa Ctrl+P para imprimir.');
}
