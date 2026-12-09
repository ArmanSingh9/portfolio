/**
 * HERO CONTROLLER — ROLE TYPER & INTERACTIVE 3D WORKSPACE
 * Arman Singh — Portfolio
 * Manages smooth role cycling without layout shifts and the Three.js
 * Neo-Brutalist 3D developer workspace with full SVG fallback.
 */

const ROLES = [
  'Software Developer',
  'Full-Stack Developer',
  'Backend Developer',
  'Problem Solver',
  'C++ Programmer'
];

/* --------------------------------------------------------------------------
   1. Smooth Typing & Deleting Role Rotator
   -------------------------------------------------------------------------- */
function initRoleTyper() {
  const target = document.getElementById('hero-typed');
  if (!target) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    target.textContent = ROLES[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = ROLES[0].length;
  let isDeleting = true;
  let timerId = null;

  function step() {
    const word = ROLES[roleIndex];

    if (isDeleting) {
      charIndex = Math.max(0, charIndex - 1);
      target.textContent = word.slice(0, charIndex) || '\u200b';

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
        timerId = window.setTimeout(step, 320);
      } else {
        timerId = window.setTimeout(step, 34);
      }
    } else {
      charIndex = Math.min(word.length, charIndex + 1);
      target.textContent = word.slice(0, charIndex);

      if (charIndex === word.length) {
        isDeleting = true;
        timerId = window.setTimeout(step, 1800);
      } else {
        timerId = window.setTimeout(step, 68);
      }
    }
  }

  // Keep the first role readable for 1.8s before starting deletion
  timerId = window.setTimeout(step, 1800);

  return () => {
    if (timerId) window.clearTimeout(timerId);
  };
}

/* --------------------------------------------------------------------------
   2. Canvas Texture Helpers for Chunky 3D Code/Badge Surfaces
   -------------------------------------------------------------------------- */
function createEditorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');

  // Dark ink IDE background
  ctx.fillStyle = '#101020';
  ctx.fillRect(0, 0, 512, 320);

  // Header bar
  ctx.fillStyle = '#C9B8FF';
  ctx.fillRect(0, 0, 512, 42);
  ctx.fillStyle = '#101020';
  ctx.fillRect(0, 40, 512, 4);

  // Window dots
  const dots = [
    [26, 21, '#FF652F'],
    [48, 21, '#FFE45C'],
    [70, 21, '#69F5C7']
  ];
  dots.forEach(([x, y, col]) => {
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#101020';
    ctx.stroke();
  });

  // Tab pill
  ctx.fillStyle = '#F8F6FF';
  ctx.fillRect(96, 9, 140, 24);
  ctx.strokeStyle = '#101020';
  ctx.lineWidth = 2;
  ctx.strokeRect(96, 9, 140, 24);
  ctx.fillStyle = '#101020';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('main.cpp / app.js', 106, 25);

  // Code syntax blocks
  const lines = [
    [[28, 72, 95, '#FF91C8'], [134, 72, 160, '#FFE45C']],
    [[48, 102, 140, '#69F5C7'], [198, 102, 110, '#C9B8FF']],
    [[48, 132, 85, '#F8F6FF'], [144, 132, 195, '#FF652F']],
    [[48, 162, 180, '#C9B8FF'], [240, 162, 90, '#FFE45C']],
    [[28, 192, 65, '#FF91C8'], [104, 192, 135, '#69F5C7']],
    [[48, 222, 160, '#FFE45C'], [220, 222, 115, '#F8F6FF']],
    [[28, 252, 110, '#69F5C7']]
  ];

  lines.forEach((row) => {
    row.forEach(([x, y, w, col]) => {
      ctx.fillStyle = col;
      ctx.fillRect(x, y, w, 14);
    });
  });

  return c;
}

function createBadgeTexture(bg, fg, label, subtext) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 192;
  const ctx = c.getContext('2d');

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 192);
  ctx.strokeStyle = '#101020';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 182);

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (subtext) {
    ctx.font = 'bold 34px monospace';
    ctx.fillText(label, 128, 70);
    ctx.font = '600 22px monospace';
    ctx.fillStyle = '#69F5C7';
    ctx.fillText(subtext, 128, 126);
  } else {
    ctx.font = '900 72px sans-serif';
    ctx.fillText(label, 128, 98);
  }

  return c;
}

