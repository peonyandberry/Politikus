/* ============================================================
   POLITIKUS — politicians.js
   Politician Directory: list with search + state filter, detail view
   with membership history from memberships.json.
   ============================================================ */

const Politicians = {
  state: { query: '', stateFilter: 'all' },

  async renderList() {
    let politicians, memberships;
    try {
      [politicians, memberships] = await Promise.all([
      DataLoader.load('politicians'),
        DataLoader.load('memberships')
      ]);
    } catch (err) { return errorState(err); }
    const states = [...new Set(politicians.map(p => p.current && p.current.state).filter(Boolean))];

    const applyFilter = () => {
      const q = this.state.query.trim().toLowerCase();
      const list = politicians.filter(p => {
        const matchQ = !q || (p.full_name + ' ' + tr(p.short_desc) + ' ' + tr(p.current.position || '')).toLowerCase().includes(q);
        const matchS = this.state.stateFilter === 'all' || (p.current && p.current.state === this.state.stateFilter);
        return matchQ && matchS;
      });
      document.getElementById('politicians-grid').innerHTML = list.length
        ? list.map(p => this.card(p, memberships)).join('')
        : emptyState('no_results', 'no_results_hint');
      const countEl = document.getElementById('politicians-count');
      if (countEl) countEl.textContent = `${list.length} ${Language.t('politicians_count')}`;
      refreshIcons();
    };

    setTimeout(() => {
      const searchEl = document.getElementById('politicians-search');
      if (searchEl) {
        searchEl.value = this.state.query;
        searchEl.addEventListener('input', e => { this.state.query = e.target.value; applyFilter(); });
      }
      const selEl = document.getElementById('politicians-state');
      if (selEl) {
        selEl.value = this.state.stateFilter;
        selEl.addEventListener('change', e => { this.state.stateFilter = e.target.value; applyFilter(); });
      }
      applyFilter();
    }, 0);

    return `
      <div class="page-hero">
        <h1>${Language.t('politicians_title')}</h1>
        <p>${Language.t('politicians_sub')}</p>
      </div>

      <section class="block">
        <div class="toolbar">
          <input type="search" id="politicians-search" placeholder="${Language.t('politicians_search')}"
                 aria-label="${Language.t('politicians_search')}">
          <select id="politicians-state" aria-label="${Language.t('politicians_filter_state')}">
            <option value="all">${Language.t('filter_all')}</option>
            ${states.map(s => `<option value="${s}">${s}</option>`).join('')}
          </select>
          <span class="card-meta" id="politicians-count"></span>
        </div>
        <div class="card-grid" id="politicians-grid">${loadingState()}</div>
      </section>`;
  },

  card(p, memberships) {
    const m = (memberships || []).find(x => x.politician_id === p.id);
    const partyLabel = p.current && p.current.party_name ? p.current.party_name : '—';
    return `
      <div class="card">
        <div style="display:flex;gap:1rem;align-items:flex-start">
          ${politicianPhotoFrame(p)}
          <div>
            <h3>${p.full_name}</h3>
            <p class="card-desc">${tr(p.short_desc)}</p>
          </div>
        </div>
        <div class="card-footer">
          <span class="badge badge-accent">${Language.t(p.current.position_key || 'role_mp')}</span>
          ${verificationBadge(p)}
          ${m && m.history && m.history.length > 1 ? `<span class="card-meta">${m.history.length} ${Language.current === 'ms' ? 'parti dahulu/kini' : 'parties (past/current)'}</span>` : ''}
          <a class="card-link" href="#/politicians/${p.id}">${Language.t('read_more')} <i data-lucide="arrow-right"></i></a>
        </div>
      </div>`;
  },

  async renderDetail(id) {
    let politicians, memberships;
    try {
      [politicians, memberships] = await Promise.all([
        DataLoader.load('politicians'),
        DataLoader.load('memberships')
      ]);
    } catch (err) { return errorState(err); }
    const p = politicians.find(x => x.id === id);
    if (!p) { App.renderNotFound(); return ''; }
    const m = (memberships || []).find(x => x.politician_id === id);

    const cur = p.current || {};
    const currentFacts = [
      cur.position && { label: Language.t('politicians_current_position'), value: tr(cur.position) },
      cur.party_name && { label: Language.t('politicians_party'), value: cur.party_id ? `<a href="#/parties/${cur.party_id}">${cur.party_name}</a>` : cur.party_name },
      cur.constituency && { label: Language.t('politicians_constituency'), value: cur.constituency },
      cur.state && { label: Language.t('politicians_filter_state'), value: cur.state }
    ].filter(Boolean);

    const historyHtml = m ? `
      <div class="detail-section">
        <h3>${Language.t('politicians_party_history')}</h3>
        <ul class="fact-list">
          ${(m.history || []).map(h => `<li><span class="fact-label">${h.period}</span><span>${h.party_name} — ${h.role}</span></li>`).join('')}
        </ul>
        ${(m.previous_positions || []).length ? `
        <h3 style="margin-top:1.2rem">${Language.t('politicians_previous_roles')}</h3>
        <ul class="fact-list">
          ${m.previous_positions.map(r => `<li><span class="fact-label">${r.period}</span><span>${tr(r.position)}</span></li>`).join('')}
        </ul>` : ''}
      </div>` : '';

    return `
      <p class="breadcrumb"><a href="#/politicians">${Language.t('back_to')} ${Language.t('politicians_title')}</a></p>
      <div class="detail-header">
        ${politicianPhotoFrame(p, 'large')}
        <div>
          <h1 style="font-size:1.8rem">${p.full_name}</h1>
          <p style="margin:0">${tr(p.short_desc)}</p>
          <div style="margin-top:0.5rem">
            ${verificationBadge(p)}
            ${p.last_verified ? `<span class="card-meta" style="margin-left:0.5rem">${Language.t('last_verified')}: ${p.last_verified}</span>` : ''}
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3>${Language.t('politicians_current_position')}</h3>
        <ul class="fact-list">
          ${currentFacts.map(f => `<li><span class="fact-label">${f.label}</span><span>${f.value}</span></li>`).join('')}
        </ul>
      </div>

      <div class="detail-section">
        <h3>${Language.t('politicians_biography')}</h3>
        <p>${tr(p.biography)}</p>
      </div>

      ${historyHtml}
      ${sourcesList(p)}`;
  }
};
