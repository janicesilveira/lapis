// Compara a via principal de js/chaves.js com o ponto que o grupo LOGOS destaca em cartas já analisadas no blog.
// Uso: node ferramentas/conferir-via.js
// Horas em tempo local médio. As horas históricas são as mais citadas e não foram conferidas em registro civil;
// a de Navalny foi escolhida para reproduzir o Ascendente e as casas citados no blog. As cartas serviram também para
// escolher os pesos: o resultado mostra coerência, não prova.
const path = require('path'), js = f => path.join(__dirname, '..', 'js', f);
globalThis.Astronomy = require(js('vendor/astronomy.min.js'));
const L = require(js('astro.js')); require(js('chaves.js'));
const CARTAS = [ // nome, ano, mês, dia, hora, minuto, lat, lon, casa em destaque
  ['Alice Bailey', 1880, 6, 16, 7, 32, 53.48, -2.24, 10], ['Blavatsky', 1831, 8, 12, 2, 17, 48.45, 35, 4],
  ['Hitler', 1889, 4, 20, 18, 30, 48.25, 13.03, 10], ['Mozart', 1756, 1, 27, 20, 0, 47.8, 13.03, 4],
  ['Leonardo', 1452, 4, 24, 22, 30, 43.78, 10.93, 7], ['Freud', 1856, 5, 6, 18, 30, 49.64, 18.14, 7],
  ['Descartes', 1596, 3, 31, 2, 0, 47, 0.7, 4], ['Navalny', 1976, 6, 4, 13, 0, 55.6, 36.8, 9]
];
let certas = 0;
for (const [n, a, m, d, h, mi, lat, lon, casa] of CARTAS) {
  const t = new Date(Date.UTC(a, m - 1, d, h, mi) - lon * 240000);
  const c = globalThis.LapisChaves.calcular(L, t, L.planets(t), L.houses(t, lat, lon));
  const ok = c.via === casa; certas += ok;
  console.log(ok ? 'igual    ' : 'diferente', n.padEnd(20), `blog ${casa}, Lápis ${c.via}`, c.ordem.slice(0, 3).map(x => `${x[0]}:${x[1].toFixed(1)}`).join('  '));
}
console.log(`${certas} de ${CARTAS.length} iguais`);
