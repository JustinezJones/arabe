const IMMERSION_CONTENT = [
  {
    id: 'i001', type: 'music', phase: 3,
    titleAr: 'بحبك يا لبنان', titleEs: 'Te amo, Líbano — Fairuz',
    youtubeId: 'Zy7llQGYnIE',
    vocab: ['w001','w010','w029'],
    culturalNote: 'Fairuz es la voz más icónica del Levante. Sus canciones son árabe levantino puro y son comprendidas en todo el mundo árabe.',
  },
  {
    id: 'i002', type: 'music', phase: 3,
    titleAr: 'إنسان', titleEs: "Insan — Mashrou' Leila",
    youtubeId: 'aYVzHrEBjlI',
    vocab: ['w029','w032','w033'],
    culturalNote: "Mashrou' Leila es una banda libanesa contemporánea — árabe levantino moderno con influencias occidentales.",
  },
  {
    id: 'i003', type: 'film', phase: 3,
    titleAr: 'كفرناحوم', titleEs: 'Cafarnaúm (película, 2018)',
    youtubeId: 'SULOHgMi5NA',
    vocab: ['w036','w037','w044','w045'],
    culturalNote: 'Película libanesa filmada en Beirut en dialecto levantino auténtico. Ganadora del Premio del Jurado en Cannes.',
  },
];

const WEEKLY_TOPICS = [
  { week: 1, topic: 'التحيات', vocab: ['w001','w002','w009','w010'], promptEs: 'Practica saludar y despedirte con tu tutor de iTalki.' },
  { week: 2, topic: 'في السوق', vocab: ['w041','w042','w043','w024','w025'], promptEs: 'Practica regatear y pedir precios.' },
  { week: 3, topic: 'وصف الناس', vocab: ['w044','w045','w046','w032','w033'], promptEs: 'Describe a alguien de tu familia.' },
];

function renderImmersion() {
  const state = loadState();
  const dayStart = state.dayStart ? new Date(state.dayStart) : new Date();
  const weekNum = Math.floor((Date.now() - dayStart.getTime()) / 604800000);
  const topicData = WEEKLY_TOPICS[weekNum % WEEKLY_TOPICS.length];

  document.getElementById('view-immersion').innerHTML = `
    <div class="immersion">
      <h1>Inmersión levantina</h1>
      <p style="color:var(--color-muted);margin-bottom:var(--space-lg)">Escucha, observa, absorbe. Sin transliteración.</p>

      <div class="tile weekly-topic">
        <h2>Tema de la semana</h2>
        <div class="divider"></div>
        <div class="topic-name arabic" style="font-size:1.5rem">${topicData.topic}</div>
        <p class="topic-prompt">${topicData.promptEs}</p>
        <div class="topic-vocab">
          ${topicData.vocab.map(id => {
            const w = VOCABULARY.find(v => v.id === id);
            return w ? `<span class="vocab-chip"><span class="arabic">${w.ar}</span> — ${w.es}</span>` : '';
          }).join('')}
        </div>
      </div>

      <h2 style="margin-top:var(--space-xl)">Contenido curado</h2>
      <div class="content-grid">
        ${IMMERSION_CONTENT.map(c => `
          <div class="content-card tile">
            <div class="content-type">${c.type === 'music' ? '🎵 Música' : '🎬 Película'}</div>
            <div class="content-title arabic">${c.titleAr}</div>
            <div class="content-title-es">${c.titleEs}</div>
            <div class="cultural-note">
              <span class="cultural-icon">🕌</span> ${c.culturalNote}
            </div>
            <div class="content-vocab">
              ${c.vocab.map(id => {
                const w = VOCABULARY.find(v => v.id === id);
                return w ? `<span class="vocab-chip"><span class="arabic">${w.ar}</span></span>` : '';
              }).join('')}
            </div>
            <a href="https://youtube.com/watch?v=${c.youtubeId}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="margin-top:auto">Ver en YouTube ↗</a>
          </div>
        `).join('')}
      </div>
    </div>`;
}
