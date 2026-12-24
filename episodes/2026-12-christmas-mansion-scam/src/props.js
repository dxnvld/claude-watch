// ---------- MANSION (torre almenada, gablete, chimeneas, porche de piedra, puerta roja). Base en y=0, ancho ~960.
const Q=['#B9719A','#A9628F','#C47FA4','#9C5887'];
function stones(p,seed=0,base='#B06A95'){shp(p,base,0);clip(p,()=>{for(let r=0;r<34;r++){const y=-900+r*28;let x=-560+(r%2)*22;for(let i=0;x<560;i++){const w=34+rnd(r*31+i+seed)*34;g.fillStyle=Q[Math.floor(rnd(r*17+i*3+seed)*4)];g.beginPath();g.roundRect(x+1.5,y+1.5,w-3,25,5);g.fill();g.fillStyle='rgba(255,220,240,.13)';g.fillRect(x+5,y+4,w-10,4);x+=w}}})}
const WINS=[];// [x,y,w,h,arch]
function win(x,y,w,h,a=1){WINS.push([x,y,w,h,a]);const p=winP(x,y,w,h,a);shp(p,'#1d1750',0);g.strokeStyle='#E9C9DC';g.lineWidth=15;g.stroke(p);shp(p,'#221b5c',6);line([[x,y-h+(a?0:0)],[x,y]],INK,5);line([[x-w/2,y-h*.5],[x+w/2,y-h*.5]],INK,5);shp(rr(x-w/2-12,y-2,w+24,13,4),'#F3DCE8',5)}
function winP(x,y,w,h,a){const p=new Path2D();if(a){p.moveTo(x-w/2,y);p.lineTo(x-w/2,y-h+w/2);p.arc(x,y-h+w/2,w/2,PI,0);p.lineTo(x+w/2,y);p.closePath()}else p.rect(x-w/2,y-h,w,h);return p}
function crenel(x0,x1,y,n,c='#A9628F'){const w=(x1-x0)/(2*n-1);const p=new Path2D();p.moveTo(x0,y+34);for(let i=0;i<n;i++){const a=x0+i*2*w;p.lineTo(a,y-34);p.lineTo(a+w,y-34);if(i<n-1){p.lineTo(a+w,y);p.lineTo(a+2*w,y)}}p.lineTo(x1,y+34);p.closePath();shp(p,c,8);for(let i=0;i<n;i++)shp(`M${x0+i*2*w-3} ${y-30}Q${x0+i*2*w+w/2} ${y-54} ${x0+i*2*w+w+3} ${y-30}Z`,'#EEF3FF',5)}
function chimney(x,y,h,w=54){const p=rr(x-w/2,y-h,w,h+40,3);stones(p,x);shp(p,null,8);shp(rr(x-w/2-10,y-h-18,w+20,26,5),'#8C4E7A',7);shp(`M${x-w/2-12} ${y-h-16}Q${x} ${y-h-44} ${x+w/2+12} ${y-h-16}Z`,'#EEF3FF',5)}
function mansionBase(){WINS.length=0;
 chimney(-250,-640,170,58);chimney(30,-620,210,62);chimney(160,-600,130,50);
 // cuerpo central y tejado
 shp('M-120-540L-40-700L250-700L330-540Z','#3B3280',8);clip('M-120-540L-40-700L250-700L330-540Z',()=>{for(let i=0;i<7;i++)line([[-140,-556-i*24],[340,-556-i*24]],'rgba(20,12,70,.4)',4)});shp('M-52-700Q100-736 262-700L246-672Q190-690 150-668Q100-690 60-668Q0-690-34-672Z','#EEF3FF',6);
 let p=rr(-140,-550,470,550,0);stones(p,3);shp(p,null,8);
 // ala izquierda con gablete
 p=p2('M-430 0L-430-520L-275-770L-120-520L-120 0Z');stones(p,7);clip(p,()=>{g.fillStyle='rgba(48,14,92,.25)';g.fillRect(-170,-800,60,800)});shp(p,null,8);
 shp('M-456-500L-275-794L-94-500L-122-486L-275-734L-428-486Z','#4A3F96',8);shp('M-460-506L-275-806L-90-506L-112-508Q-130-540-150-548Q-170-610-196-632Q-230-712-275-748Q-320-712-352-634Q-380-610-400-548Q-424-540-438-508Z','#EEF3FF',6);
 shp(circ(-275,-596,40),'#1d1750',0);g.strokeStyle='#E9C9DC';g.lineWidth=14;g.stroke(circ(-275,-596,40));shp(circ(-275,-596,40),'#221b5c',6);line([[-315,-596],[-235,-596]],INK,5);line([[-275,-636],[-275,-556]],INK,5);
 win(-352,-330,76,150);win(-198,-330,76,150);win(-352,-90,80,140,0);win(-198,-90,80,140,0);
 win(-60,-330,66,140);win(44,-330,66,140);
 shp(rr(-444,-500,340,16,3),'#8C4E7A',6);
 // torre redonda derecha
 p=rr(196,-760,232,760,0);stones(p,11,'#A9628F');clip(p,()=>{g.fillStyle=lg(196,0,428,0,[0,'rgba(48,14,92,.34)'],[.25,'rgba(48,14,92,0)'],[.5,'rgba(255,214,236,.16)'],[.7,'rgba(48,14,92,.05)'],[1,'rgba(40,10,86,.55)']);g.fillRect(196,-760,232,760)});shp(p,null,8);
 shp(rr(182,-560,260,22,5),'#8C4E7A',7);shp(rr(182,-300,260,22,5),'#8C4E7A',7);
 win(262,-600,50,120);win(362,-600,50,120);win(262,-350,56,140);win(362,-350,56,140);win(312,-70,96,150,0);
 crenel(176,448,-790,5);
 // porche
 shp('M-160-216L-196-160L176-160L150-216Z','#3B3280',8);shp('M-166-218L150-222L172-184Q140-196 110-176Q70-196 30-176Q-14-196-54-176Q-94-196-130-176Q-164-190-190-168Z','#EEF3FF',6);
 shp(rr(-190,-164,362,34,4),'#A9628F',7);
 shp(rr(-178,-130,340,130,0),'#241b5e',6);
 // puerta
 shp('M-74 0L-74-112Q-14-150 46-112L46 0Z','#F3DCE8',7);shp('M-58 0L-58-104Q-14-132 30-104L30 0Z','#C92F2A',7);line([[-14,0],[-14,-118]],INK,5);shp(rr(-48,-92,24,40,8),'#FFC76B',5);shp(rr(-4,-92,24,40,8),'#FFC76B',5);shp(circ(-22,-36,5),GOLD,3);shp(circ(-6,-36,5),GOLD,3);
 for(const x of[-168,-104,76,140]){p=rr(x-15,-134,30,134,4);stones(p,x);shp(p,null,7);shp(rr(x-22,-140,44,16,4),'#F3DCE8',6);shp(rr(x-22,-14,44,16,4),'#F3DCE8',6)}
 for(let i=0;i<3;i++)shp(rr(-96-i*20,-6+i*16,164+i*40,18,3),mix('#E3B9D0','#8C6BB0',i*.2),6);
 // guirnaldas verdes
 g.beginPath();g.moveTo(-184,-134);for(let i=0;i<4;i++)g.quadraticCurveTo(-140+i*88,-92,-96+i*88,-134);g.strokeStyle=INK;g.lineWidth=24;g.lineCap='round';g.stroke();g.strokeStyle='#2E8B57';g.lineWidth=13;g.stroke();
 for(const[x,y,r]of[[-275,-452,20],[312,-255,20]]){g.beginPath();g.arc(x,y,r,0,TAU);g.strokeStyle=INK;g.lineWidth=24;g.stroke();g.strokeStyle='#2E8B57';g.lineWidth=14;g.stroke();for(let i=0;i<7;i++){const a=i*TAU/7;shp(circ(x+cos(a)*r,y+sin(a)*r,4),RED,0)}shp(`M${x} ${y+r}l-20-12v26zM${x} ${y+r}l20-12v26z`,RED,5);shp(circ(x,y+r,7),RED,5)}}