function createTerminalTexture() {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 240;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#101020';
  ctx.fillRect(0, 0, 384, 240);

  // Yellow title bar
  ctx.fillStyle = '#FFE45C';
  ctx.fillRect(0, 0, 384, 44);
  ctx.fillStyle = '#101020';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('>_ terminal', 18, 29);

  ctx.font = 'bold 20px monospace';
  ctx.fillStyle = '#69F5C7';
  ctx.fillText('$ clone() pid_ns', 20, 90);
  ctx.fillStyle = '#F8F6FF';
  ctx.fillText('[ok] rootfs sandbox', 20, 134);
  ctx.fillStyle = '#FF91C8';
  ctx.fillText('40+ cmds ready _', 20, 178);

  return c;
}

function createGitTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#F8F6FF';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#101020';
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, 244, 244);

  // Branch lines
  ctx.strokeStyle = '#101020';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(86, 66);
  ctx.lineTo(86, 190);
  ctx.moveTo(86, 162);
  ctx.bezierCurveTo(86, 118, 170, 136, 170, 88);
  ctx.stroke();

  const nodes = [
    [86, 66, '#FF652F'],
    [86, 190, '#69F5C7'],
    [170, 88, '#FFE45C']
  ];
  nodes.forEach(([x, y, col]) => {
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#101020';
    ctx.stroke();
  });

  return c;
}

/* --------------------------------------------------------------------------
   3. Interactive Three.js 3D Workspace (with SVG Fallback)
   -------------------------------------------------------------------------- */
