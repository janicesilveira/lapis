// Confere se cada destaque de js/ritmo.js ainda existe nos textos do site.
// Uso: node ferramentas/conferir-destaques.js
const fs = require('fs'), path = require('path');
const js = path.join(__dirname, '..', 'js');
require(path.join(js, 'ritmo.js'));
const textos = fs.readdirSync(js).filter(f => f.endsWith('.js') && f !== 'ritmo.js').map(f => fs.readFileSync(path.join(js, f), 'utf8')).join('\n').toLowerCase();
const perdidos = globalThis.LapisRitmo.lista.filter(d => !textos.includes(d.busca));
for (const d of perdidos) console.log('não achei:', d.linha);
console.log(`${globalThis.LapisRitmo.lista.length - perdidos.length} de ${globalThis.LapisRitmo.lista.length} destaques em uso`);
process.exit(perdidos.length ? 1 : 0);
