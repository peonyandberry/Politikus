/* ============================================================
   POLITIKUS — app.js
   Application shell: header interactions, module registration.
   ============================================================ */

const App = {
  currentRender: null, // re-runnable render fn used when language changes

  async init() {
    document.documentElement.lang = Language.current;
    updateLangToggle();
    Language.applyToDOM();
    this.bindHeader();
    this.registerRoutes();

    // Preload datasets for global search (in background, non-fatal).
    DataLoader.loadAll(['parties', 'politicians', 'institutions', 'policies'])
      .then(data => GlobalSearch.setIndex(data))
      .catch(err => console.warn('[POLITIKUS] Search index incomplete:', err));

    Router.resolve();
    refreshIcons();
  },

  bindHeader() {
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');
    const searchToggle = document.getElementById('search-toggle');
    const searchPanel = document.getElementById('search-panel');
    const langToggle = document.getElementById('lang-toggle');

    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });

    searchToggle.addEventListener('click', () => {
      const isHidden = searchPanel.hidden;
      searchPanel.hidden = !isHidden;
      if (!searchPanel.hidden) {
        document.getElementById('global-search').focus();
        refreshIcons();
      }
    });

    langToggle.addEventListener('click', () => Language.toggle());

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !searchPanel.hidden) {
        searchPanel.hidden = true;
      }
    });
  },

  registerRoutes() {
    Router.register('/', () => this.runRender(() => Pages.home()));
    Router.register('/parties', () => this.runRender(() => Parties.renderList()));
    Router.register('/parties/:id', p => this.runRender(() => Parties.renderDetail(p.id)));
    Router.register('/politicians', () => this.runRender(() => Politicians.renderList()));
    Router.register('/politicians/:id', p => this.runRender(() => Politicians.renderDetail(p.id)));
    Router.register('/government', () => this.runRender(() => Government.render()));
    Router.register('/elections', () => this.runRender(() => Elections.render()));
    Router.register('/policies', () => this.runRender(() => Policies.renderList()));
    Router.register('/policies/:id', p => this.runRender(() => Policies.renderDetail(p.id)));
    Router.register('/quiz', () => this.runRender(() => Quiz.render()));
  },

  // Runs an async render fn, writes output into #app, refreshes icons.
  async runRender(fn) {
    const app = document.getElementById('app');
    try {
      const html = await fn();
      app.innerHTML = html;
      refreshIcons();
      initRevealAnimations();
    } catch (err) {
      console.error('[POLITIKUS] Render error:', err);
      app.innerHTML = errorState();
      refreshIcons();
    }
  },

  // Re-render current route when language changes.
  rerender() {
    Language.applyToDOM();
    Router.resolve();
    refreshIcons();
  },

  renderNotFound() {
    document.getElementById('app').innerHTML = `
      <div class="empty-state" style="margin-top:2rem">
        <i data-lucide="map-pin-off"></i>
        <h3>${Language.t('page_not_found')}</h3>
        <p>${Language.t('page_not_found_hint')}</p>
        <a href="#/" class="btn">${Language.t('nav_home')}</a>
      </div>`;
    refreshIcons();
  }
};

