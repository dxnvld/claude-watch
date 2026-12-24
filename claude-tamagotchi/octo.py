# usage: python octo.py <pose|all> <width> <samples> <hairs> <outdir>
import bpy, sys, numpy as np, math
from skimage import measure
from scipy.spatial import cKDTree
from mathutils import Vector
from mathutils.bvhtree import BVHTree
TH=int(__import__("os").environ.get("TH","4"))
rng=np.random.default_rng(7)
def lin(h): c=np.array([int(h[i:i+2],16)/255 for i in (0,2,4)]); return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
CORAL,DEEP,CREAM,PINK=lin('FF8F68'),lin('EE6C45'),lin('FFEBD6'),lin('FF7D92')
# arm: (angle from the front in degrees, reach, tip height, sideways hook). lift raises the whole arm like a hand
def base_arms(reach=1.5,tip=.5,hook=.0):
    return [dict(a=a,reach=reach*(1 if abs(a)<50 or abs(a)>130 else 1.06),tip=tip,hook=hook*np.sign(a),lift=0) for a in (-157,-112,-68,-24,24,68,112,157)]
def pose(name):
    p=dict(squash=1.,lean=0.,z=0.,eyes='open',look=(0,0),mouth='smile',arms=base_arms(),lid=0,prop=None)
    A=p['arms']
    if name=='happy': A[2].update(lift=.55,reach=1.42); p['mouth']='grin'
    if name=='fine': pass
    if name=='food': p.update(mouth='o',look=(0,.35),lean=-.04); A[3].update(reach=1.32,tip=.36,hook=-.1); A[4].update(reach=1.32,tip=.36,hook=.1)
    if name=='fun': p.update(eyes='half',look=(.6,0),mouth='flat',lean=.12,squash=.95); A[5].update(tip=.28)
    if name=='energy': p.update(eyes='half',lid=.35,mouth='small',squash=.88,arms=base_arms(1.55,.26))
    if name=='sleep': p.update(eyes='closed',mouth='doze',squash=.84,arms=base_arms(1.45,.24,.2))
    if name=='love': p.update(eyes='joy',mouth='open',z=.0,squash=1.04); A[2].update(lift=1.05,reach=1.4); A[5].update(lift=1.05,reach=1.4)
    if name=='eat': p.update(eyes='joy',mouth='o',prop='cookie'); A[3].update(reach=1.22,tip=.4,hook=-.12); A[4].update(reach=1.22,tip=.4,hook=.12)
    return p
def arm_curve(d,n=48):
    t=np.linspace(0,1,n); a=math.radians(d['a']); out=np.array([math.sin(a),-math.cos(a)]); side=np.array([out[1],-out[0]])
    r=.25+(d['reach']-.25)*np.sin(np.minimum(t/.86,1)*math.pi/2)**.95 - .16*np.clip((t-.8)/.2,0,1)**1.5
    z=.52*(1-t)**1.7+.215+(d['tip'])*np.clip((t-.55)/.45,0,1)**1.8 + d['lift']*t**1.25
    s=d['hook']*np.clip((t-.35)/.65,0,1)**1.6
    rad=.31*(1-t)+.135*t
    return np.c_[out[0]*r+side[0]*s,out[1]*r+side[1]*s,z],rad,t
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def build(p):
    sq=p['squash']; C=np.array([p['lean'],0,.42+.92*sq]); R=np.array([1.0/sq**.4,.96/sq**.4,.94*sq])
    g=.032; ax=[np.arange(-2.1,2.1,g),np.arange(-2.1,2.1,g),np.arange(-.15,2.75,g)]
    X=np.stack(np.meshgrid(*ax,indexing='ij'),-1).astype(np.float32)
    q=(X-C)/R; ln=np.linalg.norm(q,axis=-1); f=(ln-1)*R.min()
    arms=[arm_curve(d) for d in p['arms']]
    tot=None
    for P,rad,_ in arms:
        m=np.full(X.shape[:3],9,np.float32)
        for c,r in zip(P,rad): m=np.minimum(m,np.sqrt(((X-c.astype(np.float32))**2).sum(-1))-r)
        tot=m if tot is None else smin(tot,m,.10)
    f=smin(f,tot,.26)
    v,fa,_,_=measure.marching_cubes(f,0,spacing=(g,)*3); v+=np.array([a[0] for a in ax])
    return v,fa,arms,C,R
