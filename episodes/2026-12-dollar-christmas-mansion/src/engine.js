// Motor 2D determinista: draw(t) siempre da el mismo cuadro para el mismo t.
const W=1080,H=1920,INK='#17113f',CREAM='#FFF6DF',RED='#E8432E',GOLD='#FFC93C';
const C=document.getElementById('c');C.width=W;C.height=H;
let g=C.getContext('2d');
const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min;
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,u)=>a+(b-a)*u,inv=(a,b,x)=>clamp((x-a)/(b-a));
const eOut=u=>1-Math.pow(1-clamp(u),3),eIn=u=>Math.pow(clamp(u),3),eIO=u=>{u=clamp(u);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2};
const smooth=u=>{u=clamp(u);return u*u*(3-2*u)};
const back=(u,s=1.9)=>{u=clamp(u);return 1+(s+1)*Math.pow(u-1,3)+s*Math.pow(u-1,2)};
const elast=u=>{u=clamp(u);return u===0?0:u===1?1:Math.pow(2,-9*u)*sin((u*9-.75)*TAU/3)+1};
const bounce=u=>{u=clamp(u);const n=7.5625,d=2.75;return u<1/d?n*u*u:u<2/d?n*(u-=1.5/d)*u+.75:u<2.5/d?n*(u-=2.25/d)*u+.9375:n*(u-=2.625/d)*u+.984375};
const rnd=i=>{const x=sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const nz=(x,s=0)=>{const i=Math.floor(x),f=smooth(x-i);return lerp(rnd(i+s*57.3),rnd(i+1+s*57.3),f)*2-1};
const hex=c=>{c=c.slice(1);if(c.length===3)c=[...c].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const mix=(a,b,u)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(lerp(v,B[i],clamp(u))).toString(16).padStart(2,'0')).join('')};
const rgba=(c,a)=>{const h=hex(c);return`rgba(${h[0]},${h[1]},${h[2]},${a})`};
const p2=s=>new Path2D(s);
function at(x,y,r,s,fn,sy){g.save();g.translate(x,y);if(r)g.rotate(r);if(s!==1||sy!=null)g.scale(s,sy??s);fn();g.restore()}
function alpha(a,fn){if(a<=0)return;g.save();g.globalAlpha*=clamp(a);fn();g.restore()}
function shp(p,fill,lw=8,ink=INK){if(typeof p==='string')p=p2(p);if(fill){g.fillStyle=fill;g.fill(p)}if(lw){g.strokeStyle=ink;g.lineWidth=lw;g.lineJoin='round';g.lineCap='round';g.stroke(p)}return p}
function clip(p,fn){if(typeof p==='string')p=p2(p);g.save();g.clip(p);fn();g.restore()}
function rr(x,y,w,h,r){const p=new Path2D();p.roundRect(x,y,w,h,r);return p}
function circ(x,y,r,ry){const p=new Path2D();p.ellipse(x,y,r,ry??r,0,0,TAU);return p}
function line(pts,c,w,close){g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));if(close)g.closePath();g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()}
function lg(x0,y0,x1,y1,...st){const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>Array.isArray(s)?q.addColorStop(s[0],s[1]):q.addColorStop(i/(st.length-1),s));return q}
function rg(x,y,r,...st){const q=g.createRadialGradient(x,y,0,x,y,r);st.forEach((s,i)=>Array.isArray(s)?q.addColorStop(s[0],s[1]):q.addColorStop(i/(st.length-1),s));return q}
function fillR(x,y,w,h,f){g.fillStyle=f;g.fillRect(x,y,w,h)}
// resplandor aditivo
function glow(x,y,r,c,a=1,sy=1){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=a;g.translate(x,y);g.scale(1,sy);g.fillStyle=rg(0,0,r,[0,rgba(c,.9)],[.25,rgba(c,.42)],[.6,rgba(c,.1)],[1,rgba(c,0)]);g.fillRect(-r,-r,2*r,2*r);g.restore()}
function shadow(x,y,rx,ry,a=.4){g.save();g.globalAlpha*=a;g.translate(x,y);g.scale(1,ry/rx);g.fillStyle=rg(0,0,rx,[0,'#070420'],[.55,rgba('#070420',.7)],[1,rgba('#070420',0)]);g.fillRect(-rx,-rx,2*rx,2*rx);g.restore()}
// union de piezas con un solo contorno limpio (manos, brazos)
function blob(parts,fill,ow=7,ink=INK){for(const pass of[0,1])for(const q of parts){g.beginPath();
  if(q.r!=null){g.arc(q.x,q.y,q.r+(pass?0:ow),0,TAU);g.fillStyle=pass?(q.f||fill):ink;g.fill()}
  else{const p=q.p;g.moveTo(p[0][0],p[0][1]);if(p.length===3&&q.c)g.quadraticCurveTo(p[1][0],p[1][1],p[2][0],p[2][1]);else for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);
   g.lineCap=q.cap||'round';g.lineJoin='round';g.lineWidth=q.w+(pass?0:ow*2);g.strokeStyle=pass?(q.f||fill):ink;g.stroke()}}}
