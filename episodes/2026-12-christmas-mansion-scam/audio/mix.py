# Efectos + mezcla. Efectos: CC0 (Kenney, rubberduck/OpenGameArt) y sintetizados aqui; aplauso: FluidR3 GM.
import json,glob,os,shutil,subprocess,sys,numpy as np,soundfile as sf,librosa
from scipy.signal import butter,sosfilt,sosfiltfilt
SR=48000;T=json.load(open('times.json'));D=T['END'];N=int(D*SR);rng=np.random.default_rng(3)
SRC=os.environ.get('SFX_SRC')
def smp(name):
    p=f'sfx_cc0/{name}.ogg'
    if not os.path.exists(p):
        shutil.copy([f for f in glob.glob(SRC+'/**/'+name+'.ogg',recursive=True)][0],p)
    x=librosa.load(p,sr=SR)[0];x=x[np.argmax(abs(x)>.02*abs(x).max()):];return x/abs(x).max()
bus=np.zeros((N+SR*4,2));rev=np.zeros(N+SR*4);log=[]
def put(x,t,db=-9,pan=0,wet=.12,rate=1,name=''):
    if isinstance(x,str): name=x;x=smp(x)
    if rate!=1:x=librosa.resample(x,orig_sr=SR,target_sr=int(SR/rate))
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:len(bus)-i]*10**(db/20);a=(pan+1)*np.pi/4
    bus[i:i+len(x),0]+=x*np.cos(a)*1.2;bus[i:i+len(x),1]+=x*np.sin(a)*1.2;rev[i:i+len(x)]+=x*wet;log.append((round(t,2),name))
tt=lambda d:np.arange(int(d*SR))/SR
def band(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def whoosh(d=.42,f0=300,f1=3200,peak=.5):
    t=tt(d);x=rng.standard_normal(len(t));out=np.zeros(len(t));k=24
    for i in range(k):
        c=f0*(f1/f0)**(np.sin(np.pi*(i+.5)/k)) ;y=band(x,c*.7,min(c*1.5,20000));w=np.maximum(0,1-abs(t/d*k-(i+.5))/1.2);out+=y*w
    e=np.where(t/d<peak,(t/d/peak)**2.2,((1-t/d)/(1-peak))**1.8);out*=e;return out/abs(out).max()
def boom(d=1.1,f=95,f2=34,n=.35):
    t=tt(d);p=2*np.pi*np.cumsum(f2+(f-f2)*np.exp(-t*16))/SR;x=np.sin(p)*np.exp(-t*4.2);c=band(rng.standard_normal(len(t)),60,2600)*np.exp(-t*32);x=np.tanh(1.8*(x+n*c/abs(c).max()));return x/abs(x).max()
def riser(d,f0=200,f1=5000):
    t=tt(d);u=t/d;x=rng.standard_normal(len(t));o=np.zeros(len(t));k=20
    for i in range(k):
        c=f0*(f1/f0)**((i+.5)/k);o+=band(x,c*.8,c*1.25)*np.maximum(0,1-abs(u*k-(i+.5))/1.3)
    o*=u**2;return o/abs(o).max()
def ding(f=2100,d=1.2,dec=5):t=tt(d);x=sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*dec*q) for m,a,q in[(1,1,1),(2.76,.5,1.6),(5.4,.25,2.4),(8.9,.12,4)]);return x/abs(x).max()
def pop(f=620,d=.09):t=tt(d);x=np.sin(2*np.pi*np.cumsum(f*(1+1.4*t/d))/SR)*np.exp(-t*38);return x/abs(x).max()
def tick(f=2600):t=tt(.05);x=np.sin(2*np.pi*f*t)*np.exp(-t*160)+.4*rng.standard_normal(len(t))*np.exp(-t*420);return x/abs(x).max()
def slidew(f0,f1,d):t=tt(d);x=np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**(t/d)+14*np.sin(2*np.pi*7*t))/SR)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05);return x*.8
def flutter(d):t=tt(d);x=band(rng.standard_normal(len(t)),900,5200)*(.5+.5*np.sign(np.sin(2*np.pi*29*t)))*np.sin(np.pi*t/d);return x/abs(x).max()
def wind(d):
    t=tt(d);x=rng.standard_normal(len(t));o=sum(band(x,f*.85,f*1.15)*(.5+.5*np.sin(2*np.pi*r*t+q)) for f,r,q in[(320,.17,0),(520,.23,2),(850,.31,4)]);return o/abs(o).max()
