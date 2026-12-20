/*
  Topographic contour lines behind the hero, ported from the v1 portfolio.

  How it works:
  1. Five soft "blobs" drift slowly across the hero. Adding up their heights at
     every point gives a smooth landscape (a "height field").
  2. The field is sampled on a grid of CELL x CELL pixel squares.
  3. "Marching squares" turns the grid into contour lines: for each square we check
     which of its 4 corners are above a height LEVEL, look the pattern up in CASES,
     and draw the matching line segment. We do this for 8 levels.
  4. With a mouse, the pointer adds a small bump that pushes the lines aside.

  To save battery it only animates for 5 s after load and while the pointer moves,
  runs at about 30 frames per second, stops when the hero is off-screen, and draws
  one still frame for visitors who prefer reduced motion.
*/

const LEVELS = [0.18, 0.3, 0.42, 0.54, 0.66, 0.78, 0.9, 1.02];
const CELL = 14;

// For each of the 16 corner patterns: which square edges to connect (0 top, 1 right, 2 bottom, 3 left)
const CASES = [
  [], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]],
  [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], [],
];

// Blob settings: start phase, drift speed, size and strength
const BLOBS = [0.7, 2.1, 4, 5.3, 1.4].map((phase, i) => ({
  px: phase,
  py: phase * 1.7 + i,
  sx: 45e-6 + i * 11e-6,
  sy: 4e-5 + i * 9e-6,
  r: 0.22 + (i % 3) * 0.08,
  a: 0.55 + (i % 2) * 0.25,
}));

export function initContour() {
  const canvas = document.querySelector('.hero__field');
  const host = canvas && canvas.parentElement;
  if (!canvas || !host || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  // Line colours per lens, read from the CSS tokens so they stay in one place
  const css = getComputedStyle(document.documentElement);
  // (the second value is a fallback in case the stylesheet hasn't loaded)
  const token = (name, fallback) => css.getPropertyValue(name).trim() || fallback;
  const blue = token('--build', '#6f9bf2');
  const lime = token('--test', '#d4ff24');
  const coral = token('--data', '#ff8f6b');
  const palettes = {
    build: [blue, lime],
    test: [lime, blue],
    data: [coral, blue],
  };
  let colours = palettes[document.documentElement.dataset.lens] || palettes.build;

  const pointer = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };
  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let field = new Float32Array(0);
  let clock = 12000;
  let introEnd = performance.now() + 5000;
  let lastMove = -Infinity;
  let lastLeave = -Infinity;
  let previous = 0;
  let running = false;
  let onScreen = true;

  function resize() {
    const ratio = Math.min(2, window.devicePixelRatio || 1); // sharp on retina, capped for speed
    width = host.clientWidth;
    height = host.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    cols = Math.ceil(width / CELL) + 1;
    rows = Math.ceil(height / CELL) + 1;
    field = new Float32Array(cols * rows);
  }

  // Step 1-2: compute the height at every grid point for time t
  function computeField(t) {
    const size = Math.max(width, height);
    const blobs = BLOBS.map((b) => ({
      x: width * (0.55 + 0.42 * Math.sin(b.px + t * b.sx)),
      y: height * (0.5 + 0.45 * Math.cos(b.py + t * b.sy)),
      r2: (b.r * size) ** 2,
      a: b.a,
    }));

    // ease the pointer bump towards the mouse so it moves smoothly
    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;
    pointer.s += (pointer.ts - pointer.s) * 0.05;

    for (let j = 0; j < rows; j++) {
      const y = j * CELL;
      for (let i = 0; i < cols; i++) {
        const x = i * CELL;
        let value = 0;
        for (const b of blobs) {
          const dx = x - b.x;
          const dy = y - b.y;
          value += b.a * Math.exp(-(dx * dx + dy * dy) / b.r2); // a Gaussian "hill"
        }
        if (pointer.s > 0.01) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          value += 0.35 * pointer.s * Math.exp(-(dx * dx + dy * dy) / 19600);
        }
        field[j * cols + i] = value;
      }
    }
  }

  // Step 3: marching squares, one path per level
  function draw() {
    ctx.clearRect(0, 0, width, height);
    const gradient = ctx.createLinearGradient(width * 0.1, 0, width * 0.9, height);
    gradient.addColorStop(0, colours[0]);
    gradient.addColorStop(0.45, colours[0]);
    gradient.addColorStop(1, colours[1]);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1;

    const at = (i, j) => field[j * cols + i] || 0;

    LEVELS.forEach((level, k) => {
      ctx.globalAlpha = 0.12 + k * 0.045; // higher lines are a little brighter
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = at(i, j);         // top-left
          const b = at(i + 1, j);     // top-right
          const c = at(i + 1, j + 1); // bottom-right
          const d = at(i, j + 1);     // bottom-left
          const pattern = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
          const segments = CASES[pattern];
          if (!segments.length) continue;

          const x = i * CELL;
          const y = j * CELL;
          // where exactly the line crosses an edge (linear interpolation)
          const edge = (n) => {
            if (n === 0) return [x + (CELL * (level - a)) / (b - a), y];
            if (n === 1) return [x + CELL, y + (CELL * (level - b)) / (c - b)];
            if (n === 2) return [x + (CELL * (level - d)) / (c - d), y + CELL];
            return [x, y + (CELL * (level - a)) / (d - a)];
          };
          for (const [from, to] of segments) {
            const [x1, y1] = edge(from);
            const [x2, y2] = edge(to);
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
          }
        }
      }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  // 1 while the intro runs or the mouse is moving, then fades to 0 (lines stop)
  const speed = (now) => Math.max(
    Math.min(1, (introEnd - now) / 1000),
    Math.min(1, (lastMove + 1200 - now) / 400),
    0,
  );

  function tick(now) {
    if (!running) return;
    if (now - previous > 33) { // ~30 fps
      const dt = Math.min(50, now - (previous || now));
      previous = now;
      clock += dt * speed(now);
      computeField(clock);
      draw();
    }
    if (onScreen && (speed(now) > 0 || now - lastLeave < 2500)) {
      requestAnimationFrame(tick);
    } else {
      running = false;
      previous = 0;
    }
  }

  function play() {
    if (running || reduceMotion.matches || document.hidden || !onScreen) return;
    running = true;
    requestAnimationFrame(tick);
  }

  function still() {
    computeField(clock);
    draw();
  }

  resize();
  still();
  play();

  // redraw when the hero changes size (window resize, font load, phone rotation)
  new ResizeObserver(() => {
    if (host.clientWidth !== width || host.clientHeight !== height) {
      resize();
      still();
    }
  }).observe(host);

  // pause while the hero is scrolled out of view
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen && performance.now() < introEnd) play();
  }).observe(host);

  // the pointer bump, only for real mice and trackpads
  if (finePointer.matches) {
    host.addEventListener('pointermove', (event) => {
      const rect = host.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      if (pointer.s < 0.01) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.ts = 1;
      lastMove = lastLeave = performance.now();
      play();
    });
    host.addEventListener('pointerleave', () => {
      pointer.ts = 0;
      lastLeave = performance.now();
      play();
    });
  }

  // a new hero lens recolours the lines
  document.addEventListener('lens:change', (event) => {
    colours = palettes[event.detail.lens] || palettes.build;
    if (!running) draw();
  });
}
