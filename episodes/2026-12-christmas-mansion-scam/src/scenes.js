// ================= decorados compartidos
function tag(a,b,x,y,u,o={}){if(u<=0)return;const k=back(u/.22,1.6),sz=o.sz||54,sb=o.sb||30,w=max(tw(a,sz),b?tw(b,sb,{f:'Elite'}):0)+70,h=b?130:92;at(x,y,o.r??-.025,k,()=>{shp(rr(-w/2+8,-h/2+12,w,h,12),'rgba(8,4,34,.5)',0);shp(rr(-w/2,-h/2,w,h,12),'#F4ECD8',8);fillR(-w/2+4,-h/2+4,14,h-8,RED);txt(a,6,b?-22:3,sz,{c:'#1A1918'});if(b)txt(b,6,32,sb,{f:'Elite',c:'#5a4634'})})}
// exterior nevado con 2.5D: usado en el gancho, el triunfo, el "nuevo ganador" y el final
function exterior(t,o={}){const{lit=1,seq=null,mx=540,my=1200,ms=.98,bulbs=1,red=0,snowN=90}=o;
 layer(9,()=>{sky(t,{c:o.sky});moon(o.moonx??66,o.moony??500,66)});
 layer(6,()=>{clouds(t,470,'#7a58b8',.35);hills(1010,'#4a3f9e','#2a2370',4);for(let i=0;i<9;i++)pine(-60+i*150,1040+20*sin(i*3),.42+.1*rnd(i),t,{c:'#2c2a78'})});
 layer(3.4,()=>{hills(1130,'#8f8fe0','#5b56b8',9);pine(-10,1190,1.05,t);pine(1100,1180,1.15,t);
  smoke(t,mx-250*ms,my-835*ms,7,{h:260,w:46,a:.32});smoke(t+3,mx+30*ms,my-850*ms,7,{h:260,w:46,a:.32});
  mansion(mx,my,ms,t,{lit,seq,bulbs});
  if(red>0){g.save();g.globalAlpha=red;WINS.forEach(w=>glow(mx+w[0]*ms,my+(w[1]-w[3]/2)*ms,w[3]*1.5,'#ff2a3a',.6));g.restore()}
  // nieve del suelo con luz de ventanas
  const p=new Path2D();p.moveTo(-500,my+16);p.bezierCurveTo(200,my-26,700,my+40,1600,my-6);p.lineTo(1600,2700);p.lineTo(-500,2700);p.closePath();g.fillStyle=lg(0,my,0,my+650,'#C3C9F6','#9A9BE6','#544fb4');g.fill(p);
  clip(p,()=>{const L=(seq==null?lit:lit*clamp(seq/.4));if(L>0){glow(mx-20,my+60,620,'#FFB45A',.42*L,.3);glow(mx+300,my+40,300,'#FFB45A',.3*L,.3)}g.fillStyle='rgba(90,86,190,.28)';g.beginPath();g.moveTo(mx-80,my+36);g.quadraticCurveTo(mx-30,my+260,mx-280,my+900);g.lineTo(mx+240,my+900);g.quadraticCurveTo(mx+90,my+260,mx+56,my+36);g.fill()})});
 if(o.sleigh!=null)layer(2.6,()=>sleigh(o.sleigh));
 layer(2.2,()=>snow(t,snowN,{sp:110,sz:5}));if(o.mid)o.mid();
 layer(1.25,()=>snow(t,26,{sp:260,sz:13,seed:50,a:.75,wind:70}))}
function room(t,o={}){const{dark=0}=o;layer(5,()=>{wallpaper(o.c1||'#5b2a78',o.c2||'#672f86');
  // ventana con nieve
  at(890,560,0,1,()=>{shp(rr(-130,-230,260,460,130),'#F3DCE8',9);clip(rr(-108,-208,216,416,108),()=>{fillR(-120,-220,240,440,lg(0,-200,0,200,'#1b1658','#5a3aa8'));g.translate(-890,-560);snow(t,60,{x0:760,x1:1020,y0:340,y1:780,sp:80,sz:6});g.translate(890,560)});shp(rr(-108,-208,216,416,108),null,8);line([[0,-208],[0,208]],INK,8);line([[-108,20],[108,20]],INK,8);shp(rr(-150,214,300,30,6),'#F3DCE8',8)});
  // cuadro de la mansion
  at(190,560,-.015+.008*sin(t*1.5),1,()=>{shp(rr(-150,-160,300,320,8),'#D99A2B',9);shp(rr(-122,-132,244,264,4),'#241b66',7);clip(rr(-122,-132,244,264,4),()=>{mansion(0,118,.25,t,{lit:1,bulbs:0});fillR(-130,112,260,40,'#cdd3ff')});shp(rr(-122,-132,244,264,4),null,7)})});
 layer(3.6,()=>{fillR(-500,1180,2100,900,'#3b1d55');fillR(-500,1150,2100,40,'#8a4a6e');line([[-500,1150],[1600,1150]],INK,8);line([[-500,1190],[1600,1190]],INK,8);for(let i=0;i<14;i++)line([[-500+i*170,1190],[-900+i*230,1920]],'rgba(20,8,50,.5)',5);at(540,1390,0,1,()=>{const r=circ(0,0,520,130);shp(r,'#A8324F',8);g.strokeStyle='#E9B44C';g.lineWidth=8;g.stroke(circ(0,0,470,108))})});
 if(o.lamp!==0)layer(3,()=>lamp(o.lx??540,130,1.05,t,o.lampOn??1));
 if(dark)fillR(-300,-300,W+600,H+600,`rgba(14,6,52,${dark})`)}
// ================= 1 GANCHO
function s1(t){const hit=t-HIT,on=t-T.one,z=lerp(0,.55,smooth(t/1.1)),z2=hit>0?lerp(.55,-.12,eOut(hit/.7))+.20*smooth((hit-.7)/2.1)-.14*eIO((on+.12)/.3):z,k=shake(t,HIT,36,.6),k2=shake(t,HIT+.55,18,.35),k3=shake(t,T.one+.12,20,.35);
 setCam({z:z2,y:lerp(-60,0,smooth(t/1.4))-40*smooth((hit-.6)/2)*(1-eIO((on+.12)/.3)),sx:k[0]+k2[0]+k3[0],sy:k[1]+k2[1]+k3[1],r:.012*nz(t*.8)});
 const out=on>-.1; // la moneda vuelve a saltar en "ONE dollar"
 exterior(t,{lit:1,seq:hit,bulbs:1,sleigh:t-T.xmas});
 const a=t*9.2,fall=inv(.72,HIT,t),bob=22*sin(t*5),big=lerp(2.02,1.86,t/.7);
 if(t<HIT){fillR(0,0,W,H,`rgba(10,5,48,${.42*(1-fall)})`);alpha((1-fall)*.5,()=>rays(540,830,t,14,'#FFD98A',.35));speed(t,540,830,22,'#FFF3CF',.28*(1-fall))}
 if(hit<0){const y=lerp(830+bob,1590,eIn(fall)),s=lerp(big,.62,eIn(fall));coin(540,y,s,a,lerp(.12,0,fall),{gl:.42});for(let i=0;i<9;i++){const q=t*3+i*1.7,r=330+90*sin(i*3+t*6);star4(540+cos(q)*r,y+sin(q)*r*.9,16+12*sin(t*20+i*2),(1-fall),'#fff')}}
 else{const w=.22*Math.exp(-hit*5)*sin(hit*38);
  if(!out)layer(1.7,()=>{shadow(540,1640,190,34,.5);at(540,1650,w+.1,1,()=>coin(0,-86,.6,.38,0,{gl:.3}));shp('M330 1668Q420 1606 540 1616Q660 1606 760 1668Q800 1720 540 1716Q280 1720 330 1668Z','#EDF1FF',0)});
  else{const u=on+.1,q=eOut(u/.32),y=lerp(1560,1130,back(u/.34,1.7))+10*sin(u*6),s=lerp(.6,1.18,q);alpha(clamp(u/.2)*.7,()=>rays(540,y,t,16,'#FFE9A8',.3,900));glow(540,y,560,'#FFC45A',.4*q);coin(540,y,s,(1-eOut(u/.7))*14+.28*sin(u*3),.06*sin(u*4),{gl:.35});for(let i=0;i<8;i++){const p=u*2+i*TAU/8;star4(540+cos(p)*285,y+sin(p)*285,15+13*sin(t*18+i*2),q,'#FFF6D0')}burst(t,T.one-.1,34,540,1600,{v:1200,gr:2000,sz:14,c:['#FFFFFF','#DDE4FF'],spread:2.2,life:.9,seed:300})}
  const R=eOut(hit/.6)*1100;alpha(1-hit/.6,()=>{g.strokeStyle='#FFF6DF';g.lineWidth=lerp(46,2,clamp(hit/.6));g.beginPath();g.ellipse(540,1640,R,R*.24,0,0,TAU);g.stroke()});
  burst(t,HIT,80,540,1650,{v:1500,gr:2100,sz:20,c:['#FFFFFF','#DDE4FF','#BFC8FF'],spread:2.5,life:1.1});burst(t,HIT,26,540,1640,{v:1100,gr:1500,sz:9,c:['#FFFFFF','#C9D6FF'],spread:2.8,life:.8,seed:90});
  if(hit<.1)fillR(0,0,W,H,`rgba(235,242,255,${.75*(1-hit/.1)})`)}
 const p=on>0?1+.16*sin(clamp(on/.3)*PI):1;slam('A MANSION',540,205,134,t-HIT-.06,{r:-.035});slam('FOR $1?!',540,372,196,t-HIT-.5,{r:.02,c:GOLD,k:p})}
function sleigh(u){const v=u/1.9;if(v<0||v>1.2)return;const x=lerp(1220,-420,v),y=760-120*sin(clamp(v)*PI)+10*sin(u*9);at(x,y,.10*cos(v*PI),.9,()=>{const c='#0c0836';for(let i=0;i<14;i++){const q=i/14;star4(170+q*330+8*sin(i*5),34+22*q+16*sin(i*3+u*8),12*(1-q)+3,(1-q)*.9,'#FFE9A8')}
  const f=c=>{g.fillStyle=c;g.strokeStyle=c;g.lineWidth=8;g.lineCap='round'};f(c);g.fill(p2('M20-20C10 30 40 44 90 44C140 44 160 20 164-50C150-30 140-22 120-20C80-16 50-6 40-40Z'));g.beginPath();g.moveTo(-6,62);g.quadraticCurveTo(10,66,150,62);g.stroke();g.beginPath();g.moveTo(50,44);g.lineTo(46,62);g.moveTo(120,44);g.lineTo(124,62);g.stroke();
  g.fill(circ(86,-44,28,32));g.fill(circ(82,-86,16));g.fill(p2('M66-92Q90-130 112-98Z'));
  for(let i=0;i<3;i++){const X=-70-i*88,Y=6-6*i+6*sin(u*14+i*2);g.fill(circ(X,Y,30,15));g.fill(p2(`M${X-20} ${Y-6}L${X-36} ${Y-34}L${X-52} ${Y-28}L${X-46} ${Y-18}L${X-30} ${Y+4}Z`));g.lineWidth=5;for(const q of[-1,1])for(const e of[0,8]){g.beginPath();g.moveTo(X+q*20+e*q,Y+8);g.lineTo(X+q*34+12*sin(u*16+i+e),Y+38);g.stroke()}g.beginPath();g.moveTo(X-34,Y-34);g.lineTo(X-30,Y-58);g.moveTo(X-32,Y-46);g.lineTo(X-20,Y-54);g.moveTo(X-40,Y-34);g.lineTo(X-50,Y-56);g.stroke()}g.lineWidth=3;g.beginPath();g.moveTo(-250,-8);g.lineTo(20,-6);g.stroke()})}
