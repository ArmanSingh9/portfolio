# Design System & Redesign Architecture — Arman Singh Portfolio

**Owner:** Arman Singh (B.Tech CSE, Lovely Professional University)  
**Target Aesthetic:** Playful, Interactive, Modern Neo-Brutalist ("Paper & Ink" tactile editorial + systems engineering polish)  
**Hosting Constraint:** Static HTML5, CSS3, and Modular ES-Module Vanilla JavaScript (100% GitHub Pages compatible, zero build step, no React/Next.js)  
**Baseline Checkpoint:** Git commit `7d4247f` (`main`) + external ZIP archive backup

---

## 1. Design Direction & Brand Positioning

### 1.1 Aesthetic Philosophy
Inspired by the structural energy and interactive playfulness of the reference site (`https://pranavsai1410.github.io/`), this redesign transforms Arman Singh's portfolio from a dark glassmorphic slate layout into a **tactile Neo-Brutalist developer showcase** grounded in Arman's authentic engineering profile: **Systems Programming (C / Linux internals), Full-Stack Web Engineering, Backend APIs, and Data Structures & Algorithms**.

Core visual pillars:
1. **Paper & Ink Contrast:** Warm off-white/lavender paper cards (`--paper`) framed by crisp `2px–2.5px` ink borders (`--ink`) and hard, unblurred offset drop shadows (`6px 7px 0 var(--ink)`), resting on a rich, saturated ambient canvas (`--bg` → `--bg-deep`) with subtle fractal-noise grain.
2. **Tactile Physicality:** Buttons and cards respond like physical stickers and index cards—lifting on hover (`translate(-2px, -2px)` with expanded shadow) and pressing inward on click (`translate(2px, 3px)` with compressed shadow).
3. **Playful Engineering Artifacts:** Interactive widgets that reinforce Arman's real work without adding fluff:
   - Polaroid portrait with masking tape, handwritten caption, and milestone sticker badges (`6.80 CGPA`, `3 Projects`, `7 Certs`).
   - 3D CSS tumbling skill cube showcasing Arman's real core stack (`C++`, `Java`, `JS`, `Node.js`, `MongoDB`, `Linux`).
   - Draggable 3D Fibonacci skill sphere paired with categorized Neo-Brutalist skill cards.
   - Sticky stacked project sheets with colored top accent strips, 3D hover tilt, live terminal/screenshot previews, and deep-dive Case Study modals.
   - Holographic 3D-flipping certification cards (front metadata + back authentic certificate preview, plus modal lightbox & credential ID copy).
   - Live GitHub & LeetCode telemetry cards styled in crisp Neo-Brutalist paper blocks.
4. **Multi-Vibe Theme System:** Instant palette switching via navbar "Vibe" dots (persisted in `localStorage`), replacing subtle slate dark/light toggling with bold, high-contrast curated palettes while preserving WCAG AA/AAA legibility on all paper surfaces.

---

## 2. Strict Content Preservation Inventory

Every single item below is verified from the existing `index.html`, `js/*.js`, and `assets/` files and **must be preserved verbatim in meaning and accuracy**:

### 2.1 Identity & Contact
- **Name:** Arman Singh
- **Tagline / Role:** Aspiring Software Developer (`Full-Stack Development` · `Backend Development` · `DSA`)
- **University:** Lovely Professional University (Phagwara, Punjab)
- **Status:** Available for Roles & Internships
- **Email:** `arman9ram03@email.com` (`mailto:arman9ram03@email.com`)
- **Mobile / Phone:** `+91 7992077735` (`tel:+917992077735`)
- **GitHub:** `https://github.com/ArmanSingh9` (`ArmanSingh9`)
- **LinkedIn:** `https://www.linkedin.com/in/arman-singh9a3/`
- **Profile Photo:** `assets/images/arman-singh.jpg`
- **Resume PDF:** `assets/docs/Arman_Singh_Resume.pdf` (Note: `assets/Arman_Singh_Resume.pdf` also exists as an identical copy; keep `assets/docs/Arman_Singh_Resume.pdf` as primary href and do not break relative paths).

