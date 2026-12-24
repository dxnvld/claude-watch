// ================= decorados compartidos
function tag(a,b,x,y,u,o={}){if(u<=0)return;const k=back(u/.22,1.6),sz=o.sz||54,w=max(tw(a,sz),b?tw(b,30,{f:'Elite'}):0)+70,h=b?130:92;at(x,y,o.r??-.025,k,()=>{shp(rr(-w/2+8,-h/2+12,w,h,12),'rgba(8,4,34,.5)',0);shp(rr(-w/2,-h/2,w,h,12),'#F4ECD8',8);fillR(-w/2+4,-h/2+4,14,h-8,RED);txt(a,6,b?-22:3,sz,{c:'#1A1918'});if(b)txt(b,6,32,30,{f:'Elite',c:'#5a4634'})})}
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
 layer(2.2,()=>snow(t,snowN,{sp:110,sz:5}));if(o.mid)o.mid();
 layer(1.25,()=>snow(t,26,{sp:260,sz:13,seed:50,a:.75,wind:70}))}
function room(t,o={}){const{dark=0}=o;layer(5,()=>{wallpaper(o.c1||'#5b2a78',o.c2||'#672f86');
  // ventana con nieve
  at(890,560,0,1,()=>{shp(rr(-130,-230,260,460,130),'#F3DCE8',9);clip(rr(-108,-208,216,416,108),()=>{fillR(-120,-220,240,440,lg(0,-200,0,200,'#1b1658','#5a3aa8'));g.translate(-890,-560);snow(t,60,{x0:760,x1:1020,y0:340,y1:780,sp:80,sz:6});g.translate(890,560)});shp(rr(-108,-208,216,416,108),null,8);line([[0,-208],[0,208]],INK,8);line([[-108,20],[108,20]],INK,8);shp(rr(-150,214,300,30,6),'#F3DCE8',8)});
  // cuadro de la mansion
  at(190,560,-.015+.008*sin(t*1.5),1,()=>{shp(rr(-150,-160,300,320,8),'#D99A2B',9);shp(rr(-122,-132,244,264,4),'#241b66',7);clip(rr(-122,-132,244,264,4),()=>{mansion(0,118,.25,t,{lit:1,bulbs:0});fillR(-130,112,260,40,'#cdd3ff')});shp(rr(-122,-132,244,264,4),null,7)})});
 layer(3.6,()=>{fillR(-500,1180,2100,900,'#3b1d55');fillR(-500,1150,2100,40,'#8a4a6e');line([[-500,1150],[1600,1150]],INK,8);line([[-500,1190],[1600,1190]],INK,8);for(let i=0;i<14;i++)line([[-500+i*170,1190],[-900+i*230,1920]],'rgba(20,8,50,.5)',5);at(540,1390,0,1,()=>{const r=circ(0,0,520,130);shp(r,'#A8324F',8);g.strokeStyle='#E9B44C';g.lineWidth=8;g.stroke(circ(0,0,470,108))})});
 if(o.lamp!==0)layer(3,()=>lamp(o.lx??540,130,1.05,t));
 if(dark)fillR(-300,-300,W+600,H+600,`rgba(14,6,52,${dark})`)}
const walls=(t)=>{};
// ================= 1 GANCHO
const HIT=1.18;
function s1(t){const hit=t-HIT,z=lerp(.0,.55,smooth(t/1.1)),z2=hit>0?lerp(.55,-.12,eOut(hit/.7))+.05*smooth((hit-.7)/2.2)+.13*eOut((t-WT(/^MANSION\?$/))/.18):z,k=shake(t,HIT,34,.55),k2=shake(t,HIT+.62,16,.35);
 setCam({z:z2,y:lerp(-60,0,smooth(t/1.4)),sx:k[0]+k2[0],sy:k[1]+k2[1],r:.012*nz(t*.8)});
 exterior(t,{lit:1,seq:hit,bulbs:1,mid:()=>{}});
 // moneda: gira frente a camara y cae clavandose en la nieve
 const a=t*9.2,fall=inv(.72,HIT,t),cx=lerp(540,540,fall),bob=22*sin(t*5),big=lerp(2.02,1.86,t/.7);
 if(t<HIT){fillR(0,0,W,H,`rgba(10,5,48,${.42*(1-fall)})`);alpha((1-fall)*.5,()=>rays(540,830,t,14,'#FFD25A',.35));speed(t,540,830,22,'#FFF1C9',.28*(1-fall))}
 if(hit<0){const y=lerp(830+bob,1590,eIn(fall)),s=lerp(big,.62,eIn(fall));coin(cx,y,s,a,lerp(.12,.0,fall),{gl:.5});for(let i=0;i<9;i++){const q=t*3+i*1.7,r=330+90*sin(i*3+t*6);star4(cx+cos(q)*r,y+sin(q)*r*.9,16+12*sin(t*20+i*2),(1-fall))}}
 else{const w=.22*Math.exp(-hit*5)*sin(hit*38);layer(1.7,()=>{shadow(540,1640,190,34,.5);at(540,1650,w+.1,1,()=>coin(0,-86,.6,.38,0,{gl:.35}));shp('M330 1668Q420 1606 540 1616Q660 1606 760 1668Q800 1720 540 1716Q280 1720 330 1668Z','#EDF1FF',0)});
  const R=eOut(hit/.6)*1100;alpha(1-hit/.6,()=>{g.strokeStyle='#FFF6DF';g.lineWidth=lerp(46,2,clamp(hit/.6));g.beginPath();g.ellipse(540,1640,R,R*.24,0,0,TAU);g.stroke()});
  burst(t,HIT,70,540,1650,{v:1500,gr:2100,sz:20,c:['#FFFFFF','#DDE4FF','#BFC8FF'],spread:2.5,life:1.1});burst(t,HIT,26,540,1640,{v:1100,gr:1500,sz:9,c:[GOLD,'#FF8A5B'],spread:2.8,life:.8,seed:90});
  if(hit<.1)fillR(0,0,W,H,`rgba(255,238,190,${.75*(1-hit/.1)})`)}
 slam('A MANSION',540,205,134,t-HIT-.06,{r:-.035});slam('FOR $1?!',540,372,196,t-HIT-.6,{r:.02,c:GOLD})}
function star4(x,y,r,a=1,c='#FFF6D0'){if(r<=1||a<=0)return;g.save();g.globalAlpha*=a;g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const q=i*PI/4,k=i%2?r*.18:r;g.lineTo(x+cos(q)*k,y+sin(q)*k)}g.fill();g.restore()}
// ================= 2 EMPRESARIO EN QUIEBRA
function billRain(t,t0,t1){const u=inv(t0,t1,t);const top=lerp(1420,905,eOut(u)*.55+u*.45);
 for(let i=0;i<70;i++){const row=Math.floor(i/10),x=130+(i%10)*92+40*(rnd(i)-.5)+(row%2)*30,yR=1420-row*78+26*rnd(i*3),tl=t0+(t1-t0)*(i/70),v=t-tl;if(v<-.32)continue;const f=clamp((v+.32)/.32),y=lerp(-160,yR,eIn(f)),x2=x+(1-f)*120*sin(i*2+t*9);bill(x2,y,1.02,(rnd(i*7)-.5)*1.1+(1-f)*sin(t*12+i),i)}
 return top}