# ---- musica: scratch con la propia pista
M=librosa.load('music_raw.wav',sr=SR,mono=False)[0].T;M=np.pad(M,((0,max(0,N+SR-len(M))),(0,0)))[:N+SR]
sc=int(T['scr']*SR);d=.44;t=tt(d);vel=np.interp(t,[0,.03,.07,.12,.16,.21,.25,.30,.36,.44],[1,-3.4,-4.2,1.2,4.6,3.2,-3.6,-4.4,2.6,0]);pos=sc+np.cumsum(vel);idx=np.clip(pos,0,len(M)-2)
scr=np.stack([np.interp(idx,np.arange(len(M)),M[:,c]) for c in(0,1)],1);hiss=band(rng.standard_normal(len(t)),700,5200);hiss*=abs(vel)/4.6;hiss/=abs(hiss).max()
m=M.copy();f=int(.004*SR);k0=int(T['well']*SR);m[sc:k0]*=0;m[k0:k0+10*f]*=np.linspace(0,1,10*f)[:,None]
scratch=scr/abs(scr).max()*.75+hiss[:,None]*.55;scratch*=np.minimum(1,(d-t)/.03)[:,None]
# ---- lista de efectos
H=T['HIT'];w=lambda t,db=-13,**k:put(whoosh(**k),t,db,name='whoosh')
def spin(d,ph=0): # moneda girando: el brillo pulsa con cada cara (9.2 rad/s, igual que la imagen)
    t=tt(d);am=.25+.75*abs(np.cos(9.2*t+ph))**3;x=sum(a*np.sin(2*np.pi*f*t+q) for f,a,q in[(2350,.6,0),(3720,.4,1),(6480,.3,2),(9150,.14,3)]);return x*am/1.5
