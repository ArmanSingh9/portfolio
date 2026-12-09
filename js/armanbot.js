/**
 * ARMANBOT — CLIENT-SIDE PORTFOLIO RETRIEVAL ASSISTANT & 3D KNOWLEDGE GRAPH
 * Arman Singh — Portfolio
 *
 * Implements 100% browser-local information retrieval:
 *   1. Text normalization & technical token preservation
 *   2. Tokenization & English/Hinglish stopword filtering
 *   3. English + Hinglish synonym expansion
 *   4. Corpus-wide TF-IDF weighting & cosine similarity
 *   5. Curated keyword overlap scoring & confidence thresholding
 * No external LLMs, paid APIs, or secret keys.
 */

import {
  KNOWLEDGE_DOCS,
  KNOWLEDGE_NODES,
  STOPWORDS,
  SUGGESTED_QUESTIONS,
  SYNONYM_MAP
} from './portfolio-knowledge.js';

const CONFIDENCE_THRESHOLD = 0.14;
const GREETING_TERMS = new Set(['hi', 'hello', 'hey', 'hii', 'namaste', 'yo', 'sup']);

/* ─── 1. Normalization & Tokenization ─────────────────────────────────────── */
export function normalizeText(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/c\+\+/g, ' cpp ')
    .replace(/c#/g, ' csharp ')
    .replace(/node\.js/g, ' nodejs ')
    .replace(/express\.js/g, ' expressjs ')
    .replace(/react\.js/g, ' reactjs ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenize(normalized) {
  if (!normalized) return [];
  const raw = normalized.split(' ').filter(Boolean);
  const filtered = raw.filter((tok) => !STOPWORDS.has(tok));
  return filtered.length > 0 ? filtered : raw;
}

function expandTokensWithWeights(tokens) {
  const weights = new Map();
  const addWeight = (term, w) => {
    weights.set(term, (weights.get(term) || 0) + w);
  };

  tokens.forEach((tok) => {
    addWeight(tok, 1.0);
    const mapped = SYNONYM_MAP[tok];
    if (Array.isArray(mapped)) {
      mapped.forEach((syn) => {
        if (syn !== tok) addWeight(syn, 0.72);
      });
    }
  });

  return weights;
}

/* ─── 2. Precomputed TF-IDF Index ─────────────────────────────────────────── */
function buildTfIdfIndex(docs) {
  const N = docs.length;
  const df = new Map();
  const docTokenCounts = docs.map((doc) => {
    const combined = `${doc.title} ${doc.keywords.join(' ')} ${doc.keywords.join(' ')} ${doc.content}`;
    const tokens = tokenize(normalizeText(combined));
    const counts = new Map();
    const seen = new Set();

    tokens.forEach((t) => {
      counts.set(t, (counts.get(t) || 0) + 1);
      if (!seen.has(t)) {
        seen.add(t);
        df.set(t, (df.get(t) || 0) + 1);
      }
    });
    return { doc, counts, length: Math.max(tokens.length, 1), keywordSet: new Set(doc.keywords) };
  });

  const idf = new Map();
  df.forEach((freq, term) => {
    idf.set(term, Math.log((N + 1) / (freq + 1)) + 1);
  });

  const docVectors = docTokenCounts.map(({ doc, counts, length, keywordSet }) => {
    const vec = new Map();
    let normSq = 0;
    counts.forEach((count, term) => {
      const weight = (count / length) * (idf.get(term) || 1);
      vec.set(term, weight);
      normSq += weight * weight;
    });
    return {
      doc,
      vec,
      norm: Math.sqrt(normSq) || 1,
      keywordSet
    };
  });

  return { idf, docVectors };
}

const INDEX = buildTfIdfIndex(KNOWLEDGE_DOCS);

/* ─── 3. Cosine Similarity & Retrieval Scoring ────────────────────────────── */
export function retrievePortfolioAnswer(rawQuery) {
  const normalized = normalizeText(rawQuery);
  const rawWords = normalized.split(' ').filter(Boolean);

  if (rawWords.length === 0) {
    return {
      matched: false,
      confidence: 0,
      doc: null,
      nodes: [],
      answer: 'Please enter a question about Arman Singh’s projects, skills, education, certifications, or contact links.',
      links: []
    };
  }

  // Handle pure short greetings politely
  if (rawWords.length <= 2 && rawWords.every((w) => GREETING_TERMS.has(w))) {
    return {
      matched: true,
      confidence: 0.95,
      doc: { id: 'greeting', title: 'Welcome', nodes: ['about', 'projects', 'skills'] },
      nodes: ['about', 'projects', 'skills'],
      answer:
        "Hello! I'm ArmanBot, a local retrieval-based portfolio assistant running entirely in your browser. Ask me about Arman's projects (Basic Container System, TemplateHub, DSAverse), skills, education at LPU, certifications, or contact details.",
      links: [
        { label: 'About Arman', href: '#about', type: 'section' },
        { label: 'Explore Projects', href: '#projects', type: 'section' }
      ]
    };
  }

  const baseTokens = tokenize(normalized);
  const queryWeights = expandTokensWithWeights(baseTokens);

  // Build normalized query TF-IDF vector
  const queryVec = new Map();
  let totalQWeight = 0;
  queryWeights.forEach((w) => {
    totalQWeight += w;
  });
  totalQWeight = totalQWeight || 1;

  let qNormSq = 0;
  queryWeights.forEach((w, term) => {
    const termIdf = INDEX.idf.get(term) || 1;
    const tfidf = (w / totalQWeight) * termIdf;
    queryVec.set(term, tfidf);
    qNormSq += tfidf * tfidf;
  });
  const qNorm = Math.sqrt(qNormSq) || 1;

  // Score every document
  let best = { score: 0, entry: null };

  for (const entry of INDEX.docVectors) {
    let dot = 0;
    queryVec.forEach((qVal, term) => {
      const dVal = entry.vec.get(term);
      if (dVal) dot += qVal * dVal;
    });
    const cosineSim = dot / (qNorm * entry.norm);

    // Keyword overlap score (using expanded query terms)
    let matchedKwWeight = 0;
    queryWeights.forEach((w, term) => {
      if (entry.keywordSet.has(term)) {
        matchedKwWeight += w;
      }
    });
    const kwScore = Math.min(matchedKwWeight / Math.max(baseTokens.length, 1), 1);

    // Gentle phrase match bonus for exact project/platform names
    let phraseBoost = 0;
    const lowerTitle = entry.doc.title.toLowerCase();
    if (normalized.includes('templatehub') && lowerTitle.includes('templatehub')) phraseBoost = 0.25;
    if (normalized.includes('dsaverse') && lowerTitle.includes('dsaverse')) phraseBoost = 0.25;
    if (normalized.includes('container') && lowerTitle.includes('container')) phraseBoost = 0.2;
    if (normalized.includes('resume') && entry.doc.id === 'resume-document') phraseBoost = 0.22;

    const score = Math.min(0.68 * cosineSim + 0.32 * kwScore + phraseBoost, 1);

    if (score > best.score) {
      best = { score, entry };
    }
  }

  // Guard against generic questions that only share the word "arman" with unrelated topics
  const nonIdentityTokens = baseTokens.filter(
    (t) => t !== 'arman' && t !== 'singh' && t !== 'tell' && t !== 'what' && t !== 'show' && t !== 'explain'
  );
  const matchedSpecificDomain =
    nonIdentityTokens.length === 0 ||
    nonIdentityTokens.some((tok) => {
      if (best.entry?.keywordSet.has(tok) || best.entry?.vec.has(tok)) return true;
      const syns = SYNONYM_MAP[tok];
      return Array.isArray(syns) && syns.some((s) => best.entry?.keywordSet.has(s) || best.entry?.vec.has(s));
    });

  if (!best.entry || best.score < CONFIDENCE_THRESHOLD || !matchedSpecificDomain) {
    return {
      matched: false,
      confidence: Number(best.score.toFixed(2)),
      doc: null,
      nodes: ['about', 'projects', 'skills'],
      answer:
        "I couldn't find verified information matching that question in Arman's portfolio. ArmanBot uses local retrieval over Arman's verified portfolio content (not an external LLM) — try asking about his projects, technical stack, LPU education, certifications, coding profiles, resume, or contact info.",
      links: [
        { label: 'View Projects', href: '#projects', type: 'section' },
        { label: 'View Skills', href: '#skills', type: 'section' },
        { label: 'Contact Arman', href: '#contact', type: 'section' }
      ]
    };
  }

  const matchedDoc = best.entry.doc;
  return {
    matched: true,
    confidence: Number(best.score.toFixed(2)),
    doc: matchedDoc,
    nodes: matchedDoc.nodes,
    answer: matchedDoc.answer,
    links: matchedDoc.links || []
  };
}

/* ─── 4. Interactive 3D Knowledge Graph Visualization ─────────────────────── */
function initKnowledgeGraph(onNodeSelect) {
  const stageEl = document.getElementById('kb-stage');
  const nodesLayer = document.getElementById('kb-nodes-layer');
  const linesSvg = document.getElementById('kb-lines-svg');
  if (!stageEl || !nodesLayer || !linesSvg) {
    return { highlightNodes: () => {} };
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = KNOWLEDGE_NODES.length;

  // Fibonacci sphere node coordinates
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points = KNOWLEDGE_NODES.map((node, i) => {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `kb-node kb-node--${node.color}`;
    btn.setAttribute('data-node-id', node.id);
    btn.setAttribute('aria-label', `Ask ArmanBot about ${node.label}`);
    btn.innerHTML = `<span class="kb-node-dot" aria-hidden="true"></span><span>${node.label}</span>`;
    btn.addEventListener('click', () => {
      if (draggingDistance > 6) {
        draggingDistance = 0;
        return;
      }
      onNodeSelect(node.prompt, node.id);
    });
    nodesLayer.appendChild(btn);

    return { node, bx: x, by: y, bz: z, px: 0, py: 0, depth: 0, el: btn };
  });

  // Connect nearby ring + cross-links cleanly
  const edges = [];
  for (let i = 0; i < N; i += 1) {
    edges.push([i, (i + 1) % N]);
    if (i < N / 2) {
      edges.push([i, (i + 3) % N]);
    }
  }

  const lineEls = edges.map(([a, b]) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('class', 'kb-edge');
    line.setAttribute('data-edge-a', KNOWLEDGE_NODES[a].id);
    line.setAttribute('data-edge-b', KNOWLEDGE_NODES[b].id);
    linesSvg.appendChild(line);
    return { a, b, el: line };
  });

  let rotX = 0.22;
  let rotY = 0.45;
  let velX = 0.0012;
  let velY = 0.0042;
  let isHovering = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let draggingDistance = 0;
  let isVisible = true;
  let rafId = 0;

  function renderFrame() {
    const rect = stageEl.getBoundingClientRect();
    const width = rect.width || 340;
    const height = rect.height || 340;
    const radius = Math.min(width, height) * 0.34;
    const cx = width / 2;
    const cy = height / 2;
    const fov = radius * 3.1;

    linesSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    points.forEach((pt) => {
      const x1 = pt.bx * cosY - pt.bz * sinY;
      const z1 = pt.bx * sinY + pt.bz * cosY;
      const y2 = pt.by * cosX - z1 * sinX;
      const z2 = pt.by * sinX + z1 * cosX;

      const worldZ = z2 * radius;
      const scale = fov / (fov - worldZ);
      pt.px = cx + x1 * radius * scale;
      pt.py = cy + y2 * radius * scale;
      pt.depth = z2; // [-1..1], +1 is front

      const depthNorm = (z2 + 1) / 2;
      const nodeScale = 0.78 + depthNorm * 0.32;
      const opacity = 0.55 + depthNorm * 0.45;

      pt.el.style.transform = `translate3d(${pt.px.toFixed(1)}px, ${pt.py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${nodeScale.toFixed(3)})`;
      pt.el.style.opacity = pt.el.classList.contains('is-highlighted') ? '1' : opacity.toFixed(2);
      pt.el.style.zIndex = String(Math.round(depthNorm * 20) + (pt.el.classList.contains('is-highlighted') ? 30 : 1));
    });

    lineEls.forEach(({ a, b, el }) => {
      el.setAttribute('x1', points[a].px.toFixed(1));
      el.setAttribute('y1', points[a].py.toFixed(1));
      el.setAttribute('x2', points[b].px.toFixed(1));
      el.setAttribute('y2', points[b].py.toFixed(1));
    });
  }

  function tick() {
    if (!isVisible || document.hidden) {
      rafId = 0;
      return;
    }

    if (!isDragging && !prefersReducedMotion) {
      if (isHovering) {
        velX *= 0.88;
        velY *= 0.88;
      } else {
        velX = velX * 0.96 + 0.0008 * 0.04;
        velY = velY * 0.96 + 0.0042 * 0.04;
      }
      rotX += velX;
      rotY += velY;
    }

    renderFrame();
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }
  }

  stageEl.addEventListener('pointerenter', () => {
    isHovering = true;
  });

  stageEl.addEventListener('pointerleave', () => {
    isHovering = false;
  });

  stageEl.addEventListener('pointerdown', (e) => {
    isDragging = true;
    draggingDistance = 0;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    if (!e.target.closest('.kb-node')) {
      stageEl.classList.add('is-dragging');
      stageEl.setPointerCapture?.(e.pointerId);
    }
  });

  stageEl.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    draggingDistance += Math.abs(dx) + Math.abs(dy);
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    if (draggingDistance <= 5) return;
    stageEl.classList.add('is-dragging');
    velY = dx * 0.0055;
    velX = -dy * 0.0055;
    rotY += velY;
    rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
    if (prefersReducedMotion) renderFrame();
  });

  const endDrag = () => {
    isDragging = false;
    stageEl.classList.remove('is-dragging');
    setTimeout(() => {
      draggingDistance = 0;
    }, 0);
  };
  stageEl.addEventListener('pointerup', endDrag);
  stageEl.addEventListener('pointercancel', endDrag);

  window.addEventListener('resize', renderFrame, { passive: true });

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible && !document.hidden && !rafId && !prefersReducedMotion) {
          rafId = requestAnimationFrame(tick);
        } else if (isVisible && prefersReducedMotion) {
          renderFrame();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(stageEl);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    } else if (!document.hidden && isVisible && !rafId && !prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }
  });

  renderFrame();
  if (!prefersReducedMotion) {
    rafId = requestAnimationFrame(tick);
  }

  return {
    highlightNodes(activeIds = []) {
      const activeSet = new Set(activeIds);
      points.forEach((pt) => {
        pt.el.classList.toggle('is-highlighted', activeSet.has(pt.node.id));
      });
      lineEls.forEach(({ el }) => {
        const aId = el.getAttribute('data-edge-a');
        const bId = el.getAttribute('data-edge-b');
        const active = activeSet.has(aId) && activeSet.has(bId);
        const partial = activeSet.has(aId) || activeSet.has(bId);
        el.classList.toggle('is-active', active);
        el.classList.toggle('is-partial', !active && partial);
      });
      renderFrame();
    }
  };
}