function s2(t){const lose=inv(T.fort+.1,T.fort+.5,t),q=t-T.s2,B=T.bills,I=T.idea;
 const k=shake(t,I+.05,20,.4),push=t<T.fort?.18*smooth(q/1.3):t<B?lerp(.18,.42,eIO((t-T.fort)/.5)):t<I?lerp(.42,.02,eIO((t-B)/.5))+.2*smooth((t-B-.5)/2.2):lerp(.22,.05,eOut((t-I)/.5))+.14*smooth((t-I-.4)/1);
 setCam({z:push,x:-30+20*q,y:t<B?-20:t<I?-60:-40,sx:k[0],sy:k[1],r:.01*sin(t)});
 const dark=t<I?.40*lose:.4*(1-eOut((t-I)/.2));
 room(t,{dark:0,lx:860});
 const blast=t-(I+.08);
 layer(2.1,()=>{shadow(540,1385,230,44,.5);
  let ex,A,Bm,tilt=0,sq=1,hy=0,turn=0,lx=0,ly=0;
  if(t<T.fort){const u=back(q/.35);ex='smug';A={x:-46,y:lerp(222,96,u),pose:'fist',bend:-1,rot:-.3};Bm={x:lerp(112,196,u),y:lerp(222,-20,u),pose:'open',abs:lerp(1.4,-.75,clamp(u))+.14*sin(t*9)};tilt=.05*sin(t*5);turn=.5;hy=-4*abs(sin(t*5))}
  else if(t<B){const u=eIO((t-T.fort-.02)/.34),w=.5*sin(t*16)*inv(T.fort+.4,T.fort+.55,t);ex=exm('smug','worry',(t-T.fort)/.3);const px=lerp(78,132,eOut((t-T.fort-.4)/.25));A={x:-(t<T.fort+.4?lerp(46,78,u):px),y:lerp(96,216,u)+4*w,pose:u<.5?'fist':'pinch',bend:1,abs:lerp(-.49,1.75,u)};Bm={x:t<T.fort+.4?lerp(196,78,u):px,y:lerp(-20,216,u)-4*w,pose:u<.5?'open':'pinch',sw:t<T.fort+.4?[[196,-20],[78,216],u]:null,abs:lerp(-.75+.14*sin(T.fort*9),1.39,u)};ly=6*u;hy=8*u}
  else if(t<I){ex=exm('worry','sad',(t-B-.3)/.6);ex={...ex,mw:ex.mw+4*sin(t*20)*.5};A={x:-120,y:224,pose:'relax',bend:.5};Bm={x:120,y:224,pose:'relax',bend:-.5};const u=(t-B);lx=10*sin(u*4.4);ly=clamp(u*3)*-8+8;hy=6+3*sin(t*22)*.4;sq=1-.03*abs(sin(u*11))}
  else{const u=back((t-I)/.34);ex='idea';ly=-7;A={x:-120,y:lerp(224,120,u),pose:'fist',bend:1};Bm={x:lerp(120,150,u),y:lerp(224,-78,u),pose:'point',sw:[[120,224],[150,-78],(t-I)/.34],abs:lerp(1.4,-1.28,clamp(u))};hy=-12*u;sq=1+.05*sin(clamp((t-I)/.35)*PI)}
  person(PEIRCE,540,780,1.42,t,{ex,armL:A,armR:Bm,tilt,hy,turn,lx,ly,sq,legs:{},under:t>T.fort+.4&&t<I+.1?()=>pockets(t,eOut((t-T.fort-.4)/.25)*(1-.4*eIO((t-B)/.2))*(1-eIn((t-I)/.1))):null})});
 if(dark>0)fillR(0,0,W,H,`rgba(14,6,52,${dark})`);
 // polilla y monedas que se van
 if(t>T.fort+.45&&t<B+.1){const u=(t-T.fort-.45);layer(1.9,()=>{moth(730+120*u+40*sin(u*9),1060-430*u-40*sin(u*14),1.2,t);for(let i=0;i<4;i++){const v=u-.08*i;if(v>0)minicoin(320-260*v*(1+.3*i),min(1440,1080+1500*v*v),1,v*14+i)}})}
 if(t>B-.05&&t<I+.75)layer(1.75,()=>{if(blast<0)billRain(t,B+.02,I-.35);else for(let i=0;i<64;i++){const a=-PI/2+(rnd(i)-.5)*3.6,v=1500+1500*rnd(i*3),x=130+(i%10)*92,y=1420-Math.floor(i/10)*78;bill(x+cos(a)*v*blast,y+sin(a)*v*blast+1400*blast*blast,1.02,rnd(i)*3+blast*14*(rnd(i*5)-.5),i)}});
 if(t>I){const u=t-I;layer(2.1,()=>{bulbIdea(540,300,.92,t,u)});if(u<.12)fillR(0,0,W,H,`rgba(255,226,130,${.6*(1-u/.12)})`)}
 if(t<T.bills-.02)tag('JOHN PEIRCE','SIOUX CITY, IOWA · 1900',540,250+lerp(0,-420,eIn((t-T.bills+.25)/.22)),q-.22);
 else if(t<I-.05)slam('21 ROOMS',540,235,120,min(t-B-.1,9)*(t>I-.2?1:1),{c:CREAM,r:-.03})}
function pockets(t,u){for(const s of[-1,1]){const w=5*sin(t*15+s),X=v=>s*v,tx=lerp(66,176,u),ty=lerp(262,334,u);shp(`M${X(34)} 236L${X(88)} 236Q${X(tx+10)} ${ty-40} ${X(tx+14)} ${ty+w}Q${X(tx-14)} ${ty+30} ${X(tx-44)} ${ty+16+w}Q${X(42)} 288 ${X(34)} 236Z`,CREAM,7);line([[X(66),262],[X(tx-16),ty-4+w]],'rgba(26,25,60,.3)',5)}}
function moth(x,y,s,t){at(x,y,.2*sin(t*6),s,()=>{const f=abs(sin(t*30));for(const q of[-1,1]){g.save();g.scale(q*(.35+.65*f),1);shp('M0 0C20-50 70-44 62-10C58 12 20 14 0 0Z','#D9CDEB',6);shp('M0 4C26 8 44 26 30 40C16 44 4 24 0 4Z','#B9A6D8',5);shp(circ(42,-16,7),'#7a5fa8',0);g.restore()}shp(circ(0,4,9,24),'#8E7BB0',5);line([[-3,-18],[-12,-34]],INK,4);line([[3,-18],[12,-34]],INK,4)})}
// ================= 2b IMPRENTA
function s2b(t){const u=t-T.press,k=[3*nz(t*30,1),3*nz(t*30,2)];setCam({z:.05+.3*smooth(u/2.2),x:lerp(-60,40,u/2.2),y:-10,sx:k[0],sy:k[1],r:-.02+.02*u});
 layer(5,()=>{fillR(-400,-400,W+800,H+800,lg(0,0,0,H,'#1c1552','#3d2a86','#6a3a92'));for(let i=0;i<9;i++)fillR(-300+i*210,-300,12,1600,'rgba(255,255,255,.04)');glow(300,300,700,'#7F6BFF',.35);glow(820,500,640,'#FF8A5B',.35);for(let i=0;i<4;i++)at(160+i*270,250,0,1,()=>{line([[0,-400],[0,0]],INK,8);shp('M-60 30Q0-50 60 30Z','#2b2360',7);glow(0,50,260,'#FFC76B',.5)});fillR(-400,1260,2000,1000,'#2a1a5a');line([[-400,1260],[1600,1260]],INK,8)});
 layer(3,()=>{ // Peirce detras de la maquina, tira de la palanca
  const pl=.5+.5*sin(u*13),ry=lerp(-50,40,pl);person(PEIRCE,300,690,1.12,t,{ex:exm('idea','joy',.5+.5*sin(u*8)),tilt:.05*sin(u*13),hy:-8*abs(sin(u*13)),armL:{x:-150,y:-60+20*sin(u*13),pose:'fist',bend:-1},armR:{x:170,y:ry,pose:'fist',bend:.99,abs:-.25,hd:26,hr:0,held:()=>{const e=[60,250-ry];line([[-4,-26],e],INK,30);line([[-4,-26],e],'#C9C6F0',15);shp(circ(-5,-40,22),RED,7)}}});
  shadow(560,1320,520,70,.55);
  // maquina
  const j=4*sin(u*52);at(0,j,0,1,()=>{wheel(860,790,190,u*9,'#E8432E');shp('M120 880L980 880L1010 1300L90 1300Z','#2C8C7C',10);clip('M120 880L980 880L1010 1300L90 1300Z',()=>{g.fillStyle=SHD;g.fillRect(700,800,400,600);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(90,890,900,18)});shp(rr(84,1280,940,50,8),'#1d5e57',9);shp(rr(150,820,700,80,14),'#E0A126',9);
   txt('TICKET PRESS',400,862,48,{f:'Rye',c:'#4a1d10'});for(const x of[150,960])for(const y of[930,1240])shp(circ(x,y,12),'#E9B44C',5);
   wheel(250,1130,78,-u*12,'#7F6BFF',6);wheel(390,1050,56,u*16,'#E9B44C',6);
   shp(rr(500,960,400,190,18),'#17113f',9);for(let i=0;i<3;i++){const y=1000+i*52;shp(rr(520,y-16,360,32,16),i%2?'#C9C6F0':'#A9A4DE',7);for(let q=0;q<8;q++){const X=520+((q*52+u*620*(i%2?1:-1))%360+360)%360;line([[X,y-10],[X,y+10]],'rgba(23,17,63,.5)',6)}}
   glow(700,1060,300,'#FFC76B',.35+.2*sin(u*40));smoke(t,900,800,6,{h:320,w:60,c:'#d8d2ff',a:.4,sp:.8})})});
 // boletos disparados hacia camara
 for(let i=0;i<34;i++){const v=u-.06-i*.062;if(v<0||v>.95)continue;const a=-.15+(rnd(i)-.5)*1.9,z=.45+v*v*4.2,x=700+sin(a)*900*v+(rnd(i*3)-.5)*160,y=1070+560*v*v-420*v+260*v*v*3*(rnd(i*7)-.3);z>1.5?ticket(x,y,.42*z*.62,rnd(i)*2-1+v*3*(rnd(i*5)-.5),{num:String(1+Math.floor(rnd(i*11+3)*39998)).padStart(5,'0')}):mini(x,y,1.25*z,rnd(i)*2-1+v*4,v*9+i)}
 const v=t-PS(7);if(v>0){slam('$1 A TICKET',540,225,142,v,{c:GOLD,r:-.04})}else if(u>.1)slam('RAFFLE!',540,225,170,u-.1,{r:.03})}
