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
# A gancho: brillo ascendente
for i in range(15): n(HARP,[62,66,69,73][i%4]+12*(i//4),.02+i*.052,.5,58+i*3)
for i in range(18): n(TIMP,38,.25+i*.05,.06,30+i*4)
for i in range(12): n('D',54,i*.0983,.05,55)
H=T['HIT'];chord(BRS,[50,57,62,66,69],H,1.1,112);chord(CHO,[62,66,69,74],H,2.6,88);n(TIMP,38,H,.8,122);n('D',49,H,2,105);n(BELL,74,H,3,98)
for i in range(22): n(CEL,[74,78,81,86,85,81,78,73][i%8]+(12 if (i//8)%2 else 0),H+.12+i*.112,.4,82)
chord(STR,[50,57,66,69],H,1.3,84);chord(STR,[47,54,62,71],H+1.3,1.35,88);n(BELL,81,T['mansion1'],1.4,92);chord(BRS,[54,59,62,66],T['mansion1'],.5,86)
# B Peirce orgulloso: fagot y pizzicato
b=bar(T['s2'],T['fort'],4)
for i,t in enumerate(b[:-1]): n(TUBA,[38,45,38,45][i],t,.2,88);chord(PIZ,[62,66,69],t+.18,.15,74)
for i,p in enumerate([62,64,66,69,74]): n(BAS,p,T['s2']+.05+i*.24,.2,86)
# caida: trombon con sordina bajando, original
t=T['fort']+.35
for i,p in enumerate([57,56,55,54]): n(TBN,p,t+i*.29,.27 if i<3 else .65,92-i*4)
b=bar(T['bills'],T['idea']-.12,12)
for i,t in enumerate(b[:-1]):
    n(PIZ,[38,41,45,41,37,40,45,40,36,39,45,44][i],t,.15,90)
    if i%2:n(XYL,[74,77,73,76,72,75][i//2],t+.12,.1,64);n(BAS,[50,53,49,52,48,51][i//2],t,.18,70)
for i in range(8): n(TREM,57+i,T['idea']-.75+i*.08,.12,50+i*5)
# C idea
I=T['idea']+.06
for i,p in enumerate([67,71,74,79,83,86]): n(GLO,p,I+i*.045,.6,98)
chord(BRS,[55,62,67,71],I,.35,92);n(BELL,79,I,2,86)
b=bar(I+.35,T['press'],3)
for i,t in enumerate(b[:-1]): n(PIZ,[43,50,43][i],t,.15,92);chord(CLA,[71,74],t+.2,.12,72)
def polka(a,z,beats,root,mel,mv=88,key=(0,4,7),bass=TUBA):
    b=bar(a,z,beats);s=b[1]-b[0]
    for i,t in enumerate(b[:-1]):
        r=root[(i//2)%len(root)];n(bass,r+(0 if i%2==0 else -5),t,s*.4,92);chord(PIZ,[r+24+k for k in key],t+s/2,s*.3,74);n('D',54,t+s/2,.05,62);n('D',36,t,.1,58)
        if i%2: n('D',38,t,.05,44)
    m=len(mel)
    for i,p in enumerate(mel):
        if p: n(XYL,p,a+(z-a)*i/m,(z-a)/m*.8,mv);n(CLA,p-12,a+(z-a)*i/m,(z-a)/m*.75,mv-20)
polka(T['press'],T['booth'],5,[43,48,43],[79,0,83,86,79,83,84,0,88,84,79,0,83,81,79,78,79,0,86,0])
polka(T['booth'],T['draw']-.05,7,[43,48,50,43],[86,83,79,83,86,0,88,86,84,81,76,81,84,0,86,84,81,78,74,78,83,0,86,0,91,0,86,0],94)
for q in ('forty','tickets'): chord(BRS,[55,62,67,74] if q=='forty' else [57,62,66,74],T[q]+.1,.3,96)
for i in range(16): n(HARP,67+[0,2,4,7,9,12,14,16,19,21,24,26,28,31,33,36][i],T['dream']+i*.045,.5,66)
# D sorteo: redoble y suspense
a=T['draw']+.05;z=T['st']+.62;k=int((z-a)/.045)
for i in range(k): n('D',38,a+i*.045,.04,34+int(44*i/k))
for i,p in enumerate([57,58,60,61]): chord(TREM,[p,p+3,p+6],a+i*(z-a)/4,(z-a)/4,58+i*8)
n('D',49,z,1.2,96);chord(BRS,[60,64,67,72],z,.4,98);n(BELL,84,z,1.2,86);chord(GLO,[84,88,91],z+.02,.7,84)
# E Bert: curiosidad que sube
b=bar(T['bert'],T['win'],8)
for i,t in enumerate(b[:-1]): n(PIZ,[36,43,38,45,40,47,43,43][i],t,.15,86+i*2);n(CLA,[72,74,76,77,79,81,83,83][i],t+.05,.2,70+i*3)
for i in range(14): n(TIMP,43,T['win']-.7+i*.05,.05,40+i*5)
# F celebracion en Do: vals
w=T['win'];s=(T['scr']-w)/12
pr=[(36,[60,64,67]),(41,[60,65,69]),(43,[62,65,71]),(36,[64,67,72])]
for i in range(12):
    r,c=pr[i//3];t=w+i*s
    if i%3==0:n(TUBA,r,t,s*.8,98);n(TIMP,r+12,t,.3,82);n('D',36,t,.1,80)
    else:chord(PIZ,c,t,s*.4,80);chord(BRS,c,t,s*.35,66);n('D',38,t,.05,46)
    n('D',54,t,.05,76);n('D',54,t+s/2,.05,58)
mel=[(79,2),(76,1),(81,1),(84,1),(81,1),(79,1),(83,1),(86,1),(88,2),(84,1)]  # 12 tiempos: Do, Fa, Sol, Do
t=w
for p,d in mel: n(STR,p,t,s*d*.95,104);n(GLO,p+12,t,s*d*.9,84);n(STR,p-12,t,s*d*.95,84);t+=s*d
chord(CHO,[60,64,67,72],w,(T['scr']-w),66);n('D',49,w,2,104)
n('D',49,T['mansion2'],1,84)
# G silencio incomodo -> "not exactly"
n(PIZ,48,T['well']+.25,.2,60);x=T['notx']+.38
n(TIMP,36,x,.6,108)
for i,p in enumerate([53,52,51,50]): n(TBN,p,x+.0+i*.17,.16 if i<3 else .42,86)
# H busca el boleto: cromatico
b=bar(T['lost'],T['barb'],16)
for i,t in enumerate(b[:-1]): n(PIZ,[57,58,59,60,61,60,59,58][i%8]+(12 if i>7 else 0),t,.09,92);(i%2==0) and n(XYL,[81,82,83,84,85,84,83,82][i//2],t,.08,66);i%4==0 and n(TUBA,45-i//4,t,.15,84)
# I Barbour: marcha pomposa menor
b=bar(T['barb'],T['susp'],10);s=b[1]-b[0]
for i,t in enumerate(b[:-1]): n(TUBA,[38,45,38,45,34,41,33,45,38,45][i],t,s*.5,98);chord(TBN,[[50,53,57],[50,53,58],[49,52,57]][[0,0,0,0,1,1,2,2,0,0][i]],t+s/2,s*.25,62);n('D',36,t,.1,72);n('D',38,t+s/2,.05,50)
for p,o,d in [(62,0,.7),(62,.75,.25),(65,1,1),(69,2,.8),(67,3,.5),(65,3.5,.5),(70,4,1)]: n(BAS,p,T['barb']+s*o,s*d*.9,96);n(CLA,p,T['barb']+s*o,s*d*.9,70)
chord(BRS,[50,57,62,65,69],T['name'],.55,104);n('D',49,T['name'],1,86);chord(BRS,[49,57,61,64,69],T['mill']+.08,.8,114);n('D',49,T['mill']+.08,1.4,108);n(TIMP,33,T['mill']+.08,.8,118)
for i in range(10): n(GLO,81+[0,4,7,12,16,19,24,19,16,12][i],T['mill']+.15+i*.06,.3,74)
# J sospecha
a=T['susp'];z=T['seven']-.42
for i,p in enumerate([38,37,36,37]): t=a+(z-a)*i/4;chord(TREM,[p+12,p+19,p+24],t,(z-a)/4,76+i*7);n(STR,p,t,(z-a)/4,92+i*5)
k=int((z-a)/.42)
for i in range(k): t=a+i*(z-a)/k;n(PIZ,[50,56,53,49][i%4],t,.12,60+i);n('D',76 if i%2 else 77,t,.05,56);i%2==0 and n(TIMP,38,t,.2,54+i*2)
for o,p in [(0.3,74),(.75,73),(1.2,68)]: n(CEL,p,a+o,.8,70)
n(TIMP,36,T['deed']+.42,.7,112);chord(TBN,[38,44],T['deed']+.42,.7,76);n(BELL,62,T['deed']+.42,2,72)
n(CEL,80,T['to']+.35,.8,72);n(CEL,79,T['to']+.6,.8,72)
chord(BRS,[50,56,61],T['date']+.1,.5,84);n(TIMP,38,T['date']+.1,.8,106)
# K siete dias antes
s7=T['seven']+.12;bf=T['before']+.12
chord(BRS,[38,45,50,53,57],s7,.9,118);n(TIMP,38,s7,1,125);n('D',49,s7,1.6,118);n('D',36,s7,.3,125);chord(CHO,[50,57,62,65],s7,1.5,92)
for i in range(7): n(XYL,[74,76,77,79,81,82,85][i],T['seven']+.12+(i+.5)*.1,.1,88+i*4);n(PIZ,62+i,T['seven']+.12+(i+.5)*.1,.1,84)
chord(TREM,[50,53,56,59],s7+.9,bf-s7-.95,72)
chord(BRS,[37,44,49,55,61],bf,1.2,127);n(TIMP,37,bf,1.2,127);n('D',49,bf,1.6,124);n('D',57,bf,1.6,116);n('D',36,bf,.3,127);chord(CHO,[49,55,61,67],bf,1.35,104);chord(STR,[49,55,61,67,73],bf,1.3,104);n(BELL,61,bf,2,104)
# L deuda: picaro
b=bar(T['owed'],T['end'],8);s=b[1]-b[0]
for i,t in enumerate(b[:-1]): n(PIZ,[38,44,45,44,38,44,45,49][i],t,.18,92);n(BAS,[50,0,53,0,49,0,50,0][i] or 50,t+s/2,.12,62)
for p,o in [(62,3.0),(65,3.4),(68,3.8),(69,4.4)]: n(TBN,p,T['owed']+s*o,.2,72)
chord(BRS,[50,56,62],T['rep']+.05,.25,74)
# M final: caja de musica que deja la pregunta abierta y enlaza con el inicio en Re
a=T['end'];z=T['END'];q=(z-a)/20
for i,p in enumerate([74,0,81,0,77,0,76,73,0,74,0,69,0,70,0,0,68,0,0,0]):
    if p:n(CEL,p,a+i*q,.9,84);n(GLO,p+12,a+i*q,.7,46)
chord(CHO,[50,57,62,65],a,(z-a)*.45,60);chord(CHO,[49,55,61,64],a+(z-a)*.45,(z-a)*.45,66);n(STR,38,a,(z-a)*.5,64);n(STR,37,a+(z-a)*.5,(z-a)*.44,70)
n(BELL,62,a+.1,3,72);chord(GLO,[78,81,86],T['give']+.05,.6,70);chord(TREM,[49,52,55,58],T['scam']+.05,1.1,78);n(TIMP,37,T['scam']+.06,1,112);n(TIMP,37,T['scam']+.7,.8,72);chord(TBN,[37,43],T['scam']+.06,.8,82)
for i in range(9): n(HARP,57+[0,4,7,12,16,19,24,28,31][i],z-.45+i*.05,.2,52+i*4)
mid=mido.MidiFile(ticks_per_beat=960);tr=mido.MidiTrack();mid.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=500000))
pan={PIZ:50,CEL:78,GLO:84,XYL:44,HARP:88,STR:58,TREM:66,CHO:64,TIMP:64,BRS:72,TBN:80,BAS:46,CLA:40,TUBA:60,BELL:64}
for p,c in CH.items(): tr.append(mido.Message('program_change',channel=c,program=p,time=0));tr.append(mido.Message('control_change',channel=c,control=10,value=pan[p]));tr.append(mido.Message('control_change',channel=c,control=91,value=52))
last=0
for t,on,c,p,v in sorted(ev,key=lambda e:(e[0],e[1])):
    k=round(max(t,0)*1920);tr.append(mido.Message('note_on' if on else 'note_off',channel=c,note=p,velocity=v,time=k-last));last=k
mid.save('music.mid')
subprocess.run('fluidsynth -ni -g 0.5 -r 48000 -o synth.reverb.active=1 -o synth.reverb.room-size=0.5 -F music_raw.wav /usr/share/sounds/sf2/FluidR3_GM.sf2 music.mid',shell=True,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
