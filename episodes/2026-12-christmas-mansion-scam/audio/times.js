// node audio/times.js > audio/times.json  (tiempos de las escenas para musica, efectos y render)
const fs=require('fs'),d=__dirname+'/../src/',W=1080;eval((fs.readFileSync(d+'words.js','utf8')+';'+fs.readFileSync(d+'timeline.js','utf8').replace(/function captions[\s\S]*/,'')).replace(/\b(const|let) /g,'var '));
console.log(JSON.stringify(Object.fromEntries(Object.entries(T).map(([k,v])=>[k,+v.toFixed(4)])),null,0));