function star4(x,y,r,a=1,c='#FFF6D0'){if(r<=1||a<=0)return;g.save();g.globalAlpha*=a;g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const q=i*PI/4,k=i%2?r*.18:r;g.lineTo(x+cos(q)*k,y+sin(q)*k)}g.fill();g.restore()}
// ================= 2 EMPRESARIO EN QUIEBRA
function s2(t){const B=T.broke,I=T.plan,q=t-T.s2,F=T.flip; // F: voltea la cartera
 const k=shake(t,I+.05,20,.4),kb=shake(t,B+.12,24,.4),push=t<F?.05+.22*smooth(q/(F-T.s2)):t<B?lerp(.27,.16,eIO((t-F)/.35))+.1*smooth((t-F-.3)/(B-F-.3)):t<I?lerp(.26,.42,eOut((t-B)/.3))-.2*smooth((t-B-.4)/(I-B-.4)):lerp(.22,.05,eOut((t-I)/.5))+.2*smooth((t-I-.4)/1.3);
 setCam({z:push,x:-30+14*q,y:t<B?-30:t<I?-60:-40,sx:k[0]+kb[0],sy:k[1]+kb[1],r:.012*sin(t*1.1)});
 const off=inv(B-.02,B+.03,t),lampOn=t>=I?1:t>B-.3&&t<B?(sin(t*90)>0?1:.2):1-off,dark=t<I?.52*off:.52*(1-eOut((t-I)/.15));
 room(t,{dark:0,lx:860,lampOn});
 layer(4.4,()=>beam(890,560,t,.16+.1*off));
 const blast=t-(I+.08);
 const N=74,rainB=front=>{for(let i=0;i<N;i++){const fr=i>=9&&i%2===0||i>=9&&i<45;if(fr!==front)continue;const t0=i<9?T.s2+.2+i*.15:B+.02+(i-9)*.008,v=t-t0;if(v<0)continue;const s=1+.35*rnd(i*13),dir=i%2?1:-1,row=Math.floor((i-9)/9);
   if(i<9){const e=clamp(v/1.4);if(blast>0)continue;bill(540+dir*lerp(800,-820,e),lerp(420+80*(i%4),1290,e*e)+120*sin(v*5+i),s*1.15,sin(v*6+i)*.7,i)}
   else{const xR=100+((i-9)%9)*112+40*(rnd(i)-.5),yR=1530-row*62+26*rnd(i*3),f=clamp(v/.42),x=lerp(540+dir*900,xR,eOut(f)),y=lerp((front?1000:250)+500*rnd(i*5),yR,eIn(f));if(blast<0)bill(x,y,s,(rnd(i*7)-.5)*1.1+(1-f)*sin(t*12+i)*2,i);else if(blast<.7){const R_=xR>540,a=front?(R_?-.1+.6*rnd(i):PI+.1-.6*rnd(i)):R_?-PI*.5+rnd(i)*1.5:-PI*.5-rnd(i)*1.5,V=2600+2400*rnd(i*3);bill(xR+cos(a)*V*blast,yR+sin(a)*V*blast+1400*blast*blast,s,rnd(i)*3+blast*14*(rnd(i*5)-.5),i)}}}};
 layer(2.3,()=>rainB(false));
 layer(2.1,()=>{shadow(540,1385,230,44,.5);let ex,A,Bm,tilt=0,sq=1,hy=0,turn=0,lx=0,ly=0;const wob=sin(t*24);
  if(t<F){const u=back(q/.3),o=inv(.3,.5,q);ex=exm('smug','conf',(q-.45)/.2);ly=9;A={x:lerp(-112,-58,u),y:lerp(222,138,u),pose:'pinch',bend:1,abs:-.15};Bm={x:lerp(112,58,u),y:lerp(222,138,u),pose:'pinch',bend:-1,abs:PI+.15};tilt=.05*sin(t*4)}
  else if(t<B){const u=eIO((t-F)/.3);ex=exm('conf','worry',(t-F-.3)/.2);A={x:lerp(-58,-92,u),y:lerp(138,196,u),pose:'open',bend:1,abs:lerp(-.15,.2,u)};Bm={x:lerp(58,172,u),y:lerp(138,34+12*wob*u,u),pose:'pinch',sw:[[58,138],[172,34],u],abs:lerp(PI+.15,PI/2,u),held:u>.85?()=>at(0,58,.09*wob,1,()=>{g.scale(1,-1);wallet(1.05)}):null,hd:44};lx=9*u;ly=7;tilt=.05*u+.02*wob;hy=3*wob*u}
  else if(t<I){const u=eIO((t-B)/.26),px=lerp(70,134,eOut((t-B-.24)/.2)),w=.5*sin(t*18);ex=exm('worry','shock',(t-B)/.15);ex={...ex,mc:-12*clamp((t-B-.5)/.3),mw:ex.mw+6*sin(t*22)};A={x:-lerp(92,px,u),y:lerp(196,216,u)+4*w,pose:'pinch',bend:1,abs:lerp(.2,1.75,u)};Bm={x:lerp(172,px,u),y:lerp(34,216,u)-4*w,pose:'pinch',sw:[[172,34],[70,216],u],abs:lerp(PI/2,1.39,u)};hy=6+5*sin(t*26);ly=-2;sq=1+.04*sin(clamp((t-B)/.3)*PI);tilt=.035*sin(t*21)}
  else{const u=back((t-I)/.34);ex='idea';ly=-7;A={x:-120,y:lerp(216,120,u),pose:'fist',bend:1};Bm={x:lerp(134,150,u),y:lerp(216,-78,u),pose:'point',sw:[[134,216],[150,-78],(t-I)/.34],abs:lerp(1.4,-1.28,clamp(u))};hy=-12*u;sq=1+.05*sin(clamp((t-I)/.35)*PI)}
  const pk=eOut((t-B-.24)/.2)*(1-eIn((t-I)/.1));
  person({...PEIRCE,rim:t>B&&t<I?'rgba(140,170,255,.55)':t>I?'rgba(255,214,110,.6)':null},540,780,1.42,t,{ex,armL:A,armR:Bm,tilt,hy,turn,lx,ly,sq,legs:{},under:pk>0?()=>pockets(t,pk):null});
  if(t<F){const u=back(q/.3),o=eOut((q-.25)/.2);at(540,780+138*1.42+4,.02*sin(t*9),1.42,()=>wallet(1.02*u,o));person2hands(540,780,1.42,A,Bm,'b',sq)}});
 if(dark>0){fillR(0,0,W,H,`rgba(10,6,46,${dark})`);if(t<I){const X=540,Y=900;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.5*off;g.fillStyle=rg(X,Y,620,[0,'rgba(150,170,255,.5)'],[1,'rgba(150,170,255,0)']);g.fillRect(0,0,W,H);g.restore()}}
 if(t>F+.2&&t<I){const u=(t-F-.2);layer(1.9,()=>{moth(735+60*u+44*sin(u*9),1010-300*u-40*sin(u*14),1.25,t);const v=u-.12;if(v>0){const y=min(1460,1080+1500*v*v);at(790+30*v,y,v*(y<1460?12:0),1,()=>{shp(circ(0,0,20),'#B08A5A',6);for(const s of[[-6,-6],[6,-6],[-6,6],[6,6]])shp(circ(...s,2.6),INK,0)})}})}
 layer(1.75,()=>rainB(true));
 if(t>I){const u=t-I;layer(2.1,()=>{glow(540,340,1100,'#FFC45A',.35*clamp(u/.1));bulbIdea(540,330,.98,t,u)});if(u<.12)fillR(0,0,W,H,`rgba(255,226,130,${.6*(1-u/.12)})`)}
 if(t<I-.03){const u=eIO((t-B+.12)/.2);tag('JOHN PEIRCE','SIOUX CITY, IOWA · 1900',540,lerp(250,130,u),q-.1,{sz:66,sb:42})}
 if(t<I-.03)slam('BROKE!',540,330,190,t-B-.02,{c:'#FF6A55',r:-.04,sh:'#5a0a20'})}
// rayo de luz de la ventana (iluminacion dinamica)
function beam(x,y,t,a){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*(1+.12*nz(t*2,8));g.fillStyle=lg(x,y,x-760,y+980,'rgba(150,175,255,.9)','rgba(150,175,255,0)');g.beginPath();g.moveTo(x-100,y-190);g.lineTo(x+104,y-110);g.lineTo(x-420,y+1100);g.lineTo(x-1050,y+930);g.closePath();g.fill();for(let i=0;i<26;i++){const u=rnd(i),v=((rnd(i*3)+t*.05*(1+rnd(i*7)))%1);g.globalAlpha=a*1.6*sin(v*PI);g.beginPath();g.arc(x-60-u*620+30*sin(t+i),y+v*900,3+3*rnd(i*5),0,TAU);g.fillStyle='#dfe8ff';g.fill()}g.restore()}
// repinta los dedos por delante de un objeto sujeto con las dos manos
function person2hands(x,y,k,A,B,sk,sq=1){at(x,y,0,k,()=>{for(const[s,o]of[[-1,A],[1,B]]){const S=[s*84,34],q=ik(S[0],S[1],o.x,o.y,104,104,1),h=q.h;const c=[-1,1].map(b=>ik(S[0],S[1],o.x,o.y,104,104,b)),v=e=>s*e.e[0]+.6*e.e[1],r=v(c[0])>v(c[1])?c[0]:c[1],hx=r.h[0]+cos(r.ang)*17,hy=r.h[1]+sin(r.ang)*17,ny=[-sin(o.abs),cos(o.abs)],th=(ny[0]*-s+ny[1]*-.75)>=0?1:-1;hand('pinch',hx,hy,o.abs,th,SK[sk],1,'front')}})}
function pockets(t,u){for(const s of[-1,1]){const w=5*sin(t*15+s),X=v=>s*v,tx=lerp(66,176,u),ty=lerp(262,334,u);shp(`M${X(34)} 236L${X(88)} 236Q${X(tx+10)} ${ty-40} ${X(tx+14)} ${ty+w}Q${X(tx-14)} ${ty+30} ${X(tx-44)} ${ty+16+w}Q${X(42)} 288 ${X(34)} 236Z`,CREAM,7);line([[X(66),262],[X(tx-16),ty-4+w]],'rgba(26,25,60,.3)',5)}}
function moth(x,y,s,t){at(x,y,.2*sin(t*6),s,()=>{const f=abs(sin(t*30));for(const q of[-1,1]){g.save();g.scale(q*(.35+.65*f),1);shp('M0 0C20-50 70-44 62-10C58 12 20 14 0 0Z','#D9CDEB',6);shp('M0 4C26 8 44 26 30 40C16 44 4 24 0 4Z','#B9A6D8',5);shp(circ(42,-16,7),'#7a5fa8',0);g.restore()}shp(circ(0,4,9,24),'#8E7BB0',5);line([[-3,-18],[-12,-34]],INK,4);line([[3,-18],[12,-34]],INK,4)})}
// ================= 2b IMPRENTA
function strip(P,S,u,rate,seed=0){ // tira perforada de boletos sobre una curva; F = boletos acumulados
 const N=160,pts=[],F=[0];for(let i=0;i<=N;i++)pts.push(P(i/N));for(let i=1;i<=N;i++)F.push(F[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])/(548*S((i-.5)/N)));
 const adv=u*rate,out=min(1,u/.38)*F[N],ph=adv-Math.floor(adv);for(let j=0;j<F[N]+1;j++){const f=j+ph-.5;if(f<0||f>out||f>F[N])continue;let i=1;while(i<N&&F[i]<f)i++;const w=(f-F[i-1])/(F[i]-F[i-1]||1),q=(i-1+w)/N,p=P(q),a=Math.atan2(pts[min(N,i+1)][1]-pts[max(0,i-2)][1],pts[min(N,i+1)][0]-pts[max(0,i-2)][0]),id=Math.floor(adv)-j;
  const n=String(1000+Math.floor(rnd(((id%6)+6)%6*7+seed)*38000)).padStart(5,'0');ticket(p[0],p[1],S(q),a+(cos(a)<0?PI:0),{num:n});at(p[0],p[1],a,S(q),()=>{g.setLineDash([16,14]);line([[-277,-140],[-277,140]],INK,10);g.setLineDash([])})}}