### 2.2 Technical Skills (6 Verified Categories)
1. **Languages (`01`):** `C++`, `Java`, `JavaScript`, `HTML5`, `CSS3`, `SQL` *(plus `C` used in Basic Container System)*
2. **Backend (`02`):** `Node.js`, `Express.js`
3. **Databases (`03`):** `MySQL`, `MongoDB`
4. **Developer Tools (`04`):** `VS Code`, `Postman`, `npm`, `Git`, `GitHub`
5. **Computer Science (`05`):** `Data Structures & Algorithms`, `DBMS`, `Operating Systems`, `Computer Networks`
6. **Soft Skills (`06`):** `Team Collaboration`, `Adaptability`

### 2.3 Projects (3 Verified Projects + Case Study Modal Data)
1. **01 — Basic Container System** (`Systems Programming • Linux Internals`, `Featured System`)
   - Subtitle: `Lightweight Docker-like Container Runtime`
   - Screenshot: `assets/projects/basic-container-dashboard.png`
   - Repo: `https://github.com/ArmanSingh9/basic-container-c` (`liveUrl: null`)
   - Highlights: `clone()`, PID & UTS namespaces, `chroot()`, `execve()`, Node.js/Express live terminal dashboard, 40+ Linux commands verified.
2. **02 — TemplateHub** (`Full-Stack Web Development • REST API`, `Full-Stack Platform`)
   - Subtitle: `Full-Stack Template Sharing Platform`
   - Visual: Interactive data pipeline schematic (`Client Action → Express.js CRUD → Filtering Engine → MongoDB`)
   - Live Demo: `https://the-template-hub-frontend.onrender.com/`
   - Repo: `https://github.com/ArmanSingh9/TemplateSharingPlatform`
   - Highlights: Upload/download/rating/leaderboard, 7+ dynamic categories (Education, Business, Design, Technology, Healthcare, Legal, Marketing), MongoDB persistence, deployed on Vercel & Render.
3. **03 — DSAverse** (`Collaborative Platform • Admin Architecture & Security`, `Team Project (5 Members) — Admin Panel Lead`)
   - Subtitle: `AI-Powered DSA Learning & Visualization Platform`
   - Screenshot: `assets/projects/dsaverse-admin.png`
   - Live Site: `https://dsa-verse-ten.vercel.app/`
   - Repo: `https://github.com/Saikat-Hossain-4/dsaVerse`
   - Highlights: 5-member team project, Admin Panel lead, 22 published DSA topics/algorithms/problems/quizzes, dynamic CMS workflows, JWT + Bcrypt + Google OAuth + Helmet + Express rate limiting.

### 2.4 Coding Activity & Live Integrations
- **GitHub (`ArmanSingh9`):** `https://api.github.com/users/ArmanSingh9` + `https://api.github.com/users/ArmanSingh9/repos?sort=updated&per_page=10` + contribution chart `https://ghchart.rshah.org/3B82F6/ArmanSingh9` (update hex color dynamically per vibe if desired) + 3 repo quick-links.
- **LeetCode (`ArmanSingh9`):** `https://alfa-leetcode-api.onrender.com/userProfile/ArmanSingh9` (`totalSolved`, `easySolved`, `mediumSolved`, `recentSubmissions[0]`), profile `https://leetcode.com/u/ArmanSingh9/`.
- **CodeChef (`arman_singh02`):** `https://www.codechef.com/users/arman_singh02` (clean fallback card, no public API).
- **GeeksforGeeks (`armansingh`):** `https://www.geeksforgeeks.org/profile/armansingh` (clean fallback card, no public API).

### 2.5 Education (3 Verified Entries)
1. **Bachelor of Technology in Computer Science and Engineering** — Lovely Professional University, Phagwara, Punjab (`2024 — PRESENT` / `August 2024 – Present`, `CGPA: 6.80`, `Currently Pursuing`)
2. **Senior Secondary — Class XII** — Shree Jee International School, Chitrakoot, Uttar Pradesh (`2022 — 2023` / `April 2022 – May 2023`, `Percentage: 73.4%`)
3. **Secondary — Class X** — Shree Jee International School, Chitrakoot, Uttar Pradesh (`2020 — 2021` / `April 2020 – May 2021`, `Percentage: 79%`)

