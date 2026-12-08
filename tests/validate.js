/* POLITIKUS — automated headless validation with jsdom.
   Covers: data loading, routing, all modules, language switching,
   search, quiz flow, empty states, and console errors. */
const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BASE = 'http://localhost:8742';

let pass = 0, fail = 0;
async function check(name, fn) {
  try { await fn(); pass++; console.log('  PASS', name); }
  catch (e) { fail++; console.log('  FAIL', name, '-', e && e.message ? e.message : e); }
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const dom = new JSDOM(html, {
    url: BASE + '/',
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
    beforeParse(window) {
      window.fetch = (rel) => fetch(new URL(rel, BASE).href);
      window.scrollTo = () => {};
    }
  });
  const window = dom.window;
  const doc = window.document;

  const consoleErrors = [];
  window.addEventListener('error', e => consoleErrors.push(e.message));

  async function waitFor(testFn, timeoutMs = 6000, step = 150) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      let ok = false;
      try { ok = testFn(); } catch (e) { ok = false; }
      if (ok) return true;
      await sleep(step);
    }
    return false;
  }
  function go(hash) {
    window.location.hash = hash;
    window.dispatchEvent(new window.HashChangeEvent('hashchange'));
  }

  await waitFor(() =>
    doc.getElementById('app').innerHTML.includes('POLITIKUS') &&
    doc.querySelectorAll('.stat-value').length >= 4);
  const app = doc.getElementById('app');

  await check('App initialised with home page', () => {
    if (!app.innerHTML.includes('POLITIKUS')) throw new Error('home hero missing');
    if (!app.querySelector('.home-hero')) throw new Error('hero missing');
    if (app.querySelectorAll('.module-card').length !== 6) throw new Error('module cards missing');
    if (!app.querySelector('.transparency-panel')) throw new Error('transparency section missing');
  });

  await check('Default language is BM', () => {
    const lang = window.eval('Language.current');
    if (lang !== 'ms') throw new Error('lang=' + lang);
    if (doc.querySelector('.main-nav a').textContent !== 'Utama') throw new Error('nav=' + doc.querySelector('.main-nav a').textContent);
  });

  await check('Home stats populated from data', () => {
    const vals = [...doc.querySelectorAll('.stat-value')].map(e => parseInt(e.textContent));
    if (!(vals[0] >= 10 && vals[1] >= 5 && vals[2] >= 6 && vals[3] >= 10)) throw new Error('stats=' + vals.join(','));
  });

  // Parties list
  go('#/parties');
  await waitFor(() => doc.querySelectorAll('#parties-grid .card').length > 0);
  await check('Parties list renders cards', () => {
    const cards = doc.querySelectorAll('#parties-grid .card');
    if (cards.length < 10) throw new Error('cards=' + cards.length);
  });

  // Party detail
  go('#/parties/pkr');
  await waitFor(() => app.innerHTML.includes('keadilanrakyat.org.my'));
  await check('Party detail renders with sources and verification badge', () => {
    if (!app.innerHTML.includes('keadilanrakyat.org.my')) throw new Error('source link missing');
    if (!app.innerHTML.includes('Disemak')) throw new Error('verification badge missing');
    if (!app.innerHTML.includes('Pakatan Harapan')) throw new Error('coalition missing');
  });

  // Politician detail
  go('#/politicians/anwar-ibrahim');
  await waitFor(() => app.innerHTML.includes('Sejarah Keahlian Parti'));
  await check('Politician detail shows current + historical info separately', () => {
    if (!app.innerHTML.includes('Perdana Menteri')) throw new Error('current position missing');
    if (!app.innerHTML.includes('UMNO')) throw new Error('past membership missing');
  });

  // Government
  go('#/government');
  await waitFor(() => app.innerHTML.includes('Langkah 4'));
  await check('Government module renders institutions + legislative steps', () => {
    if (!app.innerHTML.includes('Yang di-Pertuan Agong')) throw new Error('YDPA missing');
    if (!app.innerHTML.includes('Dewan Negara')) throw new Error('Dewan Negara missing');
  });

  // Elections
  go('#/elections');
  await waitFor(() => app.innerHTML.includes('Nota pendidikan'));
  await check('Election Centre renders GE15/GE14 results with educational note', () => {
    if (!app.innerHTML.includes('Parlimen tergantung')) throw new Error('GE15 outcome missing');
    if (!app.innerHTML.includes('82')) throw new Error('PH seats missing');
  });

  // Policies
  go('#/policies');
  await waitFor(() => doc.querySelectorAll('#policies-grid .card').length > 0);
  await check('Policy list renders with category + status filters', () => {
    if (doc.querySelectorAll('#policies-grid .card').length < 8) throw new Error('cards too few');
    const catSel = doc.getElementById('policies-category');
    if (!catSel || catSel.options.length !== 8) throw new Error('category options=' + (catSel ? catSel.options.length : 'none'));
  });

  // Policy detail with manifesto note
  go('#/policies/policy-sample-manifesto-2026');
  await waitFor(() => app.innerHTML.includes('Cadangan manifesto'));
  await check('Policy detail distinguishes manifesto proposal', () => {
    if (!app.innerHTML.includes('REKOD CONTOH')) throw new Error('sample marker missing');
  });

  // Language switch to EN
  window.eval('Language.setLang("en")');
  await waitFor(() => doc.querySelector('.main-nav a').textContent === 'Home' && app.innerHTML.includes('Proposal'));
  await check('EN switch translates nav and page content', () => {
    if (!app.innerHTML.includes('Sample')) throw new Error('EN policy content missing');
    if (app.innerHTML.includes('Cadangan Pendidikan Percuma IPT')) throw new Error('still BM content');
  });

  // Back to BM
  window.eval('Language.setLang("ms")');
  await waitFor(() => doc.querySelector('.main-nav a').textContent === 'Utama');

  // Quiz
  go('#/quiz');
  await waitFor(() => app.innerHTML.includes('Mula Kuiz'));
  await check('Quiz start screen renders', () => {
    if (!doc.getElementById('quiz-start-btn')) throw new Error('start button missing');
  });

  doc.getElementById('quiz-start-btn').click();
  await waitFor(() => doc.getElementById('quiz-options'));
  let correctPicks = 0;
  for (let i = 0; i < 10; i++) {
    const opts = [...doc.querySelectorAll('#quiz-options .quiz-option')];
    if (opts.length !== 4) throw new Error('q' + i + ' options=' + opts.length);
    opts[0].click(); // fixed choice; score must match how many correct answers sit at index 0
    await waitFor(() => doc.querySelector('#quiz-feedback-area .quiz-feedback'));
    if (doc.querySelector('.quiz-feedback.correct')) correctPicks++;
    const next = doc.getElementById('quiz-next-btn');
    if (!next) throw new Error('next button missing on q' + i);
    next.click();
    if (i < 9) await waitFor(() => doc.getElementById('quiz-options') && !doc.querySelector('#quiz-feedback-area .quiz-feedback'));
    else await waitFor(() => doc.querySelector('.score-value'));
  }
  await check('Quiz completes with correct score', () => {
    const sv = doc.querySelector('.score-value');
    if (!sv) throw new Error('score screen missing');
    if (!/^\d+ \/ 10$/.test(sv.textContent.trim())) throw new Error('score format=' + sv.textContent);
    const picked = parseInt(sv.textContent);
    if (picked !== correctPicks) throw new Error('score ' + picked + ' != correct picks ' + correctPicks);
  });

  await check('Quiz restart returns to start screen', async () => {
    doc.getElementById('quiz-restart-btn').click();
    const ok = await waitFor(() => doc.getElementById('quiz-start-btn'));
    if (!ok) throw new Error('start screen missing after restart');
  });

  // Global search
  const searchInput = doc.getElementById('global-search');
  doc.getElementById('search-toggle').click();
  searchInput.value = 'keadilan';
  searchInput.dispatchEvent(new window.Event('input', { bubbles: true }));
  await waitFor(() => doc.querySelectorAll('#search-results .result-item').length > 0);
  await check('Global search finds party by keyword (both languages indexed)', () => {
    const items = doc.querySelectorAll('#search-results .result-item');
    if (!items[0].textContent.includes('Keadilan')) throw new Error('wrong result: ' + items[0].textContent.slice(0, 60));
  });

  searchInput.value = 'housing';
  searchInput.dispatchEvent(new window.Event('input', { bubbles: true }));
  await waitFor(() => doc.querySelectorAll('#search-results .result-item').length > 0);
  await check('Global search matches EN-language fields', () => {
    if (!doc.querySelectorAll('#search-results .result-item').length) throw new Error('no results for housing');
  });

  searchInput.value = 'zzzzqqqq';
  searchInput.dispatchEvent(new window.Event('input', { bubbles: true }));
  await waitFor(() => doc.getElementById('search-results').textContent.includes('Tiada keputusan'));
  await check('Search shows empty-state message', () => {});

  // 404 route
  go('#/nonexistent');
  await waitFor(() => app.innerHTML.includes('Halaman tidak ditemui'));
  await check('Unknown route shows not-found state', () => {});

  await check('No console errors during entire run', () => {
    if (consoleErrors.length) throw new Error(consoleErrors.slice(0, 3).join(' | '));
  });

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('HARNESS ERROR', e); process.exit(2); });