const bez=(a,b,c,d)=>q=>{const r=1-q;return[0,1].map(i=>r*r*r*a[i]+3*r*r*q*b[i]+3*r*q*q*c[i]+q*q*q*d[i])};
function s2b(t){const u=t-T.press,k=[3*nz(t*30,1),3*nz(t*30,2)],z7=t-T.buck;setCam({z:.05+.3*smooth(u/2.2)+.1*eOut(z7/.25),x:lerp(-60,40,u/2.6),y:-10,sx:k[0],sy:k[1],r:-.02+.02*u});
 layer(5,()=>{fillR(-400,-400,W+800,H+800,lg(0,0,0,H,'#1c1552','#3d2a86','#6a3a92'));for(let i=0;i<9;i++)fillR(-300+i*210,-300,12,1600,'rgba(255,255,255,.04)');glow(300,300,700,'#7F6BFF',.35);glow(820,500,640,'#FF8A5B',.35);for(let i=0;i<4;i++)at(160+i*270,250,.05*sin(t*3+i),1,()=>{line([[0,-400],[0,0]],INK,8);shp('M-60 30Q0-50 60 30Z','#2b2360',7);glow(0,50,300,'#FFC76B',.6);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.1;g.fillStyle=lg(0,40,0,760,'#FFC76B','rgba(255,199,107,0)');g.beginPath();g.moveTo(-50,40);g.lineTo(50,40);g.lineTo(230,800);g.lineTo(-230,800);g.fill();g.restore()});fillR(-400,1260,2000,1000,'#2a1a5a');line([[-400,1260],[1600,1260]],INK,8)});
 layer(3,()=>{const pl=.5+.5*sin(u*13),ry=lerp(-50,40,pl);person({...PEIRCE,rim:'rgba(255,190,110,.5)'},300,690,1.12,t,{ex:exm('idea','joy',.5+.5*sin(u*8)),tilt:.05*sin(u*13),hy:-8*abs(sin(u*13)),armL:{x:-150,y:-60+20*sin(u*13),pose:'fist',bend:-1},armR:{x:170,y:ry,pose:'fist',bend:.99,abs:-.25,hd:26,hr:0,held:()=>{const e=[60,250-ry];line([[-4,-26],e],INK,30);line([[-4,-26],e],'#C9C6F0',15);shp(circ(-5,-40,22),RED,7)}}});
  shadow(560,1320,520,70,.55);
  const j=4*sin(u*52);at(0,j,0,1,()=>{wheel(860,790,190,u*9,'#E8432E');shp('M120 880L980 880L1010 1300L90 1300Z','#2C8C7C',10);clip('M120 880L980 880L1010 1300L90 1300Z',()=>{g.fillStyle=SHD;g.fillRect(700,800,400,600);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(90,890,900,18)});shp(rr(84,1280,940,50,8),'#1d5e57',9);shp(rr(150,820,700,80,14),'#E0A126',9);
   txt('TICKET PRESS',400,862,48,{f:'Rye',c:'#4a1d10'});for(const x of[150,960])for(const y of[930,1240])shp(circ(x,y,12),'#E9B44C',5);
   wheel(250,1130,78,-u*12,'#7F6BFF',6);wheel(390,1050,56,u*16,'#E9B44C',6);
   shp(rr(500,960,400,190,18),'#17113f',9);for(let i=0;i<3;i++){const y=1000+i*52;shp(rr(520,y-16,360,32,16),i%2?'#C9C6F0':'#A9A4DE',7);for(let q=0;q<8;q++){const X=520+((q*52+u*620*(i%2?1:-1))%360+360)%360;line([[X,y-10],[X,y+10]],'rgba(23,17,63,.5)',6)}}
   glow(700,1060,300,'#FFC76B',.35+.2*sin(u*40));smoke(t,900,800,6,{h:320,w:60,c:'#d8d2ff',a:.4,sp:.8});for(let i=0;i<10;i++){const v=(u*3+i/10)%1;star4(860+cos(i*2.4)*220*v,790+sin(i*2.4)*220*v+120*v*v,12*(1-v),1-v,'#FFD98A')}})});
 strip(bez([705,1045],[1180,1180],[1050,1560],[-120,1420+30*sin(u*3)]),q=>.13+.42*q*q,u,7,3);
 strip(bez([705,1075],[60,1110],[-120,1640],[1230,1850]),q=>.13+.95*q*q,max(0,u-.12),5.5,50);
 for(let i=0;i<16;i++){const v=u-.1-i*.15;if(v<0||v>.95)continue;const a=-.15+(rnd(i)-.5)*1.9,z=.45+v*v*4.2,x=700+sin(a)*900*v+(rnd(i*3)-.5)*160,y=1070+560*v*v-420*v+260*v*v*3*(rnd(i*7)-.3);z<=1.5&&mini(x,y,1.25*z,rnd(i)*2-1+v*4,v*9+i)}
 if(z7>0)slam('$1 A TICKET',540,225,142,z7,{c:GOLD,r:-.04});else if(u>.1)slam('RAFFLE!',540,225,170,u-.1,{r:.03})}
function wheel(x,y,r,a,c,n=6){at(x,y,a,1,()=>{const p=new Path2D();p.arc(0,0,r,0,TAU);p.arc(0,0,r*.74,0,TAU,true);for(let i=0;i<n;i++){g.save();g.rotate(i*TAU/n);shp(rr(-r*.07,0,r*.14,r*.8,3),c,7);g.restore()}shp(p,c,9);shp(circ(0,0,r*.2),'#E9B44C',7);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=6;g.beginPath();g.arc(0,0,r*.88,3.6,4.6);g.stroke()})}
// ================= 3 LA FILA
const SPD=250,GY=1345;
function walker(d,x,k,t,ph,o={}){const st=150;person(d,x,GY-422*k,k,t,{legs:{feet:walkFeet(ph,st,46),dir:1},bob:-7*abs(sin(ph*TAU)),lean:.02,...o})}
function counter40(t){const v=t-T.forty+.05;if(v<=0)return;const n=Math.round(lerp(1,40000,eOut(v/.95)));slam(n.toLocaleString('en-US'),540,215,190,v,{c:GOLD,r:-.03,k:v>.95?1+.1*sin(clamp((v-.95)/.25)*PI):1});slam('TICKETS',540,372,118,v-.3,{r:.02})}
// lo que cada quien se imagina: bañera, trono y cama gigante
function dream(d,x,y,r,kind,t,k){if(k<=0)return;at(x,y,0,k,()=>{const B=[[-.75,.1,.5],[-.45,-.45,.55],[.15,-.55,.6],[.7,-.2,.52],[.6,.4,.5],[0,.5,.6],[-.5,.45,.5],[0,0,.75]].map((q,i)=>({x:q[0]*r+3*sin(t*2+i),y:q[1]*r+3*cos(t*1.7+i),r:q[2]*r}));blob(B,'#FFF1D6',8);g.save();g.beginPath();B.forEach(q=>{g.moveTo(q.x+q.r-8,q.y);g.arc(q.x,q.y,q.r-8,0,TAU)});g.clip();const m=r/150;g.scale(m,m);
  fillR(-220,-220,440,440,lg(0,-200,0,200,['#8fd8ff','#ffd18a','#c9a8ff'][kind],'#ffe9f2'));rays(0,20,t,12,'#fff',.35,400);const c={...d,hat:'crown'};
  if(kind===0){mansion(0,120,.27,t,{bulbs:0});fillR(-220,112,440,120,'#F3F6FF');person(c,0,64,.44,t,{ex:'joy',tilt:.1*sin(t*9),armL:{x:-150,y:-70+20*sin(t*14),pose:'open',bend:1},armR:{x:150,y:-70-20*sin(t*14),pose:'open',bend:-1}})}
  if(kind===1){person(c,0,24,.5,t,{ex:'happy',tilt:.06*sin(t*5),armL:{x:-150,y:30,pose:'relax',bend:1},armR:{x:120,y:-60+16*sin(t*13),pose:'open',bend:-1}});shp('M-130 44L130 44Q124 140 74 142L-74 142Q-124 140-130 44Z','#FFFDF3',8);shp(rr(-144,32,288,26,13),'#E9B44C',7);for(let i=0;i<9;i++)shp(circ(-110+i*27,30-8*(i%2),17),'#fff',4)}
  if(kind===2){shp(rr(-120,-120,240,230,40),'#A8324F',8);shp(rr(-90,-96,180,170,26),'#C8475f',6);person(c,0,24,.5,t,{ex:'smug',armL:{x:-130,y:120,pose:'relax',bend:1},armR:{x:130,y:110,pose:'relax',bend:-1}});for(const s of[-1,1])shp(rr(s*124-24,60,48,110,14),'#E9B44C',7)}g.restore();
  for(const[dx,dy,q]of[[.1,1.32,.14],[.02,1.6,.09]])shp(circ(dx*r,dy*r,q*r),'#FFF1D6',7)})}
function s3a(t){const u=t-T.booth;setCam({z:.04+.12*smooth(u/1.6),x:lerp(-90,60,eIO(u/1.6)),y:-20,r:.006*sin(t*2)});
 layer(9,()=>{sky(t);moon(70,520,60)});layer(6,()=>{hills(980,'#4a3f9e','#2a2370',4);mansion(300,1010,.42,t,{})});
 layer(3.6,()=>{for(let i=0;i<6;i++)house(-160+i*250,1130,1,i,t);hills(1140,'#A9ACF0','#6d69c8',7);lamppost(80,1230,t);lamppost(980,1230,t)});
 layer(2.8,()=>{g.fillStyle=lg(0,1230,0,1900,'#DDE3FF','#8f8fe0');g.fillRect(-500,1240,2100,900);for(let i=0;i<5;i++){const x=((i*190+u*SPD*.55+60)%950)-240;at(0,-70,0,1,()=>{shadow(x,GY+6,90,18,.35);walker({...CROWD[(i+3)%6],suit:['#3f7f9a','#8a5a2f','#5a6e3a','#8e3f5a','#4a4a7e'][i],hat:['bowler','top','bowler','top','bowler'][i]},x,.72,t,u*SPD*.55/216/.72*.72+i*.37,{ex:'happy'})})}});
 layer(2.05,()=>{const D=[];
  const row=(served)=>{for(let i=0;i<6;i++){const per=.62,n=Math.floor(u/per),f=u/per-n,mv=smooth(clamp(f/.72)),step=172,x=486-(i-n-mv)*step,gone=x>518;if(gone!==served||x>1350||x<-260)continue;const ph=(n+mv)*step/300;
   const w=x<=486?clamp(1-(486-x)/90):clamp(1-(x-486)/30),after=x>486,front=w>0&&!after;
   shadow(x,GY+8,100,20,.45);const d=CROWD[i%6],ax=108,ay=220+4*sin(t*7+i*2);
   if(!after&&i%2===0)D.push([d,x-6,i]);
   person(d,x,GY-422*.92,.92,t,{legs:{feet:walkFeet(ph+i*.5,150,44*sin(PI*mv)),dir:1},bob:-8*abs(sin(ph*TAU))*(mv<1?1:0),ex:w>0||after?'joy':i%2?'happy':'idea',lx:6,turn:.7,tilt:.04*sin(t*6+i),...(after?{armL:{x:lerp(-112,-10,clamp((x-486)/60)),y:lerp(222,150,clamp((x-486)/60)),pose:'relax',bend:.99}}:{}),armR:{x:lerp(ax,186,smooth(w)),y:lerp(ay,96,smooth(w)),pose:'pinch',bend:-.99,along:1,held:after||(front&&f>.25&&f<.72)?()=>mini(36,0,.72,0,0):()=>minicoin(12,0,.72,0),hd:44}})}};
  row(true);booth(800,GY,t,u,'back');row(false);booth(800,GY,t,u,'front');
  for(let i=0;i<4;i++){const v=u-.05-i*.62;for(const q of[0,.12,.24]){const w=(v-q)/.34;if(w>0&&w<1)minicoin(lerp(640,770,w),lerp(960,930,w)-150*sin(PI*w),.75,w*12+q*9)}const w2=(v-.34)/.32;if(w2>0&&w2<1)mini(lerp(770,640,w2),lerp(930,980,w2)-120*sin(PI*w2),.95,w2*5,w2*8)}
  D.forEach(([d,x,i])=>dream(d,x,592+6*sin(t*3+i),112,(i/2)%3,t,back((u-.12-i*.09)/.28,1.6)*(1-inv(430,486,x))))});
 layer(1.6,()=>snow(t,40,{sp:210,sz:9,seed:9}));counter40(t)}
