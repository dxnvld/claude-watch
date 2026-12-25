// Comprueba a 60 fps las piernas de todos: que no se crucen, que de pie vayan rectas, que la rodilla doble hacia su lado y que no salten. node legcheck.js
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});await p.goto('file://'+__dirname+'/src/index.html');await p.waitForFunction(()=>window.ready);await p.evaluate(()=>window.ready);
const r=await p.evaluate(()=>{C.width=C.height=4;const bad=[];let cur,prev=[],ps=-1,n=0,bent=0;window.LEGLOG=(s,S,K,f,dir)=>cur.push({s,S,K,f,D:dir||s});
 for(let i=0;i<Math.floor(END*60);i++){cur=[];const t=i/60,s=sceneAt(t),near=SC.some(x=>Math.abs(t-x[1])<TD+.02);g=C.getContext('2d');base(t);
  for(let j=0;j+1<cur.length;j+=2){const[a,c]=[cur[j],cur[j+1]];n++;if(a.K[0]>=c.K[0]||a.f[0]>c.f[0]+8)bad.push([t.toFixed(2),SC[s][0],'cruce',Math.round(a.f[0]-c.f[0])])}
  cur.forEach((q,j)=>{const mx=(q.S[0]+q.f[0])/2,off=(q.K[0]-mx)*q.D;if(off<-.5)bad.push([t.toFixed(2),SC[s][0],'rodilla al reves']);if(off>3)bent++;if(q.f[1]===FOOT&&q.f[0]===q.S[0]&&Math.abs(off)>.5)bad.push([t.toFixed(2),SC[s][0],'de pie no recta']);
   const a=prev[j];if(a&&ps===s&&!near&&prev.length===cur.length&&Math.max(Math.hypot(a.K[0]-q.K[0],a.K[1]-q.K[1]),Math.hypot(a.f[0]-q.f[0],a.f[1]-q.f[1]))>30)bad.push([t.toFixed(2),SC[s][0],'salto',Math.round(Math.hypot(a.f[0]-q.f[0],a.f[1]-q.f[1]))])});prev=cur;ps=s}
 return{bad,n,bent}});
r.bad.slice(0,40).forEach(x=>console.log(x.join(' ')));console.log(`pares de piernas: ${r.n}, piernas flexionadas: ${r.bent}, fallos: ${r.bad.length}`);if(r.bad.length)process.exitCode=1;await b.close()})()
