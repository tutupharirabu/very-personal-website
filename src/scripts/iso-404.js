// <iso-404>: three isometric keycaps spelling 404. The 0 pops off its switch, flips once,
// and lands back in its slot. Every frame is re-projected from 3D, so outlines never stretch.
// A custom element because file contents are cloned from a <template> and removed again.

const LOOP = 2;
const PRESS = 0.14; // the 0 is pushed down until here
const LAND = 0.86; // and is in the air until here
const HOP = 120;

const SLAB = { x: 220, y: 84, z: 16 };
const CAP = 60;
const HALF = CAP / 2;
const REST = 8; // gap between a cap and the slab
const capX = (i) => 12 + 68 * i;
const MID_Y = SLAB.y / 2;

// 2:1 isometric: x runs down-right, y up-right, z straight up.
const project = ([x, y, z]) => [0.894 * (x + y), 0.447 * (x - y) - z];
const pathOf = (points, close = true) =>
  `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}${close ? 'Z' : ''}`;
const facesViewer = ([a, b, c]) => (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) < 0;

function node(tag, attrs, parent) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const key in attrs) el.setAttribute(key, attrs[key]);
  parent.appendChild(el);
  return el;
}

/* ---- Scene ---- */

// Corners around the centre: 0-3 bottom, 4-7 the slightly smaller top.
const corners = [[-HALF, -12], [HALF - 6, 12]].flatMap(([r, z]) => {
  const h = Math.abs(r);
  return [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]];
});
const FACES = [
  { at: [4, 5, 6, 7], shade: 'top' },
  { at: [0, 1, 5, 4], shade: 'front' },
  { at: [1, 2, 6, 5], shade: 'side' },
  { at: [2, 3, 7, 6], shade: 'front' },
  { at: [3, 0, 4, 7], shade: 'side' },
  { at: [3, 2, 1, 0], shade: 'under' },
];
const GLYPHS = {
  4: [[[6, -17], [6, 17], [-15, -7], [15, -7]]],
  0: [
    Array.from({ length: 25 }, (_, i) => [12 * Math.cos((i / 12) * Math.PI), 17 * Math.sin((i / 12) * Math.PI)]),
    [[0, -3], [0, 3]],
  ],
};

// Turns around the x axis, so a flipping cap never touches the ones beside it.
const place = (x, { gap, turn }) => {
  const c = Math.cos(turn);
  const s = Math.sin(turn);
  const z0 = SLAB.z + gap + 12;
  return ([px, py, pz]) => project([x + HALF + px, MID_Y + py * c - pz * s, z0 + py * s + pz * c]);
};

function makeCap(parent, digit) {
  return {
    faces: FACES.map((f) => node('path', { class: `iso-${f.shade}` }, parent)),
    glyph: node('path', { class: 'iso-glyph' }, parent),
    digit,
  };
}

function drawCap(cap, x, pose) {
  const at = place(x, pose);
  const points = corners.map(at);
  FACES.forEach((face, i) => {
    const quad = face.at.map((n) => points[n]);
    cap.faces[i].setAttribute('d', facesViewer(quad) ? pathOf(quad) : '');
  });
  const topVisible = facesViewer(FACES[0].at.map((n) => points[n]));
  cap.glyph.setAttribute(
    'd',
    topVisible ? GLYPHS[cap.digit].map((line) => pathOf(line.map(([gx, gy]) => at([gx, gy, 12])), false)).join('') : '',
  );
}

function drawBase(svg) {
  const { x, y, z } = SLAB;
  const flat = (x0, y0, x1, y1, h) => [[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]].map(project);
  const front = (x0, x1, y0, h0, h1) => [[x0, y0, h0], [x1, y0, h0], [x1, y0, h1], [x0, y0, h1]].map(project);
  const side = (x1, y0, y1, h0, h1) => [[x1, y0, h0], [x1, y1, h0], [x1, y1, h1], [x1, y0, h1]].map(project);
  const add = (shade, points) => node('path', { class: `iso-${shade}`, d: pathOf(points) }, svg);

  add('shadow', flat(0, 0, x, y, 0).map(([px, py]) => [px - 9, py + 10]));
  add('front', front(0, x, 0, 0, z));
  add('side', side(x, 0, y, 0, z));
  add('top', flat(0, 0, x, y, z));
  [0, 1, 2].forEach((i) => add('shadow', flat(capX(i) + 4, 16, capX(i) + CAP - 4, y - 16, z)));

  // The switch the 0 leaves behind
  const mid = capX(1) + HALF;
  add('front', front(mid - 9, mid + 9, MID_Y - 9, z, z + 5));
  add('side', side(mid + 9, MID_Y - 9, MID_Y + 9, z, z + 5));
  add('top', flat(mid - 9, MID_Y - 9, mid + 9, MID_Y + 9, z + 5));
}

