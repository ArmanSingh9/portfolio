/**
 * CODING ACTIVITY MODULE
 * Arman Singh — Portfolio
 *
 * Fetches live data from:
 *   - GitHub API (official public API, no auth required for public profiles)
 *   - LeetCode (alfa-leetcode-api public endpoint)
 *
 * CodeChef & GFG: no reliable public API found → renders clean "View Profile" fallback cards.
 * All fetches are progressive (non-blocking) — the portfolio loads immediately.
 */

// ─── CONFIG ─────────────────────────────────────────────────────────────────
const CODING_CONFIG = {
  github: {
    username: 'ArmanSingh9',
    profileUrl: 'https://github.com/ArmanSingh9',
    apiUrl: 'https://api.github.com/users/ArmanSingh9',
    reposApiUrl: 'https://api.github.com/users/ArmanSingh9/repos?sort=updated&per_page=10',
    chartUrl: 'https://ghchart.rshah.org/3B82F6/ArmanSingh9',
    cacheKey: 'portfolio_github_data',
    cacheTtl: 10 * 60 * 1000, // 10 minutes
  },
  leetcode: {
    username: 'ArmanSingh9',
    profileUrl: 'https://leetcode.com/u/ArmanSingh9/',
    apiUrl: 'https://alfa-leetcode-api.onrender.com/userProfile/ArmanSingh9',
    cacheKey: 'portfolio_leetcode_data',
    cacheTtl: 10 * 60 * 1000,
  },
  codechef: {
    username: 'arman_singh02',
    profileUrl: 'https://www.codechef.com/users/arman_singh02',
  },
  gfg: {
    username: 'armansingh',
    profileUrl: 'https://www.geeksforgeeks.org/profile/armansingh',
  },
};

// Project → GitHub repository mapping
const PROJECT_REPOS = [
  { name: 'Basic Container System', url: 'https://github.com/ArmanSingh9/basic-container-c', lang: 'C' },
  { name: 'TemplateHub',            url: 'https://github.com/ArmanSingh9/TemplateSharingPlatform', lang: 'JavaScript' },
  { name: 'DSAverse',               url: 'https://github.com/Saikat-Hossain-4/dsaVerse', lang: 'JavaScript' },
];

// ─── CACHE HELPERS ────────────────────────────────────────────────────────────
function cacheGet(key, ttl) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { ts, data } = JSON.parse(raw);
    if (Date.now() - ts < ttl) return data;
  } catch (_) {}
  return null;
}

function cacheSet(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch (_) {}
}

// ─── FETCH HELPERS ────────────────────────────────────────────────────────────
async function fetchJson(url, timeout = 7000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(id);
  }
}

// ─── SKELETON UTILITIES ───────────────────────────────────────────────────────
function showSkeleton(el) {
  el.setAttribute('data-state', 'loading');
}
function showData(el) {
  el.setAttribute('data-state', 'loaded');
}
function showError(el) {
  el.setAttribute('data-state', 'error');
}

// ─── RENDER HELPERS ───────────────────────────────────────────────────────────
function fmt(n) {
  if (n === null || n === undefined) return '—';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return String(n);
}

// ─── GITHUB SECTION ───────────────────────────────────────────────────────────
async function loadGitHub() {
  const card = document.getElementById('gh-card');
  if (!card) return;

  const cfg = CODING_CONFIG.github;
  showSkeleton(card);

  // Try cache first
  let data = cacheGet(cfg.cacheKey, cfg.cacheTtl);
  let reposData = cacheGet(cfg.cacheKey + '_repos', cfg.cacheTtl);

  if (!data || !reposData) {
    try {
      [data, reposData] = await Promise.all([
        fetchJson(cfg.apiUrl),
        fetchJson(cfg.reposApiUrl),
      ]);
      cacheSet(cfg.cacheKey, data);
      cacheSet(cfg.cacheKey + '_repos', reposData);
    } catch (_) {
      showError(card);
      return;
    }
  }

  // Stat cells
  const setCell = (id, val) => {
    const el = card.querySelector(`[data-gh="${id}"]`);
    if (el) el.textContent = val;
  };
  setCell('repos', fmt(data.public_repos));
  setCell('followers', fmt(data.followers));
  setCell('member-since', new Date(data.created_at).getFullYear());

  showData(card);
}

// ─── LEETCODE SECTION ─────────────────────────────────────────────────────────
async function loadLeetCode() {
  const card = document.getElementById('lc-card');
  if (!card) return;

  const cfg = CODING_CONFIG.leetcode;
  showSkeleton(card);

  let data = cacheGet(cfg.cacheKey, cfg.cacheTtl);
  if (!data) {
    try {
      data = await fetchJson(cfg.apiUrl, 9000);
      cacheSet(cfg.cacheKey, data);
    } catch (_) {
      showError(card);
      return;
    }
  }

  const setCell = (id, val) => {
    const el = card.querySelector(`[data-lc="${id}"]`);
    if (el) el.textContent = val;
  };
  setCell('solved', fmt(data.totalSolved));
  setCell('easy', fmt(data.easySolved));
  setCell('medium', fmt(data.mediumSolved));
  setCell('hard', fmt(data.hardSolved));
  setCell('ranking', data.ranking ? '#' + data.ranking.toLocaleString() : '—');

  // Recent submission
  const recent = data.recentSubmissions?.[0];
  if (recent) {
    const titleEl = card.querySelector('[data-lc="recent-title"]');
    const langEl  = card.querySelector('[data-lc="recent-lang"]');
    if (titleEl) titleEl.textContent = recent.title;
    if (langEl)  langEl.textContent  = recent.lang?.toUpperCase() || '';
  }

  showData(card);
}

// ─── CODECHEF FALLBACK CARD ───────────────────────────────────────────────────
function initCodeChef() {
  const card = document.getElementById('cc-card');
  if (!card) return;
  // No live API available — show clean profile-link fallback immediately
  showData(card);
}

// ─── GFG FALLBACK CARD ───────────────────────────────────────────────────────
function initGFG() {
  const card = document.getElementById('gfg-card');
  if (!card) return;
  showData(card);
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────
export function initCodingActivity() {
  // Non-blocking: fire all after first paint
  requestAnimationFrame(() => {
    setTimeout(() => {
      loadGitHub();
      loadLeetCode();
      initCodeChef();
      initGFG();
    }, 300);
  });
}
