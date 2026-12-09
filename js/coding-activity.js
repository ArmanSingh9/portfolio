/**
 * CODING ACTIVITY DASHBOARD MODULE
 * Arman Singh — Portfolio
 *
 * Fetches and validates live public data from:
 *   - GitHub REST API (public profile & repositories)
 *   - LeetCode public proxy endpoint (alfa-leetcode-api)
 *
 * CodeChef & GeeksforGeeks expose no reliable unauthenticated CORS API for static sites,
 * so they render colourful Neo-Brutalist cards linking directly to verified profiles.
 * Zero private API keys; zero fabricated statistics.
 */

const CODING_CONFIG = {
  github: {
    username: 'ArmanSingh9',
    profileUrl: 'https://github.com/ArmanSingh9',
    apiUrl: 'https://api.github.com/users/ArmanSingh9',
    reposApiUrl: 'https://api.github.com/users/ArmanSingh9/repos?sort=updated&per_page=10',
    cacheKey: 'portfolio_github_v2',
    reposCacheKey: 'portfolio_github_repos_v2',
    cacheTtl: 10 * 60 * 1000 // 10 minutes
  },
  leetcode: {
    username: 'ArmanSingh9',
    profileUrl: 'https://leetcode.com/u/ArmanSingh9/',
    apiUrl: 'https://alfa-leetcode-api.onrender.com/userProfile/ArmanSingh9',
    cacheKey: 'portfolio_leetcode_v2',
    cacheTtl: 10 * 60 * 1000 // 10 minutes
  },
  codechef: {
    username: 'arman_singh02',
    profileUrl: 'https://www.codechef.com/users/arman_singh02'
  },
  gfg: {
    username: 'armansingh',
    profileUrl: 'https://www.geeksforgeeks.org/profile/armansingh'
  }
};

const RING_RADIUS = 46;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

let ghStarted = false;
let lcStarted = false;

/* ─── Cache Helpers ────────────────────────────────────────────────────────── */
function cacheGet(key, ttl, validator) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.ts !== 'number') {
      localStorage.removeItem(key);
      return null;
    }
    if (Date.now() - parsed.ts >= ttl) {
      localStorage.removeItem(key);
      return null;
    }
    if (validator && !validator(parsed.data)) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function cacheSet(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

/* ─── Network Helper with AbortController Timeout ──────────────────────────── */
async function fetchJson(url, timeoutMs = 7000) {
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (!json || typeof json !== 'object') throw new Error('Invalid JSON payload');
    return json;
  } finally {
    clearTimeout(timerId);
  }
}

/* ─── Strict API Response Validators ──────────────────────────────────────── */
function isValidGitHubProfile(data) {
  return Boolean(
    data &&
      typeof data === 'object' &&
      typeof data.public_repos === 'number' &&
      Number.isFinite(data.public_repos) &&
      typeof data.followers === 'number' &&
      Number.isFinite(data.followers) &&
      typeof data.created_at === 'string' &&
      !Number.isNaN(Date.parse(data.created_at))
  );
}

function isValidGitHubRepos(data) {
  return Array.isArray(data);
}

function isValidLeetCodeProfile(data) {
  return Boolean(
    data &&
      typeof data === 'object' &&
      !Array.isArray(data.errors) &&
      typeof data.totalSolved === 'number' &&
      Number.isFinite(data.totalSolved) &&
      typeof data.easySolved === 'number' &&
      Number.isFinite(data.easySolved) &&
      typeof data.mediumSolved === 'number' &&
      Number.isFinite(data.mediumSolved) &&
      typeof data.hardSolved === 'number' &&
      Number.isFinite(data.hardSolved)
  );
}

/* ─── Formatting & Kinetic Counters ────────────────────────────────────────── */
function formatStat(n) {
  if (typeof n !== 'number' || !Number.isFinite(n)) return '—';
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(Math.round(n));
}