/* ---- Motion: pure functions of the loop time ---- */

const wrap = (t) => ((t % LOOP) + LOOP) % LOOP;

function zeroPose(time) {
  const t = wrap(time);
  if (t < PRESS) return { gap: REST - 7 * (1 - (1 - t / PRESS) ** 2), turn: 0 };
  if (t < LAND) {
    const p = (t - PRESS) / (LAND - PRESS);
    return { gap: 1 + 4 * HOP * p * (1 - p), turn: 2 * Math.PI * Math.sin((p * Math.PI) / 2) };
  }
  const s = t - LAND;
  return { gap: REST - 7 * Math.exp(-9 * s) * Math.cos(26 * s), turn: 0 };
}

// The two 4s feel the landing. Too slow to need motion blur.
function neighbourPose(time) {
  const s = wrap(time) - LAND;
  return { gap: s < 0 ? REST : REST - 4 * Math.exp(-8 * s) * Math.sin(20 * s), turn: 0 };
}

/*! Motion blur: port of "Echo" from @web-kits/motion-blur.
MIT License. Copyright (c) 2026 Raphael Salaja

Permission is hereby granted, free of charge, to any person obtaining a copy of this software
and associated documentation files (the "Software"), to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute,
sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions: The above copyright notice and this
permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT
OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. */
const SHUTTER = 90 / 360;
const SPACING = 1.5;
const MAX_COPIES = 16;

// Sharp when slow; otherwise several copies along the real path whose opacities add up to 1.
function echo(parent, makeCopy) {
  const host = node('g', { style: 'isolation:isolate' }, parent);
  const layers = [];
  return (draw, streak) => {
    const count = streak > 0.5 ? Math.min(MAX_COPIES, Math.max(2, Math.ceil(streak / SPACING))) : 1;
    while (layers.length < count) {
      const g = node('g', {}, host);
      layers.push({ g, copy: makeCopy(g) });
    }
    layers.forEach(({ g, copy }, i) => {
      g.style.display = i < count ? '' : 'none';
      if (i >= count) return;
      const share = Math.round(((i + 1) * 255) / count) - Math.round((i * 255) / count);
      g.style.opacity = count > 1 ? String(share / 255) : '';
      g.style.mixBlendMode = count > 1 ? 'plus-lighter' : '';
      draw(copy, count > 1 ? i / (count - 1) - 0.5 : 0);
    });
  };
}

customElements.define(
  'iso-404',
  class extends HTMLElement {
    connectedCallback() {
      const svg = this.querySelector('svg');

      svg.replaceChildren();
      drawBase(svg);
      // Back to front: larger x is closer.
      const left = makeCap(node('g', {}, svg), 4);
      const paintZero = echo(svg, (g) => makeCap(node('g', { class: 'iso-accent' }, g), 0));
      const right = makeCap(node('g', {}, svg), 4);

      let scale = 1; // screen px per unit, for the blur
      const render = (t, dt) => {
        const open = SHUTTER * dt;
        const from = corners.map(place(capX(1), zeroPose(t - open / 2)));
        const to = corners.map(place(capX(1), zeroPose(t + open / 2)));
        const streak = scale * Math.max(...from.map((p, i) => Math.hypot(to[i][0] - p[0], to[i][1] - p[1])));
        paintZero((cap, u) => drawCap(cap, capX(1), zeroPose(t + u * open)), streak);
        drawCap(left, capX(0), neighbourPose(t));
        drawCap(right, capX(2), neighbourPose(t));
      };

      this.resize = new ResizeObserver(([entry]) => {
        const width = entry.contentRect.width;
        if (!width) return;
        scale = width / svg.viewBox.baseVal.width;
        svg.style.setProperty('--k', String(width / 380));
      });
      this.resize.observe(svg);

      render(0, 0);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      let time = 0;
      let last = 0;
      const frame = (now) => {
        const dt = last ? Math.min(1 / 24, Math.max(1 / 240, (now - last) / 1000)) : 1 / 60;
        last = now;
        time = wrap(time + dt);
        render(time, dt);
        this.raf = requestAnimationFrame(frame);
      };

      // Runs only while on screen, so it also stops when another file's tab is open.
      this.sight = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(this.raf);
        last = 0;
        if (entry.isIntersecting) this.raf = requestAnimationFrame(frame);
      });
      this.sight.observe(svg);
    }

    disconnectedCallback() {
      cancelAnimationFrame(this.raf);
      this.resize?.disconnect();
      this.sight?.disconnect();
    }
  },
);
