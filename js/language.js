/* ============================================================
   POLITIKUS — language.js
   Bilingual (BM/EN) system. Default: Bahasa Melayu.
   ============================================================ */

const I18N = {
  // ---------- Navigation / global UI ----------
  skip_to_content: { ms: "Langkau ke kandungan", en: "Skip to content" },
  nav_home: { ms: "Utama", en: "Home" },
  nav_parties: { ms: "Parti Politik", en: "Political Parties" },
  nav_politicians: { ms: "Politikus", en: "Politicians" },
  nav_government: { ms: "Kerajaan & Parlimen", en: "Government & Parliament" },
  nav_elections: { ms: "Pusat Pilihan Raya", en: "Election Centre" },
  nav_policies: { ms: "Dasar Awam", en: "Policy Explorer" },
  nav_quiz: { ms: "Kuiz", en: "Quiz" },
  search_placeholder: {
    ms: "Cari parti, politikus, institusi, dasar…",
    en: "Search parties, politicians, institutions, policies…"
  },
  footer_tagline: { ms: "Fahami Politik. Berfikir Secara Bebas.", en: "Understand Politics. Think Independently." },
  footer_philosophy: {
    ms: "POLITIKUS tidak memberitahu orang apa untuk difikirkan. Ia membantu orang memahami apa yang mereka fikirkan.",
    en: "POLITIKUS does not tell people what to think. It helps people understand what they are thinking about."
  },
  footer_modules: { ms: "Modul", en: "Modules" },
  footer_disclaimer_title: { ms: "Penafian", en: "Disclaimer" },
  footer_disclaimer: {
    ms: "POLITIKUS ialah platform pendidikan bebas dan tidak berpihak. Kami tidak menyokong, menentang atau berkempen untuk mana-mana parti, calon atau ideologi politik.",
    en: "POLITIKUS is an independent, non-partisan educational platform. We do not support, oppose or campaign for any political party, candidate or ideology."
  },
  footer_data_note: {
    ms: "Maklumat disusun daripada sumber awam dan mungkin memerlukan semakan semula. Lihat rujukan pada setiap rekod.",
    en: "Information is compiled from public sources and may require re-verification. See references on each record."
  },
  footer_copyright: {
    ms: "© 2026 POLITIKUS. Projek teknologi sivil untuk pendidikan awam.",
    en: "© 2026 POLITIKUS. A civic technology project for public education."
  },

  // ---------- Common ----------
  search: { ms: "Carian", en: "Search" },
  search_all: { ms: "Semua", en: "All" },
  no_results: { ms: "Tiada keputusan ditemui.", en: "No results found." },
  no_results_hint: { ms: "Cuba kata kunci lain atau tukar penapis.", en: "Try different keywords or change the filter." },
  loading: { ms: "Memuatkan…", en: "Loading…" },
  error_loading: { ms: "Ralat memuatkan data.", en: "Error loading data." },
  back_to: { ms: "Kembali ke", en: "Back to" },
  read_more: { ms: "Baca lagi", en: "Read more" },
  last_verified: { ms: "Disemak semula", en: "Last verified" },
  verification_status: { ms: "Status pengesahan", en: "Verification status" },
  sources: { ms: "Rujukan / Sumber", en: "Sources" },
  filter_all: { ms: "Semua", en: "All" },

  // ---------- Home ----------
  home_hero_title: {
    ms: "Fahami Politik Malaysia. Berfikir Secara Bebas.",
    en: "Understand Malaysian Politics. Think Independently."
  },
  home_hero_sub: {
    ms: "POLITIKUS ialah platform pendidikan politik bebas untuk belia Malaysia — maklumat tentang parti, institusi, pilihan raya dan dasar awam dalam satu tempat, tanpa berat sebelah.",
    en: "POLITIKUS is an independent political education platform for young Malaysians — information about parties, institutions, elections and public policies in one place, without bias."
  },
  home_explore_modules: { ms: "Terokai Modul Kami", en: "Explore Our Modules" },
  home_neutrality_note: {
    ms: "Nota: POLITIKUS tidak berpihak. Kami tidak menyokong atau menentang mana-mana parti politik. Maklumat disusun daripada sumber awam.",
    en: "Note: POLITIKUS is non-partisan. We do not support or oppose any political party. Information is compiled from public sources."
  },
  mod_parties_title: { ms: "Direktori Parti Politik", en: "Party Directory" },
  mod_parties_desc: {
    ms: "Ketahui latar belakang, sejarah dan kedudukan parti-parti politik berdaftar di Malaysia.",
    en: "Learn the background, history and standing of registered political parties in Malaysia."
  },
  mod_politicians_title: { ms: "Direktori Politikus", en: "Politician Directory" },
  mod_politicians_desc: {
    ms: "Profil wakil rakyat — jawatan semasa, kawasan dan sejarah keahlian parti, dengan maklumat semasa dan lampau dipisahkan.",
    en: "Representative profiles — current roles, constituencies and party history, with current and past information kept separate."
  },
  mod_government_title: { ms: "Kerajaan & Parlimen", en: "Government & Parliament" },
  mod_government_desc: {
    ms: "Fahami sistem Raja Berperlembagaan, demokrasi berparlimen dan institusi utama Malaysia.",
    en: "Understand constitutional monarchy, parliamentary democracy and Malaysia's key institutions."
  },
  mod_elections_title: { ms: "Pusat Pilihan Raya", en: "Election Centre" },
  mod_elections_desc: {
    ms: "Proses mengundi, peranan SPR, kawasan pilihan raya dan keputusan pilihan raya lepas.",
    en: "The voting process, the role of the Election Commission, constituencies and past election results."
  },
  mod_policies_title: { ms: "Peneroka Dasar Awam", en: "Policy Explorer" },
  mod_policies_desc: {
    ms: "Polisi awam mengikut kategori — pendidikan, ekonomi, kesihatan dan lagi. Manifesto berbeza daripada dasar dilaksanakan.",
    en: "Public policies by category — education, economy, healthcare and more. Manifesto proposals are distinguished from implemented policy."
  },
  mod_quiz_title: { ms: "Kuiz Pengetahuan Politik", en: "Political Knowledge Quiz" },
  mod_quiz_desc: {
    ms: "Uji pengetahuan fakta anda tentang institusi, parlimen dan pilihan raya Malaysia.",
    en: "Test your factual knowledge of Malaysian institutions, parliament and elections."
  },
  home_stats_parties: { ms: "Parti dalam direktori", en: "Parties in directory" },
  home_stats_politicians: { ms: "Profil politikus", en: "Politician profiles" },
  home_stats_institutions: { ms: "Institusi diterangkan", en: "Institutions explained" },
  home_stats_quiz: { ms: "Soalan kuiz", en: "Quiz questions" },

  // ---------- Parties ----------
  parties_title: { ms: "Direktori Parti Politik", en: "Party Directory" },
  parties_sub: {
    ms: "Direktori pendidikan tentang parti-parti politik berdaftar di Malaysia. Ini bukan senarai pilihan — maklumat disusun untuk membantu anda memahami landskap politik.",
    en: "An educational directory of registered Malaysian political parties. This is not a ranking — information is organised to help you understand the landscape."
  },
  parties_search: { ms: "Cari parti…", en: "Search parties…" },
  parties_filter_coalition: { ms: "Gabungan", en: "Coalition" },
  parties_founded: { ms: "Ditubuhkan", en: "Founded" },
  parties_coalition: { ms: "Gabungan / gabungan dahulu", en: "Coalition / former coalition" },
  parties_leader: { ms: "Ketua semasa", en: "Current leader" },
  parties_website: { ms: "Laman rasmi", en: "Official website" },
  parties_background: { ms: "Latar Belakang", en: "Background" },
  parties_leadership: { ms: "Kepimpinan Semasa", en: "Current Leadership" },
  parties_count: { ms: "parti", en: "parties" },

  // ---------- Politicians ----------
  politicians_title: { ms: "Direktori Politikus", en: "Politician Directory" },
  politicians_sub: {
    ms: "Profil wakil rakyat dan pemimpin politik. Jawatan semasa dipaparkan berasingan daripada maklumat lampau. Rekod yang belum disemak ditanda jelas.",
    en: "Profiles of elected representatives and political leaders. Current positions are shown separately from past information. Unverified records are clearly marked."
  },
  politicians_search: { ms: "Cari politikus…", en: "Search politicians…" },
  politicians_filter_state: { ms: "Negeri", en: "State" },
  politicians_filter_role: { ms: "Jawatan", en: "Role" },
  politicians_current_position: { ms: "Jawatan Semasa", en: "Current Position" },
  politicians_constituency: { ms: "Kawasan", en: "Constituency" },
  politicians_party: { ms: "Parti", en: "Party" },
  politicians_biography: { ms: "Biografi", en: "Biography" },
  politicians_party_history: { ms: "Sejarah Keahlian Parti", en: "Party Membership History" },
  politicians_previous_roles: { ms: "Jawatan Terdahulu", en: "Previous Positions" },
  politicians_count: { ms: "profil", en: "profiles" },
  role_pm: { ms: "Perdana Menteri", en: "Prime Minister" },
  role_mp: { ms: "Ahli Parlimen", en: "Member of Parliament" },
  role_opposition: { ms: "Pembangkang", en: "Opposition" },

  // ---------- Government ----------
  gov_title: { ms: "Kerajaan & Parlimen", en: "Government & Parliament" },
  gov_sub: {
    ms: "Penerangan ringkas tentang sistem kerajaan Malaysia dalam Bahasa Melayu mudah dan English.",
    en: "Plain-language explanations of Malaysia's system of government in Bahasa Melayu and English."
  },
  gov_how_it_works: { ms: "Bagaimana Kerajaan Malaysia Berfungsi", en: "How Malaysia's Government Works" },
  gov_institutions: { ms: "Institusi Utama", en: "Key Institutions" },
  gov_legislative_function: { ms: "Fungsi Perundangan Parlimen", en: "Parliament's Legislative Function" },
  gov_leg_step1: { ms: "Rang Undang-Undang (Bill) dibentangkan di Dewan Rakyat dan dibahaskan.", en: "A Bill is tabled in the Dewan Rakyat and debated." },
  gov_leg_step2: { ms: "Dewan Rakyat mengundi. Jika diluluskan, ia dibawa ke Dewan Negara.", en: "The Dewan Rakyat votes. If passed, it moves to the Dewan Negara." },
  gov_leg_step3: { ms: "Dewan Negara membahaskan dan mengundi rang undang-undang itu.", en: "The Dewan Negara debates and votes on the Bill." },
  gov_leg_step4: { ms: "Yang di-Pertuan Agong memberi Perkenan Diraja; rang undang-undang menjadi undang-undang (Akta).", en: "The Yang di-Pertuan Agong grants Royal Assent; the Bill becomes law (an Act)." },

  // ---------- Elections ----------
  elections_title: { ms: "Pusat Pilihan Raya", en: "Election Centre" },
  elections_sub: {
    ms: "Pendidikan tentang proses pilihan raya Malaysia. Keputusan lepas dipaparkan untuk tujuan pendidikan dan tidak mewakili kedudukan semasa.",
    en: "Education about Malaysia's electoral process. Past results are shown for educational purposes and do not represent current standings."
  },
  elections_process: { ms: "Proses Mengundi", en: "The Voting Process" },
  elections_spr: { ms: "Suruhanjaya Pilihan Raya (SPR)", en: "Election Commission (SPR)" },
  elections_results: { ms: "Keputusan Pilihan Raya Lepas", en: "Past Election Results" },
  elections_results_note: {
    ms: "Nota pendidikan: keputusan ini adalah rekod sejarah. Pembahagian kerusi kini mungkin berbeza disebabkan lompat parti, pilihan raya kecil atau PRN.",
    en: "Educational note: these results are historical records. Current seat shares may differ due to party switches, by-elections or state elections."
  },
  elections_types: { ms: "Jenis Pilihan Raya", en: "Types of Elections" },
  elections_result: { ms: "Keputusan", en: "Result" },
  elections_turnout: { ms: "Peratus keluar mengundi", en: "Voter turnout" },
  elections_seat: { ms: "kerusi", en: "seats" },
  elections_step_vote: { ms: "Periksa status pemilih anda di portal SPR.", en: "Check your voter status on the SPR portal." },
  elections_step_roll: { ms: "Nama pemilih dimasukkan ke dalam daftar pemilih automatik (umur 18+).", en: "Voters are registered automatically at age 18+." },
  elections_step_day: { ms: "Pada hari mengundi, bawa MyKad ke pusat mengundi yang ditetapkan.", en: "On polling day, bring your MyKad to your assigned polling centre." },
  elections_step_ballot: { ms: "Markah X pada satu kertas undi dan masukkan ke dalam peti undi.", en: "Mark X on one ballot paper and drop it into the ballot box." },

  // ---------- Policies ----------
  policies_title: { ms: "Peneroka Dasar Awam", en: "Policy Explorer" },
  policies_sub: {
    ms: "Dasar dan cadangan awam mengikut kategori. Kami membezakan dengan jelas antara cadangan manifesto parti dan dasar kerajaan yang dilaksanakan.",
    en: "Public policies and proposals by category. We clearly distinguish party manifesto proposals from implemented government policy."
  },
  policies_search: { ms: "Cari dasar…", en: "Search policies…" },
  policies_filter_category: { ms: "Kategori", en: "Category" },
  policies_filter_status: { ms: "Status", en: "Status" },
  policies_institution: { ms: "Institusi / organisasi", en: "Institution / organisation" },
  policies_status: { ms: "Status perlaksanaan", en: "Implementation status" },
  policies_document: { ms: "Dokumen asal", en: "Original document" },
  policies_published: { ms: "Tarikh terbitan", en: "Publication date" },
  cat_education: { ms: "Pendidikan", en: "Education" },
  cat_economy: { ms: "Ekonomi", en: "Economy" },
  cat_healthcare: { ms: "Kesihatan", en: "Healthcare" },
  cat_tech: { ms: "Teknologi & AI", en: "Technology & AI" },
  cat_housing: { ms: "Perumahan", en: "Housing" },
  cat_transport: { ms: "Pengangkutan", en: "Transportation" },
  cat_environment: { ms: "Alam Sekitar", en: "Environment" },
  status_manifesto: { ms: "Cadangan manifesto", en: "Manifesto proposal" },
  status_implemented: { ms: "Dasar dilaksanakan", en: "Implemented policy" },
  status_ongoing: { ms: "Sedang dilaksanakan", en: "In progress" },
  status_proposed: { ms: "Cadangan", en: "Proposed" },
  policies_count: { ms: "dasar", en: "policies" },

  // ---------- Quiz ----------
  quiz_title: { ms: "Kuiz Pengetahuan Politik", en: "Political Knowledge Quiz" },
  quiz_sub: {
    ms: "Kuiz ini menguji pengetahuan fakta tentang sistem politik Malaysia — bukan pilihan politik atau ideologi.",
    en: "This quiz tests factual knowledge of Malaysia's political system — not political preference or ideology."
  },
  quiz_start: { ms: "Mula Kuiz", en: "Start Quiz" },
  quiz_question_of: { ms: "Soalan", en: "Question" },
  quiz_of: { ms: "daripada", en: "of" },
  quiz_correct: { ms: "Betul!", en: "Correct!" },
  quiz_incorrect: { ms: "Kurang tepat.", en: "Not quite." },
  quiz_correct_answer_was: { ms: "Jawapan betul:", en: "Correct answer:" },
  quiz_next: { ms: "Soalan Seterusnya", en: "Next Question" },
  quiz_finish: { ms: "Lihat Keputusan", en: "See Results" },
  quiz_your_score: { ms: "Skor Anda", en: "Your Score" },
  quiz_restart: { ms: "Cuba Semula", en: "Restart Quiz" },
  quiz_score_msg_high: { ms: "Cemerlang! Pengetahuan sivil anda kuat.", en: "Excellent! Your civic knowledge is strong." },
  quiz_score_msg_mid: { ms: "Bagus! Terokai modul lain untuk mengetahui lebih lanjut.", en: "Good! Explore the other modules to learn more." },
  quiz_score_msg_low: { ms: "Jangan risau — mula dengan modul Kerajaan & Parlimen.", en: "No worries — start with the Government & Parliament module." },

  // ---------- Generic page ----------
  page_not_found: { ms: "Halaman tidak ditemui.", en: "Page not found." },
  page_not_found_hint: {
    ms: "Pautan yang anda ikuti mungkin salah. Kembali ke halaman utama.",
    en: "The link you followed may be incorrect. Return to the home page."
  }
};

const Language = {
  current: localStorage.getItem('politikus_lang') || 'ms',

  t(key) {
    const entry = I18N[key];
    if (!entry) return key;
    return entry[this.current] || entry.ms || key;
  },

  setLang(lang) {
    if (lang !== 'ms' && lang !== 'en') return;
    this.current = lang;
    localStorage.setItem('politikus_lang', lang);
    document.documentElement.lang = lang;
    this.applyToDOM();
    updateLangToggle();
    if (typeof App !== 'undefined' && App.rerender) App.rerender();
  },

  toggle() {
    this.setLang(this.current === 'ms' ? 'en' : 'ms');
  },

  applyToDOM() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (I18N[key]) el.textContent = this.t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[key]) el.placeholder = this.t(key);
    });
  }
};

function updateLangToggle() {
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.textContent = Language.current === 'ms' ? 'EN' : 'BM';
}

// Bilingual helper: pick the right field from {ms, en} objects in data files.
function tr(field) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[Language.current] || field.ms || field.en || '';
}
