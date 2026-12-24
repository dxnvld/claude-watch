# Musica original del episodio (compuesta por codigo; no cita ningun villancico). MIDI -> fluidsynth (FluidR3 GM, MIT).
import json,mido,subprocess,random
T=json.load(open('times.json'));random.seed(7)
ev=[];CH={}
def ch(prog):
    if prog not in CH:
        c=len(CH);c+= c>=9;assert c<16,'canales';CH[prog]=c
    return CH[prog]
def n(prog,p,t,d,v=80):
    c=9 if prog=='D' else ch(prog);v=int(max(1,min(127,v+random.randint(-4,4))));t+=0 if v>100 else random.uniform(0,.006)
    ev.append((t,1,c,int(p),v));ev.append((max(t+d,t+.03),0,c,int(p),0))
def chord(prog,ps,t,d,v=80):
    for p in ps:n(prog,p,t,d,v)
def bar(a,b,beats): return [a+(b-a)*i/beats for i in range(int(beats)+1)]
PIZ,CEL,GLO,XYL,HARP,STR,TREM,CHO,TIMP,BRS,TBN,BAS,CLA,TUBA,BELL=45,8,9,13,46,48,44,52,47,61,57,70,71,58,14
# A gancho: brillo ascendente, impacto y villancico sin cita
for i in range(15): n(HARP,[62,66,69,73][i%4]+12*(i//4),.02+i*.052,.5,58+i*3)
for i in range(18): n(TIMP,38,.25+i*.05,.06,30+i*4)
for i in range(12): n('D',54,i*.0983,.05,55)
H=T['HIT'];O=T['one']-.1;chord(BRS,[50,57,62,66,69],H,1.1,112);chord(CHO,[62,66,69,74],H,O-H-.1,88);n(TIMP,38,H,.8,122);n('D',49,H,2,105);n(BELL,74,H,3,98)
for i in range(26): n(CEL,[74,78,81,86,85,81,78,73][i%8]+(12 if (i//8)%2 else 0),H+.12+i*.112,.4,82)
chord(STR,[50,57,66,69],H,T['xmas']-H,84);chord(STR,[47,54,62,71],T['xmas'],O-T['xmas']-.05,88);n(BELL,81,T['xmas'],1.4,88)
for i in range(14): n('D',54,T['xmas']+i*.14,.05,60-(i%2)*18)
chord(BRS,[45,57,61,64,69],O+.1,.8,100);n(BELL,85,O+.1,1.4,96);n('D',49,O+.1,1,90)
for i,p in enumerate([69,73,76,81,85,88]): n(GLO,p,O+.1+i*.05,.5,92)
# B Peirce presumido: fagot y pizzicato; al voltear la cartera, se cae
F=T['s2']+1.22;b=bar(T['s2'],F,4)
for i,t in enumerate(b[:-1]): n(TUBA,[38,45,38,45][i],t,.18,88);chord(PIZ,[62,66,69],t+.15,.12,74)
for i,p in enumerate([62,66,69,74]): n(BAS,p,T['s2']+.05+i*.28,.22,86)
b=bar(F,T['broke']-.05,8)
for i,t in enumerate(b[:-1]): n(PIZ,[57,56,55,54,53,52,51,50][i],t,.12,88);i%2==0 and n(XYL,[81,80,79,78][i//2],t,.1,66)
# arruinado: trombon con sordina bajando, original
t=T['broke']+.1;n(TIMP,36,t,.8,116);chord(TREM,[41,48,53,56],t,T['plan']-t-.2,70)
for i,p in enumerate([57,56,55,54]): n(TBN,p,t+.1+i*.27,.25 if i<3 else .5,94-i*4)
# C idea
I=T['plan']+.06
for i,p in enumerate([67,71,74,79,83,86]): n(GLO,p,I+i*.045,.6,98)
chord(BRS,[55,62,67,71],I,.35,92);n(BELL,79,I,2,86)
b=bar(I+.35,T['press'],5)
for i,t in enumerate(b[:-1]): n(PIZ,[43,50,43,50,55][i],t,.15,90+i*2);chord(CLA,[71,74],t+.14,.1,70+i*3)
def polka(a,z,beats,root,mel,mv=88,key=(0,4,7),bass=TUBA):
    b=bar(a,z,beats);s=b[1]-b[0]
    for i,t in enumerate(b[:-1]):
        r=root[(i//2)%len(root)];n(bass,r+(0 if i%2==0 else -5),t,s*.4,92);chord(PIZ,[r+24+k for k in key],t+s/2,s*.3,74);n('D',54,t+s/2,.05,62);n('D',36,t,.1,58)
        if i%2: n('D',38,t,.05,44)
    m=len(mel)
    for i,p in enumerate(mel):
        if p: n(XYL,p,a+(z-a)*i/m,(z-a)/m*.8,mv);n(CLA,p-12,a+(z-a)*i/m,(z-a)/m*.75,mv-20)
polka(T['press'],T['booth'],5,[43,48,43],[79,0,83,86,79,83,84,0,88,84,79,0,83,81,79,78,79,0,86,0])
polka(T['booth'],T['draw']-.05,4,[43,48,50,43],[86,83,79,83,86,0,88,86,84,0,86,84,91,0,86,0],94)
chord(BRS,[55,62,67,74],T['forty']+.1,.3,96);chord(BRS,[57,62,66,74],T['forty']+.37,.3,96)
for i in range(16): n(HARP,67+[0,2,4,7,9,12,14,16,19,21,24,26,28,31,33,36][i],T['dream']+i*.045,.5,66)
# D sorteo: redoble y suspense
a=T['draw']+.05;z=T['draw']+1.05;k=int((z-a)/.045)
for i in range(k): n('D',38,a+i*.045,.04,34+int(48*i/k))
for i,p in enumerate([57,58,60,61]): chord(TREM,[p,p+3,p+6],a+i*(z-a)/4,(z-a)/4,58+i*8)
n('D',49,z,1.2,96);chord(BRS,[60,64,67,72],z,.4,98);n(BELL,84,z,1.2,86);chord(GLO,[84,88,91],z+.02,.6,84)
# E Bert: curiosidad que sube
b=bar(T['bert'],T['win'],8)
for i,t in enumerate(b[:-1]): n(PIZ,[36,43,38,45,40,47,43,43][i],t,.15,86+i*2);n(CLA,[72,74,76,77,79,81,83,83][i],t+.05,.2,70+i*3)
for i in range(14): n(TIMP,43,T['win']-.7+i*.05,.05,40+i*5)
# F celebracion en Do: vals rapido
w=T['win'];s=(T['scr']-w)/9
pr=[(36,[60,64,67]),(41,[60,65,69]),(43,[62,65,71])]
for i in range(9):
    r,c=pr[i//3];t=w+i*s
    if i%3==0:n(TUBA,r,t,s*.8,98);n(TIMP,r+12,t,.3,82);n('D',36,t,.1,80)
    else:chord(PIZ,c,t,s*.4,80);chord(BRS,c,t,s*.35,66);n('D',38,t,.05,46)
    n('D',54,t,.05,76);n('D',54,t+s/2,.05,58)
for i,p in enumerate([79,84,88,86,84,81,83,86,91]): t=w+i*s;n(STR,p,t,s*.95,104);n(GLO,p+12,t,s*.9,84);n(STR,p-12,t,s*.95,84)
chord(CHO,[60,64,67,72],w,(T['scr']-w),66);n('D',49,w,2,104)
# G silencio incomodo -> "not exactly"
n(PIZ,48,T['well']+.25,.2,60);x=T['notx']+.3
n(TIMP,36,x,.6,108)
for i,p in enumerate([53,52,51,50]): n(TBN,p,x+.0+i*.15,.14 if i<3 else .3,86)
# H dias despues: frio y tenso, golpe en "suddenly"
b=bar(T['days'],T['claim']+.1,6)
for i,t in enumerate(b[:-1]): n(PIZ,[50,53,57,50,54,58][i],t,.12,88);n('D',76 if i%2 else 77,t,.05,54);n(CEL,[74,73,72,71,70,69][i],t,.4,62)
c=T['claim']+.1;chord(BRS,[49,55,61,64],c,.45,108);n(TIMP,37,c,.6,114);n('D',49,c,1,92);chord(TREM,[49,55,58,64],c+.1,T['barb']-c-.1,80)
# I Barbour: marcha pomposa menor
b=bar(T['barb'],T['held']+.05,6);s=b[1]-b[0]
for i,t in enumerate(b[:-1]): n(TUBA,[38,45,38,45,34,41][i],t,s*.5,98);chord(TBN,[[50,53,57],[50,53,57],[50,53,57],[50,53,57],[50,53,58],[49,52,57]][i],t+s/2,s*.25,62);n('D',36,t,.1,72);n('D',38,t+s/2,.05,50)
for p,o,d in [(62,0,.7),(62,.75,.25),(65,1,1),(69,2,.8),(67,3,.5),(65,3.5,.5),(70,4,1),(69,5,.9)]: n(BAS,p,T['barb']+s*o,s*d*.9,96);n(CLA,p,T['barb']+s*o,s*d*.9,70)
chord(BRS,[50,57,62,65,69],T['name'],.55,108);n('D',49,T['name'],1,96);n(TIMP,38,T['name'],.6,108)
for i in range(10): n(GLO,81+[0,4,7,12,16,19,24,19,16,12][i],T['name']+.15+i*.05,.3,70)
h=T['held']+.12;chord(BRS,[49,56,61,64,68],h,.7,116);n(TIMP,37,h,.8,118);n('D',49,h,1.2,104);chord(TREM,[49,55,58,64],h+.2,T['susp']-h-.25,84)
for i in range(6): n(PIZ,76-i*2,h+.35+i*.08,.1,84)
# J sospecha
a=T['susp'];z=T['seven']-.42
for i,p in enumerate([38,37,36,37]): t=a+(z-a)*i/4;chord(TREM,[p+12,p+19,p+24],t,(z-a)/4,76+i*7);n(STR,p,t,(z-a)/4,92+i*5)
k=int((z-a)/.42)
for i in range(k): t=a+i*(z-a)/k;n(PIZ,[50,56,53,49][i%4],t,.12,60+i);n('D',76 if i%2 else 77,t,.05,56);i%2==0 and n(TIMP,38,t,.2,54+i*2)
for o,p in [(0.3,74),(.75,73),(1.1,68)]: n(CEL,p,a+o,.8,70)
n(TIMP,36,T['deed']+.42,.7,112);chord(TBN,[38,44],T['deed']+.42,.7,76);n(BELL,62,T['deed']+.42,2,72)
n(CEL,80,T['to']+.35,.8,72);n(CEL,79,T['to']+.6,.8,72)
chord(BRS,[50,56,61],T['date']+.1,.5,84);n(TIMP,38,T['date']+.1,.8,106)
# K siete dias antes
s7=T['seven']+.12;bf=T['before']+.12
chord(BRS,[38,45,50,53,57],s7,.7,118);n(TIMP,38,s7,1,125);n('D',49,s7,1.6,118);n('D',36,s7,.3,125);chord(CHO,[50,57,62,65],s7,bf-s7,92)
for i in range(7): n(XYL,[74,76,77,79,81,82,85][i],T['seven']+.12+(i+.5)*.09,.1,88+i*4);n(PIZ,62+i,T['seven']+.12+(i+.5)*.09,.1,84)
chord(BRS,[37,44,49,55,61],bf,1.2,127);n(TIMP,37,bf,1.2,127);n('D',49,bf,1.6,124);n('D',57,bf,1.6,116);n('D',36,bf,.3,127);chord(CHO,[49,55,61,67],bf,1.35,104);chord(STR,[49,55,61,67,73],bf,1.3,104);n(BELL,61,bf,2,104)
# L deuda: picaro
b=bar(T['owed'],T['end'],6);s=b[1]-b[0]
for i,t in enumerate(b[:-1]): n(PIZ,[38,44,45,44,38,49][i],t,.18,92);n(BAS,[50,53,49,52,50,49][i],t+s/2,.12,62)
x=T['owedW']+.12;chord(BRS,[50,56,62],x,.3,96);n(TIMP,38,x,.6,108)
# M sin casa: violin solo que baja
t=T['end'];s=(T['so']-t)/4;chord(CHO,[50,57,62,65],t,T['so']-t,58);n(TIMP,38,T['never']+.1,.6,88)
for i,p in enumerate([69,65,64,62]): n(STR,p,t+i*s,s*1.05,92-i*4)
# N final: caja de musica que deja la pregunta abierta y enlaza con el inicio en Re
a=T['so'];z=T['END'];q=(z-a)/16
for i,p in enumerate([74,0,81,0,77,76,73,0,74,0,69,70,0,68,0,0]):
    if p:n(CEL,p,a+i*q,.9,84);n(GLO,p+12,a+i*q,.7,46)
chord(CHO,[50,57,62,65],a,(z-a)*.45,60);chord(CHO,[49,55,61,64],a+(z-a)*.45,(z-a)*.45,66);n(STR,38,a,(z-a)*.5,64);n(STR,37,a+(z-a)*.5,(z-a)*.44,70)
n(BELL,62,a+.1,3,72);chord(GLO,[78,81,86],T['give']+.05,.6,76);chord(TREM,[49,52,55,58],T['scam']+.05,1.1,82);n(TIMP,37,T['scam']+.06,1,114);n(TIMP,37,T['scam']+.7,.8,72);chord(TBN,[37,43],T['scam']+.06,.8,84)
for i in range(9): n(HARP,57+[0,4,7,12,16,19,24,28,31][i],z-.45+i*.05,.2,52+i*4)
mid=mido.MidiFile(ticks_per_beat=960);tr=mido.MidiTrack();mid.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=500000))
pan={PIZ:50,CEL:78,GLO:84,XYL:44,HARP:88,STR:58,TREM:66,CHO:64,TIMP:64,BRS:72,TBN:80,BAS:46,CLA:40,TUBA:60,BELL:64}
for p,c in CH.items(): tr.append(mido.Message('program_change',channel=c,program=p,time=0));tr.append(mido.Message('control_change',channel=c,control=10,value=pan[p]));tr.append(mido.Message('control_change',channel=c,control=91,value=52))
last=0
for t,on,c,p,v in sorted(ev,key=lambda e:(e[0],e[1])):
    k=round(max(t,0)*1920);tr.append(mido.Message('note_on' if on else 'note_off',channel=c,note=p,velocity=v,time=k-last));last=k
mid.save('music.mid')
subprocess.run('fluidsynth -ni -g 0.5 -r 48000 -o synth.reverb.active=1 -o synth.reverb.room-size=0.5 -F music_raw.wav /usr/share/sounds/sf2/FluidR3_GM.sf2 music.mid',shell=True,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