put(spin(H)*np.linspace(1,.55,int(H*SR)),0,-19,wet=.35,name='giro metalico')
for i in range(6): put(whoosh(.24,500,4200),.02+i*.171,-19+i*.6,(-.5 if i%2 else .5),name='giro moneda')
put(whoosh(.36,4000,350,.85),H-.36,-10,name='caida');put(boom(1.4,95,31),H,-3,wet=.25,name='IMPACTO');put('chips-collide-1',H+.01,-8);put(ding(1750,1.6,4),H+.02,-13,wet=.4,name='moneda');put('sfx100v2_stones_02',H+.02,-14)
for i in range(13): put(tick(1500+90*i),H+.03+i*.045,-20,(i/6-1)*.6,name='luz')
put(whoosh(.2,600,3000,.8),H+.38,-15,name='texto');put(boom(.6,120,50),H+.62,-8,name='golpe texto')
for i in range(14): put(ding(4300+300*(i%3),.18,30),T['xmas']+i*.14,-25+(i%2)*-3,.7-i*.1,name='cascabel')
o=T['one']-.1;put(whoosh(.35,400,4000,.8),o-.1,-11,name='salta la moneda');put(ding(2350,1.6,3.5),o+.05,-13,wet=.4,name='ONE');put(boom(.6,125,52),o+.1,-9,name='pulso');put(spin(.7)*np.linspace(1,0,int(.7*SR)),o,-20,name='giro metalico')
S=T['s2'];F=T['flip'];put('sfx100v2_air_02',S-.2,-14);put('chips-handle-6',S-.12,-15);w(S-.17,-12,d=.36)
put(pop(500),S+.0,-14,name='placa');put('dropLeather',S+.25,-9,name='abre cartera')
for i in range(9): put(['paper_01','paper_02','card-place-1'][i%3],S+.22+i*.15,-18,(-1)**i*.6)
put('cloth3',F,-10);put(flutter(1.05),F+.2,-19,.4,name='polilla')
for i in range(2): put('cloth1' if i%2 else 'cloth4',F+.3+i*.26,-17,.4,rate=1.2)
put(tick(2900),F+.82,-9,.4,name='boton');put(tick(3100),F+.94,-14,.4,name='boton')
B=T['broke'];put('switch_02',B-.02,-9);put(boom(.9,110,42),B+.1,-5,name='BROKE!')
for k,p in(('cloth3',-.3),('cloth1',.3)): put(k,B+.22,-9,p)
for i in range(22): put(['paper_01','paper_02','card-place-1','paper_03','card-place-3','paper_04'][i%6],B+.1+i*.035,-17,((i*37)%20)/10-1,rate=.85+.3*((i*7)%10)/10)
I=T['plan'];put(ding(1320,1.6,3.2),I+.05,-12,wet=.4,name='IDEA');put(ding(1980,1.4,3.6),I+.12,-14,wet=.4,name='idea2');put('switch_01',I+.03,-9)
put('card-fan-2',I+.08,-12);put(whoosh(.5,300,4200,.2),I+.07,-12,name='papeles vuelan')
for i in range(5): put('bookFlip1' if i%2 else 'paper_02',I+.12+i*.07,-13,(-1)**i*.5)
P=T['press'];w(P-.17,-10,d=.36);x=smp('sfx100v2_loop_machine_02')[:int((T['booth']-P+.1)*SR)];x=x*np.minimum(1,np.arange(len(x))/2400)*np.minimum(1,(len(x)-np.arange(len(x)))/4800);put(x,P,-17,name='maquina')
for i in range(17): put(['card-slide-1','card-slide-3','card-place-2','card-slide-6'][i%4],P+.12+i*.15,-14,.3)
for i in range(9): put('metalLatch' if i%2 else 'machine_02',P+.05+i*.28,-17,-.3)
put(boom(.6,120,50),P+.22,-9,name='RAFFLE');put(boom(.6,120,50),T['buck']+.12,-9,name='$1');put('handleCoins',T['buck']+.1,-9)
B=T['booth'];w(B-.17,-9,d=.38);put('card-slide-7',B-.1,-10)
for i in range(2): put('chips-collide-'+str(i%4+1),B+.39+i*.62,-12,.35);put('card-slide-2',B+.68+i*.62,-13,.35)
for i in range(8): put(f'footstep0{i%10}',B+.1+i*.17,-20,-.4)
for i in range(3): put(pop(500+90*i),B+.14+i*.18,-15,-.5+.3*i,name='burbuja')
y=T['forty']-.05
for i in range(24): put(tick(1800+35*i),y+i*.038,-19,name='contador')
put(boom(.7,120,48),y+.12,-9,name='40,000');put(boom(.5,120,55),y+.42,-10,name='TICKETS');put('handleCoins2',y+.95,-10)
w(T['dream']-.17,-11,d=.36)
for i in range(3): put(pop(420+130*i),T['dream']+.03+i*.06,-11,name='burbuja')
for i in range(5): put('card-slide-'+str(i+1),T['dream']+.2+i*.16,-18,(-1)**i*.6)
A=T['draw'];s=A+.38;w(A-.17,-10,d=.36);put('knifeSlice2',s-.04,-9,name='rompe el sello');put('metalLatch',s,-7);put('metalClick',s+.05,-9);put('card-fan-1',s+.12,-13);put('card-slide-4',s+.28,-8);put(whoosh(.3,400,3600,.8),s+.40,-10,name='boleto');put(boom(.8,110,45),s+.77,-6,name='#35,365');put(ding(1560,1.6,3),s+.77,-15,wet=.4,name='reveal')
b=T['bert'];r=b+.58;w(b-.17,-11,d=.36)
for i in range(3): put(tick(2300 if i%2 else 1900),b+.1+i*.2,-17,.4,name='reloj')
put('paper_03',r-.18,-10);put('spring_01',r,-13);put(slidew(400,1100,.24),r+.5,-17,name='sube');put('bell_01',T['win']-.45,-14)
W=T['win'];put(boom(.9,115,45),W+.02,-7,name='fiesta');put('plop_01',W+.03,-9,-.5);put('plop_02',W+.07,-9,.5);put('plop_01',W+1.25,-10,.5);put(whoosh(.3,3000,500,.8),W+.02,-13,.4,name='baja la llave');put('bfh1_metal_falling_01' if 0 else 'key_open_01',W+.3,-9,.3);put(ding(1180,1.4,4),W+.31,-13,.3,wet=.4,name='LLAVE')
for i in range(4): put(ding(2000+210*i,.9,6),W+.35+i*.09,-18,name='chispa')
ap=librosa.load('applause.wav',sr=SR)[0];ap=ap[:int((T['scr']-W)*SR)];ap=ap/abs(ap).max()*np.minimum(1,np.arange(len(ap))/6000);put(ap,W,-9,wet=.2,name='aplauso')
put(wind(2.3),T['scr']+.4,-27,name='viento incomodo');put(tick(900),T['well']-.03,-22,name='parpadeo')
x=T['notx']+.1;put(boom(.5,120,55),x+.02,-10,name='NOT EXACTLY');put(boom(.4,110,60),x+.2,-9,name='pies');put('footstep01',x+.2,-8)
L=T['days'];w(L-.17,-11,d=.36);put(pop(480),L+.06,-14,name='placa')
for i in range(1,3): put('bookFlip2' if i%2 else 'bookFlip1',L+i/3.4,-7,.3)
c=T['claim'];z=tt(.42);sq=np.sign(np.sin(2*np.pi*np.cumsum(210+60*np.sin(2*np.pi*5*z))/SR));sq=band(sq,700,2600)*(.6+.4*np.sin(2*np.pi*13*z))*np.minimum(1,z/.02)*np.minimum(1,(.42-z)/.08);put(sq/abs(sq).max(),c+.02,-20,.3,name='megafono');put(boom(.7,120,46),c+.12,-6,name='NEW WINNER')
R=T['barb'];w(R-.17,-11,d=.36);V=(T['name']-.05-R)
for i in range(6): put('sfx100v2_footstep_0'+str(i%2+1),R+.12+i*V/6,-9,.5-.05*i,rate=.85);put('sfx100v2_wood_hit_01',R+.2+i*V/6,-19,.5) if i%2 else None
put(pop(480),R+.06,-13,name='placa');put('card-slide-5',T['name']+.02,-10,.2);put(ding(2600,.8,7),T['name']+.2,-15,name='monoculo');put(boom(.9,110,42),T['name']+.05,-7,name='BARBOUR');put('handleCoins',T['name']+.1,-9)
for i in range(5): put('paper_0'+str(i%4+1),T['name']+.1+i*.13,-18,.2+(-1)**i*.4)
h=T['held'];put(whoosh(.3,400,3600,.8),h-.12,-11,name='boleto igual');put(boom(.8,110,42),h+.12,-6,name='#35,365 TOO');k0=h+.42;put(slidew(1100,300,.45),k0+.02,-21,-.5,name='cae la llave');put('bfh1_metal_falling_01',k0+.5,-5,-.4);put(ding(1180,1,6),k0+.5,-12,-.4,wet=.3,name='LLAVE al suelo');put(boom(.4,130,60),k0+.5,-10,-.3,name='golpe llave')
U=T['susp'];put('switch_02',U+.05,-6);put('sfx100v2_switch_01',U+.12,-9);put('sfx100v2_loop_ambient_01',U,-27)
for i in range(3): put(whoosh(.2,900,3600,.7),U+.12+i*.23,-17,(i-1)*.5,name='hilo');put(tick(1500),U+.38+i*.23,-14,(i-1)*.5,name='chincheta')
put(boom(.5,110,50),U+.67,-11,name='SHADY');put(whoosh(.5,300,1400),U+.6,-19,name='lupa')
d0=T['deed'];put(whoosh(.28,350,2600,.9),d0+.16,-10,name='escritura');put('slam_07',d0+.42,-5);put(boom(.7,100,42),d0+.42,-6,name='golpe escritura');put('paper_04',d0+.44,-9)
for i in range(2): put(tick(1300),d0+.46+i*.05,-12,(-1)**i*.4,name='chincheta')
mk=band(rng.standard_normal(int(.38*SR)),1500,6000)*np.sin(np.pi*np.linspace(0,1,int(.38*SR)))/4
for q in(T['deedw']+.02,T['trans']+.5,T['to']+.1): put(mk,q,-10,name='marcador')
put(pop(520),T['deed']+.6,-14,name='placa');put(whoosh(.4,250,1500,.7),T['date']-.34,-13,name='zoom');put(band(rng.standard_normal(int(.42*SR)),900,4500)*(.4+.6*abs(np.sin(np.linspace(0,9,int(.42*SR)))))/4,T['date']+.02,-7,name='circulo rojo');put(boom(.6,100,45),T['date']+.1,-8,name='fecha')
for i in range(14): put(tick(1700 if i%2 else 1350),U+.5+i*.52,-21,name='tictac') if U+.5+i*.52<T['seven']-.4 else None
S7=T['seven'];put(riser(.75),S7-.68,-12,name='riser');put(boom(1.1,100,36),S7+.12,-3,wet=.25,name='SEVEN DAYS')
for i in range(7): put(pop(420+70*i),S7+.12+(i+.5)*.09,-12,(i/3-1)*.7,name='dia '+str(i+1))
put('bookPlace1',S7+.05,-8,-.5);put('bookPlace1',S7+.36,-8,.5)
q=T['before'];put(riser(.3,600,6000),q-.2,-13,name='riser');put(boom(1.7,120,30,.6),q+.12,-.5,wet=.35,name='SELLO');put('slam_03',q+.11,-4);put('slam_01',q+.12,-8);put('sfx100v2_thunder_01',q+.1,-11,wet=.2);put('gong_01',q+.12,-10);put(pop(700),T['raf']+.03,-10,name='raffle')
O=T['owed'];w(O-.17,-11,d=.36);put('paper_02',O+.06,-8);put('cloth2',O+.05,-15)
for i in(0,1): put(whoosh(.2,900,3600,.7),O+.2+.12*i,-15,i-.5,name='hilo')
put(pop(520),O+.37,-13,name='placa');x=T['owedW']+.1;put('slam_07',x,-4);put(boom(.8,115,40),x,-4,name='DEBT')
E=T['end'];n_=T['never'];w(E-.17,-12,d=.36);put(wind(T['so']-E+.3),E,-22,name='viento');put(slidew(420,90,.5),n_+.02,-17,name='se apaga')
for i in range(5): put('switch_01' if i%2 else 'sfx100v2_switch_01',n_+.03+i*.1,-16,(-1)**i*.5)
put(boom(.7,110,42),n_+.1,-8,name='NO HOUSE');put('sfx100v2_footstep_01',E+.1,-14)
Z=T['so'];put(wind(D-Z+.05),Z,-24,name='viento');put(whoosh(.7,250,2200,.6),Z,-13,name='boleto');put('card-slide-8',Z+.12,-13);put(pop(500),Z+.3,-15,name='placa');put('metalClick',Z+1.35,-13,name='$1')
put(ding(1560,1.4,3.5),T['give']+.1,-12,wet=.4,name='GIVEAWAY');put(boom(.5,130,60),T['give']+.1,-10,name='g');put(boom(1.3,100,34),T['scam']+.12,-4,wet=.3,name='SCAM')
for i in range(5): put('switch_01' if i%2 else 'sfx100v2_switch_01',T['scam']+.3+i*.11,-17,(-1)**i*.5)
put(whoosh(.42,350,4200,.75),D-.42,-9,name='giro final');put((spin(.42,-9.2*.42)*np.linspace(0,1,int(.42*SR))),D-.42,-19,wet=0,name='giro metalico')
# reverb corta sintetica
ir=rng.standard_normal((int(1.3*SR),2))*np.exp(-np.arange(int(1.3*SR))/SR*4.6)[:,None];ir=sosfilt(butter(2,[250,6500],'band',fs=SR,output='sos'),ir,axis=0);ir/=np.sqrt((ir**2).sum(0))
from scipy.signal import fftconvolve
wet=np.stack([fftconvolve(rev,ir[:,c])[:len(bus)] for c in(0,1)],1);fx=(bus+wet*.9)[:N]
fx[sc:sc+len(scratch)]+=scratch*.62
# ---- voz
v=sf.read('nolan_edit.wav')[0];v=sosfiltfilt(butter(2,75,'high',fs=SR,output='sos'),v);v=np.pad(v,(0,max(0,N-len(v))))[:N];lv=v[abs(v)>.02];v*=.125/np.sqrt((lv**2).mean())
g=np.maximum(1,1);env=np.sqrt(sosfiltfilt(butter(1,12,fs=SR,output='sos'),v**2).clip(0));comp=np.minimum(1,(np.maximum(env,1e-5)/.13)**(-.35));v=v*np.where(env>.13,comp,1)
pres=band(v,2500,7000);v=v+.22*pres
act=(env>.012).astype(float);k=int(.09*SR);act=np.convolve(act,np.ones(k)/k,'same');act=np.minimum(1,sosfiltfilt(butter(1,5,fs=SR,output='sos'),np.maximum(act,0))*1.3).clip(0,1)
fade=np.interp(np.arange(N)/SR,[0,T['owed']-.3,T['owed']-.02,T['owed'],T['owed']+.02,D],[1,1,.4,.4,1,1]);m=m[:N]*fade[:,None];mr=np.sqrt((m**2).mean());m*=.082/mr
duck=10**((-1-10.5*act)/20);m=m*duck[:,None]*1.0
fxd=10**(-2.6*act/20);fx=fx*fxd[:,None]*.9;fx=np.tanh(fx*2.2)/2.2
end=np.ones(N);e=int(.012*SR);end[-e:]=np.linspace(1,0,e)
mix=(v[:,None]*np.array([1,1])*1.0+m+fx)*end[:,None]
for n_,x in(('voz',np.repeat(v[:,None],2,1)),('musica',m),('efectos',fx)): sf.write(f'stem_{n_}.wav',x,SR,subtype='PCM_16')
sf.write('mix_raw.wav',mix/max(1,abs(mix).max()*1.02),SR,subtype='PCM_24')
def ms(tg): return ','.join(f'{x[1]}@{x[0]}' for x in tg)
json.dump(sorted(log),open('sfx_eventos.json','w'),indent=0)
r=lambda x,a:20*np.log10(np.sqrt((x[a]**2).mean())+1e-9)
sp=act>.9;print('dB  voz %.1f | musica bajo voz %.1f | musica sin voz %.1f | sfx bajo voz %.1f | eventos %d'%(r(v,abs(v)>.02),r(m[:,0],sp),r(m[:,0],act<.1),r(fx[:,0],sp),len(log)))