const LINES=[[[-442,-496],[-275,-770]],[[-275,-770],[-108,-496]],[[182,-744],[442,-744]],[[-190,-150],[172,-150]],[[182,-536],[442,-536]],[[-116,-536],[186,-536]]];
const BULB=['#FF5A4A','#FFC93C','#4FE0B0','#FF8AD0','#7FB2FF'];
// lit: 0..1 ventanas encendidas; wave = tiempo desde que se encienden en cascada
function mansion(x,y,s,t,o={}){const{lit=1,seq=null,dark=0,bulbs=1}=o;at(x,y,0,s,()=>{const cv=cached('mansion',1000,980,1.7,()=>{g.translate(500,900);mansionBase()});g.drawImage(cv,-500,-900,1000,980);
  WINS.forEach((w,i)=>{const on=seq==null?lit:lit*clamp((seq-i*.045)/.12),f=on*(.9+.1*nz(t*3+i,i));if(f<=0)return;const p=winP(...w);g.save();g.globalAlpha*=f;clip(p,()=>{const X=w[0],Y=w[1];g.fillStyle=lg(0,Y-w[3],0,Y,'#FFE9A0','#FFB43C');g.fillRect(X-w[2],Y-w[3]-20,w[2]*2,w[3]+20);g.fillStyle='rgba(200,60,40,.35)';g.beginPath();g.moveTo(X-w[2]/2,Y-w[3]);g.quadraticCurveTo(X-w[2]*.1,Y-w[3]*.6,X-w[2]/2,Y-w[3]*.2);g.fill();g.beginPath();g.moveTo(X+w[2]/2,Y-w[3]);g.quadraticCurveTo(X+w[2]*.1,Y-w[3]*.6,X+w[2]/2,Y-w[3]*.2);g.fill()});line([[w[0],w[1]-w[3]],[w[0],w[1]]],INK,5);line([[w[0]-w[2]/2,w[1]-w[3]*.5],[w[0]+w[2]/2,w[1]-w[3]*.5]],INK,5);shp(p,null,6);g.restore();glow(w[0],w[1]-w[3]/2,w[3]*.95,'#FFA63C',.34*f)});
  const f2=seq==null?lit:lit*clamp(seq/.3);if(f2>0){shp(circ(-275,-596,37),rgba('#FFD982',f2),0);line([[-312,-596],[-238,-596]],INK,5);line([[-275,-633],[-275,-559]],INK,5);glow(-275,-596,110,'#FFA63C',.3*f2);glow(-14,-60,150,'#FF9A4A',.45*f2)}
  if(dark){g.save();g.globalCompositeOperation='source-atop';g.restore()}
  if(bulbs)LINES.forEach((L,k)=>{const[a,b]=L,n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/27),pt=i=>{const u=i/n;return[lerp(a[0],b[0],u),lerp(a[1],b[1],u)+10*abs(sin(u*n*PI/4))]};line([...Array(n+1)].map((_,i)=>pt(i)),'#0f3a2c',4);for(let i=0;i<=n;i++){const on=(seq==null?1:clamp((seq-.3-i*.012-k*.05)/.05))*bulbs,tw=.55+.45*(sin(t*5+i*2.1+k)>0?1:.25),q=pt(i),c=BULB[(i+k)%5];if(on<=0)continue;g.fillStyle=mix('#2a2050',c,on*(.5+.5*tw));g.strokeStyle=INK;g.lineWidth=2.5;g.beginPath();g.ellipse(q[0],q[1]+7,6,8,0,0,TAU);g.fill();g.stroke();if(i%2==0)glow(q[0],q[1]+7,34,c,.5*on*tw)}})})}
