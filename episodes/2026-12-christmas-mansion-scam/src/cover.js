function cover(){g=C.getContext('2d');g.setTransform(1,0,0,1,0,0);const t=12.34;setCam({z:.0});
 exterior(t,{ms:1.12,my:1290,mx:530,moonx:1010,moony:140,snowN:110});
 alpha(.5,()=>rays(540,900,1.1,18,'#FFD25A',.18));glow(520,1250,800,'#FFB04A',.35);
 shadow(330,1850,420,60,.5);
 person(BERT,352,1500,2.05,t,{ex:'shock',lx:8,ly:-2,tilt:-.05,noblink:1,armL:{x:-126,y:-40,pose:'open',abs:-1.95},armR:{x:178,y:-6,pose:'pinch',abs:-1.0}});
 const A=[352+178*2.05,1500-6*2.05];
 at(792,1246,0,1,()=>{glow(0,0,520,'#FFC45A',.55);ticket(0,0,.98,.10,{sh:1,num:'35365'})});
 at(1004,1056,.16,.74,()=>{shp(circ(0,0,88),RED,11);txt('$1',0,6,92,{c:CREAM})});
 // mano que sujeta el boleto por delante
 person2hand(352,1500,2.05,{x:178,y:-6,pose:'pinch',abs:-1.0});
 slam('$1',540,250,330,9,{r:-.05,c:GOLD});slam('MANSION?!',540,500,186,9,{r:-.03});
 snow(t,40,{sp:0,sz:14,seed:77,a:.8});post(t,{bloom:.3,vig:.35});}
function person2hand(x,y,k,o){at(x,y,0,k,()=>{const S=[84,34],c=[-1,1].map(b=>ik(S[0],S[1],o.x,o.y,104,104,b)),v=q=>q.e[0]+.6*q.e[1],q=v(c[0])>v(c[1])?c[0]:c[1];const hx=q.h[0]+cos(q.ang)*17,hy=q.h[1]+sin(q.ang)*17;const ny=[-sin(o.abs),cos(o.abs)],th=(ny[0]*-1+ny[1]*-.75)>=0?1:-1;hand('pinch',hx,hy,o.abs,th,SK.e,1,'front')})}
