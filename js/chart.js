/* Lápis — mandala astrológica em SVG. */
(function (root) {
  const GL = { sol: '☉', lua: '☽', mercurio: '☿', venus: '♀', marte: '♂', jupiter: '♃', saturno: '♄', urano: '♅', netuno: '♆', plutao: '♇', quiron: '⚷', nodoNorte: '☊' };
  const NM = { sol: 'Sol', lua: 'Lua', mercurio: 'Mercúrio', venus: 'Vênus', marte: 'Marte', jupiter: 'Júpiter', saturno: 'Saturno', urano: 'Urano', netuno: 'Netuno', plutao: 'Plutão', quiron: 'Quíron', nodoNorte: 'Nodo Norte' };
  const SG = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  const EL = ['fogo', 'terra', 'ar', 'agua'];
  const vs = g => g + '︎';
  const norm = x => ((x % 360) + 360) % 360;

  /* opts: {planets, houses, size, label} → string SVG */
  function mandala(o) {
    const S = 600, c = S / 2, R1 = 288, R2 = 246, R3 = 200, R4 = 92;
    const asc = o.houses ? o.houses.asc : 0;
    const th = lon => (180 + (lon - asc)) * Math.PI / 180;
    const P = (lon, r) => [c + r * Math.cos(th(lon)), c - r * Math.sin(th(lon))];
    const f = n => n.toFixed(1);
    let s = `<svg viewBox="-24 -24 ${S + 48} ${S + 48}" role="img" aria-label="${o.label || 'Mandala astrológica'}" class="mandala">`;
    s += `<circle cx="${c}" cy="${c}" r="${R1}" class="m-out"/><circle cx="${c}" cy="${c}" r="${R2}" class="m-ring"/><circle cx="${c}" cy="${c}" r="${R3}" class="m-ring"/><circle cx="${c}" cy="${c}" r="${R4}" class="m-in"/>`;
    for (let i = 0; i < 12; i++) {
      const [x1, y1] = P(i * 30, R2), [x2, y2] = P(i * 30, R1);
      s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="m-tick"/>`;
      const [gx, gy] = P(i * 30 + 15, (R1 + R2) / 2);
      s += `<text x="${f(gx)}" y="${f(gy)}" class="g m-sign el-${EL[i % 4]}" dominant-baseline="central" text-anchor="middle">${vs(SG[i])}</text>`;
      for (let d = 5; d < 30; d += 5) { const [a1, b1] = P(i * 30 + d, R2), [a2, b2] = P(i * 30 + d, R2 + (d % 10 ? 5 : 9)); s += `<line x1="${f(a1)}" y1="${f(b1)}" x2="${f(a2)}" y2="${f(b2)}" class="m-deg"/>`; }
    }
    if (o.houses) {
      o.houses.cusps.forEach((cu, i) => {
        const ang = i === 0 || i === 3 || i === 6 || i === 9;
        const [x1, y1] = P(cu, R4), [x2, y2] = P(cu, ang ? R1 + 8 : R2);
        s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="${ang ? 'm-axis' : 'm-cusp'}"/>`;
        const nx = o.houses.cusps[(i + 1) % 12], mid = cu + norm(nx - cu) / 2;
        const [hx, hy] = P(mid, R4 + 14);
        s += `<text x="${f(hx)}" y="${f(hy)}" class="m-hn" dominant-baseline="central" text-anchor="middle">${i + 1}</text>`;
      });
      const [ax, ay] = P(asc, R1 + 10); s += `<text x="${f(ax - 4)}" y="${f(ay - 8)}" class="m-lab" text-anchor="end">AC</text>`;
      const [mx, my] = P(o.houses.mc, R1 + 10); s += `<text x="${f(mx)}" y="${f(my - 6)}" class="m-lab" text-anchor="middle">MC</text>`;
    }
    // planetas com afastamento para não sobrepor
    const items = Object.keys(GL).filter(k => o.planets[k]).map(k => ({ k, lon: o.planets[k].lon, pos: o.planets[k].lon }));
    items.sort((a, b) => a.lon - b.lon);
    for (let it = 0; it < 30; it++) {
      let moved = false;
      for (let i = 0; i < items.length; i++) {
        const a = items[i], b = items[(i + 1) % items.length];
        const gap = norm(b.pos - a.pos);
        if (items.length > 1 && gap < 8.5) { a.pos -= (8.5 - gap) / 2; b.pos += (8.5 - gap) / 2; moved = true; }
      }
      if (!moved) break;
    }
    for (const p of items) {
      const [x0, y0] = P(p.lon, R3), [x1, y1] = P(p.lon, R3 - 8), [gx, gy] = P(p.pos, R3 - 30);
      const hi = o.highlight && o.highlight.includes(p.k) ? ' hi' : '';
      s += `<line x1="${f(x0)}" y1="${f(y0)}" x2="${f(x1)}" y2="${f(y1)}" class="m-pt${hi}"/>`;
      s += `<g class="plbtn" data-k="${p.k}" tabindex="0" role="button" aria-label="${NM[p.k]}"><circle cx="${f(gx)}" cy="${f(gy)}" r="17" fill="transparent"/><text x="${f(gx)}" y="${f(gy)}" class="g m-pl${hi}" dominant-baseline="central" text-anchor="middle">${vs(GL[p.k])}${o.planets[p.k].retro && !['nodoNorte', 'sol', 'lua'].includes(p.k) ? '<tspan class="m-r" dy="6">r</tspan>' : ''}</text></g>`;
    }
    // aspectos no centro
    if (o.aspects) {
      for (const a of o.aspects) {
        const [x1, y1] = P(a.a, R4 - 4), [x2, y2] = P(a.b, R4 - 4);
        s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="m-asp ${a.tipo}"/>`;
      }
    }
    return s + '</svg>';
  }

  const api = { mandala, GL, SG, NM, vs };
  if (typeof module !== 'undefined') module.exports = api; else root.LapisChart = api;
})(typeof window !== 'undefined' ? window : globalThis);