function wheel(x,y,r,a,c,n=6){at(x,y,a,1,()=>{const p=new Path2D();p.arc(0,0,r,0,TAU);p.arc(0,0,r*.74,0,TAU,true);for(let i=0;i<n;i++){g.save();g.rotate(i*TAU/n);shp(rr(-r*.07,0,r*.14,r*.8,3),c,7);g.restore()}shp(p,c,9);shp(circ(0,0,r*.2),'#E9B44C',7);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=6;g.beginPath();g.arc(0,0,r*.88,3.6,4.6);g.stroke()})}
// ================= 3 LA FILA
const SPD=250,GY=1345;
function walker(d,x,k,t,ph,o={}){const st=150;person(d,x,GY-422*k,k,t,{legs:{feet:walkFeet(ph,st,46),dir:1},bob:-7*abs(sin(ph*TAU)),lean:.02,...o})}
function s3a(t){const u=t-T.booth;setCam({z:.08+.12*smooth(u/2),x:lerp(-110,70,eIO(u/1.9)),y:-20,r:.006*sin(t*2)});
 layer(9,()=>{sky(t);moon(70,520,60)});layer(6,()=>{hills(980,'#4a3f9e','#2a2370',4);mansion(300,1010,.42,t,{})});
 layer(3.6,()=>{for(let i=0;i<6;i++)house(-160+i*250,1130,1,i,t);hills(1140,'#A9ACF0','#6d69c8',7);lamppost(80,1230,t);lamppost(980,1230,t)});
 layer(2.8,()=>{g.fillStyle=lg(0,1230,0,1900,'#DDE3FF','#8f8fe0');g.fillRect(-500,1240,2100,900);for(let i=0;i<5;i++){const x=((i*190+u*SPD*.55+60)%950)-240;at(0,-70,0,1,()=>{shadow(x,GY+6,90,18,.35);walker({...CROWD[(i+3)%6],suit:['#3f7f9a','#8a5a2f','#5a6e3a','#8e3f5a','#4a4a7e'][i],hat:['bowler','top','bowler','top','bowler'][i]},x,.72,t,u*SPD*.55/216/.72*.72+i*.37,{ex:'happy'})})}});
 layer(2.05,()=>{ // fila principal: avanza y se detiene con el pie plantado
  const row=(served)=>{for(let i=5;i>=0;i--){const per=.62,n=Math.floor(u/per),f=u/per-n,mv=smooth(clamp(f/.72)),step=172,x=486-(i-n-mv)*step,gone=x>518;if(gone!==served||x>1350||x<-260)continue;const ph=(n+mv)*step/300;
   const w=x<=486?clamp(1-(486-x)/90):clamp(1-(x-486)/30),after=x>486,front=w>0&&!after;
   shadow(x,GY+8,100,20,.45);const d=CROWD[i%6],ax=after?112:150,ay=after?112:lerp(150,40,.5+.5*sin(t*7+i*2));
   person(d,x,GY-422*.92,.92,t,{legs:{feet:walkFeet(ph+i*.5,150,44*sin(PI*mv)),dir:1},bob:-8*abs(sin(ph*TAU))*(mv<1?1:0),ex:w>0||after?'joy':i%2?'happy':'idea',lx:6,turn:.7,tilt:.04*sin(t*6+i),...(after?{armL:{x:lerp(-112,-10,clamp((x-486)/60)),y:lerp(222,150,clamp((x-486)/60)),pose:'relax',bend:.99}}:{}),armR:{x:lerp(ax,186,smooth(w)),y:lerp(ay,96,smooth(w)),pose:'pinch',bend:-.99,along:1,held:after||(front&&f>.25&&f<.72)?()=>mini(36,0,.72,0,0):()=>minicoin(12,0,.62,0),hd:44}})}};
  row(true);booth(800,GY,t,u,'back');row(false);
  booth(800,GY,t,u,'front');
  // intercambio moneda <-> boleto
  for(let i=0;i<4;i++){const v=u-.05-i*.62;for(const q of[0,.12,.24]){const w=(v-q)/.34;if(w>0&&w<1)minicoin(lerp(640,770,w),lerp(960,930,w)-150*sin(PI*w),.75,w*12+q*9)}const w2=(v-.34)/.32;if(w2>0&&w2<1)mini(lerp(770,640,w2),lerp(930,980,w2)-120*sin(PI*w2),.95,w2*5,w2*8)}});
 layer(1.6,()=>snow(t,40,{sp:210,sz:9,seed:9}));
 const v=t-WT(/40,000/)+.05;if(v>0){const n=Math.round(lerp(1,40000,eOut(v/.75)));slam(n.toLocaleString('en-US'),540,225,190,v,{c:GOLD,r:-.03});slam('TICKETS',540,385,118,t-WT(/^tickets$/,0),{r:.02})}}
function house(x,y,s,i,t){at(x,y,0,s,()=>{const h=230+60*rnd(i),c=['#5a3a92','#6b3f86','#4a3f9e'][i%3];shp(rr(-100,-h,200,h+40,2),c,8);shp(`M-124 ${-h+8}L0 ${-h-110}L124 ${-h+8}Z`,'#3B3280',8);shp(`M-132 ${-h+4}L0 ${-h-124}L132 ${-h+4}Q100 ${-h-8} 84 ${-h-30}L0 ${-h-84}L-84 ${-h-30}Q-100 ${-h-8}-132 ${-h+4}Z`,'#EEF3FF',6);for(const q of[-48,48]){shp(rr(q-24,-h+50,48,64,4),'#FFC95A',6);glow(q,-h+80,90,'#FFB04A',.4);line([[q,-h+50],[q,-h+114]],INK,4)}})}
function lamppost(x,y,t){line([[x,y],[x,y-420]],INK,30);line([[x,y],[x,y-420]],'#2f2a6b',16);shp(`M${x-34} ${y-420}L${x+34} ${y-420}L${x+48} ${y-510}L${x-48} ${y-510}Z`,'#FFE08A',8);shp(`M${x-58} ${y-510}L${x+58} ${y-510}L${x} ${y-560}Z`,'#2f2a6b',8);glow(x,y-460,300,'#FFC45A',.7+.05*nz(t*8,x))}
function booth(x,y,t,u,part){at(x,y,0,1,()=>{if(part==='back'){shadow(0,10,240,34,.5);shp(rr(-190,-620,30,620,3),'#7a3a5a',8);shp(rr(160,-620,30,620,3),'#7a3a5a',8);fillR(-162,-600,324,340,'#2a1a5a');glow(0,-520,260,'#FFC45A',.55);
  const w=sin(u*TAU/.62);person(PEIRCE,14,-410,.88,t,{ex:'joy',turn:-.7,lx:-7,tilt:-.05+.04*w,armL:{x:-104,y:150+6*w,pose:'relax',bend:.99},armR:{x:-30,y:120+12*w,pose:'pinch',bend:.99,along:1,held:()=>mini(40,0,.8,0,0),hd:44}});return}
  shp(rr(-216,-262,432,44,6),'#E9B44C',9);shp(rr(-190,-220,380,224,4),'#A8324F',9);for(let i=0;i<5;i++)fillR(-186+i*76,-216,38,216,'#F4ECD8');shp(rr(-190,-220,380,224,4),null,9);shp(rr(-138,-160,276,110,10),'#17113f',7);txt('RAFFLE',0,-104,58,{f:'Rye',c:GOLD});
  for(let i=0;i<6;i++)minicoin(110+14*sin(i*4),-276-i*15,.55,.0+.9);
  // toldo
  for(let i=0;i<6;i++){const X=-228+i*76;shp(`M${X} -660L${X+76} -660L${X+76} -570A38 38 0 0 1 ${X} -570Z`,i%2?'#F4ECD8':RED,7)}shp('M-240-664Q-120-712 0-688Q120-716 240-664L240-650L-240-650Z','#EEF3FF',7)})}
