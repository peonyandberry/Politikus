/* ============================================================
   POLITIKUS — data.js
   Loads JSON datasets with fetch, with graceful error handling.
   ============================================================ */

// Base path for static hosting (GitHub Pages serves projects under /<repo>/).
// Derived from where index.html was loaded from; falls back to '/' locally.
const BASE_PATH = (() => {
  const path = window.location.pathname.replace(/index\.html$/, '');
  // On localhost root, pathname is '/'. On Pages, '/Politikus/'. Serve relative
  // to the directory containing index.html so all data/asset paths resolve.
  return path.endsWith('/') ? path : path + '/';
})();

const DataLoader = {
  cache: {},
  // Failed loads are remembered briefly so rapid route changes don't hammer
  // a struggling server; the entry expires so a later navigation retries.
  FAILED_CACHE_TTL_MS: 4000,

  async load(name) {
    if (this.cache[name]) return this.cache[name];
    const failed = this._failures && this._failures[name];
    if (failed && Date.now() - failed.at < this.FAILED_CACHE_TTL_MS) {
      throw failed.error;
    }
    try {
      const json = await this._fetchWithRetry(`${BASE_PATH}data/${name}.json`, 3);
      this.cache[name] = json;
      if (this._failures) delete this._failures[name];
      return json;
    } catch (err) {
      console.error(`[POLITIKUS] Failed to load data/${name}.json:`, err);
      this._failures = this._failures || {};
      this._failures[name] = { at: Date.now(), error: err };
      throw err;
    }
  },

  // Up to `attempts` tries with a short backoff — handles transient network
  // failures and server restarts without the user having to reload.
  // Classifies the failure so the UI can explain it precisely.
  async _fetchWithRetry(url, attempts) {
    let lastErr;
    for (let i = 0; i < attempts; i++) {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          const e = new Error(`HTTP ${res.status}`);
          e.kind = res.status === 404 ? 'missing_file' : 'http_error';
          e.httpStatus = res.status;
          throw e;
        }
        return await res.json();
      } catch (err) {
        // res.json() parse failure: server answered but body wasn't valid JSON.
        // Use error.name (not instanceof) — the error may originate from another realm.
        if (!err.kind && (err.name === 'SyntaxError' || err instanceof SyntaxError)) err.kind = 'json_parse';
        if (!err.kind && String(err.message).includes('Failed to fetch')) err.kind = 'network';
        lastErr = err;
        if (i < attempts - 1) {
          await new Promise(r => setTimeout(r, 400 * (i + 1)));
        }
      }
    }
    throw lastErr;
  },

  // Batch-load all datasets used by search at startup.
  async loadAll(names) {
    const settled = await Promise.allSettled(names.map(n => this.load(n)));
    const out = {};
    names.forEach((n, i) => {
      out[n] = settled[i].status === 'fulfilled' ? settled[i].value : null;
    });
    return out;
  }
};

// ---------- Shared render helpers ----------

/** Verification badge HTML from a record's verification_status. */
function verificationBadge(record) {
  const status = record.verification_status || 'unverified';
  const labels = {
    ms: { verified: 'Disemak', needs_review: 'Perlu semakan', unverified: 'Belum disemak' },
    en: { verified: 'Verified', needs_review: 'Needs review', unverified: 'Unverified' }
  };
  const label = labels[Language.current][status] || status;
  return `<span class="badge badge-${status}">${label}</span>`;
}

/** Sources list HTML for a record. */
function sourcesList(record) {
  const sources = record.sources || [];
  if (!sources.length) return '';
  const items = sources.map(s => {
    const meta = [];
    if (s.published_date) meta.push(`${Language.t('policies_published')}: ${s.published_date}`);
    if (s.last_verified) meta.push(`${Language.t('last_verified')}: ${s.last_verified}`);
    return `<li>
      <a href="${s.source_url}" target="_blank" rel="noopener noreferrer">${s.source_name}</a>
      ${meta.length ? `<span class="source-meta">${meta.join(' • ')}</span>` : ''}
    </li>`;
  }).join('');
  return `<div class="detail-section">
    <h3>${Language.t('sources')}</h3>
    <ul class="source-list">${items}</ul>
  </div>`;
}

/** Empty state block. */
function emptyState(titleKey, hintKey) {
  return `<div class="empty-state">
    <i data-lucide="search-x"></i>
    <h3>${Language.t(titleKey)}</h3>
    <p>${Language.t(hintKey)}</p>
  </div>`;
}

/** Loading state block. */
function loadingState() {
  return `<div class="loading-state"><span class="spinner"></span>${Language.t('loading')}</div>`;
}

/** Error state block: classifies the failure, offers retry + server instructions.
 *  err.kind: 'file_protocol' | 'missing_file' | 'http_error' | 'json_parse' | 'network' | undefined */
