((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
br1(d){var x=d.V(y.n)
return x==null?null:x.f},
Yy:function Yy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aTB:function aTB(){this.c=this.a=this.d=null},
cUI:function cUI(d){this.a=d},
cUK:function cUK(d){this.a=d},
cUJ:function cUJ(d){this.a=d},
cUN:function cUN(d){this.a=d},
cUM:function cUM(d,e,f){this.a=d
this.b=e
this.c=f},
cUL:function cUL(d,e){this.a=d
this.b=e},
bmw(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.av(0,e)
w=f.av(0,e)
return e.ap(0,w.qV(A.ay(x.Xt(w)/t,0,1)))},
eKv(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.av(0,q),o=e.b,n=o.av(0,q),m=e.d,l=m.av(0,q),k=p.Xt(n),j=n.Xt(n),i=p.Xt(l),h=l.Xt(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bmw(d,q,o),B.bmw(d,o,x),B.bmw(d,x,m),B.bmw(d,m,q)]
v=A.fA()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.cg()},
eQO(){var x=A.jr()
return new B.aKM(x,$.I())},
etu(d,e,f){return Math.log(f/d)/Math.log(e/100)},
ev2(d,e){var x,w,v,u,t,s,r=new A.dS(new Float64Array(16))
r.cE(d)
r.jT(r)
x=e.a
w=e.b
v=new A.fd(new Float64Array(3))
v.hB(x,w,0)
v=r.tB(v)
u=e.c
t=new A.fd(new Float64Array(3))
t.hB(u,w,0)
t=r.tB(t)
w=e.d
s=new A.fd(new Float64Array(3))
s.hB(u,w,0)
s=r.tB(s)
u=new A.fd(new Float64Array(3))
u.hB(x,w,0)
u=r.tB(u)
x=new A.fd(new Float64Array(3))
x.cE(v)
w=new A.fd(new Float64Array(3))
w.cE(t)
v=new A.fd(new Float64Array(3))
v.cE(s)
t=new A.fd(new Float64Array(3))
t.cE(u)
return new B.adV(x,w,v,t)},
eth(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.O,w=0;w<4;++w){v=r[w]
u=B.eKv(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.T(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.T(x.a,t)}return B.eeP(x)},
eeP(d){return new A.T(A.Gc(C.i.ah(d.a,9)),A.Gc(C.i.ah(d.b,9)))},
eWR(d,e){if(d.A(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bn:C.a1},
Ok:function Ok(d,e){this.w=d
this.a=e},
aol:function aol(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.dB$=f
_.bu$=g
_.c=_.a=null},
cL5:function cL5(){},
aSr:function aSr(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aKM:function aKM(d,e){var _=this
_.a=d
_.E$=0
_.H$=e
_.bc$=_.aT$=0},
any:function any(d,e){this.a=d
this.b=e},
btL:function btL(d,e){this.a=d
this.b=e},
awZ:function awZ(){},
adV:function adV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[71],B)
D=c[295]
B.Yy.prototype={
B(){return new B.aTB()}}
B.aTB.prototype={
T(){var x=this
x.a3()
if(x.d==null)x.d=x.a50()},
a50(){var x=0,w=A.q(y.w),v,u=this,t
var $async$a50=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.c
t.toString
t=B.br1(t)
v=t==null?null:t.aeM(u.a.c)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a50,w)},
aIj(d,e){var x=null
return A.qx(d,x,x,new B.cUI(this),e,x,x,A.a("Mesajdaki foto\u011fraf",x),x)},
aMz(){var x=null
return A.cE(A.a3(A.c(A.a("Foto\u011fraf a\xe7\u0131lamad\u0131. Yeniden dene",x),x,x,x,x,x,x,x,x,x),x,x,x,new B.cUK(this),x,x),x,x)},
n(d){var x,w=this.a,v=w.d
if(v==null)v=4
x=w.e
return new A.bQ(D.ano,new A.Cd(C.i.bU(v/(x==null?3:x),0.5,2),A.nq(A.bh(12),A.bR(new B.cUN(this),this.d,y.w),C.aK),null),null)}}
B.Ok.prototype={
B(){var x=null,w=y.z
return new B.aol(new A.c6(x,w),new A.c6(x,w),x,x)}}
B.aol.prototype={
gds(){var x=this.d
if(x===$){this.a.toString
x=B.eQO()
this.d=x}return x},
ga1J(){var x,w=$.aS.a4$.x.h(0,this.e).gaA()
w.toString
x=y.g.a(w).gS()
this.a.toString
return C.B.Yb(new A.ao(0,0,0+x.a,0+x.b))},
ga8J(){var x=$.aS.a4$.x.h(0,this.f).gaA()
x.toString
x=y.g.a(x).gS()
return new A.ao(0,0,0+x.a,0+x.b)},
Ie(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.A(0,C.O)){x=new A.dS(new Float64Array(16))
x.cE(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dS(new Float64Array(16))
w.cE(a0)
w.eS(a1.a,a1.b,0,1)
v=B.ev2(w,d.ga8J())
if(d.ga1J().gaZb(0))return w
x=d.ga1J()
u=d.ay
t=A.jr()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.eS(q/2,o/2,0,1)
t.aeg(u)
t.eS(-q/2,-o/2,0,1)
u=new A.fd(new Float64Array(3))
u.hB(r,x,0)
u=t.tB(u)
q=new A.fd(new Float64Array(3))
q.hB(s,x,0)
q=t.tB(q)
x=new A.fd(new Float64Array(3))
x.hB(s,p,0)
x=t.tB(x)
s=new A.fd(new Float64Array(3))
s.hB(r,p,0)
s=t.tB(s)
r=new Float64Array(3)
new A.fd(r).cE(u)
u=new Float64Array(3)
new A.fd(u).cE(q)
q=new Float64Array(3)
new A.fd(q).cE(x)
x=new Float64Array(3)
new A.fd(x).cE(s)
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
x=new A.fd(new Float64Array(3))
x.hB(m,l,0)
u=new A.fd(new Float64Array(3))
u.hB(k,l,0)
s=new A.fd(new Float64Array(3))
s.hB(k,j,0)
r=new A.fd(new Float64Array(3))
r.hB(m,j,0)
q=new A.fd(new Float64Array(3))
q.cE(x)
x=new A.fd(new Float64Array(3))
x.cE(u)
u=new A.fd(new Float64Array(3))
u.cE(s)
s=new A.fd(new Float64Array(3))
s.cE(r)
i=new B.adV(q,x,u,s)
h=B.eth(i,v)
if(h.A(0,C.O))return w
x=w.a_k().a
u=x[0]
x=x[1]
g=a0.Fe()
u-=h.a*g
x-=h.b*g
f=new A.dS(new Float64Array(16))
f.cE(a0)
s=new A.fd(new Float64Array(3))
s.hB(u,x,0)
f.ayP(s)
e=B.eth(i,B.ev2(f,d.ga8J()))
if(e.A(0,C.O))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dS(new Float64Array(16))
x.cE(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dS(new Float64Array(16))
s.cE(a0)
r=new A.fd(new Float64Array(3))
r.hB(u,x,0)
s.ayP(r)
return s},
alT(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dS(new Float64Array(16))
x.cE(d)
return x}w=q.gds().a.Fe()
x=q.ga8J()
v=q.ga1J()
u=q.ga8J()
t=q.ga1J()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
q.a.toString
r=A.ay(s,0.8,2.5)/w
x=new A.dS(new Float64Array(16))
x.cE(d)
x.tJ(r,r,r,1)
return x},
bF6(d,e,f){var x,w,v,u
if(e===0){x=new A.dS(new Float64Array(16))
x.cE(d)
return x}w=this.gds().n0(f)
x=new A.dS(new Float64Array(16))
x.cE(d)
v=w.a
u=w.b
x.eS(v,u,0,1)
x.aeg(-e)
x.eS(-v,-u,0,1)
return x},
a3l(d){var x
A:{x=!0
if(D.cCR===d){x=!1
break A}if(D.Aj===d){this.a.toString
break A}if(D.ug===d||d==null){this.a.toString
break A}x=null}return x},
aGp(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Aj
else return D.ug},
bHM(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.fw()
x=v.y
x.sC(x.a)
x=v.r
if(x!=null)x.a.a2(v.ga3P())
v.r=null}x=v.z
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.fw()
x=v.z
x.sC(x.a)
x=v.w
if(x!=null)x.a.a2(v.ga3V())
v.w=null}v.Q=v.ch=null
v.at=v.gds().a.Fe()
v.as=v.gds().n0(d.b)
v.ax=v.ay},
bHO(d){var x,w,v,u,t,s,r=this,q=r.gds().a.Fe(),p=r.x=d.c,o=r.gds().n0(p),n=r.ch
if(n===D.ug)n=r.ch=r.aGp(d)
else if(n==null){n=r.aGp(d)
r.ch=n}if(!r.a3l(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gds().sC(r.alT(r.gds().a,n*d.d/q))
x=r.gds().n0(p)
n=r.gds()
w=r.gds().a
v=r.as
v.toString
n.sC(r.Ie(w,x.av(0,v)))
u=r.gds().n0(p)
p=r.as
p.toString
if(!B.eeP(p).A(0,B.eeP(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gds().sC(r.bF6(r.gds().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eWR(n,o)}n=r.as
n.toString
s=o.av(0,n)
r.gds().sC(r.Ie(r.gds().a,s))
r.as=r.gds().n0(p)
break}r.a.toString},
bHK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a2(l.ga3P())
x=l.w
if(x!=null)x.a.a2(l.ga3V())
x=l.y
x===$&&A.d()
x.sC(x.a)
x=l.z
x===$&&A.d()
x.sC(x.a)
x=l.ch
if(!l.a3l(x)){l.Q=null
return}A:{if(D.ug===x){x=d.a.a
if(x.gdY()<50){l.Q=null
return}w=l.gds().a.a_k().a
v=w[0]
w=w[1]
l.a.toString
u=A.bjA(0.0000135,v,x.a,0)
l.a.toString
t=A.bjA(0.0000135,w,x.b,0)
x=x.gdY()
l.a.toString
s=B.etu(x,0.0000135,10)
x=u.gLy()
r=t.gLy()
q=y.A
p=q.i("h6<c8.T>")
o=l.y
l.r=new A.bZ(o,new A.h6(new A.ko(C.lC),new A.cm(new A.T(v,w),new A.T(x,r),q),p),p.i("bZ<c8.T>"))
o.e=A.dF(0,0,0,C.i.a9(s*1000),0,0)
o.ae(l.ga3P())
l.y.cm()
break A}if(D.Aj===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gds().a.Fe()
l.a.toString
m=A.bjA(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.etu(w,0.0000135,0.1)
x=m.iQ(s)
w=y.f
v=w.i("h6<c8.T>")
r=l.z
l.w=new A.bZ(r,new A.h6(new A.ko(C.lC),new A.cm(n,x,w),v),v.i("bZ<c8.T>"))
r.e=A.dF(0,0,0,C.i.a9(s*1000),0,0)
r.ae(l.ga3V())
l.z.cm()
break A}break A}},
bCr(d){var x,w,v,u,t,s,r,q=this,p=d.gf3(),o=d.gby()
if(y.l.b(d)){x=d.gdw()===C.dD
if(x)q.a.toString
if(x){q.a.toString
x=o.ap(0,d.gn6())
w=d.gn6()
v=A.Q1(d.gdk(),null,w,x)
if(!q.a3l(D.ug)){q.a.toString
return}u=q.gds().n0(p)
t=q.gds().n0(p.av(0,v))
q.gds().sC(q.Ie(q.gds().a,t.av(0,u)))
q.a.toString
return}if(d.gn6().b===0)return
x=d.gn6()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.gkf()
else return
q.a.toString
if(!q.a3l(D.Aj))return
u=q.gds().n0(p)
q.gds().sC(q.alT(q.gds().a,s))
r=q.gds().n0(p)
q.gds().sC(q.Ie(q.gds().a,r.av(0,u)))
q.a.toString},
byc(){var x,w,v,u,t,s=this,r=s.y
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.r
if(r!=null)r.a.a2(s.ga3P())
s.r=null
r=s.y
r.sC(r.a)
return}r=s.gds().a.a_k().a
x=r[0]
r=r[1]
w=s.gds()
v=s.gds().a
u=s.gds()
t=s.r
w.sC(s.Ie(v,u.n0(t.b.aI(t.a.gC())).av(0,s.gds().n0(new A.T(x,r)))))},
bzJ(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a2(s.ga3V())
s.w=null
r=s.z
r.sC(r.a)
return}r=s.w
x=r.b.aI(r.a.gC())
r=s.gds().a.Fe()
w=s.gds()
v=s.x
v===$&&A.d()
u=w.n0(v)
s.gds().sC(s.alT(s.gds().a,x/r))
t=s.gds().n0(s.x)
s.gds().sC(s.Ie(s.gds().a,t.av(0,u)))},
bB_(){this.j(new B.cL5())},
ac(){var x=this,w=null
x.an()
x.y=A.ds(w,w,w,1,w,x)
x.z=A.ds(w,w,w,1,w,x)
x.gds().ae(x.gaHW())},
aO(d){this.b0(d)
this.a.toString
return},
q(){var x=this,w=x.y
w===$&&A.d()
w.q()
w=x.z
w===$&&A.d()
w.q()
x.gds().a2(x.gaHW())
x.a.toString
w=x.gds()
w.H$=$.I()
w.E$=0
x.bd3()},
n(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gds().a
w=u.a.w
v=new B.aSr(w,u.e,C.n,!0,x,t,t)
return A.xd(C.eF,A.x6(C.ce,v,C.m,!1,t,t,t,t,t,t,t,t,t,t,t,t,u.gbHJ(),u.gbHL(),u.gbHN(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.T(0,-0.005)),u.f,t,t,t,u.gbCq(),t)}}
B.aSr.prototype={
n(d){var x=this,w=A.RT(x.w,new A.eI(x.c,x.d),null,x.r,!0)
return A.H9(w,x.e,null)}}
B.aKM.prototype={
n0(d){var x=this.a,w=new A.dS(new Float64Array(16))
if(w.jT(x)===0)A.aH(A.iG(x,"other","Matrix cannot be inverted"))
x=new A.fd(new Float64Array(3))
x.hB(d.a,d.b,0)
x=w.tB(x).a
return new A.T(x[0],x[1])}}
B.any.prototype={
O(){return"_GestureType."+this.b}}
B.btL.prototype={
O(){return"PanAxis."+this.b}}
B.awZ.prototype={
co(){this.cT()
this.cL()
this.fg()},
q(){var x=this,w=x.bu$
if(w!=null)w.a2(x.geV())
x.bu$=null
x.N()}}
B.adV.prototype={
p(d){var x=this
return"[0] "+x.a.p(0)+"\n[1] "+x.b.p(0)+"\n[2] "+x.c.p(0)+"\n[3] "+x.d.p(0)+"\n"},
A(d,e){var x=this
if(e==null)return!1
return e instanceof B.adV&&x.d.A(0,e.d)&&x.c.A(0,e.c)&&x.b.A(0,e.b)&&x.a.A(0,e.a)},
gX(d){var x=this
return A.b2(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
var z=a.updateTypes(["~()","Ok(w)","~(afJ)","~(afL)","~(a_i)","~(mW)"])
B.cUI.prototype={
$3(d,e,f){return this.a.aMz()},
$S:1917}
B.cUK.prototype={
$0(){var x=this.a
return x.j(new B.cUJ(x))},
$S:0}
B.cUJ.prototype={
$0(){var x=this.a
x.d=x.a50()},
$S:0}
B.cUN.prototype={
$2(d,e){var x,w,v=null
if(e.a!==C.cO)return C.af
x=e.b
if(x==null)return this.a.aMz()
w=this.a
return A.dR(!1,v,!0,w.aIj(x,C.d_),v,!0,v,v,v,v,v,v,v,v,v,v,v,new B.cUM(w,d,x),v,v,v,v,v,v,v)},
$S:1918}
B.cUM.prototype={
$0(){return A.dD(this.b,null,new B.cUL(this.a,this.c),"Kapat",!0,A.a("Foto\u011fraf",null),y.v)},
$S:0}
B.cUL.prototype={
$1(d){return new B.Ok(this.a.aIj(this.b,C.uZ),null)},
$S:z+1}
B.cL5.prototype={
$0(){},
$S:0};(function aliases(){var x=B.awZ.prototype
x.bd3=x.q})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aol.prototype,"gbHL","bHM",2)
x(v,"gbHN","bHO",3)
x(v,"gbHJ","bHK",4)
x(v,"gbCq","bCr",5)
w(v,"ga3P","byc",0)
w(v,"ga3V","bzJ",0)
w(v,"gaHW","bB_",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.C,[B.Yy,B.Ok])
w(A.E,[B.aTB,B.awZ])
w(A.cX,[B.cUI,B.cUL])
w(A.db,[B.cUK,B.cUJ,B.cUM,B.cL5])
v(B.cUN,A.e5)
v(B.aol,B.awZ)
v(B.aSr,A.O)
v(B.aKM,A.dQ)
w(A.iz,[B.any,B.btL])
v(B.adV,A.R)
x(B.awZ,A.hy)})()
A.cM(b.typeUniverse,JSON.parse('{"Yy":{"C":[],"r":[]},"aTB":{"E":["Yy"]},"Ok":{"C":[],"r":[]},"aol":{"E":["Ok"]},"aSr":{"O":[],"r":[]},"aKM":{"dQ":["dS"],"bs":[]}}'))
var y={z:A.S("c6<E<C>>"),n:A.S("abO"),B:A.S("Q6"),l:A.S("IR"),g:A.S("av"),A:A.S("cm<T>"),f:A.S("cm<a9>"),w:A.S("i?"),v:A.S("~")};(function constants(){D.ano=new A.b_(0,260,0,260)
D.cFT=new B.btL(3,"free")
D.ug=new B.any(0,"pan")
D.Aj=new B.any(1,"scale")
D.cCR=new B.any(2,"rotate")})()};
(a=>{a["grJ/7+jCwVANz1g7tM8PLpv0Zmg="]=a.current})($__dart_deferred_initializers__);