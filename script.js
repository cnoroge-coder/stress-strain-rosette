(() => {
  const $ = id => document.getElementById(id), num = id => Number($(id).value);
  const fmt = (v, n = 3) => Number.isFinite(v) ? v.toFixed(n) : '—';
  const set = (id, v) => $(id).textContent = v;
  let rosetteType = 'rect';

  function updateStress() {
    const sx = num('sx'), sy = num('sy'), t = num('txy'), theta = num('theta');
    if (![sx, sy, t, theta].every(Number.isFinite)) return;
    const r = Mechanics.stress(sx, sy, t, theta);
    set('p1', fmt(r.p1)); set('p2', fmt(r.p2)); set('tmax', fmt(r.maxShear)); set('avg', fmt(r.avg));
    set('pangle', `${fmt(r.thetaP, 2)}°`); set('sangle', `${fmt(r.thetaS, 2)}°`);
    set('sn', fmt(r.sn)); set('tn', fmt(r.tn)); set('elementAngle', `${fmt(theta, 1)}°`);
    MechanicsCharts.mohr('mohr', r.avg, r.radius, sx, sy, t, r.sn, r.tn);
    MechanicsCharts.element('element', theta, r.sn, r.tn);
  }

  function updateRosette() {
    const values = ['ea', 'eb', 'ec', 'young', 'poisson'].map(num), [ea, eb, ec, E, nu] = values;
    if (!values.every(Number.isFinite) || E <= 0 || nu <= -1 || nu >= 0.5) {
      ['ex', 'ey', 'gxy', 'ep1', 'ep2', 'epangle', 'sp1', 'sp2', 'stressComponents'].forEach(id => set(id, 'Invalid inputs'));
      return;
    }
    const r = Mechanics.rosette(rosetteType, ea, eb, ec);
    const s = Mechanics.planeStress(r.ex, r.ey, r.gamma, E, nu);
    set('ex', fmt(r.ex, 2)); set('ey', fmt(r.ey, 2)); set('gxy', fmt(r.gamma, 2));
    set('ep1', fmt(r.ep1, 2)); set('ep2', fmt(r.ep2, 2)); set('epangle', `${fmt(r.thetaP, 2)}°`);
    set('sp1', fmt(s.p1, 3)); set('sp2', fmt(s.p2, 3));
    set('stressComponents', `${fmt(s.sx, 2)} / ${fmt(s.sy, 2)} / ${fmt(s.txy, 2)} MPa`);
    MechanicsCharts.rosetteGeometry(rosetteType);
    MechanicsCharts.strainMohr(r.avg, r.radius, r.ex, r.ey, r.gamma);
  }

  function loadStress(v) {
    Object.entries(v).forEach(([k, val]) => $(k).value = val);
    updateStress();
    document.querySelector('[data-tab="stress"]').click();
  }

  function loadRosette(t) {
    rosetteType = t.type;
    document.querySelectorAll('[data-rosette]').forEach(b => b.classList.toggle('active', b.dataset.rosette === t.type));
    setRosetteLabels();
    Object.entries({ ea: t.input.ea, eb: t.input.eb, ec: t.input.ec, young: t.input.E, poisson: t.input.nu }).forEach(([k, v]) => $(k).value = v);
    updateRosette();
    document.querySelector('[data-tab="rosette"]').click();
  }

  function setRosetteLabels() {
    const a = rosetteType === 'rect' ? [0, 45, 90] : [0, 60, 120];
    ['gaugeA', 'gaugeB', 'gaugeC'].forEach((id, i) => set(id, `${['εa', 'εb', 'εc'][i]} · ${a[i]}°`));
  }

  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tab,.panel').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    $(b.dataset.tab).classList.add('active');
  }));

  document.querySelectorAll('[data-rosette]').forEach(b => b.addEventListener('click', () => {
    rosetteType = b.dataset.rosette;
    document.querySelectorAll('[data-rosette]').forEach(x => x.classList.toggle('active', x === b));
    setRosetteLabels();
    updateRosette();
  }));

  ['sx', 'sy', 'txy', 'theta'].forEach(id => $(id).addEventListener('input', updateStress));
  ['ea', 'eb', 'ec', 'young', 'poisson'].forEach(id => $(id).addEventListener('input', updateRosette));
  $('stressReset').addEventListener('click', () => loadStress({ sx: 80, sy: 20, txy: 30, theta: 30 }));

  function renderValidation() {
    const results = Validation.run(), passed = results.filter(x => x.pass).length;
    set('validationSummary', `${passed} / ${results.length} SCENARIOS PASSED`);
    $('validationCases').innerHTML = '';
    results.forEach(t => {
      const card = document.createElement('article'); card.className = 'validation-case';
      const head = document.createElement('div'); head.className = 'case-head';
      const h = document.createElement('h3'); h.textContent = t.title; head.append(h);
      const badge = document.createElement('span'); badge.className = `status ${t.pass ? 'pass' : 'fail'}`; badge.textContent = t.pass ? 'PASS' : 'FAIL'; head.append(badge); card.append(head);
      const desc = document.createElement('p'); desc.className = 'case-desc'; desc.textContent = t.desc; card.append(desc);
      const table = document.createElement('table'); table.className = 'case-table'; table.innerHTML = '<thead><tr><th>Result</th><th>Expected</th><th>Computed</th></tr></thead>';
      const body = document.createElement('tbody');
      t.rows.forEach(r => {
        const tr = document.createElement('tr');
        [r.key, r.expected.toFixed(4), r.actual.toFixed(4)].forEach(v => {
          const td = document.createElement('td'); td.textContent = v; tr.append(td);
        });
        body.append(tr);
      });
      table.append(body); card.append(table);
      const btn = document.createElement('button'); btn.className = 'load-case'; btn.textContent = 'Load inputs into calculator →';
      btn.addEventListener('click', () => t.kind === 'stress' ? loadStress(t.input) : loadRosette(t));
      card.append(btn);
      $('validationCases').append(card);
    });
  }

  setRosetteLabels(); updateStress(); updateRosette(); renderValidation();
})();