const Pages = {
  async home() {
    const [parties, politicians, institutions, quiz, sources] = await Promise.all([
      DataLoader.load('parties'),
      DataLoader.load('politicians'),
      DataLoader.load('institutions'),
      DataLoader.load('quiz'),
      DataLoader.load('sources')
    ]);
    const partyCount = parties ? parties.length : 0;
    const polCount = politicians ? politicians.length : 0;
    const instCount = institutions ? institutions.length : 0;
    const quizCount = quiz && quiz.questions ? quiz.questions.length : 0;
    const sourceCount = sources && sources.sources ? sources.sources.length : 0;

    // Varied editorial grid: featured cards span 2 columns; navy card breaks the rhythm.
    const modules = [
      { href: '#/government', icon: 'building-2', title: 'mod_government_title', desc: 'mod_government_desc', variant: 'mc-red featured', num: '01' },
      { href: '#/parties', icon: 'landmark', title: 'mod_parties_title', desc: 'mod_parties_desc', variant: 'mc-blue', num: '02' },
      { href: '#/elections', icon: 'vote', title: 'mod_elections_title', desc: 'mod_elections_desc', variant: 'mc-yellow', num: '03' },
      { href: '#/politicians', icon: 'users', title: 'mod_politicians_title', desc: 'mod_politicians_desc', variant: 'mc-black featured', num: '04' },
      { href: '#/policies', icon: 'file-text', title: 'mod_policies_title', desc: 'mod_policies_desc', variant: 'mc-yellow', num: '05' },
      { href: '#/quiz', icon: 'graduation-cap', title: 'mod_quiz_title', desc: 'mod_quiz_desc', variant: 'mc-blue', num: '06' }
    ].map(m => `
      <a class="module-card ${m.variant} reveal" href="${m.href}">
        <span class="module-num">${m.num}</span>
        <span class="module-icon"><i data-lucide="${m.icon}"></i></span>
        <h3>${Language.t(m.title)}</h3>
        <p>${Language.t(m.desc)}</p>
        <span class="card-link">${Language.t('read_more')} <i data-lucide="arrow-right"></i></span>
      </a>`).join('');

    // Institutions preview: top documented institutions from the dataset.
    const instPreview = (institutions || []).slice(0, 4).map((inst, i) => `
      <a class="institution-band-item reveal" href="#/government">
        <span class="band-num">0${i + 1}</span>
        <h3>${tr(inst.title)}</h3>
        <p>${tr(inst.short_desc)}</p>
      </a>`).join('');

    const isBM = Language.current === 'ms';
    const startSteps = isBM ? [
      { title: 'Mula dengan sistem kerajaan', desc: 'Fahami Raja Berperlembagaan, Parlimen dan pembahagian kuasa persekutuan–negeri.', href: '#/government' },
      { title: 'Kenali parti-parti utama', desc: 'Terokai latar belakang dan sejarah gabungan serta parti berdaftar.', href: '#/parties' },
      { title: 'Fahami cara mengundi', desc: 'Belajar peranan SPR, kawasan pilihan raya dan proses pengundian.', href: '#/elections' },
      { title: 'Uji pengetahuan anda', desc: 'Selesaikan kuiz fakta politik — bukan ujian ideologi.', href: '#/quiz' }
    ] : [
      { title: 'Start with how government works', desc: 'Understand constitutional monarchy, Parliament and federal–state power sharing.', href: '#/government' },
      { title: 'Know the main parties', desc: 'Explore the background and history of coalitions and registered parties.', href: '#/parties' },
      { title: 'Understand how voting works', desc: 'Learn the role of the Election Commission, constituencies and the voting process.', href: '#/elections' },
      { title: 'Test your knowledge', desc: 'Take the factual politics quiz — an ideology test it is not.', href: '#/quiz' }
    ].map(s => s); // same shape in both languages

    const startHtml = startSteps.map(s => `
      <div class="start-step reveal">
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <a class="card-link" href="${s.href}">${Language.t('read_more')} <i data-lucide="arrow-right"></i></a>
      </div>`).join('');

    const trustBadges = `
      <span class="badge badge-verified">${isBM ? 'Disemak' : 'Verified'}</span>
      <span class="badge badge-needs_review">${isBM ? 'Perlu semakan' : 'Needs review'}</span>
      <span class="badge badge-unverified">${isBM ? 'Belum disemak' : 'Unverified'}</span>`;

    // Featured parties: first 8 documented parties by directory order (no ranking implied).
    const featuredParties = (parties || []).filter(p => p.verification_status !== 'unverified').slice(0, 8);
    // Featured politicians: verified profiles with photos (in data order, not ranked).
    const featuredPoliticians = (politicians || []).filter(p => p.photo_file && p.verification_status === 'verified').slice(0, 4);

    return `
      <!-- Hero: Bauhaus poster composition -->
      <div class="home-hero">
        <div class="hero-copy">
          <span class="home-hero-kicker">${isBM ? 'Pendidikan sivik bebas untuk Malaysia' : 'Independent civic education for Malaysia'}</span>
          <h1>${isBM ? 'Fahami politik Malaysia. <span class="accent">Berfikir secara bebas.</span>' : 'Understand Malaysian politics. <span class="accent">Think independently.</span>'}</h1>
          <p class="home-hero-sub">${Language.t('home_hero_sub')}</p>
          <div class="home-hero-cta">
            <a class="btn btn-yellow" href="#/government"><i data-lucide="book-open"></i>${isBM ? 'Mula Belajar' : 'Start Learning'}</a>
            <a class="btn btn-outline-light" href="#/quiz"><i data-lucide="graduation-cap"></i>${Language.t('nav_quiz')}</a>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <span class="hv-dot"></span>
          <span class="hv-circle"></span>
          <span class="hv-circle half"></span>
          <span class="hv-line v"></span>
          <span class="hv-line h"></span>
          <span class="hv-bar b2"></span>
          <span class="hv-bar b1"></span>
          <span class="hv-tri"></span>
        </div>
      </div>

      <!-- Editorial stats band -->
      <div class="stats-strip reveal" aria-label="${isBM ? 'Statistik kandungan' : 'Content statistics'}">
        <div class="stat-card"><div class="stat-value">${partyCount}</div><div class="stat-label">${Language.t('home_stats_parties')}</div></div>
        <div class="stat-card"><div class="stat-value">${polCount}</div><div class="stat-label">${Language.t('home_stats_politicians')}</div></div>
        <div class="stat-card"><div class="stat-value">${instCount}</div><div class="stat-label">${Language.t('home_stats_institutions')}</div></div>
        <div class="stat-card"><div class="stat-value">${quizCount}</div><div class="stat-label">${Language.t('home_stats_quiz')}</div></div>
      </div>

      <!-- Explore modules -->
      <section class="block">
        <div class="section-header">
          <div>
            <span class="section-kicker">${isBM ? 'Modul' : 'Modules'}</span>
            <h2>${Language.t('home_explore_modules')}</h2>
          </div>
        </div>
        <div class="module-grid">${modules}</div>
      </section>

      <!-- Featured parties: verified logos, uniform treatment -->
      <section class="block">
        <div class="section-header">
          <div>
            <span class="section-kicker">${isBM ? 'Parti' : 'Parties'}</span>
            <h2>${isBM ? 'Parti & Gabungan dalam Direktori' : 'Parties & Coalitions in the Directory'}</h2>
          </div>
          <a class="card-link" href="#/parties">${Language.t('nav_parties')} <i data-lucide="arrow-right"></i></a>
        </div>
        <div class="party-logo-strip reveal">
          ${featuredParties.map(p => `<a href="#/parties/${p.id}" title="${tr(p.name)}" style="display:inline-flex;flex-direction:column;align-items:center;gap:0.35rem">
            ${partyLogoPlate(p)}
            <span class="card-meta" style="font-family:var(--font-family);font-weight:700;font-size:0.72rem">${p.abbreviation}</span>
          </a>`).join('')}
        </div>
      </section>

      <!-- Featured politicians: verified photographs, neutral presentation -->
      <section class="block">
        <div class="section-header">
          <div>
            <span class="section-kicker k-blue">${isBM ? 'Politikus' : 'Politicians'}</span>
            <h2>${isBM ? 'Profil Terpilih daripada Direktori' : 'Selected Profiles from the Directory'}</h2>
          </div>
          <a class="card-link" href="#/politicians">${Language.t('nav_politicians')} <i data-lucide="arrow-right"></i></a>
        </div>
        <div class="card-grid">
          ${featuredPoliticians.map(p => `
            <a class="card reveal" href="#/politicians/${p.id}" style="color:inherit">
              <div style="display:flex;gap:1rem;align-items:flex-start">
                ${politicianPhotoFrame(p)}
                <div>
                  <h3>${p.full_name}</h3>
                  <p class="card-desc">${tr(p.short_desc)}</p>
                </div>
              </div>
              <div class="card-footer"><span class="badge badge-accent">${Language.t(p.current.position_key || 'role_mp')}</span></div>
            </a>`).join('')}
        </div>
      </section>

      <!-- Institutions preview -->
      <section class="block">
        <div class="section-header">
          <div>
            <span class="section-kicker k-yellow">${isBM ? 'Institusi' : 'Institutions'}</span>
            <h2>${isBM ? 'Institusi Utama Demokrasi Malaysia' : 'Key Institutions of Malaysian Democracy'}</h2>
          </div>
          <a class="card-link" href="#/government">${Language.t('nav_government')} <i data-lucide="arrow-right"></i></a>
        </div>
        <div class="institution-band">${instPreview}</div>
      </section>

      <!-- Guided start -->
      <section class="block section-band-alt">
        <div class="section-header">
          <div>
            <span class="section-kicker">${isBM ? 'Panduan' : 'Guide'}</span>
            <h2>${isBM ? 'Mula Belajar: Politik Malaysia dalam 4 Langkah' : 'Start Learning: Malaysian Politics in 4 Steps'}</h2>
          </div>
        </div>
        <div class="start-learning">${startHtml}</div>
      </section>

      <!-- Sources & transparency -->
      <section class="block">
        <div class="transparency-panel reveal">
          <div>
            <h2>${isBM ? 'Sumber & Ketelusan' : 'Sources & Transparency'}</h2>
            <p class="lead">${Language.t('footer_data_note')}</p>
            <div class="badge-demo">${trustBadges}</div>
          </div>
          <div>
            <ul class="trust-list">
              <li><i data-lucide="shield-check"></i><span>${Language.t('home_neutrality_note')}</span></li>
              <li><i data-lucide="link"></i><span>${isBM
                ? `Setiap rekod memaparkan pautan sumber — disusun daripada <strong>${sourceCount}</strong> sumber rasmi dan awam terdokumen.`
                : `Every record shows its source links — compiled from <strong>${sourceCount}</strong> documented official and public sources.`}</span></li>
              <li><i data-lucide="clock"></i><span>${isBM
                ? 'Maklumat semasa dan lampau dipaparkan secara berasingan pada setiap profil.'
                : 'Current and historical information is displayed separately on every profile.'}</span></li>
              <li><i data-lucide="eye-off"></i><span>${isBM
                ? 'Kami tidak mengumpul pilihan politik atau data sensitif pengguna.'
                : 'We do not collect political preferences or sensitive user data.'}</span></li>
            </ul>
          </div>
        </div>
      </section>`;
  }
};

// Reveal-on-scroll: lightweight IntersectionObserver, one per page render.
function initRevealAnimations() {
  const els = document.querySelectorAll('.reveal:not(.revealed)');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('revealed'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

document.addEventListener('DOMContentLoaded', () => App.init());