function pine(x,y,s,t,o={}){at(x,y,.012*sin(t*1.3+x),s,()=>{shp(rr(-14,-30,28,40,4),'#5a2f4a',7);for(let i=0;i<4;i++){const Y=-20-i*62,w=120-i*24;const p=shp(`M${-w} ${Y}Q${-w*.4} ${Y-50} 0 ${Y-122}Q${w*.4} ${Y-50} ${w} ${Y}Q${w*.5} ${Y+18} 0 ${Y+16}Q${-w*.5} ${Y+18} ${-w} ${Y}Z`,o.c||'#1F6B63',7);clip(p,()=>{g.fillStyle=SHD;g.fillRect(w*.2,Y-140,w,170)});shp(`M${-w*.55} ${Y-52}Q${-w*.2} ${Y-72} 0 ${Y-122}Q${w*.25} ${Y-72} ${w*.5} ${Y-48}Q${w*.2} ${Y-62} 0 ${Y-46}Q${-w*.25} ${Y-62} ${-w*.55} ${Y-52}Z`,'#EEF3FF',5)}
  if(o.deco){for(let i=0;i<16;i++){const r=Math.floor(i/4),w=(100-r*24)*.8,X=-w+((i%4)+.5)*w/2,Y=-22-r*62+6*sin(i*2);const c=BULB[i%5],on=sin(t*4+i*1.9)>-.2?1:.35;shp(circ(X,Y,9),mix('#30205a',c,.4+.6*on),4);glow(X,Y,34,c,.5*on)}star(0,-342,34,GOLD,t)}})}
