/* ============================================================
   POLITIKUS — quiz.js
   Political knowledge quiz: multiple choice, instant feedback,
   score, progress bar, restart. Bilingual (BM/EN).
   ============================================================ */

const Quiz = {
  // Quiz state lives here so it survives re-renders during a run.
  run: null, // { order, current, score, answered }

  async render() {
    let data;
    try { data = await DataLoader.load('quiz'); }
    catch (err) { return errorState(err); }

    // Fresh landing: start screen, in-progress question, or score screen.
    if (this.run) {
      if (this.run.finished) return this.renderScore(data);
      if (this.run.current < this.run.order.length) return this.renderQuestion(data);
      this.run = null;
    }
    return this.renderStart(data);
  },

  renderStart(data) {
    const count = (data.questions || []).length;
    return `
      <div class="page-hero">
        <h1>${Language.t('quiz_title')}</h1>
        <p>${Language.t('quiz_sub')}</p>
      </div>
      <div class="quiz-container">
        <p><strong>${tr(data.meta && data.meta.note)}</strong></p>
        <p class="card-meta">${count} ${Language.current === 'ms' ? 'soalan aneka pilihan' : 'multiple-choice questions'}</p>
        <button class="btn" id="quiz-start-btn" style="margin-top:0.5rem">
          <i data-lucide="play"></i>${Language.t('quiz_start')}
        </button>
      </div>`;
  },

  bindStart(data) {
    const btn = document.getElementById('quiz-start-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const order = (data.questions || []).map((_, i) => i);
      // shuffle question order for replay value
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      this.run = { order, current: 0, score: 0, answered: false, lastCorrect: null };
      App.rerender();
    });
  },

  renderQuestion(data) {
    const run = this.run;
    const q = data.questions[run.order[run.current]];
    const opts = q.options[Language.current] || q.options.ms;
    const total = run.order.length;
    const pct = Math.round((run.current / total) * 100);

    return `
      <div class="page-hero">
        <h1>${Language.t('quiz_title')}</h1>
      </div>
      <div class="quiz-container">
        <p class="quiz-progress-label">${Language.t('quiz_question_of')} ${run.current + 1} ${Language.t('quiz_of')} ${total}</p>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <h2 style="font-size:1.2rem">${tr(q.question)}</h2>
        <div id="quiz-options">
          ${opts.map((opt, i) => `
            <button class="quiz-option" data-index="${i}">${opt}</button>`).join('')}
        </div>
        <div id="quiz-feedback-area"></div>
      </div>`;
  },

  bindQuestion(data) {
    const run = this.run;
    if (!run) return;
    const q = data.questions[run.order[run.current]];
    const opts = q.options[Language.current] || q.options.ms;
    const container = document.getElementById('quiz-options');
    if (!container) return;

    container.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        if (run.answered) return;
        run.answered = true;
        const chosen = parseInt(btn.dataset.index, 10);
        const correct = chosen === q.answer_index;
        if (correct) run.score++;

        container.querySelectorAll('.quiz-option').forEach((b, i) => {
          b.disabled = true;
          if (i === q.answer_index) b.classList.add('correct');
          else if (i === chosen) b.classList.add('incorrect');
        });

        const feedback = document.getElementById('quiz-feedback-area');
        const last = run.current === run.order.length - 1;
        feedback.innerHTML = `
          <div class="quiz-feedback ${correct ? 'correct' : 'incorrect'}">
            <strong>${correct ? Language.t('quiz_correct') : Language.t('quiz_incorrect')}</strong>
            ${!correct ? `<br>${Language.t('quiz_correct_answer_was')} <strong>${opts[q.answer_index]}</strong>` : ''}
            <br>${tr(q.explanation)}
          </div>
          <button class="btn" id="quiz-next-btn">${last ? Language.t('quiz_finish') : Language.t('quiz_next')}
            <i data-lucide="arrow-right"></i></button>`;
        refreshIcons();

        document.getElementById('quiz-next-btn').addEventListener('click', () => {
          run.current++;
          run.answered = false;
          if (run.current >= run.order.length) run.finished = true;
          App.rerender();
        });
      });
    });
  },

  renderScore(data) {
    const run = this.run;
    const total = run ? run.order.length : (data.questions || []).length;
    const score = run ? run.score : 0;
    const ratio = total ? score / total : 0;
    const msg = ratio >= 0.8 ? 'quiz_score_msg_high' : ratio >= 0.5 ? 'quiz_score_msg_mid' : 'quiz_score_msg_low';
    return `
      <div class="page-hero">
        <h1>${Language.t('quiz_title')}</h1>
      </div>
      <div class="quiz-container">
        <div class="quiz-score">
          <p class="card-meta">${Language.t('quiz_your_score')}</p>
          <div class="score-value">${score} / ${total}</div>
          <p>${Language.t(msg)}</p>
          <button class="btn" id="quiz-restart-btn" style="margin-top:0.5rem">
            <i data-lucide="rotate-ccw"></i>${Language.t('quiz_restart')}
          </button>
        </div>
      </div>`;
  },

  bindScore() {
    const btn = document.getElementById('quiz-restart-btn');
    if (btn) btn.addEventListener('click', () => { this.run = null; App.rerender(); });
  },

  // Hook used by App after rendering the quiz route, so start/next/restart
  // buttons work across re-renders.
  afterRender() {
    DataLoader.load('quiz').then(data => {
      if (!this.run) this.bindStart(data);
      else if (!this.run.finished) this.bindQuestion(data);
      else this.bindScore();
    }).catch(err => console.error('[POLITIKUS] Quiz data unavailable:', err));
  }
};

// Wrap Quiz.render so App.runRender's generic flow also triggers binding.
const _quizRender = Quiz.render.bind(Quiz);
Quiz.render = async function () {
  const html = await _quizRender();
  setTimeout(() => Quiz.afterRender(), 0);
  return html;
};