function errorState(err) {
  const isBM = Language.current === 'ms';
  const isFileProtocol = window.location.protocol === 'file:' || (err && err.kind === 'network' && window.location.protocol === 'file:');
  const kind = isFileProtocol ? 'file_protocol' : (err && err.kind) || 'network';

  const explanations = {
    file_protocol: {
      ms: `Halaman ini dibuka terus daripada sistem fail (<code>file://</code>). Pelayar menyekat pertanyaan data atas sebab keselamatan. Jalankan pelayan tempatan dan buka aplikasi melalui HTTP.`,
      en: `This page was opened directly from the filesystem (<code>file://</code>). Browsers block data requests over file:// for security reasons. Run the local server and open the app over HTTP instead.`
    },
    missing_file: {
      ms: `Fail data tidak dijumpai (HTTP 404)${err && err.url ? ': <code>' + err.url + '</code>' : ''}. Fail mungkin telah dipindahkan atau namanya salah.`,
      en: `A data file was not found (HTTP 404)${err && err.url ? ': <code>' + err.url + '</code>' : ''}. The file may have been moved or the path is wrong.`
    },
    http_error: {
      ms: `Pelayan memulangkan ralat ${err && err.httpStatus ? '<code>HTTP ' + err.httpStatus + '</code>' : ''}. Cubalah beberapa saat lagi — pelayan mungkin sedang memulakan semula.`,
      en: `The server returned ${err && err.httpStatus ? '<code>HTTP ' + err.httpStatus + '</code>' : ''}. Try again in a few moments — the server may be restarting.`
    },
    json_parse: {
      ms: `Pelayan membalas tetapi fail data tidak sah (ralat penghuraian JSON). Fail data mungkin rosak.`,
      en: `The server responded but the data file is invalid (JSON parsing error). A data file may be corrupted.`
    },
    network: {
      ms: `Sambungan ke pelayan data gagal. Jika anda menjalankan pelayan tempatan, pastikan ia masih berjalan (lihat arahan di bawah).`,
      en: `Could not reach the data server. If you are running the local server, make sure it is still running (see instructions below).`
    }
  };
  const serverInstructions = isBM
    ? `<p><strong>Cara mula pelayan tempatan:</strong></p>
       <ol style="text-align:left;display:inline-block">
         <li>Buka terminal dalam folder projek.</li>
         <li>Jalankan <code>npm run dev</code></li>
         <li>Buka <code>http://localhost:8742</code> dalam pelayar anda.</li>
       </ol>`
    : `<p><strong>How to start the local server:</strong></p>
       <ol style="text-align:left;display:inline-block">
         <li>Open a terminal in the project folder.</li>
         <li>Run <code>npm run dev</code></li>
         <li>Open <code>http://localhost:8742</code> in your browser.</li>
       </ol>`;

  const explanation = explanations[kind] || explanations.network;
  return `<div class="empty-state">
    <i data-lucide="alert-triangle"></i>
    <h3>${Language.t('error_loading')}</h3>
    <p style="max-width:52ch;margin-inline:auto">${explanation[isBM ? 'ms' : 'en']}</p>
    <button class="btn" onclick="App.rerender()" style="margin-bottom:1.2rem">
      <i data-lucide="rotate-ccw"></i>${isBM ? 'Cuba Semula' : 'Retry'}
    </button>
    ${kind === 'file_protocol' || kind === 'network' ? serverInstructions : ''}
  </div>`;
}

/** Refresh lucide icons inside a container after dynamic render. */
function refreshIcons() {
  if (window.lucide) lucide.createIcons();
}

// ---------- Bauhaus visual asset helpers ----------

/**
 * Party logo plate. Renders the verified logo when a logo_file exists;
 * otherwise a neutral initials placeholder (never a fabricated logo).
 * Identical framing/size treatment for every party — no favouritism.
 */
function partyLogoPlate(party, sizeClass) {
  const cls = 'party-logo' + (sizeClass ? ' ' + sizeClass : '');
  if (party.logo_file) {
    return `<span class="${cls}"><img src="${BASE_PATH}${party.logo_file}" alt="${Language.current === 'ms' ? 'Logo' : 'Logo of'} ${party.abbreviation || tr(party.name)}" loading="lazy"
      onerror="this.parentNode.classList.add('unavailable'); this.outerHTML='<span class=\\'initials\\'>${party.abbreviation || '?'}</span>'"></span>`;
  }
  return `<span class="${cls} unavailable" title="${Language.current === 'ms' ? 'Logo tidak tersedia' : 'Logo unavailable'}"><span class="initials">${party.abbreviation || '?'}</span></span>`;
}

/**
 * Politician photo frame. Uses the verified photograph when photo_file
 * exists; otherwise a neutral initials placeholder. Neutral presentation
 * only — no stylised effects.
 */
function politicianPhotoFrame(person, sizeClass) {
  const cls = 'politician-photo' + (sizeClass ? ' ' + sizeClass : '');
  const initials = (person.full_name || '?').split(' ').map(s => s[0]).slice(0, 2).join('');
  if (person.photo_file) {
    const attr = person.image_attribution
      ? `<span class="card-meta" style="display:block;margin-top:0.3rem;font-size:0.72rem">${person.image_attribution}</span>` : '';
    return `<span class="${cls}-wrap" style="display:inline-flex;flex-direction:column">
      <span class="${cls}"><img src="${BASE_PATH}${person.photo_file}" alt="${Language.current === 'ms' ? 'Foto' : 'Photograph of'} ${person.full_name}" loading="lazy"
        onerror="this.outerHTML='<span class=\\'initials\\'>${initials}</span>'"></span>${attr}</span>`;
  }
  return `<span class="${cls}" title="${Language.current === 'ms' ? 'Foto tidak tersedia' : 'Photograph unavailable'}"><span class="initials">${initials}</span></span>`;
}
