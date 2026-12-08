/* ============================================================
   POLITIKUS — router.js
   Minimal hash-based router for the SPA.
   Routes: #/, #/parties, #/parties/:id, #/politicians,
           #/politicians/:id, #/government, #/elections,
           #/policies, #/policies/:id, #/quiz
   ============================================================ */

const Router = {
  routes: [],
  currentPath: '/',

  register(pattern, handler) {
    // pattern like '/parties/:id' -> regex
    const keys = [];
    const regexStr = pattern.replace(/:[^/]+/g, () => {
      keys.push(true);
      return '([^/]+)';
    });
    this.routes.push({ pattern, regex: new RegExp('^' + regexStr + '$'), handler, keys });
  },

  navigate(path) {
    window.location.hash = '#' + path;
  },

  resolve() {
    const hash = window.location.hash.replace(/^#/, '') || '/';
    const path = hash.split('?')[0];
    this.currentPath = path;

    for (const route of this.routes) {
      const match = path.match(route.regex);
      if (match) {
        const params = {};
        const paramNames = (route.pattern.match(/:[^/]+/g) || []).map(s => s.slice(1));
        paramNames.forEach((name, i) => { params[name] = decodeURIComponent(match[i + 1]); });
        route.handler(params);
        this.updateActiveNav(path);
        window.scrollTo(0, 0);
        return;
      }
    }
    // not found
    if (typeof App !== 'undefined' && App.renderNotFound) App.renderNotFound();
    this.updateActiveNav(path);
  },

  updateActiveNav(path) {
    document.querySelectorAll('.main-nav a').forEach(a => {
      const href = a.getAttribute('href').replace(/^#/, '');
      a.classList.toggle('active', href === path || (href !== '/' && path.startsWith(href)));
    });
  }
};

window.addEventListener('hashchange', () => Router.resolve());