### 2.6 Certifications (7 Verified Entries + Lightbox Modal)
1. **Database Management System Part - 2** — Infosys Springboard · Infosys Limited (`August 14, 2026`, Verify URL: `https://verify.onwingspan.com`, `assets/certificates/cert-dbms-infosys.png`)
2. **Data Structure and Algorithm** — neo colab · LPU / iamneo (`January 16, 2026` in existing site text; note certificate image `cert-dsa-neocolab.png` prints Issue Date `16-Jun-2026` and Course Duration `25-Jul-2025 to 15-Jan-2026` — preserve existing date unless instructed otherwise, ID: `345P9bQ5dn7bo5dp7Bq1`, `assets/certificates/cert-dsa-neocolab.png`)
3. **GEN AI NASSCOM** — SFJ / NASSCOM (`February 19, 2026`, `assets/certificates/cert-genai-nasscom.jpg`)
4. **Computer Programming on iamneo (72 Hours)** — iamneo · LPU (`May 5, 2025`, ID: `21c66Cj2dK7bL5AM0Bj1`, `assets/certificates/cert-programming-iamneo.png`)
5. **C Programming with Proctored Exam** — Coding Tantra (`January 24, 2025`, ID: `CT-01/2025-CP-141`, `assets/certificates/cert-c-codingtantra.jpg`)
6. **Programming Using C++** — Infosys · Core Concepts (`August 2025`, card-only, no image file)
7. **Social Media Marketing** — HP LIFE · HP Foundation (`September 2024`, card-only, no image file)

---

## 3. Colour Palette & Multi-Vibe Token System

All colors are defined as CSS Custom Properties in `css/variables.css` and swapped cleanly by `js/theme.js` (keeping keyboard shortcut `Shift+T` to cycle vibes and `localStorage` persistence).

### 3.1 Core Neo-Brutalist Palette (Default Electric Blue)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--primary` | `#3030F5` | Electric blue primary canvas & primary accent on paper |
| `--primary-dark` | `#1717B8` | Deep indigo canvas gradient stop & high-contrast accent |
| `--primary-light` | `#5151FF` | Restrained radial highlight & interactive accent tint |
| `--yellow` | `#FFE45C` | Highlight pills, sticky notes, active progress, badges |
| `--orange` | `#FF652F` | Primary pop CTA fills, active nav pill, accent markers |
| `--pink` | `#FF91C8` | Secondary pop fills, team/special badges, sticker accents |
| `--mint` | `#69F5C7` | Live availability indicators, verified badges, success fills |
| `--white` | `#F8F6FF` | Crisp off-white paper card surfaces & text on electric blue |
| `--ink` | `#101020` | Primary text on paper, all `2px–3px` borders, hard offset shadows |
| `--lavender` | `#C9B8FF` | Soft secondary paper panels, recessed blocks, tertiary accents |
| `--ink-muted` | `#3B385C` | Secondary body copy on `--white` paper (`> 9:1` contrast) |
| `--on-bg-muted` | `rgba(248, 246, 255, 0.88)` | Subheadings & captions directly on `--primary` (`> 5.5:1` contrast) |
| `--term-bg` | `#101020` | Dark terminal/code window interior paired with `--white` / `--mint` / `--yellow` / `--pink` |

### 3.2 Curated Vibe Palettes (Default Electric + Alternate Paper / Vibe Presets)
| Vibe Key | Label | `--bg` (Top) | `--bg-deep` (Bottom) | `--pop` (Primary Pop) | `--pop2` (Secondary Pop) | `--pop3` (Highlight / Sticky) | WebGL Chrome Dark / Light |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `electric` *(default)* | Electric Blue | `#3030F5` | `#1717B8` | `#FF652F` (Orange) | `#FF91C8` (Pink) | `#FFE45C` (Yellow) | `#101020` / `#C9B8FF` |
| `paper` *(alt toggle)* | Crisp Paper | `#F8F6FF` | `#ECE6FF` | `#3030F5` (Primary Blue) | `#FF91C8` (Pink) | `#FFE45C` (Yellow) | `#101020` / `#5151FF` |
| `grape` *(vibe)* | Cyber Grape | `#6A2BE0` | `#2A0E73` | `#69F5C7` (Mint) | `#FFE45C` (Yellow) | `#FF91C8` (Pink) | `#1F0A55` / `#C9B8FF` |
| `crimson` *(vibe)* | Signal Coral | `#D82B24` | `#6E0E16` | `#FFE45C` (Yellow) | `#FF91C8` (Pink) | `#69F5C7` (Mint) | `#4A0710` / `#FFE9E4` |