// ---------- camara 2.5D: las capas se dibujan en coordenadas de pantalla en reposo
const cam={x:0,y:0,z:0,r:0,sx:0,sy:0};
function setCam(o={}){Object.assign(cam,{x:0,y:0,z:0,r:0,sx:0,sy:0},o)}
function layer(z,fn){g.save();const s=z/max(.05,z-cam.z);g.translate(W/2+cam.sx,H/2+cam.sy);g.rotate(cam.r);g.scale(s,s);g.translate(-W/2-cam.x/z,-H/2-cam.y/z);fn();g.restore()}
function shake(t,t0,amp,dur=.5,f=34){const u=(t-t0)/dur;if(u<0||u>1)return[0,0];const a=amp*Math.pow(1-u,2);return[a*nz(t*f,1),a*nz(t*f,2)]}
// ---------- texto
function txt(s,x,y,sz,o={}){const{f='ArchivoBlack',c=CREAM,lw=0,ink=INK,al='center',sx=1,sp=0,w=''}=o;g.save();g.translate(x,y);g.scale(sx,1);g.font=`${w} ${sz}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.letterSpacing=sp+'px';g.lineJoin='round';if(o.sh){g.fillStyle=g.strokeStyle=o.sh;g.lineWidth=lw;if(lw)g.strokeText(s,0,o.sd||sz*.09);g.fillText(s,0,o.sd||sz*.09)}if(lw){g.strokeStyle=ink;g.lineWidth=lw;g.strokeText(s,0,0)}g.fillStyle=c;g.fillText(s,0,0);g.restore()}
function tw(s,sz,o={}){g.save();g.font=`${o.w||''} ${sz}px ${o.f||'ArchivoBlack'}`;g.letterSpacing=(o.sp||0)+'px';const w=g.measureText(s).width;g.restore();return w}
// subtitulo de la marca: letra gruesa condensada, contorno tinta, filo rojo
function caption(s,x,y,u,o={}){const k=back(u/.12,2.6),sz=o.sz||104;const words=s.split(' ');const F={f:'Jost',w:'900',sx:.86};
  at(x,y,o.r||0,lerp(.72,1,k),()=>{const ws=words.map(w=>tw(w.replace(/\*/g,''),sz,{f:'Jost',w:'900'})*.86),gap=sz*.24,tot=ws.reduce((a,b)=>a+b,0)+gap*(words.length-1),fit=min(1,900/tot);g.scale(fit,fit);
   for(const pass of[0,1,2]){let cx=-tot/2;words.forEach((w,i)=>{const hi=w.includes('*'),q=w.replace(/\*/g,'');if(pass===0){g.save();g.shadowColor='rgba(8,4,34,.55)';g.shadowBlur=22;g.shadowOffsetY=8;txt(q,cx+ws[i]/2,9,sz,{...F,c:RED,lw:24,ink:INK});g.restore();txt(q,cx+ws[i]/2,10,sz,{...F,c:RED,lw:24,ink:INK})}
     if(pass===1)txt(q,cx+ws[i]/2,7,sz,{...F,c:RED,lw:6,ink:RED});if(pass===2){txt(q,cx+ws[i]/2,0,sz,{...F,c:hi?GOLD:CREAM,lw:15,ink:INK})}cx+=ws[i]+gap})}})}
// rotulo grande de impacto
function slam(s,x,y,sz,u,o={}){if(u<=0)return;const k=u<.13?lerp(2.7,.93,eIn(u/.13)):lerp(.93,1,elast((u-.13)/.45));const ft=min(1,(o.max||930)/(tw(s,sz,{sp:-1})+sz*.2));alpha(inv(0,.06,u),()=>at(x,y,o.r??-.04,k*(o.k||1)*ft,()=>txt(s,0,0,sz,{c:o.c||CREAM,lw:sz*.2,sh:o.sh||RED,sd:sz*.085,sp:-1,...o.t})))}
// ---------- particulas deterministas
function snow(t,n,o={}){const{sp=120,sz=6,wind=30,seed=0,a=.9,y0=-40,y1=H+40,x0=-80,x1=W+80,c='#eef3ff'}=o;g.save();g.fillStyle=c;for(let i=0;i<n;i++){const r=rnd(i+seed),v=sp*(.55+r*.9),h=y1-y0,y=y0+((rnd(i*3.1+seed)*h+t*v)%h),x=x0+(((rnd(i*7.7+seed)*(x1-x0)+t*wind*(.5+r)+26*sin(t*(.8+r)+i))%(x1-x0))+(x1-x0))%(x1-x0),s=sz*(.4+rnd(i*1.9+seed)*.9);g.globalAlpha=a*(.45+.55*r);g.beginPath();g.arc(x,y,s,0,TAU);g.fill()}g.restore()}
function burst(t,t0,n,x,y,o={}){const u=t-t0;if(u<0)return;const{v=900,gr=1500,sz=10,c=['#ffffff'],dir=-PI/2,spread=PI,life=1.2,seed=0}=o;if(u>life)return;g.save();for(let i=0;i<n;i++){const a=dir+(rnd(i+seed)-.5)*spread,q=v*(.3+rnd(i*2.3+seed)*.8),X=x+cos(a)*q*u*(1-.25*u),Y=y+sin(a)*q*u+gr*u*u/2,s=sz*(.4+rnd(i*5.1+seed));g.globalAlpha=clamp(1.6*(1-u/life));g.fillStyle=c[i%c.length];g.beginPath();g.arc(X,Y,s*(1-.4*u/life),0,TAU);g.fill()}g.restore()}
const CONF=['#FFC93C','#E8432E','#37B7A5','#FF7BB0','#FFF6DF','#5C7CFF'];
function confetti(t,t0,n,x,y,o={}){const u=t-t0;if(u<0)return;const{v=1500,gr=900,seed=0,dir=-PI/2,spread=1.5,drag=1.7,sz=26}=o;g.save();for(let i=0;i<n;i++){const a=dir+(rnd(i+seed)-.5)*spread,q=v*(.35+.85*rnd(i*2.3+seed)),e=(1-Math.exp(-drag*u))/drag,vt=gr/drag/2.2,X=x+cos(a)*q*e+28*sin(u*4+i),Y=y+sin(a)*q*e+vt*(u-e),s=sz*(.5+rnd(i*5.1+seed)*.7),f=u*(5+7*rnd(i*9+seed))+i;if(Y>H+60)continue;g.save();g.translate(X,Y);g.rotate(f*.6);g.scale(1,cos(f)*.9+.05);g.fillStyle=CONF[i%6];g.fillRect(-s/2,-s*.32,s,s*.64);g.fillStyle='rgba(20,10,60,.18)';if(cos(f)<0)g.fillRect(-s/2,-s*.32,s,s*.64);g.restore()}g.restore()}
function smoke(t,x,y,n,o={}){const{h=300,w=60,c='#b9b4e8',a=.3,sp=.25,wind=60,seed=0}=o;for(let i=0;i<n;i++){const u=((t*sp+i/n+rnd(i+seed)*.05)%1+1)%1;g.save();g.globalAlpha=a*sin(PI*Math.pow(u,.6));const X=x+wind*u*u+14*sin(u*7+i),Y=y-h*u,r=w*(.3+u);g.fillStyle=rg(X,Y,r,[0,rgba(c,.9)],[.6,rgba(c,.45)],[1,rgba(c,0)]);g.fillRect(X-r,Y-r,2*r,2*r);g.restore()}}
function rays(x,y,t,n,c,a,R=1800,sp=.12){g.save();g.translate(x,y);g.rotate(t*sp);g.globalAlpha*=a;g.fillStyle=c;for(let i=0;i<n;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,R,i*TAU/n,(i+.5)*TAU/n);g.fill()}g.restore()}
function speed(t,x,y,n,c,a=1){g.save();g.globalAlpha*=a;g.fillStyle=c;const k=Math.floor(t*30);for(let i=0;i<n;i++){const q=rnd(i+k*17)*TAU,w=.008+.02*rnd(i*3+k),r=520+380*rnd(i*5+k);g.beginPath();g.moveTo(x+cos(q)*r,y+sin(q)*r);g.lineTo(x+cos(q-w)*2200,y+sin(q-w)*2200);g.lineTo(x+cos(q+w)*2200,y+sin(q+w)*2200);g.fill()}g.restore()}
// ---------- lienzos en cache
const cache={};
function cached(k,w,h,s,fn){if(!cache[k]){const c=document.createElement('canvas');c.width=w*s;c.height=h*s;const o=g;g=c.getContext('2d');g.scale(s,s);fn();g=o;cache[k]=c}return cache[k]}
const GR=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<65536;i++){const v=110+rnd(i*1.37)*90;d.data.set([v,v,v,255],i*4)}x.putImageData(d,0,0);return c})();
const small=document.createElement('canvas');small.width=W/8;small.height=H/8;const sm=small.getContext('2d');
const tiny=document.createElement('canvas');tiny.width=W/24;tiny.height=H/24;const tn=tiny.getContext('2d');
function post(t,o={}){const{bloom=.24,vig=.5,vc='#0a0530',tint,ta=.1,grain=.05,bw=0}=o;
  if(bloom){sm.globalCompositeOperation='source-over';sm.filter='brightness(.8) contrast(1.9)';sm.drawImage(g.canvas,0,0,W/8,H/8);sm.filter='none';tn.drawImage(small,0,0,W/24,H/24);g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='screen';g.imageSmoothingQuality='high';g.globalAlpha=bloom;g.drawImage(tiny,0,0,W,H);g.globalAlpha=bloom*.55;g.drawImage(small,0,0,W,H);g.restore()}
  if(bw){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=bw;fillR(0,0,W,H,'#808080');g.restore()}
  if(tint){g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=ta;fillR(0,0,W,H,tint);g.restore()}
  if(vig){g.save();g.globalAlpha=vig;g.translate(W/2,H*.47);g.scale(1,1.72);g.fillStyle=rg(0,0,820,[0,rgba(vc,0)],[.55,rgba(vc,0)],[1,rgba(vc,1)]);g.fillRect(-W,-H,2*W,2*H);g.restore()}
  if(grain){g.save();g.globalCompositeOperation='overlay';g.globalAlpha=grain;const k=Math.floor(t*24);g.translate(-rnd(k)*256,-rnd(k+9)*256);g.fillStyle=g.createPattern(GR,'repeat');g.fillRect(0,0,W+300,H+300);g.restore()}}