/* ─── 5. Chat UI & Processing Pipeline Controller ─────────────────────────── */
function smoothScrollToAnchor(targetId) {
  const targetSection = document.querySelector(targetId);
  if (!targetSection) return;
  const header = document.getElementById('site-header');
  const headerBottom = header ? header.getBoundingClientRect().bottom + 14 : 92;
  const top = targetSection.getBoundingClientRect().top + window.scrollY - headerBottom;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion ? 'auto' : 'smooth'
  });
  history.pushState(null, '', targetId);
}

export function initArmanBot() {
  const sectionEl = document.getElementById('ask');
  const messagesEl = document.getElementById('armanbot-messages');
  const formEl = document.getElementById('armanbot-form');
  const inputEl = document.getElementById('armanbot-input');
  const clearBtn = document.getElementById('armanbot-clear');
  const chipsContainer = document.getElementById('armanbot-suggestions');
  const stepsEls = sectionEl ? Array.from(sectionEl.querySelectorAll('.kb-step')) : [];
  const statusNoteEl = document.getElementById('kb-pipeline-note');

  if (!sectionEl || !messagesEl || !formEl || !inputEl) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pendingTimers = [];

  function clearPendingTimers() {
    pendingTimers.forEach((id) => clearTimeout(id));
    pendingTimers = [];
  }

  function setPipelineStage(stageName, noteText = '') {
    const order = ['understand', 'retrieve', 'answer'];
    const targetIdx = order.indexOf(stageName);
    stepsEls.forEach((stepEl) => {
      const idx = order.indexOf(stepEl.getAttribute('data-step'));
      stepEl.classList.toggle('is-active', idx === targetIdx);
      stepEl.classList.toggle('is-done', targetIdx > -1 && idx < targetIdx);
    });
    if (statusNoteEl && noteText) {
      statusNoteEl.textContent = noteText;
    }
  }

  function appendMessage({ role, text, links = [], meta = '' }) {
    const row = document.createElement('div');
    row.className = `chat-msg chat-msg--${role}`;

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';

    const p = document.createElement('p');
    p.className = 'chat-bubble-text';
    p.textContent = text;
    bubble.appendChild(p);

    if (links.length > 0) {
      const linksWrap = document.createElement('div');
      linksWrap.className = 'chat-source-links';

      links.forEach((lnk) => {
        const a = document.createElement('a');
        a.className = 'chat-source-pill';
        a.href = lnk.href;
        a.textContent = lnk.label;
        if (lnk.type === 'external') {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          if (lnk.download) a.setAttribute('download', 'Arman_Singh_Resume.pdf');
        } else if (lnk.href.startsWith('#')) {
          a.addEventListener('click', (e) => {
            e.preventDefault();
            smoothScrollToAnchor(lnk.href);
          });
        }
        linksWrap.appendChild(a);
      });

      bubble.appendChild(linksWrap);
    }

    if (meta) {
      const metaEl = document.createElement('span');
      metaEl.className = 'chat-msg-meta';
      metaEl.textContent = meta;
      bubble.appendChild(metaEl);
    }

    row.appendChild(bubble);
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function appendTypingIndicator() {
    const row = document.createElement('div');
    row.className = 'chat-msg chat-msg--bot chat-msg--typing';
    row.setAttribute('aria-label', 'ArmanBot is searching portfolio knowledge');
    row.innerHTML = `
      <div class="chat-bubble chat-bubble--typing">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return row;
  }

  function renderWelcomeMessage() {
    messagesEl.innerHTML = '';
    appendMessage({
      role: 'bot',
      text:
        "Hi! I'm ArmanBot — a local retrieval-based portfolio assistant powered by TF-IDF & cosine similarity inside your browser. Pick a prompt below or ask in English or Hinglish.",
      meta: 'Local IR Engine • Verified Portfolio Data Only'
    });
  }

  const graph = initKnowledgeGraph((promptText) => {
    askQuestion(promptText);
  });

  function askQuestion(rawText) {
    const query = rawText.trim();
    if (!query) return;

    clearPendingTimers();
    messagesEl.querySelectorAll('.chat-msg--typing').forEach((n) => n.remove());

    appendMessage({ role: 'user', text: query });
    inputEl.value = '';

    const result = retrievePortfolioAnswer(query);
    graph.highlightNodes(result.nodes);

    if (prefersReducedMotion) {
      setPipelineStage('answer', result.matched ? `Matched: ${result.doc.title}` : 'No exact match in local corpus');
      appendMessage({
        role: 'bot',
        text: result.answer,
        links: result.links,
        meta: result.matched
          ? `Local Retrieval • ${result.doc.title} (${Math.round(result.confidence * 100)}% relevance)`
          : 'Local Retrieval • Out of portfolio scope'
      });
      return;
    }

    const typingRow = appendTypingIndicator();
    setPipelineStage('understand', 'Normalizing tokens & Hinglish synonyms...');

    pendingTimers.push(
      setTimeout(() => {
        setPipelineStage('retrieve', 'Scoring TF-IDF vectors & cosine similarity...');
      }, 160)
    );

    pendingTimers.push(
      setTimeout(() => {
        typingRow.remove();
        setPipelineStage(
          'answer',
          result.matched ? `Matched: ${result.doc.title}` : 'No verified portfolio match found'
        );
        appendMessage({
          role: 'bot',
          text: result.answer,
          links: result.links,
          meta: result.matched
            ? `Local Retrieval • ${result.doc.title} (${Math.round(result.confidence * 100)}% relevance)`
            : 'Local Retrieval • Verified Portfolio Data Only'
        });
      }, 360)
    );
  }

  // Render suggested question pills
  if (chipsContainer) {
    chipsContainer.innerHTML = '';
    SUGGESTED_QUESTIONS.forEach((question) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'armanbot-chip';
      chip.textContent = question;
      chip.addEventListener('click', () => askQuestion(question));
      chipsContainer.appendChild(chip);
    });
  }

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    askQuestion(inputEl.value);
  });

  clearBtn?.addEventListener('click', () => {
    clearPendingTimers();
    graph.highlightNodes([]);
    setPipelineStage('', 'Drag the 3D nodes or ask any question.');
    renderWelcomeMessage();
    inputEl.focus();
  });

  renderWelcomeMessage();
}
