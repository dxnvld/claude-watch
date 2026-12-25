// Personajes. Origen = base del cuello. Brazos: cinematica inversa desde el hombro (siempre conectados).
// Manos: palma + dedos unidos en una sola silueta; el pulgar se orienta solo hacia el cuerpo.
const SK={a:['#FFC98A','#F2A15E'],b:['#F7B887','#DE8D58'],c:['#8A5236','#673823'],d:['#5A3324','#3E2118'],e:['#FFD9A8','#F0AE74']};
const SHD='rgba(48,14,92,.34)';
function hand(pose,x,y,ang,th,sk,k=1,part='all'){ // +x = hacia los dedos; th=+1/-1 lado del pulgar
  at(x,y,ang,k,()=>{g.scale(1,th);const F=[],w=17,dk=sk[1];
   const f=(x0,y0,x1,y1,x2,y2,ww=w)=>F.push(x2==null?{p:[[x0,y0],[x1,y1]],w:ww}:{p:[[x0,y0],[x1,y1],[x2,y2]],w:ww,c:1});
   const palm={p:[[4,0],[22,0]],w:50};let sep=[];const v=14; // siempre 4 dedos + pulgar
   if(pose==='open'){F.push(palm);f(28,-18,54,-39,null,null,v);f(33,-7,69,-19,null,null,v);f(33,5,70,4,null,null,v);f(28,16,60,25,null,null,v);f(8,20,18,40,33,51,17);sep=[[30,-12,42,-18],[33,-1,46,-4],[31,11,44,13]]}
   else if(pose==='relax'){F.push(palm);f(26,-18,44,-22,52,-14,v);f(31,-7,53,-10,60,-2,v);f(31,5,54,3,60,10,v);f(26,16,46,16,52,22,v);f(8,20,16,36,31,41,16);sep=[[32,-13,48,-15],[34,-1,54,-3],[32,11,49,10]]}
   else if(pose==='fist'){F.push({p:[[6,0],[24,0]],w:56});f(33,-20,38,-20,38,-20,v);f(38,-8,43,-8,43,-8,v);f(38,4,43,4,43,4,v);f(33,16,38,16,38,16,v);if(part!=='back')f(12,24,28,27,38,19,16);sep=[[32,-14,46,-14],[35,-2,50,-2],[33,10,46,10]]}
   else if(pose==='point'){F.push({p:[[6,0],[22,0]],w:52});f(28,16,86,15,null,null,15);f(31,-19,35,-19,35,-19,v);f(36,-8,41,-8,41,-8,v);f(36,4,41,4,41,4,v);f(6,20,14,42,27,54,17);sep=[[30,-13,44,-13],[33,-2,48,-2],[32,9,46,9]]}
   else if(pose==='pinch'){if(part!=='front'){F.push(palm);f(26,-18,46,-28,58,-18,v);f(31,-7,54,-14,65,-5,v);f(31,5,55,1,65,5,v);f(26,15,50,12,60,13,v)}if(part!=='back')f(12,20,30,34,54,21,18);sep=part!=='front'?[[32,-13,49,-20],[35,-1,54,-5],[33,10,52,7]]:[]}
   else if(pose==='up'){F.push({p:[[6,0],[24,0]],w:56});f(33,-20,38,-20,38,-20,v);f(38,-8,43,-8,43,-8,v);f(38,4,43,4,43,4,v);f(33,15,38,15,38,15,v);f(16,22,18,46,20,60,18);sep=[[32,-14,46,-14],[35,-2,50,-2],[33,10,46,10]]}
   blob(F,sk[0],6.5);g.strokeStyle=dk;g.lineWidth=4;g.lineCap='round';sep.forEach(s=>{g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[2],s[3]);g.stroke()})})}