function house(x,y,s,i,t){at(x,y,0,s,()=>{const h=230+60*rnd(i),c=['#5a3a92','#6b3f86','#4a3f9e'][i%3];shp(rr(-100,-h,200,h+40,2),c,8);shp(`M-124 ${-h+8}L0 ${-h-110}L124 ${-h+8}Z`,'#3B3280',8);shp(`M-132 ${-h+4}L0 ${-h-124}L132 ${-h+4}Q100 ${-h-8} 84 ${-h-30}L0 ${-h-84}L-84 ${-h-30}Q-100 ${-h-8}-132 ${-h+4}Z`,'#EEF3FF',6);for(const q of[-48,48]){shp(rr(q-24,-h+50,48,64,4),'#FFC95A',6);glow(q,-h+80,90,'#FFB04A',.4);line([[q,-h+50],[q,-h+114]],INK,4)}})}
function lamppost(x,y,t){line([[x,y],[x,y-420]],INK,30);line([[x,y],[x,y-420]],'#2f2a6b',16);shp(`M${x-34} ${y-420}L${x+34} ${y-420}L${x+48} ${y-510}L${x-48} ${y-510}Z`,'#FFE08A',8);shp(`M${x-58} ${y-510}L${x+58} ${y-510}L${x} ${y-560}Z`,'#2f2a6b',8);glow(x,y-460,300,'#FFC45A',.7+.05*nz(t*8,x))}
function booth(x,y,t,u,part){at(x,y,0,1,()=>{if(part==='back'){shadow(0,10,240,34,.5);shp(rr(-190,-620,30,620,3),'#7a3a5a',8);shp(rr(160,-620,30,620,3),'#7a3a5a',8);fillR(-162,-600,324,340,'#2a1a5a');glow(0,-520,260,'#FFC45A',.55);
  const w=sin(u*TAU/.62);person(PEIRCE,14,-410,.88,t,{ex:'joy',turn:-.7,lx:-7,tilt:-.05+.04*w,armL:{x:-104,y:150+6*w,pose:'relax',bend:.99},armR:{x:-30,y:120+12*w,pose:'pinch',bend:.99,along:1,held:()=>mini(40,0,.8,0,0),hd:44}});return}
  shp(rr(-216,-262,432,44,6),'#E9B44C',9);shp(rr(-190,-220,380,224,4),'#A8324F',9);for(let i=0;i<5;i++)fillR(-186+i*76,-216,38,216,'#F4ECD8');shp(rr(-190,-220,380,224,4),null,9);shp(rr(-138,-160,276,110,10),'#17113f',7);txt('RAFFLE',0,-104,58,{f:'Rye',c:GOLD});
  for(let i=0;i<6;i++)minicoin(110+14*sin(i*4),-276-i*15,.55,.0+.9);
  // toldo
  for(let i=0;i<6;i++){const X=-228+i*76;shp(`M${X} -660L${X+76} -660L${X+76} -570A38 38 0 0 1 ${X} -570Z`,i%2?'#F4ECD8':RED,7)}shp('M-240-664Q-120-712 0-688Q120-716 240-664L240-650L-240-650Z','#EEF3FF',7)})}
function s3b(t){const u=t-T.dream;setCam({z:.05+.26*smooth(u/1.1),y:lerp(60,-20,eOut(u/.5)),x:20*sin(u*2)});
 layer(7,()=>{fillR(-400,-400,W+800,H+800,lg(0,0,0,H,'#2a1f78','#5a3aa8','#c2609f'));rays(540,700,t,16,'#FFC93C',.12)});layer(3,()=>snow(t,60,{sp:90,sz:6}));
 for(let i=0;i<14;i++){const v=((u*.75+i/14)%1);mini(lerp(-160,1240,(rnd(i)*.8+v*.55)%1),lerp(1500,-120,v)+80*sin(i*4),1.1+.7*rnd(i*3),sin(t*3+i),t*5+i)}
 layer(2.4,()=>{dream(CROWD[2],540,650,225,2,t,back((u-.12)/.25,1.5));dream(CROWD[0],205,740,190,0,t,back(u/.25,1.5));dream(CROWD[3],880,740,190,1,t,back((u-.06)/.25,1.5))});
 layer(1.9,()=>{[[CROWD[0],190,0],[CROWD[3],890,1],[CROWD[2],540,2]].forEach(([d,x,i])=>person({...d,rim:'rgba(255,214,120,.5)'},x,1350-(i==2?0:30),1.28,t,{ex:exm('happy','joy',.5+.5*sin(t*6+i*2)),ly:-9,lx:i==0?5:i==1?-5:0,tilt:.07*sin(t*5+i*2),bob:-14*abs(sin(t*6+i)),armL:{x:-60,y:90,pose:'fist',bend:1},armR:{x:60,y:90,pose:'fist',bend:-1}}))});
 layer(1.7,()=>{shp('M-300 1640Q-60 1560 180 1596Q380 1624 560 1584Q760 1546 960 1598Q1180 1640 1400 1580L1400 2400L-300 2400Z',lg(0,1570,0,1960,'#C3C9F6','#7f7bd6','#443c9c'),9)});counter40(t)}
// ================= 4 SORTEO
function depot(t){layer(6,()=>{fillR(-400,-400,W+800,H+800,lg(0,0,0,1300,'#3a1c5e','#7a3468','#b5536a'));for(let i=0;i<4;i++)at(-20+i*360,740,0,1,()=>{const p=p2('M-120 320L-120-160A120 120 0 0 1 120-160L120 320Z');shp(p,'#F3DCE8',10);const q=p2('M-98 300L-98-160A98 98 0 0 1 98-160L98 300Z');clip(q,()=>{fillR(-120,-300,240,740,lg(0,-260,0,400,'#141048','#5a3aa8'));g.save();g.translate(20-i*360,-740);snow(t,40,{x0:-160+i*360,x1:120+i*360,y0:440,y1:1060,sz:6});g.restore()});shp(q,null,8);line([[0,-258],[0,300]],INK,7);line([[-98,0],[98,0]],INK,7);line([[-98,200],[98,200]],INK,7)});fillR(-400,1040,2000,900,'#4a1f4e');line([[-400,1040],[1600,1040]],INK,9)});
 layer(4.6,()=>{for(const x of[270,810])line([[x,40],[x,290]],INK,10);shp(rr(80,284,920,104,12),'#17113f',10);g.strokeStyle='#E9B44C';g.lineWidth=5;g.strokeRect(98,300,884,72);txt('UNION PASSENGER DEPOT',540,339,56,{f:'Rye',c:'#FFE3A0'});for(const x of[150,930])glow(x,338,240,'#FFC45A',.5)});
 layer(4,()=>{pine(960,1290,1.5,t,{deco:1});pine(80,1290,1.35,t,{deco:1})})}
// caja de lata sellada. o: 0 cerrada .. 1 abierta. part back/front
function tin(x,y,o,t,part){at(x,y,0,1,()=>{const c=lg(-250,0,250,0,'#5f8f9c','#a9d3da','#5f8f9c','#3f6a78');
 if(part==='back'){if(o>0){const h=lerp(20,190,eOut(o));at(0,-150,0,1,()=>{shp(`M-240 4L-218 ${-h}L218 ${-h}L240 4Z`,'#4a7886',10);shp(`M-206 -6L-190 ${-h+22}L190 ${-h+22}L206 -6Z`,'#2f5563',6)});fillR(-236,-150,472,120,'#1d1440');glow(0,-120,300,'#FFC45A',.8*o);for(let i=0;i<16;i++)mini(-200+i*27,-124+18*rnd(i),.95,(rnd(i*3)-.5)*1.4,0)}return}
 shp(rr(-250,-150,500,300,14),c,11);clip(rr(-250,-150,500,300,14),()=>{fillR(-250,96,500,60,'rgba(30,20,80,.28)');fillR(-250,-150,500,16,'rgba(255,255,255,.5)')});g.strokeStyle='rgba(23,17,63,.5)';g.lineWidth=5;g.stroke(rr(-226,-126,452,252,8));for(const X of[-206,206])for(const Y of[-106,106])shp(circ(X,Y,8),'#E3F1F4',4);
 shp(rr(-166,-72,332,136,8),'#F4ECD8',8);txt('RAFFLE',0,-24,60,{f:'Rye',c:RED});txt('$1 A CHANCE',0,34,32,{f:'Elite',c:'#1A1918'});
 if(o<=0){shp(rr(-256,-176,512,42,10),'#86b6c0',10);shp(rr(-24,-190,48,150,5),RED,8);shp(circ(0,-104,34),'#A8202A',8);txt('SEAL',0,-103,21,{c:'#FFD9C8'})}
 else for(const s of[-1,1])at(s*(30+40*o),-142+60*o,s*(.4+.9*o),1,()=>shp(`M${-24} -30L24-30L18 20L6 8L-8 24L-24 10Z`,RED,7))})}
function s4a(t){const u=t-T.draw,st=T.draw+.38,pk=t-st,op=eOut((pk+.02)/.2),z=pk>.55?lerp(.18,.5,eIO((pk-.55)/.3)):.05+.14*smooth(u/.8),k=shake(t,st,14,.3);setCam({z,y:-30,x:10*sin(t),sx:k[0],sy:k[1],r:.008*sin(t*1.3)});depot(t);
 const up=eIO((pk-.04)/.24),dn=eIO((pk-.28)/.26);
 layer(2.8,()=>{const hy=lerp(lerp(120,190,up),-120,dn),hx=lerp(lerp(140,56,up),120,dn);
  person({...CROWD[0],hat:'bowler',rim:'rgba(255,200,110,.5)'},540,724,1.2,t,{ex:pk>.3?'joy':'happy',ly:pk<.3?8:-4,tilt:.04*sin(t*5),armL:{x:-140,y:pk<0?150:118,pose:'fist',bend:1}});
  tin(540,1124,pk<0?0:op,t,'back');
  g.save();g.beginPath();g.rect(-200,-400,1500,1374);g.clip(); // el brazo entra en la caja: lo tapa el frente
  person({...CROWD[0],hat:'bowler',rim:'rgba(255,200,110,.5)'},540,724,1.2,t,{ex:pk>.3?'joy':'happy',ly:pk<.3?8:-4,tilt:.04*sin(t*5),armL:{x:-140,y:pk<0?150:118,pose:'fist',bend:1},armR:pk<0?{x:140,y:150,pose:'open',bend:-1,abs:1.5}:{x:hx,y:hy,pose:'pinch',sw:dn>0?[[56,190],[120,-120],dn]:[[140,120],[56,190],up],along:1,held:pk>.28?()=>mini(50,0,.95,0,0):null,hd:44}});g.restore();
  shp(rr(130,1270,820,50,8),'#C8763B',10);fillR(170,1320,740,500,'#8A3F4E');line([[170,1320],[170,1700]],INK,8);line([[910,1320],[910,1700]],INK,8);tin(540,1124,pk<0?0:op,t,'front');if(pk>0&&pk<.4)for(let i=0;i<10;i++){const a=-PI/2+(i-4.5)*.26,r=180+500*pk;star4(540+cos(a)*r,984+sin(a)*r*.8,20*(1-pk/.4),1-pk/.4,'#FFE9A8')}});
 layer(1.55,()=>{[[1,90],[2,320],[5,770],[3,1000]].forEach(([c,x],i)=>person(CROWD[c],x,1725,1.15,t,{ex:'happy',ly:-8,bob:-10*abs(sin(t*6+i)),tilt:.05*sin(t*4+i)}))});
 layer(1.5,()=>snowDust(t));
 tag('CHRISTMAS EVE','DECEMBER 24, 1900',540,190,pk>.5?0:u-.08,{sz:66});
 if(pk>.55){const v=pk-.55,k=back(v/.28,1.4);fillR(0,0,W,H,`rgba(14,6,52,${.78*clamp(v/.15)})`);alpha(clamp(v/.1),()=>rays(540,860,t,16,'#FFC93C',.22));glow(540,860,700,'#FFC45A',.5);ticket(540,lerp(560,860,k),lerp(.4,1.66,k),lerp(.8,-.06,k)+.02*sin(t*3),{sh:1});slam('#35,365',540,420,204,v-.1,{c:GOLD,r:-.03});tag('THE WINNING TICKET','',540,1190,v-.22,{sz:58,r:.02})}}