**Project Accent Strips (`--pc`):**
- Project 01 (Basic Container System): `#69F5C7` (Mint)
- Project 02 (TemplateHub): `#C9B8FF` (Lavender)
- Project 03 (DSAverse): `#FF91C8` (Pink)

---

## 4. Typography System

Loaded via Google Fonts `<link>` in `index.html`:
```
Archivo Black (weight 400 — heavy display face)
Instrument Sans (weights 400, 500, 600, 700)
JetBrains Mono (weights 400, 500, 600, 700)
Caveat (weights 600, 700)
```

| Role | Breakpoint / Token | Family | Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Heading (`h1`) | Desktop (`>= 1024px`) | `Archivo Black` | `clamp(110px, 8.8vw, 170px)` | `400` (display black) | `0.95` | `-0.03em` |
| Hero Heading (`h1`) | Tablet (`768px – 1023px`) | `Archivo Black` | `clamp(75px, 9.8vw, 105px)` | `400` | `0.97` | `-0.03em` |
| Hero Heading (`h1`) | Mobile (`< 768px`) | `Archivo Black` | `clamp(48px, 12vw, 76px)` | `400` | `1.0` | `-0.025em` |
| Section Heading (`h2`) | Desktop (`>= 768px`) | `Archivo Black` | `clamp(60px, 5.2vw, 90px)` | `400` | `1.0` | `-0.025em` |
| Section Heading (`h2`) | Mobile (`< 768px`) | `Archivo Black` | `clamp(36px, 9.5vw, 52px)` | `400` | `1.04` | `-0.02em` |
| Card / Modal Title (`h3`) | `--text-h3` | `Archivo Black` | `clamp(1.35rem, 2.4vw, 1.95rem)` | `400` | `1.12` | `-0.02em` |
| Body Copy | `--text-body` | `Instrument Sans` | `1.0625rem` (`17px`) | `400–600` | `1.6` | `0` |
| Handwritten Callouts | `--font-hand` | `Caveat` | `1.35rem – 1.85rem` | `600–700` | `1.08` | `0` |
| Technical / Code / IDs | `--font-mono` | `JetBrains Mono` | `0.75rem – 0.9rem` | `400–600` | `1.5` | `0.02em` |

**Heading Ornament Rule:** Section `.section-title` / `.h2` headings carry a crisp Neo-Brutalist squiggly SVG mask underline (`130px × 12px`) colored `var(--orange)` / `var(--yellow)`.

---

## 5. Component Rules (Neo-Brutalist Primitives)

1. **Paper Card (`.card`, `.nb-paper`):**
   - `background: var(--white); color: var(--ink);`
   - `border: 2.5px solid var(--ink);`
   - `border-radius: 24px;` (scale range `18px` to `32px`)
   - `box-shadow: 6px 6px 0 var(--ink);`
2. **Tactile Pill Button (`.btn`):**
   - `border-radius: 9999px; border: 2.5px solid var(--ink); box-shadow: 4px 4px 0 var(--ink); font-weight: 700;`
   - Variants: `.btn-primary` (`background: var(--orange); color: var(--ink)`), `.btn-secondary` (`background: var(--lavender); color: var(--ink)`), `.btn-outline` (`background: var(--white); color: var(--ink)`), `.btn-ink` (`background: var(--ink); color: var(--white); box-shadow: 4px 4px 0 var(--orange)`).
   - Hover: `transform: translate(-3px, -3px); box-shadow: 7px 7px 0 var(--ink);`
   - Active: `transform: translate(3px, 3px); box-shadow: 1px 1px 0 var(--ink);`
   - Transition: `220ms cubic-bezier(0.2, 0.8, 0.2, 1)` (within `180ms–280ms`).
3. **Floating Pill Navbar (`.site-header` / `.nav-pill`):**
   - Fixed centered pill (`top: 14px`, `border-radius: 999px`, `border: 2px solid var(--ink)`, `box-shadow: 3px 4px 0 var(--ink)`, `background: var(--paper)`).
   - Left: Brand mark `arman.` (`span` accent in `--pop` with `1px` ink stroke).
   - Center: Section links (`Home`, `About`, `Skills`, `Projects`, `Coding`, `Education`, `Certs`, `Contact`) with `.is-active` pill fill (`var(--pop)`).
   - Right: 4 Vibe dots (dual-tone diagonal split buttons), Resume CTA pill, and Mobile Burger button (`< 960px` opens Neo-Brutalist dropdown/drawer).
