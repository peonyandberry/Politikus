/* ============================================================
   POLITIKUS — parties.js
   Party Directory: list with search + coalition filter, detail view.
   ============================================================ */

const Parties = {
  state: { query: '', coalition: 'all' },

  async renderList() {
    let parties;
    try { parties = await DataLoader.load('parties'); }
    catch (err) { return errorState(err); }
    if (!parties.length) return emptyState('no_results', 'no_results_hint');

    const coalitions = [...new Set(parties.map(p => p.coalition).filter(Boolean))];

    const applyFilter = () => {
      const q = this.state.query.trim().toLowerCase();
      const list = parties.filter(p => {
        const matchQ = !q || (tr(p.name) + ' ' + p.abbreviation + ' ' + tr(p.short_desc)).toLowerCase().includes(q);
        const matchC = this.state.coalition === 'all' || (p.coalition || '').includes(this.state.coalition);
        return matchQ && matchC;
      });
      document.getElementById('parties-grid').innerHTML = list.length
        ? list.map(p => this.card(p)).join('')
        : emptyState('no_results', 'no_results_hint');
      refreshIcons();
    };

    // Render shell with controls, then bind events.
    setTimeout(() => {
      const searchEl = document.getElementById('parties-search');
      if (searchEl) {
        searchEl.value = this.state.query;
        searchEl.addEventListener('input', e => { this.state.query = e.target.value; applyFilter(); });
      }
      const selEl = document.getElementById('parties-coalition');
      if (selEl) {
        selEl.value = this.state.coalition;
        selEl.addEventListener('change', e => { this.state.coalition = e.target.value; applyFilter(); });
      }
      applyFilter();
    }, 0);

    return `
      <div class="page-hero">
        <h1>${Language.t('parties_title')}</h1>
        <p>${Language.t('parties_sub')}</p>
      </div>

      <section class="block">
        <div class="toolbar">
          <input type="search" id="parties-search" placeholder="${Language.t('parties_search')}"
                 aria-label="${Language.t('parties_search')}">
          <select id="parties-coalition" aria-label="${Language.t('parties_filter_coalition')}">
            <option value="all">${Language.t('filter_all')}</option>
            ${coalitions.map(c => `<option value="${c.replace(/"/g, '&quot;')}">${c}</option>`).join('')}
          </select>
          <span class="card-meta" id="parties-count"></span>
        </div>
        <div class="card-grid" id="parties-grid">${loadingState()}</div>
      </section>`;
  },

  card(p) {
    return `
      <div class="card">
        <div class="detail-header" style="margin:0;align-items:center">
          ${partyLogoPlate(p)}
          <div>
            <h3>${tr(p.name)}</h3>
            <span class="card-meta">${p.founded_year ? Language.t('parties_founded') + ': ' + p.founded_year : ''}</span>
          </div>
        </div>
        <p class="card-desc">${tr(p.short_desc)}</p>
        <div class="card-footer">
          ${verificationBadge(p)}
          ${p.is_coalition ? '<span class="badge badge-accent">Coalition</span>' : ''}
          <a class="card-link" href="#/parties/${p.id}">${Language.t('read_more')} <i data-lucide="arrow-right"></i></a>
        </div>
      </div>`;
  },

  async renderDetail(id) {
    let parties;
    try { parties = await DataLoader.load('parties'); }
    catch (err) { return errorState(err); }
    const p = parties.find(x => x.id === id);
    if (!p) { App.renderNotFound(); return ''; }

    const leaderName = p.leader && p.leader.name ? p.leader.name : '—';
    const facts = [
      p.founded_year && { label: Language.t('parties_founded'), value: p.founded_year },
      p.coalition && { label: Language.t('parties_coalition'), value: p.coalition },
      p.leader && { label: Language.t('parties_leader'), value: `${leaderName}${p.leader.position ? ' — ' + p.leader.position : ''}` },
      p.website && { label: Language.t('parties_website'), value: `<a href="${p.website}" target="_blank" rel="noopener noreferrer">${p.website}</a>` }
    ].filter(Boolean);

    return `
      <p class="breadcrumb"><a href="#/parties">${Language.t('back_to')} ${Language.t('parties_title')}</a></p>
      <div class="detail-header">
        ${partyLogoPlate(p, 'large')}
        <div>
          <h1 style="font-size:1.8rem">${tr(p.name)}</h1>
          <p style="margin:0">${tr(p.short_desc)}</p>
          <div style="margin-top:0.5rem">${verificationBadge(p)} ${p.last_verified ? `<span class="card-meta">${Language.t('last_verified')}: ${p.last_verified}</span>` : ''}</div>
        </div>
      </div>

      <div class="detail-section">
        <h3>${Language.t('parties_background')}</h3>
        <p>${tr(p.description)}</p>
        ${p.current_status_note ? `<p style="font-size:0.85rem;color:var(--color-text-muted)"><strong>Nota / Note:</strong> ${p.current_status_note}</p>` : ''}
      </div>

      <div class="detail-section">
        <h3>${Language.t('parties_leadership')}</h3>
        <ul class="fact-list">
          ${facts.map(f => `<li><span class="fact-label">${f.label}</span><span>${f.value}</span></li>`).join('')}
        </ul>
      </div>

      ${sourcesList(p)}`;
  }
};
