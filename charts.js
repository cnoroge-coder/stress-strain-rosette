/* SVG visualizations: all plotted geometry is generated from current results. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => { const n = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); if (parent) parent.appendChild(n); return n; };
  const txt = (p, x, y, s, attrs = {}) => { const n = el('text', { x, y, fill: '#8fa19a', 'font-size': 10, 'font-family': 'DM Mono, monospace', ...attrs }, p); n.textContent = s; return n; };
  const line = (p, x1, y1, x2, y2, attrs = {}) => el('line', { x1, y1, x2, y2, stroke: '#23302b', 'stroke-width': 1, ...attrs }, p);

  function mohr(svgId, avg, radius, sx, sy, tau, sn, tn) {
    const svg = document.getElementById(svgId); svg.innerHTML = '';
    const H = 360, cx = 300, cy = 177;
    const lim = Math.max(20, Math.abs(avg) + radius, Math.abs(sx), Math.abs(sy), Math.abs(sn)) * 1.28;
    const scale = Math.min(250 / lim, 135 / Math.max(radius, lim * 0.15));
    const X = v => cx + v * scale, Y = v => cy + v * scale; // positive shear plotted downward
    for (let i = -2; i <= 2; i++) {
      const v = i * lim / 2;
      line(svg, X(v), 20, X(v), H - 35, { stroke: '#1f2a26' });
      line(svg, 25, Y(v), 575, Y(v), { stroke: '#1f2a26' });
      txt(svg, X(v) - 10, H - 15, v.toFixed(0));
      txt(svg, 8, Y(v) + 3, v.toFixed(0));
    }
    line(svg, 25, cy, 575, cy, { stroke: '#5a6e67', 'stroke-width': 1.3 });
    line(svg, cx, 18, cx, H - 35, { stroke: '#5a6e67', 'stroke-width': 1.3 });
    txt(svg, 530, cy - 9, 'σ MPa', { fill: '#c3d2cc' });
    txt(svg, cx + 9, 27, 'τ MPa', { fill: '#c3d2cc' });
    el('circle', { cx: X(avg), cy: cy, r: radius * scale, fill: 'rgba(63,185,139,.14)', stroke: '#3fb98b', 'stroke-width': 2 }, svg);
    el('circle', { cx: X(avg), cy: cy, r: 3.5, fill: '#3fb98b' }, svg);
    const pA = { x: X(sx), y: Y(tau) }, pB = { x: X(sy), y: Y(-tau) }, pS = { x: X(sn), y: Y(tn) };
    line(svg, pA.x, pA.y, pB.x, pB.y, { stroke: '#4d635b', 'stroke-dasharray': '4 4' });
    [pA, pB].forEach((p, i) => el('circle', { cx: p.x, cy: p.y, r: 5, fill: i ? '#7d968c' : '#3fb98b', stroke: '#0d1311', 'stroke-width': 1.5 }, svg));
    el('circle', { cx: pS.x, cy: pS.y, r: 6, fill: '#f09c56', stroke: '#0d1311', 'stroke-width': 2 }, svg);
    txt(svg, pA.x + 8, pA.y - 9, 'A', { fill: '#3fb98b', 'font-weight': 'bold' });
    txt(svg, pB.x + 8, pB.y + 15, 'B', { fill: '#9bb0a7', 'font-weight': 'bold' });
    txt(svg, pS.x + 9, pS.y - 10, 'θ', { fill: '#f09c56', 'font-weight': 'bold' });
    txt(svg, 30, 18, 'Positive shear plotted downward', { 'font-size': 9 });
  }

  function element(svgId, theta, sn, tn) {
    const svg = document.getElementById(svgId); svg.innerHTML = '';
    const cx = 210, cy = 158, size = 112, a = -theta * Math.PI / 180; // CCW rotation in SVG screen coordinates
    const pts = [[-size / 2, -size / 2], [size / 2, -size / 2], [size / 2, size / 2], [-size / 2, size / 2]].map(([x, y]) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]);
    el('polygon', { points: pts.map(p => p.join(',')).join(' '), fill: 'rgba(63,185,139,.12)', stroke: '#3fb98b', 'stroke-width': 2 }, svg);
    const norm = [Math.cos(a), Math.sin(a)], tangent = [Math.sin(a), -Math.cos(a)]; // +tangent points along CCW (+y') face
    const defs = el('defs', {}, svg);
    [['greenArrow', '#3fb98b'], ['orangeArrow', '#f09c56']].forEach(([id, c]) => {
      const m = el('marker', { id, markerWidth: 7, markerHeight: 7, refX: 5, refY: 3, orient: 'auto' }, defs);
      el('path', { d: 'M0,0 L6,3 L0,6 Z', fill: c }, m);
    });
    const arrow = (start, vec, color, len = 48, label = '', offset = 5) => {
      const end = [start[0] + vec[0] * len, start[1] + vec[1] * len];
      line(svg, start[0], start[1], end[0], end[1], { stroke: color, 'stroke-width': 2, 'marker-end': `url(#${color === '#f09c56' ? 'orangeArrow' : 'greenArrow'})` });
      if (label) txt(svg, end[0] + offset, end[1] - 5, label, { fill: color, 'font-weight': 'bold' });
    };
    const face = [cx + norm[0] * size / 2, cy + norm[1] * size / 2];
    const nSign = Math.sign(sn) || 1;
    arrow(face, [norm[0] * nSign, norm[1] * nSign], '#3fb98b', 44, `σn ${sn.toFixed(2)}`, 5);
    if (Math.abs(tn) > 1e-6) {
      const s = Math.sign(tn), off = size / 2 + 9, L = size * 0.36;
      const faces = [
        { c: [cx + norm[0] * off, cy + norm[1] * off], d: [tangent[0] * s, tangent[1] * s], lbl: `τ ${tn.toFixed(2)}` },
        { c: [cx - norm[0] * off, cy - norm[1] * off], d: [-tangent[0] * s, -tangent[1] * s], lbl: '' },
        { c: [cx + tangent[0] * off, cy + tangent[1] * off], d: [norm[0] * s, norm[1] * s], lbl: '' },
        { c: [cx - tangent[0] * off, cy - tangent[1] * off], d: [-norm[0] * s, -norm[1] * s], lbl: '' }
      ];
      faces.forEach(f => {
        const st = [f.c[0] - f.d[0] * L, f.c[1] - f.d[1] * L];
        arrow(st, f.d, '#f09c56', L * 2, f.lbl, 5);
      });
    }
    line(svg, 35, cy, 385, cy, { stroke: '#2a3833', 'stroke-dasharray': '3 4' });
    line(svg, cx, 25, cx, 292, { stroke: '#2a3833', 'stroke-dasharray': '3 4' });
    txt(svg, 28, 28, 'Rotated element · outward normal at θ', { 'font-size': 9 });
    txt(svg, 28, 300, `θ = ${theta.toFixed(1)}°`, { fill: '#3fb98b', 'font-size': 11, 'font-weight': 'bold' });
  }

  function rosetteGeometry(type) {
    const svg = document.getElementById('rosetteSvg'); svg.innerHTML = '';
    const angles = type === 'rect' ? [0, 45, 90] : [0, 60, 120], cx = 260, cy = 150, L = 105;
    line(svg, 35, cy, 485, cy, { stroke: '#31413b' });
    line(svg, cx, 20, cx, 280, { stroke: '#31413b' });
    txt(svg, 470, cy - 8, 'x'); txt(svg, cx + 9, 26, 'y');
    angles.forEach((d, i) => {
      const a = d * Math.PI / 180, dx = Math.cos(a) * L, dy = -Math.sin(a) * L;
      line(svg, cx - dx, cy - dy, cx + dx, cy + dy, { stroke: ['#3fb98b', '#f09c56', '#76a9cf'][i], 'stroke-width': 4, 'stroke-linecap': 'round' });
      const tx = cx + dx * 0.72, ty = cy + dy * 0.72;
      txt(svg, tx + 8, ty - 7, `${['A', 'B', 'C'][i]} · ${d}°`, { fill: ['#3fb98b', '#f09c56', '#76a9cf'][i], 'font-size': 11, 'font-weight': 'bold' });
    });
    el('circle', { cx, cy, r: 5, fill: '#e7eeeb' }, svg);
  }

  function strainMohr(avg, radius, ex, ey, gamma) {
    const svg = document.getElementById('strainMohr'); svg.innerHTML = '';
    const cx = 260, cy = 145, lim = Math.max(Math.abs(avg) + radius, Math.abs(ex), Math.abs(ey), 1) * 1.3, scale = Math.min(205 / lim, 105 / Math.max(radius, lim * 0.15));
    const X = v => cx + v * scale, Y = v => cy - v * scale;
    line(svg, 25, cy, 495, cy, { stroke: '#5a6e67', 'stroke-width': 1.3 });
    line(svg, cx, 20, cx, 270, { stroke: '#5a6e67', 'stroke-width': 1.3 });
    for (let i = -2; i <= 2; i++) {
      let v = i * lim / 2;
      line(svg, X(v), 20, X(v), 270, { stroke: '#1f2a26' });
      line(svg, 25, Y(v), 495, Y(v), { stroke: '#1f2a26' });
      txt(svg, X(v) - 9, 285, v.toFixed(0));
    }
    el('circle', { cx: X(avg), cy, r: radius * scale, fill: 'rgba(63,185,139,.14)', stroke: '#3fb98b', 'stroke-width': 2 }, svg);
    el('circle', { cx: X(ex), cy: Y(gamma / 2), r: 5, fill: '#3fb98b' }, svg);
    el('circle', { cx: X(ey), cy: Y(-gamma / 2), r: 5, fill: '#f09c56' }, svg);
    txt(svg, 410, cy - 9, 'ε (με)'); txt(svg, cx + 8, 27, 'γ/2 (με)');
    txt(svg, X(ex) + 7, Y(gamma / 2) - 8, 'A'); txt(svg, X(ey) + 7, Y(-gamma / 2) + 15, 'B');
  }

  window.MechanicsCharts = { mohr, element, rosetteGeometry, strainMohr };
})();