4. **Hero Section:**
   - Availability pill rotated `-2deg` with pulsing `#18C964` dot (`Available for Roles & Internships`).
   - Oversized 2-line masked display name (`Arman` / `Singh`) with crisp text-shadow (`4px 5px 0 var(--ink)`).
   - Typing role pill (`Building <b id="typed">Full-Stack Apps</b><span class="caret"></span>`) cycling through Arman's real focus areas (`Full-Stack Development`, `Backend Systems`, `Linux & C Internals`, `DSA Problem Solving`).
   - Right column / desktop interactive anchor: Neo-Brutalist `developer.ts` terminal window card + floating mouse-parallax tech pills (`C / Linux`, `Node.js`, `DSA`).
   - Handwritten `Caveat` arrow hint pointing to the navbar vibe dots (`psst, tap the dots to switch vibes`).
5. **Tilted Tech Marquee:**
   - Full-bleed strip rotated `-1.6deg`, `background: var(--pop)`, `border-block: 2px solid var(--ink)`, `box-shadow: 0 8px 0 var(--ink)`, infinite horizontal scroll of Arman's verified technologies separated by `✦`.
6. **About Section:**
   - Left: Tilted Polaroid (`-3.5deg`) displaying `assets/images/arman-singh.jpg`, masking tape top strip, handwritten caption (`Arman Singh · LPU`), and 3 corner sticker badges (`6.80 CGPA`, `3 Projects`, `7 Certs`).
   - Right: Bold narrative lead + preserved 2-paragraph bio + yellow sticky note (`Right now: Full-Stack · Backend · DSA`) + 3D CSS tumbling skill cube + compact 4-card profile fact grid (including direct `View Resume PDF` link).
7. **Skills Section:**
   - Left: Interactive draggable 3D Fibonacci tag sphere (`js/skills-sphere.js`) using Arman's verified skills from `js/skills-data.js`, highlighting core languages/backend/CS pillars.
   - Right: Featured "Core Stack" paper card with rainbow gradient top bar + tilted handwritten sticker (`core stack!`), followed by the 6 categorized skill groups rendered dynamically from `SKILLS_DATA` (removing HTML duplication).
8. **Projects Section:**
   - Sticky stacked project sheets on desktop (`>= 961px` and `min-height: 720px`, graceful non-sticky fallback on smaller screens) with colored top stripe (`--pc`), 3D pointer-tilt, bullet highlights with `✦` markers, tech stack pills, Action buttons (`View Case Study`, `Live Demo` / `Live Site` where applicable, `GitHub`), and right-side visual frame (`basic-container-dashboard.png`, TemplateHub interactive pipeline schematic, `dsaverse-admin.png`).
   - Preserves `#project-modal` Case Study dialog restyled in Neo-Brutalist Paper & Ink.
9. **Coding Activity Section:**
   - Preserves live GitHub API + `ghchart.rshah.org` contribution graph + LeetCode API + CodeChef & GeeksforGeeks cards, restyled as crisp Neo-Brutalist paper cards with skeleton shimmer states, error fallbacks, and clean repo quick-links.
10. **Education Timeline:**
    - Vertical timeline with scroll-driven progress fill (`--prog` CSS variable updated on scroll), alternating left/right rotated paper cards on desktop (`-0.7deg` / `+0.7deg`), institution monogram badges (`LPU`, `SJIS`), pill dates & score badges (`6.80 CGPA`, `73.4%`, `79%`), collapsing cleanly to a left-spine single column below `820px`.
11. **Certifications Grid + Lightbox Modal:**
    - 3D CSS flip cards with holographic hover sheen:
      - Front: Issuer monogram badge, `Verified` / `Proctored Exam` / `Course Credential` pill, title, issuer, date, credential ID + copy button (for the 3 certs with IDs), and `View Full` / `Inspect` button.
      - Back: Full certificate image preview (`assets/certificates/...`) for the 5 certificates with images, or stylized issuer seal card for the 2 card-only credentials (`Programming Using C++`, `Social Media Marketing`).
    - Clicking opens `#cert-modal` lightbox restyled in Neo-Brutalist Paper & Ink (preserving `Verify on Wingspan` link and `Copy Credential ID` button).
