/* ============================================================
   POLITIKUS — government.js
   Government & Parliament: educational explainer with institution
   cards, a structure diagram, and the legislative process steps.
   ============================================================ */

const Government = {
  async render() {
    let institutions;
    try { institutions = await DataLoader.load('institutions'); }
    catch (err) { return errorState(err); }

    const byCat = cat => institutions.filter(i => i.category === cat);
    const variants = ['', 'i-red', 'i-yellow'];
    const card = (i, idx) => `
      <div class="institution-card ${variants[idx % 3]}">
        <h3><i data-lucide="landmark"></i>${tr(i.title)}</h3>
        <p><strong>${tr(i.short_desc)}</strong></p>
        <p>${tr(i.description)}</p>
        <ul class="fact-list">
          ${(i.facts || []).map(f => `<li><span class="fact-label">${tr(f.label)}</span><span>${tr(f.value)}</span></li>`).join('')}
        </ul>
        <div style="margin-top:0.6rem">${verificationBadge(i)} ${i.last_verified ? `<span class="card-meta" style="margin-left:0.4rem">${Language.t('last_verified')}: ${i.last_verified}</span>` : ''}</div>
      </div>`;

    const legislativeSteps = ['gov_leg_step1', 'gov_leg_step2', 'gov_leg_step3', 'gov_leg_step4'];
    const govFlow = `
      <div class="gov-flow">
        <div class="flow-node"><strong>${Language.t('nav_government')}</strong><span>${Language.current === 'ms' ? 'Persekutuan & Negeri' : 'Federal & State'}</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>${Language.current === 'ms' ? 'Rakyat' : 'The People'}</strong><span>${Language.current === 'ms' ? 'Pilihan raya setiap 5 tahun' : 'Elections every 5 years'}</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>${Language.current === 'ms' ? 'Parlimen (DR + DN)' : 'Parliament (DR + DN)'}</strong><span>${Language.current === 'ms' ? 'Menggubal undang-undang & bajet' : 'Legislation & budget'}</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>${Language.current === 'ms' ? 'Kabinet' : 'Cabinet'}</strong><span>${Language.current === 'ms' ? 'Melaksanakan dasar' : 'Executes policy'}</span></div>
      </div>`;

    return `
      <div class="page-hero">
        <h1>${Language.t('gov_title')}</h1>
        <p>${Language.t('gov_sub')}</p>
      </div>

      <section class="block">
        <div class="section-header"><h2>${Language.t('gov_how_it_works')}</h2></div>
        ${govFlow}
        <div class="detail-section">
          <p>${Language.current === 'ms'
            ? 'Malaysia menngamalkan sistem Raja Berperlembagaan dan demokrasi berparlimen mengikut model Westminster. Kuasa dibahagikan antara kerajaan persekutuan dan 13 negeri serta 3 wilayah persekutuan. Rakyat memilih wakil dalam pilihan raya umum (Dewan Rakyat) dan pilihan raya negeri (DUN); kerajaan dibentuk oleh gabungan yang menguasai majoriti kerusi.'
            : 'Malaysia practises constitutional monarchy and parliamentary democracy on the Westminster model. Power is shared between the federal government and 13 states plus 3 federal territories. Citizens elect representatives in general elections (Dewan Rakyat) and state elections (DUN); government is formed by the coalition that wins a majority of seats.'}</p>
        </div>
      </section>

      <section class="block">
        <div class="section-header"><h2>${Language.t('gov_institutions')}</h2></div>
        <div class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">
          ${byCat('Federal').map((c,i)=>card(c,i)).join('')}
        </div>
      </section>

      <section class="block">
        <div class="section-header"><h2>${Language.current === 'ms' ? 'Parlimen: Dewan Rakyat & Dewan Negara' : 'Parliament: Dewan Rakyat & Dewan Negara'}</h2></div>
        <div class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">
          ${byCat('Parliament').map((c,i)=>card(c,i)).join('')}
        </div>
      </section>

      <section class="block">
        <div class="section-header"><h2>${Language.current === 'ms' ? 'Kerajaan Negeri' : 'State Government'}</h2></div>
        ${byCat('State').map((c,i)=>card(c,i)).join('')}
      </section>

      <section class="block">
        <div class="section-header"><h2>${Language.t('gov_legislative_function')}</h2></div>
        <div class="card-grid">
          ${legislativeSteps.map((s, i) => `
            <div class="institution-card">
              <h3><i data-lucide="chevrons-right"></i>${Language.current === 'ms' ? 'Langkah' : 'Step'} ${i + 1}</h3>
              <p>${Language.t(s)}</p>
            </div>`).join('')}
        </div>
      </section>`;
  }
};
