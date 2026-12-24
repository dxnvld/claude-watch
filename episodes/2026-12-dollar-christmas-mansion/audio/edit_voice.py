# Recorta pausas, conserva las estrategicas, acelera 5% sin cambiar el tono y mapea las palabras.
import json,subprocess,numpy as np,soundfile as sf,librosa
SR=48000;TEMPO=1.05;LEAD=.10
y=librosa.load('nolan_raw.mp3',sr=SR)[0]
P=[(2.083,2.400,.24),(3.840,4.320,.28),(5.478,5.847,.24),(7.463,7.982,.24),(9.259,9.582,.22),(11.018,11.441,.22),(12.979,13.334,.22),(14.239,14.577,.16),(15.746,16.091,.2),(19.245,19.732,.25),(20.623,20.844,.11),(21.810,22.257,.26),(25.812,26.195,.3),(27.630,28.131,.70),(28.779,29.046,.36),(29.861,30.444,.42),(32.316,32.769,.22),(33.631,33.831,.11),(34.657,34.978,.26),(35.931,36.210,.24),(37.070,37.602,.36),(39.596,39.985,.24),(41.512,41.762,.12),(45.465,45.759,.55),(46.943,47.160,.42),(48.321,48.833,.45),(51.333,51.737,.34),(52.237,52.544,.28),(54.004,54.378,.32)]
out=[np.zeros(int(LEAD*TEMPO*SR))];mp=[];pos=LEAD*TEMPO;a=0.0
f=int(.006*SR)
def seg(s,e):
    x=y[int(s*SR):int(e*SR)].copy();x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x
for s,e,t in P+[(55.6,55.7,0)]:
    pad=.035;x=seg(a,s+pad);mp.append((a,s+pad,pos));out.append(x);pos+=len(x)/SR
    gap=max(t-2*pad,0);out.append(np.zeros(int(gap*SR)));pos+=int(gap*SR)/SR;a=e-pad
sf.write('/tmp/v.wav',np.concatenate(out),SR)
subprocess.run(['rubberband','-q','-3','-T',str(TEMPO),'/tmp/v.wav','nolan_edit.wav'],check=True)
def m(t):
    for s,e,p in mp:
        if t<=e: return (p+max(t-s,0))/TEMPO
    return (mp[-1][2]+t-mp[-1][0])/TEMPO
S="What if ONE dollar could win you this entire MANSION? | John Peirce built it. | Then he lost his fortune. | 21 rooms... | and a mountain of bills. | So he gets a brilliant idea: | RAFFLE it off! | One dollar a ticket. | About 40,000 tickets go out, | all over the country. | On Christmas Eve, | they draw the winner. | Bert Bills, | a small-town jeweler, | just won a MANSION! | Best Christmas ever, | right? | Well... | not exactly. | Bert can't find | his HALF of the ticket. | And days later, | there's a new winner: | William Barbour. | A MILLIONAIRE. | Now here's where it gets | SUSPICIOUS. | According to the local museum, | the deed giving him the mansion | was drawn up on | DECEMBER 17TH. | SEVEN DAYS... | BEFORE the raffle. | Oh, and Peirce | REPORTEDLY owed him money. | So... | was this a Christmas GIVEAWAY? | Or a Christmas SCAM?"
w=json.load(open('raw_words.json'));r=[]
for x in w:
    if x['w']==',000': r[-1]['e']=x['e'];continue
    r.append(x)
toks=[];pi=0
for ph in S.split(' | '):
    for t in ph.split():
        n=2 if t=='small-town' else 1;toks.append([t,pi,n])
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
print(dur);q={}
for x in res:q.setdefault(x['p'],[]).append(x)
for p,l in q.items():print(p,l[0]['s'],l[-1]['e'],' '.join(z['t'] for z in l))
