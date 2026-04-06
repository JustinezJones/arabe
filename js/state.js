const STATE_KEY = 'arabe_state';

const DEFAULT_STATE = {
  phase: 1,
  dayStart: null,
  streak: 0,
  lastStudyDate: null,
  lettersLearned: [],
  wordsMastered: [],
  currentFamilyIndex: 0,
  currentLetterIndex: 0,
  flashcards: {},
  lessonsCompleted: [],
  sessionLog: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
  } catch { return { ...DEFAULT_STATE }; }
}

function saveState(state) {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Arabe: could not save state', e);
  }
}

function updateState(patch) {
  const s = loadState();
  const next = { ...s, ...patch };
  saveState(next);
  return next;
}

function checkStreak() {
  const s = loadState();
  const today = new Date().toDateString();
  const last = s.lastStudyDate;
  if (last === today) return s;
  const prev = new Date();
  prev.setDate(prev.getDate() - 1);
  const yesterday = prev.toDateString();
  const streak = last === yesterday ? s.streak + 1 : 1;
  if (!s.dayStart) return updateState({ streak, lastStudyDate: today, dayStart: new Date().toISOString() });
  return updateState({ streak, lastStudyDate: today });
}