12. **Contact & Footer:**
    - Oversized `Bricolage Grotesque` headline (`Let's build something useful.`), copyable email pill button (`arman9ram03@email.com [copy]`) triggering a Neo-Brutalist toast notification + `mailto:` fallback, Download Resume pill button, and Direct Channels paper panel (Email, Phone `+91 7992077735`, GitHub, LinkedIn, Resume PDF).

---

## 6. Animation, Motion & Accessibility Rules

1. **GPU-Composited Only:** Animate only `transform` and `opacity` for scroll reveals, button presses, tilt, marquee, and sphere projection. Never animate layout properties (`width`, `height`, `top`, `left`).
2. **Unified `requestAnimationFrame` Scheduler:** Consolidate scroll progress bar, timeline fill, custom cursor lerp, hero parallax floaters, 3D skill sphere rotation, and optional Three.js background into one clean RAF loop in `js/motion.js` that skips offscreen canvas work via `IntersectionObserver`.
3. **Optional Three.js WebGL Liquid-Chrome Backdrop:**
   - Single CDN script (`three.js r128`, ~150KB gzipped) with `<canvas id="bg">`, dynamically tinted by the active Vibe palette and shifting position gently along scroll anchors.
   - Automatic graceful degradation: if WebGL fails or `prefers-reduced-motion: reduce` is active, apply `body.no-webgl` and render the rich CSS gradient + fractal grain background cleanly.
4. **Custom Cursor:** Mix-blend-mode difference dot + ring on fine-pointer desktop devices (`@media (hover: hover) and (pointer: fine)`), expanding `.is-hot` over links, buttons, flip cards, vibe dots, and the 3D sphere. Disabled automatically on touch devices and reduced-motion.
5. **Reduced Motion (`prefers-reduced-motion: reduce`):** Disables boot sequence delay, marquee loop, floating bob, 3D cube spin, tilt, and WebGL vertex displacement; keeps all content immediately visible at `opacity: 1`.
6. **Optional Boot Preloader:** Fast (`~1.1s` max, `4500ms` hard fail-safe, `<noscript>` bypass) terminal boot overlay (`> booting arman.os ... ok`) that reveals the hero display typography cleanly.

---

## 7. CSS Conflict Resolution & Dependency Audit

### 7.1 Existing Issues Identified During Audit
1. **Unused / Orphaned CSS Files:** `css/experience.css` and `css/activity.css` exist on disk but are not linked in `index.html`, yet `css/motion.css` still targets their selectors (`.experience-section`, `.activity-section`, `.timeline-node`).
2. **`!important` Specificity Wars in `css/motion.css`:** `motion.css` overrides `body`, `.section`, `.site-header--scrolled`, and `.skills-section` backgrounds using `!important` to counter earlier stylesheets.
3. **Mismatched Selectors in `css/theme.css`:** Several light-mode rules target obsolete class names (`.project-tech-tag`, `.project-visual-container`, `.timeline-card-col`, `.edu-coursework-pill`) instead of active classes in `index.html`.
4. **Duplicate Keyframes:** `@keyframes pulse-dot` is defined twice with conflicting behavior in `css/components.css` and `css/coding-activity.css`.
5. **Data/DOM Drift & Baseline JS Gaps:**
   - `js/skills-data.js` exists as an ES module but is never imported; skills are hardcoded in `index.html`.
   - `js/coding-activity.js` defines `PROJECT_REPOS` (unused) and tries to populate `[data-lc="hard"]` and `[data-lc="ranking"]` which are missing from `index.html`.
   - `js/projects.js` never populates `liveUrl` in `#project-modal` even though `js/projects-data.js` defines `liveUrl` for TemplateHub and DSAverse.
   - Scroll locking is inconsistent: `navbar.js` and `projects.js` toggle `body.menu-open`, whereas `certifications.js` sets `document.body.style.overflow = 'hidden'`.
   - `index.html` has a duplicate `<!-- Section Header -->` comment at line 912.
6. **Verified Asset Integrity:** All 9 relative `assets/...` paths referenced in `index.html` and `js/*.js` exist on disk (`assets/Arman_Singh_Resume.pdf` is an unreferenced duplicate of `assets/docs/Arman_Singh_Resume.pdf`).

