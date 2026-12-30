((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
bqo(d){var x=d.U(y.n)
return x==null?null:x.f},
Yj:function Yj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aTc:function aTc(){this.c=this.a=this.d=null},
cTx:function cTx(d){this.a=d},
cTz:function cTz(d){this.a=d},
cTy:function cTy(d){this.a=d},
cTC:function cTC(d){this.a=d},
cTB:function cTB(d,e,f){this.a=d
this.b=e
this.c=f},
cTA:function cTA(d,e){this.a=d
this.b=e},
blU(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.av(0,e)
w=f.av(0,e)
return e.ap(0,w.qT(A.ax(x.X2(w)/t,0,1)))},
eIp(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.av(0,q),o=e.b,n=o.av(0,q),m=e.d,l=m.av(0,q),k=p.X2(n),j=n.X2(n),i=p.X2(l),h=l.X2(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.blU(d,q,o),B.blU(d,o,x),B.blU(d,x,m),B.blU(d,m,q)]
v=A.fz()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.cf()},
eOI(){var x=A.jk()
return new B.aKo(x,$.I())},
erq(d,e,f){return Math.log(f/d)/Math.log(e/100)},
esZ(d,e){var x,w,v,u,t,s,r=new A.dR(new Float64Array(16))
r.cD(d)
r.jT(r)
x=e.a
w=e.b
v=new A.fc(new Float64Array(3))
v.hB(x,w,0)
v=r.tz(v)
u=e.c
t=new A.fc(new Float64Array(3))
t.hB(u,w,0)
t=r.tz(t)
w=e.d
s=new A.fc(new Float64Array(3))
s.hB(u,w,0)
s=r.tz(s)
u=new A.fc(new Float64Array(3))
u.hB(x,w,0)
u=r.tz(u)
x=new A.fc(new Float64Array(3))
x.cD(v)
w=new A.fc(new Float64Array(3))
w.cD(t)
v=new A.fc(new Float64Array(3))
v.cD(s)
t=new A.fc(new Float64Array(3))
t.cD(u)
return new B.adF(x,w,v,t)},
erd(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.O,w=0;w<4;++w){v=r[w]
u=B.eIp(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.T(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.T(x.a,t)}return B.ecP(x)},
ecP(d){return new A.T(A.G7(C.i.ai(d.a,9)),A.G7(C.i.ai(d.b,9)))},
eUL(d,e){if(d.A(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bl:C.a0},
Ob:function Ob(d,e){this.w=d
this.a=e},
ao2:function ao2(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.dA$=f
_.bt$=g
_.c=_.a=null},
cJV:function cJV(){},
aS3:function aS3(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aKo:function aKo(d,e){var _=this
_.a=d
_.E$=0
_.F$=e
_.bc$=_.aS$=0},
ang:function ang(d,e){this.a=d
this.b=e},
bt7:function bt7(d,e){this.a=d
this.b=e},
awC:function awC(){},
adF:function adF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[71],B)
D=c[295]
B.Yj.prototype={
B(){return new B.aTc()}}
B.aTc.prototype={
T(){var x=this
x.a3()
if(x.d==null)x.d=x.a4t()},
a4t(){var x=0,w=A.q(y.w),v,u=this,t
var $async$a4t=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.c
t.toString
t=B.bqo(t)
v=t==null?null:t.aed(u.a.c)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a4t,w)},
aHG(d,e){var x=null
return A.qu(d,x,x,new B.cTx(this),e,x,x,A.a("Mesajdaki foto\u011fraf",x),x)},
aLW(){var x=null
return A.cD(A.a4(A.c(A.a("Foto\u011fraf a\xe7\u0131lamad\u0131. Yeniden dene",x),x,x,x,x,x,x,x,x,x),x,x,x,new B.cTz(this),x,x),x,x)},
n(d){var x,w=this.a,v=w.d
if(v==null)v=4
x=w.e
return new A.bQ(D.an4,new A.C8(C.i.bX(v/(x==null?3:x),0.5,2),A.o5(A.bh(12),A.bT(new B.cTC(this),this.d,y.w),C.aJ),null),null)}}
B.Ob.prototype={
B(){var x=null,w=y.z
return new B.ao2(new A.c8(x,w),new A.c8(x,w),x,x)}}
B.ao2.prototype={
gdr(){var x=this.d
if(x===$){this.a.toString
x=B.eOI()
this.d=x}return x},
ga1g(){var x,w=$.aS.a4$.x.h(0,this.e).gaA()
w.toString
x=y.g.a(w).gR()
this.a.toString
return C.B.XK(new A.ao(0,0,0+x.a,0+x.b))},
ga8b(){var x=$.aS.a4$.x.h(0,this.f).gaA()
x.toString
x=y.g.a(x).gR()
return new A.ao(0,0,0+x.a,0+x.b)},
I4(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.A(0,C.O)){x=new A.dR(new Float64Array(16))
x.cD(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dR(new Float64Array(16))
w.cD(a0)
w.eR(a1.a,a1.b,0,1)
v=B.esZ(w,d.ga8b())
if(d.ga1g().gaYp(0))return w
x=d.ga1g()
u=d.ay
t=A.jk()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.eR(q/2,o/2,0,1)
t.adI(u)
t.eR(-q/2,-o/2,0,1)
u=new A.fc(new Float64Array(3))
u.hB(r,x,0)
u=t.tz(u)
q=new A.fc(new Float64Array(3))
q.hB(s,x,0)
q=t.tz(q)
x=new A.fc(new Float64Array(3))
x.hB(s,p,0)
x=t.tz(x)
s=new A.fc(new Float64Array(3))
s.hB(r,p,0)
s=t.tz(s)
r=new Float64Array(3)
new A.fc(r).cD(u)
u=new Float64Array(3)
new A.fc(u).cD(q)
q=new Float64Array(3)
new A.fc(q).cD(x)
x=new Float64Array(3)
new A.fc(x).cD(s)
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
x=new A.fc(new Float64Array(3))
x.hB(m,l,0)
u=new A.fc(new Float64Array(3))
u.hB(k,l,0)
s=new A.fc(new Float64Array(3))
s.hB(k,j,0)
r=new A.fc(new Float64Array(3))
r.hB(m,j,0)
q=new A.fc(new Float64Array(3))
q.cD(x)
x=new A.fc(new Float64Array(3))
x.cD(u)
u=new A.fc(new Float64Array(3))
u.cD(s)
s=new A.fc(new Float64Array(3))
s.cD(r)
i=new B.adF(q,x,u,s)
h=B.erd(i,v)
if(h.A(0,C.O))return w
x=w.ZT().a
u=x[0]
x=x[1]
g=a0.F8()
u-=h.a*g
x-=h.b*g
f=new A.dR(new Float64Array(16))
f.cD(a0)
s=new A.fc(new Float64Array(3))
s.hB(u,x,0)
f.aye(s)
e=B.erd(i,B.esZ(f,d.ga8b()))
if(e.A(0,C.O))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dR(new Float64Array(16))
x.cD(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dR(new Float64Array(16))
s.cD(a0)
r=new A.fc(new Float64Array(3))
r.hB(u,x,0)
s.aye(r)
return s},
ale(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dR(new Float64Array(16))
x.cD(d)
return x}w=q.gdr().a.F8()
x=q.ga8b()
v=q.ga1g()
u=q.ga8b()
t=q.ga1g()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
q.a.toString
r=A.ax(s,0.8,2.5)/w
x=new A.dR(new Float64Array(16))
x.cD(d)
x.tH(r,r,r,1)
return x},
bDT(d,e,f){var x,w,v,u
if(e===0){x=new A.dR(new Float64Array(16))
x.cD(d)
return x}w=this.gdr().n0(f)
x=new A.dR(new Float64Array(16))
x.cD(d)
v=w.a
u=w.b
x.eR(v,u,0,1)
x.adI(-e)
x.eR(-v,-u,0,1)
return x},
a2R(d){var x
A:{x=!0
if(D.cBJ===d){x=!1
break A}if(D.Ac===d){this.a.toString
break A}if(D.ue===d||d==null){this.a.toString
break A}x=null}return x},
aFP(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Ac
else return D.ue},
bGy(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.fv()
x=v.y
x.sC(x.a)
x=v.r
if(x!=null)x.a.a2(v.ga3i())
v.r=null}x=v.z
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.fv()
x=v.z
x.sC(x.a)
x=v.w
if(x!=null)x.a.a2(v.ga3o())
v.w=null}v.Q=v.ch=null
v.at=v.gdr().a.F8()
v.as=v.gdr().n0(d.b)
v.ax=v.ay},
bGA(d){var x,w,v,u,t,s,r=this,q=r.gdr().a.F8(),p=r.x=d.c,o=r.gdr().n0(p),n=r.ch
if(n===D.ue)n=r.ch=r.aFP(d)
else if(n==null){n=r.aFP(d)
r.ch=n}if(!r.a2R(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdr().sC(r.ale(r.gdr().a,n*d.d/q))
x=r.gdr().n0(p)
n=r.gdr()
w=r.gdr().a
v=r.as
v.toString
n.sC(r.I4(w,x.av(0,v)))
u=r.gdr().n0(p)
p=r.as
p.toString
if(!B.ecP(p).A(0,B.ecP(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdr().sC(r.bDT(r.gdr().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eUL(n,o)}n=r.as
n.toString
s=o.av(0,n)
r.gdr().sC(r.I4(r.gdr().a,s))
r.as=r.gdr().n0(p)
break}r.a.toString},
bGw(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a2(l.ga3i())
x=l.w
if(x!=null)x.a.a2(l.ga3o())
x=l.y
x===$&&A.d()
x.sC(x.a)
x=l.z
x===$&&A.d()
x.sC(x.a)
x=l.ch
if(!l.a2R(x)){l.Q=null
return}A:{if(D.ue===x){x=d.a.a
if(x.gdW()<50){l.Q=null
return}w=l.gdr().a.ZT().a
v=w[0]
w=w[1]
l.a.toString
u=A.biY(0.0000135,v,x.a,0)
l.a.toString
t=A.biY(0.0000135,w,x.b,0)
x=x.gdW()
l.a.toString
s=B.erq(x,0.0000135,10)
x=u.gLk()
r=t.gLk()
q=y.A
p=q.i("h5<c6.T>")
o=l.y
l.r=new A.bZ(o,new A.h5(new A.kj(C.lx),new A.cl(new A.T(v,w),new A.T(x,r),q),p),p.i("bZ<c6.T>"))
o.e=A.dK(0,0,0,C.i.a9(s*1000),0,0)
o.ae(l.ga3i())
l.y.cg()
break A}if(D.Ac===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdr().a.F8()
l.a.toString
m=A.biY(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.erq(w,0.0000135,0.1)
x=m.iP(s)
w=y.f
v=w.i("h5<c6.T>")
r=l.z
l.w=new A.bZ(r,new A.h5(new A.kj(C.lx),new A.cl(n,x,w),v),v.i("bZ<c6.T>"))
r.e=A.dK(0,0,0,C.i.a9(s*1000),0,0)
r.ae(l.ga3o())
l.z.cg()
break A}break A}},
bBf(d){var x,w,v,u,t,s,r,q=this,p=d.gf2(),o=d.gby()
if(y.l.b(d)){x=d.gdv()===C.dB
if(x)q.a.toString
if(x){q.a.toString
x=o.ap(0,d.gn6())
w=d.gn6()
v=A.PT(d.gdk(),null,w,x)
if(!q.a2R(D.ue)){q.a.toString
return}u=q.gdr().n0(p)
t=q.gdr().n0(p.av(0,v))
q.gdr().sC(q.I4(q.gdr().a,t.av(0,u)))
q.a.toString
return}if(d.gn6().b===0)return
x=d.gn6()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.gkf()
else return
q.a.toString
if(!q.a2R(D.Ac))return
u=q.gdr().n0(p)
q.gdr().sC(q.ale(q.gdr().a,s))
r=q.gdr().n0(p)
q.gdr().sC(q.I4(q.gdr().a,r.av(0,u)))
q.a.toString},
bx0(){var x,w,v,u,t,s=this,r=s.y
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.r
if(r!=null)r.a.a2(s.ga3i())
s.r=null
r=s.y
r.sC(r.a)
return}r=s.gdr().a.ZT().a
x=r[0]
r=r[1]
w=s.gdr()
v=s.gdr().a
u=s.gdr()
t=s.r
w.sC(s.I4(v,u.n0(t.b.aH(t.a.gC())).av(0,s.gdr().n0(new A.T(x,r)))))},
byx(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a2(s.ga3o())
s.w=null
r=s.z
r.sC(r.a)
return}r=s.w
x=r.b.aH(r.a.gC())
r=s.gdr().a.F8()
w=s.gdr()
v=s.x
v===$&&A.d()
u=w.n0(v)
s.gdr().sC(s.ale(s.gdr().a,x/r))
t=s.gdr().n0(s.x)
s.gdr().sC(s.I4(s.gdr().a,t.av(0,u)))},
bzO(){this.j(new B.cJV())},
ac(){var x=this,w=null
x.an()
x.y=A.ds(w,w,w,1,w,x)
x.z=A.ds(w,w,w,1,w,x)
x.gdr().ae(x.gaHi())},
aO(d){this.b0(d)
this.a.toString
return},
q(){var x=this,w=x.y
w===$&&A.d()
w.q()
w=x.z
w===$&&A.d()
w.q()
x.gdr().a2(x.gaHi())
x.a.toString
w=x.gdr()
w.F$=$.I()
w.E$=0
x.bcf()},
n(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdr().a
w=u.a.w
v=new B.aS3(w,u.e,C.n,!0,x,t,t)
return A.xb(C.eD,A.x4(C.ce,v,C.l,!1,t,t,t,t,t,t,t,t,t,t,t,t,u.gbGv(),u.gbGx(),u.gbGz(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.T(0,-0.005)),u.f,t,t,t,u.gbBe(),t)}}
B.aS3.prototype={
n(d){var x=this,w=A.RJ(x.w,new A.eK(x.c,x.d),null,x.r,!0)
return A.H3(w,x.e,null)}}
B.aKo.prototype={
n0(d){var x=this.a,w=new A.dR(new Float64Array(16))
if(w.jT(x)===0)A.aI(A.iB(x,"other","Matrix cannot be inverted"))
x=new A.fc(new Float64Array(3))
x.hB(d.a,d.b,0)
x=w.tz(x).a
return new A.T(x[0],x[1])}}
B.ang.prototype={
O(){return"_GestureType."+this.b}}
B.bt7.prototype={
O(){return"PanAxis."+this.b}}
B.awC.prototype={
cj(){this.cT()
this.cK()
this.ff()},
q(){var x=this,w=x.bt$
if(w!=null)w.a2(x.geU())
x.bt$=null
x.N()}}
B.adF.prototype={
p(d){var x=this
return"[0] "+x.a.p(0)+"\n[1] "+x.b.p(0)+"\n[2] "+x.c.p(0)+"\n[3] "+x.d.p(0)+"\n"},
A(d,e){var x=this
if(e==null)return!1
return e instanceof B.adF&&x.d.A(0,e.d)&&x.c.A(0,e.c)&&x.b.A(0,e.b)&&x.a.A(0,e.a)},
gX(d){var x=this
return A.b_(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
var z=a.updateTypes(["~()","Ob(v)","~(aft)","~(afv)","~(a_2)","~(mT)"])
B.cTx.prototype={
$3(d,e,f){return this.a.aLW()},
$S:1903}
B.cTz.prototype={
$0(){var x=this.a
return x.j(new B.cTy(x))},
$S:0}
B.cTy.prototype={
$0(){var x=this.a
x.d=x.a4t()},
$S:0}
B.cTC.prototype={
$2(d,e){var x,w,v=null
if(e.a!==C.cO)return C.af
x=e.b
if(x==null)return this.a.aLW()
w=this.a
return A.dV(!1,v,!0,w.aHG(x,C.d9),v,!0,v,v,v,v,v,v,v,v,v,v,v,new B.cTB(w,d,x),v,v,v,v,v,v,v)},
$S:1904}
B.cTB.prototype={
$0(){return A.dB(this.b,null,new B.cTA(this.a,this.c),"Kapat",!0,A.a("Foto\u011fraf",null),y.v)},
$S:0}
B.cTA.prototype={
$1(d){return new B.Ob(this.a.aHG(this.b,C.uV),null)},
$S:z+1}
B.cJV.prototype={
$0(){},
$S:0};(function aliases(){var x=B.awC.prototype
x.bcf=x.q})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.ao2.prototype,"gbGx","bGy",2)
x(v,"gbGz","bGA",3)
x(v,"gbGv","bGw",4)
x(v,"gbBe","bBf",5)
w(v,"ga3i","bx0",0)
w(v,"ga3o","byx",0)
w(v,"gaHi","bzO",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.C,[B.Yj,B.Ob])
w(A.E,[B.aTc,B.awC])
w(A.cT,[B.cTx,B.cTA])
w(A.db,[B.cTz,B.cTy,B.cTB,B.cJV])
v(B.cTC,A.e5)
v(B.ao2,B.awC)
v(B.aS3,A.O)
v(B.aKo,A.dP)
w(A.iv,[B.ang,B.bt7])
v(B.adF,A.R)
x(B.awC,A.hv)})()
A.cN(b.typeUniverse,JSON.parse('{"Yj":{"C":[],"r":[]},"aTc":{"E":["Yj"]},"Ob":{"C":[],"r":[]},"ao2":{"E":["Ob"]},"aS3":{"O":[],"r":[]},"aKo":{"dP":["dR"],"br":[]}}'))
var y={z:A.S("c8<E<C>>"),n:A.S("aby"),B:A.S("PY"),l:A.S("IK"),g:A.S("av"),A:A.S("cl<T>"),f:A.S("cl<ab>"),w:A.S("i?"),v:A.S("~")};(function constants(){D.an4=new A.aY(0,260,0,260)
D.cEM=new B.bt7(3,"free")
D.ue=new B.ang(0,"pan")
D.Ac=new B.ang(1,"scale")
D.cBJ=new B.ang(2,"rotate")})()};
(a=>{a["0IqSwlqmVUdL/s+qaI6rCYev5OQ="]=a.current})($__dart_deferred_initializers__);