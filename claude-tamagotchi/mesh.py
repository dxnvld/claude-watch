# Exports the resting octopus for the live page: python mesh.py <out.js>
import sys, json, base64, numpy as np, octo
from skimage import measure
from scipy.spatial import cKDTree
T=np.array([0,.17,.32,.46,.60,.73,.86,1.])          # the joints of an arm along its curve
p=octo.pose('fine'); sq=1; C=np.array([0,0,1.34]); R=np.array([1,.96,.94]); g=.052
ax=[np.arange(-2.1,2.1,g),np.arange(-2.1,2.1,g),np.arange(-.15,2.75,g)]
X=np.stack(np.meshgrid(*ax,indexing='ij'),-1); arms=[octo.arm_curve(d) for d in p['arms']]
f=(np.linalg.norm((X-C)/R,axis=-1)-1)*R.min(); tot=None
for P,rad,_ in arms:
    m=np.full(X.shape[:3],9.)
    for c,r in zip(P,rad): m=np.minimum(m,np.linalg.norm(X-c,axis=-1)-r)
    tot=m if tot is None else octo.smin(tot,m,.10)
f=octo.smin(f,tot,.26); o=np.array([a[0] for a in ax])
v,fa,nr,_=measure.marching_cubes(f,0,spacing=(g,)*3); v=v+o; nr=nr/np.linalg.norm(nr,axis=1)[:,None]
if (nr*(v-C)).sum(1)[v[:,2]>1.6].mean()<0: nr=-nr
t0=v[fa]; fn=np.cross(t0[:,1]-t0[:,0],t0[:,2]-t0[:,0])
if (fn*nr[fa[:,0]]).sum(1).mean()<0: fa=fa[:,::-1]
sm=lambda a,b,x:(lambda q:q*q*(3-2*q))(np.clip((x-a)/(b-a),0,1))
# weights: bone 0 is the body, 1+a*7+s is segment s of arm a
W=np.zeros((len(v),57)); D=[];TT=[]
for P,rad,t in arms:
    d,i=cKDTree(P).query(v); D.append(d-rad[i]); TT.append(t[i])
D=np.array(D).T; TT=np.array(TT).T; near=np.exp(-np.maximum(D-D.min(1,keepdims=True),0)/.035); near/=near.sum(1,keepdims=True)
fh=(np.linalg.norm((v-C)/R,axis=-1)-1)*R.min()
for a in range(8):
    t=TT[:,a]; aw=near[:,a]*sm(.14,.36,t)*sm(-.02,.14,fh); mid=(T[1:]+T[:-1])/2; u=np.interp(t,mid,np.arange(7))
    for s in range(7): W[:,1+a*7+s]+=aw*np.clip(1-abs(u-s),0,1)
W[:,0]=1-W[:,1:].sum(1)
E=np.vstack([fa[:,[0,1]],fa[:,[1,2]],fa[:,[2,0]]])
for _ in range(6):
    S=W.copy(); n=np.ones(len(v)); np.add.at(S,E[:,0],W[E[:,1]]); np.add.at(n,E[:,0],1); W=S/n[:,None]
idx=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,idx,1); w/=w.sum(1,keepdims=True)
i=D.argmin(1); t=TT[np.arange(len(v)),i]; cream=np.clip((t-.77)/.08,0,1)*(D.min(1)<.16)
for _ in range(5):
    S=cream.copy(); n=np.ones(len(v)); np.add.at(S,E[:,0],cream[E[:,1]]); np.add.at(n,E[:,0],1); cream=S/n
cream=sm(.3,.7,cream)
low=np.clip((.55-v[:,2])/.6,0,1)*(1-cream)
face=lambda x,z:np.array([x*R[0],-R[1]*np.sqrt(1-x*x-z*z),C[2]+z*R[2]])
cheek=sum(np.exp(-(np.linalg.norm(v-face(s*.62,-.32),axis=1)/.15)**2.6) for s in(-1,1))
eye=np.min([np.linalg.norm(v-face(x,z),axis=1) for x,z in((-.4,-.1),(.4,-.1),(0,-.36),(-.1,-.34),(.1,-.34))],axis=0); fur=np.clip((eye-.12)/.26,.12,1)
yup=lambda a:np.c_[a[:,0],a[:,2],-a[:,1]]
b=lambda a,ty:base64.b64encode(np.ascontiguousarray(a).astype(ty).tobytes()).decode()
J=np.array([[[np.interp(q,t,P[:,k]) for k in range(3)]+[np.interp(q,t,rad)] for q in T] for P,rad,t in arms]); J=np.dstack([J[...,0],J[...,2],-J[...,1],J[...,3]])
q=np.round(w*255); q[:,0]+=255-q.sum(1)
out=dict(pos=b(np.round(yup(v)*12000),'<i2'),nor=b(np.round(yup(nr)*127),'i1'),tri=b(fa,'<u2'),bone=b(idx,'u1'),weight=b(q,'u1'),mask=b(np.round(np.c_[cream,low,cheek.clip(0,1),fur]*255),'u1'),joints=J.round(4).tolist())
assert len(v)<65536
open(sys.argv[1],'w').write('// Made by mesh.py: the resting plush octopus, its bones and colour masks.\nwindow.OCTO='+json.dumps(out)+';\n'); print(len(v),len(fa),J[3].round(2).tolist())
