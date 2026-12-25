((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,H,I,K,L,M,N,O,F,B={
dXB(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0*a1
if(e===0||d.length<e*4)return new B.TS(a3,a2,0,0,0)
w=new Float64Array(e)
for(v=0,u=0;u<e;++u){t=u*4
s=0.299*d[t]+0.587*d[t+1]+0.114*d[t+2]
w[u]=s
v+=s}r=v/e
for(q=0,u=0;u<e;++u){p=w[u]-r
q+=p*p}for(o=a1-1,n=a0-1,m=0,l=0,k=0,s=1;s<o;++s)for(j=s*a0,i=1;i<n;++i){u=j+i
h=w[u-1]+w[u+1]+w[u-a0]+w[u+a0]-4*w[u]
m+=h
l+=h*h;++k}o=k===0
g=o?0:m/k
f=o?0:l/k-g*g
return new B.TS(a3,a2,r,Math.sqrt(q/e),Math.sqrt(Math.max(0,f)))},
LK(d){return B.dXC(d)},
dXC(d){var w=0,v=A.p(x.E),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$LK=A.l(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=8
return A.i(B.dJX(d,null),$async$LK)
case 8:w=7
return A.i(f.jE(),$async$LK)
case 7:r=f
q=r.b.c
p=r.b.d
r.b.n()
o=Math.min(256,A.o5(q))
w=10
return A.i(B.dJX(d,o),$async$LK)
case 10:w=9
return A.i(f.jE(),$async$LK)
case 9:n=f
w=11
return A.i(n.b.r0(C.Eq),$async$LK)
case 11:m=f
l=n.b.c
k=n.b.d
n.b.n()
if(m==null){u=null
w=1
break}j=B.dXB(J.qY(C.cJ.ge6(m)),l,k,p,q)
u=j
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.n(u,v)
case 2:return A.m(s.at(-1),v)}})
return A.o($async$LK,v)},
TS:function TS(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ij(d){var w,v,u,t=C.f.m(C.i.ac(d)),s=new A.dP("")
for(w=t.length,v=0,u="";v<w;++v){if(v>0&&C.f.a8(w-v,3)===0&&t[v-1]!=="-")u=s.a=u+"."
u+=t[v]
s.a=u}return s.m(0)},
dvk(d,e){return C.i.ac(d)===C.i.ac(e)?B.ij(d)+" kcal":B.ij(d)+"\u2013"+B.ij(e)+" kcal"},
dWu(d,e,f,g){return new B.wT(null,null,null,g,d,f,e)},
wT:function wT(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
o0(d){var w,v
A:{w=null
if(d instanceof A.L)break A
if(d instanceof A.av){w="Beslenme mod\xfcl\xfc veritaban\u0131nda kurulu de\u011fil (migration uygulanmad\u0131)."
break A}if(d instanceof A.aY){w="Oturum a\xe7man\u0131z gerekiyor."
break A}if(d instanceof A.a3){v=d.a
w=v
break A}}return w},
hN(d,e){var w=null,v=A.e8(d)
return v==null?w:v.al(A.b_(w,w,w,w,w,C.k,w,A.c(e,w,w,w,w,w,w,w,w,w),w,C.I,w,w,w,w,w,w,w,w,w,w))},
dGV(d){return""+A.af(d)+" "+C.hG[A.a9(d)-1]},
aoA(d){var w=0,v=A.p(x.U),u,t,s,r,q
var $async$aoA=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:w=3
return A.i(A.Q7("image/png,image/jpeg,image/webp"),$async$aoA)
case 3:q=f
if(q==null||d.e==null){u=null
w=1
break}t=q.b
if(!O.HG.l(0,t)){t=A.h(d).e
t===$&&A.b()
B.hN(d,A.f(t,"wellness.yalnizcaJpegPngVeya",null))
u=null
w=1
break}s=q.c
if(s.length>5242880){t=A.h(d).e
t===$&&A.b()
B.hN(d,A.f(t,"wellness.fotografEnFazla5",null))
u=null
w=1
break}w=4
return A.i(B.LK(s),$async$aoA)
case 4:r=f
if(d.e==null){u=null
w=1
break}if(r==null){t=A.h(d).e
t===$&&A.b()
B.hN(d,A.f(t,"wellness.gorselAcilamadiDosyaBozuk",null))
u=null
w=1
break}u=new A.bD(s,t,r)
w=1
break
case 1:return A.n(u,v)}})
return A.o($async$aoA,v)},
e1c(){return new B.GT(null)},
Hr:function Hr(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
GT:function GT(d){this.a=d},
amA:function amA(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
d7P:function d7P(d,e){this.a=d
this.b=e},
d7T:function d7T(d,e){this.a=d
this.b=e},
d7S:function d7S(d,e){this.a=d
this.b=e},
d7U:function d7U(d){this.a=d},
d7R:function d7R(d){this.a=d},
d7Q:function d7Q(d,e){this.a=d
this.b=e},
am0:function am0(d,e,f){this.c=d
this.d=e
this.a=f},
am1:function am1(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
d47:function d47(d,e){this.a=d
this.b=e},
d40:function d40(d,e){this.a=d
this.b=e},
d45:function d45(){},
d43:function d43(d){this.a=d},
d44:function d44(d){this.a=d},
d46:function d46(d,e){this.a=d
this.b=e},
d41:function d41(d){this.a=d},
d42:function d42(d){this.a=d},
d4_:function d4_(d){this.a=d},
d4d:function d4d(d){this.a=d},
d4e:function d4e(d){this.a=d},
d4f:function d4f(d,e){this.a=d
this.b=e},
d49:function d49(d){this.a=d},
d4a:function d4a(d){this.a=d},
d4b:function d4b(){},
d4c:function d4c(d){this.a=d},
d48:function d48(d,e,f){this.a=d
this.b=e
this.c=f},
aJZ:function aJZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
c57:function c57(d,e){this.a=d
this.b=e},
c58:function c58(d,e){this.a=d
this.b=e},
aWU:function aWU(d,e){this.c=d
this.a=e},
Hf:function Hf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agT:function agT(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=$
_.z=j
_.Q=k
_.as=null
_.at=!1
_.c=_.a=null},
cqy:function cqy(d){this.a=d},
cql:function cql(d,e){this.a=d
this.b=e},
cqk:function cqk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqm:function cqm(d){this.a=d},
cqn:function cqn(d){this.a=d},
cqs:function cqs(){},
cqt:function cqt(d){this.a=d},
cqr:function cqr(d,e){this.a=d
this.b=e},
cqu:function cqu(d,e){this.a=d
this.b=e},
cqq:function cqq(d,e){this.a=d
this.b=e},
cqv:function cqv(d,e){this.a=d
this.b=e},
cqp:function cqp(d,e){this.a=d
this.b=e},
cqw:function cqw(d,e){this.a=d
this.b=e},
cqo:function cqo(d,e){this.a=d
this.b=e},
cqx:function cqx(d){this.a=d},
agU:function agU(d){this.a=d},
agV:function agV(){this.c=this.a=this.d=null},
cqC:function cqC(d,e){this.a=d
this.b=e},
cqB:function cqB(d){this.a=d},
cqz:function cqz(d){this.a=d},
cqA:function cqA(d){this.a=d},
cqG:function cqG(d,e){this.a=d
this.b=e},
cqE:function cqE(d,e,f){this.a=d
this.b=e
this.c=f},
cqD:function cqD(d){this.a=d},
cqF:function cqF(d,e){this.a=d
this.b=e},
P4:function P4(d,e,f){this.c=d
this.d=e
this.a=f},
aQk:function aQk(){this.c=this.a=this.d=null},
cGb:function cGb(d,e){this.a=d
this.b=e},
cGa:function cGa(){},
abJ:function abJ(d){this.a=d},
abK:function abK(){this.c=this.a=this.d=null},
bKi:function bKi(d,e){this.a=d
this.b=e},
bKl:function bKl(d,e){this.a=d
this.b=e},
bKk:function bKk(){},
bKm:function bKm(d){this.a=d},
bKj:function bKj(d,e,f){this.a=d
this.b=e
this.c=f},
H_:function H_(d,e){this.c=d
this.a=e},
abI:function abI(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bKa:function bKa(d){this.a=d},
bKb:function bKb(d){this.a=d},
bKe:function bKe(d){this.a=d},
bKd:function bKd(d,e){this.a=d
this.b=e},
bKf:function bKf(d){this.a=d},
bKc:function bKc(d,e){this.a=d
this.b=e},
bKg:function bKg(d){this.a=d},
acs:function acs(d,e,f){this.c=d
this.d=e
this.a=f},
act:function act(d,e){var _=this
_.d=null
_.e=d
_.f=null
_.r=e
_.w="front"
_.x="medium"
_.y="chest"
_.z="daylight"
_.at=_.as=_.Q=!1
_.c=_.a=null},
bTe:function bTe(d){this.a=d},
bTf:function bTf(d){this.a=d},
bTg:function bTg(d){this.a=d},
bTh:function bTh(d){this.a=d},
bT8:function bT8(d,e,f){this.a=d
this.b=e
this.c=f},
bTb:function bTb(){},
bT9:function bT9(d){this.a=d},
bTa:function bTa(d){this.a=d},
bTc:function bTc(d,e){this.a=d
this.b=e},
bTd:function bTd(d,e){this.a=d
this.b=e},
bTs:function bTs(d){this.a=d},
bTr:function bTr(d,e){this.a=d
this.b=e},
bTt:function bTt(d){this.a=d},
bTq:function bTq(d,e){this.a=d
this.b=e},
bTu:function bTu(d){this.a=d},
bTv:function bTv(d){this.a=d},
bTp:function bTp(d,e){this.a=d
this.b=e},
bTw:function bTw(d){this.a=d},
bTo:function bTo(d,e){this.a=d
this.b=e},
bTx:function bTx(d){this.a=d},
bTn:function bTn(d,e){this.a=d
this.b=e},
bTy:function bTy(d){this.a=d},
bTm:function bTm(d,e){this.a=d
this.b=e},
bTz:function bTz(d,e){this.a=d
this.b=e},
bTj:function bTj(d,e){this.a=d
this.b=e},
bTk:function bTk(d,e){this.a=d
this.b=e},
bTi:function bTi(d,e,f){this.a=d
this.b=e
this.c=f},
bTl:function bTl(d,e){this.a=d
this.b=e},
akA:function akA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akB:function akB(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
cU_:function cU_(d){this.a=d},
cU0:function cU0(d,e){this.a=d
this.b=e},
cTZ:function cTZ(){},
cTX:function cTX(d){this.a=d},
cTY:function cTY(d){this.a=d},
cU7:function cU7(d,e){this.a=d
this.b=e},
cU6:function cU6(d,e,f){this.a=d
this.b=e
this.c=f},
cU8:function cU8(d,e){this.a=d
this.b=e},
cU5:function cU5(d,e,f){this.a=d
this.b=e
this.c=f},
cU9:function cU9(d){this.a=d},
cU4:function cU4(d,e){this.a=d
this.b=e},
cUa:function cUa(d){this.a=d},
cU3:function cU3(d,e){this.a=d
this.b=e},
cUb:function cUb(d){this.a=d},
cU2:function cU2(d,e){this.a=d
this.b=e},
cUc:function cUc(d){this.a=d},
cU1:function cU1(d,e){this.a=d
this.b=e},
dJX(d,e){return A.CA(d,!0,null,e)},
kN(d){var w=d.C(x.o)
w=w==null?null:w.f
return w==null?C.atf:w}},D,P,G
J=c[1]
A=c[0]
C=c[2]
E=c[91]
H=c[118]
I=c[82]
K=c[130]
L=c[76]
M=c[99]
N=c[210]
O=c[149]
F=c[108]
B=a.updateHolder(c[10],B)
D=c[209]
P=c[84]
G=c[110]
B.TS.prototype={
aQ(){var w=this
return A.v(["width",w.a,"height",w.b,"brightness",A.ZE(C.i.ag(w.c,1)),"contrast",A.ZE(C.i.ag(w.d,1)),"sharpness",A.ZE(C.i.ag(w.e,1))],x.N,x.K)}}
B.wT.prototype={
aQ(){var w=this,v=w.b,u=x.N,t=x.z,s=w.e
return v!=null?A.v(["food_id",v,"grams",s,"source","food_db"],u,t):A.v(["name",w.d,"grams",s,"kcal_min",w.f,"kcal_max",w.r,"source","manual"],u,t)},
ga4q(){var w,v,u=this,t=u.a
if(t!=null)return t.aiJ(u.e)
w=u.c
if(w!=null){t=w.a
v=u.e
return new A.H(t*v,w.b*v)}t=u.f
if(t==null)t=0
v=u.r
return new A.H(t,v==null?0:v)}}
B.Hr.prototype={
P(){return"_Tab."+this.b}}
B.GT.prototype={
B(){return new B.amA(D.Jm)}}
B.amA.prototype={
a_(){var w=this
w.ab()
if(w.e==null&&w.f==null)w.Mx()},
Mx(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o,n
var $async$Mx=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:n=t.c
n.toString
s=B.kN(n)
w=3
return A.i(s.aNO(),$async$Mx)
case 3:r=e
if(t.c==null){w=1
break}t.j(new B.d7P(t,r))
w=!t.r&&r instanceof A.L?4:5
break
case 4:t.r=!0
w=6
return A.i(s.aOa(),$async$Mx)
case 6:q=e
n=t.c
if(n==null){w=1
break}if(q instanceof A.L){p=q.a
o=p>0}else{p=null
o=!1}if(o)B.hN(n,"Saklama s\xfcresi dolan "+A.e(p)+" foto\u011fraf silindi.")
case 5:case 1:return A.n(u,v)}})
return A.o($async$Mx,v)},
p(d){var w,v,u,t,s,r=this,q=null,p=A.t(d),o=r.e,n=x.p,m=A.a([],n)
for(w=x.O,v=0;v<5;++v){u=D.aZo[v]
m.push(A.ds(A.aJ(u.d,q,q,18),new A.d("wellness-tab-"+u.b,w),A.c(u.c,q,q,q,q,q,q,q,q,q),q,new B.d7T(r,u),r.d===u,q,q))}n=A.a([D.bjB,C.w,A.ai(C.x,m,C.z,q,8,8),C.E],n)
m=r.f
if(m!=null)n.push(new A.bJ(C.a1,m,q,D.c5I))
else if(o==null){m=A.h(d).e
m===$&&A.b()
n.push(A.c(A.f(m,"wellness.yukleniyor",q),q,q,q,q,q,p.ok.z,q,q,q))}else{m=r.d
t=r.w
switch(m.a){case 0:s=new B.am0(o,r.gadi(),q)
break
case 1:s=new B.agU(q)
break
case 2:s=D.cvx
break
case 3:s=new B.acs(o,r.gadi(),q)
break
case 4:s=new B.akA(o,r.gadi(),new B.d7U(r),q)
break
default:s=q}n.push(new A.fm(s,new A.d("wellness-"+m.b+"-"+t,w)))}return A.y(n,C.D,D.cbL,C.d,C.e,0,C.h)},
ZC(d){return this.bwB(d)},
bwB(d){var w=0,v=A.p(x.y),u,t=this,s,r,q
var $async$ZC=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:q=t.c
q.toString
w=3
return A.i(B.kN(q).ame(d),$async$ZC)
case 3:s=f
q=t.c
if(q==null){u=!1
w=1
break}r=B.o0(s)
if(r!=null){B.hN(q,r)
u=!1
w=1
break}t.j(new B.d7Q(t,d))
u=!0
w=1
break
case 1:return A.n(u,v)}})
return A.o($async$ZC,v)}}
B.am0.prototype={
B(){var w=new A.aD(Date.now(),0,!1)
return new B.am1(A.b5(A.ae(w),A.a9(w),A.af(w),0,0,0,0))},
Ry(d){return this.d.$1(d)}}
B.am1.prototype={
a_(){this.ab()
if(this.e==null)this.ix()},
ix(){var w=this.c
w.toString
this.j(new B.d47(this,B.kN(w)))},
gat_(){var w=new A.aD(Date.now(),0,!1),v=this.d,u=new A.aD(Date.now(),0,!1)
if(v.v(0,A.b5(A.ae(u),A.a9(u),A.af(u),0,0,0,0)))v=w
else{v=this.d
v=A.b5(A.ae(v),A.a9(v),A.af(v),12,0,0,0)}return v},
Um(d){return this.b1w(d)},
b1w(d){var w=0,v=A.p(x.H),u,t=this,s,r,q
var $async$Um=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:q=t.c
q.toString
w=3
return A.i(B.kN(q).aEv(d),$async$Um)
case 3:s=f
q=t.c
if(q==null){w=1
break}r=B.o0(s)
B.hN(q,r==null?""+d+" ml su eklendi.":r)
t.ix()
case 1:return A.n(u,v)}})
return A.o($async$Um,v)},
zk(d){return this.b1f(d)},
b1e(){return this.zk(null)},
b1f(d){var w=0,v=A.p(x.H),u=this,t,s
var $async$zk=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
t=B.kN(s)
s=u.c
s.toString
w=5
return A.i(A.b0(null,null,!0,null,new B.d40(u,d),s,null,!0,!0,x.y),$async$zk)
case 5:w=f===!0?2:4
break
case 2:if(u.c!=null)u.ix()
w=3
break
case 4:w=d!=null?6:7
break
case 6:w=8
return A.i(t.Qi(d.e),$async$zk)
case 8:case 7:case 3:return A.n(null,v)}})
return A.o($async$zk,v)},
oS(){return this.bq1()},
bq1(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$oS=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:i={}
h=t.a.c
w=!h.f?3:4
break
case 3:s=t.c
s.toString
w=5
return A.i(A.b0(null,null,!0,null,new B.d45(),s,null,!0,!0,x.y),$async$oS)
case 5:if(e!==!0||t.c==null){w=1
break}h=h.aHq(!0)
w=6
return A.i(t.a.Ry(h),$async$oS)
case 6:if(!e||t.c==null){w=1
break}case 4:s=t.c
s.toString
w=7
return A.i(B.aoA(s),$async$oS)
case 7:r=e
if(r==null||t.c==null){w=1
break}i.a=i.b=null
q=r.a
i.b=q
p=r.b
o=r.c
i.a=o
s=t.c
s.toString
n=B.kN(s)
w=8
return A.i(n.IU("meal",q,p),$async$oS)
case 8:m=e
s=t.c
if(s==null){w=1
break}if(!(m instanceof A.L)){i=B.o0(m)
B.hN(s,i==null?"Foto\u011fraf y\xfcklenemedi.":i)
w=1
break}s=m.a
w=9
return A.i(n.aOq(s,o),$async$oS)
case 9:l=e
k=!(l instanceof A.L)
w=k?10:11
break
case 10:w=12
return A.i(n.Qi(s),$async$oS)
case 12:case 11:s=t.c
if(s==null){w=1
break}if(k){i=B.o0(l)
B.hN(s,i==null?"Foto\u011fraf kaydedilemedi.":i)
w=1
break}j=l.a
w=16
return A.i(A.b0(null,null,!0,null,new B.d46(i,j),s,null,!0,!0,x.y),$async$oS)
case 16:w=e===!0&&t.c!=null?13:15
break
case 13:w=17
return A.i(t.zk(j),$async$oS)
case 17:w=14
break
case 15:w=18
return A.i(n.Qi(j.e),$async$oS)
case 18:i=t.c
if(i!=null){s=A.h(i).e
s===$&&A.b()
B.hN(i,A.f(s,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.n(u,v)}})
return A.o($async$oS,v)},
Uj(){var w=0,v=A.p(x.H),u=this,t
var $async$Uj=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.i(A.b0(null,null,!0,null,new B.d4_(u),t,null,!0,!0,x.y),$async$Uj)
case 2:if(e===!0&&u.c!=null)u.ix()
return A.n(null,v)}})
return A.o($async$Uj,v)},
p(d){var w,v,u,t,s,r,q=this,p=null,o=A.t(d),n=A.h(d).e
n===$&&A.b()
n=A.bd(p,p,p,F.Ea,p,p,D.c44,new B.d4d(q),p,p,p,p,A.f(n,"wellness.oncekiGun",p),p)
w=q.d
v=new A.aD(Date.now(),0,!1)
v=w.v(0,A.b5(A.ae(v),A.a9(v),A.af(v),0,0,0,0))
w=q.d
w=v?"Bug\xfcn \xb7 "+B.dGV(w):B.dGV(w)
w=A.c(w,D.c7G,p,p,p,p,o.ok.w,p,p,p)
v=A.h(d).e
v===$&&A.b()
v=A.f(v,"wellness.sonrakiGun",p)
u=q.d
t=new A.aD(Date.now(),0,!1)
s=x.p
v=A.ah(A.a([n,w,A.bd(p,p,p,C.d2,p,p,D.ct4,u.v(0,A.b5(A.ae(t),A.a9(t),A.af(t),0,0,0,0))?p:new B.d4e(q),p,p,p,p,v,p)],s),C.v,p,C.d,C.e,0,p)
w=A.h(d).e
w===$&&A.b()
w=A.cE(G.ch,D.cdD,A.c(A.f(w,"wellness.ogunEkle",p),p,p,p,p,p,p,p,p,p),q.gb1d(),p)
n=A.h(d).e
n===$&&A.b()
n=A.cD(C.E9,D.ceT,A.c(A.f(n,"wellness.fotograflaOgun",p),p,p,p,p,p,p,p,p,p),q.gbq0(),p)
r=A.h(d).e
r===$&&A.b()
return A.y(A.a([v,C.r,A.ai(C.x,A.a([w,n,A.cD(D.aGQ,D.bZ7,A.c(A.f(r,"wellness.hareketEkle",p),p,p,p,p,p,p,p,p,p),q.gb0T(),p)],s),C.z,p,8,8),C.E,new A.eJ(q.e,new B.d4f(q,o),"\xd6zet haz\u0131rlan\u0131yor\u2026",q.gB3(),p,x.m)],s),C.D,p,C.d,C.e,0,C.h)}}
B.aJZ.prototype={
p(d){var w,v,u,t,s,r,q,p=null,o="Kay\u0131t yok",n=A.t(d),m=new B.c57(A.b1(d,C.bG,x.l).w.a.a<600?1/0:260,n),l=this.c,k=l.b,j=k===0,i=j?o:B.dvk(l.c,l.d)
k=m.$5("energy",D.aDu,"Enerji (yakla\u015f\u0131k)",i,j?"\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.":""+k+" \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir")
i=C.i.ac(l.e)
w=C.i.ac(l.f)
v=C.i.ac(l.r)
u=C.i.ac(l.w)
j=l.x?" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok":""
j=m.$5("macros",D.aFi,"Besin \xf6\u011feleri","P "+i+" g \xb7 K "+w+" g \xb7 Y "+v+" g","Lif "+u+" g"+j)
u=B.ij(l.z)
i=this.d
i=i==null?"Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.":"Kendi belirledi\u011finiz: "+B.ij(i)+" ml"
w=x.p
v=A.a([],w)
for(t=x.O,s=0;s<2;++s){r=D.aMz[s]
q=""+r
v.push(A.nd(p,new A.d("water-"+q,t),A.c("+"+q+" ml",p,p,p,p,p,p,p,p,p),new B.c58(this,r),p,p))}i=m.$6$action("water",D.aG0,"Su",u+" ml",i,new A.G(C.au,A.ai(C.x,v,C.z,p,0,6),p))
v=l.Q
u=v===0
v=u?o:""+v+" dk"
if(u)u="Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket."
else{u=B.dvk(l.as,l.at)
t=l.ax
t=t>0?" \xb7 "+B.ij(t)+" ad\u0131m":""
t=u+" yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir)"+t
u=t}return A.ai(C.x,A.a([k,j,i,m.$5("activity",D.DF,"Hareket",v,u),m.$5("variety",D.aDc,"\xc7e\u015fitlilik",""+l.y+" farkl\u0131 besin","Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.")],w),C.z,p,12,12)}}
B.aWU.prototype={
p(d){var w,v,u,t,s,r,q,p,o,n=null,m=A.t(d),l=A.a([],x.p)
for(w=this.c,v=A.a1(w).i("cG<1>"),w=new A.cG(w,v),w=new A.aI(w,w.gG(0),v.i("aI<aj.E>")),u=x.s,t=m.ok.Q,v=v.i("aj.E");w.k();){s=w.d
if(s==null)s=v.a(s)
r=s.a
r=A.c(""+A.af(r)+" "+C.hG[A.a9(r)-1],n,n,n,n,n,n,n,n,n)
q=s.b
if(q===0)q="\xf6\u011f\xfcn yok"
else{p=s.c
o=s.d
p=C.i.ac(p)===C.i.ac(o)?B.ij(p)+" kcal":B.ij(p)+"\u2013"+B.ij(o)+" kcal"
p=""+q+" \xf6\u011f\xfcn \xb7 "+p
q=p}l.push(new A.bg(n,r,A.c(C.c.M(A.a([q,B.ij(s.z)+" ml su",""+s.Q+" dk hareket"],u)," \xb7 "),n,n,n,n,n,t,n,n,n),n,n,!0,n,n,n,n,n,n,!0,n,n,!1,n,n,n,!1,n,n,n,n,n,n,n,n,!0,n,n))}return A.bt(A.y(l,C.v,n,C.d,C.e,0,C.h),n,n,n,D.cbM,C.A,n)}}
B.Hf.prototype={
B(){var w=$.D()
return new B.agT(new A.M(C.y,w),new A.M(C.y,w),new A.M(C.y,w),new A.M(C.y,w),new A.M(C.y,w),new A.M(C.y,w),A.a([],x.n),D.b35)}}
B.agT.prototype={
gafa(){var w,v,u=this.y
if(u===$){w=this.a
v=w.d
u=v==null?null:v.c
if(u==null){w=w.c
if(A.bN(w)<11)u="breakfast"
else{if(A.bN(w)<16)w="lunch"
else w=A.bN(w)<22?"dinner":"snack"
u=w}}u=this.y=u}return u},
ak(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null
m.aC()
w=m.a.d
if(w!=null){v=w.d
if(v==null)v=""
m.e.sc2(v)
for(v=w.f,u=v.length,t=m.z,s=0;s<v.length;v.length===u||(0,A.x)(v),++s){r=v[s]
q=r.a
p=q!=null&&r.z!=="manual"
o=r.b
n=r.c
if(p)q=new B.wT(l,q,n<=0?C.xV:new A.H(r.d/n,r.e/n),o,n,l,l)
else q=new B.wT(l,l,l,o,n,r.d,r.e)
t.push(q)}}$.aN.id$.push(new B.cqy(m))},
n(){var w,v,u,t,s=this
for(w=[s.d,s.e,s.f,s.r,s.w,s.x],v=w.length,u=0;u<v;++u){t=w[u]
t.J$=$.D()
t.H$=0}s.T()},
P8(d){return this.bbR(d)},
bbR(d){var w=0,v=A.p(x.H),u,t=this,s,r
var $async$P8=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.i(B.kN(r).aJV(d),$async$P8)
case 3:s=f
if(t.c==null){w=1
break}t.j(new B.cql(t,s))
case 1:return A.n(u,v)}})
return A.o($async$P8,v)},
b1c(){var w,v,u,t=this,s=t.r.a.a,r=A.c3(A.ax(s,",","."))
s=t.w.a.a
w=A.c3(A.ax(s,",","."))
s=t.x.a.a
v=A.c3(A.ax(s,",","."))
if(C.b.u(t.f.a.a).length===0||r==null||r<=0){s=t.c
s.toString
u=A.h(s).e
u===$&&A.b()
B.hN(s,A.f(u,"wellness.adVeGramGirin",null))
return}if(w==null||v==null||w<0||v<w){s=t.c
s.toString
u=A.h(s).e
u===$&&A.b()
B.hN(s,A.f(u,"wellness.enerjiAraliginiEnAz",null))
return}t.j(new B.cqk(t,r,w,v))},
nb(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$nb=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:i=t.z
if(i.length===0){i=t.c
i.toString
s=A.h(i).e
s===$&&A.b()
B.hN(i,A.f(s,"wellness.oguneEnAzBir",null))
w=1
break}t.j(new B.cqm(t))
s=t.c
s.toString
s=B.kN(s)
r=t.a
q=r.d
p=q==null
o=p?null:q.a
q=p?null:q.b
r=q==null?r.c:q
q=t.gafa()
p=C.b.u(t.e.a.a)
if(p.length===0)p=null
n=t.a.e
m=n==null
l=m?null:n.e
w=3
return A.i(s.am8(m?null:n.a,r,o,i,q,p,l),$async$nb)
case 3:k=e
if(t.c==null){w=1
break}t.j(new B.cqn(t))
j=B.o0(k)
if(j!=null){i=t.c
i.toString
B.hN(i,j)
w=1
break}i=t.c
i.toString
s=A.h(i).e
s===$&&A.b()
B.hN(i,A.f(s,"wellness.ogunKaydedildi",null))
s=t.c
s.toString
A.R(s,!1).W(!0)
case 1:return A.n(u,v)}})
return A.o($async$nb,v)},
p(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.t(a3),e=h.z,d=C.c.el(e,C.xV,new B.cqs()),a0=h.a.d==null?"\xd6\u011f\xfcn ekle":"\xd6\u011f\xfcn\xfc d\xfczenle",a1=f.ok,a2=x.p
a0=A.a([A.c(a0,g,g,g,g,g,a1.r,g,g,g)],a2)
if(h.a.e!=null)a0.push(new A.G(C.bD,A.c("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",g,g,g,g,g,a1.Q,g,g,g),g))
a0.push(C.w)
w=h.gafa()
v=A.h(a3).e
v===$&&A.b()
v=A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(v,"wellness.ogun",g),g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g)
u=A.a([],x.I)
for(t=D.a2k.gam(),t=t.gF(t),s=x.r;t.k();){r=t.gt()
u.push(new A.ay(r.a,!0,A.c(r.b,g,g,g,g,g,g,g,g,g),C.H,g,s))}w=A.bT(v,w,!1,u,D.c2U,new B.cqt(h),x.N)
v=A.h(a3).e
v===$&&A.b()
v=A.a([w,C.w,A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),h.d,g,g,g,g,g,2,A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(v,"wellness.besinAraOrMercimek",g),g,!0,!0,!1,g,A.aJ(C.fU,g,g,g),g,g,g,g,g,g,g,g,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,D.cl6,g,g,g,g,g,1,g,g,!1,"\u2022",g,h.gbCc(),g,g,g,!1,g,g,!1,g,!0,g,C.t,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g)],a2)
w=h.as
if(w!=null)v.push(new A.G(C.au,new A.bJ(C.a1,w,g,g),g))
v.push(C.r)
w=A.a([],a2)
for(u=J.o9(h.Q,12),t=u.$ti,u=new A.aI(u,u.gG(0),t.i("aI<aj.E>")),s=x.O,t=t.i("aj.E");u.k();){r=u.d
if(r==null)r=t.a(r)
q=r.a
p=A.c(r.b,g,g,g,g,g,g,g,g,g)
o=r.d
if(o==null)o=""+C.i.ac(r.e)+" g"
n=r.e
m=C.i.ac(n)
l=r.aiJ(n).a
n=r.aiJ(n).b
n=C.i.ac(l)===C.i.ac(n)?B.ij(l)+" kcal":B.ij(l)+"\u2013"+B.ij(n)+" kcal"
l=r.z
l=l.length===0?"":" \xb7 "+C.c.M(l,", ")
w.push(new A.bg(g,p,A.c(o+" ("+m+" g) \xb7 "+n+l,g,g,g,g,g,g,g,g,g),N.Q2,g,!0,g,g,g,g,g,g,!0,new B.cqu(h,r),g,!1,g,g,g,!1,g,g,g,g,g,g,g,g,!0,g,new A.d("meal-food-"+q,s)))}v.push(new A.aB(g,180,A.bz(w,g,g,g,g,g,!1),g))
v.push(C.d_)
w=A.h(a3).e
w===$&&A.b()
v.push(A.c(A.f(w,"wellness.kalemler",g),g,g,g,g,g,a1.x,g,g,g))
if(e.length===0){w=A.h(a3).e
w===$&&A.b()
v.push(new A.G(new A.ar(0,8,0,8),A.c(A.f(w,"wellness.henuzKalemYok",g),g,g,g,g,g,g,g,g,g),g))}for(w=A.f0(e,0,x.G),u=J.O(w.a),w=w.b,t=new A.eE(u,w),r=x.f;t.k();){q={}
p=t.c
p=p>=0?new A.H(w+p,u.gt()):A.aE(A.cN())
q.a=q.b=null
k=p.a
q.b=k
j=q.a=p.b
p=""+k
o=j.ga4q().a
n=j.ga4q().b
o=C.i.ac(o)===C.i.ac(n)?B.ij(o)+" kcal":B.ij(o)+"\u2013"+B.ij(n)+" kcal"
o=A.c(j.d+"\n"+o,g,g,g,g,g,g,g,g,g)
n=A.ew(g,!1,g,D.aJz,g,!1,g,C.f.m(C.i.ac(j.e)),g,new A.d("meal-item-grams-"+p,s),C.a5,g,1,g,!1,new B.cqv(q,h),g,g,g,g,g,C.o,C.q,g,g)
m=q.b
l=a3.C(r)
l=l==null?g:l.f
l=(l==null?$.aS():l).e
l===$&&A.b()
v.push(new A.G(C.au,A.ah(A.a([new A.ea(1,C.aR,o,g),new A.aB(90,g,n,g),A.bd(g,g,g,C.e7,g,g,new A.d("meal-item-remove-"+m,s),new B.cqw(q,h),g,g,g,g,A.f(l,"wellness.kaldir",g),g)],a2),C.v,g,C.d,C.e,0,g),new A.d("meal-item-"+p,s)))}v.push(C.w)
w=A.h(a3).e
w===$&&A.b()
w=A.c(A.f(w,"wellness.listedeYokMuElle",g),g,g,g,g,g,g,g,g,g)
a1=a1.Q
u=A.c('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',g,g,g,g,g,a1,g,g,g)
t=A.h(a3).e
t===$&&A.b()
t=A.a([new A.aB(200,g,A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),h.f,g,g,g,g,g,2,A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(t,"wellness.ad",g),g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,D.cqk,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,C.t,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g),g)],a2)
for(r=[new A.bD("grams",h.r,"gram"),new A.bD("min",h.w,"en az kcal"),new A.bD("max",h.x,"en \xe7ok kcal")],q=r.length,i=0;i<q;++i){p=r[i]
t.push(new A.aB(110,g,A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),p.b,g,g,g,g,g,2,new A.cd(g,g,g,p.c,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,new A.d("meal-manual-"+p.a,s),g,C.a5,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,C.t,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g),g))}s=A.h(a3).e
s===$&&A.b()
t.push(A.ab(A.c(A.f(s,"wellness.ekle",g),g,g,g,g,g,g,g,g,g),D.c6J,g,g,h.gb1b(),g,g))
v.push(P.l3(A.a([u,A.ai(C.x,t,C.z,g,8,8)],a2),g,g,!1,D.c7Y,g,g,g,C.A,w))
w=A.h(a3).e
w===$&&A.b()
v.push(A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),h.e,g,g,g,g,g,2,A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(w,"wellness.notIstegeBagli",g),g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,D.c6v,g,g,g,500,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,C.t,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g))
a0.push(A.an(A.bz(v,g,g,g,g,g,!1),1))
a0.push(C.r)
a0.push(A.c(e.length===0?"":"\xd6nizleme (yakla\u015f\u0131k): "+B.dvk(d.a,d.b)+". Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",D.clI,g,g,g,g,a1,g,g,g))
a0.push(C.r)
a1=A.h(a3).e
a1===$&&A.b()
a1=A.ab(A.c(A.f(a1,"wellness.vazgec",g),g,g,g,g,g,g,g,g,g),g,g,g,new B.cqx(a3),g,g)
e=h.at
w=e?g:h.gP9()
a0.push(A.ah(A.a([a1,C.ab,A.au(!1,A.c(e?"Kaydediliyor\u2026":"Kaydet",g,g,g,g,g,g,g,g,g),C.p,g,g,D.chL,g,g,g,w,g,g)],a2),C.v,g,C.dC,C.e,0,g))
return A.ua(g,g,new A.bS(D.apb,new A.G(C.t,A.y(a0,C.D,g,C.d,C.e,0,C.h),g),g),g,g,g,C.K,D.c9T,C.eX,g,g,g)}}
B.agU.prototype={
B(){return new B.agV()}}
B.agV.prototype={
a_(){this.ab()
if(this.d==null)this.ix()},
ix(){this.j(new B.cqC(this,new A.aD(Date.now(),0,!1)))},
qi(d){return this.b92(d)},
b92(d){var w=0,v=A.p(x.H),u,t=this,s,r,q
var $async$qi=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:q=t.c
q.toString
w=3
return A.i(A.b0(null,null,!0,null,new B.cqB(d),q,null,!0,!0,x.y),$async$qi)
case 3:if(f!==!0||t.c==null){w=1
break}q=t.c
q.toString
w=4
return A.i(B.kN(q).aIr(d),$async$qi)
case 4:s=f
q=t.c
if(q==null){w=1
break}r=B.o0(s)
B.hN(q,r==null?"\xd6\u011f\xfcn silindi.":r)
t.ix()
case 1:return A.n(u,v)}})
return A.o($async$qi,v)},
p(d){var w=A.t(d)
return new A.eJ(this.d,new B.cqG(this,w),"\xd6\u011f\xfcnler y\xfckleniyor\u2026",this.gB3(),null,x.X)}}
B.P4.prototype={
B(){return new B.aQk()}}
B.aQk.prototype={
a_(){var w,v=this
v.ab()
if(v.d==null){w=v.c
w.toString
v.d=B.kN(w).aND(v.a.c)}},
p(d){var w=A.t(d),v=A.b3(10),u=this.a.d
return A.u4(v,new A.aB(u,u*1.25,A.bX(new B.cGb(this,w.ax),this.d,x.v),null),C.aW)}}
B.abJ.prototype={
B(){return new B.abK()}}
B.abK.prototype={
a_(){this.ab()
if(this.d==null)this.ix()},
ix(){this.j(new B.bKi(this,new A.aD(Date.now(),0,!1)))},
p(d){var w,v,u=this,t=null,s=A.t(d),r=A.h(d).e
r===$&&A.b()
r=A.cE(G.ch,D.bZ0,A.c(A.f(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bKl(u,d),t)
w=A.h(d).e
w===$&&A.b()
v=x.p
return A.y(A.a([A.ai(C.x,A.a([r,A.jf(A.cF(!1,A.c(A.f(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.d("activity-device",x.O),t,t,t,t,t,t),t,t,"Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t,t,t,t)],v),C.ap,t,8,8),C.r,A.c("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t,t,t,t,t,s.ok.Q,t,t,t),C.w,new A.eJ(u.d,new B.bKm(u),t,u.gB3(),t,x.k)],v),C.D,t,C.d,C.e,0,C.h)}}
B.H_.prototype={
B(){var w=$.D()
return new B.abI(new A.M(new A.as("30",C.C,C.B),w),new A.M(C.y,w),new A.M(C.y,w))}}
B.abI.prototype={
n(){var w=this,v=w.f,u=v.J$=$.D()
v.H$=0
v=w.r
v.J$=u
v.H$=0
v=w.w
v.J$=u
v.H$=0
w.T()},
nb(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$nb=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:l=A.aV(t.f.a.a,null)
k=A.aV(t.w.a.a,null)
if(l==null||l<1||l>600){if(t.d==="daily")s=(k==null?0:k)>0
else s=!1
s=!s}else s=!1
if(s){s=t.c
s.toString
r=A.h(s).e
r===$&&A.b()
B.hN(s,A.f(r,"wellness.sureyi1600DakikaArasinda",null))
w=1
break}t.j(new B.bKa(t))
s=t.c
s.toString
s=B.kN(s)
r=t.a.c
q=t.d
p=t.e
o=t.r.a.a
w=3
return A.i(s.am_(A.c3(A.ax(o,",",".")),l,p,q,r,k),$async$nb)
case 3:n=e
if(t.c==null){w=1
break}t.j(new B.bKb(t))
m=B.o0(n)
if(m!=null){s=t.c
s.toString
B.hN(s,m)
w=1
break}s=t.c
s.toString
r=A.h(s).e
r===$&&A.b()
B.hN(s,A.f(r,"wellness.hareketKaydedildi",null))
r=t.c
r.toString
A.R(r,!1).W(!0)
case 1:return A.n(u,v)}})
return A.o($async$nb,v)},
p(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.h(d).e
m===$&&A.b()
m=A.c(A.f(m,"wellness.hareketEkle",n),n,n,n,n,n,n,n,n,n)
w=o.d
v=A.h(d).e
v===$&&A.b()
v=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.f(v,"wellness.tur",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=x.I
t=A.a([],u)
for(s=D.a31.gam(),s=s.gF(s),r=x.r;s.k();){q=s.gt()
t.push(new A.ay(q.a,!0,A.c(q.b,n,n,n,n,n,n,n,n,n),C.H,n,r))}s=x.N
t=A.bT(v,w,!1,t,D.ckC,new B.bKe(o),s)
w=o.e
v=A.h(d).e
v===$&&A.b()
v=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.f(v,"wellness.tempo",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([],u)
for(q=D.a2q.gam(),q=q.gF(q);q.k();){p=q.gt()
u.push(new A.ay(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.H,n,r))}w=A.bT(v,w,!1,u,D.bXB,new B.bKf(o),s)
v=A.h(d).e
v===$&&A.b()
v=A.Y(n,C.l,!1,n,!0,C.k,n,A.Z(),o.f,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.f(v,"wellness.sureDakika",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,D.c6x,n,C.a5,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.q,n,n,n,n)
u=A.h(d).e
u===$&&A.b()
u=A.Y(n,C.l,!1,n,!0,C.k,n,A.Z(),o.r,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.f(u,"wellness.mesafeKmIstegeBagli",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,D.coB,n,C.a5,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.q,n,n,n,n)
s=A.h(d).e
s===$&&A.b()
r=x.p
s=A.y(A.a([t,w,v,u,A.Y(n,C.l,!1,n,!0,C.k,n,A.Z(),o.w,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.f(s,"wellness.adimIstegeBagli",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,D.c8p,n,C.a5,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.q,n,n,n,n)],r),C.v,n,C.d,C.G,0,C.h)
u=A.h(d).e
u===$&&A.b()
u=A.ab(A.c(A.f(u,"wellness.vazgec",n),n,n,n,n,n,n,n,n,n),n,n,n,new B.bKg(d),n,n)
w=o.x?n:o.gP9()
v=A.h(d).e
v===$&&A.b()
return A.bh(A.a([u,A.au(!1,A.c(A.f(v,"wellness.kaydet",n),n,n,n,n,n,n,n,n,n),C.p,n,n,D.ccJ,n,n,n,w,n,n)],r),new A.aB(420,n,s,n),n,D.bX2,m)}}
B.acs.prototype={
B(){return new B.act(A.aM(x.N),D.b34)},
Ry(d){return this.d.$1(d)}}
B.act.prototype={
gayS(){var w=this.a.c
return w.e&&w.r},
a_(){var w=this
w.ab()
if(w.d==null&&w.gayS())w.ix()},
ix(){return this.j(new B.bTe(this))},
AZ(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$AZ=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:i=t.c
i.toString
w=3
return A.i(B.aoA(i),$async$AZ)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=s.a
q=s.b
p=s.c
t.j(new B.bTf(t))
i=t.c
i.toString
o=B.kN(i)
w=4
return A.i(o.IU("body",r,q),$async$AZ)
case 4:n=e
if(t.c==null){w=1
break}if(!(n instanceof A.L)){t.j(new B.bTg(t))
i=t.c
i.toString
m=B.o0(n)
B.hN(i,m==null?"Foto\u011fraf y\xfcklenemedi.":m)
w=1
break}i=n.a
m=Date.now()
l=t.w
w=5
return A.i(o.aEi(t.x,t.y,t.z,i,l,p,new A.aD(m,0,!1)),$async$AZ)
case 5:k=e
m=k instanceof A.L
w=!m?6:7
break
case 6:w=8
return A.i(o.Qi(i),$async$AZ)
case 8:case 7:if(t.c==null){w=1
break}t.j(new B.bTh(t))
i=t.c
if(m){j=k.a
i.toString
m=J.aG(j)
B.hN(i,m.ga5(j)?"Foto\u011fraf kaydedildi.":"Foto\u011fraf kaydedildi; kalite notu: "+m.M(j," "))}else{i.toString
m=B.o0(k)
B.hN(i,m==null?"Foto\u011fraf kaydedilemedi.":m)}t.ix()
case 1:return A.n(u,v)}})
return A.o($async$AZ,v)},
a0c(d){return this.b6N(d)},
b6N(d){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o
var $async$a0c=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:o=A.a([],x.W)
for(s=J.O(d),r=t.e;s.k();){q=s.gt()
if(r.l(0,q.a))o.push(q)}if(o.length!==2){w=1
break}s=t.c
s.toString
w=3
return A.i(B.kN(s).aGX(o[1].a,o[0].a),$async$a0c)
case 3:p=f
s=t.c
if(s==null){w=1
break}r={}
r.a=null
if(p instanceof A.L){r.a=p.a
t.j(new B.bT8(r,t,o))}else{o=B.o0(p)
B.hN(s,o==null?"Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.":o)}case 1:return A.n(u,v)}})
return A.o($async$a0c,v)},
qi(d){return this.b90(d)},
b90(d){var w=0,v=A.p(x.H),u,t=this,s,r,q
var $async$qi=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:q=t.c
q.toString
w=3
return A.i(A.b0(null,null,!0,null,new B.bTb(),q,null,!0,!0,x.y),$async$qi)
case 3:if(f!==!0||t.c==null){w=1
break}q=t.c
q.toString
w=4
return A.i(B.kN(q).aIp(d),$async$qi)
case 4:s=f
q=t.c
if(q==null){w=1
break}r=B.o0(s)
B.hN(q,r==null?"Foto\u011fraf silindi.":r)
t.j(new B.bTc(t,d))
t.ix()
case 1:return A.n(u,v)}})
return A.o($async$qi,v)},
W9(d,e,f,g,h){var w,v,u,t=null,s=A.X(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,e,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),r=A.a([],x.I)
for(w=f.gam(),w=w.gF(w),v=x.r;w.k();){u=w.gt()
r.push(new A.ay(u.a,!0,A.c(u.b,t,t,t,t,t,t,t,t,t),C.H,t,v))}return new A.aB(190,t,A.bT(s,g,!1,r,new A.d(d,x.O),new B.bTd(h,g),x.N),t)},
p(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.t(d)
if(!n.gayS()){w=n.Q
v=A.h(d).e
v===$&&A.b()
w=A.hf(C.A,m,m,D.cnK,new B.bTs(n),D.bQS,A.c(A.f(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m),w)
v=n.as
u=n.Q
t=u?new B.bTt(n):m
t=A.hf(C.A,m,m,D.c6B,t,A.c("Saklama s\xfcresi: "+n.a.c.w+" g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",m,m,m,m,m,m,m,m,m),D.bPa,v)
v=u&&v?new B.bTu(n):m
u=A.h(d).e
u===$&&A.b()
return A.y(A.a([D.bjD,C.w,w,t,A.au(!1,A.c(A.f(u,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.p,m,m,D.c1r,m,m,m,v,m,m)],x.p),C.n,D.cmd,C.d,C.e,0,C.h)}w=A.h(d).e
w===$&&A.b()
v=l.ok
w=A.c(A.f(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m,m,m,m,m,v.Q,m,m,m)
u=n.W9("body-pose","Poz",D.a2s,n.w,new B.bTv(n))
t=n.W9("body-distance","Kamera mesafesi",D.a3D,n.x,new B.bTw(n))
s=n.W9("body-height","Kamera y\xfcksekli\u011fi",D.a2S,n.y,new B.bTx(n))
r=n.W9("body-lighting","I\u015f\u0131k",D.a2D,n.z,new B.bTy(n))
q=n.at
p=q?m:n.gbBp()
o=x.p
return A.y(A.a([D.bjs,C.w,w,C.J,v,C.r,A.ai(C.x,A.a([u,t,s,r,A.cE(D.aHz,D.c3z,A.c(q?"Y\xfckleniyor\u2026":"Foto\u011fraf y\xfckle",m,m,m,m,m,m,m,m,m),p,m)],o),C.ade,m,8,12),C.E,new A.eJ(n.d,new B.bTz(n,l),m,n.gB3(),m,x.V)],o),C.D,m,C.d,C.e,0,C.h)}}
B.akA.prototype={
B(){return new B.akB()},
Ry(d){return this.d.$1(d)},
bNB(){return this.e.$0()}}
B.akB.prototype={
gkf(){var w=this.d
return w===$?this.d=this.a.c:w},
gaf7(){var w,v=this.e
if(v===$){w=this.a.c.c
w=w==null?null:C.f.m(w)
if(w==null)w=""
v=this.e=new A.M(new A.as(w,C.C,C.B),$.D())}return v},
gaf9(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c.d
w=w==null?null:C.i.ag(w,1)
if(w==null)w=""
v=$.D()
u.f!==$&&A.aA()
t=u.f=new A.M(new A.as(w,C.C,C.B),v)}return t},
n(){var w=this.gaf7(),v=$.D()
w.J$=v
w.H$=0
w=this.gaf9()
w.J$=v
w.H$=0
this.T()},
nb(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o
var $async$nb=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:r=t.gaf7()
q=A.aV(C.b.u(r.a.a),null)
p=C.b.u(t.gaf9().a.a)
o=A.c3(A.ax(p,",","."))
if(C.b.u(r.a.a).length!==0)r=q==null||q<500||q>5000
else r=!1
if(r){r=t.c
r.toString
B.hN(r,"Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.")
w=1
break}s=t.gkf().bGW(new B.cU_(q),new B.cU0(t,o))
w=3
return A.i(t.a.Ry(s),$async$nb)
case 3:if(e&&t.c!=null){r=t.c
r.toString
p=A.h(r).e
p===$&&A.b()
B.hN(r,A.f(p,"wellness.ayarlarKaydedildi",null))}case 1:return A.n(u,v)}})
return A.o($async$nb,v)},
Ln(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p
var $async$Ln=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return A.i(A.b0(null,null,!0,null,new B.cTZ(),p,null,!0,!0,x.y),$async$Ln)
case 3:if(e!==!0||t.c==null){w=1
break}p=t.c
p.toString
w=4
return A.i(B.kN(p).aIn(),$async$Ln)
case 4:s=e
p=t.c
if(p==null){w=1
break}r=B.o0(s)
q=r==null
B.hN(p,q?"B\xfct\xfcn beslenme verileriniz silindi.":r)
if(q)t.a.bNB()
case 1:return A.n(u,v)}})
return A.o($async$Ln,v)},
p(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.t(d),e=A.h(d).e
e===$&&A.b()
w=f.ok
v=w.w
e=A.c(A.f(e,"wellness.alerjenler",g),g,g,g,g,g,v,g,g,g)
w=w.Q
u=A.c("Se\xe7tikleriniz \xf6\u011f\xfcnlerde uyar\u0131 olarak g\xf6sterilir. Besin i\xe7eri\u011fi tarife g\xf6re de\u011fi\u015febilir; t\u0131bbi alerji y\xf6netiminin yerini tutmaz.",g,g,g,g,g,w,g,g,g)
t=x.p
s=A.a([],t)
for(r=x.O,q=0;q<11;++q){p=D.b4i[q]
o=A.c(p,g,g,g,g,g,g,g,g,g)
n=h.d
s.push(A.fr(g,new A.d("pref-allergen-"+p,r),o,new B.cU7(h,p),C.c.l((n===$?h.d=h.a.c:n).a,p),g))}s=A.ai(C.x,s,C.z,g,6,6)
o=A.h(d).e
o===$&&A.b()
o=A.c(A.f(o,"wellness.beslenmeTercihleri",g),g,g,g,g,g,v,g,g,g)
m=A.a([],t)
for(q=0;q<5;++q){l=D.b8e[q]
k=A.c(l,g,g,g,g,g,g,g,g,g)
n=h.d
m.push(A.fr(g,new A.d("pref-diet-"+l,r),k,new B.cU8(h,l),C.c.l((n===$?h.d=h.a.c:n).b,l),g))}r=A.ai(C.x,m,C.z,g,6,6)
m=h.gaf7()
k=A.h(d).e
k===$&&A.b()
k=A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),m,g,g,g,g,g,2,A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(k,"wellness.gunlukSuHatirlatmaMiktari",g),g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,D.cp7,g,C.a5,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,C.t,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g)
m=h.gkf()
j=A.h(d).e
j===$&&A.b()
m=A.a([e,u,C.r,s,C.E,o,C.r,r,C.E,new A.aB(320,g,k,g),C.E,A.hf(C.A,g,g,D.cri,new B.cU9(h),g,A.c(A.f(j,"wellness.18YasindanBuyugum",g),g,g,g,g,g,g,g,g,g),m.e)],t)
if(h.gkf().e){e=h.gaf9()
u=A.h(d).e
u===$&&A.b()
m.push(new A.G(C.aJ,new A.aB(320,g,A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),e,g,g,g,g,g,2,A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,3,g,"Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(u,"wellness.kiloKgIstegeBagli",g),g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,D.c5d,g,C.a5,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,C.t,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g),g),g))}e=h.gkf()
u=A.h(d).e
u===$&&A.b()
u=A.c(A.f(u,"wellness.ogunFotograflarimiSaklamaIzni",g),g,g,g,g,g,g,g,g,g)
s=A.h(d).e
s===$&&A.b()
m.push(A.dq(C.A,g,D.cn6,new B.cUa(h),A.c(A.f(s,"wellness.yalnizcaSizinErisebildiginizOzel",g),g,g,g,g,g,g,g,g,g),u,e.f))
e=h.gkf()
u=h.gkf().e?new B.cUb(h):g
s=A.h(d).e
s===$&&A.b()
m.push(A.dq(C.A,g,D.cgB,u,D.bTq,A.c(A.f(s,"wellness.vucutFotograflarimiSaklamaIzni",g),g,g,g,g,g,g,g,g,g),e.r))
m.push(C.r)
e=A.h(d).e
e===$&&A.b()
e=A.c(A.f(e,"wellness.fotografSaklamaSuresi",g),g,g,g,g,g,g,g,g,g)
s=h.gkf()
u=A.a([],x.t)
for(r=x.S,o=A.di([30,90,180,365,h.gkf().w],r),o=A.e4(o,o.r,o.$ti.c),k=x.c,j=o.$ti.c;o.k();){i=o.d
if(i==null)i=j.a(i)
u.push(new A.ay(i,!0,A.c(A.e(i)+" g\xfcn",g,g,g,g,g,g,g,g,g),C.H,g,k))}m.push(A.ah(A.a([e,I.f4(g,!1,!1,u,D.c7z,new B.cUc(h),s.w,r)],t),C.v,g,C.d,C.e,0,g))
m.push(C.E)
e=A.h(d).e
e===$&&A.b()
m.push(A.au(!1,A.c(A.f(e,"wellness.kaydet",g),g,g,g,g,g,g,g,g,g),C.p,g,g,D.cpQ,g,g,g,h.gP9(),g,g))
m.push(C.bL)
m.push(C.d_)
e=A.h(d).e
e===$&&A.b()
m.push(A.c(A.f(e,"wellness.verilerim",g),g,g,g,g,g,v,g,g,g))
m.push(C.J)
m.push(A.c("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",g,g,g,g,g,w,g,g,g))
m.push(C.r)
w=A.Ak(g,g,g,g,g,g,g,g,g,f.ax.fy,g,g,g,g,g,g,g,g,g,g)
v=A.h(d).e
v===$&&A.b()
m.push(A.cD(D.aGK,D.c6S,A.c(A.f(v,"wellness.tumBeslenmeVerilerimiSil",g),g,g,g,g,g,g,g,g,g),h.gb95(),w))
return A.y(m,C.n,g,C.d,C.e,0,C.h)}}
var z=a.updateTypes(["z<~>()","~()","Hf(u)","H_(u)","z<B>(y1)","z<~>(A)","z<~>({photo:ED?})","z<~>(j)"])
B.d7P.prototype={
$0(){var w=this.b,v=this.a
if(w instanceof A.L){v.e=w.a
v.f=null}else v.f=B.o0(w)},
$S:0}
B.d7T.prototype={
$1(d){var w=this.a
return w.j(new B.d7S(w,this.b))},
$S:2}
B.d7S.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.d7U.prototype={
$0(){var w=this.a
w.j(new B.d7R(w))},
$S:0}
B.d7R.prototype={
$0(){var w=this.a
w.e=C.ada
w.d=D.Jm;++w.w},
$S:0}
B.d7Q.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.d47.prototype={
$0(){var w,v=this.a,u=this.b
v.e=u.anZ(v.d.aL(-5184e8),v.d)
w=v.d
v.f=u.aQQ(w,w.aL(864e8))},
$S:0}
B.d40.prototype={
$1(d){return new B.Hf(this.a.gat_(),null,this.b,null)},
$S:z+2}
B.d45.prototype={
$1(d){var w,v,u=null,t=A.h(d).e
t===$&&A.b()
t=A.c(A.f(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
w=A.h(d).e
w===$&&A.b()
w=A.ab(A.c(A.f(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.d43(d),u,u)
v=A.h(d).e
v===$&&A.b()
return A.bh(A.a([w,A.au(!1,A.c(A.f(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.p,u,u,D.coH,u,u,u,new B.d44(d),u,u)],x.p),D.bI6,u,u,t)},
$S:11}
B.d43.prototype={
$0(){return A.R(this.a,!1).W(!1)},
$S:0}
B.d44.prototype={
$0(){return A.R(this.a,!1).W(!0)},
$S:0}
B.d46.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=A.h(d).e
p===$&&A.b()
p=A.c(A.f(p,"wellness.ogunFotografi",q),q,q,q,q,q,q,q,q,q)
w=this.a
v=this.b
u=x.p
t=A.a([A.u4(A.b3(12),A.dAy(w.b,q,C.eD,!1,180,q,q),C.aW),C.w,A.c(v.c,q,q,q,q,q,q,q,q,q)],u)
for(v=v.d,s=v.length,r=0;r<v.length;v.length===s||(0,A.x)(v),++r)t.push(new A.G(C.c3,A.c("\u2022 "+v[r],q,q,q,q,q,q,q,q,q),q))
t.push(C.r)
v=w.a
s=C.i.ac(v.c)
v=C.i.ag(v.e,1)
w=w.a
t.push(A.c("\xd6l\xe7\xfcm: parlakl\u0131k "+s+"/255, netlik "+v+", "+w.a+"\xd7"+w.b+" piksel.",q,q,q,q,q,A.t(d).ok.Q,q,q,q))
t=A.cy(A.y(t,C.n,q,C.d,C.G,0,C.h),q,C.m,q,q,q,q,C.a3)
w=A.h(d).e
w===$&&A.b()
w=A.ab(A.c(A.f(w,"wellness.kapat",q),q,q,q,q,q,q,q,q,q),q,q,q,new B.d41(d),q,q)
v=A.h(d).e
v===$&&A.b()
return A.bh(A.a([w,A.au(!1,A.c(A.f(v,"wellness.kalemleriSec",q),q,q,q,q,q,q,q,q,q),C.p,q,q,D.c_Z,q,q,q,new B.d42(d),q,q)],u),t,q,D.cmQ,p)},
$S:11}
B.d41.prototype={
$0(){return A.R(this.a,!1).W(!1)},
$S:0}
B.d42.prototype={
$0(){return A.R(this.a,!1).W(!0)},
$S:0}
B.d4_.prototype={
$1(d){return new B.H_(this.a.gat_(),null)},
$S:z+3}
B.d4d.prototype={
$0(){var w=this.a
w.d=w.d.aL(-864e8)
w.ix()},
$S:0}
B.d4e.prototype={
$0(){var w=this.a
w.d=w.d.aL(864e8)
w.ix()},
$S:0}
B.d4f.prototype={
$2(d,e){var w,v,u=null,t=e.a,s=t.length===0?new A.a2c(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaV(t),r=this.a,q=x.p,p=A.a([new B.aJZ(s,r.a.c.c,r.gb1v(),u)],q),o=e.b
if(C.c.af(o,new B.d49(r))){w=A.a1(o)
v=w.i("eu<1,j>")
C.c.A(p,A.a([C.w,new A.bJ(M.nd,"Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): "+A.e1(new A.eu(new A.a8(o,new B.d4a(r),w.i("a8<1>")),new B.d4b(),v),v.i("ad.E")).M(0,", ")+". Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",u,D.caR)],q))}p.push(C.w)
p.push(new A.eJ(r.f,new B.d4c(r),u,u,u,x.j))
p.push(C.E)
r=A.h(d).e
r===$&&A.b()
q=this.b.ok
p.push(A.c(A.f(r,"wellness.son7Gun",u),u,u,u,u,u,q.w,u,u,u))
p.push(C.J)
q=q.Q
p.push(A.c("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde "+e.c+" farkl\u0131 besin.",u,u,u,u,u,q,u,u,u))
p.push(C.r)
p.push(new B.aWU(t,u))
p.push(C.r)
p.push(A.c(e.d,u,u,u,u,u,q,u,u,u))
return A.y(p,C.D,u,C.d,C.e,0,C.h)},
$S:1700}
B.d49.prototype={
$1(d){return d.c.v(0,this.a.d)},
$S:378}
B.d4a.prototype={
$1(d){return d.c.v(0,this.a.d)},
$S:378}
B.d4b.prototype={
$1(d){return d.a+" \u2192 "+d.b},
$S:1702}
B.d4c.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=J.aG(e)
if(p.ga5(e))p=C.aa
else{w=A.a([],x.p)
for(p=p.gF(e),v=x.O,u=this.a;p.k();){t=p.gt()
s=t.a
r=t.b
w.push(L.dqX(new A.d("water-"+s,v),A.c(C.b.O(C.f.m(A.bN(r)),2,"0")+":"+C.b.O(C.f.m(A.ci(r)),2,"0")+" \xb7 "+t.c+" ml",q,q,q,q,q,q,q,q,q),new B.d48(u,d,t)))}p=A.ai(C.x,w,C.z,q,6,6)}return p},
$S:1703}
B.d48.prototype={
$0(){var w=0,v=A.p(x.H),u,t=this,s,r,q
var $async$$0=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:r=t.b
w=3
return A.i(B.kN(r).aIx(t.c.a),$async$$0)
case 3:q=e
if(r.e==null){w=1
break}s=B.o0(q)
B.hN(r,s==null?"Su kayd\u0131 silindi.":s)
t.a.ix()
case 1:return A.n(u,v)}})
return A.o($async$$0,v)},
$S:1}
B.c57.prototype={
$6$action(d,e,f,g,h,i){var w=null,v=this.b,u=v.ok,t=x.p
t=A.a([A.ah(A.a([A.aJ(e,v.ax.b,w,18),C.ab,A.c(f,w,w,w,w,w,u.as,w,w,w)],t),C.v,w,C.d,C.e,0,w),C.r,A.c(g,w,w,w,w,w,u.r,w,w,w),C.J,A.c(h,w,w,w,w,w,u.Q,w,w,w)],t)
if(i!=null)t.push(i)
return new A.aB(this.a,w,A.bt(new A.G(C.K,A.y(t,C.n,w,C.d,C.e,0,C.h),w),w,w,w,new A.d("wellness-card-"+d,x.O),C.A,w),w)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1704}
B.c58.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cqy.prototype={
$1(d){return this.a.P8("")},
$S:7}
B.cql.prototype={
$0(){var w=this.b,v=this.a
if(w instanceof A.L){v.Q=w.a
v.as=null}else v.as=B.o0(w)},
$S:0}
B.cqk.prototype={
$0(){var w,v=this,u=v.a,t=u.f
u.z.push(B.dWu(v.b,v.d,v.c,C.b.u(t.a.a)))
for(u=[t,u.r,u.w,u.x],t=u.length,w=0;w<t;++w)u[w].di(C.aV)},
$S:0}
B.cqm.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cqn.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cqs.prototype={
$2(d,e){return new A.H(d.a+e.ga4q().a,d.b+e.ga4q().b)},
$S:1705}
B.cqt.prototype={
$1(d){var w=this.a
return w.j(new B.cqr(w,d))},
$S:4}
B.cqr.prototype={
$0(){var w=this.a,v=this.b
return w.y=v==null?w.gafa():v},
$S:0}
B.cqu.prototype={
$0(){var w=this.a
return w.j(new B.cqq(w,this.b))},
$S:0}
B.cqq.prototype={
$0(){var w=this.b
return this.a.z.push(new B.wT(w,w.a,null,w.b,w.e,null,null))},
$S:0}
B.cqv.prototype={
$1(d){var w=A.c3(d)
if(w==null||w<=0)return
this.b.j(new B.cqp(this.a,w))},
$S:3}
B.cqp.prototype={
$0(){var w,v,u=this.a.a
if(u.b==null&&u.f!=null){w=this.b/u.e
v=u.f
v.toString
u.f=v*w
v=u.r
v.toString
u.r=v*w}u.e=this.b},
$S:0}
B.cqw.prototype={
$0(){var w=this.b
return w.j(new B.cqo(this.a,w))},
$S:0}
B.cqo.prototype={
$0(){return C.c.j3(this.b.z,this.a.b)},
$S:0}
B.cqx.prototype={
$0(){return A.R(this.a,!1).W(!1)},
$S:0}
B.cqC.prototype={
$0(){var w,v=this.a,u=v.c
u.toString
w=this.b
v.d=B.kN(u).aMr(A.b5(A.ae(w),A.a9(w),A.af(w),0,0,0,0).aL(-5184e8),A.b5(A.ae(w),A.a9(w),A.af(w),0,0,0,0).aL(864e8))},
$S:0}
B.cqB.prototype={
$1(d){var w,v,u,t=null,s=A.h(d).e
s===$&&A.b()
s=A.c(A.f(s,"wellness.ogunuSil",t),t,t,t,t,t,t,t,t,t)
w=A.c(this.a.e==null?"\xd6\u011f\xfcn ve kalemleri silinir.":"\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",t,t,t,t,t,t,t,t,t)
v=A.h(d).e
v===$&&A.b()
v=A.ab(A.c(A.f(v,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.cqz(d),t,t)
u=A.h(d).e
u===$&&A.b()
return A.bh(A.a([v,A.au(!1,A.c(A.f(u,"wellness.sil",t),t,t,t,t,t,t,t,t,t),C.p,t,t,D.bYd,t,t,t,new B.cqA(d),t,t)],x.p),w,t,t,s)},
$S:11}
B.cqz.prototype={
$0(){return A.R(this.a,!1).W(!1)},
$S:0}
B.cqA.prototype={
$0(){return A.R(this.a,!1).W(!0)},
$S:0}
B.cqG.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=J.aG(a2)
if(a0.ga5(a2)){a0=A.h(a1).e
a0===$&&A.b()
a0=new A.bJ(C.a1,A.f(a0,"wellness.son7GundeOgun",d),d,new A.d("meals-empty",x.O))}else{w=x.p
v=A.a([],w)
for(a0=a0.gF(a2),u=this.a,t=x.O,s=x.f,r=this.b.ok,q=r.Q,r=r.x;a0.k();){p=a0.gt()
o=p.a
n=A.a([],w)
m=p.e
if(m!=null)n.push(new A.G(F.Ns,new B.P4(m,72,d),d))
m=p.c
l=D.a2k.h(0,m)
m=l==null?m:l
l=p.b
k=C.hG[A.a9(l)-1]
j=C.b.O(C.f.m(A.bN(l)),2,"0")
i=C.b.O(C.f.m(A.ci(l)),2,"0")
h=p.gbM6()
g=p.gbM5()
h=C.i.ac(h)===C.i.ac(g)?B.ij(h)+" kcal":B.ij(h)+"\u2013"+B.ij(g)+" kcal"
h=A.a([A.c(m+" \xb7 "+(""+A.af(l)+" "+k)+" "+(j+":"+i)+" \xb7 "+h,d,d,d,d,d,r,d,d,d),C.J],w)
for(m=p.f,l=m.length,f=0;f<m.length;m.length===l||(0,A.x)(m),++f){e=m[f]
k=C.i.ac(e.c)
j=e.d
i=e.e
j=C.i.ac(j)===C.i.ac(i)?B.ij(j)+" kcal":B.ij(j)+"\u2013"+B.ij(i)+" kcal"
i=e.z==="manual"?" (elle, do\u011frulanmad\u0131)":""
h.push(A.c("\u2022 "+e.b+" "+k+" g \xb7 "+j+i,d,d,d,d,d,q,d,d,d))}m=p.d
if(m!=null)h.push(A.c(m,d,d,d,d,d,q,d,d,d))
n.push(new A.ea(1,C.aR,A.y(h,C.n,d,C.d,C.e,0,C.h),d))
m=a1.C(s)
m=m==null?d:m.f
m=(m==null?$.aS():m).e
m===$&&A.b()
n.push(A.bd(d,d,d,H.fi,d,d,new A.d("meal-edit-"+o,t),new B.cqE(u,a1,p),d,d,d,d,A.f(m,"wellness.duzenle",d),d))
m=a1.C(s)
m=m==null?d:m.f
m=(m==null?$.aS():m).e
m===$&&A.b()
n.push(A.bd(d,d,d,E.iz,d,d,new A.d("meal-delete-"+o,t),new B.cqF(u,p),d,d,d,d,A.f(m,"wellness.sil",d),d))
v.push(new A.ch(d,d,d,d,C.aJ,new A.G(C.ai,A.ah(n,C.n,d,C.d,C.e,0,d),d),new A.d("meal-"+o,t)))}a0=A.y(v,C.D,d,C.d,C.e,0,C.h)}return a0},
$S:1706}
B.cqE.prototype={
$0(){var w=0,v=A.p(x.H),u=this
var $async$$0=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:w=2
return A.i(A.b0(null,null,!0,null,new B.cqD(u.c),u.b,null,!0,!0,x.y),$async$$0)
case 2:if(e===!0&&u.a.c!=null)u.a.ix()
return A.n(null,v)}})
return A.o($async$$0,v)},
$S:1}
B.cqD.prototype={
$1(d){var w=this.a
return new B.Hf(w.b,w,null,null)},
$S:z+2}
B.cqF.prototype={
$0(){return this.a.qi(this.b)},
$S:0}
B.cGb.prototype={
$2(d,e){var w,v,u=null,t=e.b
A:{if(t instanceof A.L){w=A.Ea(t.a,u,C.i.ac(this.a.a.d*A.b1(d,C.dJ,x.l).w.b),new B.cGa(),C.eD,u,u,u,u)
break A}if(t==null){w=this.b
v=w.R8
w=A.zf(u,v==null?w.k2:v,!0)
break A}w=C.l0
break A}return w},
$S:1707}
B.cGa.prototype={
$3(d,e,f){return C.l0},
$S:187}
B.bKi.prototype={
$0(){var w,v=this.a,u=v.c
u.toString
w=this.b
v.d=B.kN(u).aEf(A.b5(A.ae(w),A.a9(w),A.af(w),0,0,0,0).aL(-11232e8),A.b5(A.ae(w),A.a9(w),A.af(w),0,0,0,0).aL(864e8))},
$S:0}
B.bKl.prototype={
$0(){var w=0,v=A.p(x.H),u=this
var $async$$0=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:w=2
return A.i(A.b0(null,null,!0,null,new B.bKk(),u.b,null,!0,!0,x.y),$async$$0)
case 2:if(e===!0&&u.a.c!=null)u.a.ix()
return A.n(null,v)}})
return A.o($async$$0,v)},
$S:1}
B.bKk.prototype={
$1(d){return new B.H_(new A.aD(Date.now(),0,!1),null)},
$S:z+3}
B.bKm.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=J.aG(e)
if(k.ga5(e)){k=A.h(d).e
k===$&&A.b()
k=new A.bJ(C.a1,A.f(k,"wellness.son14GundeHareket",l),l,new A.d("activity-empty",x.O))}else{w=A.a([],x.p)
for(k=k.gF(e),v=this.a,u=x.O,t=x.f,s=x.s;k.k();){r=k.gt()
q=r.a
p=r.c
o=D.a31.h(0,p)
p=o==null?p:o
o=r.d
n=D.a2q.h(0,o)
o=n==null?o:n
o=A.c(p+" \xb7 "+o+" \xb7 "+r.e+" dk",l,l,l,l,l,l,l,l,l)
p=r.b
p=A.a([""+A.af(p)+" "+C.hG[A.a9(p)-1]+" "+(C.b.O(C.f.m(A.bN(p)),2,"0")+":"+C.b.O(C.f.m(A.ci(p)),2,"0"))],s)
n=r.f
if(n!=null)p.push(C.i.ag(n,1)+" km")
n=r.r
if(n!=null)p.push(B.ij(n)+" ad\u0131m")
n=r.w
m=r.x
p.push((C.i.ac(n)===C.i.ac(m)?B.ij(n)+" kcal":B.ij(n)+"\u2013"+B.ij(m)+" kcal")+" (yakla\u015f\u0131k)")
p=A.c(C.c.M(p," \xb7 "),l,l,l,l,l,l,l,l,l)
n=d.C(t)
n=n==null?l:n.f
n=(n==null?$.aS():n).e
n===$&&A.b()
w.push(new A.ch(l,l,l,l,C.aJ,new A.bg(D.aH2,o,p,A.bd(l,l,l,E.iz,l,l,new A.d("activity-delete-"+q,u),new B.bKj(v,d,r),l,l,l,l,A.f(n,"wellness.sil",l),l),l,l,l,l,l,l,l,l,!0,l,l,!1,l,l,l,!1,l,l,l,l,l,l,l,l,!0,l,l),new A.d("activity-"+q,u)))}k=A.y(w,C.v,l,C.d,C.e,0,C.h)}return k},
$S:1708}
B.bKj.prototype={
$0(){var w=0,v=A.p(x.H),u,t=this,s,r,q
var $async$$0=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:r=t.b
w=3
return A.i(B.kN(r).aIm(t.c.a),$async$$0)
case 3:q=e
if(r.e==null){w=1
break}s=B.o0(q)
B.hN(r,s==null?"Kay\u0131t silindi.":s)
t.a.ix()
case 1:return A.n(u,v)}})
return A.o($async$$0,v)},
$S:1}
B.bKa.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bKb.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bKe.prototype={
$1(d){var w=this.a
return w.j(new B.bKd(w,d))},
$S:4}
B.bKd.prototype={
$0(){var w=this.a,v=this.b
return w.d=v==null?w.d:v},
$S:0}
B.bKf.prototype={
$1(d){var w=this.a
return w.j(new B.bKc(w,d))},
$S:4}
B.bKc.prototype={
$0(){var w=this.a,v=this.b
return w.e=v==null?w.e:v},
$S:0}
B.bKg.prototype={
$0(){return A.R(this.a,!1).W(!1)},
$S:0}
B.bTe.prototype={
$0(){var w=this.a,v=w.c
v.toString
w.d=B.kN(v).aFD()},
$S:0}
B.bTf.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bTg.prototype={
$0(){return this.a.at=!1},
$S:0}
B.bTh.prototype={
$0(){return this.a.at=!1},
$S:0}
B.bT8.prototype={
$0(){var w,v,u=this.b
u.f=this.a.a
w=this.c
v=A.a1(w).i("cG<1>")
w=A.a_(new A.cG(w,v),v.i("aj.E"))
u.r=w},
$S:0}
B.bTb.prototype={
$1(d){var w,v,u,t=null,s=A.h(d).e
s===$&&A.b()
s=A.c(A.f(s,"wellness.fotografiSil",t),t,t,t,t,t,t,t,t,t)
w=A.h(d).e
w===$&&A.b()
w=A.c(A.f(w,"wellness.fotografVeBilgileriKalici",t),t,t,t,t,t,t,t,t,t)
v=A.h(d).e
v===$&&A.b()
v=A.ab(A.c(A.f(v,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.bT9(d),t,t)
u=A.h(d).e
u===$&&A.b()
return A.bh(A.a([v,A.au(!1,A.c(A.f(u,"wellness.sil",t),t,t,t,t,t,t,t,t,t),C.p,t,t,D.cfy,t,t,t,new B.bTa(d),t,t)],x.p),w,t,t,s)},
$S:11}
B.bT9.prototype={
$0(){return A.R(this.a,!1).W(!1)},
$S:0}
B.bTa.prototype={
$0(){return A.R(this.a,!1).W(!0)},
$S:0}
B.bTc.prototype={
$0(){var w=this.a
w.e.S(0,this.b.a)
w.f=null},
$S:0}
B.bTd.prototype={
$1(d){var w=d==null?this.b:d
return this.a.$1(w)},
$S:4}
B.bTs.prototype={
$1(d){var w=this.a
return w.j(new B.bTr(w,d))},
$S:21}
B.bTr.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.bTt.prototype={
$1(d){var w=this.a
return w.j(new B.bTq(w,d))},
$S:21}
B.bTq.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.bTu.prototype={
$0(){var w=0,v=A.p(x.H),u=this,t,s
var $async$$0=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.i(s.Ry(s.c.aHv(!0,!0)),$async$$0)
case 2:if(e&&t.c!=null)t.ix()
return A.n(null,v)}})
return A.o($async$$0,v)},
$S:1}
B.bTv.prototype={
$1(d){var w=this.a
return w.j(new B.bTp(w,d))},
$S:3}
B.bTp.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.bTw.prototype={
$1(d){var w=this.a
return w.j(new B.bTo(w,d))},
$S:3}
B.bTo.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.bTx.prototype={
$1(d){var w=this.a
return w.j(new B.bTn(w,d))},
$S:3}
B.bTn.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.bTy.prototype={
$1(d){var w=this.a
return w.j(new B.bTm(w,d))},
$S:3}
B.bTm.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.bTz.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=x.p,a0=A.a([],d),a1=J.aG(a3)
if(a1.ga5(a3)){a1=A.h(a2).e
a1===$&&A.b()
a0.push(new A.bJ(C.a1,A.f(a1,"wellness.henuzFotografYok",e),e,new A.d("body-empty",x.O)))}else{w=f.a
v=w.e
u=v.a
t=f.b.ok
s=A.an(A.c("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ("+u+"/2).",e,e,e,e,e,t.z,e,e,e),1)
u=u===2?new B.bTj(w,a3):e
r=A.h(a2).e
r===$&&A.b()
u=A.ah(A.a([s,A.eC(A.c(A.f(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cpd,u)],d),C.v,e,C.d,C.e,0,e)
r=A.a([],d)
for(a1=a1.gF(a3),s=x.O,q=x.f,p=t.Q,t=t.x;a1.k();){o=a1.gt()
n=o.a
m=o.c
l=o.b
l=A.a([new B.P4(m,184,e),C.a_,A.c(""+A.af(l)+" "+C.hG[A.a9(l)-1],e,e,e,e,e,t,e,e,e),A.c(A.e(D.a2s.h(0,o.d))+" \xb7 "+A.e(D.a3D.h(0,o.e))+" \xb7 "+A.e(D.a2S.h(0,o.f))+" \xb7 "+A.e(D.a2D.h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(m=o.w,k=m.length,j=0;j<m.length;m.length===k||(0,A.x)(m),++j)l.push(A.c("\u2022 "+m[j],e,e,e,e,e,p,e,e,e))
m=v.l(0,n)
k=a2.C(q)
k=k==null?e:k.f
k=(k==null?$.aS():k).e
k===$&&A.b()
k=A.c(A.f(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.C(q)
i=i==null?e:i.f
i=(i==null?$.aS():i).e
i===$&&A.b()
l.push(A.ah(A.a([new A.Ja(m,new B.bTk(w,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.adi,new A.d("body-select-"+n,s)),k,C.hf,A.bd(e,e,e,E.iz,e,e,new A.d("body-delete-"+n,s),new B.bTl(w,o),e,e,e,e,A.f(i,"wellness.sil",e),e)],d),C.v,e,C.d,C.e,0,e))
r.push(new A.aB(200,e,new A.ch(e,e,e,e,C.A,new A.G(C.fe,A.y(l,C.n,e,C.d,C.e,0,C.h),e),new A.d("body-photo-"+n,s)),e))}C.c.A(a0,A.a([u,C.r,A.ai(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){w=f.b.ok
v=w.Q
w=A.a([A.c(h.gm4(),e,e,e,e,e,w.w,e,e,e),C.J,A.c("Foto\u011fraflar aras\u0131nda "+h.c+" g\xfcn var.",e,e,e,e,e,v,e,e,e)],d)
for(u=h.b,t=u.length,j=0;s=u.length,j<s;u.length===t||(0,A.x)(u),++j)w.push(new A.G(C.bD,A.c("\u2022 "+u[j],e,e,e,e,e,e,e,e,e),e))
if(s===0)w.push(D.brX)
w.push(C.w)
u=A.a([],d)
for(a1=a1.r,t=a1.length,j=0;j<a1.length;a1.length===t||(0,A.x)(a1),++j){g=a1[j]
s=g.b
u.push(A.y(A.a([new B.P4(g.c,160,e),A.c(""+A.af(s)+" "+C.hG[A.a9(s)-1],e,e,e,e,e,e,e,e,e)],d),C.v,e,C.d,C.e,0,C.h))}w.push(A.ai(C.x,u,C.z,e,0,12))
w.push(C.w)
w.push(A.c(h.d,e,e,e,e,e,v,e,e,e))
if(!h.e)w.push(A.c("Yapay zek\xe2 ile g\xf6rsel ko\u015ful de\u011ferlendirmesi ba\u011fl\u0131 de\u011fil; sonu\xe7 kural tabanl\u0131d\u0131r.",e,e,e,e,e,v,e,e,e))
C.c.A(a0,A.a([C.E,A.bt(new A.G(C.K,A.y(w,C.n,e,C.d,C.e,0,C.h),e),e,e,e,D.c7D,C.A,e)],d))}return A.y(a0,C.D,e,C.d,C.e,0,C.h)},
$S:1709}
B.bTj.prototype={
$0(){return this.a.a0c(this.b)},
$S:0}
B.bTk.prototype={
$1(d){var w=this.a
return w.j(new B.bTi(w,d,this.b))},
$S:21}
B.bTi.prototype={
$0(){var w,v=this
if(v.b===!0){w=v.a.e
if(w.a<2)w.L(0,v.c.a)}else v.a.e.S(0,v.c.a)},
$S:0}
B.bTl.prototype={
$0(){return this.a.qi(this.b)},
$S:0}
B.cU_.prototype={
$0(){return this.a},
$S:1710}
B.cU0.prototype={
$0(){return this.a.gkf().e?this.b:null},
$S:489}
B.cTZ.prototype={
$1(d){var w,v,u,t=null,s=A.h(d).e
s===$&&A.b()
s=A.c(A.f(s,"wellness.tumBeslenmeVerileriniSil",t),t,t,t,t,t,t,t,t,t)
w=A.h(d).e
w===$&&A.b()
w=A.ab(A.c(A.f(w,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.cTX(d),t,t)
v=A.mw(A.t(d).ax.fy,t,t,t,t,t,t)
u=A.h(d).e
u===$&&A.b()
return A.bh(A.a([w,A.au(!1,A.c(A.f(u,"wellness.kaliciOlarakSil",t),t,t,t,t,t,t,t,t,t),C.p,t,t,D.c57,t,t,t,new B.cTY(d),t,v)],x.p),D.bS9,t,t,s)},
$S:11}
B.cTX.prototype={
$0(){return A.R(this.a,!1).W(!1)},
$S:0}
B.cTY.prototype={
$0(){return A.R(this.a,!1).W(!0)},
$S:0}
B.cU7.prototype={
$1(d){var w=this.a
return w.j(new B.cU6(w,d,this.b))},
$S:2}
B.cU6.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.a,o=p.gkf()
if(q.b){w=A.a_(p.gkf().a,x.N)
w.push(q.c)}else{w=A.a([],x.s)
for(v=p.gkf().a,u=v.length,t=q.c,s=0;s<v.length;v.length===u||(0,A.x)(v),++s){r=v[s]
if(r!==t)w.push(r)}}return p.d=o.bFE(w)},
$S:0}
B.cU8.prototype={
$1(d){var w=this.a
return w.j(new B.cU5(w,d,this.b))},
$S:2}
B.cU5.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.a,o=p.gkf()
if(q.b){w=A.a_(p.gkf().b,x.N)
w.push(q.c)}else{w=A.a([],x.s)
for(v=p.gkf().b,u=v.length,t=q.c,s=0;s<v.length;v.length===u||(0,A.x)(v),++s){r=v[s]
if(r!==t)w.push(r)}}return p.d=o.bFK(w)},
$S:0}
B.cU9.prototype={
$1(d){var w=this.a
return w.j(new B.cU4(w,d))},
$S:21}
B.cU4.prototype={
$0(){var w=this.a,v=w.gkf(),u=this.b===!0
return w.d=v.aHv(u,u&&null)},
$S:0}
B.cUa.prototype={
$1(d){var w=this.a
return w.j(new B.cU3(w,d))},
$S:2}
B.cU3.prototype={
$0(){var w=this.a
return w.d=w.gkf().aHq(this.b)},
$S:0}
B.cUb.prototype={
$1(d){var w=this.a
return w.j(new B.cU2(w,d))},
$S:2}
B.cU2.prototype={
$0(){var w=this.a
return w.d=w.gkf().bFG(this.b)},
$S:0}
B.cUc.prototype={
$1(d){var w=this.a
return w.j(new B.cU1(w,d))},
$S:53}
B.cU1.prototype={
$0(){var w=this.a
return w.d=w.gkf().bGo(this.b)},
$S:0};(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a.installInstanceTearOff
w(B.amA.prototype,"gadi","ZC",4)
var t
v(t=B.am1.prototype,"gB3","ix",1)
w(t,"gb1v","Um",5)
u(t,"gb1d",0,0,null,["$1$photo","$0"],["zk","b1e"],6,0,0)
v(t,"gbq0","oS",0)
v(t,"gb0T","Uj",0)
w(t=B.agT.prototype,"gbCc","P8",7)
v(t,"gb1b","b1c",1)
v(t,"gP9","nb",0)
v(B.agV.prototype,"gB3","ix",1)
v(B.abK.prototype,"gB3","ix",1)
v(B.abI.prototype,"gP9","nb",0)
v(t=B.act.prototype,"gB3","ix",1)
v(t,"gbBp","AZ",0)
v(t=B.akB.prototype,"gP9","nb",0)
v(t,"gb95","Ln",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.U,[B.TS,B.wT])
v(B.Hr,A.jM)
w(A.C,[B.GT,B.am0,B.Hf,B.agU,B.P4,B.abJ,B.H_,B.acs,B.akA])
w(A.F,[B.amA,B.am1,B.agT,B.agV,B.aQk,B.abK,B.abI,B.act,B.akB])
w(A.dJ,[B.d7P,B.d7S,B.d7U,B.d7R,B.d7Q,B.d47,B.d43,B.d44,B.d41,B.d42,B.d4d,B.d4e,B.d48,B.c58,B.cql,B.cqk,B.cqm,B.cqn,B.cqr,B.cqu,B.cqq,B.cqp,B.cqw,B.cqo,B.cqx,B.cqC,B.cqz,B.cqA,B.cqE,B.cqF,B.bKi,B.bKl,B.bKj,B.bKa,B.bKb,B.bKd,B.bKc,B.bKg,B.bTe,B.bTf,B.bTg,B.bTh,B.bT8,B.bT9,B.bTa,B.bTc,B.bTr,B.bTq,B.bTu,B.bTp,B.bTo,B.bTn,B.bTm,B.bTj,B.bTi,B.bTl,B.cU_,B.cU0,B.cTX,B.cTY,B.cU6,B.cU5,B.cU4,B.cU3,B.cU2,B.cU1])
w(A.dp,[B.d7T,B.d40,B.d45,B.d46,B.d4_,B.d49,B.d4a,B.d4b,B.c57,B.cqy,B.cqt,B.cqv,B.cqB,B.cqD,B.cGa,B.bKk,B.bKe,B.bKf,B.bTb,B.bTd,B.bTs,B.bTt,B.bTv,B.bTw,B.bTx,B.bTy,B.bTk,B.cTZ,B.cU7,B.cU8,B.cU9,B.cUa,B.cUb,B.cUc])
w(A.em,[B.d4f,B.d4c,B.cqs,B.cqG,B.cGb,B.bKm,B.bTz])
w(A.J,[B.aJZ,B.aWU])})()
A.dD(b.typeUniverse,JSON.parse('{"am0":{"C":[],"k":[]},"Hf":{"C":[],"k":[]},"agU":{"C":[],"k":[]},"P4":{"C":[],"k":[]},"abJ":{"C":[],"k":[]},"H_":{"C":[],"k":[]},"acs":{"C":[],"k":[]},"akA":{"C":[],"k":[]},"GT":{"C":[],"k":[]},"amA":{"F":["GT"]},"am1":{"F":["am0"]},"aJZ":{"J":[],"k":[]},"aWU":{"J":[],"k":[]},"agT":{"F":["Hf"]},"agV":{"F":["agU"]},"aQk":{"F":["P4"]},"abK":{"F":["abJ"]},"abI":{"F":["H_"]},"act":{"F":["acs"]},"akB":{"F":["akA"]}}'))
var y={b:"Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz."}
var x=(function rtii(){var w=A.V
return{f:w("fR"),w:w("a0<j,j>"),r:w("ay<j>"),c:w("ay<A>"),W:w("w<tV>"),I:w("w<ay<j>>"),t:w("w<ay<A>>"),n:w("w<wT>"),s:w("w<j>"),p:w("w<k>"),G:w("wT"),l:w("hX"),K:w("U"),k:w("eJ<q<tK>>"),V:w("eJ<q<tV>>"),X:w("eJ<q<wU>>"),j:w("eJ<q<y0>>"),m:w("eJ<BL>"),v:w("T<j>"),N:w("j"),O:w("d<j>"),o:w("abo"),y:w("B"),z:w("@"),S:w("A"),E:w("TS?"),U:w("+(mV,j,TS)?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.apb=new A.aT(0,720,0,820)
D.aDc=new A.S(61445,"MaterialIcons",!1)
D.aDu=new A.S(61818,"MaterialIcons",!1)
D.DF=new A.S(63165,"MaterialIcons",!1)
D.aFi=new A.S(983193,"MaterialIcons",!1)
D.aG0=new A.S(984725,"MaterialIcons",!1)
D.aD3=new A.S(61352,"MaterialIcons",!1)
D.aGK=new A.aH(D.aD3,null,null,null,null)
D.aER=new A.S(63160,"MaterialIcons",!1)
D.aGQ=new A.aH(D.aER,null,null,null,null)
D.aH2=new A.aH(D.DF,null,null,null,null)
D.aFG=new A.S(983659,"MaterialIcons",!1)
D.aHz=new A.aH(D.aFG,null,null,null,null)
D.aJz=new A.cd(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aMz=w([200,500],A.V("w<A>"))
D.aEe=new A.S(62541,"MaterialIcons",!1)
D.Jm=new B.Hr("Bug\xfcn",D.aEe,0,"today")
D.cAE=new B.Hr("\xd6\u011f\xfcnler",C.hD,1,"meals")
D.cAC=new B.Hr("Hareket",D.DF,2,"activity")
D.cAB=new B.Hr("V\xfccut foto\u011fraflar\u0131",C.Dy,3,"body")
D.cAD=new B.Hr("Ayarlar",C.DV,4,"settings")
D.aZo=w([D.Jm,D.cAE,D.cAC,D.cAB,D.cAD],A.V("w<Hr>"))
D.b34=w([],x.W)
D.b35=w([],A.V("w<E0>"))
D.b4i=w(["gluten","s\xfct","yumurta","sert kabuklu","yer f\u0131st\u0131\u011f\u0131","susam","bal\u0131k","kabuklu deniz \xfcr\xfcn\xfc","soya","hardal","kereviz"],x.s)
D.b8e=w(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],x.s)
D.blc={breakfast:0,lunch:1,dinner:2,snack:3}
D.a2k=new A.a0(D.blc,["Kahvalt\u0131","\xd6\u011fle","Ak\u015fam","Ara \xf6\u011f\xfcn"],x.w)
D.boB={light:0,moderate:1,vigorous:2}
D.a2q=new A.a0(D.boB,["Hafif","Orta","Yo\u011fun"],x.w)
D.boc={front:0,side:1,back:2}
D.a2s=new A.a0(D.boc,["\xd6nden","Yandan","Arkadan"],x.w)
D.boi={daylight:0,indoor:1,mixed:2}
D.a2D=new A.a0(D.boi,["G\xfcn \u0131\u015f\u0131\u011f\u0131","\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131","Kar\u0131\u015f\u0131k"],x.w)
D.bnk={head:0,chest:1,waist:2}
D.a2S=new A.a0(D.bnk,["Ba\u015f hizas\u0131","G\xf6\u011f\xfcs hizas\u0131","Bel hizas\u0131"],x.w)
D.bk5={walk:0,run:1,bike:2,swim:3,daily:4,other:5}
D.a31=new A.a0(D.bk5,["Y\xfcr\xfcy\xfc\u015f","Ko\u015fu","Bisiklet","Y\xfczme","G\xfcnl\xfck hareket","Di\u011fer"],x.w)
D.bmW={near:0,medium:1,far:2}
D.a3D=new A.a0(D.bmW,["Yak\u0131n","Orta","Uzak"],x.w)
D.cr9=new A.d("body-limits",x.O)
D.bjs=new A.bJ(C.qd,y.b,null,D.cr9)
D.cmo=new A.d("wellness-limits",x.O)
D.bjB=new A.bJ(K.vt,"De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",null,D.cmo)
D.bjD=new A.bJ(C.qd,y.b,null,null)
D.bQq=new A.a4("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",null,null,null,null,null,null,null,null,null,null)
D.brX=new A.G(C.bD,D.bQq,null)
D.bTS=new A.a4("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",null,null,null,null,null,null,null,null,null,null)
D.bI6=new A.aB(520,null,D.bTS,null)
D.bPa=new A.a4("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",null,null,null,null,null,null,null,null,null,null)
D.bQS=new A.a4("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",null,null,null,null,null,null,null,null,null,null)
D.bS9=new A.a4("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",null,null,null,null,null,null,null,null,null,null)
D.bTq=new A.a4("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",null,null,null,null,null,null,null,null,null,null)
D.bX2=new A.d("activity-editor",x.O)
D.bXB=new A.d("act-intensity",x.O)
D.bYd=new A.d("meal-delete-confirm",x.O)
D.bZ0=new A.d("activity-add",x.O)
D.bZ7=new A.d("wellness-add-activity",x.O)
D.c_Z=new A.d("meal-photo-continue",x.O)
D.c1r=new A.d("body-consent-save",x.O)
D.c2U=new A.d("meal-type",x.O)
D.c3z=new A.d("body-upload",x.O)
D.c44=new A.d("wellness-prev-day",x.O)
D.c57=new A.d("wellness-delete-all-confirm",x.O)
D.c5d=new A.d("pref-weight",x.O)
D.c5I=new A.d("wellness-error",x.O)
D.c6v=new A.d("meal-note",x.O)
D.c6x=new A.d("act-duration",x.O)
D.c6B=new A.d("body-consent",x.O)
D.c6J=new A.d("meal-manual-add",x.O)
D.c6S=new A.d("wellness-delete-all",x.O)
D.c7z=new A.d("pref-retention",x.O)
D.c7D=new A.d("body-compare-result",x.O)
D.c7G=new A.d("wellness-day",x.O)
D.c7Y=new A.d("meal-manual",x.O)
D.c8p=new A.d("act-steps",x.O)
D.c9T=new A.d("meal-editor",x.O)
D.caR=new A.d("wellness-allergen-warnings",x.O)
D.cbL=new A.d("wellness-view",x.O)
D.cbM=new A.d("wellness-week",x.O)
D.ccJ=new A.d("act-save",x.O)
D.cdD=new A.d("wellness-add-meal",x.O)
D.ceT=new A.d("wellness-photo-meal",x.O)
D.cfy=new A.d("body-delete-confirm",x.O)
D.cgB=new A.d("pref-body-consent",x.O)
D.chL=new A.d("meal-save",x.O)
D.ckC=new A.d("act-kind",x.O)
D.cl6=new A.d("meal-food-search",x.O)
D.clI=new A.d("meal-preview",x.O)
D.cmd=new A.d("body-gate",x.O)
D.cmQ=new A.d("meal-photo-result",x.O)
D.cn6=new A.d("pref-photo-consent",x.O)
D.cnK=new A.d("body-adult",x.O)
D.coB=new A.d("act-distance",x.O)
D.coH=new A.d("photo-consent-grant",x.O)
D.cp7=new A.d("pref-water",x.O)
D.cpd=new A.d("body-compare",x.O)
D.cpQ=new A.d("pref-save",x.O)
D.cqk=new A.d("meal-manual-name",x.O)
D.cri=new A.d("pref-adult",x.O)
D.ct4=new A.d("wellness-next-day",x.O)
D.cvx=new B.abJ(null)})()};
(a=>{a["fMklfPseQIytiNvQHGwR3EPKCc0="]=a.current})($__dart_deferred_initializers__);