function s3b(t){const u=t-T.dream;setCam({z:.05+.22*smooth(u/1.4),y:lerp(60,-30,eOut(u/.6)),x:20*sin(u*2)});
 layer(7,()=>{fillR(-400,-400,W+800,H+800,lg(0,0,0,H,'#2a1f78','#5a3aa8','#c2609f'));rays(540,560,t,16,'#FFC93C',.12)});layer(3,()=>snow(t,60,{sp:90,sz:6}));
 // burbuja de pensamiento con la mansion sonada
 const k=back((u-.02)/.3,1.5);layer(3,()=>{at(540,560,0,k,()=>{const B=[[-330,20,150],[-250,-150,150],[-80,-230,160],[120,-230,165],[290,-130,150],[350,40,140],[250,180,140],[60,220,150],[-150,210,150],[0,0,300]].map((q,i)=>({x:q[0]+6*sin(t*2+i),y:q[1]+6*cos(t*1.7+i),r:q[2]}));blob(B,'#FFF1D6',10);g.save();g.beginPath();B.forEach(q=>{g.moveTo(q.x+q.r-16,q.y);g.arc(q.x,q.y,q.r-16,0,TAU)});g.clip();fillR(-560,-460,1120,960,lg(0,-400,0,400,'#7fd0ff','#ffd6ea','#ffe9a8'));rays(0,40,t,14,'#ffffff',.35,900);mansion(-10,300,.68,t,{lit:1});fillR(-560,290,1120,200,'#F3F6FF');
   // el sonador en lo alto de la torre con corona
   person({...CROWD[1],hat:'crown'},204,-250,.42,t,{ex:'joy',tilt:.08*sin(t*9),armL:{x:-170,y:-70+20*sin(t*14),pose:'open',bend:1},armR:{x:170,y:-70-20*sin(t*14),pose:'open',bend:-1}});mansionTop(-10,300,.68);
   person({...CROWD[4],hat:'crown'},-214,214,.5,t,{ex:'joy',legs:{},bob:-40*abs(sin(u*8)),armL:{x:-150,y:-80,pose:'open',bend:1},armR:{x:150,y:-80,pose:'open',bend:-1}});g.restore()});
  [[430,1000,34],[470,930,22]].forEach((q,i)=>shp(circ(q[0]+70,q[1]-20,q[2]*k),'#FFF1D6',9))});
 for(let i=0;i<16;i++){const v=((u*.75+i/16)%1);mini(lerp(-160,1240,(rnd(i)*.8+v*.55)%1),lerp(1500,-120,v)+80*sin(i*4),1.1+.7*rnd(i*3),sin(t*3+i),t*5+i)}
 layer(1.9,()=>{[[CROWD[0],190,0],[CROWD[3],890,1],[CROWD[2],540,2]].forEach(([d,x,i])=>person(d,x,1330-(i==2?0:30),1.32,t,{ex:exm('happy','joy',.5+.5*sin(t*6+i*2)),ly:-9,lx:i==0?5:i==1?-5:0,tilt:.07*sin(t*5+i*2),bob:-14*abs(sin(t*6+i)),armL:{x:-60,y:70,pose:'relax',bend:1},armR:i==2?{x:136,y:-60+12*sin(t*12),pose:'point',abs:-1.3}:{x:60,y:70,pose:'relax',bend:-1}}))});
 layer(1.7,()=>{shp('M-300 1640Q-60 1560 180 1596Q380 1624 560 1584Q760 1546 960 1598Q1180 1640 1400 1580L1400 2400L-300 2400Z',lg(0,1570,0,1960,'#C3C9F6','#7f7bd6','#443c9c'),9)})}
function mansionTop(x,y,s){at(x,y,0,s,()=>{const cv=cached('mansion',1000,980,1.7,()=>{});g.save();g.beginPath();g.rect(140,-829,330,430);g.clip();g.drawImage(cv,-500,-900,1000,980);g.restore()})}
// ================= 4 SORTEO
function depot(t){layer(6,()=>{fillR(-400,-400,W+800,H+800,lg(0,0,0,1300,'#3a1c5e','#7a3468','#b5536a'));for(let i=0;i<4;i++)at(-20+i*360,640,0,1,()=>{const p=p2('M-120 420L-120-160A120 120 0 0 1 120-160L120 420Z');shp(p,'#F3DCE8',10);const q=p2('M-98 400L-98-160A98 98 0 0 1 98-160L98 400Z');clip(q,()=>{fillR(-120,-300,240,740,lg(0,-260,0,400,'#141048','#5a3aa8'));g.save();g.translate(20-i*360,-640);snow(t,40,{x0:-160+i*360,x1:120+i*360,y0:340,y1:1060,sz:6});g.restore()});shp(q,null,8);line([[0,-258],[0,400]],INK,7);line([[-98,0],[98,0]],INK,7);line([[-98,200],[98,200]],INK,7)});fillR(-400,1040,2000,900,'#4a1f4e');line([[-400,1040],[1600,1040]],INK,9)});
 layer(4,()=>{pine(960,1290,1.5,t,{deco:1});pine(80,1290,1.35,t,{deco:1})})}
function drum(x,y,a,t,open){at(x,y,0,1,()=>{for(const s of[-1,1]){line([[s*250,0],[s*300,360]],INK,46);line([[s*250,0],[s*300,360]],'#7a3a5a',28)}at(0,0,0,1,()=>{const p=rr(-240,-210,480,420,60);shp(p,'#2a1a5a',0);clip(p,()=>{glow(0,0,420,'#FFC45A',.45);for(let i=0;i<34;i++){const q=a+i*.7,r=60+130*rnd(i),X=((i*53)%440)-220,Y=sin(q)*r+60*cos(i);mini(X,Y,.95,q+i,q*2+i)}});for(let i=0;i<9;i++){const yy=-210+((i*52+a*90)%440+440)%440;if(yy<206)line([[-236,yy],[236,yy]],'rgba(233,180,76,.75)',7)}for(let i=0;i<7;i++)line([[-216+i*72,-206],[-216+i*72,206]],'rgba(233,180,76,.75)',7);g.fillStyle=lg(0,-210,0,210,[0,'rgba(20,8,60,.55)'],[.3,'rgba(255,255,255,.14)'],[.55,'rgba(0,0,0,0)'],[1,'rgba(20,8,60,.6)']);g.fill(p);shp(p,null,10);for(const s of[-1,1])shp(rr(s*240-24,-222,48,444,16),'#E9B44C',9);if(open)shp(rr(-90,-222,180,34,8),'#17113f',7)});const cy=78*cos(a);line([[258,0],[292,0],[292,cy]],INK,30);line([[258,0],[292,0],[292,cy]],'#C9C6F0',14);shp(circ(304,cy,24),RED,8)})}
function s4a(t){const u=t-T.draw,st=PS(11),pk=t-st-.05,z=pk>.55?lerp(.16,.5,eIO((pk-.55)/.35)):.05+.1*smooth(u);setCam({z,y:-30,x:10*sin(t),r:.008*sin(t*1.3)});depot(t);
 const spin=u<st-T.draw?u*11:(st-T.draw)*11+1.6*eOut(pk/.4);
 const up=eIO((pk-.02)/.28),dn=eIO((pk-.3)/.3);
 layer(2.8,()=>{ // el oficial sostiene la manivela y saca el boleto: brazo siempre unido al hombro
  const hy=lerp(lerp(120,176,up),-120,dn),hx=lerp(lerp(140,40,up),120,dn),cr=[sin(spin),cos(spin)];
  person({...CROWD[0],hat:'bowler'},540,640,1.2,t,{ex:pk>.3?'joy':'happy',ly:pk<.3?8:-4,tilt:.04*sin(t*5),armL:{x:-150,y:140,pose:'fist',bend:1}});
  drum(540,1010,spin,t,pk>-.05);
  person({...CROWD[0],hat:'bowler'},540,640,1.2,t,{ex:pk>.3?'joy':'happy',ly:pk<.3?8:-4,tilt:.04*sin(t*5),armL:{x:-140,y:118,pose:'open',bend:1,rot:.2},armR:pk<0?{x:140,y:96+12*sin(t*9),pose:'open',bend:-1}:{x:hx,y:hy*.8,pose:'pinch',sw:dn>0?[[40,141],[120,-96],dn]:[[140,96],[40,141],up],along:1,held:pk>.3?()=>mini(50,0,.95,0,0):null,hd:44}});
  g.save();g.beginPath();g.rect(270,830,540,460);g.clip();drum(540,1010,spin,t,pk>-.05);g.restore()});
 layer(1.55,()=>{[[1,120],[2,350],[5,740],[3,970]].forEach(([c,x],i)=>person(CROWD[c],x,1705,1.15,t,{ex:'happy',ly:-8,bob:-10*abs(sin(t*6+i)),tilt:.05*sin(t*4+i),back:1}))});
 layer(1.5,()=>snowDust(t));
 tag('CHRISTMAS EVE','DECEMBER 24, 1900',540,225,pk>.5?0:u-.1,{sz:66});
 if(pk>.55){const v=pk-.55,k=back(v/.28,1.4);fillR(0,0,W,H,`rgba(14,6,52,${.55*clamp(v/.15)})`);alpha(clamp(v/.1),()=>rays(540,760,t,16,'#FFC93C',.22));glow(540,760,700,'#FFC45A',.5);ticket(540,lerp(520,760,k),lerp(.4,1.62,k),lerp(.8,-.06,k)+.02*sin(t*3),{sh:1});}}
