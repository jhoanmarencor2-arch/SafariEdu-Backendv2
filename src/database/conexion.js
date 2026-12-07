const fs = require('fs');
const path = require('path');
const archivo = path.join(__dirname, 'safari-data.json');
let data = {};
try { data = JSON.parse(fs.readFileSync(archivo, 'utf8')); } catch (_) {}
const nombres = ['usuarios','animales','juegos','aprendizajes','actividades','logros'];
const db = Object.fromEntries(nombres.map(n => [n, Array.isArray(data[n]) ? data[n] : []]));
function guardar() { fs.writeFileSync(archivo, JSON.stringify(db, null, 2)); }
for (const nombre of nombres) {
  const arr = db[nombre];
  for (const metodo of ['push','splice','pop','shift','unshift','sort','reverse']) {
    const original = arr[metodo];
    arr[metodo] = function (...args) { const resultado = original.apply(this,args); guardar(); return resultado; };
  }
}
module.exports = {...db, guardar};