function snowDust(t){for(let i=0;i<30;i++){const x=rnd(i)*W,y=(rnd(i*3)*H+t*20*(rnd(i)+.4))%H;g.globalAlpha=.25+.25*sin(t*3+i);g.fillStyle='#FFE9A0';g.fillRect(x,y,5,5)}g.globalAlpha=1}
// tienda de Bert
function shop(t,o={}){layer(5,()=>{wallpaper('#1f6b63','#24776d');
  for(let i=0;i<5;i++){const x=110+i*215,y=330+(i%2)*90,r=66+(i%3)*12,a=t*(1+i*.3);shp(circ(x,y,r),['#E9B44C','#C8562B','#8E7BD0','#E9B44C','#A8324F'][i],9);shp(circ(x,y,r*.76),'#F4ECD8',6);for(let q=0;q<12;q++)line([[x+cos(q*PI/6)*r*.6,y+sin(q*PI/6)*r*.6],[x+cos(q*PI/6)*r*.68,y+sin(q*PI/6)*r*.68]],INK,4);line([[x,y],[x+cos(a)*r*.52,y+sin(a)*r*.52]],INK,6);line([[x,y],[x+cos(a/7+i)*r*.36,y+sin(a/7+i)*r*.36]],INK,8);shp(circ(x,y,5),RED,0);line([[x,y+r],[x+14*sin(t*5+i),y+r+70]],INK,9);shp(circ(x+14*sin(t*5+i),y+r+78,15),GOLD,6)}
  fillR(-300,840,1700,22,'#8a4a6e');line([[-300,840],[1400,840]],INK,7);line([[-300,864],[1400,864]],INK,7)});
 layer(3.4,()=>lamp(o.lx||540,100,.9,t))}
function counter(y,t){shp(rr(-200,y,1500,56,6),'#C8763B',10);fillR(-200,y+56,1500,900,'#8A3F4E');line([[-200,y+58],[1300,y+58]],INK,8);for(let i=0;i<4;i++)shp(rr(-120+i*340,y+100,290,400,10),'#75324a',8);
 at(170,y-6,0,1,()=>{shp('M-90 0L-74-110L74-110L90 0Z','rgba(190,225,255,.35)',8);for(let i=0;i<3;i++){shp(circ(-44+i*44,-34,16),null,7,GOLD);star4(-44+i*44,-56,14+8*sin(t*9+i*2),1,'#fff')}});at(905,y-6,0,1,()=>{shp(rr(-56,-20,112,20,5),'#5a2f4a',7);shp(circ(0,-74,52),'#E9B44C',8);shp(circ(0,-74,37),'#F4ECD8',6);line([[0,-74],[0,-98]],INK,6);line([[0,-74],[18,-66]],INK,6)})}
function s4b(t){const u=t-T.bert,r=t-T.bert-.58;setCam({z:.06+.12*smooth(u/.8)+.3*eIO((r-.4)/.4),y:-50,x:lerp(30,-10,u/2)});shop(t);
 layer(2.4,()=>{const J=.52,q=eOut((r-J)/.2),ex=r<.05?exm('flat','happy',(u-.2)/.2):exm(exm('happy','shock',r/.12),'joy',(r-J)/.2);const jump=r>J?-26*abs(sin((r-J)*13)):0;
  person({...BERT,rim:'rgba(255,214,140,.5)'},540,912,1.5,t,{ex,lx:r<.1?4:0,ly:r<.1?-2:r<.4?6:-3,bob:jump,tilt:r>J?.07*sin(t*16):.03*sin(t*3),turn:0,hk:1+.07*sin(clamp(r/.3)*PI),
   armL:r>J?{x:lerp(-126,-176,q),y:lerp(128,-70,q)+14*sin(t*22),pose:'open',sw:[[-126,128],[-176,-70],(r-J)/.24],abs:lerp(.1,-2.2,q)}:{x:-126,y:128,pose:'relax',abs:.1},
   armR:{x:lerp(126,150,q),y:lerp(128,-62,q),pose:'pinch',sw:[[126,128],[150,-62],(r-J)/.24],abs:lerp(3.04,4.72,q),held:r<-.18?null:()=>{const w=back((r+.18)/.2,1.4);telegram(lerp(-88,0,q),lerp(0,-52,q),lerp(.95,.8,q)*w,q*.1*sin(t*20))},hd:44}});counter(1236,t)});
 if(r>0&&r<.5)alpha(1-r/.5,()=>{for(let i=0;i<12;i++){const a=i*TAU/12+.2,R=330+260*eOut(r/.35);line([[540+cos(a)*R,660+sin(a)*R],[540+cos(a)*(R+90),660+sin(a)*(R+90)]],GOLD,18)}});
 layer(1.5,()=>snowDust(t));tag('BERT BILLS','JEWELER · VINTON, IOWA',540,215,u-.08,{sz:70})}
function telegram(x,y,s,r){at(x,y,r,s,()=>{shp(rr(-105,-70,210,140,6),'#FFE2A0',8);txt('TELEGRAM',0,-42,26,{f:'Rye',c:'#7a3a1a'});line([[-86,-24],[86,-24]],'#7a3a1a',4);txt('YOU WON!',0,14,32,{c:RED});line([[-70,48],[70,48]],'rgba(60,30,20,.4)',5)})}
// sueno de Bert. e = progreso del chasco (0 = euforia)
function key(s,t){at(0,0,0,s,()=>{glow(0,-120,300,'#FFD24A',.5);const p=new Path2D();p.arc(0,-210,64,0,TAU);p.arc(0,-210,32,0,TAU,true);p.rect(-15,-150,30,230);p.rect(12,16,52,24);p.rect(12,56,40,24);g.save();g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=18;g.stroke(p);g.fillStyle=lg(-60,-280,60,80,'#FFF0A8','#FFC93C','#E08A1E');g.fill(p,'nonzero');g.restore();g.fillStyle=INK;g.beginPath();g.arc(0,-210,32,0,TAU);g.fill();g.fillStyle='#5a3aa8';g.beginPath();g.arc(0,-210,25,0,TAU);g.fill();line([[-40,-240],[-20,-256]],'#fff',9)})}
// f = estado tras el rayon: cl reloj congelado de confeti, land 0..1 aterriza, ex, tilt, out nube
function s4c(t,f=null){const u=t-T.win,beat=u*TAU/.86;setCam({z:.04+.16*smooth(u/2.6),x:24*sin(u*1.6),y:-20,r:.014*sin(u*2.2)});
 exterior(t,{sky:['#2a1a78','#6a3aa8','#e0609a','#ffb46a'],ms:1.0,my:1190,moonx:-300,snowN:50});
 alpha(.55,()=>rays(540,900,t,18,'#FFE27A',.3));glow(540,1000,900,'#FFB04A',.35);
 const ph=((u/.43)%1),h=170*4*ph*(1-ph)*clamp(u/.5),land=max(0,1-abs(ph<.5?ph:1-ph)/.12),sq=1-.09*land+.05*(1-land),kin=eIn(clamp(u/.3));
 layer(2,()=>{shadow(540,1420,lerp(210,120,h/170),30,.5);const dr=f?f.land:0,fa=eIn(dr/.2),sd=1-.09*sin(PI*clamp((dr-.19)/.2)),h2=h*(1-fa)-422*1.3*(1-sd);
  person({...BERT,rim:f?'rgba(150,175,255,.5)':'rgba(255,220,130,.65)'},540,1420-430*1.3-h2,1.3,t,{ex:f?f.ex:exm('joy','happy',.5+.5*sin(beat*2)),sq:lerp(sq,1,fa)*sd,lx:f?f.lx:0,ly:f?f.ly:-2,tilt:f?f.tilt:.07*sin(beat),legs:{feet:[[lerp(-62-h*.16,-46,fa),lerp(422-h*.22*(sin(beat)>0?1:.3),422,fa),.25*(1-fa)],[lerp(62+h*.16,46,fa),lerp(422-h*.22*(sin(beat)>0?.3:1),422,fa),-.25*(1-fa)]]},armL:{x:lerp(-172,-160,fa),y:lerp(-86+(f?0:10*sin(t*20)),-40,fa),pose:'open',abs:-2.2},armR:{x:158,y:-90,pose:'fist',abs:-1.2,hr:.16+.1*sin(beat),hd:26,held:()=>at(0,-760*(1-kin),(1-kin)*2.4,1,()=>key(1.34,t))}});
  if(u>.28&&u<.6)for(let i=0;i<9;i++){const a=i*TAU/9,v=(u-.28)/.32;star4(745+cos(a)*230*v,650+sin(a)*230*v,26*(1-v),1-v,'#FFF6D0')}});
 const ct=f?f.cl:t;confetti(ct,T.win+.02,90,60,1250,{v:2300,dir:-1.15,spread:.8,seed:1});confetti(ct,T.win+.06,90,1020,1250,{v:2300,dir:-1.99,spread:.8,seed:200});confetti(ct,T.win+1.25,80,60,1300,{v:2300,dir:-1.15,spread:.8,seed:400});confetti(ct,T.win+1.25,80,1020,1300,{v:2300,dir:-1.99,spread:.8,seed:600});
 g.save();if(f){const z=1+.3*f.out;g.translate(540,960);g.scale(z,z);g.translate(-540,-960)}g.fillStyle='#FFF1D6';g.strokeStyle=INK;g.lineWidth=9;const E2=[];for(let i=0;i<13;i++){const q=i/12;E2.push([lerp(-20,1100,q),-34],[lerp(-20,1100,q),1960]);}for(let i=0;i<19;i++){const q=i/18;E2.push([-46,lerp(0,1920,q)],[1126,lerp(0,1920,q)])}E2.forEach((q,i)=>{g.beginPath();g.arc(q[0],q[1],82+10*sin(t*2+i),0,TAU);g.stroke()});E2.forEach((q,i)=>{g.beginPath();g.arc(q[0],q[1],82+10*sin(t*2+i),0,TAU);g.fill()});g.restore();}
