const ROUTES = ['dashboard','blitz','flashcards','lessons','shadowing','immersion','progress'];

const NAV_LABELS = {
  dashboard:  'Inicio',
  blitz:      'Alfabeto',
  flashcards: 'Tarjetas',
  lessons:    'Lecciones',
  shadowing:  'Imitación',
  immersion:  'Inmersión',
  progress:   'Progreso',
};

const NAV_ICONS = {
  dashboard:  '🏠',
  blitz:      'ب',
  flashcards: '🃏',
  lessons:    '📻',
  shadowing:  '🎙️',
  immersion:  '📺',
  progress:   '📊',
};

let currentRoute = 'dashboard';

function navigate(route) {
  if (!ROUTES.includes(route)) return;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${route}`).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.route === route);
  });
  currentRoute = route;
  const state = loadState();
  if ((route === 'immersion') && state.phase < 3) {
    document.getElementById('view-immersion').innerHTML = `
      <div class="card" style="text-align:center;padding:40px">
        <h2>Disponible en la Fase 3</h2>
        <p style="margin-top:16px;color:var(--color-muted)">Completa el alfabeto y las tarjetas primero.</p>
      </div>`;
  }
}

function renderNav() {
  const nav = document.getElementById('nav');
  nav.innerHTML = `
    <div class="nav-bar">
      <div class="nav-brand"><span class="arabic" style="font-size:1.4rem">عربي</span></div>
      <div class="nav-links">
        ${ROUTES.map(r => `
          <button class="nav-item ${r === 'dashboard' ? 'active' : ''}" data-route="${r}" onclick="navigate('${r}')">
            <span class="nav-icon">${NAV_ICONS[r]}</span>
            <span class="nav-label">${NAV_LABELS[r]}</span>
          </button>
        `).join('')}
      </div>
    </div>`;
}
