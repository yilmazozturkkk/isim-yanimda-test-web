((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
bnW(d){var x=d.U(y.n)
return x==null?null:x.f},
Xw:function Xw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aRf:function aRf(){this.c=this.a=this.d=null},
cND:function cND(d){this.a=d},
cNF:function cNF(d){this.a=d},
cNE:function cNE(d){this.a=d},
cNI:function cNI(d){this.a=d},
cNH:function cNH(d,e,f){this.a=d
this.b=e
this.c=f},
cNG:function cNG(d,e){this.a=d
this.b=e},
bjw(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.av(0,e)
w=f.av(0,e)
return e.an(0,w.qJ(A.au(x.Vu(w)/t,0,1)))},
eyk(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.av(0,q),o=e.b,n=o.av(0,q),m=e.d,l=m.av(0,q),k=p.Vu(n),j=n.Vu(n),i=p.Vu(l),h=l.Vu(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bjw(d,q,o),B.bjw(d,o,x),B.bjw(d,x,m),B.bjw(d,m,q)]
v=A.fs()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.ce()},
eEz(){var x=A.jb()
return new B.aIB(x,$.H())},
ehH(d,e,f){return Math.log(f/d)/Math.log(e/100)},
eje(d,e){var x,w,v,u,t,s,r=new A.dL(new Float64Array(16))
r.cB(d)
r.jT(r)
x=e.a
w=e.b
v=new A.f6(new Float64Array(3))
v.hC(x,w,0)
v=r.tn(v)
u=e.c
t=new A.f6(new Float64Array(3))
t.hC(u,w,0)
t=r.tn(t)
w=e.d
s=new A.f6(new Float64Array(3))
s.hC(u,w,0)
s=r.tn(s)
u=new A.f6(new Float64Array(3))
u.hC(x,w,0)
u=r.tn(u)
x=new A.f6(new Float64Array(3))
x.cB(v)
w=new A.f6(new Float64Array(3))
w.cB(t)
v=new A.f6(new Float64Array(3))
v.cB(s)
t=new A.f6(new Float64Array(3))
t.cB(u)
return new B.acA(x,w,v,t)},
ehv(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.N,w=0;w<4;++w){v=r[w]
u=B.eyk(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.S(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.S(x.a,t)}return B.e3n(x)},
e3n(d){return new A.S(A.FG(C.i.ag(d.a,9)),A.FG(C.i.ag(d.b,9)))},
eKr(d,e){if(d.A(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bk:C.Z},
ND:function ND(d,e){this.w=d
this.a=e},
amB:function amB(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.dw$=f
_.bt$=g
_.c=_.a=null},
cEP:function cEP(){},
aQ9:function aQ9(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aIB:function aIB(d,e){var _=this
_.a=d
_.E$=0
_.G$=e
_.bc$=_.aR$=0},
alS:function alS(d,e){this.a=d
this.b=e},
bqB:function bqB(d,e){this.a=d
this.b=e},
auR:function auR(){},
acA:function acA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[65],B)
D=c[284]
B.Xw.prototype={
B(){return new B.aRf()}}
B.aRf.prototype={
T(){var x=this
x.a5()
if(x.d==null)x.d=x.a2G()},
a2G(){var x=0,w=A.q(y.w),v,u=this,t
var $async$a2G=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.c
t.toString
t=B.bnW(t)
v=t==null?null:t.ac8(u.a.c)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a2G,w)},
aF3(d,e){var x=null
return A.qj(d,x,x,new B.cND(this),e,x,x,A.a("Mesajdaki foto\u011fraf",x),x)},
aJg(){var x=null
return A.cz(A.a4(A.c(A.a("Foto\u011fraf a\xe7\u0131lamad\u0131. Yeniden dene",x),x,x,x,x,x,x,x,x,x),x,x,x,new B.cNF(this),x,x),x,x)},
n(d){var x,w=this.a,v=w.d
if(v==null)v=4
x=w.e
return new A.bO(D.amB,new A.BL(C.i.bY(v/(x==null?3:x),0.5,2),A.nV(A.bd(12),A.bU(new B.cNI(this),this.d,y.w),C.aG),null),null)}}
B.ND.prototype={
B(){var x=null,w=y.z
return new B.amB(new A.c3(x,w),new A.c3(x,w),x,x)}}
B.amB.prototype={
gdr(){var x=this.d
if(x===$){this.a.toString
x=B.eEz()
this.d=x}return x},
ga_G(){var x,w=$.aQ.a3$.x.h(0,this.e).gaA()
w.toString
x=y.g.a(w).gO()
this.a.toString
return C.A.Wb(new A.ao(0,0,0+x.a,0+x.b))},
ga6e(){var x=$.aQ.a3$.x.h(0,this.f).gaA()
x.toString
x=y.g.a(x).gO()
return new A.ao(0,0,0+x.a,0+x.b)},
Hk(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.A(0,C.N)){x=new A.dL(new Float64Array(16))
x.cB(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dL(new Float64Array(16))
w.cB(a0)
w.eP(a1.a,a1.b,0,1)
v=B.eje(w,d.ga6e())
if(d.ga_G().gaVs(0))return w
x=d.ga_G()
u=d.ay
t=A.jb()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.eP(q/2,o/2,0,1)
t.abF(u)
t.eP(-q/2,-o/2,0,1)
u=new A.f6(new Float64Array(3))
u.hC(r,x,0)
u=t.tn(u)
q=new A.f6(new Float64Array(3))
q.hC(s,x,0)
q=t.tn(q)
x=new A.f6(new Float64Array(3))
x.hC(s,p,0)
x=t.tn(x)
s=new A.f6(new Float64Array(3))
s.hC(r,p,0)
s=t.tn(s)
r=new Float64Array(3)
new A.f6(r).cB(u)
u=new Float64Array(3)
new A.f6(u).cB(q)
q=new Float64Array(3)
new A.f6(q).cB(x)
x=new Float64Array(3)
new A.f6(x).cB(s)
s=r[0]
p=u[0]
o=q[0]
n=x[0]
m=Math.min(s,Math.min(p,Math.min(o,n)))
r=r[1]
u=u[1]
q=q[1]
x=x[1]
l=Math.min(r,Math.min(u,Math.min(q,x)))
k=Math.max(s,Math.max(p,Math.max(o,n)))
j=Math.max(r,Math.max(u,Math.max(q,x)))
x=new A.f6(new Float64Array(3))
x.hC(m,l,0)
u=new A.f6(new Float64Array(3))
u.hC(k,l,0)
s=new A.f6(new Float64Array(3))
s.hC(k,j,0)
r=new A.f6(new Float64Array(3))
r.hC(m,j,0)
q=new A.f6(new Float64Array(3))
q.cB(x)
x=new A.f6(new Float64Array(3))
x.cB(u)
u=new A.f6(new Float64Array(3))
u.cB(s)
s=new A.f6(new Float64Array(3))
s.cB(r)
i=new B.acA(q,x,u,s)
h=B.ehv(i,v)
if(h.A(0,C.N))return w
x=w.Yh().a
u=x[0]
x=x[1]
g=a0.Eu()
u-=h.a*g
x-=h.b*g
f=new A.dL(new Float64Array(16))
f.cB(a0)
s=new A.f6(new Float64Array(3))
s.hC(u,x,0)
f.avJ(s)
e=B.ehv(i,B.eje(f,d.ga6e()))
if(e.A(0,C.N))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dL(new Float64Array(16))
x.cB(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dL(new Float64Array(16))
s.cB(a0)
r=new A.f6(new Float64Array(3))
r.hC(u,x,0)
s.avJ(r)
return s},
aj1(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dL(new Float64Array(16))
x.cB(d)
return x}w=q.gdr().a.Eu()
x=q.ga6e()
v=q.ga_G()
u=q.ga6e()
t=q.ga_G()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
q.a.toString
r=A.au(s,0.8,2.5)/w
x=new A.dL(new Float64Array(16))
x.cB(d)
x.tv(r,r,r,1)
return x},
bzP(d,e,f){var x,w,v,u
if(e===0){x=new A.dL(new Float64Array(16))
x.cB(d)
return x}w=this.gdr().n_(f)
x=new A.dL(new Float64Array(16))
x.cB(d)
v=w.a
u=w.b
x.eP(v,u,0,1)
x.abF(-e)
x.eP(-v,-u,0,1)
return x},
a1c(d){var x
A:{x=!0
if(D.cx5===d){x=!1
break A}if(D.zX===d){this.a.toString
break A}if(D.tX===d||d==null){this.a.toString
break A}x=null}return x},
aDc(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zX
else return D.tX},
bCp(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.fp()
x=v.y
x.sC(x.a)
x=v.r
if(x!=null)x.a.a2(v.ga1E())
v.r=null}x=v.z
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.fp()
x=v.z
x.sC(x.a)
x=v.w
if(x!=null)x.a.a2(v.ga1J())
v.w=null}v.Q=v.ch=null
v.at=v.gdr().a.Eu()
v.as=v.gdr().n_(d.b)
v.ax=v.ay},
bCr(d){var x,w,v,u,t,s,r=this,q=r.gdr().a.Eu(),p=r.x=d.c,o=r.gdr().n_(p),n=r.ch
if(n===D.tX)n=r.ch=r.aDc(d)
else if(n==null){n=r.aDc(d)
r.ch=n}if(!r.a1c(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdr().sC(r.aj1(r.gdr().a,n*d.d/q))
x=r.gdr().n_(p)
n=r.gdr()
w=r.gdr().a
v=r.as
v.toString
n.sC(r.Hk(w,x.av(0,v)))
u=r.gdr().n_(p)
p=r.as
p.toString
if(!B.e3n(p).A(0,B.e3n(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdr().sC(r.bzP(r.gdr().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eKr(n,o)}n=r.as
n.toString
s=o.av(0,n)
r.gdr().sC(r.Hk(r.gdr().a,s))
r.as=r.gdr().n_(p)
break}r.a.toString},
bCn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a2(l.ga1E())
x=l.w
if(x!=null)x.a.a2(l.ga1J())
x=l.y
x===$&&A.d()
x.sC(x.a)
x=l.z
x===$&&A.d()
x.sC(x.a)
x=l.ch
if(!l.a1c(x)){l.Q=null
return}A:{if(D.tX===x){x=d.a.a
if(x.gdU()<50){l.Q=null
return}w=l.gdr().a.Yh().a
v=w[0]
w=w[1]
l.a.toString
u=A.bgC(0.0000135,v,x.a,0)
l.a.toString
t=A.bgC(0.0000135,w,x.b,0)
x=x.gdU()
l.a.toString
s=B.ehH(x,0.0000135,10)
x=u.gKn()
r=t.gKn()
q=y.A
p=q.i("fY<c_.T>")
o=l.y
l.r=new A.bR(o,new A.fY(new A.k7(C.lk),new A.cj(new A.S(v,w),new A.S(x,r),q),p),p.i("bR<c_.T>"))
o.e=A.dE(0,0,0,C.i.aa(s*1000),0,0)
o.ad(l.ga1E())
l.y.cf()
break A}if(D.zX===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdr().a.Eu()
l.a.toString
m=A.bgC(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.ehH(w,0.0000135,0.1)
x=m.iP(s)
w=y.f
v=w.i("fY<c_.T>")
r=l.z
l.w=new A.bR(r,new A.fY(new A.k7(C.lk),new A.cj(n,x,w),v),v.i("bR<c_.T>"))
r.e=A.dE(0,0,0,C.i.aa(s*1000),0,0)
r.ad(l.ga1J())
l.z.cf()
break A}break A}},
bxi(d){var x,w,v,u,t,s,r,q=this,p=d.gf1(),o=d.gbx()
if(y.l.b(d)){x=d.gdu()===C.dy
if(x)q.a.toString
if(x){q.a.toString
x=o.an(0,d.gn4())
w=d.gn4()
v=A.Pf(d.gdk(),null,w,x)
if(!q.a1c(D.tX)){q.a.toString
return}u=q.gdr().n_(p)
t=q.gdr().n_(p.av(0,v))
q.gdr().sC(q.Hk(q.gdr().a,t.av(0,u)))
q.a.toString
return}if(d.gn4().b===0)return
x=d.gn4()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.gke()
else return
q.a.toString
if(!q.a1c(D.zX))return
u=q.gdr().n_(p)
q.gdr().sC(q.aj1(q.gdr().a,s))
r=q.gdr().n_(p)
q.gdr().sC(q.Hk(q.gdr().a,r.av(0,u)))
q.a.toString},
bt4(){var x,w,v,u,t,s=this,r=s.y
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.r
if(r!=null)r.a.a2(s.ga1E())
s.r=null
r=s.y
r.sC(r.a)
return}r=s.gdr().a.Yh().a
x=r[0]
r=r[1]
w=s.gdr()
v=s.gdr().a
u=s.gdr()
t=s.r
w.sC(s.Hk(v,u.n_(t.b.aE(t.a.gC())).av(0,s.gdr().n_(new A.S(x,r)))))},
buD(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a2(s.ga1J())
s.w=null
r=s.z
r.sC(r.a)
return}r=s.w
x=r.b.aE(r.a.gC())
r=s.gdr().a.Eu()
w=s.gdr()
v=s.x
v===$&&A.d()
u=w.n_(v)
s.gdr().sC(s.aj1(s.gdr().a,x/r))
t=s.gdr().n_(s.x)
s.gdr().sC(s.Hk(s.gdr().a,t.av(0,u)))},
bvU(){this.j(new B.cEP())},
af(){var x=this,w=null
x.am()
x.y=A.dn(w,w,w,1,w,x)
x.z=A.dn(w,w,w,1,w,x)
x.gdr().ad(x.gaEG())},
aO(d){this.b2(d)
this.a.toString
return},
q(){var x=this,w=x.y
w===$&&A.d()
w.q()
w=x.z
w===$&&A.d()
w.q()
x.gdr().a2(x.gaEG())
x.a.toString
w=x.gdr()
w.G$=$.H()
w.E$=0
x.b9a()},
n(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdr().a
w=u.a.w
v=new B.aQ9(w,u.e,C.n,!0,x,t,t)
return A.wS(C.eB,A.wM(C.c9,v,C.l,!1,t,t,t,t,t,t,t,t,t,t,t,t,u.gbCm(),u.gbCo(),u.gbCq(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.S(0,-0.005)),u.f,t,t,t,u.gbxh(),t)}}
B.aQ9.prototype={
n(d){var x=this,w=A.R4(x.w,new A.eM(x.c,x.d),null,x.r,!0)
return A.GA(w,x.e,null)}}
B.aIB.prototype={
n_(d){var x=this.a,w=new A.dL(new Float64Array(16))
if(w.jT(x)===0)A.aG(A.it(x,"other","Matrix cannot be inverted"))
x=new A.f6(new Float64Array(3))
x.hC(d.a,d.b,0)
x=w.tn(x).a
return new A.S(x[0],x[1])}}
B.alS.prototype={
N(){return"_GestureType."+this.b}}
B.bqB.prototype={
N(){return"PanAxis."+this.b}}
B.auR.prototype={
ci(){this.cS()
this.cI()
this.fd()},
q(){var x=this,w=x.bt$
if(w!=null)w.a2(x.geT())
x.bt$=null
x.P()}}
B.acA.prototype={
p(d){var x=this
return"[0] "+x.a.p(0)+"\n[1] "+x.b.p(0)+"\n[2] "+x.c.p(0)+"\n[3] "+x.d.p(0)+"\n"},
A(d,e){var x=this
if(e==null)return!1
return e instanceof B.acA&&x.d.A(0,e.d)&&x.c.A(0,e.c)&&x.b.A(0,e.b)&&x.a.A(0,e.a)},
gV(d){var x=this
return A.aW(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
var z=a.updateTypes(["~()","ND(v)","~(aek)","~(aem)","~(Zg)","~(mF)"])
B.cND.prototype={
$3(d,e,f){return this.a.aJg()},
$S:1855}
B.cNF.prototype={
$0(){var x=this.a
return x.j(new B.cNE(x))},
$S:0}
B.cNE.prototype={
$0(){var x=this.a
x.d=x.a2G()},
$S:0}
B.cNI.prototype={
$2(d,e){var x,w,v=null
if(e.a!==C.cM)return C.ah
x=e.b
if(x==null)return this.a.aJg()
w=this.a
return A.dQ(!1,v,!0,w.aF3(x,C.d7),v,!0,v,v,v,v,v,v,v,v,v,v,v,new B.cNH(w,d,x),v,v,v,v,v,v,v)},
$S:1856}
B.cNH.prototype={
$0(){return A.en(this.b,null,new B.cNG(this.a,this.c),"Kapat",!0,A.a("Foto\u011fraf",null),y.v)},
$S:0}
B.cNG.prototype={
$1(d){return new B.ND(this.a.aF3(this.b,C.uG),null)},
$S:z+1}
B.cEP.prototype={
$0(){},
$S:0};(function aliases(){var x=B.auR.prototype
x.b9a=x.q})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.amB.prototype,"gbCo","bCp",2)
x(v,"gbCq","bCr",3)
x(v,"gbCm","bCn",4)
x(v,"gbxh","bxi",5)
w(v,"ga1E","bt4",0)
w(v,"ga1J","buD",0)
w(v,"gaEG","bvU",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.D,[B.Xw,B.ND])
w(A.F,[B.aRf,B.auR])
w(A.d1,[B.cND,B.cNG])
w(A.dq,[B.cNF,B.cNE,B.cNH,B.cEP])
v(B.cNI,A.ei)
v(B.amB,B.auR)
v(B.aQ9,A.O)
v(B.aIB,A.dK)
w(A.iH,[B.alS,B.bqB])
v(B.acA,A.R)
x(B.auR,A.ho)})()
A.cU(b.typeUniverse,JSON.parse('{"Xw":{"D":[],"r":[]},"aRf":{"F":["Xw"]},"ND":{"D":[],"r":[]},"amB":{"F":["ND"]},"aQ9":{"O":[],"r":[]},"aIB":{"dK":["dL"],"bo":[]}}'))
var y={z:A.T("c3<F<D>>"),n:A.T("aaA"),B:A.T("Pk"),l:A.T("Ie"),g:A.T("ar"),A:A.T("cj<S>"),f:A.T("cj<aa>"),w:A.T("k?"),v:A.T("~")};(function constants(){D.amB=new A.aU(0,260,0,260)
D.cA7=new B.bqB(3,"free")
D.tX=new B.alS(0,"pan")
D.zX=new B.alS(1,"scale")
D.cx5=new B.alS(2,"rotate")})()};
(a=>{a["ASwOkBP2YFzvCs4h/LIxXbx4SmI="]=a.current})($__dart_deferred_initializers__);