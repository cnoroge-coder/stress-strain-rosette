/* Reference values are independently hand-derived and intentionally fixed. */
(() => {
  const tests = [
    { id: 'stress1', kind: 'stress', title: 'Stress case A · uniaxial tension', desc: 'σx = 100 MPa, σy = 0 MPa, τxy = 0 MPa; selected plane θ = 30°.', input: { sx: 100, sy: 0, txy: 0, theta: 30 }, expected: { p1: 100, p2: 0, maxShear: 50, sn: 75, tn: -43.3012701892, thetaP: 0 } },
    { id: 'stress2', kind: 'stress', title: 'Stress case B · pure shear', desc: 'σx = 0 MPa, σy = 0 MPa, τxy = 50 MPa; selected plane θ = 0°.', input: { sx: 0, sy: 0, txy: 50, theta: 0 }, expected: { p1: 50, p2: -50, maxShear: 50, sn: 0, tn: 50, thetaP: 45 } },
    { id: 'rect', kind: 'rosette', type: 'rect', title: 'Rectangular rosette · 0°/45°/90°', desc: 'Gauge readings εa = 1000 με, εb = 500 με, εc = −200 με; E = 200,000 MPa, ν = 0.30.', input: { ea: 1000, eb: 500, ec: -200, E: 200000, nu: 0.3 }, expected: { ex: 1000, ey: -200, gamma: 200, ep1: 1008.2762530, ep2: -208.2762530, thetaP: 4.731161104, sx: 206.5934066, sy: 21.9780220, txy: 15.38461538, p1: 207.8666763, p2: 20.7047523 } },
    { id: 'delta', kind: 'rosette', type: 'delta', title: 'Delta rosette · 0°/60°/120°', desc: 'Gauge readings εa = 800 με, εb = 300 με, εc = −100 με; E = 70,000 MPa, ν = 0.33.', input: { ea: 800, eb: 300, ec: -100, E: 70000, nu: 0.33 }, expected: { ex: 800, ey: -133.3333333, gamma: 461.8802154, ep1: 854.0166451, ep2: -187.3499790, thetaP: 13.16475175, sx: 59.3872742, sy: 10.2644671, txy: 12.1547425, p1: 62.2302555, p2: 7.4214858 } }
  ];

  function run() {
    return tests.map(t => {
      let actual;
      if (t.kind === 'stress') {
        actual = Mechanics.stress(t.input.sx, t.input.sy, t.input.txy, t.input.theta);
      } else {
        const r = Mechanics.rosette(t.type, t.input.ea, t.input.eb, t.input.ec);
        const s = Mechanics.planeStress(r.ex, r.ey, r.gamma, t.input.E, t.input.nu);
        actual = { ...r, ...s };
      }
      const keys = t.kind === 'stress' ? ['p1', 'p2', 'maxShear', 'sn', 'tn', 'thetaP'] : ['ex', 'ey', 'gamma', 'ep1', 'ep2', 'thetaP', 'sx', 'sy', 'txy', 'p1', 'p2'];
      const rows = keys.map(k => ({ key: k, expected: t.expected[k], actual: actual[k], pass: Number.isFinite(actual[k]) && Math.abs(actual[k] - t.expected[k]) < 0.03 }));
      return { ...t, rows, pass: rows.every(r => r.pass) };
    });
  }

  window.Validation = { tests, run };
})();