function star(x,y,r,c,t){glow(x,y,r*4,c,.7+.2*sin(t*6));const p=new Path2D();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.45:r;i?p.lineTo(x+cos(a)*q,y+sin(a)*q):p.moveTo(x+cos(a)*q,y+sin(a)*q)}p.closePath();shp(p,c,6)}
function moon(x,y,r){glow(x,y,r*4.2,'#9fb4ff',.5);shp(circ(x,y,r),'#FFF1C9',0);clip(circ(x,y,r),()=>{g.fillStyle='rgba(230,180,120,.35)';for(const q of[[-.3,-.3,.22],[.35,.1,.16],[-.1,.45,.2],[.3,-.5,.1]])g.fill(circ(x+q[0]*r,y+q[1]*r,q[2]*r));g.fillStyle='rgba(90,60,150,.22)';g.beginPath();g.arc(x+r*.45,y+r*.2,r,0,TAU);g.fill()})}
function sky(t,o={}){fillR(-300,-300,W+600,H+600,lg(0,0,0,H*.8,...(o.c||['#0d0a3a','#2a1f78','#5a3aa8','#b0609f'])));g.save();for(let i=0;i<90;i++){const a=.35+.65*abs(sin(t*(.6+rnd(i))+i));g.globalAlpha=a*.8;g.fillStyle='#fff3d6';g.fillRect(rnd(i*3)*1500-200,rnd(i*5)*900-100,3+rnd(i)*3,3+rnd(i)*3)}g.restore()}
function clouds(t,y,c,a=1){g.save();g.globalAlpha*=a;g.fillStyle=c;for(let i=0;i<5;i++){const x=((i*430+t*12)%2100)-500,Y=y+60*sin(i*2.3);g.beginPath();for(const q of[[0,0,70],[70,-26,86],[160,-6,74],[230,16,50],[-60,18,46]]){g.moveTo(x+q[0]+q[2],Y+q[1]);g.arc(x+q[0],Y+q[1],q[2],0,TAU)}g.fill()}g.restore()}
function hills(y,c,c2,seed=0){const p=new Path2D();p.moveTo(-400,y);for(let i=0;i<=24;i++)p.lineTo(-400+i*80,y-40*nz(i*.45,seed)-20*sin(i*.7+seed));p.lineTo(1600,H+500);p.lineTo(-400,H+500);p.closePath();g.fillStyle=lg(0,y-60,0,y+500,c,c2);g.fill(p)}
// ---------- MONEDA 3D: dolar Morgan de 1900 (dibujo propio). a = giro, eje vertical inclinado
const SV={hi:'#FFF4C4',lt:'#FFE595',md:'#F2B632',dk:'#B06C16',ink:'#7A430C'};
function relief(p,f,d=5){if(typeof p==='string')p=p2(p);g.save();g.translate(d,d*1.2);g.fillStyle='rgba(110,56,6,.55)';g.fill(p);g.restore();g.save();g.translate(-d*.6,-d*.6);g.fillStyle='rgba(255,250,214,.95)';g.fill(p);g.restore();g.fillStyle=f;g.fill(p);g.strokeStyle=SV.ink;g.lineWidth=2.5;g.lineJoin='round';g.stroke(p)}
function ringTxt(s,r,a0,fl,sz=33){const st=(fl?-1:1)*sz*.0046;[...s].forEach((c,i)=>{const q=a0+(i-(s.length-1)/2)*st;at(cos(q)*r,sin(q)*r,q+(fl?-PI/2:PI/2),1,()=>{txt(c,2,3,sz,{c:'rgba(110,56,6,.7)'});txt(c,-1.5,-1.5,sz,{c:'#FFF6CC'});txt(c,0,0,sz,{c:'#9A5A12'})})})}
function sstar(x,y,r){const p=new Path2D();for(let i=0;i<12;i++){const a=-PI/2+i*PI/6,q=i%2?r*.5:r;i?p.lineTo(x+cos(a)*q,y+sin(a)*q):p.moveTo(x+cos(a)*q,y+sin(a)*q)}p.closePath();relief(p,SV.lt,2)}
function coinFace(back){const R=200;shp(circ(0,0,R),lg(-R,-R,R,R,'#FFF2B8','#FFD04A','#D98A1C','#FFE08A'),0);for(let i=0;i<110;i++){const a=i*TAU/110;line([[cos(a)*(R-9),sin(a)*(R-9)],[cos(a)*(R-1),sin(a)*(R-1)]],'#B8741C',3)}
 g.strokeStyle='#B8701A';g.lineWidth=5;g.stroke(circ(0,0,R-13));g.fillStyle=rg(-60,-70,300,[0,'#FFD75E'],[.45,'#F0AC2A'],[1,'#C97A18']);g.fill(circ(0,0,R-15));g.strokeStyle='#fff';g.lineWidth=2.5;g.stroke(circ(0,0,R-18));
 if(!back){ringTxt('E·PLURIBUS·UNUM',R-38,-PI/2,0,26);ringTxt('1900',R-37,PI/2,1,40);for(let i=0;i<7;i++){const a=PI*.86+i*.125-.02;sstar(cos(a)*(R-37),sin(a)*(R-37),10)}for(let i=0;i<6;i++){const a=PI*.14-i*.125+.02;sstar(cos(a)*(R-37),sin(a)*(R-37),10)}
  g.save();g.scale(.98,.98);g.translate(-4,-6);
  // melena, gorro frigio, cara de perfil a la izquierda
  relief('M6-108C64-122 112-74 112-16C124 6 118 36 104 50C112 74 92 96 72 98C66 118 34 126 14 114L-30 40L-40-60Z',SV.md);
  relief('M-54-70C-46-112 14-134 58-112C104-90 120-40 102-4C86 18 60 14 44-4C22-34-14-50-54-52Z',SV.lt);
  relief('M-54-66C-62-50-66-40-66-30C-70-20-82-6-88 4C-88 10-80 11-74 11C-80 17-84 22-78 27C-82 32-82 38-74 41C-80 50-80 62-68 67C-54 72-38 66-28 72C-24 92-36 112-54 128C-14 142 30 138 62 126C44 104 40 82 46 56C50 20 20-30-20-52Z','#FFDC7C');
  // rizos
  for(const[x,y,r,q]of[[34,-6,24,0],[60,26,24,1],[78,58,20,2],[48,66,22,.6],[62,92,17,1.7],[18,28,17,.3],[88,14,17,1.2]]){relief(circ(x,y,r,r*.86),SV.md,2.5);g.strokeStyle='#9A5A12';g.lineWidth=3.5;g.beginPath();for(let i=0;i<=22;i++){const a=q+i*.42,k=r*(1-i/24)*.86;i?g.lineTo(x+cos(a)*k,y+sin(a)*k*.86):g.moveTo(x+cos(a)*k,y+sin(a)*k*.86)}g.stroke()}
  // diadema LIBERTY y corona de trigo/algodon
  relief('M-62-52C-30-60 8-40 38-10L28 4C2-24-30-40-64-36Z',SV.hi,3);for(const[c,i]of[...'LIBERTY'].map((c,i)=>[c,i])){const u=(i+.7)/7.4,X=lerp(-58,30,u),Y=-45+42*u*u;at(X,Y+1,.12+u*.7,1,()=>txt(c,0,0,14,{c:'#7A430C'}))}
  for(let i=0;i<6;i++){const u=i/5,X=lerp(-46,66,u),Y=-72-34*sin(u*PI*.8);at(X,Y,-1+u*1.5,1,()=>{relief('M0 0C-12-14-10-34 0-44C10-34 12-14 0 0Z',i%2?SV.hi:SV.lt,2.5);line([[0,-4],[0,-34]],'#B8741C',2.5)})}
  line([[88,84],[104,112]],SV.dk,8);
  // ojo, ceja, nariz, boca
  g.strokeStyle='#83480E';g.lineCap='round';g.lineWidth=5;g.beginPath();g.moveTo(-60,-26);g.quadraticCurveTo(-48,-34,-34,-27);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(-60,-13);g.quadraticCurveTo(-50,-21,-38,-12);g.quadraticCurveTo(-48,-7,-60,-13);g.stroke();g.fillStyle='#83480E';g.beginPath();g.arc(-52,-13,4,0,TAU);g.fill();g.lineWidth=3.5;g.beginPath();g.moveTo(-74,8);g.quadraticCurveTo(-66,8,-66,0);g.stroke();g.beginPath();g.moveTo(-78,27);g.quadraticCurveTo(-68,28,-60,24);g.stroke();
  g.fillStyle='rgba(160,90,20,.3)';g.beginPath();g.moveTo(-28,72);g.quadraticCurveTo(0,66,16,40);g.quadraticCurveTo(26,90,30,128);g.quadraticCurveTo(-10,120,-28,72);g.fill();g.restore()}
 else{ringTxt('UNITED·STATES·OF·AMERICA',R-36,-PI/2,0,25);ringTxt('ONE·DOLLAR',R-37,PI/2,1,34);
  for(const s of[-1,1]){g.save();g.scale(s,1);relief('M10-34C30-82 74-112 124-104C116-92 124-84 132-78C120-70 122-58 126-50C112-46 110-34 112-24C98-22 92-12 92 0C74 0 50 12 22 20Z',SV.lt);for(let i=0;i<5;i++)line([[28+i*8,-22+i*4],[66+i*13,-84+i*19]],'#B8741C',3.5);g.restore()}
  relief('M-26-40C-20-60 20-60 26-40L30 40C16 62-16 62-30 40Z',SV.md);for(let i=0;i<9;i++)line([[-14+(i%3)*14,-26+Math.floor(i/3)*20],[-8+(i%3)*14,-18+Math.floor(i/3)*20]],'#fff',3);
  relief('M-22 52L-34 92L0 80L34 92L22 52Z',SV.lt);relief('M22-48C22-86-22-92-24-68C-38-70-48-62-46-54C-34-58-28-52-22-44Z',SV.hi,4);g.fillStyle='#7A430C';g.beginPath();g.arc(-10,-68,4,0,TAU);g.fill();
  for(const s of[-1,1])for(let i=0;i<6;i++)at(s*(34+i*14),104-i*15-(i>3?6:0),s*(1.1-i*.12),1,()=>relief('M0 0C-7-8-7-18 0-26C7-18 7-8 0 0Z',SV.lt,2))}
 g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(-150,-140);g.lineTo(-70,-190);g.lineTo(120,190);g.lineTo(40,200);g.fill()}