### 7.2 Dependency Audit
- **Local Package Managers:** None (`package.json` does not exist; pure static site).
- **External Fonts:** Google Fonts (`Bricolage Grotesque`, `Instrument Sans`, `Caveat`, `JetBrains Mono`).
- **External Runtime APIs (Existing, Preserved):**
  - `https://api.github.com/users/ArmanSingh9`
  - `https://api.github.com/users/ArmanSingh9/repos?sort=updated&per_page=10`
  - `https://ghchart.rshah.org/<hex>/ArmanSingh9`
  - `https://alfa-leetcode-api.onrender.com/userProfile/ArmanSingh9`
- **New Optional CDN Dependency:** `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` (zero-install CDN with full `no-webgl` CSS fallback; compatible with GitHub Pages).

---

## 8. Phased Implementation Checklist (Upcoming Batches)

### Batch 2 — Foundation, Tokens, Background, Navbar & Theme/Vibe Engine
- [ ] Clean up orphaned styles (`css/experience.css`, `css/activity.css` or archive/remove dead rules) and eliminate all `!important` background conflicts.
- [ ] Rewrite `css/variables.css`, `css/base.css`, `css/theme.css`, `css/components.css`, and `css/navbar.css` for the Neo-Brutalist Paper & Ink design system and 4-vibe palette switcher.
- [ ] Update `index.html` `<head>` fonts (`Bricolage Grotesque`, `Instrument Sans`, `Caveat`, `JetBrains Mono`), boot overlay, scroll progress bar, custom cursor markup, and floating pill navbar.
- [ ] Refactor `js/theme.js` (vibe switcher + `Shift+T` cycling + `themechange` event) and `js/navbar.js` (pill nav active tracking + mobile drawer/menu).

### Batch 3 — Hero, Tech Marquee, About & Interactive Skills
- [ ] Redesign `css/hero.css` and Hero HTML: availability sticker, oversized masked display name, typing role rotator, Neo-Brutalist `developer.ts` card, mouse-parallax floating stack badges, and tilted infinite tech marquee.
- [ ] Redesign `css/about.css` and About HTML: tilted Polaroid portrait (`assets/images/arman-singh.jpg`) with masking tape & milestone badges (`6.80 CGPA`, `3 Projects`, `7 Certs`), sticky note, 3D CSS tumbling cube, and 4 profile fact cards.
- [ ] Redesign `css/skills.css` + wire `js/skills-data.js` + build `js/skills-sphere.js` (interactive draggable 3D Fibonacci tag sphere + categorized skill cards rendered from single source of truth).

### Batch 4 — Projects Showcase, Case Study Modal & Coding Activity
- [ ] Redesign `css/projects.css` and Projects HTML: sticky stacked project sheets with colored top strips, 3D tilt, `basic-container-dashboard.png`, TemplateHub pipeline schematic, `dsaverse-admin.png`, and Neo-Brutalist `#project-modal`.
- [ ] Redesign `css/coding-activity.css` and align `js/coding-activity.js`: Neo-Brutalist GitHub card (with dynamic vibe-matched `ghchart` color, repo quick-links, and skeleton states) + LeetCode (`Solved`, `Easy`, `Medium`, `Hard`, `Ranking`, `Latest`), CodeChef, and GeeksforGeeks cards.

### Batch 5 — Education Timeline, Flipping Certifications, Contact, Motion & QA
- [ ] Redesign `css/education.css` and Education HTML: alternating Neo-Brutalist timeline with scroll-driven spine progress (`--prog`), institution monograms, and score pills.
- [ ] Redesign `css/certifications.css`, `js/certifications.js`, and Certifications HTML: holographic 3D flip cards (image back for 5 imaged certs, stylized credential card for all 7) + Neo-Brutalist `#cert-modal` lightbox + credential ID copy & Wingspan verify.
- [ ] Redesign `css/contact.css` and Contact/Footer HTML: oversized headline, copy-email pill + toast notification, Download Resume pill, Direct Channels panel, and grounded footer.
- [ ] Finalize `css/motion.css` & `js/motion.js` (unified RAF loop, custom cursor, Three.js liquid-chrome backdrop with `no-webgl` fallback, scroll progress, reduced-motion compliance).
- [ ] Full responsive & accessibility QA (`375px`, `768px`, `1280px`, `1440px`), verify all relative asset paths, zero console errors, and Git commit milestone.