function snowDust(t){for(let i=0;i<30;i++){const x=rnd(i)*W,y=(rnd(i*3)*H+t*20*(rnd(i)+.4))%H;g.globalAlpha=.25+.25*sin(t*3+i);g.fillStyle='#FFE9A0';g.fillRect(x,y,5,5)}g.globalAlpha=1}
// tienda de Bert
function shop(t,o={}){layer(5,()=>{wallpaper('#1f6b63','#24776d');
  for(let i=0;i<5;i++){const x=110+i*215,y=330+(i%2)*90,r=66+(i%3)*12,a=t*(1+i*.3);shp(circ(x,y,r),['#E9B44C','#C8562B','#8E7BD0','#E9B44C','#A8324F'][i],9);shp(circ(x,y,r*.76),'#F4ECD8',6);for(let q=0;q<12;q++)line([[x+cos(q*PI/6)*r*.6,y+sin(q*PI/6)*r*.6],[x+cos(q*PI/6)*r*.68,y+sin(q*PI/6)*r*.68]],INK,4);line([[x,y],[x+cos(a)*r*.52,y+sin(a)*r*.52]],INK,6);line([[x,y],[x+cos(a/7+i)*r*.36,y+sin(a/7+i)*r*.36]],INK,8);shp(circ(x,y,5),RED,0);line([[x,y+r],[x+14*sin(t*5+i),y+r+70]],INK,9);shp(circ(x+14*sin(t*5+i),y+r+78,15),GOLD,6)}
  fillR(-300,840,1700,22,'#8a4a6e');line([[-300,840],[1400,840]],INK,7);line([[-300,864],[1400,864]],INK,7)});
 layer(3.4,()=>lamp(o.lx||540,100,.9,t))}
function counter(y,t){shp(rr(-200,y,1500,56,6),'#C8763B',10);fillR(-200,y+56,1500,900,'#8A3F4E');line([[-200,y+58],[1300,y+58]],INK,8);for(let i=0;i<4;i++)shp(rr(-120+i*340,y+100,290,400,10),'#75324a',8);
 at(170,y-6,0,1,()=>{shp('M-90 0L-74-110L74-110L90 0Z','rgba(190,225,255,.35)',8);for(let i=0;i<3;i++){shp(circ(-44+i*44,-34,16),null,7,GOLD);star4(-44+i*44,-56,14+8*sin(t*9+i*2),1,'#fff')}});at(905,y-6,0,1,()=>{shp(rr(-56,-20,112,20,5),'#5a2f4a',7);shp(circ(0,-74,52),'#E9B44C',8);shp(circ(0,-74,37),'#F4ECD8',6);line([[0,-74],[0,-98]],INK,6);line([[0,-74],[18,-66]],INK,6)})}
function s4b(t){const u=t-T.bert,r=t-PS(13)+.12;setCam({z:.06+.12*smooth(u/.8)+.3*eIO((r-.45)/.5),y:-50,x:lerp(30,-10,u/2)});shop(t);
 layer(2.4,()=>{const rd=inv(.1,.5,r),ex=r<.05?'flat':exm(exm('flat','shock',r/.16),'joy',(r-.62)/.25);const jump=r>.6?-26*abs(sin((r-.6)*13)):0;
  person(BERT,540,912,1.5,t,{ex,lx:r<.1?4:0,ly:r<.1?12:r<.5?6:-3,bob:jump,tilt:r>.6?.07*sin(t*16):.03*sin(t*3),turn:0,hk:1+.07*sin(clamp(r/.3)*PI),
   armL:r>.6?{x:lerp(-126,-176,eOut((r-.6)/.2)),y:lerp(128,-70,eOut((r-.6)/.2))+14*sin(t*22),pose:'open',sw:[[-126,128],[-176,-70],(r-.6)/.24],abs:lerp(.1,-2.2,eOut((r-.6)/.2))}:{x:-126,y:128,pose:'relax',abs:.1},
   armR:{x:r>.6?lerp(126,150,eOut((r-.6)/.2)):126,y:r>.6?lerp(128,-62,eOut((r-.6)/.2)):128,pose:'pinch',sw:[[126,128],[150,-62],(r-.6)/.24],abs:r>.6?lerp(3.04,4.72,eOut((r-.6)/.2)):3.04,held:()=>{const q=r>.6?eOut((r-.6)/.2):0;telegram(lerp(-88,0,q),lerp(0,-52,q),lerp(.95,.8,q),q*.1*sin(t*20))},hd:44}});counter(1236,t)});
 if(r>0&&r<.5)alpha(1-r/.5,()=>{for(let i=0;i<12;i++){const a=i*TAU/12+.2,R=330+260*eOut(r/.35);line([[540+cos(a)*R,660+sin(a)*R],[540+cos(a)*(R+90),660+sin(a)*(R+90)]],GOLD,18)}});
 layer(1.5,()=>snowDust(t));tag('BERT BILLS','JEWELER · VINTON, IOWA',540,215,u-.12,{sz:66})}
function telegram(x,y,s,r){at(x,y,r,s,()=>{shp(rr(-105,-70,210,140,6),'#FFE2A0',8);txt('TELEGRAM',0,-42,26,{f:'Rye',c:'#7a3a1a'});line([[-86,-24],[86,-24]],'#7a3a1a',4);txt('YOU WON!',0,14,32,{c:RED});line([[-70,48],[70,48]],'rgba(60,30,20,.4)',5)})}
// sueno de Bert. e = progreso del chasco (0 = euforia)
function key(s,t){at(0,0,0,s,()=>{glow(0,-120,300,'#FFD24A',.5);const p=new Path2D();p.arc(0,-210,64,0,TAU);p.arc(0,-210,32,0,TAU,true);p.rect(-15,-150,30,230);p.rect(12,16,52,24);p.rect(12,56,40,24);g.save();g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=18;g.stroke(p);g.fillStyle=lg(-60,-280,60,80,'#FFF0A8','#FFC93C','#E08A1E');g.fill(p,'nonzero');g.restore();g.fillStyle=INK;g.beginPath();g.arc(0,-210,32,0,TAU);g.fill();g.fillStyle='#5a3aa8';g.beginPath();g.arc(0,-210,25,0,TAU);g.fill();line([[-40,-240],[-20,-256]],'#fff',9)})}
let KEYP=null,LB=null; // de donde se suelta la llave
function s4c(t,f=null){if(f&&f.drop>0&&!KEYP){const o=g;g=document.createElement('canvas').getContext('2d');s4c(T.scr,{...f,drop:0});g=o}const u=(f?T.scr:t)-T.win+(f&&!f.drop?t-T.scr:0),beat=u*TAU/.86;setCam({z:.04+.16*smooth(u/2.6),x:24*sin(u*1.6),y:-20,r:.014*sin(u*2.2)});
 exterior(t,{sky:['#2a1a78','#6a3aa8','#e0609a','#ffb46a'],ms:1.0,my:1190,moonx:-300,snowN:50});
 alpha(.55,()=>rays(540,900,t,18,'#FFE27A',.3));glow(540,1000,900,'#FFB04A',.35);
 const ph=((u/.43)%1),h=170*4*ph*(1-ph),land=max(0,1-abs(ph<.5?ph:1-ph)/.12),sq=1-.09*land+.05*(1-land);
 layer(2,()=>{LB=g.getTransform();shadow(540,1420,lerp(210,120,h/170),30,.5);
  const dr=f?f.drop:0,fa=eIn(dr/.2),sd=1-.09*sin(PI*clamp((dr-.19)/.2)),h2=h*(1-fa)-422*1.3*(1-sd),hang=eIO((dr-.05)/.25);const face=f?f.ex:exm('joy','happy',.5+.5*sin(beat*2));
  person(BERT,540,1420-430*1.3-h2,1.3,t,{ex:face,sq:lerp(sq,1,fa)*sd,lx:f?f.lx:0,ly:f?f.ly:-2,noblink:f?0:0,tilt:f?f.tilt:.07*sin(beat),legs:{feet:fa>0?[[lerp(-62-h*.16,-46,fa),lerp(422-h*.22*(sin(beat)>0?1:.3),422,fa),.25*(1-fa)],[lerp(62+h*.16,46,fa),lerp(422-h*.22*(sin(beat)>0?.3:1),422,fa),-.25*(1-fa)]]:[[-62-h*.16,422-h*.22*(sin(beat)>0?1:.3),.25],[62+h*.16,422-h*.22*(sin(beat)>0?.3:1),-.25]]},armL:{x:lerp(-172,-118,hang),y:lerp(-86+(f?0:10*sin(t*20)),214,hang),pose:hang>.4?'relax':'open',sw:[[-172,-86],[-118,214],hang],abs:lerp(-2.2,-4.6,hang)},armR:{x:lerp(158,118,hang),y:lerp(-90,214,hang),pose:hang>.4?'relax':dr>0?'open':'fist',sw:[[158,-90],[118,214],hang],abs:lerp(-1.2,1.5,hang),hr:.16+.1*sin(beat),hd:26,held:dr>0?null:()=>{const m=g.getTransform().multiply(new DOMMatrix()),b=LB.inverse().multiply(m);KEYP=[b.e,b.f,Math.atan2(b.b,b.a)];key(1.15,t)}}});
  if(dr>0){const v=dr,kr=1.3*1.15,P=KEYP,y1=1290,y=min(y1,P[1]+2300*v*v),ld=y>=y1,tl=Math.sqrt((y1-P[1])/2300),q=max(0,v-tl);at(P[0]+lerp(0,830-P[0],eOut(v/tl)),y,ld?.1+.2*sin(q*26)*Math.exp(-q*7):lerp(P[2],.1,v/tl),kr/1.12,()=>key(1.12,t))}});
 confetti(t,T.win+.02,80,60,1250,{v:2300,dir:-1.15,spread:.8,seed:1});confetti(t,T.win+.06,80,1020,1250,{v:2300,dir:-1.99,spread:.8,seed:200});confetti(t,T.win+1.3,70,60,1300,{v:2300,dir:-1.15,spread:.8,seed:400});confetti(t,T.win+1.3,70,1020,1300,{v:2300,dir:-1.99,spread:.8,seed:600});
 // marco de nube: es lo que Bert se imagina
 g.save();if(f){const z=1+.3*f.out;g.translate(540,960);g.scale(z,z);g.translate(-540,-960)}g.fillStyle='#FFF1D6';g.strokeStyle=INK;g.lineWidth=9;const E2=[];for(let i=0;i<13;i++){const q=i/12;E2.push([lerp(-20,1100,q),-34],[lerp(-20,1100,q),1960]);}for(let i=0;i<19;i++){const q=i/18;E2.push([-46,lerp(0,1920,q)],[1126,lerp(0,1920,q)])}E2.forEach((q,i)=>{g.beginPath();g.arc(q[0],q[1],82+10*sin(t*2+i),0,TAU);g.stroke()});E2.forEach((q,i)=>{g.beginPath();g.arc(q[0],q[1],82+10*sin(t*2+i),0,TAU);g.fill()});g.restore();
 if(!f)slam('MANSION!',540,250,168,t-WT(/^MANSION!$/),{c:CREAM,r:-.04})}