function coin(x,y,s,a,tilt=0,o={}){const c=cos(a),back=c<0,th=34,sn=sin(a);at(x,y,tilt,s,()=>{const cf=cached('cf',440,440,2,()=>{g.translate(220,220);coinFace(0)}),cb=cached('cb',440,440,2,()=>{g.translate(220,220);coinFace(1)});
  const w=max(abs(c),.02),d=th*sn*(c<0?-1:1);const n=14;g.fillStyle=INK;for(const k of[-1,1]){g.beginPath();g.ellipse(k*d/2,0,200*w+9,209,0,0,TAU);g.fill()}g.fillRect(-abs(d)/2,-209,abs(d),418);
  for(let i=0;i<=n;i++){const u=i/n;g.fillStyle=mix('#A85414','#F2A93A',.5+.5*sin(u*PI));g.beginPath();g.ellipse(lerp(-d/2,d/2,u),0,200*w,200,0,0,TAU);g.fill()}
  if(abs(d)>6)for(let i=0;i<40;i++){const q=(i/40-.5)*PI,yy=sin(q)*198,xx=-Math.sign(d)*cos(q)*200*w;line([[xx-d/2,yy],[xx+d/2,yy]],'rgba(110,56,10,.5)',2.5)}
  g.save();g.translate(d/2,0);g.scale(w*(back?1:1),1);g.beginPath();g.arc(0,0,200,0,TAU);g.clip();g.drawImage(back?cb:cf,-220,-220,440,440);const sh=((a/PI)%1+1)%1;g.fillStyle=`rgba(255,255,255,${.5*Math.pow(abs(cos(a)),2)})`;g.beginPath();const X=lerp(-420,420,sh);g.moveTo(X-60,-220);g.lineTo(X+30,-220);g.lineTo(X+130,220);g.lineTo(X+40,220);g.fill();g.fillStyle=`rgba(90,30,40,${.38*(1-abs(c))})`;g.fillRect(-220,-220,440,440);g.restore();
  if(o.gl)glow(0,0,520,'#FFB43C',o.gl)})}