function ik(sx,sy,hx,hy,l1,l2,bend){let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy),m=l1+l2-2;if(d>m){dx*=m/d;dy*=m/d;d=m}if(d<abs(l1-l2)+6)d=abs(l1-l2)+6;const a=Math.atan2(dy,dx),b=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));const e=[sx+cos(a+bend*b)*l1,sy+sin(a+bend*b)*l1],h=[sx+cos(a)*d,sy+sin(a)*d];return{e,h,ang:Math.atan2(h[1]-e[1],h[0]-e[0])}}
// el codo se elige solo (hacia fuera y abajo). sw:[mano inicial, mano final, avance] lo lleva de un lado a otro sin salto
// brazo: side -1 = izquierda de pantalla. o={x,y,pose,rot,bend,part,l}
function arm(side,o,sleeve,sk,cuff='#FFF6DF'){const S=[side*84,34],l=o.l||104,w=50;let q;if(o.bend&&abs(o.bend)<1)q=ik(S[0],S[1],o.x,o.y,l,l,o.bend);else{const sol=(x,y)=>[-1,1].map(b=>ik(S[0],S[1],x,y,l,l,b)),v=k=>side*k.e[0]+.6*k.e[1],mm=c=>smooth(clamp((v(c[1])-v(c[0]))/60+.5)),c=sol(o.x,o.y),m=o.sw?lerp(mm(sol(...o.sw[0])),mm(sol(...o.sw[1])),smooth(clamp(o.sw[2]))):mm(c),e=[lerp(c[0].e[0],c[1].e[0],m),lerp(c[0].e[1],c[1].e[1],m)],h=c[0].h;q={e,h,ang:Math.atan2(h[1]-e[1],h[0]-e[0]),mid:m>.15&&m<.85}}window.ARMLOG?.(side,q);
  blob([{p:[S,q.e,q.h],w}],sleeve,7);
  g.save();g.globalAlpha*=.8;g.beginPath();const n=[sin(q.ang),-cos(q.ang)],s2=n[0]>0?1:-1;g.moveTo(S[0]+9,S[1]+6);g.lineTo(q.e[0]+n[0]*s2*13,q.e[1]+n[1]*s2*13);g.lineTo(q.h[0]+n[0]*s2*13,q.h[1]+n[1]*s2*13);g.strokeStyle=SHD;g.lineWidth=22;g.lineJoin='round';g.lineCap='round';g.stroke();g.restore();
  const c=[q.h[0]+cos(q.ang)*4,q.h[1]+sin(q.ang)*4];
  const ha=o.abs??q.ang+(o.rot||0);const up=[-side*1,-.75],ny=[-sin(ha),cos(ha)];const th=o.th||((ny[0]*up[0]+ny[1]*up[1])>=0?1:-1);
  const hx=c[0]+cos(q.ang)*13,hy=c[1]+sin(q.ang)*13;
  if(o.part!=='front')hand(o.pose||'relax',hx,hy,ha,th,sk,o.hk||1,o.part||'all');
  at(c[0],c[1],q.ang,1,()=>shp(rr(-9,-28,21,56,7),cuff,6.5));
  if(o.held){at(hx+cos(ha)*(o.hd??42),hy+sin(ha)*(o.hd??42),(o.along?ha:0)+(o.hr??0),1,o.held);if(o.pose==='pinch')hand('pinch',hx,hy,ha,th,sk,o.hk||1,'front');if(o.pose==='fist')hand('fist',hx,hy,ha,th,sk,o.hk||1)}
  return{hx,hy,ha}}
