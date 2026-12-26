/* =========================================================
   STATE & STORAGE
   ========================================================= */
const STORAGE_KEY = 'belajarYuk_best_v1';

let bestScores = {};
try {
  bestScores = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
} catch (e) {
  bestScores = {};
}

let currentSubject = null;
let currentQuestion = 0;
let score = 0;
let answered = false;

/* =========================================================
   SCREEN NAVIGATION
   ========================================================= */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* =========================================================
   HOME SCREEN
   ========================================================= */
function renderHome() {
  const home = document.getElementById('screen-home');
  home.innerHTML = `
    <header>
      <h1>🎓 Belajar Yuk</h1>
      <p>Latihan Soal Kelas 4 SD</p>
    </header>
    <div class="container">
      <div class="section-title">📚 Pilih Mata Pelajaran</div>
      <div class="subject-grid">
        ${subjects.map(s => {
          const best = bestScores[s.id];
          return `
            <button class="subject-card" style="background:${s.gradient}" onclick="startQuiz('${s.id}')">
              ${best !== undefined ? `<div class="best-badge">⭐ ${best}/${s.questions.length}</div>` : ''}
              <div class="subject-icon">${s.icon}</div>
              <div>
                <div class="subject-name">${s.name}</div>
                <div class="subject-meta">${s.questions.length} soal</div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
      <div class="footer-note">Semangat belajar! 💪</div>
    </div>
  `;
}

/* =========================================================
   QUIZ SCREEN
   ========================================================= */
function renderQuiz() {
  const subj = currentSubject;
  const q = subj.questions[currentQuestion];
  const progress = (currentQuestion / subj.questions.length) * 100;
  const quiz = document.getElementById('screen-quiz');

  quiz.innerHTML = `
    <header style="background:${subj.gradient}">
      <button class="back-btn" onclick="goHome()" aria-label="Kembali">←</button>
      <h1>${subj.icon} ${subj.name}</h1>
      <p>Soal ${currentQuestion + 1} dari ${subj.questions.length}</p>
    </header>
    <div class="container">
      <div class="progress-bar">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
      <div class="question-card">
        <div class="question-text">${q.q}</div>
      </div>
      <div class="options">
        ${q.options.map((opt, i) => `
          <button class="option-btn" onclick="selectAnswer(${i})">
            <span class="option-letter">${String.fromCharCode(65 + i)}</span>
            <span class="option-text">${opt}</span>
          </button>
        `).join('')}
      </div>
      <div id="feedback"></div>
    </div>
  `;
  answered = false;
}

/* =========================================================
   ANSWER HANDLING
   ========================================================= */
function selectAnswer(index) {
  if (answered) return;
  answered = true;

  const q = currentSubject.questions[currentQuestion];
  const isCorrect = index === q.answer;
  if (isCorrect) score++;

  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    if (i === index && !isCorrect) btn.classList.add('wrong');
  });

  const feedback = document.getElementById('feedback');
  feedback.innerHTML = `
    <div class="feedback-box ${isCorrect ? '' : 'wrong'}">
      <div class="feedback-title">${isCorrect ? '✅ Benar!' : '❌ Salah'}</div>
      <div class="feedback-explain">${q.explain}</div>
    </div>
    <button class="btn-primary" onclick="nextQuestion()">
      ${currentQuestion === currentSubject.questions.length - 1 ? 'Lihat Hasil 🏁' : 'Soal Berikutnya →'}
    </button>
  `;
  feedback.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

function nextQuestion() {
  if (currentQuestion < currentSubject.questions.length - 1) {
    currentQuestion++;
    renderQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    showResult();
  }
}

/* =========================================================
   RESULT SCREEN
   ========================================================= */
function showResult() {
  const total = currentSubject.questions.length;
  const percent = Math.round((score / total) * 100);

  let emoji, message;
  if (percent >= 90)      { emoji = '🏆'; message = 'Luar Biasa!'; }
  else if (percent >= 70) { emoji = '🎉'; message = 'Bagus Sekali!'; }
  else if (percent >= 50) { emoji = '👍'; message = 'Lumayan!'; }
  else                    { emoji = '💪'; message = 'Jangan Menyerah!'; }

  // Simpan skor terbaik
  const prev = bestScores[currentSubject.id];
  let isNewBest = false;
  if (prev === undefined || score > prev) {
    bestScores[currentSubject.id] = score;
    isNewBest = prev !== undefined;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bestScores));
    } catch (e) {}
  }

  const result = document.getElementById('screen-result');
  result.innerHTML = `
    <div class="result-container">
      <div class="result-emoji">${emoji}</div>
      <div class="result-title">${message}</div>
      <div class="result-subtitle">${currentSubject.name}</div>
      <div class="score-circle">
        <div class="score-value">${score}/${total}</div>
        <div class="score-percent">${percent}%</div>
      </div>
      ${isNewBest ? '<div class="new-best">🎊 Rekor Baru!</div>' : ''}
      <div class="result-actions">
        <button class="btn-primary" onclick="retryQuiz()">🔄 Coba Lagi</button>
        <button class="btn-secondary" onclick="goHome()">🏠 Kembali ke Beranda</button>
      </div>
    </div>
  `;
}

/* =========================================================
   ACTIONS
   ========================================================= */
function startQuiz(subjectId) {
  currentSubject = subjects.find(s => s.id === subjectId);
  currentQuestion = 0;
  score = 0;
  renderQuiz();
  showScreen('screen-quiz');
}

function goHome() {
  renderHome();
  showScreen('screen-home');
}

function retryQuiz() {
  currentQuestion = 0;
  score = 0;
  renderQuiz();
  showScreen('screen-quiz');
}

/* =========================================================
   INIT
   ========================================================= */
renderHome();
showScreen('screen-home');