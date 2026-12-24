# Recorta pausas, conserva las estrategicas, acelera 8% sin cambiar el tono y mapea las palabras.
import json,subprocess,numpy as np,soundfile as sf,librosa
SR=48000;TEMPO=1.08;LEAD=.10
y=librosa.load('nolan_raw.mp3',sr=SR)[0]
# de 5.687 a 9.02 se salta "In 1900, Sioux City businessman": fecha y lugar solo en el rotulo
P=[(1.233,1.335,.10),(3.658,4.110,.30),(5.687,9.02,.40),(11.139,11.544,.42),(13.435,13.833,.22),(16.676,17.151,.24),(19.468,19.903,.22),(20.899,21.146,.15),(24.565,24.971,.24),(26.574,27.018,.66),(27.672,27.898,.34),(28.698,29.320,.36),(30.080,30.298,.15),(35.318,35.839,.26),(37.075,37.607,.28),(45.680,46.159,.26),(46.740,46.914,.12),(47.847,48.313,.30),(49.511,49.941,.30),(50.570,50.762,.22),(52.299,52.493,.16)]
# Frase del museo: toma aparte (misma voz) en lugar de "Property records ... happened."
A,B,na,nb=37.40,45.92,2.20,8.80;ins=nb-na;z=librosa.load('nolan_museum.mp3',sr=SR)[0]*10**(1.4/20)
y=np.concatenate([y[:int(A*SR)],z[int(na*SR):int(nb*SR)],y[int(B*SR):]]);sh=lambda t:t if t<A else t-B+A+ins;mu=lambda t:t-na+A
P=[p for q in P for p in ([(q[0],mu(2.379),q[2]),(mu(4.654),mu(4.973),.17)] if q[0]==37.075 else [(mu(8.562),sh(q[1]),q[2])] if q[0]==45.680 else [(sh(q[0]),sh(q[1]),q[2])])]
out=[np.zeros(int(LEAD*TEMPO*SR))];mp=[];pos=LEAD*TEMPO;a=0.0
f=int(.006*SR)
def seg(s,e):
    x=y[int(s*SR):int(e*SR)].copy();x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x
for s,e,t in P+[(sh(54.30),sh(54.36),0)]:
    pad=.035;x=seg(a,s+pad);mp.append((a,s+pad,pos));out.append(x);pos+=len(x)/SR
    gap=max(t-2*pad,0);out.append(np.zeros(int(gap*SR)));pos+=int(gap*SR)/SR;a=e-pad
sf.write('_v.wav',np.concatenate(out),SR)
subprocess.run(['rubberband','-q','-3','-T',str(TEMPO),'_v.wav','nolan_edit.wav'],check=True)
def m(t):
    for s,e,p in mp:
        if t<=e: return (p+max(t-s,0))/TEMPO
    return (mp[-1][2]+t-mp[-1][0])/TEMPO
S="Imagine winning a 21-room MANSION | on Christmas Eve... | for just ONE dollar. | John Peirce | was completely broke. | So he came up with a wild plan: | raffle off his luxury estate | for a buck a ticket. | Nearly 40,000 people bought in. | And on Christmas Eve, | a jeweler named Bert Bills | was announced as the lucky winner. | Best Christmas ever, | right? | Well... | not exactly. | Days later, | officials suddenly claimed | New York MILLIONAIRE William Barbour | actually held the winning ticket. | Here's where it gets shady. | According to the Sioux City Public Museum, | a deed to Barbour was drawn up | SEVEN DAYS before the raffle. | Plus, | Peirce owed him money. | Bills never got the house. | So... | was this a holiday miracle, | or the ultimate Christmas SCAM?"
w=[dict(x,s=sh(x['s']),e=sh(x['e'])) for x in json.load(open('raw_words.json')) if not A<x['s']<B and not 5.7<x['s']<8.84];k=next(i for i,x in enumerate(w) if x['s']>A)
w[k:k]=[dict(x,s=mu(x['s']),e=mu(x['e'])) for x in json.load(open('museum_words.json')) if 2.5<x['s']<8.5];r=[]
for x in w:
    if x['w']==',000': r[-1]['e']=x['e'];continue
    if x['w']=='bucket': k=x['s']+.22;r+=[dict(w='buck',s=x['s'],e=k),dict(w='a',s=k,e=x['e'])];continue
    r.append(x)
toks=[];pi=0
for ph in S.split(' | '):
    for t in ph.split():
        n=2 if t=='21-room' else 1;toks.append([t,pi,n])
    pi+=1
# tras cada pausa medida, la palabra siguiente empieza donde vuelve la voz
for a_,b_,_ in P:
    k=next(k for k,x in enumerate(r) if (x['s']+x['e'])/2>a_)
    r[k]['s']=b_-.01
    if k: r[k-1]['e']=a_+.02
i=0;res=[]
for t,p,n in toks:
    res.append(dict(t=t,p=p,s=round(m(r[i]['s']),3),e=round(m(r[i+n-1]['e']),3),raw=r[i]['w']));i+=n
assert i==len(r),(i,len(r))
v=sf.read('nolan_edit.wav')[0];dur=len(v)/SR;h=int(.01*SR);env=np.array([np.sqrt(np.mean(v[k:k+h]**2)) for k in range(0,len(v)-h,h)])
json.dump(dict(dur=round(dur,3),words=res),open('words.json','w'),indent=0)
open('../src/words.js','w').write('const VO='+json.dumps(dict(dur=round(dur,3),words=[[x['t'],x['p'],x['s'],x['e']] for x in res]))+';')
import os;os.remove('_v.wav');print(dur);q={}
for x in res:q.setdefault(x['p'],[]).append(x)
for p,l in q.items():print(p,l[0]['s'],l[-1]['e'],' '.join(z['t'] for z in l))