// expresion: valores numericos -> se interpolan sin romper la cara
const EX={flat:{lid:.42,low:0,ey:1,px:0,py:0,br:0,bt:0,mw:24,mc:0,mo:0},sad:{lid:.36,low:.05,ey:1,px:0,py:4,br:4,bt:-.32,mw:26,mc:-13,mo:0},worry:{lid:.1,low:.05,ey:1.05,px:0,py:0,br:12,bt:-.38,mw:30,mc:-10,mo:5},
 happy:{lid:.12,low:.16,ey:1.06,px:0,py:0,br:13,bt:-.05,mw:42,mc:17,mo:24},joy:{lid:0,low:.24,ey:1.16,px:0,py:0,br:24,bt:-.08,mw:48,mc:20,mo:42},shock:{lid:0,low:0,ey:1.3,px:0,py:0,br:32,bt:-.1,mw:20,mc:0,mo:46},
 smug:{lid:.52,low:.18,ey:1,px:5,py:0,br:2,bt:.12,mw:34,mc:14,mo:0},sly:{lid:.55,low:.2,ey:1,px:8,py:0,br:-3,bt:.34,mw:38,mc:15,mo:9},conf:{lid:.2,low:.05,ey:1.08,px:0,py:0,br:12,bt:-.2,mw:22,mc:-7,mo:0,ba:14},idea:{lid:0,low:0,ey:1.2,px:0,py:-6,br:26,bt:-.05,mw:40,mc:16,mo:20}};
const exm=(a,b,u)=>{a=typeof a==='string'?EX[a]:a;b=typeof b==='string'?EX[b]:b;const o={};for(const k in b)o[k]=lerp(a[k]||0,b[k],clamp(u));if(a.ba&&!b.ba)o.ba=a.ba*(1-clamp(u));return o};
const HEAD=p2('M-70-70C-70-132 70-132 70-70C74-22 97 16 95 56C93 105 50 119 0 119C-50 119-93 105-95 56C-97 16-74-22-70-70Z');
function mouth(e,y,tx){const w=e.mw,c=e.mc,o=e.mo;at(tx,y,0,1,()=>{if(o<3){g.beginPath();g.moveTo(-w,-c*.5);g.quadraticCurveTo(0,c*1.3,w,-c*.5);g.strokeStyle=INK;g.lineWidth=7;g.lineCap='round';g.stroke();return}
  const p=new Path2D(),r=c<6?1:0;if(r){p.ellipse(0,0,w,o*.72,0,0,TAU)}else{p.moveTo(-w,-c*.45);p.quadraticCurveTo(0,c*.55,w,-c*.45);p.quadraticCurveTo(w*.82,o*1.12,0,o*1.18);p.quadraticCurveTo(-w*.82,o*1.12,-w,-c*.45);p.closePath()}
  g.fillStyle='#5b1030';g.fill(p);clip(p,()=>{g.fillStyle='#f2647a';g.beginPath();g.ellipse(0,r?o*.62:o*1.08,w*.62,o*.42,0,0,TAU);g.fill();if(!r){g.fillStyle='#fffdf3';g.beginPath();g.moveTo(-w,-c*.45-6);g.quadraticCurveTo(0,c*.55,w,-c*.45-6);g.lineTo(w,-c*.45+4);g.quadraticCurveTo(0,c*.55+min(17,o*.42),-w,-c*.45+4);g.fill()}});shp(p,null,7)})}
function hair(kind,c,part){const sh=mix(c,'#1a0f4a',.35);
 if(part==='back'){if(kind==='bun'){shp(circ(0,-134,36),c,8);shp('M-84-20C-104-150 104-150 84-20C92 30 80 50 72 60L-72 60C-80 50-92 30-84-20Z',c,8)}if(kind==='long')shp('M-86-30C-108-155 108-155 86-30C96 40 104 90 92 118L-92 118C-104 90-96 40-86-30Z',c,8);return}
 if(kind==='short'||kind==='slick'){const p=shp('M-79-8C-86-60-88-104-56-126C-24-147 44-146 66-116C84-98 84-50 79-8L66-10C66-40 66-60 58-74C20-64-24-66-52-80C-62-60-64-40-66-10Z',c,8);clip(p,()=>{g.fillStyle=sh;g.globalAlpha=.6;g.fillRect(34,-160,80,180)});line([[-46,-116],[-22,-126]],rgba('#ffffff',.5),6)}
 else if(kind==='bald'){for(const s of[-1,1]){shp(`M${s*68}-66C${s*90}-70 ${s*104}-40 ${s*98}-14C${s*96} 2 ${s*80} 4 ${s*76}-8C${s*72}-26 ${s*70}-46 ${s*68}-66Z`,c,7)}line([[-34,-104],[-10,-112]],'rgba(255,255,255,.65)',7)}
 else if(kind==='bun'||kind==='long'){const p=shp('M-78-12C-90-80-70-136 0-136C70-136 90-80 78-12C70-50 52-76 8-84C-10-68-60-56-78-12Z',c,8);line([[-40,-112],[-12,-122]],'rgba(255,255,255,.4)',6)}
 else if(kind==='curly'){blob([[-66,-70,24],[-52,-104,28],[-16,-122,30],[22,-122,30],[54,-102,28],[68,-68,24]].map(q=>({x:q[0],y:q[1],r:q[2]})),c,7)}}
