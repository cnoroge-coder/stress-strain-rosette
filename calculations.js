/* Core mechanics calculations. Angles are in degrees at the public API. */
(() => {
  const rad = d => d * Math.PI / 180;
  const deg = r => r * 180 / Math.PI;
  const wrap180 = d => ((d % 180) + 180) % 180;

  function stress(sx, sy, txy, thetaDeg) {
    const avg = (sx + sy) / 2;
    const halfDiff = (sx - sy) / 2;
    const radius = Math.hypot(halfDiff, txy);
    const thetaP = radius < 1e-14 ? 0 : wrap180(0.5 * deg(Math.atan2(2 * txy, sx - sy)));
    const thetaS = wrap180(thetaP + 45);
    const a = rad(2 * thetaDeg);
    const sn = avg + halfDiff * Math.cos(a) + txy * Math.sin(a);
    const tn = -halfDiff * Math.sin(a) + txy * Math.cos(a);
    return {
      avg, radius, p1: avg + radius, p2: avg - radius, thetaP, thetaS,
      maxShear: radius, sn, tn, thetaDeg: wrap180(thetaDeg)
    };
  }

  function rosette(type, ea, eb, ec) {
    let ex, ey, gamma;
    if (type === 'rect') {
      ex = ea; ey = ec; gamma = 2 * eb - ea - ec;
    } else {
      ex = ea;
      ey = (2 / 3) * (eb + ec) - ea / 3;
      gamma = (2 / Math.sqrt(3)) * (eb - ec);
    }
    const avg = (ex + ey) / 2;
    const radius = Math.hypot((ex - ey) / 2, gamma / 2);
    const thetaP = radius < 1e-14 ? 0 : wrap180(0.5 * deg(Math.atan2(gamma, ex - ey)));
    return { ex, ey, gamma, avg, radius, ep1: avg + radius, ep2: avg - radius, thetaP };
  }

  function planeStress(exMicro, eyMicro, gammaMicro, E, nu) {
    const ex = exMicro * 1e-6, ey = eyMicro * 1e-6, gamma = gammaMicro * 1e-6;
    const factor = E / (1 - nu * nu);
    const sx = factor * (ex + nu * ey);
    const sy = factor * (ey + nu * ex);
    const G = E / (2 * (1 + nu));
    const txy = G * gamma;
    const s = stress(sx, sy, txy, 0);
    return { sx, sy, txy, p1: s.p1, p2: s.p2, thetaP: s.thetaP };
  }

  window.Mechanics = { stress, rosette, planeStress, wrap180 };
})();
