/* Lápis — motor de cálculo astrológico.
   Posições: Astronomy Engine (VSOP87 / ELP), longitude eclíptica verdadeira da data, geocêntrica aparente.
   Casas: Plácido (Porfírio acima de 66° de latitude). Nodo verdadeiro. Quíron por tabela (Swiss Ephemeris). */
(function (root) {
  const A = root.Astronomy || (typeof require !== 'undefined' ? require('astronomy-engine') : null);
  const D = Math.PI / 180;
  const norm = x => ((x % 360) + 360) % 360;
  const sin = x => Math.sin(x * D), cos = x => Math.cos(x * D), tan = x => Math.tan(x * D);
  const atan2 = (y, x) => norm(Math.atan2(y, x) / D);

  const BODIES = [
    ['sol', 'Sun'], ['lua', 'Moon'], ['mercurio', 'Mercury'], ['venus', 'Venus'], ['marte', 'Mars'],
    ['jupiter', 'Jupiter'], ['saturno', 'Saturn'], ['urano', 'Uranus'], ['netuno', 'Neptune'], ['plutao', 'Pluto']
  ];

  let chiron = null; // {start: jd, step: dias, lon: [centésimos de grau]}
  function setChironTable(t) { chiron = t; }

  function jd(date) { return date.getTime() / 864e5 + 2440587.5; }

  function lonOf(name, body, t) {
    if (name === 'sol') return A.SunPosition(t).elon;
    if (name === 'lua') return A.EclipticGeoMoon(t).lon;
    return A.Ecliptic(A.GeoVector(A.Body[body], t, true)).elon;
  }

  function trueNode(t) {
    const s = A.GeoMoonState(t);
    const rot = A.Rotation_EQJ_ECT(t);
    const r = A.RotateVector(rot, new A.Vector(s.x, s.y, s.z, s.t));
    const v = A.RotateVector(rot, new A.Vector(s.vx, s.vy, s.vz, s.t));
    const hx = r.y * v.z - r.z * v.y, hy = r.z * v.x - r.x * v.z;
    return atan2(hx, -hy);
  }

  function chironLon(date) {
    if (!chiron) return null;
    const x = (jd(date) - chiron.start) / chiron.step;
    const i = Math.floor(x);
    if (i < 1 || i > chiron.lon.length - 3) return null;
    const p = [-1, 0, 1, 2].map(k => chiron.lon[i + k] / 100);
    for (let k = 1; k < 4; k++) { while (p[k] - p[k - 1] > 180) p[k] -= 360; while (p[k] - p[k - 1] < -180) p[k] += 360; }
    const f = x - i; // Lagrange cúbico em -1,0,1,2
    const v = -p[0] * f * (f - 1) * (f - 2) / 6 + p[1] * (f + 1) * (f - 1) * (f - 2) / 2 - p[2] * (f + 1) * f * (f - 2) / 2 + p[3] * (f + 1) * f * (f - 1) / 6;
    return norm(v);
  }

  function diff(a, b) { let d = norm(a - b); if (d > 180) d -= 360; return d; }

  /* Posições de todos os corpos num instante (Date em UTC). */
  function planets(date) {
    const t = A.MakeTime(date);
    const tA = A.MakeTime(new Date(date.getTime() - 432e5)), tB = A.MakeTime(new Date(date.getTime() + 432e5));
    const out = {};
    for (const [name, body] of BODIES) {
      const lon = lonOf(name, body, t);
      const speed = diff(lonOf(name, body, tB), lonOf(name, body, tA));
      out[name] = { lon, speed, retro: speed < 0 };
    }
    const nn = trueNode(t);
    out.nodoNorte = { lon: nn, speed: diff(trueNode(tB), trueNode(tA)), retro: true };
    out.nodoSul = { lon: norm(nn + 180), speed: out.nodoNorte.speed, retro: true };
    const c = chironLon(date);
    if (c !== null) {
      const sp = diff(chironLon(new Date(date.getTime() + 432e5)), chironLon(new Date(date.getTime() - 432e5)));
      out.quiron = { lon: c, speed: sp, retro: sp < 0 };
    }
    return out;
  }

  /* Casas de Plácido. lat/lon em graus (sul e oeste negativos). */
  function houses(date, lat, lon) {
    const t = A.MakeTime(date);
    const eps = A.e_tilt(t).tobl;
    const ramc = norm(A.SiderealTime(t) * 15 + lon);
    const mc = atan2(sin(ramc), cos(ramc) * cos(eps));
    const asc = atan2(cos(ramc), -(sin(ramc) * cos(eps) + tan(lat) * sin(eps)));
    const cusps = new Array(12);
    cusps[0] = asc; cusps[9] = mc; cusps[6] = norm(asc + 180); cusps[3] = norm(mc + 180);
    let system = 'Plácido';
    const placidus = (f, above) => {
      let l = above ? norm(mc + f * 90) : norm(mc + 180 - f * 90);
      for (let k = 0; k < 50; k++) {
        const dec = Math.asin(sin(eps) * sin(l)) / D;
        const x = tan(lat) * tan(dec);
        if (Math.abs(x) >= 1) return null;
        const ad = Math.asin(x) / D;
        const ra = above ? ramc + f * (90 + ad) : ramc + 180 - f * (90 - ad);
        const nl = atan2(sin(ra), cos(ra) * cos(eps));
        if (Math.abs(diff(nl, l)) < 1e-7) return nl;
        l = nl;
      }
      return l;
    };
    const c11 = placidus(1 / 3, true), c12 = placidus(2 / 3, true), c2 = placidus(2 / 3, false), c3 = placidus(1 / 3, false);
    if (Math.abs(lat) < 66 && [c11, c12, c2, c3].every(v => v !== null)) {
      cusps[10] = c11; cusps[11] = c12; cusps[1] = c2; cusps[2] = c3;
    } else { // Porfírio
      system = 'Porfírio';
      const q1 = norm(asc - mc), q2 = norm(mc + 180 - asc);
      cusps[10] = norm(mc + q1 / 3); cusps[11] = norm(mc + 2 * q1 / 3);
      cusps[1] = norm(asc + q2 / 3); cusps[2] = norm(asc + 2 * q2 / 3);
    }
    cusps[4] = norm(cusps[10] + 180); cusps[5] = norm(cusps[11] + 180);
    cusps[7] = norm(cusps[1] + 180); cusps[8] = norm(cusps[2] + 180);
    return { asc, mc, cusps, ramc, eps, system };
  }

  /* Em que casa (1–12) cai uma longitude. */
  function houseOf(lon, cusps) {
    for (let i = 0; i < 12; i++) {
      const a = cusps[i], b = cusps[(i + 1) % 12];
      if (norm(lon - a) < norm(b - a)) return i + 1;
    }
    return 12;
  }

  /* Instante (Date UTC) em que o Sol volta à longitude natal no ano dado. */
  function solarReturn(natalSunLon, year, month, day) {
    const start = new Date(Date.UTC(year, month - 1, day) - 4 * 864e5);
    const t = A.SearchSunLongitude(natalSunLon, A.MakeTime(start), 9);
    return t ? t.date : null;
  }

  /* Data e hora local num fuso IANA → instante UTC (Date). Usa a base histórica de fusos do navegador. */
  function zonedToUtc(y, mo, d, h, mi, tz) {
    const guess = Date.UTC(y, mo - 1, d, h, mi);
    let t = guess;
    for (let k = 0; k < 3; k++) t = guess - offsetMin(new Date(t), tz) * 6e4;
    return new Date(t);
  }
  function offsetMin(date, tz) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    const p = Object.fromEntries(f.formatToParts(date).filter(x => x.type !== 'literal').map(x => [x.type, +x.value]));
    const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
    return Math.round((asUtc - Math.floor(date.getTime() / 1000) * 1000) / 6e4);
  }


  /* Longitude de um só corpo (mais leve que planets). */
  function lonAt(key, date) {
    if (key === 'quiron') return chironLon(date);
    if (key === 'nodoNorte') return trueNode(A.MakeTime(date));
    const b = BODIES.find(x => x[0] === key);
    return lonOf(key, b[1], A.MakeTime(date));
  }
  /* Instantes em que o corpo passa pela longitude alvo entre duas datas (todas as passagens, com retrogradações). */
  function hits(key, targets, from, to, stepDays) {
    const step = stepDays * 864e5, out = targets.map(() => []);
    let t0 = from.getTime(), l0 = lonAt(key, from);
    for (let t1 = t0 + step; t0 < to.getTime(); t0 = t1, t1 += step) {
      const l1 = lonAt(key, new Date(t1));
      if (l0 === null || l1 === null) { l0 = l1; continue; }
      targets.forEach((tg, i) => {
        const d0 = diff(l0, tg), d1 = diff(l1, tg);
        if (Math.sign(d0) !== Math.sign(d1) && Math.abs(d0) < 20 && Math.abs(d1) < 20) {
          let a = t0, b = t1, da = d0;
          for (let k = 0; k < 22; k++) { const m = (a + b) / 2, dm = diff(lonAt(key, new Date(m)), tg); if (Math.sign(dm) === Math.sign(da)) { a = m; da = dm; } else b = m; }
          out[i].push(new Date((a + b) / 2));
        }
      });
      l0 = l1;
    }
    return out;
  }

  const SIGNS = ['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'];
  const signOf = lon => Math.floor(norm(lon) / 30);
  function fmt(lon) {
    const x = norm(lon) % 30;
    let g = Math.floor(x), m = Math.round((x - g) * 60);
    if (m === 60) { g += 1; m = 0; }
    return `${g}°${String(m).padStart(2, '0')}' ${SIGNS[signOf(lon)]}`;
  }

  /* Aspectos maiores entre dois conjuntos de pontos. */
  const ASPECTS = [
    { key: 'conjuncao', ang: 0, orb: 8 }, { key: 'oposicao', ang: 180, orb: 8 }, { key: 'trigono', ang: 120, orb: 7 },
    { key: 'quadratura', ang: 90, orb: 7 }, { key: 'sextil', ang: 60, orb: 5 }
  ];
  function aspect(a, b, orbScale = 1) {
    const d = Math.abs(diff(a, b));
    for (const as of ASPECTS) { const o = Math.abs(d - as.ang); if (o <= as.orb * orbScale) return { key: as.key, orb: o }; }
    return null;
  }

  const api = { lonAt, hits, planets, houses, houseOf, solarReturn, zonedToUtc, offsetMin, setChironTable, aspect, diff, norm, fmt, signOf, SIGNS, jd };
  if (typeof module !== 'undefined') module.exports = api; else root.LapisAstro = api;
})(typeof window !== 'undefined' ? window : globalThis);
