/* ============================================================
   POLITIKUS — search.js
   Global search across parties, politicians, institutions, policies.
   Case-insensitive; searches both BM and English fields.
   ============================================================ */

const GlobalSearch = {
  index: { parties: [], politicians: [], institutions: [], policies: [] },
  activeType: 'all',
  debounceTimer: null,

  setIndex(data) {
    this.index = {
      parties: data.parties || [],
      politicians: data.politicians || [],
      institutions: data.institutions || [],
      policies: data.policies || []
    };
    this.renderFilters();
  },

  init() {
    const input = document.getElementById('global-search');
    const resultsEl = document.getElementById('search-results');
    input.addEventListener('input', () => {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = setTimeout(() => this.search(input.value), 200);
    });
    this.renderFilters();
    resultsEl.innerHTML = '';
  },

  renderFilters() {
    const wrap = document.getElementById('search-filters');
    if (!wrap) return;
    const types = ['all', 'parties', 'politicians', 'institutions', 'policies'];
    wrap.innerHTML = types.map(type => {
      const label = type === 'all' ? Language.t('search_all')
        : Language.t('nav_' + (type === 'parties' ? 'parties' : type === 'politicians' ? 'politicians' : type === 'institutions' ? 'government' : 'policies'));
      return `<button class="chip ${this.activeType === type ? 'active' : ''}" data-type="${type}">${label}</button>`;
    }).join('');
    wrap.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        this.activeType = chip.dataset.type;
        this.renderFilters();
        this.search(document.getElementById('global-search').value);
      });
    });
  },

  /** Normalise a record's searchable text across both languages. */
  searchableText(record) {
    const parts = [];
    const collect = v => {
      if (v == null) return;
      if (typeof v === 'string') parts.push(v);
      else if (typeof v === 'object') { if (v.ms) parts.push(v.ms); if (v.en) parts.push(v.en); }
    };
    ['name', 'full_name', 'abbreviation', 'title', 'category', 'coalition',
     'position', 'description', 'short_desc'].forEach(k => collect(record[k]));
    return parts.join(' ').toLowerCase();
  },

  search(query) {
    const resultsEl = document.getElementById('search-results');
    const q = (query || '').trim().toLowerCase();
    if (q.length < 2) { resultsEl.innerHTML = ''; return; }

    const typeMap = {
      parties: { key: 'parties', route: '/parties/', labelKey: 'nav_parties' },
      politicians: { key: 'politicians', route: '/politicians/', labelKey: 'nav_politicians' },
      institutions: { key: 'institutions', route: '/government', labelKey: 'nav_government' },
      policies: { key: 'policies', route: '/policies/', labelKey: 'nav_policies' }
    };

    const types = this.activeType === 'all' ? Object.keys(typeMap) : [this.activeType];
    const results = [];
    for (const type of types) {
      const cfg = typeMap[type];
      (this.index[cfg.key] || []).forEach(item => {
        const text = this.searchableText(item);
        if (text.includes(q)) {
          const name = item.name || item.full_name || tr(item.title) || '';
          results.push({ type: cfg.labelKey, name, route: cfg.route + (item.id || ''), desc: tr(item.short_desc || item.description) || '' });
        }
      });
    }

    if (!results.length) {
      resultsEl.innerHTML = `<div style="color:#9aa7b8;font-size:0.9rem;padding:0.5rem">
        ${Language.t('no_results')} ${Language.t('no_results_hint')}</div>`;
      return;
    }

    resultsEl.innerHTML = results.slice(0, 12).map(r => `
      <a class="result-item" href="#${r.route}">
        <span class="result-type">${Language.t(r.type)}</span>
        <strong>${r.name}</strong>
        ${r.desc ? `<div style="font-size:0.82rem;color:#b9c4d2">${r.desc.slice(0, 90)}</div>` : ''}
      </a>`).join('');
  }
};

document.addEventListener('DOMContentLoaded', () => GlobalSearch.init());