// ---------- BOLETO rosa (recreacion del original del museo; sin la fecha aplazada). 560x300 centrado
function ticketArt(num){const p=p2('M-280-150L280-150L280-34A34 34 0 0 0 280 34L280 150L-280 150L-280 34A34 34 0 0 0-280-34Z');shp(p,'#F7A9B8',9);clip(p,()=>{fillR(-280,-150,74,300,'#1c1440');for(let i=0;i<70;i++){g.fillStyle='rgba(160,40,80,.10)';g.fillRect(rnd(i)*560-280,rnd(i*3)*300-150,30*rnd(i*5),2)}});
 at(-243,0,-PI/2,1,()=>txt('Nº '+num,0,2,44,{f:'Elite',c:'#FFE3EA'}));g.strokeStyle='#8a2348';g.lineWidth=4;g.strokeRect(-192,-134,456,268);g.lineWidth=2;g.strokeRect(-184,-126,440,252);
 txt('THE PEIRCE MANSION',36,-96,35,{f:'Rye',c:'#5a1236',sx:.98});txt('Popular Purchase Fund',36,-55,31,{f:'Elite',c:'#5a1236'});txt('ONE CHANCE',30,4,56,{f:'Rye',c:'#B3203A'});txt('SIOUX CITY, IA. · 1900',36,62,30,{f:'Elite',c:'#5a1236'});line([[-150,92],[222,92]],'rgba(90,18,54,.4)',2);txt('Peirce',140,100,44,{f:'Script',c:'#2a1a6a'});txt('No.  '+num,-70,106,23,{f:'Elite',c:'#5a1236'})}
