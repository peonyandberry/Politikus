/* ============================================================
   POLITIKUS — elections.js
   Election Centre: election types, voting process, SPR role,
   and historical general election results (clearly labelled).
   ============================================================ */

const Elections = {
  async render() {
    let data;
    try { data = await DataLoader.load('elections'); }
    catch (err) { return errorState(err); }

    const stepIcons = ['user-check', 'clipboard-list', 'map-pin', 'check-square'];
    const processSteps = ['elections_step_vote', 'elections_step_roll', 'elections_step_day', 'elections_step_ballot'];

    const resultTable = e => `
      <div class="detail-section">
        <div class="section-header">
          <h3>${tr(e.name)}</h3>
          <div>${verificationBadge(e)}</div>
        </div>
        <ul class="fact-list">
          <li><span class="fact-label">${Language.current === 'ms' ? 'Tarikh' : 'Date'}</span><span>${e.date}</span></li>
          <li><span class="fact-label">${Language.t('elections_turnout')}</span><span>${e.turnout_percent}%</span></li>
          <li><span class="fact-label">${Language.t('elections_seat')}</span><span>${e.seats_contested}</span></li>
        </ul>
        <p style="margin-top:0.8rem"><strong>${Language.t('elections_result')}:</strong> ${tr(e.outcome)}</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>${Language.current === 'ms' ? 'Gabungan / Parti' : 'Coalition / Party'}</th><th>${Language.current === 'ms' ? 'Kerusi' : 'Seats'}</th></tr></thead>
            <tbody>
              ${e.results.map(r => `<tr><td>${r.bloc}</td><td>${r.seats}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <p class="footer-legal" style="margin-top:0.8rem">${Language.t('elections_results_note')}</p>
        <ul class="source-list">
          ${(e.sources || []).map(s => `<li><a href="${s.source_url}" target="_blank" rel="noopener noreferrer">${s.source_name}</a></li>`).join('')}
        </ul>
      </div>`;

    return `
      <div class="page-hero">
        <h1>${Language.t('elections_title')}</h1>
        <p>${Language.t('elections_sub')}</p>
      </div>

      <section class="block">
        <div class="section-header"><h2>${Language.t('elections_types')}</h2></div>
        <div class="card-grid">
          ${(data.election_types || []).map(t => `
            <div class="institution-card">
              <h3><i data-lucide="vote"></i>${tr(t.title)}</h3>
              <p>${tr(t.desc)}</p>
            </div>`).join('')}
        </div>
      </section>

      <section class="block">
        <div class="section-header"><h2>${Language.t('elections_spr')}</h2></div>
        <div class="institution-card">
          <p>${Language.current === 'ms'
            ? 'Suruhanjaya Pilihan Raya (SPR) ialah badan perlembagaan di bawah Perkara 114 yang bertanggungjawab menguruskan pilihan raya: daftar pemilih, penetapan kawasan, pelaksanaan pengundian dan pendidikan pemilih. Laman rasmi: <a href="https://spr.gov.my/" target="_blank" rel="noopener noreferrer">spr.gov.my</a> (termasuk <a href="https://opendata.spr.gov.my/" target="_blank" rel="noopener noreferrer">SPR Open Data</a>).'
            : 'The Election Commission (SPR) is the constitutional body under Article 114 responsible for conducting elections: the electoral roll, constituency boundaries, polling administration and voter education. Official site: <a href="https://spr.gov.my/" target="_blank" rel="noopener noreferrer">spr.gov.my</a> (including <a href="https://opendata.spr.gov.my/" target="_blank" rel="noopener noreferrer">SPR Open Data</a>).'}</p>
        </div>
      </section>

      <section class="block">
        <div class="section-header"><h2>${Language.t('elections_process')}</h2></div>
        <div class="card-grid">
          ${processSteps.map((s, i) => `
            <div class="institution-card">
              <h3><i data-lucide="${stepIcons[i]}"></i>${Language.current === 'ms' ? 'Langkah' : 'Step'} ${i + 1}</h3>
              <p>${Language.t(s)}</p>
            </div>`).join('')}
        </div>
      </section>

      <section class="block">
        <div class="section-header"><h2>${Language.t('elections_results')}</h2></div>
        ${(data.elections || []).map(resultTable).join('')}
      </section>`;
  }
};
