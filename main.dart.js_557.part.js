((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
evt(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.WX(a2,a1,0,0,0)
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
return new B.WX(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
Od(d){return B.evu(d)},
evu(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Od=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.egD(d,null),$async$Od)
case 8:x=7
return A.h(f.jT(),$async$Od)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.p3(r))
x=10
return A.h(B.egD(d,p),$async$Od)
case 10:x=9
return A.h(f.jT(),$async$Od)
case 9:o=f
x=11
return A.h(o.b.rm(C.FN),$async$Od)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.evt(J.th(C.cR.ge6(n)),m,l,q,r)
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
return A.p($async$Od,w)},
WX:function WX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eNs(){var x=null,w=y.N
return A.k(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
eeV(){var x=null,w=y.N
return A.k(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
eIx(){var x=y.N
return A.k(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eJP(){var x=y.N
return A.k(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eK7(){var x=y.N
return A.k(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eK8(){var x=y.N
return A.k(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eN7(){var x=y.N
return A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
j5(d){var x,w,v,u=C.h.m(C.i.ac(d)),t=new A.dZ("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a8(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.m(0)},
e0Y(d,e){return C.i.ac(d)===C.i.ac(e)?B.j5(d)+" kcal":B.j5(d)+"\u2013"+B.j5(e)+" kcal"},
eum(d,e,f,g){return new B.yq(null,null,null,g,d,f,e)},
yq:function yq(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
oY(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.as){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b1){x=A.a("Oturum a\xe7man\u0131z gerekiyor.",null)
break A}if(d instanceof A.a3){w=d.a
x=w
break A}}return x},
iv(d,e){var x=null,w=A.dp(d)
return w==null?x:w.ab(A.aS(x,x,x,x,x,C.j,x,A.c(e,x,x,x,x,x,x,x,x,x),x,C.H,x,x,x,x,x,x,x,x,x,x))},
a1s(d){var x=null
return""+A.ae(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.a7(d)-1]},
aup(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$aup=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.Ks("image/png,image/jpeg,image/webp"),$async$aup)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.IM.l(0,u)){u=A.j(d).e
u===$&&A.d()
B.iv(d,A.i(u,"wellness.yalnizcaJpegPngVeya",null))
v=null
x=1
break}t=r.c
if(t.length>5242880){u=A.j(d).e
u===$&&A.d()
B.iv(d,A.i(u,"wellness.fotografEnFazla5",null))
v=null
x=1
break}x=4
return A.h(B.Od(t),$async$aup)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.j(d).e
u===$&&A.d()
B.iv(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.bh(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$aup,w)},
eAu(){return new B.Jb(null)},
JK:function JK(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Jb:function Jb(d){this.a=d},
asf:function asf(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dBf:function dBf(d,e){this.a=d
this.b=e},
dBj:function dBj(d,e){this.a=d
this.b=e},
dBi:function dBi(d,e){this.a=d
this.b=e},
dBk:function dBk(d){this.a=d},
dBh:function dBh(d){this.a=d},
dBg:function dBg(d,e){this.a=d
this.b=e},
arz:function arz(d,e,f){this.c=d
this.d=e
this.a=f},
arA:function arA(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dw_:function dw_(d,e){this.a=d
this.b=e},
dvT:function dvT(d,e){this.a=d
this.b=e},
dvY:function dvY(){},
dvW:function dvW(d){this.a=d},
dvX:function dvX(d){this.a=d},
dvZ:function dvZ(d,e){this.a=d
this.b=e},
dvU:function dvU(d){this.a=d},
dvV:function dvV(d){this.a=d},
dvS:function dvS(d){this.a=d},
dw5:function dw5(d){this.a=d},
dw6:function dw6(d){this.a=d},
dw7:function dw7(d,e){this.a=d
this.b=e},
dw1:function dw1(d){this.a=d},
dw2:function dw2(d){this.a=d},
dw3:function dw3(){},
dw4:function dw4(d){this.a=d},
dw0:function dw0(d,e,f){this.a=d
this.b=e
this.c=f},
aQn:function aQn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cmY:function cmY(d,e){this.a=d
this.b=e},
cmZ:function cmZ(d,e){this.a=d
this.b=e},
b2U:function b2U(d,e){this.c=d
this.a=e},
Jx:function Jx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alZ:function alZ(d,e,f,g,h,i,j,k){var _=this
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
cM2:function cM2(d){this.a=d},
cLQ:function cLQ(d,e){this.a=d
this.b=e},
cLP:function cLP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cLR:function cLR(d){this.a=d},
cLS:function cLS(d){this.a=d},
cLX:function cLX(){},
cLY:function cLY(d){this.a=d},
cLW:function cLW(d,e){this.a=d
this.b=e},
cLZ:function cLZ(d,e){this.a=d
this.b=e},
cLV:function cLV(d,e){this.a=d
this.b=e},
cM_:function cM_(d,e){this.a=d
this.b=e},
cLU:function cLU(d,e){this.a=d
this.b=e},
cM0:function cM0(d,e){this.a=d
this.b=e},
cLT:function cLT(d,e){this.a=d
this.b=e},
cM1:function cM1(d){this.a=d},
am_:function am_(d){this.a=d},
am0:function am0(){this.c=this.a=this.d=null},
cM6:function cM6(d,e){this.a=d
this.b=e},
cM5:function cM5(d){this.a=d},
cM3:function cM3(d){this.a=d},
cM4:function cM4(d){this.a=d},
cMa:function cMa(d,e){this.a=d
this.b=e},
cM8:function cM8(d,e,f){this.a=d
this.b=e
this.c=f},
cM7:function cM7(d){this.a=d},
cM9:function cM9(d,e){this.a=d
this.b=e},
RN:function RN(d,e,f){this.c=d
this.d=e
this.a=f},
aWY:function aWY(){this.c=this.a=this.d=null},
d1G:function d1G(d,e){this.a=d
this.b=e},
d1F:function d1F(){},
agl:function agl(d){this.a=d},
agm:function agm(){this.c=this.a=this.d=null},
bTZ:function bTZ(d,e){this.a=d
this.b=e},
bU1:function bU1(d,e){this.a=d
this.b=e},
bU0:function bU0(){},
bU2:function bU2(d){this.a=d},
bU_:function bU_(d,e,f){this.a=d
this.b=e
this.c=f},
Ji:function Ji(d,e){this.c=d
this.a=e},
agk:function agk(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bTR:function bTR(d){this.a=d},
bTS:function bTS(d){this.a=d},
bTV:function bTV(d){this.a=d},
bTU:function bTU(d,e){this.a=d
this.b=e},
bTW:function bTW(d){this.a=d},
bTT:function bTT(d,e){this.a=d
this.b=e},
bTX:function bTX(d){this.a=d},
ahd:function ahd(d,e,f){this.c=d
this.d=e
this.a=f},
ahe:function ahe(d,e){var _=this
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
c5r:function c5r(d){this.a=d},
c5s:function c5s(d){this.a=d},
c5t:function c5t(d){this.a=d},
c5u:function c5u(d){this.a=d},
c5l:function c5l(d,e,f){this.a=d
this.b=e
this.c=f},
c5o:function c5o(){},
c5m:function c5m(d){this.a=d},
c5n:function c5n(d){this.a=d},
c5p:function c5p(d,e){this.a=d
this.b=e},
c5q:function c5q(d,e){this.a=d
this.b=e},
c5F:function c5F(d){this.a=d},
c5E:function c5E(d,e){this.a=d
this.b=e},
c5G:function c5G(d){this.a=d},
c5D:function c5D(d,e){this.a=d
this.b=e},
c5H:function c5H(d){this.a=d},
c5I:function c5I(d){this.a=d},
c5C:function c5C(d,e){this.a=d
this.b=e},
c5J:function c5J(d){this.a=d},
c5B:function c5B(d,e){this.a=d
this.b=e},
c5K:function c5K(d){this.a=d},
c5A:function c5A(d,e){this.a=d
this.b=e},
c5L:function c5L(d){this.a=d},
c5z:function c5z(d,e){this.a=d
this.b=e},
c5M:function c5M(d,e){this.a=d
this.b=e},
c5w:function c5w(d,e){this.a=d
this.b=e},
c5x:function c5x(d,e){this.a=d
this.b=e},
c5v:function c5v(d,e,f){this.a=d
this.b=e
this.c=f},
c5y:function c5y(d,e){this.a=d
this.b=e},
aq_:function aq_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aq0:function aq0(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dhY:function dhY(d){this.a=d},
dhZ:function dhZ(d,e){this.a=d
this.b=e},
dhX:function dhX(){},
dhV:function dhV(d){this.a=d},
dhW:function dhW(d){this.a=d},
di5:function di5(d,e){this.a=d
this.b=e},
di4:function di4(d,e,f){this.a=d
this.b=e
this.c=f},
di6:function di6(d,e){this.a=d
this.b=e},
di3:function di3(d,e,f){this.a=d
this.b=e
this.c=f},
di7:function di7(d){this.a=d},
di2:function di2(d,e){this.a=d
this.b=e},
di8:function di8(d){this.a=d},
di1:function di1(d,e){this.a=d
this.b=e},
di9:function di9(d){this.a=d},
di0:function di0(d,e){this.a=d
this.b=e},
dia:function dia(d){this.a=d},
di_:function di_(d,e){this.a=d
this.b=e},
egD(d,e){return A.EB(d,!0,null,e)},
lE(d){var x=d.D(y.o)
x=x==null?null:x.f
return x==null?C.awa:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[110]
F=c[153]
E=c[135]
H=c[166]
I=c[116]
K=c[183]
L=c[159]
M=c[144]
N=c[268]
O=c[206]
B=a.updateHolder(c[14],B)
D=c[267]
B.WX.prototype={
aP(){var x=this
return A.k(["width",x.a,"height",x.b,"brightness",A.SU(C.i.ag(x.c,1)),"contrast",A.SU(C.i.ag(x.d,1)),"sharpness",A.SU(C.i.ag(x.e,1))],y.N,y.K)}}
B.yq.prototype={
aP(){var x=this,w=x.b,v=y.N,u=y.z,t=x.e
return w!=null?A.k(["food_id",w,"grams",t,"source","food_db"],v,u):A.k(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
ga9x(){var x,w,v=this,u=v.a
if(u!=null)return u.apt(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.JK.prototype={
R(){return"_Tab."+this.b}}
B.Jb.prototype={
B(){return new B.asf(D.KG)}}
B.asf.prototype={
Y(){var x=this
x.a9()
if(x.e==null&&x.f==null)x.PG()},
PG(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$PG=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.lE(o)
x=3
return A.h(t.aW4(),$async$PG)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dBf(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aWq(),$async$PG)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)B.iv(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.k(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$PG,w)},
p(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.b4t[x]
n.push(A.cU(A.aM(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dBj(v,w),v.d===w,u,u))}q=A.b([new A.bs(K.wO,q,u,new A.e("wellness-limits",r)),C.v,new A.vP(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bs(C.R,p,u,D.ccn))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.arz(s,v.gajD(),u)
break
case 1:n=new B.am_(u)
break
case 2:n=D.cHw
break
case 3:n=new B.ahd(s,v.gajD(),u)
break
case 4:n=new B.aq_(s,v.gajD(),new B.dBk(v),u)
break
default:n=u}q.push(new A.f9(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.B,D.cjE,C.d,C.e,0,C.f)},
a3g(d){return this.bJg(d)},
bJg(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a3g=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lE(r).asY(d),$async$a3g)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.oY(t)
if(s!=null){r=u.c
r.toString
B.iv(r,s)
v=!1
x=1
break}u.j(new B.dBg(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a3g,w)}}
B.arz.prototype={
B(){var x=new A.aD(Date.now(),0,!1)
return new B.arA(A.bc(A.ab(x),A.a7(x),A.ae(x),0,0,0,0))},
VB(d){return this.d.$1(d)}}
B.arA.prototype={
Y(){this.a9()
if(this.e==null)this.iQ()},
iQ(){var x=this.c
x.toString
this.j(new B.dw_(this,B.lE(x)))},
gaAb(){var x=new A.aD(Date.now(),0,!1),w=this.d,v=new A.aD(Date.now(),0,!1)
if(w.A(0,A.bc(A.ab(v),A.a7(v),A.ae(v),0,0,0,0)))w=x
else{w=this.d
w=A.bc(A.ab(w),A.a7(w),A.ae(w),12,0,0,0)}return w},
Yo(d){return this.baq(d)},
baq(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$Yo=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lE(r).aMC(d),$async$Yo)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.oY(t)
B.iv(r,s==null?""+d+" ml su eklendi.":s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Yo,w)},
Aa(d){return this.ba8(d)},
ba7(){return this.Aa(null)},
ba8(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$Aa=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.lE(t)
t=v.c
t.toString
x=5
return A.h(A.bP(!0,new B.dvT(v,d),t,y.y),$async$Aa)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.iQ()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Ug(d.e),$async$Aa)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$Aa,w)},
pk(){return this.bC1()},
bC1(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$pk=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.cN(null,null,!0,null,new B.dvY(),t,null,!0,!0,y.y),$async$pk)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aPw(!0)
x=6
return A.h(u.a.VB(i),$async$pk)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.aup(t),$async$pk)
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
o=B.lE(t)
x=8
return A.h(o.oU("meal",r,q),$async$pk)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.oY(n)
B.iv(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aWJ(t,p),$async$pk)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Ug(t),$async$pk)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.oY(m)
B.iv(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.cN(null,null,!0,null,new B.dvZ(j,k),t,null,!0,!0,y.y),$async$pk)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.Aa(k),$async$pk)
case 17:x=14
break
case 15:x=18
return A.h(o.Ug(k.e),$async$pk)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
B.iv(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$pk,w)},
Yl(){var x=0,w=A.q(y.H),v=this,u
var $async$Yl=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bP(!0,new B.dvS(v),u,y.y),$async$Yl)
case 2:if(e===!0&&v.c!=null)v.iQ()
return A.o(null,w)}})
return A.p($async$Yl,w)},
p(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.b0(q,q,q,L.rv,q,q,D.can,new B.dw5(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aD(Date.now(),0,!1)
w=x.A(0,A.bc(A.ab(w),A.a7(w),A.ae(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.k(["x",B.a1s(x)],y.N,y.X)):B.a1s(x)
x=A.c(x,D.ceC,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aD(Date.now(),0,!1)
t=y.p
w=A.al(A.b([o,new A.f1(1,C.bi,x,q),A.b0(q,q,q,C.cF,q,q,D.cF5,v.A(0,A.bc(A.ab(u),A.a7(u),A.ae(u),0,0,0,0))?q:new B.dw6(r),q,q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.ct(F.b2,D.cm_,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gba6(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c5(C.Fy,D.cnv,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbC0(),q)
s=A.j(d).e
s===$&&A.d()
return A.y(A.b([w,C.p,A.a8(C.x,A.b([x,o,A.c5(D.aLt,D.c39,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gb9I(),q)],t),C.z,q,8,8),C.G,new A.eC(r.e,new B.dw7(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCh(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aQn.prototype={
p(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cmY(A.b8(d,C.bm,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.e0Y(m.c,m.d)
n=o.$5("energy",D.aHY,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.k(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.ac(m.e)
x=C.i.ac(m.f)
w=C.i.ac(m.r)
v=C.i.ac(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aJP,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.j5(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.k(["x",B.j5(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aSH[u]
s=""+t
x.push(A.kK(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cmZ(this,t),r,r))}l=o.$6$action("water",D.aKB,"Su",v+" ml",l,new A.H(C.am,A.a8(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.e0Y(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.k(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.k(["x",B.j5(v)],y.N,y.X)):""],y.N,y.X))}return A.a8(C.x,A.b([n,k,l,o.$5("activity",D.Fa,"Hareket",x,w),o.$5("variety",C.Qy,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.k(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b2U.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a2(x).i("cQ<1>"),x=new A.cQ(x,w),x=new A.aG(x,x.gH(0),w.i("aG<ak.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ak.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a1s(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.k(["meals",p,"x",C.i.ac(o)===C.i.ac(n)?B.j5(o)+" kcal":B.j5(o)+"\u2013"+B.j5(n)+" kcal"],v,u))}k.push(A.aO(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.I(A.b([p,A.a("{x} ml su",A.k(["x",B.j5(r.z)],v,u)),A.a("{activityMin} dk hareket",A.k(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.bi(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.cjF,C.A,m)}}
B.Jx.prototype={
B(){var x=$.F()
return new B.alZ(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b8z)}}
B.alZ.prototype={
galN(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.bJ(x)<11)v="breakfast"
else{if(A.bJ(x)<16)x="lunch"
else x=A.bJ(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
al(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
n.aq()
x=n.a.d
if(x!=null){w=x.d
if(w==null)w=""
n.e.sbY(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.yq(m,r,o<=0?C.za:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.yq(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aR.id$.push(new B.cM2(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.F()
u.F$=0}t.S()},
T0(d){return this.bmi(d)},
bmi(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$T0=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.lE(s).aS1(d),$async$T0)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cLQ(u,t))
case 1:return A.o(v,w)}})
return A.p($async$T0,w)},
ba5(){var x,w,v,u=this,t=u.r.a.a,s=A.cy(A.aq(t,",","."))
t=u.w.a.a
x=A.cy(A.aq(t,",","."))
t=u.x.a.a
w=A.cy(A.aq(t,",","."))
if(C.b.t(u.f.a.a).length===0||s==null||s<=0){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
B.iv(t,A.i(v,"wellness.adVeGramGirin",null))
return}if(x==null||w==null||x<0||w<x){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
B.iv(t,A.i(v,"wellness.enerjiAraliginiEnAz",null))
return}u.j(new B.cLP(u,s,x,w))},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
B.iv(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cLR(u))
t=u.c
t.toString
t=B.lE(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.galN()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.asS(n?null:o.a,s,p,j,r,q,m),$async$nC)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cLS(u))
k=B.oY(l)
if(k!=null){j=u.c
j.toString
B.iv(j,k)
x=1
break}j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
B.iv(j,A.i(t,"wellness.ogunKaydedildi",null))
t=u.c
t.toString
A.S(t,!1).U(!0)
case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
p(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.dP(d,C.za,new B.cLX()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.H(C.bD,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.galN()
w=A.j(a4).e
w===$&&A.d()
w=A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.eNs(),u=new A.an(u,A.J(u).i("an<1,2>")).gJ(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bD(w,x,!0,v,D.c8U,new B.cLY(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),g.d,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aM(C.fS,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cvd,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbPQ(),f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.H(C.am,new A.bs(C.R,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.nj(g.Q,12),t=v.$ti,v=new A.aG(v,v.gH(0),t.i("aG<ak.E>")),r=y.O,t=t.i("ak.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.ac(q.e)+" g"
m=q.e
l=C.i.ac(m)
k=q.apt(m).a
m=q.apt(m).b
m=C.i.ac(k)===C.i.ac(m)?B.j5(k)+" kcal":B.j5(k)+"\u2013"+B.j5(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.aa(k,A.dP0(),A.a2(k).i("aa<1,l>")).I(0,", ")
w.push(A.aO(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cLZ(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,N.RA,f))}x.push(new A.aC(f,180,A.bA(w,f,f,f,f,f,!1),f))
x.push(C.bU)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.H(new A.aB(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dW(d,0,y.G),v=J.O(w.a),w=w.b,t=new A.dJ(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aF(A.cc())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.ga9x().a
m=i.ga9x().b
n=C.i.ac(n)===C.i.ac(m)?B.j5(n)+" kcal":B.j5(n)+"\u2013"+B.j5(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eX(f,!1,f,D.aOl,f,!1,f,C.h.m(C.i.ac(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cM_(p,g),f,f,f,f,f,C.o,C.r,f,f)
l=p.b
k=a4.D(q)
k=k==null?f:k.f
k=(k==null?$.aV():k).e
k===$&&A.d()
x.push(new A.H(C.am,A.al(A.b([new A.dR(1,C.aD,n,f),new A.aC(90,f,m,f),A.b0(f,f,f,C.cO,f,f,new A.e("meal-item-remove-"+l,r),new B.cM0(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aC(200,f,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),g.f,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cBJ,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f)],a3)
for(q=[new A.bh("grams",g.r,"gram"),new A.bh("min",g.w,"en az kcal"),new A.bh("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aC(110,f,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),o.b,f,f,f,f,f,2,new A.bO(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a0(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.cdv,f,f,g.gba4(),f,f))
x.push(A.hN(A.b([v,A.a8(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.cf2,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),g.e,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cdg,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f))
a1.push(A.aA(A.bA(x,f,f,f,f,f,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.k(["x",B.e0Y(a0.a,a0.b)],u,y.X)),D.cw0,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a0(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cM1(a4),f,f)
d=g.at
x=d?f:g.gT1()
a1.push(A.al(A.b([a2,C.ae,A.ap(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.crb,f,f,f,x,f,f)],a3),C.w,f,C.dA,C.e,0,f))
return A.vx(f,f,new A.bM(D.asn,new A.H(C.t,A.y(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.chk,C.h8,f,f,f)}}
B.am_.prototype={
B(){return new B.am0()}}
B.am0.prototype={
Y(){this.a9()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.cM6(this,new A.aD(Date.now(),0,!1)))},
qG(d){return this.bj6(d)},
bj6(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qG=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cN(null,null,!0,null,new B.cM5(d),r,null,!0,!0,y.y),$async$qG)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lE(r).aQy(d),$async$qG)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.oY(t)
B.iv(r,s==null?A.a("\xd6\u011f\xfcn silindi.",null):s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qG,w)},
p(d){var x=A.x(d)
return new A.eC(this.d,new B.cMa(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCh(),null,y.P)}}
B.RN.prototype={
B(){return new B.aWY()}}
B.aWY.prototype={
Y(){var x,w=this
w.a9()
if(w.d==null){x=w.c
x.toString
w.d=B.lE(x).aVT(w.a.c)}},
p(d){var x=A.x(d),w=A.bg(10),v=this.a.d
return A.pi(w,new A.aC(v,v*1.25,A.bU(new B.d1G(this,x.ax),this.d,y.v),null),C.aN)}}
B.agl.prototype={
B(){return new B.agm()}}
B.agm.prototype={
Y(){this.a9()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.bTZ(this,new A.aD(Date.now(),0,!1)))},
p(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.ct(F.b2,D.c3_,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bU1(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a8(C.x,A.b([r,A.l2(A.cA(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,x,t,t)],v),C.ab,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.eC(u.d,new B.bU2(u),t,u.gCh(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.Ji.prototype={
B(){var x=$.F()
return new B.agk(new A.L(new A.aj("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.agk.prototype={
q(){var x=this,w=x.f,v=w.G$=$.F()
w.F$=0
w=x.r
w.G$=v
w.F$=0
w=x.w
w.G$=v
w.F$=0
x.S()},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:m=A.b4(u.f.a.a,null)
l=A.b4(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.iv(t,A.i(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bTR(u))
t=u.c
t.toString
t=B.lE(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.asJ(A.cy(A.aq(p,",",".")),m,q,r,s,l),$async$nC)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bTS(u))
n=B.oY(o)
if(n!=null){t=u.c
t.toString
B.iv(t,n)
x=1
break}t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.iv(t,A.i(s,"wellness.hareketKaydedildi",null))
s=u.c
s.toString
A.S(s,!1).U(!0)
case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
p(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.j(d).e
n===$&&A.d()
n=A.c(A.i(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.j(d).e
w===$&&A.d()
w=A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.eeV(),t=new A.an(t,A.J(t).i("an<1,2>")).gJ(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bD(w,x,!0,u,D.cuE,new B.bTV(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.eIx(),q=new A.an(q,A.J(q).i("an<1,2>")).gJ(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bD(w,x,!0,v,D.c1b,new B.bTW(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.l,!1,o,!0,C.j,o,A.a_(),p.f,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cdi,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.l,!1,o,!0,C.j,o,A.a_(),p.r,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.czD,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.Z(o,C.l,!1,o,!0,C.j,o,A.a_(),p.w,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cfx,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)],s),C.w,o,C.d,C.I,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a0(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bTX(d),o,o)
x=p.x?o:p.gT1()
w=A.j(d).e
w===$&&A.d()
return A.ba(A.b([v,A.ap(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.q,o,o,D.ckO,o,o,o,x,o,o)],s),new A.aC(420,o,t,o),o,D.c0x,!0,n)}}
B.ahd.prototype={
B(){return new B.ahe(A.aN(y.N),D.b8y)},
VB(d){return this.d.$1(d)}}
B.ahe.prototype={
gaM_(){var x=this.a.c
return x.e&&x.r},
Y(){var x=this
x.a9()
if(x.d==null&&x.gaM_())x.iQ()},
iQ(){return this.j(new B.c5r(this))},
Ci(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Ci=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.aup(j),$async$Ci)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c5s(u))
j=u.c
j.toString
p=B.lE(j)
x=4
return A.h(p.oU("body",s,r),$async$Ci)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c5t(u))
j=u.c
j.toString
n=B.oY(o)
B.iv(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aMp(u.x,u.y,u.z,j,m,q,new A.aD(n,0,!1)),$async$Ci)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Ug(j),$async$Ci)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c5u(u))
j=u.c
if(n){k=l.a
j.toString
n=J.aJ(k)
B.iv(j,n.ga5(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.k(["x",n.I(k," ")],y.N,y.X)))}else{j.toString
n=B.oY(l)
B.iv(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Ci,w)},
a4X(d){return this.bgz(d)},
bgz(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a4X=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.O(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.lE(t).aP0(p[1].a,p[0].a),$async$a4X)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c5l(s,u,p))}else{p=B.oY(q)
B.iv(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a4X,w)},
qG(d){return this.bj3(d)},
bj3(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qG=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cN(null,null,!0,null,new B.c5o(),r,null,!0,!0,y.y),$async$qG)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lE(r).aQw(d),$async$qG)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.oY(t)
B.iv(r,s==null?A.a("Foto\u011fraf silindi.",null):s)
u.j(new B.c5p(u,d))
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qG,w)},
a4Y(d,e,f,g,h){var x,w,v,u=null,t=A.X(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.an(f,A.J(f).i("an<1,2>")).gJ(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aC(190,u,A.bD(t,g,!0,s,new A.e(d,y.O),new B.c5q(h,g),y.N),u)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaM_()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fx(C.A,m,m,D.cyC,new B.c5F(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c5G(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fx(C.A,m,m,D.cdm,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.k(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c5H(n):m
t=A.j(d).e
t===$&&A.d()
return A.y(A.b([new A.bs(C.rj,x,m,m),C.v,w,v,A.ap(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.q,m,m,D.c78,m,m,m,u,m,m)],y.p),C.n,D.cwI,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a4Y("body-pose","Poz",B.eJP(),n.w,new B.c5I(n))
t=n.a4Y("body-distance","Kamera mesafesi",B.eK7(),n.x,new B.c5J(n))
s=n.a4Y("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eK8(),n.y,new B.c5K(n))
r=n.a4Y("body-lighting",A.a("I\u015f\u0131k",m),B.eN7(),n.z,new B.c5L(n))
q=n.at
p=q?m:n.gbPR()
o=y.p
return A.y(A.b([new A.bs(C.rj,x,m,new A.e("body-limits",y.O)),C.v,w,C.J,v,C.p,A.a8(C.x,A.b([u,t,s,r,A.ct(D.aMh,D.c9M,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.aeX,m,8,12),C.G,new A.eC(n.d,new B.c5M(n,k),m,n.gCh(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.aq_.prototype={
B(){return new B.aq0()},
VB(d){return this.d.$1(d)},
c0S(){return this.e.$0()}}
B.aq0.prototype={
gks(){var x=this.d
return x===$?this.d=this.a.c:x},
galK(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.m(x)
if(x==null)x=""
w=this.e=new A.L(new A.aj(x,C.D,C.C),$.F())}return w},
galM(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ag(x,1)
if(x==null)x=""
w=$.F()
v.f!==$&&A.az()
u=v.f=new A.L(new A.aj(x,C.D,C.C),w)}return u},
q(){var x=this.galK(),w=$.F()
x.G$=w
x.F$=0
x=this.galM()
x.G$=w
x.F$=0
this.S()},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.galK()
r=A.b4(C.b.t(s.a.a),null)
q=C.b.t(u.galM().a.a)
p=A.cy(A.aq(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
B.iv(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gks().bV5(new B.dhY(r),new B.dhZ(u,p))
x=3
return A.h(u.a.VB(t),$async$nC)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
B.iv(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
O4(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$O4=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:q=u.c
q.toString
x=3
return A.h(A.cN(null,null,!0,null,new B.dhX(),q,null,!0,!0,y.y),$async$O4)
case 3:if(e!==!0||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.h(B.lE(q).aQu(),$async$O4)
case 4:t=e
if(u.c==null){x=1
break}s=B.oY(t)
q=u.c
q.toString
r=s==null
B.iv(q,r?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):s)
if(r)u.a.c0S()
case 1:return A.o(v,w)}})
return A.p($async$O4,w)},
p(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a0),d=A.j(a0).e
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
t.push(A.er(f,new A.e("pref-allergen-"+p,r),o,new B.di5(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f))}t=A.a8(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.bev[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.er(f,new A.e("pref-diet-"+m,r),l,new B.di6(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f))}r=A.a8(C.x,o,C.z,f,6,6)
o=g.galK()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),o,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cAf,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)
o=g.gks()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aC(320,f,l,f),C.G,A.fx(C.A,f,f,D.cCO,new B.di7(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gks().e){d=g.galM()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.H(C.aF,new A.aC(320,f,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),d,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cbL,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f),f))}d=g.gks()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cT(C.A,f,D.cxO,new B.di8(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gks()
v=g.gks().e?new B.di9(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cT(C.A,f,D.cpB,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gks()
v=A.b([],y.t)
for(s=y.S,r=A.bQ([30,90,180,365,g.gks().w],s),r=A.eb(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.k(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.al(A.b([d,I.fl(f,!1,!1,v,D.ceu,new B.dia(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.ap(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.cB7,f,f,f,g.gT1(),f,f))
o.push(C.bx)
o.push(C.bU)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.u0(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c5(D.aLm,D.cdF,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbjb(),x))
return A.y(o,C.n,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","Jx(w)","Ji(w)","A<C>(zD)","A<~>(D)","A<~>({photo:GL?})","A<~>(l)"])
B.dBf.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.oY(x)},
$S:0}
B.dBj.prototype={
$1(d){var x=this.a
return x.j(new B.dBi(x,this.b))},
$S:2}
B.dBi.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dBk.prototype={
$0(){var x=this.a
x.j(new B.dBh(x))},
$S:0}
B.dBh.prototype={
$0(){var x=this.a
x.e=C.aeT
x.d=D.KG;++x.w},
$S:0}
B.dBg.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dw_.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.auJ(w.d.aw(-5184e8),w.d)
x=w.d
w.f=v.aZ9(x,x.aw(864e8))},
$S:0}
B.dvT.prototype={
$1(d){return new B.Jx(this.a.gaAb(),null,this.b,null)},
$S:z+2}
B.dvY.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dvW(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.ba(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.czL,u,u,u,new B.dvX(d),u,u)],y.p),new A.aC(520,u,x,u),u,u,!0,t)},
$S:12}
B.dvW.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.dvX.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.dvZ.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.pi(A.bg(12),A.dX5(x.b,r,C.dN,!1,180,r,r),C.aN),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.v)(w),++s)u.push(new A.H(C.c1,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.ac(w.c)
w=C.i.ag(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.k(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cu(A.y(u,C.n,r,C.d,C.I,0,C.f),r,C.m,r,r,r,r,r,C.a2)
x=A.j(d).e
x===$&&A.d()
x=A.a0(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dvU(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.ba(A.b([x,A.ap(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.q,r,r,D.c5n,r,r,r,new B.dvV(d),r,r)],v),u,r,D.cxt,!1,q)},
$S:12}
B.dvU.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.dvV.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.dvS.prototype={
$1(d){return new B.Ji(this.a.gaAb(),null)},
$S:z+3}
B.dw5.prototype={
$0(){var x=this.a
x.d=x.d.aw(-864e8)
x.iQ()},
$S:0}
B.dw6.prototype={
$0(){var x=this.a
x.d=x.d.aw(864e8)
x.iQ()},
$S:0}
B.dw7.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a5W(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaR(u),s=this.a,r=y.p,q=A.b([new B.aQn(t,s.a.c.c,s.gbap(),v)],r),p=e.b
if(C.c.ad(p,new B.dw1(s))){x=A.a2(p)
w=x.i("eP<1,l>")
C.c.v(q,A.b([C.v,new A.bs(M.jj,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.k(["x",A.e7(new A.eP(new A.a6(p,new B.dw2(s),x.i("a6<1>")),new B.dw3(),w),w.i("ad.E")).I(0,", ")],y.N,y.X)),v,D.ciw)],r))}q.push(C.v)
q.push(new A.eC(s.f,new B.dw4(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.k(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b2U(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.B,v,C.d,C.e,0,C.f)},
$S:1824}
B.dw1.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:595}
B.dw2.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:595}
B.dw3.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1826}
B.dw4.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.aJ(e)
if(q.ga5(e))q=C.a4
else{x=A.b([],y.p)
for(q=q.gJ(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.aCo(r,r,new A.e("water-"+t,w),A.c(C.b.N(C.h.m(A.bJ(s)),2,"0")+":"+C.b.N(C.h.m(A.cn(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dw0(v,d,u),r,!1))}q=A.a8(C.x,x,C.z,r,6,6)}return q},
$S:1827}
B.dw0.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lE(s).aQE(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.oY(r)
B.iv(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cmY.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.al(A.b([A.aM(e,w.ax.b,x,x,18),C.ae,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aC(this.a,x,A.bi(new A.H(C.L,A.y(u,C.n,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1828}
B.cmZ.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cM2.prototype={
$1(d){return this.a.T0("")},
$S:7}
B.cLQ.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.oY(x)},
$S:0}
B.cLP.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eum(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].cX(C.aK)},
$S:0}
B.cLR.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cLS.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cLX.prototype={
$2(d,e){return new A.B(d.a+e.ga9x().a,d.b+e.ga9x().b)},
$S:1829}
B.cLY.prototype={
$1(d){var x=this.a
return x.j(new B.cLW(x,d))},
$S:4}
B.cLW.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.galN():w},
$S:0}
B.cLZ.prototype={
$0(){var x=this.a
return x.j(new B.cLV(x,this.b))},
$S:0}
B.cLV.prototype={
$0(){var x=this.b
return this.a.z.push(new B.yq(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cM_.prototype={
$1(d){var x=A.cy(d)
if(x==null||x<=0)return
this.b.j(new B.cLU(this.a,x))},
$S:3}
B.cLU.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cM0.prototype={
$0(){var x=this.b
return x.j(new B.cLT(this.a,x))},
$S:0}
B.cLT.prototype={
$0(){return C.c.hJ(this.b.z,this.a.b)},
$S:0}
B.cM1.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.cM6.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lE(v).aUG(A.bc(A.ab(x),A.a7(x),A.ae(x),0,0,0,0).aw(-5184e8),A.bc(A.ab(x),A.a7(x),A.ae(x),0,0,0,0).aw(864e8))},
$S:0}
B.cM5.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunuSil",u),u,u,u,u,u,u,u,u,u)
x=A.c(this.a.e==null?A.a("\xd6\u011f\xfcn ve kalemleri silinir.",u):A.a("\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.cM3(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.ba(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.c1Z,u,u,u,new B.cM4(d),u,u)],y.p),x,u,u,!0,t)},
$S:12}
B.cM3.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.cM4.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.cMa.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=J.aJ(a1)
if(d.ga5(a1)){d=A.j(a0).e
d===$&&A.d()
d=new A.bs(C.R,A.i(d,"wellness.son7GundeOgun",e),e,new A.e("meals-empty",y.O))}else{x=y.p
w=A.b([],x)
for(d=d.gJ(a1),v=this.a,u=y.O,t=y.f,s=this.b.ok,r=s.Q,s=s.x,q=y.N;d.k();){p=d.gu()
o=p.a
n=A.b([],x)
m=p.e
if(m!=null)n.push(new A.H(D.aCf,new B.RN(m,72,e),e))
m=A.k(["breakfast",A.a("Kahvalt\u0131",e),"lunch",A.a("\xd6\u011fle",e),"dinner",A.a("Ak\u015fam",e),"snack",A.a("Ara \xf6\u011f\xfcn",e)],q,q)
l=p.c
m=m.h(0,l)
if(m==null)m=l
l=p.b
k=B.a1s(l)
j=C.b.N(C.h.m(A.bJ(l)),2,"0")
l=C.b.N(C.h.m(A.cn(l)),2,"0")
i=p.gc_g()
h=p.gc_f()
i=C.i.ac(i)===C.i.ac(h)?B.j5(i)+" kcal":B.j5(i)+"\u2013"+B.j5(h)+" kcal"
i=A.b([A.c(m+" \xb7 "+k+" "+(j+":"+l)+" \xb7 "+i,e,e,e,e,e,s,e,e,e),C.J],x)
for(m=p.f,l=m.length,g=0;g<m.length;m.length===l||(0,A.v)(m),++g){f=m[g]
k=C.i.ac(f.c)
j=f.d
h=f.e
j=C.i.ac(j)===C.i.ac(h)?B.j5(j)+" kcal":B.j5(j)+"\u2013"+B.j5(h)+" kcal"
h=f.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",e):""
i.push(A.c("\u2022 "+f.b+" "+k+" g \xb7 "+j+h,e,e,e,e,e,r,e,e,e))}m=p.d
if(m!=null)i.push(A.c(m,e,e,e,e,e,r,e,e,e))
n.push(new A.dR(1,C.aD,A.y(i,C.n,e,C.d,C.e,0,C.f),e))
m=a0.D(t)
m=m==null?e:m.f
m=(m==null?$.aV():m).e
m===$&&A.d()
n.push(A.b0(e,e,e,H.eO,e,e,new A.e("meal-edit-"+o,u),new B.cM8(v,a0,p),e,e,e,e,A.i(m,"wellness.duzenle",e),e))
m=a0.D(t)
m=m==null?e:m.f
m=(m==null?$.aV():m).e
m===$&&A.d()
n.push(A.b0(e,e,e,E.dU,e,e,new A.e("meal-delete-"+o,u),new B.cM9(v,p),e,e,e,e,A.i(m,"wellness.sil",e),e))
w.push(new A.cx(e,e,e,e,C.aF,new A.H(C.ag,A.al(n,C.n,e,C.d,C.e,0,e),e),new A.e("meal-"+o,u)))}d=A.y(w,C.B,e,C.d,C.e,0,C.f)}return d},
$S:1830}
B.cM8.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.cM7(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cM7.prototype={
$1(d){var x=this.a
return new B.Jx(x.b,x,null,null)},
$S:z+2}
B.cM9.prototype={
$0(){return this.a.qG(this.b)},
$S:0}
B.d1G.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.r2(u.a,v,C.i.ac(this.a.a.d*A.b8(d,C.dJ,y.w).w.b),new B.d1F(),C.dN,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.B4(v,w==null?x.k2:w,!0)
break A}x=C.jk
break A}return x},
$S:1831}
B.d1F.prototype={
$3(d,e,f){return C.jk},
$S:119}
B.bTZ.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lE(v).aMm(A.bc(A.ab(x),A.a7(x),A.ae(x),0,0,0,0).aw(-11232e8),A.bc(A.ab(x),A.a7(x),A.ae(x),0,0,0,0).aw(864e8))},
$S:0}
B.bU1.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.bU0(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bU0.prototype={
$1(d){return new B.Ji(new A.aD(Date.now(),0,!1),null)},
$S:z+3}
B.bU2.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.aJ(e)
if(j.ga5(e)){j=A.j(d).e
j===$&&A.d()
j=new A.bs(C.R,A.i(j,"wellness.son14GundeHareket",k),k,new A.e("activity-empty",y.O))}else{x=A.b([],y.p)
for(j=j.gJ(e),w=this.a,v=y.N,u=y.X,t=y.O,s=y.f,r=y.s;j.k();){q=j.gu()
p=q.a
o=B.eeV()
n=q.c
o=o.h(0,n)
if(o==null)o=n
n=A.k(["light",A.a("Hafif",k),"moderate",A.a("Orta",k),"vigorous",A.a("Yo\u011fun",k)],v,v)
m=q.d
n=n.h(0,m)
if(n==null)n=m
n=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.k(["x",o,"x2",n,"durationMin",q.e],v,u)),k,k,k,k,k,k,k,k,k)
o=q.b
o=A.b([B.a1s(o)+" "+(C.b.N(C.h.m(A.bJ(o)),2,"0")+":"+C.b.N(C.h.m(A.cn(o)),2,"0"))],r)
m=q.f
if(m!=null)o.push(C.i.ag(m,1)+" km")
m=q.r
if(m!=null)o.push(A.a("{x} ad\u0131m",A.k(["x",B.j5(m)],v,u)))
m=q.w
l=q.x
o.push(A.a("{x} (yakla\u015f\u0131k)",A.k(["x",C.i.ac(m)===C.i.ac(l)?B.j5(m)+" kcal":B.j5(m)+"\u2013"+B.j5(l)+" kcal"],v,u)))
o=A.c(C.c.I(o," \xb7 "),k,k,k,k,k,k,k,k,k)
m=d.D(s)
m=m==null?k:m.f
m=(m==null?$.aV():m).e
m===$&&A.d()
x.push(new A.cx(k,k,k,k,C.aF,A.aO(!1,k,k,k,!0,k,k,k,!0,k,k,D.aLK,k,k,k,k,k,!1,k,k,k,k,k,o,k,n,k,A.b0(k,k,k,E.dU,k,k,new A.e("activity-delete-"+p,t),new B.bU_(w,d,q),k,k,k,k,A.i(m,"wellness.sil",k),k),k),new A.e("activity-"+p,t)))}j=A.y(x,C.w,k,C.d,C.e,0,C.f)}return j},
$S:1832}
B.bU_.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lE(s).aQt(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.oY(r)
B.iv(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bTR.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bTS.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bTV.prototype={
$1(d){var x=this.a
return x.j(new B.bTU(x,d))},
$S:4}
B.bTU.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bTW.prototype={
$1(d){var x=this.a
return x.j(new B.bTT(x,d))},
$S:4}
B.bTT.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bTX.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.c5r.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.lE(w).aNL()},
$S:0}
B.c5s.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c5t.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c5u.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c5l.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a2(x).i("cQ<1>")
x=A.a1(new A.cQ(x,w),w.i("ak.E"))
v.r=x},
$S:0}
B.c5o.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.fotografiSil",u),u,u,u,u,u,u,u,u,u)
x=A.j(d).e
x===$&&A.d()
x=A.c(A.i(x,"wellness.fotografVeBilgileriKalici",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.c5m(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.ba(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.col,u,u,u,new B.c5n(d),u,u)],y.p),x,u,u,!0,t)},
$S:12}
B.c5m.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.c5n.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.c5p.prototype={
$0(){var x=this.a
x.e.T(0,this.b.a)
x.f=null},
$S:0}
B.c5q.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c5F.prototype={
$1(d){var x=this.a
return x.j(new B.c5E(x,d))},
$S:19}
B.c5E.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c5G.prototype={
$1(d){var x=this.a
return x.j(new B.c5D(x,d))},
$S:19}
B.c5D.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c5H.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.VB(t.c.aPB(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c5I.prototype={
$1(d){var x=this.a
return x.j(new B.c5C(x,d))},
$S:3}
B.c5C.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c5J.prototype={
$1(d){var x=this.a
return x.j(new B.c5B(x,d))},
$S:3}
B.c5B.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c5K.prototype={
$1(d){var x=this.a
return x.j(new B.c5A(x,d))},
$S:3}
B.c5A.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c5L.prototype={
$1(d){var x=this.a
return x.j(new B.c5z(x,d))},
$S:3}
B.c5z.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c5M.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.aJ(a3)
if(a1.ga5(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bs(C.R,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.aA(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.k(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c5w(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.al(A.b([t,A.eq(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cAn,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gJ(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.RN(o.c,184,e),C.a1,A.c(B.a1s(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.k(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.k(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.k(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.v)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.D(q)
k=k==null?e:k.f
k=(k==null?$.aV():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.D(q)
i=i==null?e:i.f
i=(i==null?$.aV():i).e
i===$&&A.d()
m.push(A.al(A.b([new A.LA(l,new B.c5x(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.af1,new A.e("body-select-"+n,t)),k,C.hK,A.b0(e,e,e,E.dU,e,e,new A.e("body-delete-"+n,t),new B.c5y(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aC(200,e,new A.cx(e,e,e,e,C.A,new A.H(C.fd,A.y(m,C.n,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a8(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.gjy(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.k(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.v)(v),++j)x.push(new A.H(C.bD,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.H(C.bD,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.v)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.RN(g.c,160,e),A.c(B.a1s(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a8(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Yapay zek\xe2 ile g\xf6rsel ko\u015ful de\u011ferlendirmesi ba\u011fl\u0131 de\u011fil; sonu\xe7 kural tabanl\u0131d\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.bi(new A.H(C.L,A.y(x,C.n,e,C.d,C.e,0,C.f),e),e,e,e,D.cey,C.A,e)],d))}return A.y(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1833}
B.c5w.prototype={
$0(){return this.a.a4X(this.b)},
$S:0}
B.c5x.prototype={
$1(d){var x=this.a
return x.j(new B.c5v(x,d,this.b))},
$S:19}
B.c5v.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.L(0,w.c.a)}else w.a.e.T(0,w.c.a)},
$S:0}
B.c5y.prototype={
$0(){return this.a.qG(this.b)},
$S:0}
B.dhY.prototype={
$0(){return this.a},
$S:1834}
B.dhZ.prototype={
$0(){return this.a.gks().e?this.b:null},
$S:327}
B.dhX.prototype={
$1(d){var x,w,v,u,t=null,s=A.j(d).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.tumBeslenmeVerileriniSil",t),t,t,t,t,t,t,t,t,t)
x=A.c(A.a("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",t),t,t,t,t,t,t,t,t,t)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.dhV(d),t,t)
v=A.pr(A.x(d).ax.fy,t,t,t,t,t,t)
u=A.j(d).e
u===$&&A.d()
return A.ba(A.b([w,A.ap(!1,A.c(A.i(u,"wellness.kaliciOlarakSil",t),t,t,t,t,t,t,t,t,t),C.q,t,t,D.cbF,t,t,t,new B.dhW(d),t,v)],y.p),x,t,t,!0,s)},
$S:12}
B.dhV.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.dhW.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.di5.prototype={
$1(d){var x=this.a
return x.j(new B.di4(x,d,this.b))},
$S:2}
B.di4.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gks()
if(r.b){x=A.a1(q.gks().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gks().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bTN(x)},
$S:0}
B.di6.prototype={
$1(d){var x=this.a
return x.j(new B.di3(x,d,this.b))},
$S:2}
B.di3.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gks()
if(r.b){x=A.a1(q.gks().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gks().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bTT(x)},
$S:0}
B.di7.prototype={
$1(d){var x=this.a
return x.j(new B.di2(x,d))},
$S:19}
B.di2.prototype={
$0(){var x=this.a,w=x.gks(),v=this.b===!0
return x.d=w.aPB(v,v&&null)},
$S:0}
B.di8.prototype={
$1(d){var x=this.a
return x.j(new B.di1(x,d))},
$S:2}
B.di1.prototype={
$0(){var x=this.a
return x.d=x.gks().aPw(this.b)},
$S:0}
B.di9.prototype={
$1(d){var x=this.a
return x.j(new B.di0(x,d))},
$S:2}
B.di0.prototype={
$0(){var x=this.a
return x.d=x.gks().bTP(this.b)},
$S:0}
B.dia.prototype={
$1(d){var x=this.a
return x.j(new B.di_(x,d))},
$S:50}
B.di_.prototype={
$0(){var x=this.a
return x.d=x.gks().bUy(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.asf.prototype,"gajD","a3g",4)
var u
w(u=B.arA.prototype,"gCh","iQ",1)
x(u,"gbap","Yo",5)
v(u,"gba6",0,0,null,["$1$photo","$0"],["Aa","ba7"],6,0,0)
w(u,"gbC0","pk",0)
w(u,"gb9I","Yl",0)
x(u=B.alZ.prototype,"gbPQ","T0",7)
w(u,"gba4","ba5",1)
w(u,"gT1","nC",0)
w(B.am0.prototype,"gCh","iQ",1)
w(B.agm.prototype,"gCh","iQ",1)
w(B.agk.prototype,"gT1","nC",0)
w(u=B.ahe.prototype,"gCh","iQ",1)
w(u,"gbPR","Ci",0)
w(u=B.aq0.prototype,"gT1","nC",0)
w(u,"gbjb","O4",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.WX,B.yq])
w(B.JK,A.iN)
x(A.E,[B.Jb,B.arz,B.Jx,B.am_,B.RN,B.agl,B.Ji,B.ahd,B.aq_])
x(A.G,[B.asf,B.arA,B.alZ,B.am0,B.aWY,B.agm,B.agk,B.ahe,B.aq0])
x(A.dF,[B.dBf,B.dBi,B.dBk,B.dBh,B.dBg,B.dw_,B.dvW,B.dvX,B.dvU,B.dvV,B.dw5,B.dw6,B.dw0,B.cmZ,B.cLQ,B.cLP,B.cLR,B.cLS,B.cLW,B.cLZ,B.cLV,B.cLU,B.cM0,B.cLT,B.cM1,B.cM6,B.cM3,B.cM4,B.cM8,B.cM9,B.bTZ,B.bU1,B.bU_,B.bTR,B.bTS,B.bTU,B.bTT,B.bTX,B.c5r,B.c5s,B.c5t,B.c5u,B.c5l,B.c5m,B.c5n,B.c5p,B.c5E,B.c5D,B.c5H,B.c5C,B.c5B,B.c5A,B.c5z,B.c5w,B.c5v,B.c5y,B.dhY,B.dhZ,B.dhV,B.dhW,B.di4,B.di3,B.di2,B.di1,B.di0,B.di_])
x(A.dc,[B.dBj,B.dvT,B.dvY,B.dvZ,B.dvS,B.dw1,B.dw2,B.dw3,B.cmY,B.cM2,B.cLY,B.cM_,B.cM5,B.cM7,B.d1F,B.bU0,B.bTV,B.bTW,B.c5o,B.c5q,B.c5F,B.c5G,B.c5I,B.c5J,B.c5K,B.c5L,B.c5x,B.dhX,B.di5,B.di6,B.di7,B.di8,B.di9,B.dia])
x(A.ew,[B.dw7,B.dw4,B.cLX,B.cMa,B.d1G,B.bU2,B.c5M])
x(A.N,[B.aQn,B.b2U])})()
A.d9(b.typeUniverse,JSON.parse('{"arz":{"E":[],"r":[]},"Jx":{"E":[],"r":[]},"am_":{"E":[],"r":[]},"RN":{"E":[],"r":[]},"agl":{"E":[],"r":[]},"Ji":{"E":[],"r":[]},"ahd":{"E":[],"r":[]},"aq_":{"E":[],"r":[]},"Jb":{"E":[],"r":[]},"asf":{"G":["Jb"]},"arA":{"G":["arz"]},"aQn":{"N":[],"r":[]},"b2U":{"N":[],"r":[]},"alZ":{"G":["Jx"]},"am0":{"G":["am_"]},"aWY":{"G":["RN"]},"agm":{"G":["agl"]},"agk":{"G":["Ji"]},"ahe":{"G":["ahd"]},"aq0":{"G":["aq_"]}}'))
var y=(function rtii(){var x=A.U
return{f:x("h8"),r:x("ay<l>"),c:x("ay<D>"),W:x("z<vk>"),I:x("z<ay<l>>"),t:x("z<ay<D>>"),n:x("z<yq>"),s:x("z<l>"),p:x("z<r>"),G:x("yq"),w:x("hw"),K:x("R"),k:x("eC<u<va>>"),V:x("eC<u<vk>>"),P:x("eC<u<yr>>"),l:x("eC<u<zC>>"),m:x("eC<DK>"),v:x("V<l>"),N:x("l"),O:x("e<l>"),o:x("afX"),y:x("C"),z:x("@"),S:x("D"),X:x("R?"),E:x("WX?"),U:x("+(lC,l,WX)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.asn=new A.aU(0,1/0,0,820)
D.aCf=new A.aB(0,0,12,0)
D.aHY=new A.W(61818,"MaterialIcons",!1)
D.Fa=new A.W(63165,"MaterialIcons",!1)
D.aJP=new A.W(983193,"MaterialIcons",!1)
D.aKB=new A.W(984725,"MaterialIcons",!1)
D.aHy=new A.W(61352,"MaterialIcons",!1)
D.aLm=new A.aI(D.aHy,null,null,null,null)
D.aJj=new A.W(63160,"MaterialIcons",!1)
D.aLt=new A.aI(D.aJj,null,null,null,null)
D.aLK=new A.aI(D.Fa,null,null,null,null)
D.aKg=new A.W(983659,"MaterialIcons",!1)
D.aMh=new A.aI(D.aKg,null,null,null,null)
D.aOl=new A.bO(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aSH=x([200,500],A.U("z<D>"))
D.aIH=new A.W(62541,"MaterialIcons",!1)
D.KG=new B.JK("Bug\xfcn",D.aIH,0,"today")
D.cKT=new B.JK("\xd6\u011f\xfcnler",C.ig,1,"meals")
D.cKR=new B.JK("Hareket",D.Fa,2,"activity")
D.cKQ=new B.JK("V\xfccut foto\u011fraflar\u0131",C.EV,3,"body")
D.cKS=new B.JK("Ayarlar",C.x4,4,"settings")
D.b4t=x([D.KG,D.cKT,D.cKR,D.cKQ,D.cKS],A.U("z<JK>"))
D.b8y=x([],y.W)
D.b8z=x([],A.U("z<G8>"))
D.bev=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.c0x=new A.e("activity-editor",y.O)
D.c1b=new A.e("act-intensity",y.O)
D.c1Z=new A.e("meal-delete-confirm",y.O)
D.c3_=new A.e("activity-add",y.O)
D.c39=new A.e("wellness-add-activity",y.O)
D.c5n=new A.e("meal-photo-continue",y.O)
D.c78=new A.e("body-consent-save",y.O)
D.c8U=new A.e("meal-type",y.O)
D.c9M=new A.e("body-upload",y.O)
D.can=new A.e("wellness-prev-day",y.O)
D.cbF=new A.e("wellness-delete-all-confirm",y.O)
D.cbL=new A.e("pref-weight",y.O)
D.ccn=new A.e("wellness-error",y.O)
D.cdg=new A.e("meal-note",y.O)
D.cdi=new A.e("act-duration",y.O)
D.cdm=new A.e("body-consent",y.O)
D.cdv=new A.e("meal-manual-add",y.O)
D.cdF=new A.e("wellness-delete-all",y.O)
D.ceu=new A.e("pref-retention",y.O)
D.cey=new A.e("body-compare-result",y.O)
D.ceC=new A.e("wellness-day",y.O)
D.cf2=new A.e("meal-manual",y.O)
D.cfx=new A.e("act-steps",y.O)
D.chk=new A.e("meal-editor",y.O)
D.ciw=new A.e("wellness-allergen-warnings",y.O)
D.cjE=new A.e("wellness-view",y.O)
D.cjF=new A.e("wellness-week",y.O)
D.ckO=new A.e("act-save",y.O)
D.cm_=new A.e("wellness-add-meal",y.O)
D.cnv=new A.e("wellness-photo-meal",y.O)
D.col=new A.e("body-delete-confirm",y.O)
D.cpB=new A.e("pref-body-consent",y.O)
D.crb=new A.e("meal-save",y.O)
D.cuE=new A.e("act-kind",y.O)
D.cvd=new A.e("meal-food-search",y.O)
D.cw0=new A.e("meal-preview",y.O)
D.cwI=new A.e("body-gate",y.O)
D.cxt=new A.e("meal-photo-result",y.O)
D.cxO=new A.e("pref-photo-consent",y.O)
D.cyC=new A.e("body-adult",y.O)
D.czD=new A.e("act-distance",y.O)
D.czL=new A.e("photo-consent-grant",y.O)
D.cAf=new A.e("pref-water",y.O)
D.cAn=new A.e("body-compare",y.O)
D.cB7=new A.e("pref-save",y.O)
D.cBJ=new A.e("meal-manual-name",y.O)
D.cCO=new A.e("pref-adult",y.O)
D.cF5=new A.e("wellness-next-day",y.O)
D.cHw=new B.agl(null)})()};
(a=>{a["Bv8mJMhYZ2QygD7vlg0OBUS4F/c="]=a.current})($__dart_deferred_initializers__);