function hat(kind,c,band='#17113f'){const d=mix(c,'#120a3a',.38);
 if(kind==='top'){const p=shp('M-66-92L-74-236C-40-250 40-250 74-236L66-92Z',c,8);clip(p,()=>{fillR(-90,-132,180,42,band);g.fillStyle=SHD;g.fillRect(22,-260,80,180);line([[-52,-222],[-46,-146]],'rgba(255,255,255,.35)',8)});shp(p,null,8);shp('M-112-92C-104-112-60-104 0-104C60-104 104-112 112-92C104-72 60-78 0-78C-60-78-104-72-112-92Z',c,8)}
 if(kind==='bowler'){const p=shp('M-74-88C-80-190 80-190 74-88Z',c,8);clip(p,()=>{fillR(-90,-118,180,34,band);g.fillStyle=SHD;g.fillRect(24,-200,80,140);line([[-48,-138],[-34,-156]],'rgba(255,255,255,.4)',7)});shp(p,null,8);shp('M-108-86C-96-104-56-96 0-96C56-96 96-104 108-86C96-68 56-74 0-74C-56-74-96-68-108-86Z',c,8)}
 if(kind==='flat'){const p=shp('M-86-84C-98-140-40-160 14-154C70-150 100-122 88-84C40-96-40-96-86-84Z',c,8);clip(p,()=>{g.fillStyle=SHD;g.fillRect(30,-170,80,100)});shp('M-88-86C-60-104 30-104 60-90C40-72-50-68-96-72C-102-78-96-84-88-86Z',d,8)}
 if(kind==='bonnet'){const p=shp('M-92-66C-110-180 110-180 92-66C60-104-60-104-92-66Z',c,8);clip(p,()=>{g.fillStyle=SHD;g.fillRect(30,-180,90,130)});blob([{x:-44,y:-128,r:17,f:RED},{x:-18,y:-140,r:17,f:'#FF7BB0'},{x:-32,y:-112,r:9,f:GOLD}],RED,6)}
 if(kind==='knit'){const p=shp('M-84-76C-92-176 92-176 84-76Z',c,8);clip(p,()=>{g.fillStyle=SHD;g.fillRect(26,-190,80,130)});shp(rr(-92,-98,184,34,16),CREAM,8);shp(circ(0,-166,20),CREAM,8)}
 if(kind==='crown'){at(0,-106,0,1,()=>{const p=shp('M-66 14L-76-66L-38-28L0-86L38-28L76-66L66 14Z',GOLD,8);clip(p,()=>{g.fillStyle='rgba(200,90,0,.35)';g.fillRect(20,-90,70,110)});[[-76,-66],[0,-86],[76,-66]].forEach(q=>shp(circ(q[0],q[1],9),RED,6));shp(circ(0,-8,10),RED,5);shp(circ(-34,-4,7),'#37B7A5',5);shp(circ(34,-4,7),'#37B7A5',5)})}}