function initWorkspace() {
  const stage = document.getElementById('hero-workspace-stage');
  const canvas = document.getElementById('hero-3d-canvas');
  const svgFallback = document.getElementById('hero-svg-fallback');
  if (!stage) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Gentle CSS-3D fallback inertia when WebGL/Three.js is not active
  function attachSvgParallax() {
    if (!svgFallback || !finePointer || prefersReducedMotion) return;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = null;
    let active = false;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      svgFallback.style.transform = `rotateX(${cy.toFixed(2)}deg) rotateY(${cx.toFixed(2)}deg)`;
      if (active || Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      tx = nx * 9;
      ty = -ny * 7;
      active = true;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    });

    stage.addEventListener('pointerleave', () => {
      tx = 0;
      ty = 0;
      active = false;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    });
  }

  // Static fallback under reduced motion or missing Three.js
  if (prefersReducedMotion || !canvas || typeof window.THREE === 'undefined') {
    attachSvgParallax();
    return;
  }

  const THREE = window.THREE;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    attachSvgParallax();
    return;
  }

  const getSize = () => ({
    w: Math.max(260, stage.clientWidth || 460),
    h: Math.max(230, stage.clientHeight || 410)
  });

  const initial = getSize();
  const maxDpr = window.innerWidth < 640 ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(initial.w, initial.h, false);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, initial.w / initial.h, 0.1, 100);
  camera.position.set(0, 0.45, 7.6);
  camera.lookAt(0, 0, 0);

  const THEME_3D_COLORS = {
    'electric': { rimSky: 0xc9b8ff, rimGround: 0x1717b8, deck: 0xc9b8ff, star: 0xffe45c, arrow: 0xff652f },
    'purple-mint': { rimSky: 0x69f5c7, rimGround: 0x41179f, deck: 0x69f5c7, star: 0xff91c8, arrow: 0x69f5c7 },
    'cherry-sunset': { rimSky: 0xffb7d9, rimGround: 0x941933, deck: 0xffb7d9, star: 0xffe45c, arrow: 0xffe45c },
    'light': { rimSky: 0xc9b8ff, rimGround: 0x3030f5, deck: 0xc9b8ff, star: 0xffe45c, arrow: 0xff652f },
    'dark': { rimSky: 0x69f5c7, rimGround: 0x070812, deck: 0x69f5c7, star: 0xffe45c, arrow: 0xff652f }
  };

  const activeTheme = document.documentElement.getAttribute('data-theme') || 'electric';
  const palette0 = THEME_3D_COLORS[activeTheme] || THEME_3D_COLORS.electric;

  // Soft directional lighting for Neo-Brutalist depth
  scene.add(new THREE.AmbientLight(0xffffff, 0.78));
  const keyLight = new THREE.DirectionalLight(0xfff6e5, 0.72);
  keyLight.position.set(4, 6, 7);
  scene.add(keyLight);
  const rimLight = new THREE.HemisphereLight(palette0.rimSky, palette0.rimGround, 0.38);
  scene.add(rimLight);

  const root = new THREE.Group();
  root.rotation.set(0.14, -0.22, 0);
  scene.add(root);

  const INK = 0x101020;

  function addOutlinedMesh(geometry, material) {
    const group = new THREE.Group();
    const mesh = new THREE.Mesh(geometry, material);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry, 25),
      new THREE.LineBasicMaterial({ color: INK })
    );
    group.add(mesh, edges);
    return group;
  }

  function texFromCanvas(cnv) {
    const t = new THREE.CanvasTexture(cnv);
    t.anisotropy = 4;
    return t;
  }

  // 1. Open Laptop + Miniature Code Editor
  const laptop = new THREE.Group();
  laptop.position.set(-0.05, -0.45, 0);

  const baseDeckMat = new THREE.MeshLambertMaterial({ color: palette0.deck });
  const baseDeck = addOutlinedMesh(
    new THREE.BoxGeometry(2.85, 0.18, 1.9),
    baseDeckMat
  );
  baseDeck.position.set(0, -0.09, 0.55);
  laptop.add(baseDeck);

  const keyboardPlate = addOutlinedMesh(
    new THREE.BoxGeometry(2.35, 0.04, 1.05),
    new THREE.MeshLambertMaterial({ color: 0x101020 })
  );
  keyboardPlate.position.set(0, 0.02, 0.35);
  laptop.add(keyboardPlate);

  const trackpad = addOutlinedMesh(
    new THREE.BoxGeometry(0.85, 0.03, 0.45),
    new THREE.MeshLambertMaterial({ color: 0xf8f6ff })
  );
  trackpad.position.set(0, 0.02, 1.18);
  laptop.add(trackpad);

  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.02, -0.36);
  lidGroup.rotation.x = -0.22;

  const screenBezel = addOutlinedMesh(
    new THREE.BoxGeometry(2.85, 1.88, 0.14),
    new THREE.MeshLambertMaterial({ color: 0xf8f6ff })
  );
  screenBezel.position.set(0, 0.94, 0);
  lidGroup.add(screenBezel);

  const editorScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.55, 1.6),
    new THREE.MeshBasicMaterial({ map: texFromCanvas(createEditorTexture()) })
  );
  editorScreen.position.set(0, 0.94, 0.075);
  lidGroup.add(editorScreen);

  laptop.add(lidGroup);
  root.add(laptop);

  // Floating items list for gentle sinusoidal bobbing
  const floaters = [];
  const registerFloater = (obj, amp = 0.08, speed = 1.0, phase = 0, isDecor = false) => {
    floaters.push({
      obj,
      baseY: obj.position.y,
      baseRotZ: obj.rotation.z,
      amp,
      speed,
      phase,
      isDecor
    });
  };

  // 2. Floating Terminal Window (Top Right)
  const termMatSide = new THREE.MeshLambertMaterial({ color: 0xf8f6ff });
  const termFront = new THREE.MeshBasicMaterial({ map: texFromCanvas(createTerminalTexture()) });
  const termBox = addOutlinedMesh(
    new THREE.BoxGeometry(1.52, 0.96, 0.14),
    [termMatSide, termMatSide, termMatSide, termMatSide, termFront, termMatSide]
  );
  termBox.position.set(1.45, 1.32, 0.48);
  termBox.rotation.set(0.05, -0.18, 0.04);
  root.add(termBox);
  registerFloater(termBox, 0.09, 0.95, 0.4, false);

  // 3. Database Cylinder (Right)
  const dbGroup = new THREE.Group();
  dbGroup.position.set(1.88, -0.15, 0.18);
  for (let i = 0; i < 3; i++) {
    const disc = addOutlinedMesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.24, 24),
      new THREE.MeshLambertMaterial({ color: i === 2 ? 0xc9b8ff : 0x69f5c7 })
    );
    disc.position.y = i * 0.28 - 0.28;
    dbGroup.add(disc);
  }
  root.add(dbGroup);
  registerFloater(dbGroup, 0.08, 0.85, 1.7, false);

  // 4. Floating Curly Brackets { } Badge (Left)
  const curlySide = new THREE.MeshLambertMaterial({ color: 0xff91c8 });
  const curlyFront = new THREE.MeshBasicMaterial({ map: texFromCanvas(createBadgeTexture('#FF91C8', '#101020', '{ }')) });
  const curlyBox = addOutlinedMesh(
    new THREE.BoxGeometry(0.84, 0.64, 0.16),
    [curlySide, curlySide, curlySide, curlySide, curlyFront, curlySide]
  );
  curlyBox.position.set(-1.78, 0.36, 0.48);
  curlyBox.rotation.set(0.06, 0.2, -0.08);
  root.add(curlyBox);
  registerFloater(curlyBox, 0.1, 1.05, 2.2, false);

  // 5. C++ Badge (Top Left)
  const cppSide = new THREE.MeshLambertMaterial({ color: 0xff652f });
  const cppFront = new THREE.MeshBasicMaterial({ map: texFromCanvas(createBadgeTexture('#FF652F', '#101020', 'C++')) });
  const cppBox = addOutlinedMesh(
    new THREE.BoxGeometry(0.86, 0.58, 0.16),
    [cppSide, cppSide, cppSide, cppSide, cppFront, cppSide]
  );
  cppBox.position.set(-1.12, 1.48, 0.35);
  cppBox.rotation.set(0.08, 0.16, 0.07);
  root.add(cppBox);
  registerFloater(cppBox, 0.08, 0.9, 1.1, false);

  // 6. JavaScript Badge (Lower Left — reduced on small mobile)
  const jsSide = new THREE.MeshLambertMaterial({ color: 0xffe45c });
  const jsFront = new THREE.MeshBasicMaterial({ map: texFromCanvas(createBadgeTexture('#FFE45C', '#101020', 'JS')) });
  const jsBox = addOutlinedMesh(
    new THREE.BoxGeometry(0.76, 0.56, 0.15),
    [jsSide, jsSide, jsSide, jsSide, jsFront, jsSide]
  );
  jsBox.position.set(-1.72, -0.68, 0.52);
  jsBox.rotation.set(-0.04, 0.24, -0.06);
  root.add(jsBox);
  registerFloater(jsBox, 0.08, 1.1, 3.0, true);

  // 7. Floating Git Branch Icon (Lower Right — reduced on small mobile)
  const gitSide = new THREE.MeshLambertMaterial({ color: 0xf8f6ff });
  const gitFront = new THREE.MeshBasicMaterial({ map: texFromCanvas(createGitTexture()) });
  const gitBox = addOutlinedMesh(
    new THREE.BoxGeometry(0.72, 0.72, 0.16),
    [gitSide, gitSide, gitSide, gitSide, gitFront, gitSide]
  );
  gitBox.position.set(1.42, -1.02, 0.65);
  gitBox.rotation.set(-0.08, -0.22, 0.06);
  root.add(gitBox);
  registerFloater(gitBox, 0.09, 0.9, 4.1, true);

  // 8. Decorative 4-Point Stars
  function createStarMesh(size, color) {
    const s = new THREE.Shape();
    const inner = size * 0.32;
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? size : inner;
      const a = (i * Math.PI) / 4;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false });
    geo.center();
    return addOutlinedMesh(geo, new THREE.MeshLambertMaterial({ color }));
  }

  const star1Mat = new THREE.MeshLambertMaterial({ color: palette0.star });
  const star1Shape = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? 0.24 : 0.24 * 0.32;
    const a = (i * Math.PI) / 4;
    if (i === 0) star1Shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else star1Shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  star1Shape.closePath();
  const star1Geo = new THREE.ExtrudeGeometry(star1Shape, { depth: 0.08, bevelEnabled: false });
  star1Geo.center();
  const star1 = addOutlinedMesh(star1Geo, star1Mat);
  star1.position.set(-1.85, 1.15, -0.25);
  root.add(star1);
  registerFloater(star1, 0.07, 1.2, 0.8, true);

  const star2 = createStarMesh(0.18, 0xf8f6ff);
  star2.position.set(2.05, 0.72, -0.35);
  root.add(star2);
  registerFloater(star2, 0.07, 1.1, 2.7, true);

  // 9. Orange / Theme-Synced Pointer Arrow (Front Center-Left)
  const arrowShape = new THREE.Shape();
  arrowShape.moveTo(0, 0.28);
  arrowShape.lineTo(-0.2, -0.18);
  arrowShape.lineTo(-0.05, -0.12);
  arrowShape.lineTo(-0.05, -0.32);
  arrowShape.lineTo(0.07, -0.32);
  arrowShape.lineTo(0.07, -0.12);
  arrowShape.lineTo(0.22, -0.18);
  arrowShape.closePath();

  const arrowGeo = new THREE.ExtrudeGeometry(arrowShape, { depth: 0.1, bevelEnabled: false });
  arrowGeo.center();
  const pointerArrowMat = new THREE.MeshLambertMaterial({ color: palette0.arrow });
  const pointerArrow = addOutlinedMesh(arrowGeo, pointerArrowMat);
  pointerArrow.position.set(-0.35, -1.08, 1.15);
  pointerArrow.rotation.z = 0.35;
  root.add(pointerArrow);
  registerFloater(pointerArrow, 0.07, 1.05, 1.4, false);

  // Update 3D scene colors dynamically when theme changes
  window.addEventListener('themechange', (e) => {
    const next = THEME_3D_COLORS[e.detail?.theme] || THEME_3D_COLORS.electric;
    rimLight.color.setHex(next.rimSky);
    rimLight.groundColor.setHex(next.rimGround);
    baseDeckMat.color.setHex(next.deck);
    star1Mat.color.setHex(next.star);
    pointerArrowMat.color.setHex(next.arrow);
  });

  // Reveal WebGL canvas cleanly
  stage.classList.add('has-webgl');

  // Responsive check for reducing decorative objects on small screens
  const updateResponsiveDecor = () => {
    const small = window.innerWidth < 640;
    floaters.forEach((f) => {
      if (f.isDecor) f.obj.visible = !small;
    });
    const { w, h } = getSize();
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  updateResponsiveDecor();
  window.addEventListener('resize', updateResponsiveDecor, { passive: true });

  // Gentle mouse-responsive rotation with smooth inertia
  const baseRotX = 0.14;
  const baseRotY = -0.22;
  let targetX = baseRotX;
  let targetY = baseRotY;
  let curX = baseRotX;
  let curY = baseRotY;

  if (finePointer) {
    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetY = baseRotY + nx * 0.26;
      targetX = baseRotX + ny * 0.14;
    }, { passive: true });
  }

  let isVisible = true;
  let rafId = 0;

  const start = performance.now();
  function animate(now) {
    if (!isVisible || document.hidden) {
      rafId = 0;
      return;
    }

    const t = (now - start) * 0.001;
    curX += (targetX - curX) * 0.06;
    curY += (targetY - curY) * 0.06;

    root.rotation.x = curX;
    root.rotation.y = curY;
    root.position.y = Math.sin(t * 0.75) * 0.05;

    for (let i = 0; i < floaters.length; i++) {
      const f = floaters[i];
      if (!f.obj.visible) continue;
      f.obj.position.y = f.baseY + Math.sin(t * f.speed + f.phase) * f.amp;
      f.obj.rotation.z = f.baseRotZ + Math.sin(t * 0.6 + f.phase) * 0.03;
    }

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);
  }

  const syncHeroLoop = () => {
    if (isVisible && !document.hidden) {
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    } else if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      syncHeroLoop();
    }).observe(stage);
  }

  document.addEventListener('visibilitychange', syncHeroLoop);
  syncHeroLoop();
}

/* --------------------------------------------------------------------------
   4. Export Initializer
   -------------------------------------------------------------------------- */
export function initHero() {
  initRoleTyper();
  initWorkspace();
}
