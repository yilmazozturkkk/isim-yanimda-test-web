((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
ezN(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Yd(a2,a1,0,0,0)
x=new Float64Array(f)
for(w=0,v=0;v<f;++v){u=v*4
t=0.299*d[u]+0.587*d[u+1]+0.114*d[u+2]
x[v]=t
w+=t}s=w/f
for(r=0,v=0;v<f;++v){q=x[v]-s
r+=q*q}for(p=a0-1,o=e-1,n=0,m=0,l=0,t=1;t<p;++t)for(k=t*e,j=1;j<o;++j){v=k+j
i=x[v-1]+x[v+1]+x[v-e]+x[v+e]-4*x[v]
n+=i
m+=i*i;++l}p=l===0
h=p?0:n/l
g=p?0:m/l-h*h
return new B.Yd(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
P_(d){return B.ezO(d)},
ezO(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$P_=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.ekF(d,null),$async$P_)
case 8:x=7
return A.h(f.iR(),$async$P_)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.nH(r))
x=10
return A.h(B.ekF(d,p),$async$P_)
case 10:x=9
return A.h(f.iR(),$async$P_)
case 9:o=f
x=11
return A.h(o.b.qy(C.EX),$async$P_)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.ezN(J.ug(C.cK.gd0(n)),m,l,q,r)
v=k
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.o(v,w)
case 2:return A.n(t.at(-1),w)}})
return A.p($async$P_,w)},
Yd:function Yd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
el5(){var x=null,w=y.N
return A.l(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
eiU(){var x=null,w=y.N
return A.l(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
eiT(){var x=y.N
return A.l(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eO8(){var x=y.N
return A.l(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eOs(){var x=y.N
return A.l(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eOt(){var x=y.N
return A.l(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eRw(){var x=y.N
return A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
m6(d){var x,w,v,u=C.h.p(C.i.a9(d)),t=new A.e_("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b2v(d,e){return C.i.a9(d)===C.i.a9(e)?B.m6(d)+" kcal":B.m6(d)+"\u2013"+B.m6(e)+" kcal"},
eyB(d,e,f,g){return new B.zt(null,null,null,g,d,f,e)},
zt:function zt(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pG(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.at){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b1){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a2){w=d.a
x=w
break A}}return x},
a2W(d){var x=null
return""+A.al(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ac(d)-1]},
ehp(d){return C.b.S(C.h.p(A.c3(d)),2,"0")+":"+C.b.S(C.h.p(A.cF(d)),2,"0")},
avR(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$avR=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.L8("image/png,image/jpeg,image/webp"),$async$avR)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.I9.l(0,u)){u=A.j(d).e
u===$&&A.d()
A.ae(d,A.i(u,"wellness.yalnizcaJpegPngVeya",null))
v=null
x=1
break}t=r.c
if(t.length>5242880){u=A.j(d).e
u===$&&A.d()
A.ae(d,A.i(u,"wellness.fotografEnFazla5",null))
v=null
x=1
break}x=4
return A.h(B.P_(t),$async$avR)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.j(d).e
u===$&&A.d()
A.ae(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.b6(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$avR,w)},
eEN(){return new B.JW(null)},
Kv:function Kv(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
JW:function JW(d){this.a=d},
atD:function atD(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dDL:function dDL(d,e){this.a=d
this.b=e},
dDP:function dDP(d,e){this.a=d
this.b=e},
dDO:function dDO(d,e){this.a=d
this.b=e},
dDQ:function dDQ(d){this.a=d},
dDN:function dDN(d){this.a=d},
dDM:function dDM(d,e){this.a=d
this.b=e},
asY:function asY(d,e,f){this.c=d
this.d=e
this.a=f},
asZ:function asZ(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dys:function dys(d,e){this.a=d
this.b=e},
dyl:function dyl(d,e){this.a=d
this.b=e},
dyq:function dyq(){},
dyo:function dyo(d){this.a=d},
dyp:function dyp(d){this.a=d},
dyr:function dyr(d,e){this.a=d
this.b=e},
dym:function dym(d){this.a=d},
dyn:function dyn(d){this.a=d},
dyk:function dyk(d){this.a=d},
dyy:function dyy(d){this.a=d},
dyz:function dyz(d){this.a=d},
dyA:function dyA(d,e){this.a=d
this.b=e},
dyu:function dyu(d){this.a=d},
dyv:function dyv(d){this.a=d},
dyw:function dyw(){},
dyx:function dyx(d){this.a=d},
dyt:function dyt(d,e,f){this.a=d
this.b=e
this.c=f},
aMO:function aMO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
clU:function clU(d,e){this.a=d
this.b=e},
clV:function clV(d,e){this.a=d
this.b=e},
b_v:function b_v(d,e){this.c=d
this.a=e},
Ki:function Ki(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ane:function ane(d,e,f,g,h,i,j,k){var _=this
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
cMF:function cMF(d){this.a=d},
cMs:function cMs(d,e){this.a=d
this.b=e},
cMr:function cMr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cMt:function cMt(d){this.a=d},
cMu:function cMu(d){this.a=d},
cMz:function cMz(){},
cMA:function cMA(d){this.a=d},
cMy:function cMy(d,e){this.a=d
this.b=e},
cMB:function cMB(d,e){this.a=d
this.b=e},
cMx:function cMx(d,e){this.a=d
this.b=e},
cMC:function cMC(d,e){this.a=d
this.b=e},
cMw:function cMw(d,e){this.a=d
this.b=e},
cMD:function cMD(d,e){this.a=d
this.b=e},
cMv:function cMv(d,e){this.a=d
this.b=e},
cME:function cME(d){this.a=d},
anf:function anf(d){this.a=d},
ang:function ang(){this.c=this.a=this.d=null},
cMG:function cMG(d,e){this.a=d
this.b=e},
cML:function cML(d,e){this.a=d
this.b=e},
cMK:function cMK(d,e,f){this.a=d
this.b=e
this.c=f},
cMI:function cMI(d,e,f){this.a=d
this.b=e
this.c=f},
cMH:function cMH(d){this.a=d},
cMJ:function cMJ(d,e){this.a=d
this.b=e},
SK:function SK(d,e,f){this.c=d
this.d=e
this.a=f},
aTl:function aTl(){this.c=this.a=this.d=null},
d2Z:function d2Z(d,e){this.a=d
this.b=e},
d2Y:function d2Y(){},
ahv:function ahv(d){this.a=d},
ahw:function ahw(){this.c=this.a=this.d=null},
bRP:function bRP(d,e){this.a=d
this.b=e},
bRT:function bRT(d,e){this.a=d
this.b=e},
bRS:function bRS(){},
bRU:function bRU(d){this.a=d},
bRR:function bRR(d,e){this.a=d
this.b=e},
bRQ:function bRQ(d,e,f){this.a=d
this.b=e
this.c=f},
K2:function K2(d,e){this.c=d
this.a=e},
ahu:function ahu(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bRH:function bRH(d){this.a=d},
bRI:function bRI(d){this.a=d},
bRL:function bRL(d){this.a=d},
bRK:function bRK(d,e){this.a=d
this.b=e},
bRM:function bRM(d){this.a=d},
bRJ:function bRJ(d,e){this.a=d
this.b=e},
bRN:function bRN(d){this.a=d},
ain:function ain(d,e,f){this.c=d
this.d=e
this.a=f},
aio:function aio(d,e){var _=this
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
c3z:function c3z(d){this.a=d},
c3A:function c3A(d){this.a=d},
c3B:function c3B(d){this.a=d},
c3C:function c3C(d){this.a=d},
c3w:function c3w(d,e,f){this.a=d
this.b=e
this.c=f},
c3x:function c3x(d,e){this.a=d
this.b=e},
c3y:function c3y(d,e){this.a=d
this.b=e},
c3N:function c3N(d){this.a=d},
c3M:function c3M(d,e){this.a=d
this.b=e},
c3O:function c3O(d){this.a=d},
c3L:function c3L(d,e){this.a=d
this.b=e},
c3P:function c3P(d){this.a=d},
c3Q:function c3Q(d){this.a=d},
c3K:function c3K(d,e){this.a=d
this.b=e},
c3R:function c3R(d){this.a=d},
c3J:function c3J(d,e){this.a=d
this.b=e},
c3S:function c3S(d){this.a=d},
c3I:function c3I(d,e){this.a=d
this.b=e},
c3T:function c3T(d){this.a=d},
c3H:function c3H(d,e){this.a=d
this.b=e},
c3U:function c3U(d,e){this.a=d
this.b=e},
c3E:function c3E(d,e){this.a=d
this.b=e},
c3F:function c3F(d,e){this.a=d
this.b=e},
c3D:function c3D(d,e,f){this.a=d
this.b=e
this.c=f},
c3G:function c3G(d,e){this.a=d
this.b=e},
arm:function arm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
arn:function arn(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dk6:function dk6(d){this.a=d},
dk7:function dk7(d,e){this.a=d
this.b=e},
dke:function dke(d,e){this.a=d
this.b=e},
dkd:function dkd(d,e,f){this.a=d
this.b=e
this.c=f},
dkf:function dkf(d,e){this.a=d
this.b=e},
dkc:function dkc(d,e,f){this.a=d
this.b=e
this.c=f},
dkg:function dkg(d){this.a=d},
dkb:function dkb(d,e){this.a=d
this.b=e},
dkh:function dkh(d){this.a=d},
dka:function dka(d,e){this.a=d
this.b=e},
dki:function dki(d){this.a=d},
dk9:function dk9(d,e){this.a=d
this.b=e},
dkj:function dkj(d){this.a=d},
dk8:function dk8(d,e){this.a=d
this.b=e},
ekF(d,e){return A.FE(d,!0,null,e)},
m1(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.aqM:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[115]
F=c[161]
E=c[143]
H=c[182]
I=c[123]
K=c[192]
L=c[168]
M=c[282]
N=c[152]
O=c[215]
B=a.updateHolder(c[14],B)
D=c[281]
B.Yd.prototype={
aM(){var x=this
return A.l(["width",x.a,"height",x.b,"brightness",A.FD(C.i.ag(x.c,1)),"contrast",A.FD(C.i.ag(x.d,1)),"sharpness",A.FD(C.i.ag(x.e,1))],y.N,y.K)}}
B.zt.prototype={
aM(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.l(["food_id",w,"grams",t,"source","food_db"],v,u):A.l(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gab_(){var x,w,v=this,u=v.a
if(u!=null)return u.ar8(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.Kv.prototype={
O(){return"_Tab."+this.b}}
B.JW.prototype={
B(){return new B.atD(D.K2)}}
B.atD.prototype={
T(){var x=this
x.a5()
if(x.e==null&&x.f==null)x.QH()},
QH(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$QH=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.m1(o)
x=3
return A.h(t.aY6(),$async$QH)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dDL(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aYr(),$async$QH)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ae(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.l(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$QH,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aXp[x]
n.push(A.cO(A.aK(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dDP(v,w),v.d===w,!1,u))}q=A.b([new A.bt(K.wr,q,u,new A.e("wellness-limits",r)),C.w,new A.uJ(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bt(C.P,p,u,D.c1J))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.asY(s,v.gali(),u)
break
case 1:n=new B.anf(u)
break
case 2:n=D.cvt
break
case 3:n=new B.ain(s,v.gali(),u)
break
case 4:n=new B.arm(s,v.gali(),new B.dDQ(v),u)
break
default:n=u}q.push(new A.f3(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.z(q,C.B,D.c9a,C.d,C.e,0,C.f)},
a4z(d){return this.bMV(d)},
bMV(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a4z=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m1(r).auH(d),$async$a4z)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pG(t)
if(s!=null){r=u.c
r.toString
A.ae(r,s)
v=!1
x=1
break}u.j(new B.dDM(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a4z,w)}}
B.asY.prototype={
B(){var x=new A.aB(Date.now(),0,!1)
return new B.asZ(A.bc(A.ad(x),A.ac(x),A.al(x),0,0,0,0))},
WP(d){return this.d.$1(d)}}
B.asZ.prototype={
T(){this.a5()
if(this.e==null)this.hG()},
hG(){var x=this.c
x.toString
this.j(new B.dys(this,B.m1(x)))},
gaC3(){var x=new A.aB(Date.now(),0,!1),w=this.d,v=new A.aB(Date.now(),0,!1)
if(w.A(0,A.bc(A.ad(v),A.ac(v),A.al(v),0,0,0,0)))w=x
else{w=this.d
w=A.bc(A.ad(w),A.ac(w),A.al(w),12,0,0,0)}return w},
ZA(d){return this.bcG(d)},
bcG(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$ZA=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m1(r).aOE(d),$async$ZA)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pG(t)
A.ae(r,s==null?""+d+" ml su eklendi.":s)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$ZA,w)},
zM(d){return this.bco(d)},
bcn(){return this.zM(null)},
bco(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$zM=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.m1(t)
t=v.c
t.toString
x=5
return A.h(A.bM(!0,new B.dyl(v,d),t,y.y),$async$zM)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hG()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Vs(d.e),$async$zM)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$zM,w)},
ot(){return this.bFl()},
bFl(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ot=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eH(null,null,!0,null,new B.dyq(),t,null,!0,!0,y.y),$async$ot)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aRx(!0)
x=6
return A.h(u.a.WP(i),$async$ot)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.avR(t),$async$ot)
case 7:s=e
if(s==null||u.c==null){x=1
break}j.a=j.b=null
r=s.a
j.b=r
q=s.b
p=s.c
j.a=p
t=u.c
t.toString
o=B.m1(t)
x=8
return A.h(o.o4("meal",r,q),$async$ot)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pG(n)
A.ae(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aYJ(t,p),$async$ot)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Vs(t),$async$ot)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pG(m)
A.ae(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eH(null,null,!0,null,new B.dyr(j,k),t,null,!0,!0,y.y),$async$ot)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.zM(k),$async$ot)
case 17:x=14
break
case 15:x=18
return A.h(o.Vs(k.e),$async$ot)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$ot,w)},
Zx(){var x=0,w=A.q(y.H),v=this,u
var $async$Zx=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bM(!0,new B.dyk(v),u,y.y),$async$Zx)
case 2:if(e===!0&&v.c!=null)v.hG()
return A.o(null,w)}})
return A.p($async$Zx,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.aZ(q,q,q,L.r1,q,q,D.c_J,new B.dyy(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aB(Date.now(),0,!1)
w=x.A(0,A.bc(A.ad(w),A.ac(w),A.al(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.l(["x",B.a2W(x)],y.N,y.X)):B.a2W(x)
x=A.c(x,D.c42,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aB(Date.now(),0,!1)
t=y.p
w=A.ag(A.b([o,new A.eN(1,C.b5,x,q),A.aZ(q,q,q,C.ct,q,q,D.cuR,v.A(0,A.bc(A.ad(u),A.ac(u),A.al(u),0,0,0,0))?q:new B.dyz(r),q,q,q,q,w,q)],t),C.v,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.cw(F.aY,D.cbv,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbcm(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c9(C.wV,D.cd1,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbFk(),q)
s=A.j(d).e
s===$&&A.d()
return A.z(A.b([w,C.p,A.a5(C.x,A.b([x,o,A.c9(D.aGm,D.bTq,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbbY(),q)],t),C.z,q,8,8),C.G,new A.ev(r.e,new B.dyA(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gBW(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aMO.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.clU(A.ba(d,C.bd,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b2v(m.c,m.d)
n=o.$5("energy",D.aCR,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.l(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.a9(m.e)
x=C.i.a9(m.f)
w=C.i.a9(m.r)
v=C.i.a9(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aEH,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.m6(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.l(["x",B.m6(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aNz[u]
s=""+t
x.push(A.k1(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.clV(this,t),r,r))}l=o.$6$action("water",D.aFt,"Su",v+" ml",l,new A.G(C.ae,A.a5(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b2v(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.l(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.l(["x",B.m6(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.El,"Hareket",x,w),o.$5("variety",C.Q2,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.l(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b_v.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a1(x).i("cN<1>"),x=new A.cN(x,w),x=new A.aH(x,x.gH(0),w.i("aH<ai.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ai.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a2W(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.l(["meals",p,"x",C.i.a9(o)===C.i.a9(n)?B.m6(o)+" kcal":B.m6(o)+"\u2013"+B.m6(n)+" kcal"],v,u))}k.push(A.aL(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.F(A.b([p,A.a("{x} ml su",A.l(["x",B.m6(r.z)],v,u)),A.a("{activityMin} dk hareket",A.l(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.z(k,C.v,m,C.d,C.e,0,C.f),m,m,m,D.c9b,C.A,m)}}
B.Ki.prototype={
B(){var x=$.H()
return new B.ane(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b_S)}}
B.ane.prototype={
ganq(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.c3(x)<11)v="breakfast"
else{if(A.c3(x)<16)x="lunch"
else x=A.c3(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
af(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
n.am()
x=n.a.d
if(x!=null){w=x.d
if(w==null)w=""
n.e.sbl(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.zt(m,r,o<=0?C.yl:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zt(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cMF(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.H()
u.E$=0}t.P()},
U9(d){return this.bp_(d)},
bp_(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$U9=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.m1(s).aU3(d),$async$U9)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cMs(u,t))
case 1:return A.o(v,w)}})
return A.p($async$U9,w)},
bcl(){var x,w,v,u=this,t=u.r.a.a,s=A.cz(A.ap(t,",","."))
t=u.w.a.a
x=A.cz(A.ap(t,",","."))
t=u.x.a.a
w=A.cz(A.ap(t,",","."))
if(C.b.t(u.f.a.a).length===0||s==null||s<=0){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
A.ae(t,A.i(v,"wellness.adVeGramGirin",null))
return}if(x==null||w==null||x<0||w<x){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
A.ae(t,A.i(v,"wellness.enerjiAraliginiEnAz",null))
return}u.j(new B.cMr(u,s,x,w))},
mE(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mE=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cMt(u))
t=u.c
t.toString
t=B.m1(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.ganq()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.auB(n?null:o.a,s,p,j,r,q,m),$async$mE)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cMu(u))
k=B.pG(l)
if(k!=null){j=u.c
j.toString
A.ae(j,k)
x=1
break}j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.ogunKaydedildi",null))
t=u.c
t.toString
A.Y(t,!1).a0(!0)
case 1:return A.o(v,w)}})
return A.p($async$mE,w)},
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cJ(d,C.yl,new B.cMz()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.bB,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.w)
x=g.ganq()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.el5(),u=new A.am(u,A.J(u).i("am<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.ax(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bF(w,x,!0,v,D.bZa,new B.cMA(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.w,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aK(C.f6,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.ckV,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbTB(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.ae,new A.bt(C.P,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.oV(g.Q,12),t=v.$ti,v=new A.aH(v,v.gH(0),t.i("aH<ai.E>")),r=y.O,t=t.i("ai.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.a9(q.e)+" g"
m=q.e
l=C.i.a9(m)
k=q.ar8(m).a
m=q.ar8(m).b
m=C.i.a9(k)===C.i.a9(m)?B.m6(k)+" kcal":B.m6(k)+"\u2013"+B.m6(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dRM(),A.a1(k).i("a9<1,k>")).F(0,", ")
w.push(A.aL(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cMB(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,M.R7,f))}x.push(new A.aD(f,180,A.bA(w,f,f,f,f,f,!1,!1),f))
x.push(C.bQ)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.G(new A.az(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dD(d,0,y.G),v=J.P(w.a),w=w.b,t=new A.ds(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aG(A.c4())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gab_().a
m=i.gab_().b
n=C.i.a9(n)===C.i.a9(m)?B.m6(n)+" kcal":B.m6(n)+"\u2013"+B.m6(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eZ(f,!1,f,D.aJl,f,!1,f,C.h.p(C.i.a9(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cMC(p,g),f,f,f,f,f,C.o,C.q,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.cE():k).e
k===$&&A.d()
x.push(new A.G(C.ae,A.ag(A.b([new A.e1(1,C.aH,n,f),new A.aD(90,f,m,f),A.aZ(f,f,f,C.ck,f,f,new A.e("meal-item-remove-"+l,r),new B.cMD(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.v,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.w)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aD(200,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.crt,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.b6("grams",g.r,"gram"),new A.b6("min",g.w,"en az kcal"),new A.b6("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aD(110,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),o.b,f,f,f,f,f,2,new A.bR(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a4(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c2T,f,f,g.gbck(),f,f))
x.push(A.hY(A.b([v,A.a5(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.c4u,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c2D,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f))
a1.push(A.ar(A.bA(x,f,f,f,f,f,!1,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.l(["x",B.b2v(a0.a,a0.b)],u,y.X)),D.clI,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a4(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cME(a4),f,f)
d=g.at
x=d?f:g.gUa()
a1.push(A.ag(A.b([a2,C.aa,A.aC(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cgK,f,f,f,x,f,f)],a3),C.v,f,C.dr,C.e,0,f))
return A.wt(f,f,new A.bO(D.an1,new A.G(C.r,A.z(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.c6Q,C.fT,f,f,f)}}
B.anf.prototype={
B(){return new B.ang()}}
B.ang.prototype={
T(){this.a5()
if(this.d==null)this.hG()},
hG(){this.j(new B.cMG(this,new A.aB(Date.now(),0,!1)))},
pW(d){return this.blx(d)},
blx(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pW=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=u.c
p.toString
t=A.j(p).e
t===$&&A.d()
t=A.i(t,"wellness.ogunuSil",null)
s=d.e==null?A.a("\xd6\u011f\xfcn ve kalemleri silinir.",null):A.a("\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",null)
r=u.c
r.toString
r=A.j(r).e
r===$&&A.d()
x=3
return A.h(A.dc(p,null,"meal-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pW)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.m1(p).aSB(d),$async$pW)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pG(q)
A.ae(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$pW,w)},
n(d){var x=A.x(d)
return new A.ev(this.d,new B.cML(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gBW(),null,y.P)}}
B.SK.prototype={
B(){return new B.aTl()}}
B.aTl.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=B.m1(x).aXV(w.a.c)}},
n(d){var x=A.x(d),w=A.be(10),v=this.a.d
return A.nU(w,new A.aD(v,v*1.25,A.bT(new B.d2Z(this,x.ax),this.d,y.v),null),C.az)}}
B.ahv.prototype={
B(){return new B.ahw()}}
B.ahw.prototype={
T(){this.a5()
if(this.d==null)this.hG()},
hG(){this.j(new B.bRP(this,new A.aB(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.cw(F.aY,D.bTg,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bRT(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.z(A.b([A.a5(C.x,A.b([r,A.kV(A.cD(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.a9,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.w,new A.ev(u.d,new B.bRU(u),t,u.gBW(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.K2.prototype={
B(){var x=$.H()
return new B.ahu(new A.L(new A.aj("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.ahu.prototype={
q(){var x=this,w=x.f,v=w.G$=$.H()
w.E$=0
w=x.r
w.G$=v
w.E$=0
w=x.w
w.G$=v
w.E$=0
x.P()},
mE(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$mE=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:m=A.b3(u.f.a.a,null)
l=A.b3(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
A.ae(t,A.i(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bRH(u))
t=u.c
t.toString
t=B.m1(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.aus(A.cz(A.ap(p,",",".")),m,q,r,s,l),$async$mE)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bRI(u))
n=B.pG(o)
if(n!=null){t=u.c
t.toString
A.ae(t,n)
x=1
break}t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
A.ae(t,A.i(s,"wellness.hareketKaydedildi",null))
s=u.c
s.toString
A.Y(s,!1).a0(!0)
case 1:return A.o(v,w)}})
return A.p($async$mE,w)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.j(d).e
n===$&&A.d()
n=A.c(A.i(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.eiU(),t=new A.am(t,A.J(t).i("am<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.ax(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bF(w,x,!0,u,D.ckk,new B.bRL(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.eiT(),q=new A.am(q,A.J(q).i("am<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.ax(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bF(w,x,!0,v,D.bRx,new B.bRM(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c2F,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.cpm,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.z(A.b([u,x,w,v,A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c51,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)],s),C.v,o,C.d,C.H,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a4(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bRN(d),o,o)
x=p.x?o:p.gUa()
w=A.j(d).e
w===$&&A.d()
return A.bH(A.b([v,A.aC(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.u,o,o,D.cai,o,o,o,x,o,o)],s),new A.aD(420,o,t,o),o,D.bQS,!0,n)}}
B.ain.prototype={
B(){return new B.aio(A.aM(y.N),D.b_R)},
WP(d){return this.d.$1(d)}}
B.aio.prototype={
gaO2(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a5()
if(x.d==null&&x.gaO2())x.hG()},
hG(){return this.j(new B.c3z(this))},
BX(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$BX=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.avR(j),$async$BX)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c3A(u))
j=u.c
j.toString
p=B.m1(j)
x=4
return A.h(p.o4("body",s,r),$async$BX)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c3B(u))
j=u.c
j.toString
n=B.pG(o)
A.ae(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aOs(u.x,u.y,u.z,j,m,q,new A.aB(n,0,!1)),$async$BX)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Vs(j),$async$BX)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c3C(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b4(k)
A.ae(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.l(["x",n.F(k," ")],y.N,y.X)))}else{j.toString
n=B.pG(l)
A.ae(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hG()
case 1:return A.o(v,w)}})
return A.p($async$BX,w)},
a6k(d){return this.biX(d)},
biX(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a6k=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.P(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.m1(t).aR1(p[1].a,p[0].a),$async$a6k)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c3w(s,u,p))}else{p=B.pG(q)
A.ae(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a6k,w)},
pW(d){return this.blu(d)},
blu(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pW=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=u.c
p.toString
t=A.j(p).e
t===$&&A.d()
t=A.i(t,"wellness.fotografiSil",null)
s=u.c
s.toString
s=A.j(s).e
s===$&&A.d()
s=A.i(s,"wellness.fotografVeBilgileriKalici",null)
r=u.c
r.toString
r=A.j(r).e
r===$&&A.d()
x=3
return A.h(A.dc(p,null,"body-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pW)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.m1(p).aSz(d),$async$pW)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pG(q)
A.ae(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c3x(u,d))
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$pW,w)},
a6l(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.am(f,A.J(f).i("am<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.ax(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aD(190,u,A.bF(t,g,!0,s,new A.e(d,y.O),new B.c3y(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaO2()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fm(C.A,m,m,D.cok,new B.c3N(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c3O(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fm(C.A,m,m,D.c2J,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.l(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c3P(n):m
t=A.j(d).e
t===$&&A.d()
return A.z(A.b([new A.bt(C.qR,x,m,m),C.w,w,v,A.aC(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.u,m,m,D.bXo,m,m,m,u,m,m)],y.p),C.m,D.cmn,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a6l("body-pose","Poz",B.eO8(),n.w,new B.c3Q(n))
t=n.a6l("body-distance","Kamera mesafesi",B.eOs(),n.x,new B.c3R(n))
s=n.a6l("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eOt(),n.y,new B.c3S(n))
r=n.a6l("body-lighting",A.a("I\u015f\u0131k",m),B.eRw(),n.z,new B.c3T(n))
q=n.at
p=q?m:n.gbTC()
o=y.p
return A.z(A.b([new A.bt(C.qR,x,m,new A.e("body-limits",y.O)),C.w,w,C.J,v,C.p,A.a5(C.x,A.b([u,t,s,r,A.cw(D.aHc,D.c_4,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a9p,m,8,12),C.G,new A.ev(n.d,new B.c3U(n,k),m,n.gBW(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.arm.prototype={
B(){return new B.arn()},
WP(d){return this.d.$1(d)},
c4K(){return this.e.$0()}}
B.arn.prototype={
gjn(){var x=this.d
return x===$?this.d=this.a.c:x},
gano(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.L(new A.aj(x,C.D,C.C),$.H())}return w},
ganp(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ag(x,1)
if(x==null)x=""
w=$.H()
v.f!==$&&A.aA()
u=v.f=new A.L(new A.aj(x,C.D,C.C),w)}return u},
q(){var x=this.gano(),w=$.H()
x.G$=w
x.E$=0
x=this.ganp()
x.G$=w
x.E$=0
this.P()},
mE(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mE=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gano()
r=A.b3(C.b.t(s.a.a),null)
q=C.b.t(u.ganp().a.a)
p=A.cz(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ae(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjn().bYR(new B.dk6(r),new B.dk7(u,p))
x=3
return A.h(u.a.WP(t),$async$mE)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
A.ae(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mE,w)},
P3(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$P3=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=A.j(o).e
t===$&&A.d()
t=A.i(t,"wellness.tumBeslenmeVerileriniSil",null)
s=A.a("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",null)
r=u.c
r.toString
r=A.j(r).e
r===$&&A.d()
x=3
return A.h(A.dc(o,null,"wellness-delete-all-confirm",A.i(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$P3)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.m1(o).aSx(),$async$P3)
case 4:q=e
if(u.c==null){x=1
break}p=B.pG(q)
o=u.c
o.toString
t=p==null
A.ae(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.c4K()
case 1:return A.o(v,w)}})
return A.p($async$P3,w)},
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a0),d=A.j(a0).e
d===$&&A.d()
x=e.ok
w=x.w
d=A.c(A.i(d,"wellness.alerjenler",f),f,f,f,f,f,w,f,f,f)
x=x.Q
v=A.c(A.a("Se\xe7tikleriniz \xf6\u011f\xfcnlerde uyar\u0131 olarak g\xf6sterilir. Besin i\xe7eri\u011fi tarife g\xf6re de\u011fi\u015febilir; t\u0131bbi alerji y\xf6netiminin yerini tutmaz.",f),f,f,f,f,f,x,f,f,f)
u=y.p
t=A.b([],u)
for(s=["gluten","s\xfct","yumurta","sert kabuklu","yer f\u0131st\u0131\u011f\u0131","susam","bal\u0131k","kabuklu deniz \xfcr\xfcn\xfc","soya","hardal","kereviz"],r=y.O,q=0;q<11;++q){p=s[q]
o=A.c(A.a(p,f),f,f,f,f,f,f,f,f,f)
n=g.d
t.push(A.ex(f,new A.e("pref-allergen-"+p,r),o,new B.dke(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b4W[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.ex(f,new A.e("pref-diet-"+m,r),l,new B.dkf(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.z,f,6,6)
o=g.gano()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cpZ,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)
o=g.gjn()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aD(320,f,l,f),C.G,A.fm(C.A,f,f,D.csz,new B.dkg(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjn().e){d=g.ganp()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.aw,new A.aD(320,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c16,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f),f))}d=g.gjn()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cS(C.A,f,D.cnu,new B.dkh(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjn()
v=g.gjn().e?new B.dki(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cS(C.A,f,D.cfa,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjn()
v=A.b([],y.t)
for(s=y.S,r=A.bS([30,90,180,365,g.gjn().w],s),r=A.e7(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ax(h,!0,A.c(A.a("{d} g\xfcn",A.l(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.ag(A.b([d,I.fn(f,!1,!1,v,D.c3V,new B.dkj(g),t.w,s)],u),C.v,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.aC(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cqS,f,f,f,g.gUa(),f,f))
o.push(C.bu)
o.push(C.bQ)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.x3(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c9(D.aGe,D.c33,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gblC(),x))
return A.z(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","Ki(v)","K2(v)","A<C>(AF)","A<~>(E)","A<~>({photo:HF?})","A<~>(k)"])
B.dDL.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pG(x)},
$S:0}
B.dDP.prototype={
$1(d){var x=this.a
return x.j(new B.dDO(x,this.b))},
$S:2}
B.dDO.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dDQ.prototype={
$0(){var x=this.a
x.j(new B.dDN(x))},
$S:0}
B.dDN.prototype={
$0(){var x=this.a
x.e=C.a9n
x.d=D.K2;++x.w},
$S:0}
B.dDM.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dys.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.aww(w.d.au(-5184e8),w.d)
x=w.d
w.f=v.b09(x,x.au(864e8))},
$S:0}
B.dyl.prototype={
$1(d){return new B.Ki(this.a.gaC3(),null,this.b,null)},
$S:z+2}
B.dyq.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a4(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dyo(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bH(A.b([w,A.aC(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.u,u,u,D.cpu,u,u,u,new B.dyp(d),u,u)],y.p),new A.aD(520,u,x,u),u,u,!0,t)},
$S:40}
B.dyo.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dyp.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dyr.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.nU(A.be(12),A.biE(x.b,r,C.d5,!1,180,r,r),C.az),C.w,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.G(C.bR,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.a9(w.c)
w=C.i.ag(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.l(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cq(A.z(u,C.m,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.Z)
x=A.j(d).e
x===$&&A.d()
x=A.a4(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dym(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.bH(A.b([x,A.aC(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.u,r,r,D.bVF,r,r,r,new B.dyn(d),r,r)],v),u,r,D.cn8,!1,q)},
$S:40}
B.dym.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dyn.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dyk.prototype={
$1(d){return new B.K2(this.a.gaC3(),null)},
$S:z+3}
B.dyy.prototype={
$0(){var x=this.a
x.d=x.d.au(-864e8)
x.hG()},
$S:0}
B.dyz.prototype={
$0(){var x=this.a
x.d=x.d.au(864e8)
x.hG()},
$S:0}
B.dyA.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a7b(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaJ(u),s=this.a,r=y.p,q=A.b([new B.aMO(t,s.a.c.c,s.gbcF(),v)],r),p=e.b
if(C.c.a7(p,new B.dyu(s))){x=A.a1(p)
w=x.i("eT<1,k>")
C.c.v(q,A.b([C.w,new A.bt(N.i6,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.l(["x",A.ed(new A.eT(new A.a6(p,new B.dyv(s),x.i("a6<1>")),new B.dyw(),w),w.i("ab.E")).F(0,", ")],y.N,y.X)),v,D.c80)],r))}q.push(C.w)
q.push(new A.ev(s.f,new B.dyx(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.l(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b_v(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.z(q,C.B,v,C.d,C.e,0,C.f)},
$S:1947}
B.dyu.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:388}
B.dyv.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:388}
B.dyw.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1949}
B.dyx.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b4(e)
if(q.gab(e))q=C.a1
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.a9m(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.c3(s)),2,"0")+":"+C.b.S(C.h.p(A.cF(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dyt(v,d,u),r,!1))}q=A.a5(C.x,x,C.z,r,6,6)}return q},
$S:1950}
B.dyt.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m1(s).aSH(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pG(r)
A.ae(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.clU.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.ag(A.b([A.aK(e,w.ax.b,x,x,18),C.aa,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.v,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aD(this.a,x,A.aS(new A.G(C.K,A.z(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1951}
B.clV.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cMF.prototype={
$1(d){return this.a.U9("")},
$S:7}
B.cMs.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pG(x)},
$S:0}
B.cMr.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eyB(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bH(C.aG)},
$S:0}
B.cMt.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cMu.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cMz.prototype={
$2(d,e){return new A.B(d.a+e.gab_().a,d.b+e.gab_().b)},
$S:1952}
B.cMA.prototype={
$1(d){var x=this.a
return x.j(new B.cMy(x,d))},
$S:4}
B.cMy.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.ganq():w},
$S:0}
B.cMB.prototype={
$0(){var x=this.a
return x.j(new B.cMx(x,this.b))},
$S:0}
B.cMx.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zt(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cMC.prototype={
$1(d){var x=A.cz(d)
if(x==null||x<=0)return
this.b.j(new B.cMw(this.a,x))},
$S:3}
B.cMw.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cMD.prototype={
$0(){var x=this.b
return x.j(new B.cMv(this.a,x))},
$S:0}
B.cMv.prototype={
$0(){return C.c.fj(this.b.z,this.a.b)},
$S:0}
B.cME.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.cMG.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m1(v).aWJ(A.bc(A.ad(x),A.ac(x),A.al(x),0,0,0,0).au(-5184e8),A.bc(A.ad(x),A.ac(x),A.al(x),0,0,0,0).au(864e8))},
$S:0}
B.cML.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bt(C.P,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.z(A.b([A.bf(e,new B.cMK(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1953}
B.cMK.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.ax0,new B.SK(l,72,q),q))
l=d.c
x=B.el5().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a2W(x)+" "+B.ehp(x)+" \xb7 "+B.b2v(d.gc36(),d.gc35()),q,q,q,q,q,w.x,q,q,q),C.J],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.a9(u.c)
s=u.d
r=u.e
s=C.i.a9(s)===C.i.a9(r)?B.m6(s)+" kcal":B.m6(s)+"\u2013"+B.m6(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.ar(A.z(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.aZ(q,q,q,H.eD,q,q,new A.e("meal-edit-"+p,o),new B.cMI(x,n,d),q,q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.aZ(q,q,q,E.dL,q,q,new A.e("meal-delete-"+p,o),new B.cMJ(x,d),q,q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.G(C.ac,A.ag(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aw,q)},
$S:1954}
B.cMI.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bM(!0,new B.cMH(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMH.prototype={
$1(d){var x=this.a
return new B.Ki(x.b,x,null,null)},
$S:z+2}
B.cMJ.prototype={
$0(){return this.a.pW(this.b)},
$S:0}
B.d2Z.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.qh(u.a,v,C.i.a9(this.a.a.d*A.ba(d,C.dC,y.w).w.b),new B.d2Y(),C.d5,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.C5(v,w==null?x.k2:w,!0)
break A}x=C.j4
break A}return x},
$S:1955}
B.d2Y.prototype={
$3(d,e,f){return C.j4},
$S:109}
B.bRP.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m1(v).aOp(A.bc(A.ad(x),A.ac(x),A.al(x),0,0,0,0).au(-11232e8),A.bc(A.ad(x),A.ac(x),A.al(x),0,0,0,0).au(864e8))},
$S:0}
B.bRT.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bM(!0,new B.bRS(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bRS.prototype={
$1(d){return new B.K2(new A.aB(Date.now(),0,!1),null)},
$S:z+3}
B.bRU.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bt(C.P,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.z(A.b([A.bf(e,new B.bRR(this.a,d),y.T)],y.p),C.v,null,C.d,C.e,0,C.f)
return x},
$S:1956}
B.bRR.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.eiU().h(0,r)
r=q==null?r:q
q=d.d
x=B.eiT().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.l(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a2W(r)+" "+B.ehp(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ag(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.l(["x",B.m6(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.l(["x",B.b2v(d.w,d.x)],x,w)))
r=A.c(C.c.F(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aS(A.aL(!1,u,u,u,!0,u,u,u,!0,u,u,D.aGD,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.aZ(u,u,u,E.dL,u,u,new A.e("activity-delete-"+t,s),new B.bRQ(this.a,x,d),u,u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aw,u)},
$S:1957}
B.bRQ.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m1(s).aSw(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pG(r)
A.ae(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bRH.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bRI.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bRL.prototype={
$1(d){var x=this.a
return x.j(new B.bRK(x,d))},
$S:4}
B.bRK.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bRM.prototype={
$1(d){var x=this.a
return x.j(new B.bRJ(x,d))},
$S:4}
B.bRJ.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bRN.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.c3z.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.m1(w).aPN()},
$S:0}
B.c3A.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c3B.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c3C.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c3w.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a1(x).i("cN<1>")
x=A.a0(new A.cN(x,w),w.i("ai.E"))
v.r=x},
$S:0}
B.c3x.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c3y.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c3N.prototype={
$1(d){var x=this.a
return x.j(new B.c3M(x,d))},
$S:17}
B.c3M.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c3O.prototype={
$1(d){var x=this.a
return x.j(new B.c3L(x,d))},
$S:17}
B.c3L.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c3P.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.WP(t.c.aRC(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c3Q.prototype={
$1(d){var x=this.a
return x.j(new B.c3K(x,d))},
$S:3}
B.c3K.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c3R.prototype={
$1(d){var x=this.a
return x.j(new B.c3J(x,d))},
$S:3}
B.c3J.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c3S.prototype={
$1(d){var x=this.a
return x.j(new B.c3I(x,d))},
$S:3}
B.c3I.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c3T.prototype={
$1(d){var x=this.a
return x.j(new B.c3H(x,d))},
$S:3}
B.c3H.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c3U.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b4(a3)
if(a1.gab(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bt(C.P,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.ar(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.l(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c3E(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.ag(A.b([t,A.ec(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cq6,s)],d),C.v,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.SK(o.c,184,e),C.a_,A.c(B.a2W(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.l(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.l(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.l(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.U(q)
k=k==null?e:k.f
k=(k==null?$.cE():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.U(q)
i=i==null?e:i.f
i=(i==null?$.cE():i).e
i===$&&A.d()
m.push(A.ag(A.b([new A.Mk(l,new B.c3F(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a9t,new A.e("body-select-"+n,t)),k,C.hw,A.aZ(e,e,e,E.dL,e,e,new A.e("body-delete-"+n,t),new B.c3G(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.v,e,C.d,C.e,0,e))
r.push(new A.aD(200,e,new A.bC(e,e,e,e,C.A,new A.G(C.ey,A.z(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a5(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghe(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.l(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.G(C.bB,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.bB,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.w)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.z(A.b([new B.SK(g.c,160,e),A.c(B.a2W(g.b),e,e,e,e,e,e,e,e,e)],d),C.v,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.z,e,0,12))
x.push(C.w)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.aS(new A.G(C.K,A.z(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c3Z,C.A,e)],d))}return A.z(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1958}
B.c3E.prototype={
$0(){return this.a.a6k(this.b)},
$S:0}
B.c3F.prototype={
$1(d){var x=this.a
return x.j(new B.c3D(x,d,this.b))},
$S:17}
B.c3D.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c3G.prototype={
$0(){return this.a.pW(this.b)},
$S:0}
B.dk6.prototype={
$0(){return this.a},
$S:1959}
B.dk7.prototype={
$0(){return this.a.gjn().e?this.b:null},
$S:524}
B.dke.prototype={
$1(d){var x=this.a
return x.j(new B.dkd(x,d,this.b))},
$S:2}
B.dkd.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjn()
if(r.b){x=A.a0(q.gjn().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjn().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bXC(x)},
$S:0}
B.dkf.prototype={
$1(d){var x=this.a
return x.j(new B.dkc(x,d,this.b))},
$S:2}
B.dkc.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjn()
if(r.b){x=A.a0(q.gjn().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjn().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bXI(x)},
$S:0}
B.dkg.prototype={
$1(d){var x=this.a
return x.j(new B.dkb(x,d))},
$S:17}
B.dkb.prototype={
$0(){var x=this.a,w=x.gjn(),v=this.b===!0
return x.d=w.aRC(v,v&&null)},
$S:0}
B.dkh.prototype={
$1(d){var x=this.a
return x.j(new B.dka(x,d))},
$S:2}
B.dka.prototype={
$0(){var x=this.a
return x.d=x.gjn().aRx(this.b)},
$S:0}
B.dki.prototype={
$1(d){var x=this.a
return x.j(new B.dk9(x,d))},
$S:2}
B.dk9.prototype={
$0(){var x=this.a
return x.d=x.gjn().bXE(this.b)},
$S:0}
B.dkj.prototype={
$1(d){var x=this.a
return x.j(new B.dk8(x,d))},
$S:51}
B.dk8.prototype={
$0(){var x=this.a
return x.d=x.gjn().bYj(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.atD.prototype,"gali","a4z",4)
var u
w(u=B.asZ.prototype,"gBW","hG",1)
x(u,"gbcF","ZA",5)
v(u,"gbcm",0,0,null,["$1$photo","$0"],["zM","bcn"],6,0,0)
w(u,"gbFk","ot",0)
w(u,"gbbY","Zx",0)
x(u=B.ane.prototype,"gbTB","U9",7)
w(u,"gbck","bcl",1)
w(u,"gUa","mE",0)
w(B.ang.prototype,"gBW","hG",1)
w(B.ahw.prototype,"gBW","hG",1)
w(B.ahu.prototype,"gUa","mE",0)
w(u=B.aio.prototype,"gBW","hG",1)
w(u,"gbTC","BX",0)
w(u=B.arn.prototype,"gUa","mE",0)
w(u,"gblC","P3",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Yd,B.zt])
w(B.Kv,A.iI)
x(A.D,[B.JW,B.asY,B.Ki,B.anf,B.SK,B.ahv,B.K2,B.ain,B.arm])
x(A.F,[B.atD,B.asZ,B.ane,B.ang,B.aTl,B.ahw,B.ahu,B.aio,B.arn])
x(A.dq,[B.dDL,B.dDO,B.dDQ,B.dDN,B.dDM,B.dys,B.dyo,B.dyp,B.dym,B.dyn,B.dyy,B.dyz,B.dyt,B.clV,B.cMs,B.cMr,B.cMt,B.cMu,B.cMy,B.cMB,B.cMx,B.cMw,B.cMD,B.cMv,B.cME,B.cMG,B.cMI,B.cMJ,B.bRP,B.bRT,B.bRQ,B.bRH,B.bRI,B.bRK,B.bRJ,B.bRN,B.c3z,B.c3A,B.c3B,B.c3C,B.c3w,B.c3x,B.c3M,B.c3L,B.c3P,B.c3K,B.c3J,B.c3I,B.c3H,B.c3E,B.c3D,B.c3G,B.dk6,B.dk7,B.dkd,B.dkc,B.dkb,B.dka,B.dk9,B.dk8])
x(A.d1,[B.dDP,B.dyl,B.dyq,B.dyr,B.dyk,B.dyu,B.dyv,B.dyw,B.clU,B.cMF,B.cMA,B.cMC,B.cMK,B.cMH,B.d2Y,B.bRS,B.bRR,B.bRL,B.bRM,B.c3y,B.c3N,B.c3O,B.c3Q,B.c3R,B.c3S,B.c3T,B.c3F,B.dke,B.dkf,B.dkg,B.dkh,B.dki,B.dkj])
x(A.ei,[B.dyA,B.dyx,B.cMz,B.cML,B.d2Z,B.bRU,B.c3U])
x(A.O,[B.aMO,B.b_v])})()
A.cV(b.typeUniverse,JSON.parse('{"asY":{"D":[],"r":[]},"Ki":{"D":[],"r":[]},"anf":{"D":[],"r":[]},"SK":{"D":[],"r":[]},"ahv":{"D":[],"r":[]},"K2":{"D":[],"r":[]},"ain":{"D":[],"r":[]},"arm":{"D":[],"r":[]},"JW":{"D":[],"r":[]},"atD":{"F":["JW"]},"asZ":{"F":["asY"]},"aMO":{"O":[],"r":[]},"b_v":{"O":[],"r":[]},"ane":{"F":["Ki"]},"ang":{"F":["anf"]},"aTl":{"F":["SK"]},"ahw":{"F":["ahv"]},"ahu":{"F":["K2"]},"aio":{"F":["ain"]},"arn":{"F":["arm"]}}'))
var y=(function rtii(){var x=A.T
return{T:x("pQ"),f:x("jL"),r:x("ax<k>"),c:x("ax<E>"),W:x("y<wf>"),I:x("y<ax<k>>"),t:x("y<ax<E>>"),n:x("y<zt>"),s:x("y<k>"),p:x("y<r>"),G:x("zt"),z:x("tb"),w:x("ht"),K:x("R"),k:x("ev<u<pQ>>"),V:x("ev<u<wf>>"),P:x("ev<u<tb>>"),l:x("ev<u<AE>>"),m:x("ev<EL>"),v:x("V<k>"),N:x("k"),O:x("e<k>"),o:x("ahd"),y:x("C"),A:x("@"),S:x("E"),X:x("R?"),E:x("Yd?"),U:x("+(m0,k,Yd)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.an1=new A.aT(0,1/0,0,820)
D.ax0=new A.az(0,0,12,0)
D.aCR=new A.U(61818,"MaterialIcons",!1)
D.El=new A.U(63165,"MaterialIcons",!1)
D.aEH=new A.U(983193,"MaterialIcons",!1)
D.aFt=new A.U(984725,"MaterialIcons",!1)
D.aCs=new A.U(61352,"MaterialIcons",!1)
D.aGe=new A.aI(D.aCs,null,null,null,null)
D.aE8=new A.U(63160,"MaterialIcons",!1)
D.aGm=new A.aI(D.aE8,null,null,null,null)
D.aGD=new A.aI(D.El,null,null,null,null)
D.aF9=new A.U(983659,"MaterialIcons",!1)
D.aHc=new A.aI(D.aF9,null,null,null,null)
D.aJl=new A.bR(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aNz=x([200,500],A.T("y<E>"))
D.aDz=new A.U(62541,"MaterialIcons",!1)
D.K2=new B.Kv("Bug\xfcn",D.aDz,0,"today")
D.cyR=new B.Kv("\xd6\u011f\xfcnler",C.i0,1,"meals")
D.cyP=new B.Kv("Hareket",D.El,2,"activity")
D.cyO=new B.Kv("V\xfccut foto\u011fraflar\u0131",C.E7,3,"body")
D.cyQ=new B.Kv("Ayarlar",C.wN,4,"settings")
D.aXp=x([D.K2,D.cyR,D.cyP,D.cyO,D.cyQ],A.T("y<Kv>"))
D.b_R=x([],y.W)
D.b_S=x([],A.T("y<H0>"))
D.b4W=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bQS=new A.e("activity-editor",y.O)
D.bRx=new A.e("act-intensity",y.O)
D.bTg=new A.e("activity-add",y.O)
D.bTq=new A.e("wellness-add-activity",y.O)
D.bVF=new A.e("meal-photo-continue",y.O)
D.bXo=new A.e("body-consent-save",y.O)
D.bZa=new A.e("meal-type",y.O)
D.c_4=new A.e("body-upload",y.O)
D.c_J=new A.e("wellness-prev-day",y.O)
D.c16=new A.e("pref-weight",y.O)
D.c1J=new A.e("wellness-error",y.O)
D.c2D=new A.e("meal-note",y.O)
D.c2F=new A.e("act-duration",y.O)
D.c2J=new A.e("body-consent",y.O)
D.c2T=new A.e("meal-manual-add",y.O)
D.c33=new A.e("wellness-delete-all",y.O)
D.c3V=new A.e("pref-retention",y.O)
D.c3Z=new A.e("body-compare-result",y.O)
D.c42=new A.e("wellness-day",y.O)
D.c4u=new A.e("meal-manual",y.O)
D.c51=new A.e("act-steps",y.O)
D.c6Q=new A.e("meal-editor",y.O)
D.c80=new A.e("wellness-allergen-warnings",y.O)
D.c9a=new A.e("wellness-view",y.O)
D.c9b=new A.e("wellness-week",y.O)
D.cai=new A.e("act-save",y.O)
D.cbv=new A.e("wellness-add-meal",y.O)
D.cd1=new A.e("wellness-photo-meal",y.O)
D.cfa=new A.e("pref-body-consent",y.O)
D.cgK=new A.e("meal-save",y.O)
D.ckk=new A.e("act-kind",y.O)
D.ckV=new A.e("meal-food-search",y.O)
D.clI=new A.e("meal-preview",y.O)
D.cmn=new A.e("body-gate",y.O)
D.cn8=new A.e("meal-photo-result",y.O)
D.cnu=new A.e("pref-photo-consent",y.O)
D.cok=new A.e("body-adult",y.O)
D.cpm=new A.e("act-distance",y.O)
D.cpu=new A.e("photo-consent-grant",y.O)
D.cpZ=new A.e("pref-water",y.O)
D.cq6=new A.e("body-compare",y.O)
D.cqS=new A.e("pref-save",y.O)
D.crt=new A.e("meal-manual-name",y.O)
D.csz=new A.e("pref-adult",y.O)
D.cuR=new A.e("wellness-next-day",y.O)
D.cvt=new B.ahv(null)})()};
(a=>{a["ZqEdn82Xujn5GHhkaCz2e/g1ICg="]=a.current})($__dart_deferred_initializers__);