// ================= 5 "WELL... NOT EXACTLY"
function s5a(t){const u=t-T.scr,wob=u<.42?.16*sin(u*46)*(1-u/.42):0,dp=max(0,t-T.notx-.1),tf=T.scr-.02+wob*.9;
 const w=inv(T.well-.12,T.well+.12,t),n=inv(T.notx,T.notx+.18,t),ex=exm(exm('joy','shock',(u-.42)/.12),n>0?'conf':'flat',n>0?n:w);
 g.save();const pz=1+.07*eOut(u/.12)+.10*smooth((u-.4)/2);g.translate(540,820);g.scale(pz,pz);g.rotate(u<.42?.02*sin(u*60):-.02);g.translate(-540,-820);
 s4c(tf,{cl:tf,out:eOut(u/.12),land:dp,ex:u<.42?EX.joy:ex,lx:u<.5?0:10*sin(max(0,t-T.well)*7)*w,ly:w>0?1:0,tilt:lerp(.07*sin((tf-T.win)*TAU/.86),-.1*n,clamp(u/.6))});g.restore();
 g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.5*clamp(u/.06);fillR(0,0,W,H,'#777');g.restore();
 g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.78*clamp(u/.06);fillR(0,0,W,H,'#7f8fe0');g.restore();
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.28*clamp((u-.4)/.2);g.fillStyle=lg(540,0,540,1500,'rgba(170,195,255,.9)','rgba(170,195,255,0)');g.beginPath();g.moveTo(420,-20);g.lineTo(660,-20);g.lineTo(930,1500);g.lineTo(150,1500);g.fill();g.restore();
 if(u<.07)fillR(0,0,W,H,`rgba(255,246,223,${.85*(1-u/.07)})`);
 if(u<.42)for(let i=0;i<5;i++){const y=((rnd(i+Math.floor(u*40))*H));fillR(0,y,W,8+30*rnd(i),'rgba(255,246,223,.18)')}
 const k=back((u-.05)/.18,2.2)*(1-inv(T.well-.1,T.well+.05,t));if(k>0)at(540,300,0,k,()=>{shp(rr(-86,-86,172,172,30),RED,10);fillR(-42,-46,28,92,CREAM);fillR(14,-46,28,92,CREAM)});
 slam('NOT EXACTLY',540,290,136,t-T.notx,{r:-.05,c:CREAM})}
// ================= 5b falta su mitad
function cold(a=.5){g.save();g.globalCompositeOperation='multiply';g.globalAlpha=a;fillR(0,0,W,H,'#7d8ce6');g.restore()}
function megaphone(){shp('M-18-20L40-34L118-78L118 78L40 34L-18 20Z','#E9B44C',9);line([[40,-32],[40,32]],INK,6);shp(circ(118,0,20,80),'#8a4a1a',8)}
// funcionario corrige el anuncio
function s5b(t){const u=t-T.days,cl=t-T.claim;const k=shake(t,T.claim+.1,22,.4);setCam({z:.05+.12*smooth(u/2)+.1*eOut(cl/.25),x:-20+30*smooth(u/2),y:-30,sx:k[0],sy:k[1],r:.01*sin(t*2)});depot(t);cold(.62);
 layer(2.8,()=>{glow(540,700,760,'#9fb4ff',.3);const yl=clamp(cl/.12),m=yl*(.5+.5*sin(t*26));
  shadow(540,1400,300,50,.5);
  person({...CROWD[0],hat:'bowler',rim:'rgba(150,180,255,.6)'},430,860,1.36,t,{ex:exm('worry',{...EX.shock,mw:30,mo:34+16*m,br:20,bt:.1},yl),lx:7,ly:-1,turn:.5,tilt:-.03+.03*sin(t*9)*yl,armL:{x:-116,y:150,pose:'fist',bend:1},armR:{x:lerp(120,172,back(u/.35)),y:lerp(200,-26,back(u/.35)),pose:'fist',abs:-1.25,hd:24,held:()=>at(-116,4,-.05+.05*m,1.12,megaphone)}});
  shp(rr(150,1120,560,60,8),'#C8763B',10);shp(rr(180,1180,500,700,6),'#8A3F4E',10);shp(rr(236,1236,388,150,10),'#17113f',8);txt('RAFFLE',430,1286,56,{f:'Rye',c:GOLD});txt('OFFICIAL NOTICE',430,1346,34,{f:'Elite',c:CREAM});
  if(yl>0)for(let i=0;i<3;i++){const v=((cl*2.2+i/3)%1);alpha(1-v,()=>{g.strokeStyle=CREAM;g.lineWidth=13;g.lineCap='round';g.beginPath();g.arc(700,744,110+230*v,-.6,.5);g.stroke()})}});
 // hojas de calendario que pasan
 if(cl<.05){const f=min(2.999,u*3.4),d=Math.floor(f),fr=f-d;at(790,440,.06,1.5,()=>{calpage(0,0,1,String(26+d),{});if(fr<.75&&d>0){const v=fr/.75;at(-90*v,-240*v+60*v*v,-v*1.6,1,()=>{g.globalAlpha*=1-v;calpage(0,0,1,String(25+d),{})})}})}
 if(cl<0)tag('DAYS LATER...','',400,215,u-.06,{sz:78});else{slam('NEW WINNER?!',540,185,136,cl,{c:GOLD,r:-.04})}
 layer(1.25,()=>snow(t,18,{sp:200,sz:11,seed:50,a:.6}))}
// ================= 5c nuevo ganador
function s5c(t){const u=t-T.barb,nm=t-T.name,hd=t-T.held;const k=shake(t,T.name+.03,18,.4),k2=shake(t,T.held+.12,20,.35),dT=T.held+.42,k3=shake(t,dT+.4,12,.3);setCam({z:.02+.1*smooth(u/2)+.12*eIO((nm)/.4)-.08*eIO(hd/.4),x:lerp(-40,30,smooth(u/3)),y:-10,sx:k[0]+k2[0]+k3[0],sy:k[1]+k2[1]+k3[1]});
 const stop=T.name-.05,wk=min(t,stop),dist=400,V=dist/(stop-T.barb),bx=lerp(1150,740,clamp((wk-T.barb)/(stop-T.barb))),ph=(wk-T.barb)*V*1.17/360;
 exterior(t,{ms:.92,my:1130,lit:1,sky:['#070a34','#152068','#2c4aa0','#6a86c8']});cold(.5);glow(740,900,620,'#9fb9ff',.32);
 layer(2.05,()=>{shadow(240,1392,150,26,.5);shadow(bx,1392,190,30,.5);
  const op=t>dT,jaw=inv(T.name,T.name+.2,t),dz=inv(T.held+.1,T.held+.25,t),w=eIO((t-dT-.12)/.35),bk=1.02,by=1385-440*bk;
  const o=person({...BERT,rim:'rgba(150,180,255,.55)'},240,by,bk,t,{legs:{},ex:exm(exm(exm('happy','conf',jaw),'shock',dz),'conf',(t-dT-.55)/.25),lx:12,ly:-3,turn:.7,tilt:.05*sin(t*2.4)-.08*w,hy:-6*dz,armL:{x:lerp(-150,-116,w),y:lerp(-70,214,w),pose:op?(w>.4?'relax':'open'):'fist',sw:[[-150,-70],[-116,214],w],abs:lerp(-1.75,-4.6,w),hd:26,held:op?null:()=>at(0,0,-.05+.04*sin(t*3),1,()=>key(1.28,t))},armR:{x:lerp(112,84,dz),y:lerp(214,40,smooth(dz)),pose:'relax',bend:-.99}});
  if(op){const v=t-dT,x0=240+o0[0]*bk,y0=by+o0[1]*bk,y1=1392,y=min(y1,y0+2300*v*v),tl=Math.sqrt((y1-y0)/2300),q=max(0,v-tl),ld=q>0;at(lerp(x0,300,eOut(v/tl)),y-(ld?70*abs(sin(q*9))*Math.exp(-q*6):0),lerp(-.05,1.35,eOut(v/tl))+(ld?.12*sin(q*30)*Math.exp(-q*6):0),bk,()=>key(1.28,t));if(ld&&q<.35)for(let i=0;i<7;i++){const a=-PI*(i+.5)/7;star4(300+cos(a)*(60+420*q),1390+sin(a)*(60+420*q),22*(1-q/.35),1,'#FFE9A8')}}
  const st=inv(stop,stop+.18,t),r1=(t-stop)/.32;person({...BARB,rim:'rgba(170,195,255,.7)'},bx,1385-440*1.24,1.24,t,{legs:{feet:st<1?walkFeetL(ph,150,40*(1-st)):[[-44,422,0],[44,422,0]],dir:-1},bob:-7*abs(sin(ph*TAU))*(1-st),ex:exm('smug','sly',jaw),lx:-10,turn:-.6,tilt:-.04+.03*sin(t*3),armR:{x:120,y:190,pose:'fist',bend:-1,hr:0,hd:26,held:()=>cane(t)},armL:t<stop?{x:-112+20*sin(ph*TAU),y:206,pose:'relax',bend:.6}:{x:lerp(-112,-150,smooth(r1)),y:lerp(206,10,back(r1)),pose:'pinch',sw:[[-112,206],[-150,10],r1],abs:lerp(1.6,4.38,smooth(r1)),along:1,held:()=>mini(58,0,1.2*clamp((t-stop)/.1),0,0),hd:44}})});
 if(nm>0&&hd<.5)for(let i=0;i<20;i++){const v=nm-i*.04;if(v<0)continue;const x=500+rnd(i)*580+30*sin(t*4+i),y=-80+v*(900+300*rnd(i*3));if(y<1900)at(x,y,sin(t*3+i)*.6,.9,()=>{g.scale(1,cos(t*6+i)*.8+.2);shp(rr(-70,-36,140,72,6),'#6CBF7A',7);shp(circ(0,0,22),'#A9E2AF',5);txt('$',0,2,34,{c:'#1d5e3a'})})}
 if(hd<0){if(nm<0)tag('A NEW YORK MILLIONAIRE','',540,225,u-.08,{sz:66});else tag('WILLIAM BARBOUR','NEW YORK THREAD MAKER',540,225,nm+.02,{sz:68})}
 else{const q=back(hd/.28,1.4);alpha(clamp(hd/.1),()=>rays(540,430,t,16,'#BFD0FF',.16,900));glow(540,440,560,'#FFC45A',.35*clamp(hd/.2));ticket(lerp(600,540,q),lerp(860,452,q),lerp(.25,1.08,q),lerp(.7,.04,q)+.02*sin(t*3),{sh:1});slam('#35,365 TOO?!',540,190,130,hd-.16,{c:GOLD,r:-.03})}}