function ticket(x,y,s,r,o={}){const num=o.num||'35365',cv=cached('tk'+num,620,340,2,()=>{g.translate(310,170);ticketArt(num)});at(x,y,r,s,()=>{const f=o.flip||0,c=cos(f);g.scale(1,c||.01);if(o.sh){g.save();g.globalAlpha*=.4;g.fillStyle='#0a0630';g.translate(14,26);g.fill(rr(-280,-150,560,300,10));g.restore()}if(o.half){g.beginPath();const L=o.half<0;g.moveTo(L?-320:0,-180);g.lineTo(0,-180);for(let i=0;i<=12;i++)g.lineTo((i%2?16:-12)+30,-180+i*30);if(L){g.lineTo(-320,180)}else{g.lineTo(320,180);g.lineTo(320,-180)}g.clip()}g.drawImage(cv,-310,-170,620,340);if(c<0){fillR(-276,-146,552,292,'#E88FA2');txt('$1',0,0,170,{f:'Rye',c:'#B3203A'})}
  if(o.stamp)at(268,-150,.18,o.stamp,()=>{shp(circ(0,0,66),RED,8);txt('$1',0,4,66,{c:CREAM})})})}
function mini(x,y,s,r,f){at(x,y,r,s,()=>{g.scale(1,cos(f)*.92+.08);shp(rr(-60,-32,120,64,6),cos(f)>0?'#F7A9B8':'#E88FA2',6);g.fillStyle='#1c1440';g.fillRect(-57,-29,16,58);g.fillStyle='#8a2348';g.fillRect(-30,-16,74,7);g.fillRect(-20,-2,54,10);g.fillRect(-26,16,66,5)})}
function minicoin(x,y,s,a){at(x,y,0,s,()=>{g.scale(max(.12,abs(cos(a))),1);shp(circ(0,0,34),'#FFC93C',7);g.strokeStyle='#D8861C';g.lineWidth=4;g.stroke(circ(0,0,23));if(abs(cos(a))>.3)txt('$1',0,2,28,{c:'#8E4A10'})})}
// ---------- ESCRITURA (recreacion). 760x1000 centrado
function paper(w,h,seed=0,c='#F4ECD8'){const p=new Path2D(),n=22;for(let i=0;i<=n;i++){const X=-w/2+w*i/n;i?p.lineTo(X,-h/2+5*rnd(i+seed)):p.moveTo(X,-h/2)}for(let i=0;i<=n;i++)p.lineTo(w/2-5*rnd(i*3+seed),-h/2+h*i/n);for(let i=n;i>=0;i--)p.lineTo(-w/2+w*i/n,h/2-5*rnd(i*7+seed));for(let i=n;i>=0;i--)p.lineTo(-w/2+5*rnd(i*9+seed),-h/2+h*i/n);p.closePath();shp(p,c,8);clip(p,()=>{for(let i=0;i<9;i++){const x=(rnd(i+seed)-.5)*w,y=(rnd(i*2+seed)-.5)*h,r=80+160*rnd(i*4);g.fillStyle=rg(x,y,r,[0,'rgba(168,112,40,.16)'],[1,'rgba(168,112,40,0)']);g.fillRect(x-r,y-r,2*r,2*r)}for(let i=0;i<240;i++){g.fillStyle='rgba(110,70,30,.12)';g.fillRect((rnd(i*1.7)-.5)*w,(rnd(i*2.9)-.5)*h,2+8*rnd(i),1.5)}g.strokeStyle='rgba(120,80,40,.5)';g.lineWidth=30;g.globalAlpha=.25;g.stroke(p)});return p}
function deedArt(){paper(760,1000,5);const I='#1A1918';g.strokeStyle='#6a4a22';g.lineWidth=5;g.strokeRect(-345,-465,690,930);g.lineWidth=2;g.strokeRect(-333,-453,666,906);
 txt('WARRANTY DEED',0,-378,68,{f:'Rye',c:I});line([[-250,-328],[250,-328]],'#6a4a22',4);txt('THE PEIRCE MANSION',0,-292,34,{f:'Elite',c:I});txt('Sioux City, Iowa',0,-252,30,{f:'Elite',c:'#4a4038'});
 const L=(a,b,y)=>{txt(a,-296,y,30,{f:'Elite',c:'#6a5a48',al:'left'});txt(b,-296,y+50,52,{f:'Elite',c:I,al:'left'});line([[-296,y+82],[296,y+82]],'rgba(80,60,40,.5)',2.5)};
 L('FROM','John Peirce',-190);L('TO','William Barbour',-54);
 txt('DRAWN UP',-296,86,30,{f:'Elite',c:'#6a5a48',al:'left'});txt('December 17, 1900',0,154,62,{f:'Elite',c:I});
 for(let i=0;i<3;i++)line([[-296,232+i*30],[296-i*70,232+i*30]],'rgba(60,50,40,.28)',5);
 txt('Peirce',-160,378,84,{f:'Script',c:'#2a2a6a'});line([[-296,410],[-20,410]],'rgba(60,50,40,.6)',3);
 // sello
 g.save();g.translate(196,344);const p=new Path2D();for(let i=0;i<40;i++){const a=i*TAU/40,r=i%2?72:82;i?p.lineTo(cos(a)*r,sin(a)*r):p.moveTo(r,0)}p.closePath();shp(p,'#C83E2B',7);g.strokeStyle='rgba(255,210,180,.6)';g.lineWidth=4;g.stroke(circ(0,0,54));txt('IA',0,4,40,{f:'Rye',c:'#FFD9C8'});g.restore();
}
function deed(x,y,s,r){const cv=cached('deed',800,1040,2,()=>{g.translate(400,520);const G=glow;deedArt()});at(x,y,r,s,()=>g.drawImage(cv,-400,-520,800,1040))}
function calpage(x,y,s,d,o={}){at(x,y,o.r||0,s,()=>{shp(rr(-120,-130,240,270,16),'#F4ECD8',9);clip(rr(-120,-130,240,270,16),()=>fillR(-120,-130,240,70,o.c||RED));shp(rr(-120,-130,240,270,16),null,9);txt('DEC',0,-92,46,{c:CREAM});txt(d,0,46,150,{c:'#1A1918',sp:-6});for(const X of[-64,64]){shp(rr(X-9,-150,18,42,8),'#8d86c9',6)}})}
// ---------- interior
function wallpaper(c1,c2,t=0){fillR(-400,-400,W+800,1760,c1);g.fillStyle=c2;for(let i=-4;i<18;i++)g.fillRect(i*110,-400,52,1760);g.globalAlpha=.25;for(let i=-4;i<18;i++)for(let j=0;j<14;j++)txt('❦',i*110+26,-60+j*100,40,{f:'serif',c:'#ffd9ee'});g.globalAlpha=1}
function lamp(x,y,s,t,on=1){at(x,y,.03*sin(t*1.4),s,()=>{line([[0,-500],[0,0]],INK,14);line([[0,-500],[0,0]],GOLD,5);shp('M-90 40Q0-70 90 40Z','#E8432E',8);shp(circ(0,48,24),on>.5?'#FFE9A0':'#5a5480',6);glow(0,60,420,'#FFB04A',on*(.62+.05*nz(t*9)))})}
function bill(x,y,s,r,k=0){at(x,y,r,s,()=>{shp(rr(-75,-95,150,190,6),k%3==1?'#FBE3B0':'#F4ECD8',7);fillR(-71,-70,142,42,RED);txt('OVERDUE',0,-48,25,{c:CREAM});for(let i=0;i<4;i++)line([[-52,-6+i*20],[52-(i%2)*28,-6+i*20]],'rgba(26,25,24,.45)',5);txt('$'+(120+Math.floor(rnd(k*7)*860)),18,76,26,{f:'Elite',c:RED})})}
// cartera vacia; open 0..1 asoma el interior
function wallet(s=1,open=1){at(0,0,0,s,()=>{const h=78*open;if(open>0){shp(`M-96 -36L-88 ${-40-h}Q0 ${-52-h} 88 ${-40-h}L96 -36Z`,'#A8653A',8);shp(`M-80 -34L-74 ${-30-h*.86}Q0 ${-40-h*.86} 74 ${-30-h*.86}L80 -34Z`,'#2e130d',5);if(open>.6){txt('EMPTY!',0,-66,34,{c:'#FFD9A0'})}}
 shp(rr(-104,-42,208,112,16),'#8a4a2a',8);g.setLineDash([10,8]);g.strokeStyle='rgba(255,220,170,.6)';g.lineWidth=3.5;g.stroke(rr(-92,-30,184,88,9));g.setLineDash([]);line([[0,-40],[0,68]],'rgba(40,14,10,.55)',5);txt('J.P.',52,38,26,{f:'Elite',c:GOLD})})}
function bulbIdea(x,y,s,t,u){at(x,y,.06*sin(t*7),s*back(u/.3,2.4),()=>{glow(0,0,520,'#FFD24A',.95*clamp(u/.1));g.save();for(let i=0;i<10;i++){const a=i*TAU/10+t*.7,r=130+16*sin(t*12+i);line([[cos(a)*r,sin(a)*r],[cos(a)*(r+46),sin(a)*(r+46)]],INK,20);line([[cos(a)*r,sin(a)*r],[cos(a)*(r+46),sin(a)*(r+46)]],GOLD,9)}g.restore();shp('M-46 58C-52 24-84 8-84-32C-84-124 84-124 84-32C84 8 52 24 46 58Z','#FFE680',9);line([[-26,52],[-20,-12],[0,10],[20,-12],[26,52]],'#E08A1E',7);line([[-52,-52],[-34,-76]],'#fff',10);shp(rr(-40,56,80,18,6),'#C9C6F0',7);shp(rr(-34,72,68,18,6),'#A9A4DE',7);shp(rr(-22,88,44,14,6),'#6c65ad',6)})}
