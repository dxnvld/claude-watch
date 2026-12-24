// node docs/make_srt.js > out/subtitles_en.srt  (mismos tiempos que los subtitulos en pantalla)
const fs=require('fs'),d=__dirname+'/../src/',W=1080;eval((fs.readFileSync(d+'words.js','utf8')+';'+fs.readFileSync(d+'timeline.js','utf8').replace(/function captions[\s\S]*/,'')).replace(/\b(const|let) /g,'var '));
const f=t=>{const m=Math.round(t*1000),p=(x,n=2)=>String(x).padStart(n,'0');return `${p(m/36e5|0)}:${p((m/6e4|0)%60)}:${p((m/1000|0)%60)},${p(m%1000,3)}`};
const P=[];for(const w of WD){const l=P[P.length-1];if(l&&l.p===w.p&&(l.t+w.t).length<44){l.t+=' '+w.t;l.e=w.e}else P.push({p:w.p,t:w.t,s:w.s,e:w.e})}
console.log(P.map((c,i)=>`${i+1}\n${f(c.s)} --> ${f(Math.min(c.e+.3,P[i+1]?.s??1e9))}\n${c.t}\n`).join('\n'));
