const L=require('../site/js/astro.js');L.setChironTable(require('../site/data/chiron.json'));
const R=require('/tmp/ref.json');const max={};
for(const c of R){const ms=Date.UTC(c.y,c.m-1,c.d)+c.h*3600e3;const dt=new Date(ms);
 const p=L.planets(dt);for(const k in c.p){const e=Math.abs(L.diff(p[k].lon,c.p[k]))*60;max[k]=Math.max(max[k]||0,e)}
 const h=L.houses(dt,c.lat,c.lon);h.cusps.forEach((v,i)=>{const e=Math.abs(L.diff(v,c.cusps[i]))*60;max['casa'+(i+1)]=Math.max(max['casa'+(i+1)]||0,e)})}
console.log('erro máximo em minutos de arco:');for(const k in max)console.log(k.padEnd(10),max[k].toFixed(2));
const j=R[0];const h=L.houses(new Date(Date.UTC(1991,7,29,22)),j.lat,j.lon);console.log('Janice ASC',L.fmt(h.asc),'MC',L.fmt(h.mc));