function face(d,e,t,seed){const tx=(d.turn||0)*15,sk=SK[d.sk||'a'],bl=d.noblink?0:(()=>{const p=((t+seed*1.7)%3.4+3.4)%3.4;return p<.13?sin(p/.13*PI):0})();
 for(const s of[-1,1])at(s*(90-abs(tx)*.2)-tx*.5,-6,0,1,()=>{shp(circ(0,0,17,23),sk[0],8);line([[s*-2,-8],[s*5,0],[s*0,9]],sk[1],5)});
 hair(d.hair,d.hc,'back');
 shp(HEAD,sk[0],8);clip(HEAD,()=>{g.fillStyle=sk[1];g.globalAlpha=.75;g.beginPath();g.moveTo(66,-140);g.quadraticCurveTo(30,-10,62,140);g.lineTo(140,140);g.lineTo(140,-140);g.fill();g.globalAlpha=.5;g.fillStyle=rg(-50+tx,46,34,[0,'#ff6a4d'],[1,'rgba(255,106,77,0)']);g.fillRect(-100,0,110,90);if(d.rim){g.globalAlpha=1;g.strokeStyle=d.rim;g.lineWidth=16;g.stroke(HEAD)}});shp(HEAD,null,8);
 if(d.beard){shp('M-95 30C-100 90-84 152 0 158C84 152 100 90 95 30C80 44 60 26 40 34C16 24-16 24-40 34C-60 26-80 44-95 30Z',d.fc||d.hc,8);line([[-52,72],[-46,112]],rgba('#ffffff',.22),6);line([[50,74],[44,112]],SHD,7)}
 if(d.chops)for(const s of[-1,1])shp(`M${s*88}-20C${s*104} 20 ${s*106} 70 ${s*78} 92C${s*62} 84 ${s*66} 40 ${s*74}-14Z`,d.fc||d.hc,7);
 mouth(e,(d.mus?72:64)+(d.beard?8:0),tx*1.1);
 // ojos
 const ek=e.ey,er=27*ek;for(const s of[-1,1]){at(s*(27*ek+.5)+tx,-28,0,1,()=>{const c=circ(0,0,er);g.fillStyle='#fffdf3';g.fill(c);clip(c,()=>{const px=e.px+(d.lx||0),py=e.py+(d.ly||0);g.fillStyle=INK;g.beginPath();g.arc(clamp(px-s*5,-15,15),clamp(py+2,-14,14),10.5,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(clamp(px-s*5,-15,15)-3.5,clamp(py+2,-14,14)-4,3.6,0,TAU);g.fill();
   const L=max(e.lid,bl),ly=-er+2*er*L,ti=-e.bt*18*s;g.fillStyle=sk[1];g.beginPath();g.moveTo(-60,-70);g.lineTo(60,-70);g.lineTo(60,ly+ti);g.lineTo(-60,ly-ti);g.fill();g.strokeStyle=INK;g.lineWidth=6;if(L>.02){g.beginPath();g.moveTo(-60,ly-ti);g.lineTo(60,ly+ti);g.stroke()}
   if(e.low>0){const q=er-2*er*e.low*(1-bl*.4);g.fillStyle=sk[0];g.beginPath();g.moveTo(-60,70);g.lineTo(60,70);g.lineTo(60,q+6);g.quadraticCurveTo(0,q-8,-60,q+6);g.fill();g.beginPath();g.moveTo(-60,q+6);g.quadraticCurveTo(0,q-8,60,q+6);g.lineWidth=5;g.stroke()}});shp(c,null,7)})}
 if(d.glass)for(const s of[-1,1]){shp(circ(s*31+tx,-28,34),'rgba(190,225,255,.16)',7,'#8a5a12');if(d.glass==='mono'&&s<0)break}
 if(d.mono){shp(circ(29+tx,-28,35),'rgba(200,235,255,.2)',8,'#B8860B');line([[62+tx,-14],[80,40],[74,96]],'#D9A520',4)}
 if(d.loupe){at(29+tx,-28,0,1,()=>{shp(circ(0,0,35),'rgba(160,230,255,.22)',10,'#3a3560');shp(rr(-38,-10,14,20,4),'#3a3560',5)})}
 // cejas
 for(const s of[-1,1]){const r=(e.br||0)+(s<0?(e.ba||0):0);at(s*31+tx,-72-r*.62,0,1,()=>{g.rotate(-s*e.bt);g.beginPath();g.moveTo(-23,5);g.quadraticCurveTo(0,-9,23,4);g.strokeStyle=INK;g.lineWidth=19;g.lineCap='round';g.stroke();g.strokeStyle=d.bc||d.hc;g.lineWidth=9;g.stroke()})}
 // nariz y bigote
 if(d.mus){const m=d.fc||d.hc,wv=1+.05*sin(t*7+seed);at(tx*1.2,34,0,1,()=>{g.scale(wv,1);const p=d.mus==='handle'?'M0 0C-20-14-46-8-60 6C-74 16-88 8-86-8C-100 6-92 32-66 32C-40 32-20 24 0 14C20 24 40 32 66 32C92 32 100 6 86-8C88 8 74 16 60 6C46-8 20-14 0 0Z':'M0-4C-24-16-58-6-68 30C-46 22-20 30 0 20C20 30 46 22 68 30C58-6 24-16 0-4Z';const q=shp(p,m,7);clip(q,()=>{g.fillStyle=SHD;g.fillRect(16,-30,100,80)});line([[-46,8],[-26,4]],'rgba(255,255,255,.3)',5)})}
 at(tx*1.5,6,0,1,()=>{const n=circ(0,0,22);shp(n,d.nc||'#FF8A5B',7);clip(n,()=>{g.fillStyle='rgba(170,30,40,.28)';g.beginPath();g.arc(9,8,20,0,TAU);g.fill();});g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(-8,-9,6,4.5,-.6,0,TAU);g.fill()});
 hair(d.hair,d.hc);if(d.hat)at(0,d.hat==='top'?-12:-4,0,1,()=>hat(d.hat,d.htc||'#3a2f7a',d.band))}
function torso(d,t){const c=d.suit||'#3E54B8',k=d.wide||1;g.save();g.scale(k,1);
 if(d.dress){const p=shp('M-50-8C-92 0-104 30-104 70C-96 150-92 190-120 330C-60 344 60 344 120 330C92 190 96 150 104 70C104 30 92 0 50-8Z',c,8);clip(p,()=>{g.fillStyle=SHD;g.beginPath();g.moveTo(38,-20);g.lineTo(52,350);g.lineTo(150,350);g.lineTo(150,-20);g.fill();for(let i=-2;i<3;i++)line([[i*20,196],[i*36,340]],SHD,6);fillR(-120,176,240,24,mix(c,'#17113f',.4))});shp(p,null,8);shp('M-46-10C-30 22 30 22 46-10L30-26L-30-26Z',CREAM,7);shp(circ(0,24,11),GOLD,6);g.restore();return}
 const hem=d.coat?330:250;const p=shp(`M-52-10C-96-2-108 26-108 66L-${d.coat?122:104} ${hem}C-50 ${hem+12} 50 ${hem+12} ${d.coat?122:104} ${hem}L108 66C108 26 96-2 52-10Z`,c,8);
 clip(p,()=>{shp('M-36-20L0 112L36-20Z',CREAM,7);if(d.vest){shp('M-60-20L-22-14L0 96L0 260L-70 260Z',d.vest,6);shp('M60-20L22-14L0 96L0 260L70 260Z',mix(d.vest,'#17113f',.2),6);for(let i=0;i<4;i++)shp(circ(0,122+i*32,5),GOLD,4)}
  g.fillStyle=c;if(d.vest){const q=p2('M-140-20L-52-20L-34 260L-140 260Z M140-20L52-20L34 260L140 260Z');shp(q,c,7)}
  g.fillStyle=SHD;g.beginPath();g.moveTo(60,-20);g.lineTo(46,hem+20);g.lineTo(160,hem+20);g.lineTo(160,-20);g.fill();
  if(d.rim){g.strokeStyle=d.rim;g.lineWidth=16;g.stroke(p)}});
 if(!d.vest){const d2=mix(c,'#ffffff',.12);shp('M-40-16L-74 26L-52 44L-66 58L0 118L-30 10Z',d2,7);shp('M40-16L74 26L52 44L66 58L0 118L30 10Z',mix(c,'#17113f',.12),7);line([[0,118],[0,hem]],INK,6);for(let i=0;i<(d.coat?3:2);i++)shp(circ(14,150+i*46,7),d.but||GOLD,5)}
 if(d.fur){const F=[];for(const q of[-1,1])for(let i=0;i<=8;i++){const u=i/8,X=q*(u<.45?lerp(50,66,u/.45):lerp(66,16,(u-.45)/.55)),Y=lerp(-6,132,u);F.push({x:X,y:Y,r:17+(i%2)*3})}blob(F,d.fur,7);for(const q of[-1,1])line([[q*58,30],[q*52,52]],'rgba(255,255,255,.35)',5)}
 if(d.tie==='bow')shp('M0 14L-34-4L-34 34Z M0 14L34-4L34 34Z',d.tc||RED,6),shp(circ(0,14,9),d.tc||RED,6);
 else if(d.tie!==0){shp('M-11 4L11 4L8 22L16 80L0 98L-16 80L-8 22Z',d.tc||RED,6)}
 shp('M-46-14L-14-22L0 6L-24 24Z',CREAM,6);shp('M46-14L14-22L0 6L24 24Z',CREAM,6);
 if(d.scarf){shp('M18 30L56 30L64 128L26 128Z',mix(d.scarf,'#17113f',.14),7);line([[29,108],[60,108]],CREAM,7);shp(rr(-74,2,148,44,22),d.scarf,7)}
 if(d.apron){shp('M-52 70L52 70L70 262L-70 262Z',d.apron,7);line([[-50,70],[-44,-6]],d.apron,10);line([[50,70],[44,-6]],d.apron,10);shp(rr(-34,150,68,48,8),mix(d.apron,'#17113f',.15),6)}
 if(d.chain){g.beginPath();g.moveTo(-50,170);g.quadraticCurveTo(-26,206,0,168);g.strokeStyle=INK;g.lineWidth=11;g.stroke();g.strokeStyle=GOLD;g.lineWidth=5;g.stroke()}
 g.restore()}
// piernas: muslo + pantorrilla unidos en la rodilla. De pie van rectas y paralelas; al acortarse, la rodilla dobla
// siempre hacia el mismo lado: hacia delante si camina (o.dir), hacia fuera si esta de frente (.65: ahi parte de la flexion viene hacia la camara)
const HIP=44,FOOT=422;
function legs(d,o={}){const c=d.pants||'#2b2465',y0=236,L=93;(o.feet||[[-HIP,FOOT,0],[HIP,FOOT,0]]).forEach((f,i)=>{const s=i?1:-1,D=o.dir||s,S=[s*HIP,y0],dx=f[0]-S[0],dy=f[1]-y0,l=Math.hypot(dx,dy),b=Math.sqrt(max(0,L*L-l*l/4))*D/l*(o.dir?1:.65),K=[S[0]+dx/2+dy*b,y0+dy/2-dx*b];window.LEGLOG?.(s,S,K,f,o.dir);blob([{p:[S,K,[f[0],f[1]]],w:58}],i?mix(c,'#0c0730',.25):c,7);at(f[0],f[1],f[2]||0,1,()=>{g.scale(D,1);shp('M-30-10L26-10C62-6 76 12 74 28L-32 28Z',d.shoe||'#1d1440',7);line([[-30,28],[72,28]],'#0b0628',8)})})}
// paso: cada pie va y viene por debajo de su cadera, sin cruzar al otro lado. ph=.25 o .75 = los dos pies bajo la cadera
const walkDrop=ph=>6*abs(cos(ph*TAU)); // el cuerpo baja un poco cuando los pies estan separados
function walkFeet(ph,step,lift,dir=1){return[-1,1].map((s,i)=>{const u=((ph+i*.5)%1+1)%1,v=u*2-1,sw=u>=.5;return[s*HIP+dir*step*(sw?smooth(v)-.5:.5-u*2),FOOT-walkDrop(ph)-(sw?lift*sin(PI*v):0),sw?dir*.32*sin(PI*v)*(v<.5?1:-.6):0]})}
// persona completa. o: {ex, armL, armR, tilt, legs, bob, order}
function person(d,x,y,k,t,o={}){const sk=SK[d.sk||'a'],sl=d.sleeve||(d.apron?CREAM:d.suit||'#3E54B8'),ex=typeof o.ex==='string'?EX[o.ex]:(o.ex||EX.flat),sd=d.seed||0,br=1+.007*sin(t*2.6+sd);const out={};
 at(x,y+(o.bob||0),o.lean||0,k,()=>{g.scale((o.flip?-1:1)*(o.sq?1/o.sq:1),o.sq||1);
  if(o.legs)legs(d,o.legs);if(o.under)o.under();
  const A=o.armL||{x:-112,y:222,pose:'relax',bend:.4},B=o.armR||{x:112,y:222,pose:'relax',bend:-.4};
  if(A.behind)out.L=arm(-1,A,sl,sk,d.cuff);if(B.behind)out.R=arm(1,B,sl,sk,d.cuff);
  blob([{p:[[0,-40],[0,6]],w:58}],sk[1],7);
  torso(d,t);
  at(o.hx||0,-104+(o.hy||0)+1.6*sin(t*2.6+sd),o.tilt||0,(o.hk||1)*br,()=>face({...d,turn:o.turn??d.turn,lx:o.lx,ly:o.ly,noblink:o.noblink},ex,t,sd));
  if(!A.behind)out.L=arm(-1,A,sl,sk,d.cuff);if(!B.behind)out.R=arm(1,B,sl,sk,d.cuff)});return out}
// ---------- reparto
const PEIRCE={sk:'b',hair:'slick',hc:'#6B3A1E',mus:'handle',suit:'#7C2F6B',vest:'#E0A126',tie:'bow',tc:'#1FA396',pants:'#3a2258',chain:1,seed:1};
const BERT={sk:'e',hair:'bald',hc:'#F08A24',bc:'#C9641A',suit:'#CFE4F2',sleeve:'#FFF6DF',apron:'#2C8C7C',tie:'bow',tc:RED,pants:'#5b4a8c',glass:1,seed:2};
const BARB={sk:'a',hair:'short',hc:'#D9DBF2',fc:'#E6E8FA',bc:'#C6C8EA',mus:'walrus',chops:1,suit:'#2B2360',coat:1,fur:'#8E7BD0',hat:'top',htc:'#231B55',band:'#E8432E',mono:1,tie:'bow',tc:'#FFC93C',pants:'#1b1444',seed:3,wide:1.12};
const CROWD=[{sk:'c',hair:'short',hc:'#1d1230',mus:'walrus',suit:'#C8562B',tc:'#1FA396',hat:'bowler',htc:'#5a2f16',band:GOLD,seed:4},{sk:'a',hair:'bun',hc:'#B7461F',dress:1,suit:'#1F8F86',hat:'bonnet',htc:'#E9B44C',seed:5},{sk:'e',hair:'bald',hc:'#EDEDFF',beard:1,fc:'#EDEDFF',suit:'#4059B9',tie:0,scarf:'#E8432E',hat:'flat',htc:'#6b4fa0',seed:6},{sk:'d',hair:'bun',hc:'#160d26',dress:1,suit:'#A83A75',scarf:0,seed:7},{sk:'b',hair:'curly',hc:'#E3A82B',suit:'#5B3FA8',scarf:'#37B7A5',hat:'knit',htc:'#E8432E',seed:8},{sk:'a',hair:'short',hc:'#3b2030',mus:'handle',suit:'#2F7D46',tc:GOLD,hat:'top',htc:'#3d2a78',band:'#37B7A5',seed:9}];
