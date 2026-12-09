# Arman Singh — Developer Portfolio

Personal portfolio website for **Arman Singh**, B.Tech Computer Science and Engineering student at **Lovely Professional University (LPU)**, showcasing systems-level C programming, full-stack web applications, competitive programming profiles, certifications, and a browser-local portfolio assistant (**ArmanBot**).

Built with pure **HTML5**, **CSS3**, and **ES-Module Vanilla JavaScript** — zero build tools required, fully static and ready for **GitHub Pages**.

---

## Key Features

- **Floating Capsule Navbar:** Centered capsule navigation (`as.` brand mark), smooth anchor scrolling, active section tracking, resume tooltip, theme selector dots, compact Light/Dark mode menu, and an accessible mobile drawer with keyboard focus trap.
- **Interactive 3D Hero Workspace:** Two-column Neo-Brutalist hero with typing/deleting role animations, status indicator (`Open to internships`), and a Three.js interactive 3D developer workspace with static SVG fallback.
- **5-Theme Switcher:** Supports **Electric Blue** (default), **Purple Mint**, **Cherry Sunset**, **Light Paper**, and **High-Contrast Dark** modes using the View Transitions API (with CSS fallback), `Shift+T` keyboard shortcut, and pre-paint `localStorage` persistence.
- **Creative About Section:** Tilted Polaroid portrait frame, skill identity stickers, *Currently Exploring* panel, animated verified highlights (`3 Featured Projects`, `7 Certifications`, `6.80 CGPA`), and resume download CTA.
- **Interactive 3D Technology Globe:** Fibonacci-sphere 3D skill projection across 22+ technologies (`js/skills-data.js`) paired with 7 expandable skill category cards, momentum drag, offscreen/tab-hidden pausing, and static fallback.
- **Interactive Project Showcase:** Case-study showcase for **Basic Container System**, **TemplateHub**, and **DSAverse** (highlighting 5-member team Admin Panel architecture), illustrative terminal/browser previews, real screenshots, subtle tilt, and an accessible case-study modal.
- **Developer Coding Activity Dashboard:** Live public API cards for **GitHub** (`ArmanSingh9`) and **LeetCode** (`ArmanSingh9` with Easy/Medium/Hard breakdown and SVG circular progress ring), alongside **CodeChef** (`arman_singh02`) and **GeeksforGeeks** (`armansingh`) cards with `localStorage` caching, request timeouts, schema validation, and profile-link fallbacks.
- **Education Timeline:** Alternating Neo-Brutalist timeline with scroll-driven progress spine covering LPU (B.Tech CSE) and Shree Jee International School (Class XII & Class X).
- **Interactive Certification Gallery:** 7 verified certifications (5 3D flip cards backed by certificate images + 2 course records without fake images) and a fullscreen viewer modal with `100%`–`250%` zoom controls.
- **ArmanBot (Local Retrieval Assistant):** 100% browser-side portfolio Q&A powered by text normalization, English/Hinglish synonym expansion, TF-IDF weighting, cosine similarity, confidence thresholding, an 8-node interactive 3D knowledge graph, and clickable section source links — no paid APIs or external LLMs.
- **Closing Contact & Footer:** High-contrast closing section with animated paper airplane SVG trail, clickable email + one-click copy confirmation, verified social/resume links, `as.` footer mark, dynamic copyright year, and animated Back to Top button.

---

## Project Structure

```text
Portfolio/
├── index.html                  # Main single-page semantic HTML document
├── README.md                   # Repository documentation
├── DESIGN_SYSTEM.md            # Neo-Brutalist color, typography & component specs
├── FINAL_REPORT.md             # Implementation & QA summary
├── assets/
│   ├── certificates/           # Verified certificate images (5 files)
│   ├── docs/                   # Verified resume PDF & preview
│   ├── images/                 # Portrait & SVG favicon
│   └── projects/               # Project screenshots
├── css/
│   ├── variables.css           # Design tokens & fluid type scale
│   ├── base.css                # Reset, base typography & .sr-only utility
│   ├── theme.css               # 5-theme View Transitions & polarity overrides
│   ├── components.css          # Reusable buttons, kickers, containers
│   ├── navbar.css              # Floating capsule navbar & mobile drawer
│   ├── hero.css                # Hero layout, stickers & 3D stage
│   ├── about.css               # Polaroid card, exploring panel & stats
│   ├── skills.css              # 3D Fibonacci globe & expandable skill cards
│   ├── projects.css            # Showcase cards, previews & case-study modal
│   ├── coding-activity.css     # Dashboard cards, SVG ring & skeleton shimmers
│   ├── education.css           # Scroll-driven alternating timeline
│   ├── certifications.css      # 3D flip cards & fullscreen zoom modal
│   ├── armanbot.css            # 3D knowledge graph & Neo-Brutalist chat UI
│   ├── contact.css             # Closing contact card, paper plane SVG & footer
│   └── motion.css              # Scroll progress bar, custom cursor & reveals
└── js/
    ├── main.js                 # Application bootstrap
    ├── theme.js                # Multi-theme & View Transitions controller
    ├── navbar.js               # Navigation, scroll compaction & focus trap
    ├── hero.js                 # Role typer & Three.js 3D workspace
    ├── about.js                # Animated verified highlight counters
    ├── skills-data.js          # Centralized technical skills & icons
    ├── skills.js               # 3D Fibonacci sphere & accordion controller
    ├── education.js            # Scroll-driven timeline progress
    ├── projects-data.js        # Centralized project & case-study data
    ├── projects.js             # Showcase renderer, tilt & case-study modal
    ├── coding-activity.js      # Validated GitHub/LeetCode fetchers & SVG ring
    ├── portfolio-knowledge.js  # Verified corpus & English/Hinglish lexicon
    ├── armanbot.js             # TF-IDF/cosine IR engine & 3D knowledge graph
    ├── certifications.js       # 3D flip gallery & fullscreen zoom modal
    ├── contact.js              # Clipboard copy & smooth Back to Top
    └── motion.js               # Scroll progress, cursor, stagger & magnetic CTAs
```

---

## Local Development

Because the site uses native ES modules (`<script type="module" src="js/main.js">`), serve it over a local HTTP server rather than opening `index.html` via `file://`:

```bash
# Option 1: Python
python -m http.server 8080

# Option 2: Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.

---

## Deploying to GitHub Pages

1. Push the repository to GitHub (`main` branch).
2. Go to **Repository → Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose **Branch:** `main` and **Folder:** `/ (root)`, then save.
5. Your site will be published at:
   `https://armansingh9.github.io/portfolio/`

---

## Verified Links

- **GitHub:** [github.com/ArmanSingh9](https://github.com/ArmanSingh9)
- **LinkedIn:** [linkedin.com/in/arman-singh9a3](https://www.linkedin.com/in/arman-singh9a3/)
- **LeetCode:** [leetcode.com/u/ArmanSingh9](https://leetcode.com/u/ArmanSingh9/)
- **CodeChef:** [codechef.com/users/arman_singh02](https://www.codechef.com/users/arman_singh02)
- **GeeksforGeeks:** [geeksforgeeks.org/profile/armansingh](https://www.geeksforgeeks.org/profile/armansingh)
- **Email:** `arman9ram03@email.com`