function animateMetricNumber(el, target, formatter = formatStat, durationMs = 680) {
  if (!el || typeof target !== 'number' || !Number.isFinite(target)) {
    if (el) el.textContent = '—';
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const runAnimation = () => {
    if (prefersReducedMotion || target === 0) {
      el.textContent = formatter(target);
      return;
    }

    const startTime = performance.now();
    const tick = (now) => {
      const elapsed = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(target * eased);
      el.textContent = formatter(current);
      if (elapsed < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = formatter(target);
      }
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runAnimation();
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
  } else {
    runAnimation();
  }
}

function setCardState(card, state, statusKey, statusText) {
  card.setAttribute('data-state', state);
  const pill = card.querySelector(`[data-status-pill="${statusKey}"]`);
  if (pill && statusText) {
    pill.textContent = statusText;
  }
}

/* ─── Circular LeetCode Progress Ring ──────────────────────────────────────── */
function updateLeetCodeRing(card, { totalSolved, easySolved, mediumSolved, hardSolved }) {
  const ringEl = card.querySelector('.lc-ring-svg');
  const easyArc = card.querySelector('.js-lc-arc-easy');
  const medArc = card.querySelector('.js-lc-arc-medium');
  const hardArc = card.querySelector('.js-lc-arc-hard');
  if (!ringEl || !easyArc || !medArc || !hardArc) return;

  ringEl.classList.remove('skel-ring');

  const denom = easySolved + mediumSolved + hardSolved;
  if (denom <= 0) {
    [easyArc, medArc, hardArc].forEach((arc) => {
      arc.style.strokeDasharray = `0 ${RING_CIRCUMFERENCE.toFixed(2)}`;
      arc.style.strokeDashoffset = '0';
    });
    ringEl.setAttribute('aria-label', '0 LeetCode problems solved yet');
    return;
  }

  const easyLen = (easySolved / denom) * RING_CIRCUMFERENCE;
  const medLen = (mediumSolved / denom) * RING_CIRCUMFERENCE;
  const hardLen = (hardSolved / denom) * RING_CIRCUMFERENCE;

  const setSegment = (el, len, offset) => {
    const gap = Math.max(RING_CIRCUMFERENCE - len, 0);
    el.style.strokeDasharray = `${len.toFixed(2)} ${gap.toFixed(2)}`;
    el.style.strokeDashoffset = `${(-offset).toFixed(2)}`;
  };

  requestAnimationFrame(() => {
    setSegment(easyArc, easyLen, 0);
    setSegment(medArc, medLen, easyLen);
    setSegment(hardArc, hardLen, easyLen + medLen);
  });

  ringEl.setAttribute(
    'aria-label',
    `${totalSolved} problems solved: ${easySolved} easy, ${mediumSolved} medium, ${hardSolved} hard`
  );
}

/* ─── GitHub Loader ────────────────────────────────────────────────────────── */
async function loadGitHub() {
  if (ghStarted) return;
  const card = document.getElementById('gh-card');
  if (!card) return;
  ghStarted = true;

  // Bind graceful chart fallback
  const chartImg = card.querySelector('.js-gh-chart');
  const chartFallback = card.querySelector('.js-gh-chart-fallback');
  if (chartImg) {
    chartImg.addEventListener('error', () => {
      chartImg.closest('.gh-graph-scroll')?.setAttribute('hidden', '');
      if (chartFallback) chartFallback.hidden = false;
    });
  }

  const cfg = CODING_CONFIG.github;
  setCardState(card, 'loading', 'gh', 'SYNCING LIVE DATA');

  let profile = cacheGet(cfg.cacheKey, cfg.cacheTtl, isValidGitHubProfile);
  let repos = cacheGet(cfg.reposCacheKey, cfg.cacheTtl, isValidGitHubRepos);
  const fromCache = Boolean(profile);

  if (!profile) {
    const [profileResult, reposResult] = await Promise.allSettled([
      fetchJson(cfg.apiUrl, 7000),
      repos ? Promise.resolve(repos) : fetchJson(cfg.reposApiUrl, 7000)
    ]);

    if (profileResult.status === 'fulfilled' && isValidGitHubProfile(profileResult.value)) {
      profile = profileResult.value;
      cacheSet(cfg.cacheKey, profile);
    }

    if (reposResult.status === 'fulfilled' && isValidGitHubRepos(reposResult.value)) {
      repos = reposResult.value;
      cacheSet(cfg.reposCacheKey, repos);
    }
  } else if (!repos) {
    // Profile cached; refresh repos quietly only if needed
    try {
      const fetchedRepos = await fetchJson(cfg.reposApiUrl, 7000);
      if (isValidGitHubRepos(fetchedRepos)) {
        repos = fetchedRepos;
        cacheSet(cfg.reposCacheKey, repos);
      }
    } catch {
      // Non-critical if repos endpoint rate-limits
    }
  }

  if (!profile) {
    setCardState(card, 'error', 'gh', 'OFFLINE FALLBACK');
    return;
  }

  // Profile identity details (avatar & bio only if genuinely present)
  const nameEl = card.querySelector('.js-gh-name');
  if (nameEl && typeof profile.name === 'string' && profile.name.trim()) {
    nameEl.textContent = profile.name.trim();
  }

  const bioEl = card.querySelector('.js-gh-bio');
  if (bioEl && typeof profile.bio === 'string' && profile.bio.trim()) {
    bioEl.textContent = profile.bio.trim();
    bioEl.hidden = false;
  }

  const avatarEl = card.querySelector('.js-gh-avatar');
  const fallbackIconEl = card.querySelector('.js-gh-fallback-icon');
  if (avatarEl && typeof profile.avatar_url === 'string' && profile.avatar_url.startsWith('https://')) {
    avatarEl.alt = `${profile.login || cfg.username} GitHub avatar`;
    avatarEl.addEventListener(
      'load',
      () => {
        avatarEl.hidden = false;
        if (fallbackIconEl) fallbackIconEl.hidden = true;
      },
      { once: true }
    );
    avatarEl.addEventListener(
      'error',
      () => {
        avatarEl.hidden = true;
        if (fallbackIconEl) fallbackIconEl.hidden = false;
      },
      { once: true }
    );
    avatarEl.src = profile.avatar_url;
    if (avatarEl.complete && avatarEl.naturalWidth > 0) {
      avatarEl.hidden = false;
      if (fallbackIconEl) fallbackIconEl.hidden = true;
    }
  }

  // Enrich matching featured repo languages if returned cleanly by API
  if (Array.isArray(repos)) {
    repos.forEach((repo) => {
      if (!repo || typeof repo.name !== 'string') return;
      const itemEl = card.querySelector(`.gh-repo-item[data-repo-name="${CSS.escape(repo.name)}"]`);
      if (!itemEl) return;
      const langEl = itemEl.querySelector('.gh-repo-lang');
      if (langEl && typeof repo.language === 'string' && repo.language.trim()) {
        langEl.textContent = repo.language.trim();
      }
    });
  }

  // Animate stats
  const reposEl = card.querySelector('[data-gh="repos"]');
  const followersEl = card.querySelector('[data-gh="followers"]');
  const sinceEl = card.querySelector('[data-gh="member-since"]');
  const memberYear = new Date(profile.created_at).getFullYear();

  animateMetricNumber(reposEl, profile.public_repos, formatStat);
  animateMetricNumber(followersEl, profile.followers, formatStat);
  animateMetricNumber(sinceEl, memberYear, (y) => String(Math.round(y)), 500);

  setCardState(card, 'loaded', 'gh', fromCache ? 'CACHED LIVE' : 'LIVE SYNCED');
}

/* ─── LeetCode Loader ──────────────────────────────────────────────────────── */
async function loadLeetCode() {
  if (lcStarted) return;
  const card = document.getElementById('lc-card');
  if (!card) return;
  lcStarted = true;

  const cfg = CODING_CONFIG.leetcode;
  setCardState(card, 'loading', 'lc', 'SYNCING LIVE DATA');

  let data = cacheGet(cfg.cacheKey, cfg.cacheTtl, isValidLeetCodeProfile);
  const fromCache = Boolean(data);

  if (!data) {
    try {
      const fetched = await fetchJson(cfg.apiUrl, 9000);
      if (!isValidLeetCodeProfile(fetched)) {
        throw new Error('Malformed LeetCode profile response');
      }
      data = fetched;
      cacheSet(cfg.cacheKey, data);
    } catch {
      setCardState(card, 'error', 'lc', 'OFFLINE FALLBACK');
      return;
    }
  }

  animateMetricNumber(card.querySelector('[data-lc="solved"]'), data.totalSolved, formatStat);
  animateMetricNumber(card.querySelector('[data-lc="easy"]'), data.easySolved, formatStat);
  animateMetricNumber(card.querySelector('[data-lc="medium"]'), data.mediumSolved, formatStat);
  animateMetricNumber(card.querySelector('[data-lc="hard"]'), data.hardSolved, formatStat);

  const rankEl = card.querySelector('[data-lc="ranking"]');
  if (rankEl) {
    if (typeof data.ranking === 'number' && data.ranking > 0) {
      animateMetricNumber(rankEl, data.ranking, (n) => `#${Math.round(n).toLocaleString()}`, 700);
    } else {
      rankEl.textContent = '—';
    }
  }

  updateLeetCodeRing(card, data);

  // Recent submission (prefer Accepted submission when statusDisplay is available)
  const titleEl = card.querySelector('[data-lc="recent-title"]');
  const langEl = card.querySelector('[data-lc="recent-lang"]');
  const submissions = Array.isArray(data.recentSubmissions) ? data.recentSubmissions : [];
  const recent =
    submissions.find((s) => s && s.statusDisplay === 'Accepted' && typeof s.title === 'string' && s.title.trim()) ||
    submissions.find((s) => s && typeof s.title === 'string' && s.title.trim()) ||
    null;

  if (recent) {
    if (titleEl) titleEl.textContent = recent.title.trim();
    if (langEl && typeof recent.lang === 'string' && recent.lang.trim()) {
      langEl.textContent = recent.lang.trim().toUpperCase();
      langEl.hidden = false;
    }
  } else {
    if (titleEl) titleEl.textContent = 'View full history on LeetCode';
    if (langEl) langEl.hidden = true;
  }

  setCardState(card, 'loaded', 'lc', fromCache ? 'CACHED LIVE' : 'LIVE SYNCED');
}

/* ─── Static-Friendly Platform Fallback Cards ──────────────────────────────── */
function initCodeChef() {
  const card = document.getElementById('cc-card');
  if (card) card.setAttribute('data-state', 'loaded');
}

function initGFG() {
  const card = document.getElementById('gfg-card');
  if (card) card.setAttribute('data-state', 'loaded');
}

/* ─── Public Entry Point ───────────────────────────────────────────────────── */
export function initCodingActivity() {
  // Progressive, non-blocking startup after first paint
  requestAnimationFrame(() => {
    setTimeout(() => {
      void loadGitHub();
      void loadLeetCode();
      initCodeChef();
      initGFG();
    }, 220);
  });
}