def mat(name,col,rough=.5,emit=0,coat=0,attr=None,sheen=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Coat Weight'].default_value=coat; b.inputs['Sheen Weight'].default_value=sheen
    if emit: b.inputs['Emission Color'].default_value=(*col,1); b.inputs['Emission Strength'].default_value=emit
    if attr: n=m.node_tree.nodes.new('ShaderNodeAttribute'); n.attribute_name=attr; m.node_tree.links.new(n.outputs['Color'],b.inputs['Base Color'])
    return m
def colors(pts,nor,arms,cheeks):
    P=np.vstack([a[0] for a in arms]); T=np.concatenate([a[2] for a in arms]); RR=np.concatenate([a[1] for a in arms])
    k=cKDTree(P); d,i=k.query(pts); t=T[i]; on=d<RR[i]*1.25
    cream=np.clip((t-.80)/.07,0,1)*on
    c=CORAL+(CREAM-CORAL)*cream[:,None]
    low=np.clip((.55-pts[:,2])/.6,0,1)*.45*(1-cream); c=c+(DEEP-c)*low[:,None]
    for ch in cheeks:
        w=np.exp(-(np.linalg.norm(pts-ch,axis=1)/.15)**2.6)*.85; c=c+(PINK-c)*w[:,None]
    return c
def tube(pts,r,m,name='tube'):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=6; cu.use_fill_caps=True
    s=cu.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u=True; s.order_u=3
    for q,x in zip(s.points,pts): q.co=(*x,1)
    o=bpy.data.objects.new(name,cu); bpy.context.collection.objects.link(o); cu.materials.append(m)
    for e in (pts[0],pts[-1]): ball(e,(r,r,r),m)
def ball(c,s,m,rot=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=c); o=bpy.context.object; o.scale=s
    if rot is not None: o.rotation_mode='QUATERNION'; o.rotation_quaternion=rot
    bpy.ops.object.shade_smooth(); o.data.materials.append(m); return o
def render(name,W,samples,hairs,out):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; p=pose(name); v,fa,arms,C,R=build(p)
    me=bpy.data.meshes.new('body'); me.from_pydata(v.tolist(),[],fa.tolist()); me.update(); me.shade_smooth()
    body=bpy.data.objects.new('body',me); sc.collection.objects.link(body)
    bvh=BVHTree.FromPolygons([Vector(x) for x in v],fa.tolist())
    def on(x,z,push=0):   # a point of the face: x to the side, z up from the head's centre
        o=Vector((C[0]+x*R[0],-4,C[2]+z*R[2])); h,n,_,_=bvh.ray_cast(o,Vector((0,1,0))); return np.array(h)+np.array(n)*push,n
    ez,ex=-.10,.40; cheeks=[on(s*.62,-.32)[0] for s in (-1,1)]
    nv=np.zeros(len(v)*3); me.vertices.foreach_get('normal',nv); nv=nv.reshape(-1,3)
    ca=me.color_attributes.new('col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.c_[colors(v,nv,arms,cheeks)*.8,np.ones(len(v))].ravel().astype(np.float32)); me.materials.append(mat('skin',CORAL,.9,attr='col'))
    # fur
    tri=v[fa]; ar=np.linalg.norm(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]),axis=1); f=rng.choice(len(fa),hairs,p=ar/ar.sum()); u=rng.random((hairs,2)); fl=u.sum(1)>1; u[fl]=1-u[fl]
    root=tri[f,0]+(tri[f,1]-tri[f,0])*u[:,:1]+(tri[f,2]-tri[f,0])*u[:,1:]; w=np.c_[1-u.sum(1),u]; n=(nv[fa[f]]*w[...,None]).sum(1); n/=np.linalg.norm(n,axis=1)[:,None]
    keep=root[:,2]>.03
    bald=[]
    if p['eyes'] in('open','half'): bald+=[(on(s*ex,ez)[0],.205) for s in (-1,1)]
    if p['mouth'] in('o','open'): bald+=[(on(0,-.37)[0],.10)]
    for c,r in bald: keep&=np.linalg.norm(root-c,axis=1)>r
    root,n=root[keep],n[keep]; N=len(root); K=4
    L=.042*(.75+.5*rng.random(N)); comb=np.array([0,0,-.55])+rng.normal(0,.3,(N,3)); 
    near=np.min([np.linalg.norm(root-on(x,z)[0],axis=1) for x,z in [(-ex,ez),(ex,ez),(0,-.36),(-.1,-.34),(.1,-.34)]],axis=0); L*=np.clip((near-.05)/.28,.38,1)
    s=np.linspace(0,1,K); pts=root[:,None]+(n[:,None]*s[None,:,None]+comb[:,None]*(s**2)[None,:,None])*L[:,None,None]
    hc=bpy.data.hair_curves.new('fur'); hc.add_curves([K]*N); hc.points.foreach_set('position',pts.ravel().astype(np.float32))
    hc.attributes.new('radius','FLOAT','POINT') if 'radius' not in hc.attributes else None
    hc.attributes['radius'].data.foreach_set('value',np.tile(np.array([.0046,.0042,.0032,.0012]),N).astype(np.float32))
    col=colors(root,n,arms,cheeks)*(.88+.24*rng.random(N))[:,None]
    at=hc.attributes.new('col','FLOAT_COLOR','CURVE'); at.data.foreach_set('color',np.c_[np.clip(col,0,1),np.ones(N)].ravel().astype(np.float32))
    hc.materials.append(mat('fur',CORAL,.75,attr='col',sheen=.25)); sc.collection.objects.link(bpy.data.objects.new('fur',hc))
    # face
    ink=mat('ink',lin('1C1013'),.35); eye=mat('eye',lin('060405'),.12); eye.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.22; glint=mat('glint',(1,1,1),.3,emit=1.6); lidm=mat('lid',CORAL*.8,.85,sheen=.3); red=mat('mouth',lin('6E1522'),.6); tongue=mat('tongue',lin('FF7F8E'),.5)
    for sd in(-1,1):
        c,nn=on(sd*ex,ez); q=Vector(nn).to_track_quat('Z','Y')
        if p['eyes'] in('open','half'):
            ball(c+np.array(nn)*.02,(.185,.21,.11),eye,q); lx,lz=p['look']
            t=np.array(nn)*.122
            ball(c+t+np.array([.055*1+lx*.04,-.0,.075+lz*.05]),(.052,.02,.058),glint); ball(c+t+np.array([-.055+lx*.04,.012,-.055+lz*.05]),(.02,.012,.02),glint)
            if p['eyes']=='half':
                o=ball(c+np.array(nn)*.022,(.21,.234,.145),lidm,q); me2=o.data; import bmesh; bm=bmesh.new(); bm.from_mesh(me2); cut=.05-p['lid']*.55
                bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,cut,0),plane_no=(0,1,0),clear_inner=True); bm.to_mesh(me2); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.06
        else:
            a=np.linspace(-1,1,13); sg=1 if p['eyes']=='joy' else -1
            tube([on(sd*ex+.15*x,ez+sg*(.075-.15*x*x)+(0 if sg>0 else .0),.045)[0] for x in a],.026,ink)
    m=p['mouth']; a=np.linspace(-1,1,13); mz=-.36
    if m in('smile','grin'): w,h=(.10,.06) if m=='smile' else (.15,.095); tube([on(w*x,mz+h*(x*x-.5),.04)[0] for x in a],.02,ink)
    if m=='flat': tube([on(.09*x+.03,mz+.012*x,.04)[0] for x in a],.02,ink)
    if m=='doze': tube([on(.06*x,mz+.035*(x*x-.5),.04)[0] for x in a],.02,ink)
    if m=='small': tube([on(.05*x,mz-.03*(x*x-.5),.04)[0] for x in a],.02,ink)
    if m in('o','open'):
        c,nn=on(0,mz-.015); q=Vector(nn).to_track_quat('Z','Y'); w,h=(.085,.095) if m=='o' else (.15,.125)
        ball(c+np.array(nn)*.012,(w,h,.045),red,q); 
        if m=='open': ball(c+np.array(nn)*.034+np.array([0,0,-.055]),(.09,.055,.035),tongue,q)
    if p['prop']=='cookie':
        ck=mat('cookie',lin('D9964E'),.85); ch=mat('chip',lin('4A2413'),.5); c=np.array([0,-1.27,.72]); q=Vector((0,-1,.35)).to_track_quat('Z','Y')
        bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=.27,depth=.1,location=c); o=bpy.context.object; o.rotation_mode='QUATERNION'; o.rotation_quaternion=q; b=o.modifiers.new('b','BEVEL'); b.width=.045; b.segments=5; bpy.ops.object.shade_smooth(); o.data.materials.append(ck)
        for x,y in((-.12,.1),(.1,.13),(.02,-.02),(-.14,-.09),(.13,-.08),(.0,-.17)): ball(c+np.array(q@Vector((x,y,.05))),(.036,.036,.026),ch,q)
    # set, light, camera
    bpy.ops.mesh.primitive_plane_add(size=30); pl=bpy.context.object; pl.is_shadow_catcher=True
    def area(loc,size,e,col,to=(0,0,.9)):
        l=bpy.data.lights.new('l','AREA'); l.size=size; l.energy=e; l.color=col; o=bpy.data.objects.new('l',l); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
    area((-3.2,-4.2,5.2),2.6,430,(1,.95,.88)); area((4.5,-3,2.4),4,110,(.85,.92,1)); area((2.5,4,4.2),2.5,330,(1,.9,.85))
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.88,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.42
    cd=bpy.data.cameras.new('c'); cd.lens=80; cam=bpy.data.objects.new('c',cd); cam.location=(0,-11.5,3.5); cam.rotation_euler=(Vector((0,0,1.0))-cam.location).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(cam); sc.camera=cam; cd.sensor_width=26.5
    r=sc.render; r.threads_mode="FIXED"; r.threads=TH; r.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=samples; sc.cycles.use_denoising=True; r.film_transparent=True; r.resolution_x=W; r.resolution_y=int(W*.8); r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'; sc.view_settings.view_transform='Standard'
    r.filepath=f'{out}/{name}.png'; bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    n,W,s,h,out=sys.argv[1:6]
    for x in (['happy','fine','food','fun','energy','sleep','love','eat'] if n=='all' else n.split(',')): render(x,int(W),int(s),int(h),out)
