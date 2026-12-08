/* ============================================================
   POLITIKUS — policies.js
   Policy Explorer: list with search + category + status filters,
   detail view. Manifesto proposals are clearly distinguished
   from implemented government policy.
   ============================================================ */

const Policies = {
  state: { query: '', category: 'all', status: 'all' },

  categories: ['education', 'economy', 'healthcare', 'tech', 'housing', 'transport', 'environment'],
  statuses: ['implemented', 'ongoing', 'proposed', 'manifesto'],

  async renderList() {
    let policies;
    try { policies = await DataLoader.load('policies'); }
    catch (err) { return errorState(err); }

    const applyFilter = () => {
      const q = this.state.query.trim().toLowerCase();
      const list = policies.filter(p => {
        const matchQ = !q || (tr(p.title) + ' ' + tr(p.short_desc) + ' ' + (p.proposer || '')).toLowerCase().includes(q);
        const matchC = this.state.category === 'all' || p.category === this.state.category;
        const matchS = this.state.status === 'all' || p.status === this.state.status;
        return matchQ && matchC && matchS;
      });
      document.getElementById('policies-grid').innerHTML = list.length
        ? list.map(p => this.card(p)).join('')
        : emptyState('no_results', 'no_results_hint');
      const countEl = document.getElementById('policies-count');
      if (countEl) countEl.textContent = `${list.length} ${Language.t('policies_count')}`;
      refreshIcons();
    };

    setTimeout(() => {
      const searchEl = document.getElementById('policies-search');
      if (searchEl) {
        searchEl.value = this.state.query;
        searchEl.addEventListener('input', e => { this.state.query = e.target.value; applyFilter(); });
      }
      ['category', 'status'].forEach(key => {
        const el = document.getElementById('policies-' + key);
        if (el) {
          el.value = this.state[key];
          el.addEventListener('change', e => { this.state[key] = e.target.value; applyFilter(); });
        }
      });
      applyFilter();
    }, 0);

    return `
      <div class="page-hero">
        <h1>${Language.t('policies_title')}</h1>
        <p>${Language.t('policies_sub')}</p>
      </div>

      <section class="block">
        <div class="toolbar">
          <input type="search" id="policies-search" placeholder="${Language.t('policies_search')}"
                 aria-label="${Language.t('policies_search')}">
          <select id="policies-category" aria-label="${Language.t('policies_filter_category')}">
            <option value="all">${Language.t('policies_filter_category')}: ${Language.t('filter_all')}</option>
            ${this.categories.map(c => `<option value="${c}">${Language.t('cat_' + c)}</option>`).join('')}
          </select>
          <select id="policies-status" aria-label="${Language.t('policies_filter_status')}">
            <option value="all">${Language.t('policies_filter_status')}: ${Language.t('filter_all')}</option>
            ${this.statuses.map(s => `<option value="${s}">${Language.t('status_' + s)}</option>`).join('')}
          </select>
          <span class="card-meta" id="policies-count"></span>
        </div>
        <div class="card-grid" id="policies-grid">${loadingState()}</div>
      </section>`;
  },

  card(p) {
    return `
      <div class="card">
        <div class="card-footer" style="margin:0;padding:0">
          <span class="badge badge-neutral">${Language.t('cat_' + p.category)}</span>
          <span class="badge badge-accent">${Language.t('status_' + p.status)}</span>
        </div>
        <h3>${tr(p.title)}</h3>
        <p class="card-desc">${tr(p.short_desc)}</p>
        <div class="card-footer">
          ${verificationBadge(p)}
          <a class="card-link" href="#/policies/${p.id}">${Language.t('read_more')} <i data-lucide="arrow-right"></i></a>
        </div>
      </div>`;
  },

  async renderDetail(id) {
    let policies;
    try { policies = await DataLoader.load('policies'); }
    catch (err) { return errorState(err); }
    const p = policies.find(x => x.id === id);
    if (!p) { App.renderNotFound(); return ''; }

    const facts = [
      p.category && { label: Language.t('policies_filter_category'), value: Language.t('cat_' + p.category) },
      p.proposer && { label: Language.t('policies_institution'), value: p.proposer },
      p.published_date && { label: Language.t('policies_published'), value: p.published_date },
      p.status && { label: Language.t('policies_status'), value: Language.t('status_' + p.status) }
    ].filter(Boolean);

    const statusNote = p.status === 'manifesto'
      ? `<div class="detail-section" style="border-left:4px solid var(--color-warning)">
           <p style="margin:0;font-size:0.9rem"><strong>${Language.t('status_manifesto')}:</strong> ${Language.current === 'ms'
             ? 'Ini adalah CADANGAN parti/organisasi — bukan dasar kerajaan yang sedang dilaksanakan. Cadangan boleh berubah dan tidak semestinya menjadi polisi.'
             : 'This is a PROPOSAL by a party/organisation — not an implemented government policy. Proposals may change and may never become policy.'}</p>
         </div>`
      : '';

    return `
      <p class="breadcrumb"><a href="#/policies">${Language.t('back_to')} ${Language.t('policies_title')}</a></p>
      <div class="detail-header">
        <div>
          <h1 style="font-size:1.6rem">${tr(p.title)}</h1>
          <p style="margin:0">${tr(p.short_desc)}</p>
          <div style="margin-top:0.5rem">${verificationBadge(p)} <span class="badge badge-accent" style="margin-left:0.4rem">${Language.t('status_' + p.status)}</span></div>
        </div>
      </div>

      ${statusNote}

      <div class="detail-section">
        <h3>${Language.current === 'ms' ? 'Tentang Dasar Ini' : 'About This Policy'}</h3>
        <p>${tr(p.description)}</p>
        <ul class="fact-list">
          ${facts.map(f => `<li><span class="fact-label">${f.label}</span><span>${f.value}</span></li>`).join('')}
        </ul>
      </div>

      ${sourcesList(p)}`;
  }
};
