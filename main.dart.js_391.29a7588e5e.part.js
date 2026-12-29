((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
bp9(d){var x=d.U(y.n)
return x==null?null:x.f},
XR:function XR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aSb:function aSb(){this.c=this.a=this.d=null},
cQa:function cQa(d){this.a=d},
cQc:function cQc(d){this.a=d},
cQb:function cQb(d){this.a=d},
cQf:function cQf(d){this.a=d},
cQe:function cQe(d,e,f){this.a=d
this.b=e
this.c=f},
cQd:function cQd(d,e){this.a=d
this.b=e},
bkK(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.av(0,e)
w=f.av(0,e)
return e.ao(0,w.qP(A.au(x.Wd(w)/t,0,1)))},
eCO(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.av(0,q),o=e.b,n=o.av(0,q),m=e.d,l=m.av(0,q),k=p.Wd(n),j=n.Wd(n),i=p.Wd(l),h=l.Wd(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bkK(d,q,o),B.bkK(d,o,x),B.bkK(d,x,m),B.bkK(d,m,q)]
v=A.fx()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.ce()},
eJ3(){var x=A.jf()
return new B.aJt(x,$.H())},
elY(d,e,f){return Math.log(f/d)/Math.log(e/100)},
enw(d,e){var x,w,v,u,t,s,r=new A.dN(new Float64Array(16))
r.cB(d)
r.jT(r)
x=e.a
w=e.b
v=new A.f9(new Float64Array(3))
v.hB(x,w,0)
v=r.ts(v)
u=e.c
t=new A.f9(new Float64Array(3))
t.hB(u,w,0)
t=r.ts(t)
w=e.d
s=new A.f9(new Float64Array(3))
s.hB(u,w,0)
s=r.ts(s)
u=new A.f9(new Float64Array(3))
u.hB(x,w,0)
u=r.ts(u)
x=new A.f9(new Float64Array(3))
x.cB(v)
w=new A.f9(new Float64Array(3))
w.cB(t)
v=new A.f9(new Float64Array(3))
v.cB(s)
t=new A.f9(new Float64Array(3))
t.cB(u)
return new B.ad1(x,w,v,t)},
elM(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.N,w=0;w<4;++w){v=r[w]
u=B.eCO(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.S(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.S(x.a,t)}return B.e7x(x)},
e7x(d){return new A.S(A.FV(C.i.ah(d.a,9)),A.FV(C.i.ah(d.b,9)))},
eP1(d,e){if(d.A(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bl:C.a0},
NT:function NT(d,e){this.w=d
this.a=e},
anh:function anh(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.dz$=f
_.bt$=g
_.c=_.a=null},
cHm:function cHm(){},
aR5:function aR5(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aJt:function aJt(d,e){var _=this
_.a=d
_.F$=0
_.G$=e
_.bc$=_.aS$=0},
amy:function amy(d,e){this.a=d
this.b=e},
brS:function brS(d,e){this.a=d
this.b=e},
avI:function avI(){},
ad1:function ad1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[67],B)
D=c[284]
B.XR.prototype={
B(){return new B.aSb()}}
B.aSb.prototype={
T(){var x=this
x.a5()
if(x.d==null)x.d=x.a3w()},
a3w(){var x=0,w=A.q(y.w),v,u=this,t
var $async$a3w=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.c
t.toString
t=B.bp9(t)
v=t==null?null:t.ad6(u.a.c)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a3w,w)},
aGn(d,e){var x=null
return A.qr(d,x,x,new B.cQa(this),e,x,x,A.a("Mesajdaki foto\u011fraf",x),x)},
aKB(){var x=null
return A.cD(A.a5(A.c(A.a("Foto\u011fraf a\xe7\u0131lamad\u0131. Yeniden dene",x),x,x,x,x,x,x,x,x,x),x,x,x,new B.cQc(this),x,x),x,x)},
n(d){var x,w=this.a,v=w.d
if(v==null)v=4
x=w.e
return new A.bQ(D.amQ,new A.BW(C.i.bV(v/(x==null?3:x),0.5,2),A.o1(A.be(12),A.bS(new B.cQf(this),this.d,y.w),C.aJ),null),null)}}
B.NT.prototype={
B(){var x=null,w=y.z
return new B.anh(new A.c5(x,w),new A.c5(x,w),x,x)}}
B.anh.prototype={
gdr(){var x=this.d
if(x===$){this.a.toString
x=B.eJ3()
this.d=x}return x},
ga0q(){var x,w=$.aQ.a3$.x.h(0,this.e).gaA()
w.toString
x=y.g.a(w).gP()
this.a.toString
return C.A.WV(new A.ao(0,0,0+x.a,0+x.b))},
ga7b(){var x=$.aQ.a3$.x.h(0,this.f).gaA()
x.toString
x=y.g.a(x).gP()
return new A.ao(0,0,0+x.a,0+x.b)},
HL(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.A(0,C.N)){x=new A.dN(new Float64Array(16))
x.cB(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dN(new Float64Array(16))
w.cB(a0)
w.eQ(a1.a,a1.b,0,1)
v=B.enw(w,d.ga7b())
if(d.ga0q().gaWX(0))return w
x=d.ga0q()
u=d.ay
t=A.jf()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.eQ(q/2,o/2,0,1)
t.acD(u)
t.eQ(-q/2,-o/2,0,1)
u=new A.f9(new Float64Array(3))
u.hB(r,x,0)
u=t.ts(u)
q=new A.f9(new Float64Array(3))
q.hB(s,x,0)
q=t.ts(q)
x=new A.f9(new Float64Array(3))
x.hB(s,p,0)
x=t.ts(x)
s=new A.f9(new Float64Array(3))
s.hB(r,p,0)
s=t.ts(s)
r=new Float64Array(3)
new A.f9(r).cB(u)
u=new Float64Array(3)
new A.f9(u).cB(q)
q=new Float64Array(3)
new A.f9(q).cB(x)
x=new Float64Array(3)
new A.f9(x).cB(s)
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
x=new A.f9(new Float64Array(3))
x.hB(m,l,0)
u=new A.f9(new Float64Array(3))
u.hB(k,l,0)
s=new A.f9(new Float64Array(3))
s.hB(k,j,0)
r=new A.f9(new Float64Array(3))
r.hB(m,j,0)
q=new A.f9(new Float64Array(3))
q.cB(x)
x=new A.f9(new Float64Array(3))
x.cB(u)
u=new A.f9(new Float64Array(3))
u.cB(s)
s=new A.f9(new Float64Array(3))
s.cB(r)
i=new B.ad1(q,x,u,s)
h=B.elM(i,v)
if(h.A(0,C.N))return w
x=w.Z2().a
u=x[0]
x=x[1]
g=a0.EO()
u-=h.a*g
x-=h.b*g
f=new A.dN(new Float64Array(16))
f.cB(a0)
s=new A.f9(new Float64Array(3))
s.hB(u,x,0)
f.awX(s)
e=B.elM(i,B.enw(f,d.ga7b()))
if(e.A(0,C.N))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dN(new Float64Array(16))
x.cB(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dN(new Float64Array(16))
s.cB(a0)
r=new A.f9(new Float64Array(3))
r.hB(u,x,0)
s.awX(r)
return s},
ak4(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dN(new Float64Array(16))
x.cB(d)
return x}w=q.gdr().a.EO()
x=q.ga7b()
v=q.ga0q()
u=q.ga7b()
t=q.ga0q()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
q.a.toString
r=A.au(s,0.8,2.5)/w
x=new A.dN(new Float64Array(16))
x.cB(d)
x.tA(r,r,r,1)
return x},
bBP(d,e,f){var x,w,v,u
if(e===0){x=new A.dN(new Float64Array(16))
x.cB(d)
return x}w=this.gdr().n_(f)
x=new A.dN(new Float64Array(16))
x.cB(d)
v=w.a
u=w.b
x.eQ(v,u,0,1)
x.acD(-e)
x.eQ(-v,-u,0,1)
return x},
a2_(d){var x
A:{x=!0
if(D.cyz===d){x=!1
break A}if(D.A5===d){this.a.toString
break A}if(D.u9===d||d==null){this.a.toString
break A}x=null}return x},
aEu(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.A5
else return D.u9},
bEq(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.ft()
x=v.y
x.sC(x.a)
x=v.r
if(x!=null)x.a.a2(v.ga2q())
v.r=null}x=v.z
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.ft()
x=v.z
x.sC(x.a)
x=v.w
if(x!=null)x.a.a2(v.ga2v())
v.w=null}v.Q=v.ch=null
v.at=v.gdr().a.EO()
v.as=v.gdr().n_(d.b)
v.ax=v.ay},
bEs(d){var x,w,v,u,t,s,r=this,q=r.gdr().a.EO(),p=r.x=d.c,o=r.gdr().n_(p),n=r.ch
if(n===D.u9)n=r.ch=r.aEu(d)
else if(n==null){n=r.aEu(d)
r.ch=n}if(!r.a2_(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdr().sC(r.ak4(r.gdr().a,n*d.d/q))
x=r.gdr().n_(p)
n=r.gdr()
w=r.gdr().a
v=r.as
v.toString
n.sC(r.HL(w,x.av(0,v)))
u=r.gdr().n_(p)
p=r.as
p.toString
if(!B.e7x(p).A(0,B.e7x(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdr().sC(r.bBP(r.gdr().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eP1(n,o)}n=r.as
n.toString
s=o.av(0,n)
r.gdr().sC(r.HL(r.gdr().a,s))
r.as=r.gdr().n_(p)
break}r.a.toString},
bEo(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a2(l.ga2q())
x=l.w
if(x!=null)x.a.a2(l.ga2v())
x=l.y
x===$&&A.d()
x.sC(x.a)
x=l.z
x===$&&A.d()
x.sC(x.a)
x=l.ch
if(!l.a2_(x)){l.Q=null
return}A:{if(D.u9===x){x=d.a.a
if(x.gdW()<50){l.Q=null
return}w=l.gdr().a.Z2().a
v=w[0]
w=w[1]
l.a.toString
u=A.bhQ(0.0000135,v,x.a,0)
l.a.toString
t=A.bhQ(0.0000135,w,x.b,0)
x=x.gdW()
l.a.toString
s=B.elY(x,0.0000135,10)
x=u.gKQ()
r=t.gKQ()
q=y.A
p=q.i("h2<c3.T>")
o=l.y
l.r=new A.bW(o,new A.h2(new A.k9(C.lq),new A.ck(new A.S(v,w),new A.S(x,r),q),p),p.i("bW<c3.T>"))
o.e=A.dI(0,0,0,C.i.aa(s*1000),0,0)
o.ae(l.ga2q())
l.y.cf()
break A}if(D.A5===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdr().a.EO()
l.a.toString
m=A.bhQ(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.elY(w,0.0000135,0.1)
x=m.iP(s)
w=y.f
v=w.i("h2<c3.T>")
r=l.z
l.w=new A.bW(r,new A.h2(new A.k9(C.lq),new A.ck(n,x,w),v),v.i("bW<c3.T>"))
r.e=A.dI(0,0,0,C.i.aa(s*1000),0,0)
r.ae(l.ga2v())
l.z.cf()
break A}break A}},
bzh(d){var x,w,v,u,t,s,r,q=this,p=d.gf1(),o=d.gbx()
if(y.l.b(d)){x=d.gdu()===C.dB
if(x)q.a.toString
if(x){q.a.toString
x=o.ao(0,d.gn5())
w=d.gn5()
v=A.Pv(d.gdk(),null,w,x)
if(!q.a2_(D.u9)){q.a.toString
return}u=q.gdr().n_(p)
t=q.gdr().n_(p.av(0,v))
q.gdr().sC(q.HL(q.gdr().a,t.av(0,u)))
q.a.toString
return}if(d.gn5().b===0)return
x=d.gn5()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.gkf()
else return
q.a.toString
if(!q.a2_(D.A5))return
u=q.gdr().n_(p)
q.gdr().sC(q.ak4(q.gdr().a,s))
r=q.gdr().n_(p)
q.gdr().sC(q.HL(q.gdr().a,r.av(0,u)))
q.a.toString},
bv4(){var x,w,v,u,t,s=this,r=s.y
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.r
if(r!=null)r.a.a2(s.ga2q())
s.r=null
r=s.y
r.sC(r.a)
return}r=s.gdr().a.Z2().a
x=r[0]
r=r[1]
w=s.gdr()
v=s.gdr().a
u=s.gdr()
t=s.r
w.sC(s.HL(v,u.n_(t.b.aE(t.a.gC())).av(0,s.gdr().n_(new A.S(x,r)))))},
bwD(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a2(s.ga2v())
s.w=null
r=s.z
r.sC(r.a)
return}r=s.w
x=r.b.aE(r.a.gC())
r=s.gdr().a.EO()
w=s.gdr()
v=s.x
v===$&&A.d()
u=w.n_(v)
s.gdr().sC(s.ak4(s.gdr().a,x/r))
t=s.gdr().n_(s.x)
s.gdr().sC(s.HL(s.gdr().a,t.av(0,u)))},
bxU(){this.j(new B.cHm())},
ac(){var x=this,w=null
x.an()
x.y=A.dp(w,w,w,1,w,x)
x.z=A.dp(w,w,w,1,w,x)
x.gdr().ae(x.gaFZ())},
aO(d){this.b1(d)
this.a.toString
return},
q(){var x=this,w=x.y
w===$&&A.d()
w.q()
w=x.z
w===$&&A.d()
w.q()
x.gdr().a2(x.gaFZ())
x.a.toString
w=x.gdr()
w.G$=$.H()
w.F$=0
x.baJ()},
n(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdr().a
w=u.a.w
v=new B.aR5(w,u.e,C.n,!0,x,t,t)
return A.x1(C.eC,A.wV(C.cc,v,C.l,!1,t,t,t,t,t,t,t,t,t,t,t,t,u.gbEn(),u.gbEp(),u.gbEr(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.S(0,-0.005)),u.f,t,t,t,u.gbzg(),t)}}
B.aR5.prototype={
n(d){var x=this,w=A.Rl(x.w,new A.eM(x.c,x.d),null,x.r,!0)
return A.GP(w,x.e,null)}}
B.aJt.prototype={
n_(d){var x=this.a,w=new A.dN(new Float64Array(16))
if(w.jT(x)===0)A.aI(A.ix(x,"other","Matrix cannot be inverted"))
x=new A.f9(new Float64Array(3))
x.hB(d.a,d.b,0)
x=w.ts(x).a
return new A.S(x[0],x[1])}}
B.amy.prototype={
O(){return"_GestureType."+this.b}}
B.brS.prototype={
O(){return"PanAxis."+this.b}}
B.avI.prototype={
ci(){this.cS()
this.cJ()
this.fd()},
q(){var x=this,w=x.bt$
if(w!=null)w.a2(x.geT())
x.bt$=null
x.N()}}
B.ad1.prototype={
p(d){var x=this
return"[0] "+x.a.p(0)+"\n[1] "+x.b.p(0)+"\n[2] "+x.c.p(0)+"\n[3] "+x.d.p(0)+"\n"},
A(d,e){var x=this
if(e==null)return!1
return e instanceof B.ad1&&x.d.A(0,e.d)&&x.c.A(0,e.c)&&x.b.A(0,e.b)&&x.a.A(0,e.a)},
gW(d){var x=this
return A.aY(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
var z=a.updateTypes(["~()","NT(v)","~(aeQ)","~(aeS)","~(ZB)","~(mL)"])
B.cQa.prototype={
$3(d,e,f){return this.a.aKB()},
$S:1884}
B.cQc.prototype={
$0(){var x=this.a
return x.j(new B.cQb(x))},
$S:0}
B.cQb.prototype={
$0(){var x=this.a
x.d=x.a3w()},
$S:0}
B.cQf.prototype={
$2(d,e){var x,w,v=null
if(e.a!==C.cM)return C.af
x=e.b
if(x==null)return this.a.aKB()
w=this.a
return A.dS(!1,v,!0,w.aGn(x,C.d9),v,!0,v,v,v,v,v,v,v,v,v,v,v,new B.cQe(w,d,x),v,v,v,v,v,v,v)},
$S:1885}
B.cQe.prototype={
$0(){return A.dX(this.b,null,new B.cQd(this.a,this.c),"Kapat",!0,A.a("Foto\u011fraf",null),y.v)},
$S:0}
B.cQd.prototype={
$1(d){return new B.NT(this.a.aGn(this.b,C.uR),null)},
$S:z+1}
B.cHm.prototype={
$0(){},
$S:0};(function aliases(){var x=B.avI.prototype
x.baJ=x.q})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.anh.prototype,"gbEp","bEq",2)
x(v,"gbEr","bEs",3)
x(v,"gbEn","bEo",4)
x(v,"gbzg","bzh",5)
w(v,"ga2q","bv4",0)
w(v,"ga2v","bwD",0)
w(v,"gaFZ","bxU",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.D,[B.XR,B.NT])
w(A.F,[B.aSb,B.avI])
w(A.d0,[B.cQa,B.cQd])
w(A.dr,[B.cQc,B.cQb,B.cQe,B.cHm])
v(B.cQf,A.el)
v(B.anh,B.avI)
v(B.aR5,A.O)
v(B.aJt,A.dM)
w(A.j_,[B.amy,B.brS])
v(B.ad1,A.R)
x(B.avI,A.hu)})()
A.cV(b.typeUniverse,JSON.parse('{"XR":{"D":[],"r":[]},"aSb":{"F":["XR"]},"NT":{"D":[],"r":[]},"anh":{"F":["NT"]},"aR5":{"O":[],"r":[]},"aJt":{"dM":["dN"],"bq":[]}}'))
var y={z:A.T("c5<F<D>>"),n:A.T("aaZ"),B:A.T("PA"),l:A.T("Iu"),g:A.T("at"),A:A.T("ck<S>"),f:A.T("ck<aa>"),w:A.T("j?"),v:A.T("~")};(function constants(){D.amQ=new A.aW(0,260,0,260)
D.cBC=new B.brS(3,"free")
D.u9=new B.amy(0,"pan")
D.A5=new B.amy(1,"scale")
D.cyz=new B.amy(2,"rotate")})()};
(a=>{a["BnM/bK7yXgOv6YRVZLQVT96G0Wk="]=a.current})($__dart_deferred_initializers__);