const o0=(()=>{const S=[-84,34],c=[-1,1].map(b=>ik(S[0],S[1],-150,-70,104,104,b)),q=c[0],hx=q.h[0]+cos(q.ang)*17,hy=q.h[1]+sin(q.ang)*17;return[hx+cos(-1.75)*26,hy+sin(-1.75)*26]})();
function walkFeetL(ph,st,l){return walkFeet(ph,st,l).map(f=>[-f[0],f[1],-f[2]])}
function cane(t){line([[0,-6],[14,232]],INK,24);line([[0,-6],[14,232]],'#7a3a1a',11);shp(circ(0,-22,20),GOLD,7)}
// ================= 6 REVELACION
function cork(){fillR(-600,-600,2400,3900,'#6b3f5e');for(let i=0;i<900;i++){g.fillStyle=i%2?'rgba(40,14,60,.35)':'rgba(255,190,150,.13)';g.fillRect(rnd(i)*2300-550,rnd(i*1.7)*3000-500,8+rnd(i*3)*14,5+rnd(i*5)*6)}}
function photo(x,y,r,s,fn,cap){at(x,y,r,s,()=>{shp(rr(-164,-184,340,400,6),'rgba(8,4,34,.45)',0);shp(rr(-170,-196,340,400,6),'#F4ECD8',8);clip(rr(-146,-172,292,300,4),()=>{fillR(-150,-180,300,320,lg(0,-170,0,130,'#4a3a9e','#a0588f'));fn()});shp(rr(-146,-172,292,300,4),null,7);txt(cap,0,166,36,{f:'Elite',c:'#1A1918'});shp(circ(0,-190,16),RED,7);g.fillStyle='#ffb0a0';g.beginPath();g.arc(-5,-195,5,0,TAU);g.fill()})}
function string(a,b,u,t){if(u<=0)return;const e=eIO(u),x=lerp(a[0],b[0],e),y=lerp(a[1],b[1],e),m=[(a[0]+x)/2,(a[1]+y)/2+40*(1-e)+10+3*sin(t*6)];for(const[c,w]of[['#17113f',15],['#E8432E',7]]){g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...m,x,y);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()}}
function s6(t){const u=t-T.susp,d=t-T.deed; // tablero y luego acercamiento continuo a la escritura
 const cA={x:540,y:745,s:1.1},c1={x:540,y:1640,s:1.02},ct={x:540,y:1420,s:1.4},c2={x:560,y:1610,s:1.42},c3={x:544,y:1850,s:1.6};
 const mixc=(a,b,q)=>({x:lerp(a.x,b.x,q),y:lerp(a.y,b.y,q),s:lerp(a.s,b.s,q)});
 let c=mixc({x:540,y:705,s:1.3},cA,eOut(u/.5));c.s+=.05*smooth(u/1.4);if(d>0)c=mixc(c,c1,eIO(d/.5));if(t>T.deedw-.25)c=mixc(c,ct,eIO((t-T.deedw+.25)/.5));if(t>T.trans+.2)c=mixc(c,c2,eIO((t-T.trans-.2)/.6));if(t>T.date-.3)c=mixc(c,c3,eIO((t-T.date+.3)/.45));c.s*=1+.05*smooth((t-T.date)/1.3)+.02*sin(t*1.3);
 const sway=.09*sin(t*1.9),k=shake(t,d>1?T.date+.1:T.deed+.42,d>1?16:24,.35),dz=inv(T.deed+.18,T.deed+.42,t);
 g.save();g.translate(W/2+k[0],860+k[1]);g.rotate(.014*sin(t*.9)-.012);g.scale(c.s,c.s);g.translate(-c.x,-c.y);cork();
 const papel=()=>{at(540,1720,0,1,()=>{g.save();g.globalAlpha=.5*dz;g.fillStyle='#0a0530';g.fillRect(-372,-476,760,1000);g.restore()});alpha(clamp(dz/.35),()=>deed(540,lerp(1950,1700,eOut(dz)),lerp(1.55,1,eIn(dz)),lerp(.16,-.012,dz)))};if(dz>=1)papel();
 if(dz>=1)for(const x of[250,830])at(x,1216,.1,1,()=>{shp(circ(0,0,17),'#37B7A5',7)});
 photo(230,640,-.06,1,()=>person(PEIRCE,0,70,.86,t,{ex:'worry',lx:6*sin(t*2)}),'J. PEIRCE');photo(850,640,.05,1,()=>person(BARB,0,92,.78,t,{ex:'sly',lx:-9}),'W. BARBOUR');photo(540,985,.02,.86,()=>{mansion(0,128,.29,t,{lit:1,bulbs:0})},'THE MANSION');
 string([230,452],[850,452],(u-.1)/.28,t);string([850,452],[540,824],(u-.34)/.26,t);string([540,824],[230,452],(u-.56)/.26,t);if(dz>0&&dz<1)papel();
 const mark=(q,x,y,w,h)=>{if(q>0){g.save();g.globalCompositeOperation='multiply';g.fillStyle='#FFD23F';g.translate(540,1700);g.rotate(-.012);g.beginPath();g.roundRect(x,y,lerp(0,w,eIO(q)),h,8);g.fill();g.restore()}};
 mark(inv(T.deedw+.02,T.deedw+.35,t),-282,-418,564,80);mark(inv(T.trans+.5,T.trans+.85,t),-306,-170,370,64);mark(inv(T.to+.1,T.to+.5,t),-306,-34,500,64);
 const ci=inv(T.date+.02,T.date+.42,t);if(ci>0){at(540,1700,-.012,1,()=>{for(const[cc,w]of[['rgba(23,17,63,.35)',15],['#D6281E',11]]){g.beginPath();for(let i=0;i<=60*ci;i++){const a=-2.4+i/60*TAU*1.12,r=1+.03*sin(i*.3);const X=cos(a)*306*r,Y=143+sin(a)*55*r;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.strokeStyle=cc;g.lineWidth=w;g.lineCap='round';g.stroke()}})}
 g.restore();
 const on=u<.05?0:u<.11?1:u<.16?.25:1;g.save();g.globalCompositeOperation='multiply';const X=540+260*sway*(1-clamp(d))*3+60*sin(t*1.7)*clamp(d),Y=lerp(860,800,clamp(d));g.fillStyle=rg(X,Y,1250,[0,on?'#fff6dc':'#2a2160'],[.38,on?'#d8b8c8':'#1c1550'],[.75,'#4a3a86'],[1,'#1c1550']);g.fillRect(0,0,W,H);g.restore();if(on)glow(X,Y-300,800,'#FFC45A',.16);
 for(let i=0;i<24;i++){const x=X-400+800*rnd(i)+30*sin(t+i),y=(rnd(i*3)*1500+t*22*(1+rnd(i)))%1500;g.fillStyle=`rgba(255,236,190,${.18+.2*rnd(i*5)})`;g.beginPath();g.arc(x,y,2+3*rnd(i*7),0,TAU);g.fill()}
 if(d<0)slam('SHADY...',540,205,150,u-.55,{r:-.03});
 if(u<1.6){const q=clamp((u-.45)/1.1),x=lerp(1350,-420,smooth(q)),y=lerp(1250,820,q)-160*sin(q*PI);if(q>0&&q<1)at(x,y,-.5,1,()=>{line([[0,150],[0,400]],INK,64);line([[0,170],[0,392]],'#7a3a1a',42);shp(circ(0,0,150),'rgba(190,225,255,.2)',34);g.strokeStyle='#E9B44C';g.lineWidth=18;g.stroke(circ(0,0,150));line([[-86,-60],[-40,-104]],'rgba(255,255,255,.8)',14)})}
 if(d>.5)at(540,1590,0,back((d-.5)/.25),()=>{const s='RE-CREATION · SOURCE: SIOUX CITY PUBLIC MUSEUM',w=tw(s,31,{f:'Elite'})+50;shp(rr(-w/2,-30,w,60,10),'rgba(20,10,60,.85)',5);txt(s,0,2,31,{f:'Elite',c:'#F4ECD8'})});
 if(t<T.date)tag('DEED DRAWN UP','COMPLETED TRANSFER NOT PROVEN',540,215,d-.6,{sz:62})}
// linea de tiempo
function rubber(a,b,x,y,r,u){if(u<=0)return;const k=u<.12?lerp(3.4,.94,eIn(u/.12)):lerp(.94,1,elast((u-.12)/.4));alpha(inv(0,.05,u),()=>at(x,y,r,k,()=>{shp(rr(-470,-205,940,410,34),'rgba(255,240,225,.92)',0);g.strokeStyle='#D6281E';g.lineWidth=26;g.stroke(rr(-452,-187,904,374,24));g.lineWidth=8;g.stroke(rr(-420,-157,840,314,12));txt(a,0,-68,114,{c:'#D6281E',sp:-2});txt(b,0,72,150,{c:'#D6281E',sp:4});g.save();g.globalCompositeOperation='source-atop';for(let i=0;i<150;i++){g.fillStyle='rgba(255,240,225,.75)';g.fillRect(rnd(i)*900-450,rnd(i*3)*370-185,3+12*rnd(i*5),2+3*rnd(i*7))}g.restore()}))}
function s6c(t){const u=t-T.seven,b=t-T.before,r=t-T.raf,k1=shake(t,T.seven+.12,24,.4),k2=shake(t,T.before+.12,50,.6);setCam({z:.02+.06*smooth(u/2.4)+.05*eOut(b/.3),sx:k1[0]+k2[0],sy:k1[1]+k2[1],r:b>.1?.014*Math.exp(-(b-.1)*6)*sin(b*50):0});
 layer(6,()=>{fillR(-400,-400,W+800,H+800,b>.12?lg(0,0,0,H,'#3a0a3e','#8a1c3e','#2a0a44'):lg(0,0,0,H,'#120c48','#2a1f78','#1a1258'));alpha(b>.12?.22:.1,()=>rays(540,900,t,20,b>.12?'#FF5A4A':'#7F6BFF',1))});
 if(b>.1)speed(t,540,900,18,'#FFD9C8',.16);
 layer(2.4,()=>{const L=[236,1060],R=[844,1060],prog=inv(.08,.72,u)*7;
  line([[L[0]-120,1292],[R[0]+120,1292]],INK,26);line([[L[0]-120,1292],[lerp(L[0]-120,R[0]+120,eIO(u/.6)),1292]],b>.12?'#FF5A4A':GOLD,14);for(let i=0;i<8;i++){const X=lerp(L[0],R[0],i/7);line([[X,1274],[X,1310]],CREAM,i%7?5:12)}
  for(let i=0;i<7;i++){const x0=lerp(L[0],R[0],i/7),x1=lerp(L[0],R[0],(i+1)/7),q=clamp(prog-i);if(q<=0)continue;for(const[c,w]of[[INK,22],[b>.12?'#FF5A4A':GOLD,11]]){g.beginPath();for(let j=0;j<=16*q;j++){const v=j/16;const X=lerp(x0,x1,v),Y=850-90*sin(PI*v);j?g.lineTo(X,Y):g.moveTo(X,Y)}g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()}if(q>=.5){const m=(x0+x1)/2;at(m,716,0,back((q-.5)/.5),()=>{shp(circ(0,0,34),b>.12?RED:'#37B7A5',7);txt(String(i+1),0,3,40,{c:CREAM})})}}
  calpage(L[0],L[1],1.3*back(u/.2,1.3),'17',{r:-.04});if(u>.3)calpage(R[0],R[1],1.3*back((u-.3)/.22,1.3),'24',{r:.04,c:'#2E8B57'});
  const pl=(x,a,c,v,p=1)=>at(x,1390,0,back(v/.2)*p,()=>{shp(rr(-204,-62,408,130,12),c,9);txt('DEC '+(x<540?17:24)+', 1900',0,-24,46,{f:'Elite',c:'#FFE9C8'});txt(a,0,32,41,{c:CREAM})});
  pl(L[0],'DEED DRAWN UP',RED,u-.12);pl(R[0],'RAFFLE','#2E8B57',u-.42,r>0?1+.16*sin(clamp(r/.25)*PI):1)});
 if(b<0)slam('SEVEN DAYS...',540,300,132,u,{r:-.03,c:CREAM});
 rubber('SEVEN DAYS','BEFORE',540,430,-.07,b);if(b>.1)burst(t,T.before+.11,46,540,430,{v:1500,gr:1200,sz:13,c:['#D6281E','#FF6A55'],spread:TAU,life:.7,seed:40});
 for(const[q,m]of[[b,.7]])if(q>.1&&q<.2)fillR(0,0,W,H,`rgba(255,240,210,${m*(1-(q-.1)/.1)})`)}
// deuda
function s6d(t){const u=t-T.owed,o=t-T.owedW,k=shake(t,T.owedW+.1,22,.4);setCam({z:.04+.16*smooth(u/1.8),x:lerp(-20,20,u/2),y:-20,sx:k[0],sy:k[1]});room(t,{c1:'#2a2168',c2:'#322878',lamp:0});cold(.35);
 layer(2.6,()=>glow(540,620,720,'#FFC45A',.45));
 layer(2.2,()=>{shadow(250,1440,170,30,.5);shadow(830,1440,190,30,.5);
  person({...PEIRCE,rim:'rgba(255,214,140,.5)'},244,1430-440*1.14,1.14,t,{legs:{},ex:exm('worry','sad',o/.2),lx:8,ly:-7,turn:.35,tilt:.03*sin(t*12),hy:2*sin(t*26),armL:{x:-118,y:206,pose:'relax',bend:.5},armR:{x:62,y:lerp(180,60,smooth(u/.3))+4*sin(t*18),pose:'relax',bend:-.99}});
  for(let i=0;i<4;i++){const v=(u*1.4+i/4)%1;at(244+(i%2?1:-1)*(98+30*v),1430-440*1.14-180+190*v,0,1,()=>shp('M0-20C14 0 16 12 0 18C-16 12-14 0 0-20Z','#8FD3FF',5))}
  person({...BARB,rim:'rgba(255,214,140,.5)'},836,1430-440*1.18,1.18,t,{legs:{},ex:exm('smug','sly',o/.2),lx:-11,ly:-4,turn:-.6,tilt:-.03+.03*sin(t*3),armL:{x:lerp(-112,-132,smooth(u/.35)),y:lerp(206,30,back(u/.35)),pose:'point',sw:[[-112,206],[-132,30],u/.35],abs:lerp(1.6,-2.2,smooth(u/.35))},armR:{x:120,y:196,pose:'fist',bend:-1,hd:26,held:()=>cane(t)}});
  // pagare gigante unido con hilo a los dos
  const d=back((u-.02)/.28,1.2),y=lerp(-420,506,d);
  at(540,y,-.03+.02*sin(t*3),1.0,()=>{g.save();g.globalAlpha*=.45;g.fillStyle='#0a0530';g.fillRect(-196,-196,412,420);g.restore();paper(400,410,9);txt('I.O.U.',0,-122,110,{f:'Rye',c:'#1A1918'});line([[-160,-52],[160,-52]],'#6a4a22',4);txt('John Peirce',0,-8,50,{f:'Elite',c:'#1A1918'});txt('owes',0,38,34,{f:'Elite',c:'#6a5a48'});txt('Wm. Barbour',0,84,50,{f:'Elite',c:'#1A1918'});txt('Peirce',80,150,60,{f:'Script',c:'#2a2a6a'});shp(circ(0,-196,16),RED,7);
   if(o>-.02){const q=o+.02,z=q<.12?lerp(3,.95,eIn(q/.12)):lerp(.95,1,elast((q-.12)/.4));at(14,44,-.22,z,()=>{shp(rr(-190,-72,380,144,14),'rgba(255,240,225,.8)',0);g.strokeStyle='#D6281E';g.lineWidth=15;g.stroke(rr(-182,-64,364,128,12));txt('DEBT',0,4,122,{c:'#D6281E',sp:4})})}})});
 layer(2.2,()=>{string([352,1010],[396,690],(u-.2)/.22,t);string([684,905],[668,690],(u-.34)/.2,t);if(u>.2)shp(circ(352,1010,15),RED,6)});
 tag('ALLEGEDLY REPAID IN RAFFLE TICKETS','',540,205,u-.35,{sz:42,r:.012})}
// Bills se queda afuera
function s7a(t){const u=t-T.end,n=t-T.never;setCam({z:.05+.2*smooth(u/1.5),y:-10,x:14*sin(u*2)});exterior(t,{ms:.98,my:1150,lit:1-.92*inv(T.never,T.never+.5,t),bulbs:1-inv(T.never+.1,T.never+.6,t),sky:['#070a34','#152068','#2c4aa0','#6a86c8']});cold(.45);
 layer(2,()=>{shadow(540,1470,210,34,.5);const s=eIO(n/.3);
  person({...BERT,rim:'rgba(150,180,255,.6)'},540,1462-440*1.18,1.18,t,{legs:{},ex:exm('conf','sad',n/.2),lx:4*sin(t*2),ly:4,tilt:.06*sin(t*2)-.05*s,hy:14*s+3*sin(t*24)*s,sq:1-.03*s,armL:{x:-118,y:216,pose:'open',bend:.5,abs:1.7},armR:{x:118,y:216,pose:'open',bend:-.5,abs:1.44}});
  const h=eOut(u/.9)*24+4;at(540,1462-440*1.18-104*1.18+16*s-104*1.18,0,1.18,()=>shp(`M-60 12Q-58 ${-h} 0 ${-h-8}Q58 ${-h} 60 12Q34 22 12 12Q-8 20-26 12Q-46 22-60 12Z`,'#F6F9FF',7))});
 layer(1.25,()=>snow(t,30,{sp:300,sz:14,seed:150,a:.8,wind:90}));slam('NO HOUSE.',540,235,168,n-.02,{r:-.03,c:'#FF6A55',sh:'#5a0a20'})}
// ================= 7 FINAL (enlaza con el cuadro 0)
function s7(t){const u=t-T.so,G=t-T.give,X=t-T.scam,lp=inv(END-.42,END,t),e=eIO(lp);
 setCam({z:lerp(.12+.12*smooth(u/4),0,e),y:lerp(-20,-60,e),x:16*sin(u*.9)*(1-e),r:.006*sin(t)*(1-e)});
 const off=inv(T.scam+.1,END-.45,t);exterior(t,{lit:1-smooth(off),bulbs:1-smooth(off),red:X>0?.55*(1-e)*clamp(X/.15):0,snowN:110});
 if(X>0)fillR(0,0,W,H,`rgba(60,4,40,${.30*clamp(X/.2)*(1-e)})`);fillR(0,0,W,H,`rgba(10,5,48,${.30+.12*e})`);
 layer(1.9,()=>{for(let i=0;i<7;i++){const x=((i*260+t*50)%1900)-400;g.fillStyle=rg(x,1560,380,[0,'rgba(170,160,240,.22)'],[1,'rgba(170,160,240,0)']);g.globalAlpha=1-e;g.fillRect(x-380,1180,760,760)}});
 // el boleto flota desde la puerta hacia la camara; al final gira y es la moneda del comienzo
 const fl=eOut(u/1.5),x=540+lerp(150*sin(u*3.2),8*sin(t*1.7),fl)*(1-e),y=lerp(1150,830,fl)+16*sin(t*2.1)*(1-e),tilt=lerp(.5*sin(u*4),-.07+.05*sin(t*1.4),fl),sc=lerp(.16,1.5,fl)*(1+.06*smooth((u-1.5)/3)),pul=1+.05*max(sin(clamp(G/.25)*PI),sin(clamp(X/.25)*PI));
 glow(540,830,820,X>0?'#FF5A4A':G>0?'#6CFFB0':'#FFC45A',.42*(1-e));alpha(e,()=>{rays(540,830,0,14,'#FFD98A',.35*.5);speed(0,540,830,22,'#FFF3CF',.28)});
 if(lp<.5){const f=eIn(lp/.5)*PI/2;ticket(x,lerp(y,830,lp*2),sc*pul,tilt*(1-lp*2),{flip:f+(1-fl)*1.1*sin(u*5),sh:lp<=0,stamp:lp>0?0:.8*back((u-1.3)/.22)})}
 else{const q=eOut((lp-.5)/.5);coin(540,830,2.02*lerp(.8,1,q),lerp(-PI/2,0,q),.12*q,{gl:.42});for(let i=0;i<9;i++){const p=i*1.7,r=330+90*sin(i*3);star4(540+cos(p)*r,830+sin(p)*r*.9,16+12*sin(i*2),q,'#fff')}}
 if(lp<=0){if(G<0)tag('SETTLED PRIVATELY · JANUARY 1901','NO COURT EVER RULED ON IT',540,235,u-.3,{sz:44});slam('GIVEAWAY',540,235,158,G,{r:-.035,c:'#8CF0B4'});slam('OR SCAM?',540,412,186,X,{r:.03,c:'#FF6A55',sh:'#5a0a20'})}}
// ================= montaje
const SC=[['s1',0,s1],['s2',T.s2,s2,'coin'],['s2b',T.press,s2b,'whipU'],['s3a',T.booth,s3a,'ticket'],['s3b',T.dream,s3b,'whipU'],['s4a',T.draw,s4a,'whip'],['s4b',T.bert,s4b,'whip'],['s4c',T.win,s4c,'flash'],['s5a',T.scr,s5a,'cut'],['s5b',T.days,s5b,'whip'],['s5c',T.barb,s5c,'whip'],['s6',T.susp,s6,'dark'],['s6c',T.seven,s6c,'zoom'],['s6d',T.owed,s6d,'whip'],['s7a',T.end,s7a,'whip'],['s7',T.so,s7,'dark']];
const TD=.15;
function sceneAt(t){let i=SC.length-1;while(i&&t<SC[i][1])i--;return i}
function base(t){t=clamp(t,0,END);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 const i=sceneAt(t),nx=SC[i+1];let tr=null,T0,A,B;
 if(nx&&t>nx[1]-TD&&/whip|zoom|ticket|coin/.test(nx[3])){tr=nx[3];T0=nx[1];A=SC[i];B=nx}else if(i&&t<SC[i][1]+TD&&/whip|zoom|ticket|coin/.test(SC[i][3])){tr=SC[i][3];T0=SC[i][1];A=SC[i-1];B=SC[i]}
 if(!tr){SC[i][2](t);const q=(t-SC[i][1]);if(i&&SC[i][3]==='flash'&&q<.12)fillR(0,0,W,H,`rgba(255,240,200,${1-q/.12})`);if(i&&SC[i][3]==='dark'&&q<.18)fillR(0,0,W,H,`rgba(8,4,34,${1-q/.18})`);if(nx&&nx[3]==='dark'&&nx[1]-t<.1)fillR(0,0,W,H,`rgba(8,4,34,${1-(nx[1]-t)/.1})`);return}
 const u=(t-T0+TD)/(2*TD),e=eIO(u),box=(dx,dy,s,fn)=>{g.save();g.translate(W/2+dx,H/2+dy);g.scale(s,s);g.translate(-W/2,-H/2);g.beginPath();g.rect(0,0,W,H);g.clip();fn();g.restore()};
 const a=()=>A[2](min(t,T0-.001)),b=()=>B[2](max(t,T0));
 if(tr==='whip'){if(e<1)box(-W*e,0,1,a);if(e>0)box(W*(1-e),0,1,b)}
 else if(tr==='whipU'){if(e<1)box(0,-H*e,1,a);if(e>0)box(0,H*(1-e),1,b)}
 else if(tr==='zoom'){u<.5?box(0,0,1+1.6*eIn(u*2),a):box(0,0,1.5-.5*eOut(u*2-1),b);fillR(0,0,W,H,`rgba(255,240,210,${.8*(1-abs(u-.5)*2)})`)}
 else if(tr==='ticket'){u<.5?a():b();const q=eIO(u);ticket(lerp(-1700,2780,q),960,7.4,.18,{num:'00001'})}
 else if(tr==='coin'){u<.5?a():b();const q=eIO(u);coin(lerp(-1500,2580,q),960,6.4,lerp(-.9,.9,q),0)}}
const POST=t=>{const i=SC[sceneAt(t)][0];return i==='s5a'?{bloom:.12,vig:.8}:i==='s6'?{bloom:.18,vig:.75}:i==='s6d'?{bloom:.22,vig:.7}:i==='s4c'?{bloom:.34,vig:.12}:i==='s7'?{bloom:lerp(.3,.32,inv(END-.42,END,t)),vig:lerp(.5,.45,inv(END-.42,END,t))}:i==='s1'?{bloom:.32,vig:.45}:{bloom:.26,vig:.45}};
// ventanas de motion blur (obturador ~180 grados, 5 submuestras)
const BL=[[0,HIT+.12]];SC.forEach(s=>{if(/whip|zoom|ticket|coin/.test(s[3]||''))BL.push([s[1]-TD,s[1]+TD])});BL.push([T.broke,T.broke+.3],[T.plan,T.plan+.3],[T.one-.1,T.one+.2],[T.held,T.held+.25]);BL.push([T.scr,T.scr+.42],[END-.42,END]);[T.seven,T.before,T.owedW].forEach(x=>BL.push([x,x+.18]));
const acc=document.createElement('canvas');acc.width=W;acc.height=H;const ag=acc.getContext('2d');
function draw(t,o={}){const c0=C.getContext('2d');g=c0;const bl=!o.fast&&BL.some(([a,b])=>t>=a&&t<b);
 if(bl){const n=t>END-.43||t<HIT+.12?6:SC.some(s=>/whip|zoom|ticket|coin/.test(s[3]||'')&&abs(t-s[1])<TD)?16:6,sh=.5/60;for(let i=0;i<n;i++){base(t+(i/n)*sh*1.6);ag.globalAlpha=1/(i+1);ag.drawImage(C,0,0)}g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(acc,0,0)}else base(t);
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';post(t,POST(t));if(o.cap!==0)captions(t)}