// ================= 5 "WELL... NOT EXACTLY"
function s5a(t){const u=t-T.scr,wob=u<.42?.16*sin(u*46)*(1-u/.42):0,dp=max(0,t-T.notx-.16),tf=T.scr+wob*.9+dp*1.1;
 const w=inv(T.well-.12,T.well+.12,t),n=inv(T.notx,T.notx+.18,t);
 const ex=exm(exm('joy','shock',(u-.42)/.12),n>0?'sad':'flat',n>0?n:w);
 g.save();const pz=1+.07*eOut(u/.12)+.10*smooth((u-.4)/2);g.translate(540,820);g.scale(pz,pz);g.rotate(u<.42?.02*sin(u*60):-.02);g.translate(-540,-820);
 s4c(tf,{out:eOut(u/.12),drop:dp,ex:u<.42?EX.joy:ex,lx:0,ly:w>0?1:0,tilt:lerp(.07*sin((tf-T.win)*TAU/.86),-.12*n,clamp(u/.6))});g.restore();
 g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.78*clamp(u/.06);fillR(0,0,W,H,'#777');g.restore();
 g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.75*clamp(u/.06);fillR(0,0,W,H,'#8f86d8');g.restore();
 if(u<.07)fillR(0,0,W,H,`rgba(255,246,223,${.85*(1-u/.07)})`);
 if(u<.42)for(let i=0;i<5;i++){const y=((rnd(i+Math.floor(u*40))*H));fillR(0,y,W,8+30*rnd(i),'rgba(255,246,223,.18)')}
 // boton de pausa: se entiende sin sonido
 const k=back((u-.05)/.18,2.2)*(1-inv(T.well-.1,T.well+.05,t));if(k>0)at(540,300,0,k,()=>{shp(rr(-86,-86,172,172,30),RED,10);fillR(-42,-46,28,92,CREAM);fillR(14,-46,28,92,CREAM)});
 slam('NOT EXACTLY',540,290,136,t-T.notx,{r:-.05,c:CREAM})}
// ================= 5b falta su mitad
function s5b(t){const u=t-T.lost,H2=t-PS(20);setCam({z:.05+.14*smooth(u/2),x:30*sin(u*1.3),y:-30});shop(t);
 layer(2.4,()=>{const w=sin(u*19),lk=sin(u*6.5);person(BERT,540,1015,1.32,t,{ex:exm('worry','shock',.25+.25*sin(u*9)),lx:11*lk,ly:6,turn:.5*lk,tilt:.06*lk,hy:4*abs(w),armL:{x:-96+16*w,y:168+12*cos(u*19),pose:'relax',bend:1},armR:{x:96+16*w,y:168-12*cos(u*19),pose:'relax',bend:-1}});counter(1330,t);
  for(let i=0;i<22;i++){const v=(u*(1.2+.7*rnd(i*5))+rnd(i*9))%1,s=i%2?1:-1;const x=540+s*(90+(320+520*rnd(i))*v),y=1320-(620+760*rnd(i*3))*v+1300*v*v;i%3?at(x,y,v*9+i,.7,()=>{shp(rr(-34,-44,68,88,5),'#F4ECD8',6);line([[-18,-14],[18,-14]],'rgba(26,25,24,.4)',5);line([[-18,8],[10,8]],'rgba(26,25,24,.4)',5)}):minicoin(x,y,.7,v*12+i)}});
 // el boleto partido: media mitad existe, la otra no aparece
 const k=back((u-.05)/.25,1.5);at(540,375,.0,k*1.36,()=>{ticket(-10,0,1,0,{half:-1,sh:1});const b=1+.04*sin(t*8);at(170,0,.03*sin(t*6),b,()=>{const p=p2('M-120-150L112-150L112 150L-120 150L-150 90L-120 45L-150 0L-120-45L-150-95Z');shp(p,'rgba(14,6,52,.55)',0);g.setLineDash([26,20]);g.lineDashOffset=-t*60;g.strokeStyle=CREAM;g.lineWidth=9;g.stroke(p);g.setLineDash([]);txt('?',-8,8,210,{c:RED,lw:26,ink:INK,sh:'#0a0530'})})});
 slam('MISSING!',745,640,104,H2-.35,{r:-.07,c:CREAM})}
// ================= 5c nuevo ganador
function s5c(t){const u=t-T.barb,nm=t-T.name,mi=t-T.mill;const k=shake(t,T.mill+.03,22,.45);setCam({z:.02+.1*smooth(u/2)+.14*eIO((mi)/.4),x:lerp(-40,30,smooth(u/3)),y:-10,sx:k[0],sy:k[1]});
 const stop=T.name-.1,wk=min(t,stop),dist=360,V=dist/(stop-T.barb),bx=lerp(1120,700,clamp((wk-T.barb)/(stop-T.barb))),ph=(wk-T.barb)*V*1.17/ (2*150*1.2);
 exterior(t,{ms:.92,my:1130,lit:1});
 layer(2.05,()=>{shadow(250,1392,150,26,.5);shadow(bx,1392,190,30,.5);
  const jaw=inv(T.name,T.name+.2,t);person(BERT,236,1385-440*1.02,1.02,t,{legs:{},ex:exm('conf','shock',jaw*(1-.4*inv(T.mill,T.mill+.3,t))),lx:12,turn:.7,tilt:.06*sin(t*2.4),armL:{x:-60,y:130,pose:'fist',bend:1},armR:{x:78,y:lerp(200,44,smooth((t-T.name+.2)/.3)),pose:'relax',bend:-.99,rot:0}});
  const st=inv(stop,stop+.18,t);person(BARB,bx,1385-440*1.2,1.2,t,{legs:{feet:st<1?walkFeetL(ph,150,40*(1-st)):[[-44,422,0],[44,422,0]],dir:-1},bob:-7*abs(sin(ph*TAU))*(1-st),ex:exm('smug','sly',jaw),lx:-10,turn:-.6,tilt:-.04+.03*sin(t*3),armR:{x:120,y:190,pose:'fist',bend:-1,hr:0,hd:26,held:()=>cane(t)},armL:t<stop?{x:-112+20*sin(ph*TAU),y:206,pose:'relax',bend:.6}:{x:lerp(-112,-150,smooth((t-stop)/.3)),y:lerp(206,10,back((t-stop)/.36)),pose:'pinch',sw:[[-112,206],[-150,10],(t-stop)/.3],abs:lerp(1.6,4.38,smooth((t-stop)/.3)),along:1,held:()=>mini(58,0,1.15*clamp((t-stop)/.1),0,0),hd:44}})});
 if(mi>-.05)for(let i=0;i<26;i++){const v=mi-i*.03;if(v<0)continue;const x=60+rnd(i)*980+30*sin(t*4+i),y=-80+v*(700+300*rnd(i*3));if(y<1700)at(x,y,sin(t*3+i)*.6,.9,()=>{g.scale(1,cos(t*6+i)*.8+.2);shp(rr(-70,-36,140,72,6),'#6CBF7A',7);shp(circ(0,0,22),'#A9E2AF',5);txt('$',0,2,34,{c:'#1d5e3a'})})}
 if(nm<-.02)tag('NEW WINNER?!','',540,240,u-.5,{sz:84});else if(mi<0)tag('WILLIAM BARBOUR','NEW YORK THREAD MAKER',540,240,nm+.02,{sz:62});else slam('MILLIONAIRE',540,240,142,mi,{c:GOLD,r:-.035})}
