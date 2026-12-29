((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
eAj(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Yj(a2,a1,0,0,0)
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
return new B.Yj(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
P4(d){return B.eAk(d)},
eAk(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$P4=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.el9(d,null),$async$P4)
case 8:x=7
return A.h(f.iQ(),$async$P4)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pO(r))
x=10
return A.h(B.el9(d,p),$async$P4)
case 10:x=9
return A.h(f.iQ(),$async$P4)
case 9:o=f
x=11
return A.h(o.b.qB(C.F_),$async$P4)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eAj(J.uj(C.cK.gcZ(n)),m,l,q,r)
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
return A.p($async$P4,w)},
Yj:function Yj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
elA(){var x=null,w=y.N
return A.l(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
ejp(){var x=null,w=y.N
return A.l(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
ejo(){var x=y.N
return A.l(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eOD(){var x=y.N
return A.l(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eOX(){var x=y.N
return A.l(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eOY(){var x=y.N
return A.l(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eS0(){var x=y.N
return A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
ma(d){var x,w,v,u=C.h.p(C.i.aa(d)),t=new A.dY("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b2E(d,e){return C.i.aa(d)===C.i.aa(e)?B.ma(d)+" kcal":B.ma(d)+"\u2013"+B.ma(e)+" kcal"},
ez6(d,e,f,g){return new B.zx(null,null,null,g,d,f,e)},
zx:function zx(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pH(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.as){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b0){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a2){w=d.a
x=w
break A}}return x},
a3_(d){var x=null
return""+A.al(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ac(d)-1]},
ehU(d){return C.b.S(C.h.p(A.c2(d)),2,"0")+":"+C.b.S(C.h.p(A.cE(d)),2,"0")},
aw2(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$aw2=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.Le("image/png,image/jpeg,image/webp"),$async$aw2)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.Ie.l(0,u)){u=A.j(d).e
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
return A.h(B.P4(t),$async$aw2)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.j(d).e
u===$&&A.d()
A.ae(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.b8(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$aw2,w)},
eFi(){return new B.K1(null)},
KB:function KB(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
K1:function K1(d){this.a=d},
atP:function atP(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dEd:function dEd(d,e){this.a=d
this.b=e},
dEh:function dEh(d,e){this.a=d
this.b=e},
dEg:function dEg(d,e){this.a=d
this.b=e},
dEi:function dEi(d){this.a=d},
dEf:function dEf(d){this.a=d},
dEe:function dEe(d,e){this.a=d
this.b=e},
at8:function at8(d,e,f){this.c=d
this.d=e
this.a=f},
at9:function at9(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dyX:function dyX(d,e){this.a=d
this.b=e},
dyQ:function dyQ(d,e){this.a=d
this.b=e},
dyV:function dyV(){},
dyT:function dyT(d){this.a=d},
dyU:function dyU(d){this.a=d},
dyW:function dyW(d,e){this.a=d
this.b=e},
dyR:function dyR(d){this.a=d},
dyS:function dyS(d){this.a=d},
dyP:function dyP(d){this.a=d},
dz2:function dz2(d){this.a=d},
dz3:function dz3(d){this.a=d},
dz4:function dz4(d,e){this.a=d
this.b=e},
dyZ:function dyZ(d){this.a=d},
dz_:function dz_(d){this.a=d},
dz0:function dz0(){},
dz1:function dz1(d){this.a=d},
dyY:function dyY(d,e,f){this.a=d
this.b=e
this.c=f},
aMZ:function aMZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cmo:function cmo(d,e){this.a=d
this.b=e},
cmp:function cmp(d,e){this.a=d
this.b=e},
b_D:function b_D(d,e){this.c=d
this.a=e},
Ko:function Ko(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
anp:function anp(d,e,f,g,h,i,j,k){var _=this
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
cN7:function cN7(d){this.a=d},
cMV:function cMV(d,e){this.a=d
this.b=e},
cMU:function cMU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cMW:function cMW(d){this.a=d},
cMX:function cMX(d){this.a=d},
cN1:function cN1(){},
cN2:function cN2(d){this.a=d},
cN0:function cN0(d,e){this.a=d
this.b=e},
cN3:function cN3(d,e){this.a=d
this.b=e},
cN_:function cN_(d,e){this.a=d
this.b=e},
cN4:function cN4(d,e){this.a=d
this.b=e},
cMZ:function cMZ(d,e){this.a=d
this.b=e},
cN5:function cN5(d,e){this.a=d
this.b=e},
cMY:function cMY(d,e){this.a=d
this.b=e},
cN6:function cN6(d){this.a=d},
anq:function anq(d){this.a=d},
anr:function anr(){this.c=this.a=this.d=null},
cN8:function cN8(d,e){this.a=d
this.b=e},
cNd:function cNd(d,e){this.a=d
this.b=e},
cNc:function cNc(d,e,f){this.a=d
this.b=e
this.c=f},
cNa:function cNa(d,e,f){this.a=d
this.b=e
this.c=f},
cN9:function cN9(d){this.a=d},
cNb:function cNb(d,e){this.a=d
this.b=e},
SP:function SP(d,e,f){this.c=d
this.d=e
this.a=f},
aTx:function aTx(){this.c=this.a=this.d=null},
d3v:function d3v(d,e){this.a=d
this.b=e},
d3u:function d3u(){},
ahF:function ahF(d){this.a=d},
ahG:function ahG(){this.c=this.a=this.d=null},
bSb:function bSb(d,e){this.a=d
this.b=e},
bSf:function bSf(d,e){this.a=d
this.b=e},
bSe:function bSe(){},
bSg:function bSg(d){this.a=d},
bSd:function bSd(d,e){this.a=d
this.b=e},
bSc:function bSc(d,e,f){this.a=d
this.b=e
this.c=f},
K8:function K8(d,e){this.c=d
this.a=e},
ahE:function ahE(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bS3:function bS3(d){this.a=d},
bS4:function bS4(d){this.a=d},
bS7:function bS7(d){this.a=d},
bS6:function bS6(d,e){this.a=d
this.b=e},
bS8:function bS8(d){this.a=d},
bS5:function bS5(d,e){this.a=d
this.b=e},
bS9:function bS9(d){this.a=d},
aix:function aix(d,e,f){this.c=d
this.d=e
this.a=f},
aiy:function aiy(d,e){var _=this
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
c3X:function c3X(d){this.a=d},
c3Y:function c3Y(d){this.a=d},
c3Z:function c3Z(d){this.a=d},
c4_:function c4_(d){this.a=d},
c3U:function c3U(d,e,f){this.a=d
this.b=e
this.c=f},
c3V:function c3V(d,e){this.a=d
this.b=e},
c3W:function c3W(d,e){this.a=d
this.b=e},
c4a:function c4a(d){this.a=d},
c49:function c49(d,e){this.a=d
this.b=e},
c4b:function c4b(d){this.a=d},
c48:function c48(d,e){this.a=d
this.b=e},
c4c:function c4c(d){this.a=d},
c4d:function c4d(d){this.a=d},
c47:function c47(d,e){this.a=d
this.b=e},
c4e:function c4e(d){this.a=d},
c46:function c46(d,e){this.a=d
this.b=e},
c4f:function c4f(d){this.a=d},
c45:function c45(d,e){this.a=d
this.b=e},
c4g:function c4g(d){this.a=d},
c44:function c44(d,e){this.a=d
this.b=e},
c4h:function c4h(d,e){this.a=d
this.b=e},
c41:function c41(d,e){this.a=d
this.b=e},
c42:function c42(d,e){this.a=d
this.b=e},
c40:function c40(d,e,f){this.a=d
this.b=e
this.c=f},
c43:function c43(d,e){this.a=d
this.b=e},
arx:function arx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ary:function ary(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dkB:function dkB(d){this.a=d},
dkC:function dkC(d,e){this.a=d
this.b=e},
dkJ:function dkJ(d,e){this.a=d
this.b=e},
dkI:function dkI(d,e,f){this.a=d
this.b=e
this.c=f},
dkK:function dkK(d,e){this.a=d
this.b=e},
dkH:function dkH(d,e,f){this.a=d
this.b=e
this.c=f},
dkL:function dkL(d){this.a=d},
dkG:function dkG(d,e){this.a=d
this.b=e},
dkM:function dkM(d){this.a=d},
dkF:function dkF(d,e){this.a=d
this.b=e},
dkN:function dkN(d){this.a=d},
dkE:function dkE(d,e){this.a=d
this.b=e},
dkO:function dkO(d){this.a=d},
dkD:function dkD(d,e){this.a=d
this.b=e},
el9(d,e){return A.FH(d,!0,null,e)},
m4(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.aqI:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[116]
F=c[161]
E=c[144]
H=c[182]
I=c[124]
K=c[192]
L=c[168]
M=c[282]
N=c[152]
O=c[215]
B=a.updateHolder(c[14],B)
D=c[281]
B.Yj.prototype={
aM(){var x=this
return A.l(["width",x.a,"height",x.b,"brightness",A.FG(C.i.ag(x.c,1)),"contrast",A.FG(C.i.ag(x.d,1)),"sharpness",A.FG(C.i.ag(x.e,1))],y.N,y.K)}}
B.zx.prototype={
aM(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.l(["food_id",w,"grams",t,"source","food_db"],v,u):A.l(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gab0(){var x,w,v=this,u=v.a
if(u!=null)return u.ar6(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.KB.prototype={
N(){return"_Tab."+this.b}}
B.K1.prototype={
B(){return new B.atP(D.K4)}}
B.atP.prototype={
T(){var x=this
x.a5()
if(x.e==null&&x.f==null)x.QE()},
QE(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$QE=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.m4(o)
x=3
return A.h(t.aY0(),$async$QE)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dEd(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aYl(),$async$QE)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ae(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.l(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$QE,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aXj[x]
n.push(A.cO(A.aK(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dEh(v,w),v.d===w,!1,u))}q=A.b([new A.bt(K.wo,q,u,new A.e("wellness-limits",r)),C.w,new A.uN(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bt(C.P,p,u,D.c1z))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.at8(s,v.galg(),u)
break
case 1:n=new B.anq(u)
break
case 2:n=D.cvn
break
case 3:n=new B.aix(s,v.galg(),u)
break
case 4:n=new B.arx(s,v.galg(),new B.dEi(v),u)
break
default:n=u}q.push(new A.eM(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.B,D.c91,C.d,C.e,0,C.f)},
a4B(d){return this.bMK(d)},
bMK(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a4B=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m4(r).auF(d),$async$a4B)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pH(t)
if(s!=null){r=u.c
r.toString
A.ae(r,s)
v=!1
x=1
break}u.j(new B.dEe(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a4B,w)}}
B.at8.prototype={
B(){var x=new A.aB(Date.now(),0,!1)
return new B.at9(A.bc(A.ad(x),A.ac(x),A.al(x),0,0,0,0))},
WO(d){return this.d.$1(d)}}
B.at9.prototype={
T(){this.a5()
if(this.e==null)this.hH()},
hH(){var x=this.c
x.toString
this.j(new B.dyX(this,B.m4(x)))},
gaC2(){var x=new A.aB(Date.now(),0,!1),w=this.d,v=new A.aB(Date.now(),0,!1)
if(w.A(0,A.bc(A.ad(v),A.ac(v),A.al(v),0,0,0,0)))w=x
else{w=this.d
w=A.bc(A.ad(w),A.ac(w),A.al(w),12,0,0,0)}return w},
ZA(d){return this.bcy(d)},
bcy(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$ZA=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m4(r).aOB(d),$async$ZA)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pH(t)
A.ae(r,s==null?""+d+" ml su eklendi.":s)
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$ZA,w)},
zL(d){return this.bcg(d)},
bcf(){return this.zL(null)},
bcg(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$zL=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.m4(t)
t=v.c
t.toString
x=5
return A.h(A.bK(!0,new B.dyQ(v,d),t,y.y),$async$zL)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hH()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Vt(d.e),$async$zL)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$zL,w)},
os(){return this.bFf()},
bFf(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$os=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eG(null,null,!0,null,new B.dyV(),t,null,!0,!0,y.y),$async$os)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aRt(!0)
x=6
return A.h(u.a.WO(i),$async$os)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.aw2(t),$async$os)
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
o=B.m4(t)
x=8
return A.h(o.o4("meal",r,q),$async$os)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pH(n)
A.ae(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aYD(t,p),$async$os)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Vt(t),$async$os)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pH(m)
A.ae(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eG(null,null,!0,null,new B.dyW(j,k),t,null,!0,!0,y.y),$async$os)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.zL(k),$async$os)
case 17:x=14
break
case 15:x=18
return A.h(o.Vt(k.e),$async$os)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$os,w)},
Zx(){var x=0,w=A.q(y.H),v=this,u
var $async$Zx=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bK(!0,new B.dyP(v),u,y.y),$async$Zx)
case 2:if(e===!0&&v.c!=null)v.hH()
return A.o(null,w)}})
return A.p($async$Zx,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.aZ(q,q,L.r3,q,q,D.c_z,new B.dz2(r),q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aB(Date.now(),0,!1)
w=x.A(0,A.bc(A.ad(w),A.ac(w),A.al(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.l(["x",B.a3_(x)],y.N,y.X)):B.a3_(x)
x=A.c(x,D.c3U,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aB(Date.now(),0,!1)
t=y.p
w=A.af(A.b([o,new A.eL(1,C.b5,x,q),A.aZ(q,q,C.ct,q,q,D.cuL,v.A(0,A.bc(A.ad(u),A.ac(u),A.al(u),0,0,0,0))?q:new B.dz3(r),q,q,q,w,q)],t),C.v,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.cu(F.aY,D.cbm,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbce(),q)
o=A.j(d).e
o===$&&A.d()
o=A.cc(C.wR,D.ccT,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbFe(),q)
s=A.j(d).e
s===$&&A.d()
return A.y(A.b([w,C.p,A.a5(C.x,A.b([x,o,A.cc(D.aGi,D.bTg,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbbQ(),q)],t),C.z,q,8,8),C.G,new A.ev(r.e,new B.dz4(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gBV(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aMZ.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cmo(A.b9(d,C.b4,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b2E(m.c,m.d)
n=o.$5("energy",D.aCN,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.l(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.aa(m.e)
x=C.i.aa(m.f)
w=C.i.aa(m.r)
v=C.i.aa(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aED,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.ma(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.l(["x",B.ma(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aNx[u]
s=""+t
x.push(A.k2(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cmp(this,t),r,r))}l=o.$6$action("water",D.aFp,"Su",v+" ml",l,new A.G(C.ae,A.a5(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b2E(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.l(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.l(["x",B.ma(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.Ep,"Hareket",x,w),o.$5("variety",C.Q0,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.l(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b_D.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a1(x).i("cN<1>"),x=new A.cN(x,w),x=new A.aH(x,x.gH(0),w.i("aH<ai.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ai.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a3_(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.l(["meals",p,"x",C.i.aa(o)===C.i.aa(n)?B.ma(o)+" kcal":B.ma(o)+"\u2013"+B.ma(n)+" kcal"],v,u))}k.push(A.aL(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.F(A.b([p,A.a("{x} ml su",A.l(["x",B.ma(r.z)],v,u)),A.a("{activityMin} dk hareket",A.l(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.y(k,C.v,m,C.d,C.e,0,C.f),m,m,m,D.c92,C.A,m)}}
B.Ko.prototype={
B(){var x=$.H()
return new B.anp(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b_K)}}
B.anp.prototype={
gano(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.c2(x)<11)v="breakfast"
else{if(A.c2(x)<16)x="lunch"
else x=A.c2(x)<22?"dinner":"snack"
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
if(q)r=new B.zx(m,r,o<=0?C.yi:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zx(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cN7(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.H()
u.E$=0}t.P()},
U6(d){return this.boT(d)},
boT(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$U6=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.m4(s).aTZ(d),$async$U6)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cMV(u,t))
case 1:return A.o(v,w)}})
return A.p($async$U6,w)},
bcd(){var x,w,v,u=this,t=u.r.a.a,s=A.cA(A.ap(t,",","."))
t=u.w.a.a
x=A.cA(A.ap(t,",","."))
t=u.x.a.a
w=A.cA(A.ap(t,",","."))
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
return}u.j(new B.cMU(u,s,x,w))},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cMW(u))
t=u.c
t.toString
t=B.m4(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gano()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.auz(n?null:o.a,s,p,j,r,q,m),$async$mC)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cMX(u))
k=B.pH(l)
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
return A.p($async$mC,w)},
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cG(d,C.yi,new B.cN1()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.bB,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.w)
x=g.gano()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.elA(),u=new A.am(u,A.J(u).i("am<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bF(w,x,!0,v,D.bZ0,new B.cN2(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.w,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aK(C.fI,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.ckP,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbTp(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.ae,new A.bt(C.P,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.oW(g.Q,12),t=v.$ti,v=new A.aH(v,v.gH(0),t.i("aH<ai.E>")),r=y.O,t=t.i("ai.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.aa(q.e)+" g"
m=q.e
l=C.i.aa(m)
k=q.ar6(m).a
m=q.ar6(m).b
m=C.i.aa(k)===C.i.aa(m)?B.ma(k)+" kcal":B.ma(k)+"\u2013"+B.ma(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dSe(),A.a1(k).i("a9<1,k>")).F(0,", ")
w.push(A.aL(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cN3(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,M.R5,f))}x.push(new A.aC(f,180,A.by(w,f,f,f,f,f,!1,!1),f))
x.push(C.bN)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.G(new A.az(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dI(d,0,y.G),v=J.P(w.a),w=w.b,t=new A.dy(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aG(A.c7())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gab0().a
m=i.gab0().b
n=C.i.aa(n)===C.i.aa(m)?B.ma(n)+" kcal":B.ma(n)+"\u2013"+B.ma(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eV(f,!1,f,D.aJh,f,!1,f,C.h.p(C.i.aa(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cN4(p,g),f,f,f,f,f,C.o,C.q,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.cD():k).e
k===$&&A.d()
x.push(new A.G(C.ae,A.af(A.b([new A.e_(1,C.aH,n,f),new A.aC(90,f,m,f),A.aZ(f,f,C.ck,f,f,new A.e("meal-item-remove-"+l,r),new B.cN5(p,g),f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.v,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.w)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aC(200,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.crn,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.b8("grams",g.r,"gram"),new A.b8("min",g.w,"en az kcal"),new A.b8("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aC(110,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),o.b,f,f,f,f,f,2,new A.bS(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a4(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c2J,f,f,g.gbcc(),f,f))
x.push(A.hY(A.b([v,A.a5(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.c4l,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c2t,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f))
a1.push(A.aq(A.by(x,f,f,f,f,f,!1,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.l(["x",B.b2E(a0.a,a0.b)],u,y.X)),D.clC,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a4(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cN6(a4),f,f)
d=g.at
x=d?f:g.gU7()
a1.push(A.af(A.b([a2,C.aa,A.aD(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cgD,f,f,f,x,f,f)],a3),C.v,f,C.dt,C.e,0,f))
return A.ww(f,f,new A.bO(D.amY,new A.G(C.r,A.y(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.c6H,C.fT,f,f,f)}}
B.anq.prototype={
B(){return new B.anr()}}
B.anr.prototype={
T(){this.a5()
if(this.d==null)this.hH()},
hH(){this.j(new B.cN8(this,new A.aB(Date.now(),0,!1)))},
pZ(d){return this.blq(d)},
blq(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pZ=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.dc(p,null,"meal-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pZ)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.m4(p).aSw(d),$async$pZ)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pH(q)
A.ae(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$pZ,w)},
n(d){var x=A.x(d)
return new A.ev(this.d,new B.cNd(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gBV(),null,y.P)}}
B.SP.prototype={
B(){return new B.aTx()}}
B.aTx.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=B.m4(x).aXP(w.a.c)}},
n(d){var x=A.x(d),w=A.bd(10),v=this.a.d
return A.nV(w,new A.aC(v,v*1.25,A.bU(new B.d3v(this,x.ax),this.d,y.v),null),C.aG)}}
B.ahF.prototype={
B(){return new B.ahG()}}
B.ahG.prototype={
T(){this.a5()
if(this.d==null)this.hH()},
hH(){this.j(new B.bSb(this,new A.aB(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.cu(F.aY,D.bT6,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bSf(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a5(C.x,A.b([r,A.kn(A.cx(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.a9,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.w,new A.ev(u.d,new B.bSg(u),t,u.gBV(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.K8.prototype={
B(){var x=$.H()
return new B.ahE(new A.L(new A.aj("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.ahE.prototype={
q(){var x=this,w=x.f,v=w.G$=$.H()
w.E$=0
w=x.r
w.G$=v
w.E$=0
w=x.w
w.G$=v
w.E$=0
x.P()},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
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
break}u.j(new B.bS3(u))
t=u.c
t.toString
t=B.m4(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.auq(A.cA(A.ap(p,",",".")),m,q,r,s,l),$async$mC)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bS4(u))
n=B.pH(o)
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
return A.p($async$mC,w)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.j(d).e
n===$&&A.d()
n=A.c(A.i(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.ejp(),t=new A.am(t,A.J(t).i("am<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bF(w,x,!0,u,D.cke,new B.bS7(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.ejo(),q=new A.am(q,A.J(q).i("am<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bF(w,x,!0,v,D.bRn,new B.bS8(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c2v,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.cpg,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c4T,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)],s),C.v,o,C.d,C.H,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a4(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bS9(d),o,o)
x=p.x?o:p.gU7()
w=A.j(d).e
w===$&&A.d()
return A.bG(A.b([v,A.aD(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.u,o,o,D.ca9,o,o,o,x,o,o)],s),new A.aC(420,o,t,o),o,D.bQI,!0,n)}}
B.aix.prototype={
B(){return new B.aiy(A.aM(y.N),D.b_J)},
WO(d){return this.d.$1(d)}}
B.aiy.prototype={
gaO_(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a5()
if(x.d==null&&x.gaO_())x.hH()},
hH(){return this.j(new B.c3X(this))},
BW(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$BW=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.aw2(j),$async$BW)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c3Y(u))
j=u.c
j.toString
p=B.m4(j)
x=4
return A.h(p.o4("body",s,r),$async$BW)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c3Z(u))
j=u.c
j.toString
n=B.pH(o)
A.ae(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aOp(u.x,u.y,u.z,j,m,q,new A.aB(n,0,!1)),$async$BW)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Vt(j),$async$BW)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c4_(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b5(k)
A.ae(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.l(["x",n.F(k," ")],y.N,y.X)))}else{j.toString
n=B.pH(l)
A.ae(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hH()
case 1:return A.o(v,w)}})
return A.p($async$BW,w)},
a6n(d){return this.biQ(d)},
biQ(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a6n=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.P(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.m4(t).aQZ(p[1].a,p[0].a),$async$a6n)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c3U(s,u,p))}else{p=B.pH(q)
A.ae(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a6n,w)},
pZ(d){return this.bln(d)},
bln(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pZ=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.dc(p,null,"body-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pZ)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.m4(p).aSu(d),$async$pZ)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pH(q)
A.ae(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c3V(u,d))
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$pZ,w)},
a6o(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.am(f,A.J(f).i("am<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aC(190,u,A.bF(t,g,!0,s,new A.e(d,y.O),new B.c3W(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaO_()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fl(C.A,m,m,D.coe,new B.c4a(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c4b(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fl(C.A,m,m,D.c2z,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.l(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c4c(n):m
t=A.j(d).e
t===$&&A.d()
return A.y(A.b([new A.bt(C.qT,x,m,m),C.w,w,v,A.aD(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.u,m,m,D.bXe,m,m,m,u,m,m)],y.p),C.m,D.cmh,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a6o("body-pose","Poz",B.eOD(),n.w,new B.c4d(n))
t=n.a6o("body-distance","Kamera mesafesi",B.eOX(),n.x,new B.c4e(n))
s=n.a6o("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eOY(),n.y,new B.c4f(n))
r=n.a6o("body-lighting",A.a("I\u015f\u0131k",m),B.eS0(),n.z,new B.c4g(n))
q=n.at
p=q?m:n.gbTq()
o=y.p
return A.y(A.b([new A.bt(C.qT,x,m,new A.e("body-limits",y.O)),C.w,w,C.I,v,C.p,A.a5(C.x,A.b([u,t,s,r,A.cu(D.aH8,D.bZV,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a9k,m,8,12),C.G,new A.ev(n.d,new B.c4h(n,k),m,n.gBV(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.arx.prototype={
B(){return new B.ary()},
WO(d){return this.d.$1(d)},
c4D(){return this.e.$0()}}
B.ary.prototype={
gjl(){var x=this.d
return x===$?this.d=this.a.c:x},
ganm(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.L(new A.aj(x,C.D,C.C),$.H())}return w},
gann(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ag(x,1)
if(x==null)x=""
w=$.H()
v.f!==$&&A.aA()
u=v.f=new A.L(new A.aj(x,C.D,C.C),w)}return u},
q(){var x=this.ganm(),w=$.H()
x.G$=w
x.E$=0
x=this.gann()
x.G$=w
x.E$=0
this.P()},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.ganm()
r=A.b3(C.b.t(s.a.a),null)
q=C.b.t(u.gann().a.a)
p=A.cA(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ae(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjl().bYH(new B.dkB(r),new B.dkC(u,p))
x=3
return A.h(u.a.WO(t),$async$mC)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
A.ae(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mC,w)},
P0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$P0=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.dc(o,null,"wellness-delete-all-confirm",A.i(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$P0)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.m4(o).aSs(),$async$P0)
case 4:q=e
if(u.c==null){x=1
break}p=B.pH(q)
o=u.c
o.toString
t=p==null
A.ae(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.c4D()
case 1:return A.o(v,w)}})
return A.p($async$P0,w)},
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
t.push(A.ex(f,new A.e("pref-allergen-"+p,r),o,new B.dkJ(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b4O[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.ex(f,new A.e("pref-diet-"+m,r),l,new B.dkK(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.z,f,6,6)
o=g.ganm()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cpT,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)
o=g.gjl()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aC(320,f,l,f),C.G,A.fl(C.A,f,f,D.cst,new B.dkL(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjl().e){d=g.gann()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.aw,new A.aC(320,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c0X,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f),f))}d=g.gjl()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cT(C.A,f,D.cno,new B.dkM(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjl()
v=g.gjl().e?new B.dkN(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cT(C.A,f,D.cf2,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjl()
v=A.b([],y.t)
for(s=y.S,r=A.bT([30,90,180,365,g.gjl().w],s),r=A.e4(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.l(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.af(A.b([d,I.fm(f,!1,!1,v,D.c3M,new B.dkO(g),t.w,s)],u),C.v,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.aD(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cqM,f,f,f,g.gU7(),f,f))
o.push(C.bw)
o.push(C.bN)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.I)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.v5(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.cc(D.aGa,D.c2U,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gblv(),x))
return A.y(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","Ko(v)","K8(v)","A<C>(AH)","A<~>(E)","A<~>({photo:HK?})","A<~>(k)"])
B.dEd.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pH(x)},
$S:0}
B.dEh.prototype={
$1(d){var x=this.a
return x.j(new B.dEg(x,this.b))},
$S:2}
B.dEg.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dEi.prototype={
$0(){var x=this.a
x.j(new B.dEf(x))},
$S:0}
B.dEf.prototype={
$0(){var x=this.a
x.e=C.a9i
x.d=D.K4;++x.w},
$S:0}
B.dEe.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dyX.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.awu(w.d.au(-5184e8),w.d)
x=w.d
w.f=v.b03(x,x.au(864e8))},
$S:0}
B.dyQ.prototype={
$1(d){return new B.Ko(this.a.gaC2(),null,this.b,null)},
$S:z+2}
B.dyV.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a4(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dyT(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bG(A.b([w,A.aD(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.u,u,u,D.cpo,u,u,u,new B.dyU(d),u,u)],y.p),new A.aC(520,u,x,u),u,u,!0,t)},
$S:40}
B.dyT.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dyU.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dyW.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.nV(A.bd(12),A.bj_(x.b,r,C.d7,!1,180,r,r),C.aG),C.w,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.G(C.bO,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.aa(w.c)
w=C.i.ag(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.l(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cr(A.y(u,C.m,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.Z)
x=A.j(d).e
x===$&&A.d()
x=A.a4(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dyR(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.bG(A.b([x,A.aD(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.u,r,r,D.bVv,r,r,r,new B.dyS(d),r,r)],v),u,r,D.cn2,!1,q)},
$S:40}
B.dyR.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dyS.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dyP.prototype={
$1(d){return new B.K8(this.a.gaC2(),null)},
$S:z+3}
B.dz2.prototype={
$0(){var x=this.a
x.d=x.d.au(-864e8)
x.hH()},
$S:0}
B.dz3.prototype={
$0(){var x=this.a
x.d=x.d.au(864e8)
x.hH()},
$S:0}
B.dz4.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a7g(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaK(u),s=this.a,r=y.p,q=A.b([new B.aMZ(t,s.a.c.c,s.gbcx(),v)],r),p=e.b
if(C.c.a8(p,new B.dyZ(s))){x=A.a1(p)
w=x.i("eT<1,k>")
C.c.v(q,A.b([C.w,new A.bt(N.i7,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.l(["x",A.ek(new A.eT(new A.a6(p,new B.dz_(s),x.i("a6<1>")),new B.dz0(),w),w.i("ab.E")).F(0,", ")],y.N,y.X)),v,D.c7S)],r))}q.push(C.w)
q.push(new A.ev(s.f,new B.dz1(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.I)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.l(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b_D(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.B,v,C.d,C.e,0,C.f)},
$S:1952}
B.dyZ.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:622}
B.dz_.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:622}
B.dz0.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1954}
B.dz1.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b5(e)
if(q.gab(e))q=C.a1
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.a9s(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.c2(s)),2,"0")+":"+C.b.S(C.h.p(A.cE(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dyY(v,d,u),r,!1))}q=A.a5(C.x,x,C.z,r,6,6)}return q},
$S:1955}
B.dyY.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m4(s).aSC(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pH(r)
A.ae(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hH()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cmo.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.af(A.b([A.aK(e,w.ax.b,x,x,18),C.aa,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.v,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.I,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aC(this.a,x,A.aS(new A.G(C.K,A.y(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1956}
B.cmp.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cN7.prototype={
$1(d){return this.a.U6("")},
$S:7}
B.cMV.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pH(x)},
$S:0}
B.cMU.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.ez6(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bE(C.aC)},
$S:0}
B.cMW.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cMX.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cN1.prototype={
$2(d,e){return new A.B(d.a+e.gab0().a,d.b+e.gab0().b)},
$S:1957}
B.cN2.prototype={
$1(d){var x=this.a
return x.j(new B.cN0(x,d))},
$S:4}
B.cN0.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gano():w},
$S:0}
B.cN3.prototype={
$0(){var x=this.a
return x.j(new B.cN_(x,this.b))},
$S:0}
B.cN_.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zx(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cN4.prototype={
$1(d){var x=A.cA(d)
if(x==null||x<=0)return
this.b.j(new B.cMZ(this.a,x))},
$S:3}
B.cMZ.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cN5.prototype={
$0(){var x=this.b
return x.j(new B.cMY(this.a,x))},
$S:0}
B.cMY.prototype={
$0(){return C.c.fk(this.b.z,this.a.b)},
$S:0}
B.cN6.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.cN8.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m4(v).aWD(A.bc(A.ad(x),A.ac(x),A.al(x),0,0,0,0).au(-5184e8),A.bc(A.ad(x),A.ac(x),A.al(x),0,0,0,0).au(864e8))},
$S:0}
B.cNd.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bt(C.P,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.cNc(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1958}
B.cNc.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.awW,new B.SP(l,72,q),q))
l=d.c
x=B.elA().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a3_(x)+" "+B.ehU(x)+" \xb7 "+B.b2E(d.gc2Z(),d.gc2Y()),q,q,q,q,q,w.x,q,q,q),C.I],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.aa(u.c)
s=u.d
r=u.e
s=C.i.aa(s)===C.i.aa(r)?B.ma(s)+" kcal":B.ma(s)+"\u2013"+B.ma(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.aq(A.y(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.aZ(q,q,H.eE,q,q,new A.e("meal-edit-"+p,o),new B.cNa(x,n,d),q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.aZ(q,q,E.dN,q,q,new A.e("meal-delete-"+p,o),new B.cNb(x,d),q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.G(C.ac,A.af(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aw,q)},
$S:1959}
B.cNa.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bK(!0,new B.cN9(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cN9.prototype={
$1(d){var x=this.a
return new B.Ko(x.b,x,null,null)},
$S:z+2}
B.cNb.prototype={
$0(){return this.a.pZ(this.b)},
$S:0}
B.d3v.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.qj(u.a,v,C.i.aa(this.a.a.d*A.b9(d,C.dE,y.w).w.b),new B.d3u(),C.d7,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.wq(v,w==null?x.k2:w,!0)
break A}x=C.j4
break A}return x},
$S:1960}
B.d3u.prototype={
$3(d,e,f){return C.j4},
$S:108}
B.bSb.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m4(v).aOm(A.bc(A.ad(x),A.ac(x),A.al(x),0,0,0,0).au(-11232e8),A.bc(A.ad(x),A.ac(x),A.al(x),0,0,0,0).au(864e8))},
$S:0}
B.bSf.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bK(!0,new B.bSe(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bSe.prototype={
$1(d){return new B.K8(new A.aB(Date.now(),0,!1),null)},
$S:z+3}
B.bSg.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bt(C.P,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.bSd(this.a,d),y.T)],y.p),C.v,null,C.d,C.e,0,C.f)
return x},
$S:1961}
B.bSd.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.ejp().h(0,r)
r=q==null?r:q
q=d.d
x=B.ejo().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.l(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a3_(r)+" "+B.ehU(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ag(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.l(["x",B.ma(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.l(["x",B.b2E(d.w,d.x)],x,w)))
r=A.c(C.c.F(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aS(A.aL(!1,u,u,u,!0,u,u,u,!0,u,u,D.aGz,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.aZ(u,u,E.dN,u,u,new A.e("activity-delete-"+t,s),new B.bSc(this.a,x,d),u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aw,u)},
$S:1962}
B.bSc.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m4(s).aSr(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pH(r)
A.ae(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hH()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bS3.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bS4.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bS7.prototype={
$1(d){var x=this.a
return x.j(new B.bS6(x,d))},
$S:4}
B.bS6.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bS8.prototype={
$1(d){var x=this.a
return x.j(new B.bS5(x,d))},
$S:4}
B.bS5.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bS9.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.c3X.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.m4(w).aPK()},
$S:0}
B.c3Y.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c3Z.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c4_.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c3U.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a1(x).i("cN<1>")
x=A.a0(new A.cN(x,w),w.i("ai.E"))
v.r=x},
$S:0}
B.c3V.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c3W.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c4a.prototype={
$1(d){var x=this.a
return x.j(new B.c49(x,d))},
$S:17}
B.c49.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c4b.prototype={
$1(d){var x=this.a
return x.j(new B.c48(x,d))},
$S:17}
B.c48.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c4c.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.WO(t.c.aRy(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c4d.prototype={
$1(d){var x=this.a
return x.j(new B.c47(x,d))},
$S:3}
B.c47.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c4e.prototype={
$1(d){var x=this.a
return x.j(new B.c46(x,d))},
$S:3}
B.c46.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c4f.prototype={
$1(d){var x=this.a
return x.j(new B.c45(x,d))},
$S:3}
B.c45.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c4g.prototype={
$1(d){var x=this.a
return x.j(new B.c44(x,d))},
$S:3}
B.c44.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c4h.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b5(a3)
if(a1.gab(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bt(C.P,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.aq(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.l(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c41(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.af(A.b([t,A.e9(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cq0,s)],d),C.v,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.SP(o.c,184,e),C.a_,A.c(B.a3_(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.l(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.l(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.l(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.U(q)
k=k==null?e:k.f
k=(k==null?$.cD():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.U(q)
i=i==null?e:i.f
i=(i==null?$.cD():i).e
i===$&&A.d()
m.push(A.af(A.b([new A.Mr(l,new B.c42(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a9o,new A.e("body-select-"+n,t)),k,C.hx,A.aZ(e,e,E.dN,e,e,new A.e("body-delete-"+n,t),new B.c43(x,o),e,e,e,A.i(i,"wellness.sil",e),e)],d),C.v,e,C.d,C.e,0,e))
r.push(new A.aC(200,e,new A.bC(e,e,e,e,C.A,new A.G(C.fC,A.y(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a5(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghg(),e,e,e,e,e,x.w,e,e,e),C.I,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.l(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.G(C.bB,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.bB,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.w)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.SP(g.c,160,e),A.c(B.a3_(g.b),e,e,e,e,e,e,e,e,e)],d),C.v,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.z,e,0,12))
x.push(C.w)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.aS(new A.G(C.K,A.y(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c3Q,C.A,e)],d))}return A.y(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1963}
B.c41.prototype={
$0(){return this.a.a6n(this.b)},
$S:0}
B.c42.prototype={
$1(d){var x=this.a
return x.j(new B.c40(x,d,this.b))},
$S:17}
B.c40.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c43.prototype={
$0(){return this.a.pZ(this.b)},
$S:0}
B.dkB.prototype={
$0(){return this.a},
$S:1964}
B.dkC.prototype={
$0(){return this.a.gjl().e?this.b:null},
$S:346}
B.dkJ.prototype={
$1(d){var x=this.a
return x.j(new B.dkI(x,d,this.b))},
$S:2}
B.dkI.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a0(q.gjl().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bXq(x)},
$S:0}
B.dkK.prototype={
$1(d){var x=this.a
return x.j(new B.dkH(x,d,this.b))},
$S:2}
B.dkH.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a0(q.gjl().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bXx(x)},
$S:0}
B.dkL.prototype={
$1(d){var x=this.a
return x.j(new B.dkG(x,d))},
$S:17}
B.dkG.prototype={
$0(){var x=this.a,w=x.gjl(),v=this.b===!0
return x.d=w.aRy(v,v&&null)},
$S:0}
B.dkM.prototype={
$1(d){var x=this.a
return x.j(new B.dkF(x,d))},
$S:2}
B.dkF.prototype={
$0(){var x=this.a
return x.d=x.gjl().aRt(this.b)},
$S:0}
B.dkN.prototype={
$1(d){var x=this.a
return x.j(new B.dkE(x,d))},
$S:2}
B.dkE.prototype={
$0(){var x=this.a
return x.d=x.gjl().bXt(this.b)},
$S:0}
B.dkO.prototype={
$1(d){var x=this.a
return x.j(new B.dkD(x,d))},
$S:51}
B.dkD.prototype={
$0(){var x=this.a
return x.d=x.gjl().bY8(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.atP.prototype,"galg","a4B",4)
var u
w(u=B.at9.prototype,"gBV","hH",1)
x(u,"gbcx","ZA",5)
v(u,"gbce",0,0,null,["$1$photo","$0"],["zL","bcf"],6,0,0)
w(u,"gbFe","os",0)
w(u,"gbbQ","Zx",0)
x(u=B.anp.prototype,"gbTp","U6",7)
w(u,"gbcc","bcd",1)
w(u,"gU7","mC",0)
w(B.anr.prototype,"gBV","hH",1)
w(B.ahG.prototype,"gBV","hH",1)
w(B.ahE.prototype,"gU7","mC",0)
w(u=B.aiy.prototype,"gBV","hH",1)
w(u,"gbTq","BW",0)
w(u=B.ary.prototype,"gU7","mC",0)
w(u,"gblv","P0",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Yj,B.zx])
w(B.KB,A.iH)
x(A.D,[B.K1,B.at8,B.Ko,B.anq,B.SP,B.ahF,B.K8,B.aix,B.arx])
x(A.F,[B.atP,B.at9,B.anp,B.anr,B.aTx,B.ahG,B.ahE,B.aiy,B.ary])
x(A.dq,[B.dEd,B.dEg,B.dEi,B.dEf,B.dEe,B.dyX,B.dyT,B.dyU,B.dyR,B.dyS,B.dz2,B.dz3,B.dyY,B.cmp,B.cMV,B.cMU,B.cMW,B.cMX,B.cN0,B.cN3,B.cN_,B.cMZ,B.cN5,B.cMY,B.cN6,B.cN8,B.cNa,B.cNb,B.bSb,B.bSf,B.bSc,B.bS3,B.bS4,B.bS6,B.bS5,B.bS9,B.c3X,B.c3Y,B.c3Z,B.c4_,B.c3U,B.c3V,B.c49,B.c48,B.c4c,B.c47,B.c46,B.c45,B.c44,B.c41,B.c40,B.c43,B.dkB,B.dkC,B.dkI,B.dkH,B.dkG,B.dkF,B.dkE,B.dkD])
x(A.d1,[B.dEh,B.dyQ,B.dyV,B.dyW,B.dyP,B.dyZ,B.dz_,B.dz0,B.cmo,B.cN7,B.cN2,B.cN4,B.cNc,B.cN9,B.d3u,B.bSe,B.bSd,B.bS7,B.bS8,B.c3W,B.c4a,B.c4b,B.c4d,B.c4e,B.c4f,B.c4g,B.c42,B.dkJ,B.dkK,B.dkL,B.dkM,B.dkN,B.dkO])
x(A.ei,[B.dz4,B.dz1,B.cN1,B.cNd,B.d3v,B.bSg,B.c4h])
x(A.O,[B.aMZ,B.b_D])})()
A.cU(b.typeUniverse,JSON.parse('{"at8":{"D":[],"r":[]},"Ko":{"D":[],"r":[]},"anq":{"D":[],"r":[]},"SP":{"D":[],"r":[]},"ahF":{"D":[],"r":[]},"K8":{"D":[],"r":[]},"aix":{"D":[],"r":[]},"arx":{"D":[],"r":[]},"K1":{"D":[],"r":[]},"atP":{"F":["K1"]},"at9":{"F":["at8"]},"aMZ":{"O":[],"r":[]},"b_D":{"O":[],"r":[]},"anp":{"F":["Ko"]},"anr":{"F":["anq"]},"aTx":{"F":["SP"]},"ahG":{"F":["ahF"]},"ahE":{"F":["K8"]},"aiy":{"F":["aix"]},"ary":{"F":["arx"]}}'))
var y=(function rtii(){var x=A.T
return{T:x("pS"),f:x("jJ"),r:x("ay<k>"),c:x("ay<E>"),W:x("z<wh>"),I:x("z<ay<k>>"),t:x("z<ay<E>>"),n:x("z<zx>"),s:x("z<k>"),p:x("z<r>"),G:x("zx"),z:x("tc"),w:x("ht"),K:x("R"),k:x("ev<u<pS>>"),V:x("ev<u<wh>>"),P:x("ev<u<tc>>"),l:x("ev<u<AG>>"),m:x("ev<EO>"),v:x("V<k>"),N:x("k"),O:x("e<k>"),o:x("ahn"),y:x("C"),A:x("@"),S:x("E"),X:x("R?"),E:x("Yj?"),U:x("+(m3,k,Yj)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.amY=new A.aU(0,1/0,0,820)
D.awW=new A.az(0,0,12,0)
D.aCN=new A.U(61818,"MaterialIcons",!1)
D.Ep=new A.U(63165,"MaterialIcons",!1)
D.aED=new A.U(983193,"MaterialIcons",!1)
D.aFp=new A.U(984725,"MaterialIcons",!1)
D.aCo=new A.U(61352,"MaterialIcons",!1)
D.aGa=new A.aI(D.aCo,null,null,null,null)
D.aE4=new A.U(63160,"MaterialIcons",!1)
D.aGi=new A.aI(D.aE4,null,null,null,null)
D.aGz=new A.aI(D.Ep,null,null,null,null)
D.aF5=new A.U(983659,"MaterialIcons",!1)
D.aH8=new A.aI(D.aF5,null,null,null,null)
D.aJh=new A.bS(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aNx=x([200,500],A.T("z<E>"))
D.aDv=new A.U(62541,"MaterialIcons",!1)
D.K4=new B.KB("Bug\xfcn",D.aDv,0,"today")
D.cyL=new B.KB("\xd6\u011f\xfcnler",C.i0,1,"meals")
D.cyJ=new B.KB("Hareket",D.Ep,2,"activity")
D.cyI=new B.KB("V\xfccut foto\u011fraflar\u0131",C.Ea,3,"body")
D.cyK=new B.KB("Ayarlar",C.wJ,4,"settings")
D.aXj=x([D.K4,D.cyL,D.cyJ,D.cyI,D.cyK],A.T("z<KB>"))
D.b_J=x([],y.W)
D.b_K=x([],A.T("z<H4>"))
D.b4O=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bQI=new A.e("activity-editor",y.O)
D.bRn=new A.e("act-intensity",y.O)
D.bT6=new A.e("activity-add",y.O)
D.bTg=new A.e("wellness-add-activity",y.O)
D.bVv=new A.e("meal-photo-continue",y.O)
D.bXe=new A.e("body-consent-save",y.O)
D.bZ0=new A.e("meal-type",y.O)
D.bZV=new A.e("body-upload",y.O)
D.c_z=new A.e("wellness-prev-day",y.O)
D.c0X=new A.e("pref-weight",y.O)
D.c1z=new A.e("wellness-error",y.O)
D.c2t=new A.e("meal-note",y.O)
D.c2v=new A.e("act-duration",y.O)
D.c2z=new A.e("body-consent",y.O)
D.c2J=new A.e("meal-manual-add",y.O)
D.c2U=new A.e("wellness-delete-all",y.O)
D.c3M=new A.e("pref-retention",y.O)
D.c3Q=new A.e("body-compare-result",y.O)
D.c3U=new A.e("wellness-day",y.O)
D.c4l=new A.e("meal-manual",y.O)
D.c4T=new A.e("act-steps",y.O)
D.c6H=new A.e("meal-editor",y.O)
D.c7S=new A.e("wellness-allergen-warnings",y.O)
D.c91=new A.e("wellness-view",y.O)
D.c92=new A.e("wellness-week",y.O)
D.ca9=new A.e("act-save",y.O)
D.cbm=new A.e("wellness-add-meal",y.O)
D.ccT=new A.e("wellness-photo-meal",y.O)
D.cf2=new A.e("pref-body-consent",y.O)
D.cgD=new A.e("meal-save",y.O)
D.cke=new A.e("act-kind",y.O)
D.ckP=new A.e("meal-food-search",y.O)
D.clC=new A.e("meal-preview",y.O)
D.cmh=new A.e("body-gate",y.O)
D.cn2=new A.e("meal-photo-result",y.O)
D.cno=new A.e("pref-photo-consent",y.O)
D.coe=new A.e("body-adult",y.O)
D.cpg=new A.e("act-distance",y.O)
D.cpo=new A.e("photo-consent-grant",y.O)
D.cpT=new A.e("pref-water",y.O)
D.cq0=new A.e("body-compare",y.O)
D.cqM=new A.e("pref-save",y.O)
D.crn=new A.e("meal-manual-name",y.O)
D.cst=new A.e("pref-adult",y.O)
D.cuL=new A.e("wellness-next-day",y.O)
D.cvn=new B.ahF(null)})()};
(a=>{a["SyrTM/RO2MEgZWd46vwEUtNfeWA="]=a.current})($__dart_deferred_initializers__);