function walkFeetL(ph,st,l){return walkFeet(ph,st,l).map(f=>[-f[0],f[1],-f[2]])}
function cane(t){line([[0,-6],[14,232]],INK,24);line([[0,-6],[14,232]],'#7a3a1a',11);shp(circ(0,-22,20),GOLD,7)}
// ================= 6 REVELACION
function cork(){fillR(-600,-600,2400,3900,'#6b3f5e');for(let i=0;i<900;i++){g.fillStyle=i%2?'rgba(40,14,60,.35)':'rgba(255,190,150,.13)';g.fillRect(rnd(i)*2300-550,rnd(i*1.7)*3000-500,8+rnd(i*3)*14,5+rnd(i*5)*6)}}
function photo(x,y,r,s,fn,cap){at(x,y,r,s,()=>{shp(rr(-164,-184,340,400,6),'rgba(8,4,34,.45)',0);shp(rr(-170,-196,340,400,6),'#F4ECD8',8);clip(rr(-146,-172,292,300,4),()=>{fillR(-150,-180,300,320,lg(0,-170,0,130,'#4a3a9e','#a0588f'));fn()});shp(rr(-146,-172,292,300,4),null,7);txt(cap,0,166,36,{f:'Elite',c:'#1A1918'});shp(circ(0,-190,16),RED,7);g.fillStyle='#ffb0a0';g.beginPath();g.arc(-5,-195,5,0,TAU);g.fill()})}
function string(a,b,u,t){if(u<=0)return;const e=eIO(u),x=lerp(a[0],b[0],e),y=lerp(a[1],b[1],e),m=[(a[0]+x)/2,(a[1]+y)/2+40*(1-e)+10+3*sin(t*6)];for(const[c,w]of[['#17113f',15],['#E8432E',7]]){g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...m,x,y);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()}}
function s6(t){const u=t-T.susp,d=t-T.deed; // tablero y luego acercamiento continuo a la escritura
 const cA={x:540,y:745,s:1.1},c1={x:540,y:1640,s:1.02},c2={x:560,y:1725,s:1.42},c3={x:544,y:1850,s:1.6};
 const mixc=(a,b,q)=>({x:lerp(a.x,b.x,q),y:lerp(a.y,b.y,q),s:lerp(a.s,b.s,q)});
 let c=mixc({x:540,y:705,s:1.3},cA,eOut(u/.6));c.s+=.05*smooth(u/2);if(d>0)c=mixc(c,c1,eIO(d/.6));if(t>T.to-.12)c=mixc(c,c2,eIO((t-T.to+.12)/.55));if(t>T.date-.32)c=mixc(c,c3,eIO((t-T.date+.32)/.45));c.s*=1+.03*smooth((t-T.date)/1.3);
 const sway=.09*sin(t*1.9),k=shake(t,d>1?T.date+.1:T.deed+.42,d>1?16:24,.35),dz=inv(T.deed+.18,T.deed+.42,t);
 g.save();g.translate(W/2+k[0],860+k[1]);g.rotate(.012*sin(t*.9)-.012);g.scale(c.s,c.s);g.translate(-c.x,-c.y);cork();
 const papel=()=>{at(540,1720,0,1,()=>{g.save();g.globalAlpha=.5*dz;g.fillStyle='#0a0530';g.fillRect(-372,-476,760,1000);g.restore()});alpha(clamp(dz/.35),()=>deed(540,lerp(1950,1700,eOut(dz)),lerp(1.55,1,eIn(dz)),lerp(.16,-.012,dz)))};if(dz>=1)papel();
 if(dz>=1)for(const x of[250,830])at(x,1216,.1,1,()=>{shp(circ(0,0,17),'#37B7A5',7)});
 photo(230,640,-.06,1,()=>person(PEIRCE,0,70,.86,t,{ex:'worry',lx:6*sin(t*2)}),'J. PEIRCE');photo(850,640,.05,1,()=>person(BARB,0,92,.78,t,{ex:'sly',lx:-9}),'W. BARBOUR');photo(540,985,.02,.86,()=>{mansion(0,128,.29,t,{lit:1,bulbs:0})},'THE MANSION');
 string([230,452],[850,452],(u-.12)/.32,t);string([850,452],[540,824],(u-.4)/.28,t);string([540,824],[230,452],(u-.66)/.28,t);if(dz>0&&dz<1)papel();
 // subrayado y circulo sincronizados
 const hl=inv(T.to+.35,T.to+.85,t);if(hl>0){g.save();g.globalCompositeOperation='multiply';g.fillStyle='#FFD23F';g.translate(540,1700);g.rotate(-.012);g.beginPath();g.roundRect(-306,-34,lerp(0,500,eIO(hl)),64,8);g.fill();g.restore()}
 const ci=inv(T.date+.02,T.date+.42,t);if(ci>0){at(540,1700,-.012,1,()=>{for(const[cc,w]of[['rgba(23,17,63,.35)',15],['#D6281E',11]]){g.beginPath();for(let i=0;i<=60*ci;i++){const a=-2.4+i/60*TAU*1.12,r=1+.03*sin(i*.3);const X=cos(a)*306*r,Y=143+sin(a)*55*r;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.strokeStyle=cc;g.lineWidth=w;g.lineCap='round';g.stroke()}})}
 g.restore();
 // foco de lampara
 const on=u<.05?0:u<.11?1:u<.16?.25:1;g.save();g.globalCompositeOperation='multiply';const X=540+260*sway*(1-clamp(d))*3,Y=lerp(860,800,clamp(d));g.fillStyle=rg(X,Y,1250,[0,on?'#fff6dc':'#2a2160'],[.38,on?'#d8b8c8':'#1c1550'],[.75,'#4a3a86'],[1,'#1c1550']);g.fillRect(0,0,W,H);g.restore();if(on)glow(X,Y-300,800,'#FFC45A',.16);
 for(let i=0;i<24;i++){const x=X-400+800*rnd(i)+30*sin(t+i),y=(rnd(i*3)*1500+t*22*(1+rnd(i)))%1500;g.fillStyle=`rgba(255,236,190,${.18+.2*rnd(i*5)})`;g.beginPath();g.arc(x,y,2+3*rnd(i*7),0,TAU);g.fill()}
 if(d<0)slam('SUSPICIOUS...',540,205,112,t-WT(/^SUSPICIOUS/)+.04,{r:-.03});
 // lupa que cruza antes de la escritura
 if(u<2.3){const q=clamp((u-.75)/1.36),x=lerp(1350,-420,smooth(q)),y=lerp(1250,820,q)-160*sin(q*PI);if(q>0&&q<1)at(x,y,-.5,1,()=>{line([[0,150],[0,400]],INK,64);line([[0,170],[0,392]],'#7a3a1a',42);shp(circ(0,0,150),'rgba(190,225,255,.2)',34);g.strokeStyle='#E9B44C';g.lineWidth=18;g.stroke(circ(0,0,150));line([[-86,-60],[-40,-104]],'rgba(255,255,255,.8)',14)})}
 if(d>.5)at(540,1545,0,back((d-.5)/.25),()=>{const s='RE-CREATION · SOURCE: SIOUX CITY PUBLIC MUSEUM',w=tw(s,31,{f:'Elite'})+50;shp(rr(-w/2,-30,w,60,10),'rgba(20,10,60,.85)',5);txt(s,0,2,31,{f:'Elite',c:'#F4ECD8'})})}
// linea de tiempo
function s6c(t){const u=t-T.seven,b=t-T.before,r=t-T.raf,k1=shake(t,T.seven+.12,30,.45),k2=shake(t,T.before+.12,46,.6);setCam({z:.02+.06*smooth(u/2.6)+.05*eOut(b/.3),sx:k1[0]+k2[0],sy:k1[1]+k2[1],r:b>0?.012*Math.exp(-b*6)*sin(b*50):0});
 layer(6,()=>{fillR(-400,-400,W+800,H+800,b>0?lg(0,0,0,H,'#3a0a3e','#8a1c3e','#2a0a44'):lg(0,0,0,H,'#120c48','#2a1f78','#1a1258'));alpha(b>0?.22:.1,()=>rays(540,820,t,20,b>0?'#FF5A4A':'#7F6BFF',1))});
 if(b>.1)speed(t,540,820,18,'#FFD9C8',.16);
 layer(2.4,()=>{const L=[222,960],R=[785,960],n=7;
  // arco con 7 saltos
  const prog=inv(.12,.82,u)*7;g.save();g.setLineDash([4,26]);line([[L[0]+110,1000],[R[0]-110,1000]],'rgba(255,246,223,.35)',8);g.restore();
  for(let i=0;i<7;i++){const x0=lerp(L[0],R[0],i/7),x1=lerp(L[0],R[0],(i+1)/7),q=clamp(prog-i);if(q<=0)continue;for(const[c,w]of[[INK,22],[b>0?'#FF5A4A':GOLD,11]]){g.beginPath();for(let j=0;j<=16*q;j++){const v=j/16;const X=lerp(x0,x1,v),Y=770-120*sin(PI*v);j?g.lineTo(X,Y):g.moveTo(X,Y)}g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()}if(q>=.5){const m=(x0+x1)/2;at(m,606,0,back((q-.5)/.5),()=>{shp(circ(0,0,32),b>0?RED:'#37B7A5',7);txt(String(i+1),0,3,38,{c:CREAM})})}}
  calpage(L[0],L[1],1.22*back(u/.22,1.3),'17',{r:-.05});if(u>.45)calpage(R[0],R[1],1.22*back((u-.45)/.25,1.3),'24',{r:.05,c:'#2E8B57'});
  // escritura / bombo debajo de cada fecha
  at(L[0],1300,0,back((u-.2)/.25),()=>{deed(0,0,.3,-.05)});if(u>.6)at(R[0],1290,0,back((u-.6)/.25),()=>{ticket(0,0,.56,.07,{sh:1,stamp:.9})});
  at(L[0],1488,0,back((u-.3)/.2),()=>{shp(rr(-130,-40,260,80,12),RED,8);txt('DEED',0,3,52,{c:CREAM})});if(u>.7)at(R[0],1488,0,back((u-.7)/.2),()=>{const p=r>0?1+.18*sin(clamp(r/.25)*PI):1;g.scale(p,p);shp(rr(-140,-40,280,80,12),'#2E8B57',8);txt('RAFFLE',0,3,52,{c:CREAM})})});
 slam('SEVEN DAYS',540,250,158,u,{r:-.03,c:CREAM});if(b>0)slam('BEFORE',540,440,212,b,{r:.02,c:GOLD,sh:'#8a1020'});
 for(const[q,m]of[[u,.12],[b,.6]])if(q>.1&&q<.2)fillR(0,0,W,H,`rgba(255,240,210,${m*(1-(q-.1)/.1)})`)}
// deuda
function s6d(t){const u=t-T.owed,o=t-WT(/^owed$/);setCam({z:.06+.16*smooth(u/2.4),x:lerp(-20,20,u/2.4),y:-20});room(t,{c1:'#3a1f6e',c2:'#432680'});
 layer(2.2,()=>{shadow(280,1400,170,30,.5);shadow(790,1400,190,30,.5);const n=t-PS(34);
  person(PEIRCE,268,1395-440*1.16,1.16,t,{legs:{},ex:exm('worry','smug',0),lx:8*(sin(u*3)>0?1:-.6),turn:.35,tilt:.03*sin(t*12),hy:2*sin(t*26),armL:{x:-120,y:206,pose:'relax',bend:.5},armR:{x:52,y:lerp(180,26,smooth(u/.3))+5*sin(t*18),pose:'relax',bend:-.99}});
  for(let i=0;i<4;i++){const v=(u*1.4+i/4)%1;at(268+(i%2?1:-1)*(98+30*v),1395-440*1.16-180+190*v,0,1,()=>shp('M0-20C14 0 16 12 0 18C-16 12-14 0 0-20Z','#8FD3FF',5))}
  person(BARB,790,1395-440*1.2,1.2,t,{legs:{},ex:exm('smug','sly',(o)/.2),lx:-11,turn:-.6,tilt:-.03+.03*sin(t*3),armL:{x:-172,y:lerp(68,56,back((u-.1)/.3))-8*max(0,sin(o*14))*(o>0&&o<.7?1:0),pose:'pinch',abs:-1.62,held:()=>at(-6,-110,.04*sin(t*5),1.15,()=>{shp(rr(-88,-104,176,214,6),'#F4ECD8',8);txt('I.O.U.',0,-52,54,{f:'Rye',c:RED});line([[-60,-10],[60,-10]],'rgba(26,25,24,.4)',5);line([[-60,16],[40,16]],'rgba(26,25,24,.4)',5);txt('Peirce',6,56,48,{f:'Script',c:'#2a2a6a'})}),hd:44},armR:{x:128,y:196,pose:'fist',bend:-1,hd:26,held:()=>cane(t)}})});
 fillR(0,0,W,H,'rgba(20,6,60,.16)');tag('“I TOOK 2,500 CHANCES”','WILLIAM BARBOUR TO THE PRESS, JANUARY 1901',540,270,u-.55,{sz:62,r:.012})}
// ================= 7 FINAL (enlaza con el cuadro 0)
function s7(t){const u=t-T.end,G=t-T.give,X=t-T.scam,lp=inv(END-.42,END,t),e=eIO(lp);
 setCam({z:lerp(.12+.1*smooth(u/4),0,e),y:lerp(-20,-60,e),x:16*sin(u*.9)*(1-e),r:.006*sin(t)*(1-e)});
 const off=inv(T.scam+.1,END-.5,t);exterior(t,{lit:1-.9*smooth(off),bulbs:1-smooth(off),red:X>0?.55*(1-e)*clamp(X/.15):0});
 if(X>0)fillR(0,0,W,H,`rgba(60,4,40,${.30*clamp(X/.2)*(1-e)})`);fillR(0,0,W,H,`rgba(10,5,48,${.30+.12*e})`);
 layer(1.9,()=>{for(let i=0;i<7;i++){const x=((i*260+t*50)%1900)-400;g.fillStyle=rg(x,1560,380,[0,'rgba(170,160,240,.22)'],[1,'rgba(170,160,240,0)']);g.fillRect(x-380,1180,760,760)}});
 // boleto delante de camara; al final gira y se vuelve la moneda del comienzo
 const inn=back(u/.45,1.2),y=lerp(1900,830,inn)+16*sin(t*2.1),tilt=-.07+.05*sin(t*1.4),pul=1+.05*max(sin(clamp(G/.25)*PI),sin(clamp(X/.25)*PI));
 glow(540,830,820,X>0?'#FF5A4A':G>0?'#6CFFB0':'#FFC45A',.42*(1-e*.4));alpha(e,()=>{rays(540,830,0,14,'#FFD25A',.35*.5)});
 if(lp<.5){const f=eIn(lp/.5)*PI/2;ticket(540,lerp(y,830,lp*2),1.5*pul,tilt*(1-lp*2),{flip:f,sh:lp<=0,stamp:lp>0?0:.8*back((u-.4)/.22)})}
 else{const q=eOut((lp-.5)/.5);coin(540,830,2.02*lerp(.8,1,q),lerp(-PI/2,0,q),.12*q,{gl:.5})}
 slam('GIVEAWAY',540,255,150,lp>0?0:G,{r:-.035,c:'#8CF0B4'});if(X>-.35&&lp<=0)slam('OR',540,410,112,X+.3,{r:-.04});if(lp<=0)slam('SCAM?',540,1200,226,X,{r:.03,c:'#FF6A55',sh:'#5a0a20'});
 }
// ================= montaje
const SC=[['s1',0,s1],['s2',T.s2,s2,'coin'],['s2b',T.press,s2b,'whipU'],['s3a',T.booth,s3a,'ticket'],['s3b',T.dream,s3b,'whipU'],['s4a',T.draw,s4a,'whip'],['s4b',T.bert,s4b,'whip'],['s4c',T.win,s4c,'flash'],['s5a',T.scr,s5a,'cut'],['s5b',T.lost,s5b,'whip'],['s5c',T.barb,s5c,'whip'],['s6',T.susp,s6,'dark'],['s6c',T.seven,s6c,'zoom'],['s6d',T.owed,s6d,'whip'],['s7',T.end,s7,'dark']];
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
const POST=t=>{const i=SC[sceneAt(t)][0];return i==='s5a'?{bloom:.12,vig:.8}:i==='s6'?{bloom:.18,vig:.75}:i==='s6d'?{bloom:.22,vig:.7}:i==='s4c'?{bloom:.34,vig:.12}:i==='s7'?{bloom:.3,vig:.5+.0*t}:i==='s1'?{bloom:.32,vig:.45}:{bloom:.26,vig:.45}};
// ventanas de motion blur (obturador ~180 grados, 5 submuestras)
const BL=[[0,HIT+.12]];SC.forEach(s=>{if(/whip|zoom|ticket|coin/.test(s[3]||''))BL.push([s[1]-TD,s[1]+TD])});[T.press+.0,T.well].forEach(x=>BL.push([x,x+.2]));BL.push([T.scr,T.scr+.42],[END-.42,END]);[T.seven,T.before].forEach(x=>BL.push([x,x+.16]));
const acc=document.createElement('canvas');acc.width=W;acc.height=H;const ag=acc.getContext('2d');
function draw(t,o={}){const c0=C.getContext('2d');g=c0;const bl=!o.fast&&BL.some(([a,b])=>t>=a&&t<b);
 if(bl){const n=t>END-.43||t<HIT+.12?6:SC.some(s=>/whip|zoom|ticket|coin/.test(s[3]||'')&&abs(t-s[1])<TD)?16:6,sh=.5/60;for(let i=0;i<n;i++){base(t+(i/n)*sh*1.6);ag.globalAlpha=1/(i+1);ag.drawImage(C,0,0)}g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(acc,0,0)}else base(t);
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';post(t,POST(t));if(o.cap!==0)captions(t)}
