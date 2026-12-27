((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
ex8(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Xb(a2,a1,0,0,0)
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
return new B.Xb(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
On(d){return B.ex9(d)},
ex9(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$On=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.eih(d,null),$async$On)
case 8:x=7
return A.h(f.jS(),$async$On)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pk(r))
x=10
return A.h(B.eih(d,p),$async$On)
case 10:x=9
return A.h(f.jS(),$async$On)
case 9:o=f
x=11
return A.h(o.b.rl(C.FQ),$async$On)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.ex8(J.tA(C.cS.ge6(n)),m,l,q,r)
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
return A.p($async$On,w)},
Xb:function Xb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eP6(){var x=null,w=y.N
return A.k(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
egz(){var x=null,w=y.N
return A.k(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
eKc(){var x=y.N
return A.k(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eLu(){var x=y.N
return A.k(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eLN(){var x=y.N
return A.k(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eLO(){var x=y.N
return A.k(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eOM(){var x=y.N
return A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
j9(d){var x,w,v,u=C.h.m(C.i.ac(d)),t=new A.dZ("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a7(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.m(0)},
e2x(d,e){return C.i.ac(d)===C.i.ac(e)?B.j9(d)+" kcal":B.j9(d)+"\u2013"+B.j9(e)+" kcal"},
ew1(d,e,f,g){return new B.yP(null,null,null,g,d,f,e)},
yP:function yP(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pe(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.as){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b0){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a3){w=d.a
x=w
break A}}return x},
ix(d,e){var x=null,w=A.dn(d)
return w==null?x:w.ab(A.aR(x,x,x,x,x,C.j,x,A.c(e,x,x,x,x,x,x,x,x,x),x,C.H,x,x,x,x,x,x,x,x,x,x))},
a1I(d){var x=null
return""+A.af(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.aa(d)-1]},
auE(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$auE=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.KH("image/png,image/jpeg,image/webp"),$async$auE)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.IP.l(0,u)){u=A.j(d).e
u===$&&A.d()
B.ix(d,A.i(u,"wellness.yalnizcaJpegPngVeya",null))
v=null
x=1
break}t=r.c
if(t.length>5242880){u=A.j(d).e
u===$&&A.d()
B.ix(d,A.i(u,"wellness.fotografEnFazla5",null))
v=null
x=1
break}x=4
return A.h(B.On(t),$async$auE)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.j(d).e
u===$&&A.d()
B.ix(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.bi(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$auE,w)},
eC9(){return new B.Jp(null)},
JY:function JY(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Jp:function Jp(d){this.a=d},
asu:function asu(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dCI:function dCI(d,e){this.a=d
this.b=e},
dCM:function dCM(d,e){this.a=d
this.b=e},
dCL:function dCL(d,e){this.a=d
this.b=e},
dCN:function dCN(d){this.a=d},
dCK:function dCK(d){this.a=d},
dCJ:function dCJ(d,e){this.a=d
this.b=e},
arO:function arO(d,e,f){this.c=d
this.d=e
this.a=f},
arP:function arP(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dxo:function dxo(d,e){this.a=d
this.b=e},
dxh:function dxh(d,e){this.a=d
this.b=e},
dxm:function dxm(){},
dxk:function dxk(d){this.a=d},
dxl:function dxl(d){this.a=d},
dxn:function dxn(d,e){this.a=d
this.b=e},
dxi:function dxi(d){this.a=d},
dxj:function dxj(d){this.a=d},
dxg:function dxg(d){this.a=d},
dxu:function dxu(d){this.a=d},
dxv:function dxv(d){this.a=d},
dxw:function dxw(d,e){this.a=d
this.b=e},
dxq:function dxq(d){this.a=d},
dxr:function dxr(d){this.a=d},
dxs:function dxs(){},
dxt:function dxt(d){this.a=d},
dxp:function dxp(d,e,f){this.a=d
this.b=e
this.c=f},
aQD:function aQD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cny:function cny(d,e){this.a=d
this.b=e},
cnz:function cnz(d,e){this.a=d
this.b=e},
b36:function b36(d,e){this.c=d
this.a=e},
JL:function JL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ama:function ama(d,e,f,g,h,i,j,k){var _=this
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
cN2:function cN2(d){this.a=d},
cMQ:function cMQ(d,e){this.a=d
this.b=e},
cMP:function cMP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cMR:function cMR(d){this.a=d},
cMS:function cMS(d){this.a=d},
cMX:function cMX(){},
cMY:function cMY(d){this.a=d},
cMW:function cMW(d,e){this.a=d
this.b=e},
cMZ:function cMZ(d,e){this.a=d
this.b=e},
cMV:function cMV(d,e){this.a=d
this.b=e},
cN_:function cN_(d,e){this.a=d
this.b=e},
cMU:function cMU(d,e){this.a=d
this.b=e},
cN0:function cN0(d,e){this.a=d
this.b=e},
cMT:function cMT(d,e){this.a=d
this.b=e},
cN1:function cN1(d){this.a=d},
amb:function amb(d){this.a=d},
amc:function amc(){this.c=this.a=this.d=null},
cN6:function cN6(d,e){this.a=d
this.b=e},
cN5:function cN5(d){this.a=d},
cN3:function cN3(d){this.a=d},
cN4:function cN4(d){this.a=d},
cNa:function cNa(d,e){this.a=d
this.b=e},
cN8:function cN8(d,e,f){this.a=d
this.b=e
this.c=f},
cN7:function cN7(d){this.a=d},
cN9:function cN9(d,e){this.a=d
this.b=e},
S0:function S0(d,e,f){this.c=d
this.d=e
this.a=f},
aXa:function aXa(){this.c=this.a=this.d=null},
d2L:function d2L(d,e){this.a=d
this.b=e},
d2K:function d2K(){},
agz:function agz(d){this.a=d},
agA:function agA(){this.c=this.a=this.d=null},
bUe:function bUe(d,e){this.a=d
this.b=e},
bUh:function bUh(d,e){this.a=d
this.b=e},
bUg:function bUg(){},
bUi:function bUi(d){this.a=d},
bUf:function bUf(d,e,f){this.a=d
this.b=e
this.c=f},
Jw:function Jw(d,e){this.c=d
this.a=e},
agy:function agy(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bU6:function bU6(d){this.a=d},
bU7:function bU7(d){this.a=d},
bUa:function bUa(d){this.a=d},
bU9:function bU9(d,e){this.a=d
this.b=e},
bUb:function bUb(d){this.a=d},
bU8:function bU8(d,e){this.a=d
this.b=e},
bUc:function bUc(d){this.a=d},
ahr:function ahr(d,e,f){this.c=d
this.d=e
this.a=f},
ahs:function ahs(d,e){var _=this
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
c5O:function c5O(d){this.a=d},
c5P:function c5P(d){this.a=d},
c5Q:function c5Q(d){this.a=d},
c5R:function c5R(d){this.a=d},
c5I:function c5I(d,e,f){this.a=d
this.b=e
this.c=f},
c5L:function c5L(){},
c5J:function c5J(d){this.a=d},
c5K:function c5K(d){this.a=d},
c5M:function c5M(d,e){this.a=d
this.b=e},
c5N:function c5N(d,e){this.a=d
this.b=e},
c61:function c61(d){this.a=d},
c60:function c60(d,e){this.a=d
this.b=e},
c62:function c62(d){this.a=d},
c6_:function c6_(d,e){this.a=d
this.b=e},
c63:function c63(d){this.a=d},
c64:function c64(d){this.a=d},
c5Z:function c5Z(d,e){this.a=d
this.b=e},
c65:function c65(d){this.a=d},
c5Y:function c5Y(d,e){this.a=d
this.b=e},
c66:function c66(d){this.a=d},
c5X:function c5X(d,e){this.a=d
this.b=e},
c67:function c67(d){this.a=d},
c5W:function c5W(d,e){this.a=d
this.b=e},
c68:function c68(d,e){this.a=d
this.b=e},
c5T:function c5T(d,e){this.a=d
this.b=e},
c5U:function c5U(d,e){this.a=d
this.b=e},
c5S:function c5S(d,e,f){this.a=d
this.b=e
this.c=f},
c5V:function c5V(d,e){this.a=d
this.b=e},
aqe:function aqe(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqf:function aqf(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dja:function dja(d){this.a=d},
djb:function djb(d,e){this.a=d
this.b=e},
dj9:function dj9(){},
dj7:function dj7(d){this.a=d},
dj8:function dj8(d){this.a=d},
dji:function dji(d,e){this.a=d
this.b=e},
djh:function djh(d,e,f){this.a=d
this.b=e
this.c=f},
djj:function djj(d,e){this.a=d
this.b=e},
djg:function djg(d,e,f){this.a=d
this.b=e
this.c=f},
djk:function djk(d){this.a=d},
djf:function djf(d,e){this.a=d
this.b=e},
djl:function djl(d){this.a=d},
dje:function dje(d,e){this.a=d
this.b=e},
djm:function djm(d){this.a=d},
djd:function djd(d,e){this.a=d
this.b=e},
djn:function djn(d){this.a=d},
djc:function djc(d,e){this.a=d
this.b=e},
eih(d,e){return A.EY(d,!0,null,e)},
lK(d){var x=d.D(y.o)
x=x==null?null:x.f
return x==null?C.awd:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[110]
F=c[153]
E=c[135]
H=c[173]
I=c[116]
K=c[183]
L=c[159]
M=c[144]
N=c[268]
O=c[206]
B=a.updateHolder(c[14],B)
D=c[267]
B.Xb.prototype={
aP(){var x=this
return A.k(["width",x.a,"height",x.b,"brightness",A.Ta(C.i.ah(x.c,1)),"contrast",A.Ta(C.i.ah(x.d,1)),"sharpness",A.Ta(C.i.ah(x.e,1))],y.N,y.K)}}
B.yP.prototype={
aP(){var x=this,w=x.b,v=y.N,u=y.z,t=x.e
return w!=null?A.k(["food_id",w,"grams",t,"source","food_db"],v,u):A.k(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
ga9C(){var x,w,v=this,u=v.a
if(u!=null)return u.apx(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.JY.prototype={
R(){return"_Tab."+this.b}}
B.Jp.prototype={
B(){return new B.asu(D.KK)}}
B.asu.prototype={
Y(){var x=this
x.a8()
if(x.e==null&&x.f==null)x.PK()},
PK(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$PK=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.lK(o)
x=3
return A.h(t.aWg(),$async$PK)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dCI(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aWC(),$async$PK)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)B.ix(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.k(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$PK,w)},
p(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.b4i[x]
n.push(A.cT(A.aO(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dCM(v,w),v.d===w,u,u))}q=A.b([new A.br(K.wR,q,u,new A.e("wellness-limits",r)),C.v,new A.w6(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.br(C.R,p,u,D.cci))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.arO(s,v.gajI(),u)
break
case 1:n=new B.amb(u)
break
case 2:n=D.cHs
break
case 3:n=new B.ahr(s,v.gajI(),u)
break
case 4:n=new B.aqe(s,v.gajI(),new B.dCN(v),u)
break
default:n=u}q.push(new A.fa(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.B,D.cjz,C.d,C.e,0,C.f)},
a3j(d){return this.bJr(d)},
bJr(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a3j=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lK(r).at2(d),$async$a3j)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pe(t)
if(s!=null){r=u.c
r.toString
B.ix(r,s)
v=!1
x=1
break}u.j(new B.dCJ(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a3j,w)}}
B.arO.prototype={
B(){var x=new A.aC(Date.now(),0,!1)
return new B.arP(A.bd(A.ab(x),A.aa(x),A.af(x),0,0,0,0))},
VD(d){return this.d.$1(d)}}
B.arP.prototype={
Y(){this.a8()
if(this.e==null)this.iQ()},
iQ(){var x=this.c
x.toString
this.j(new B.dxo(this,B.lK(x)))},
gaAi(){var x=new A.aC(Date.now(),0,!1),w=this.d,v=new A.aC(Date.now(),0,!1)
if(w.A(0,A.bd(A.ab(v),A.aa(v),A.af(v),0,0,0,0)))w=x
else{w=this.d
w=A.bd(A.ab(w),A.aa(w),A.af(w),12,0,0,0)}return w},
Yp(d){return this.baC(d)},
baC(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$Yp=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lK(r).aMN(d),$async$Yp)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pe(t)
B.ix(r,s==null?""+d+" ml su eklendi.":s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Yp,w)},
Ad(d){return this.bak(d)},
baj(){return this.Ad(null)},
bak(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$Ad=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.lK(t)
t=v.c
t.toString
x=5
return A.h(A.bP(!0,new B.dxh(v,d),t,y.y),$async$Ad)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.iQ()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Ui(d.e),$async$Ad)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$Ad,w)},
pk(){return this.bCc()},
bCc(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$pk=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.cN(null,null,!0,null,new B.dxm(),t,null,!0,!0,y.y),$async$pk)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aPH(!0)
x=6
return A.h(u.a.VD(i),$async$pk)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.auE(t),$async$pk)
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
o=B.lK(t)
x=8
return A.h(o.oU("meal",r,q),$async$pk)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pe(n)
B.ix(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aWV(t,p),$async$pk)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Ui(t),$async$pk)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pe(m)
B.ix(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.cN(null,null,!0,null,new B.dxn(j,k),t,null,!0,!0,y.y),$async$pk)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.Ad(k),$async$pk)
case 17:x=14
break
case 15:x=18
return A.h(o.Ui(k.e),$async$pk)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
B.ix(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$pk,w)},
Ym(){var x=0,w=A.q(y.H),v=this,u
var $async$Ym=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bP(!0,new B.dxg(v),u,y.y),$async$Ym)
case 2:if(e===!0&&v.c!=null)v.iQ()
return A.o(null,w)}})
return A.p($async$Ym,w)},
p(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.b_(q,q,q,L.rv,q,q,D.cai,new B.dxu(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aC(Date.now(),0,!1)
w=x.A(0,A.bd(A.ab(w),A.aa(w),A.af(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.k(["x",B.a1I(x)],y.N,y.X)):B.a1I(x)
x=A.c(x,D.cex,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aC(Date.now(),0,!1)
t=y.p
w=A.ak(A.b([o,new A.f5(1,C.bm,x,q),A.b_(q,q,q,C.cF,q,q,D.cF1,v.A(0,A.bd(A.ab(u),A.aa(u),A.af(u),0,0,0,0))?q:new B.dxv(r),q,q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.ct(F.b2,D.clV,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbai(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c7(C.FA,D.cnq,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbCb(),q)
s=A.j(d).e
s===$&&A.d()
return A.y(A.b([w,C.p,A.a7(C.x,A.b([x,o,A.c7(D.aLi,D.c34,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gb9U(),q)],t),C.z,q,8,8),C.G,new A.eD(r.e,new B.dxw(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCk(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aQD.prototype={
p(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cny(A.b9(d,C.bl,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.e2x(m.c,m.d)
n=o.$5("energy",D.aHM,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.k(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.ac(m.e)
x=C.i.ac(m.f)
w=C.i.ac(m.r)
v=C.i.ac(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aJE,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.j9(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.k(["x",B.j9(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aSx[u]
s=""+t
x.push(A.kR(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cnz(this,t),r,r))}l=o.$6$action("water",D.aKq,"Su",v+" ml",l,new A.H(C.al,A.a7(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.e2x(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.k(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.k(["x",B.j9(v)],y.N,y.X)):""],y.N,y.X))}return A.a7(C.x,A.b([n,k,l,o.$5("activity",D.Fc,"Hareket",x,w),o.$5("variety",C.QB,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.k(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b36.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a2(x).i("cQ<1>"),x=new A.cQ(x,w),x=new A.aG(x,x.gH(0),w.i("aG<aj.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("aj.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a1I(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.k(["meals",p,"x",C.i.ac(o)===C.i.ac(n)?B.j9(o)+" kcal":B.j9(o)+"\u2013"+B.j9(n)+" kcal"],v,u))}k.push(A.aM(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.I(A.b([p,A.a("{x} ml su",A.k(["x",B.j9(r.z)],v,u)),A.a("{activityMin} dk hareket",A.k(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.b7(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.cjA,C.A,m)}}
B.JL.prototype={
B(){var x=$.F()
return new B.ama(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b8o)}}
B.ama.prototype={
galR(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.bO(x)<11)v="breakfast"
else{if(A.bO(x)<16)x="lunch"
else x=A.bO(x)<22?"dinner":"snack"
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
if(q)r=new B.yP(m,r,o<=0?C.ze:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.yP(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aP.id$.push(new B.cN2(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.F()
u.F$=0}t.S()},
T2(d){return this.bms(d)},
bms(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$T2=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.lK(s).aSc(d),$async$T2)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cMQ(u,t))
case 1:return A.o(v,w)}})
return A.p($async$T2,w)},
bah(){var x,w,v,u=this,t=u.r.a.a,s=A.cy(A.aq(t,",","."))
t=u.w.a.a
x=A.cy(A.aq(t,",","."))
t=u.x.a.a
w=A.cy(A.aq(t,",","."))
if(C.b.t(u.f.a.a).length===0||s==null||s<=0){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
B.ix(t,A.i(v,"wellness.adVeGramGirin",null))
return}if(x==null||w==null||x<0||w<x){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
B.ix(t,A.i(v,"wellness.enerjiAraliginiEnAz",null))
return}u.j(new B.cMP(u,s,x,w))},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
B.ix(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cMR(u))
t=u.c
t.toString
t=B.lK(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.galR()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.asX(n?null:o.a,s,p,j,r,q,m),$async$nC)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cMS(u))
k=B.pe(l)
if(k!=null){j=u.c
j.toString
B.ix(j,k)
x=1
break}j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
B.ix(j,A.i(t,"wellness.ogunKaydedildi",null))
t=u.c
t.toString
A.S(t,!1).U(!0)
case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
p(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.dP(d,C.ze,new B.cMX()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.H(C.bC,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.galR()
w=A.j(a4).e
w===$&&A.d()
w=A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.eP6(),u=new A.an(u,A.J(u).i("an<1,2>")).gL(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bD(w,x,!0,v,D.c8O,new B.cMY(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),g.d,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aO(C.fS,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cv8,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbQ1(),f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.H(C.al,new A.br(C.R,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.nr(g.Q,12),t=v.$ti,v=new A.aG(v,v.gH(0),t.i("aG<aj.E>")),r=y.O,t=t.i("aj.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.ac(q.e)+" g"
m=q.e
l=C.i.ac(m)
k=q.apx(m).a
m=q.apx(m).b
m=C.i.ac(k)===C.i.ac(m)?B.j9(k)+" kcal":B.j9(k)+"\u2013"+B.j9(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dQu(),A.a2(k).i("a9<1,l>")).I(0,", ")
w.push(A.aM(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cMZ(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,N.RD,f))}x.push(new A.aD(f,180,A.bA(w,f,f,f,f,f,!1),f))
x.push(C.bU)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.H(new A.aB(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dR(d,0,y.G),v=J.O(w.a),w=w.b,t=new A.dG(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aF(A.c9())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.ga9C().a
m=i.ga9C().b
n=C.i.ac(n)===C.i.ac(m)?B.j9(n)+" kcal":B.j9(n)+"\u2013"+B.j9(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eZ(f,!1,f,D.aOb,f,!1,f,C.h.m(C.i.ac(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cN_(p,g),f,f,f,f,f,C.o,C.r,f,f)
l=p.b
k=a4.D(q)
k=k==null?f:k.f
k=(k==null?$.b8():k).e
k===$&&A.d()
x.push(new A.H(C.al,A.ak(A.b([new A.e_(1,C.aH,n,f),new A.aD(90,f,m,f),A.b_(f,f,f,C.cP,f,f,new A.e("meal-item-remove-"+l,r),new B.cN0(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aD(200,f,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),g.f,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cBF,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f)],a3)
for(q=[new A.bi("grams",g.r,"gram"),new A.bi("min",g.w,"en az kcal"),new A.bi("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aD(110,f,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),o.b,f,f,f,f,f,2,new A.bN(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a0(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.cdq,f,f,g.gbag(),f,f))
x.push(A.hN(A.b([v,A.a7(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.ceY,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),g.e,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cdb,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f))
a1.push(A.az(A.bA(x,f,f,f,f,f,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.k(["x",B.e2x(a0.a,a0.b)],u,y.X)),D.cvW,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a0(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cN1(a4),f,f)
d=g.at
x=d?f:g.gT3()
a1.push(A.ak(A.b([a2,C.af,A.ap(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.cr6,f,f,f,x,f,f)],a3),C.w,f,C.dA,C.e,0,f))
return A.vR(f,f,new A.bQ(D.asq,new A.H(C.t,A.y(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.chf,C.h8,f,f,f)}}
B.amb.prototype={
B(){return new B.amc()}}
B.amc.prototype={
Y(){this.a8()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.cN6(this,new A.aC(Date.now(),0,!1)))},
qG(d){return this.bjg(d)},
bjg(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qG=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cN(null,null,!0,null,new B.cN5(d),r,null,!0,!0,y.y),$async$qG)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lK(r).aQJ(d),$async$qG)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.pe(t)
B.ix(r,s==null?A.a("\xd6\u011f\xfcn silindi.",null):s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qG,w)},
p(d){var x=A.x(d)
return new A.eD(this.d,new B.cNa(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCk(),null,y.P)}}
B.S0.prototype={
B(){return new B.aXa()}}
B.aXa.prototype={
Y(){var x,w=this
w.a8()
if(w.d==null){x=w.c
x.toString
w.d=B.lK(x).aW4(w.a.c)}},
p(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.pz(w,new A.aD(v,v*1.25,A.bV(new B.d2L(this,x.ax),this.d,y.v),null),C.aN)}}
B.agz.prototype={
B(){return new B.agA()}}
B.agA.prototype={
Y(){this.a8()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.bUe(this,new A.aC(Date.now(),0,!1)))},
p(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.ct(F.b2,D.c2V,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bUh(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a7(C.x,A.b([r,A.l9(A.cA(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,x,t,t)],v),C.ab,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.eD(u.d,new B.bUi(u),t,u.gCk(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.Jw.prototype={
B(){var x=$.F()
return new B.agy(new A.L(new A.ai("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.agy.prototype={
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
for(;;)switch(x){case 0:m=A.b3(u.f.a.a,null)
l=A.b3(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.ix(t,A.i(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bU6(u))
t=u.c
t.toString
t=B.lK(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.asO(A.cy(A.aq(p,",",".")),m,q,r,s,l),$async$nC)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bU7(u))
n=B.pe(o)
if(n!=null){t=u.c
t.toString
B.ix(t,n)
x=1
break}t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.ix(t,A.i(s,"wellness.hareketKaydedildi",null))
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
for(t=B.egz(),t=new A.an(t,A.J(t).i("an<1,2>")).gL(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bD(w,x,!0,u,D.cuz,new B.bUa(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.eKc(),q=new A.an(q,A.J(q).i("an<1,2>")).gL(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bD(w,x,!0,v,D.c15,new B.bUb(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.l,!1,o,!0,C.j,o,A.a_(),p.f,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cdd,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.l,!1,o,!0,C.j,o,A.a_(),p.r,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.czz,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.Z(o,C.l,!1,o,!0,C.j,o,A.a_(),p.w,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cfs,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)],s),C.w,o,C.d,C.I,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a0(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bUc(d),o,o)
x=p.x?o:p.gT3()
w=A.j(d).e
w===$&&A.d()
return A.bb(A.b([v,A.ap(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.q,o,o,D.ckI,o,o,o,x,o,o)],s),new A.aD(420,o,t,o),o,D.c0r,!0,n)}}
B.ahr.prototype={
B(){return new B.ahs(A.aL(y.N),D.b8n)},
VD(d){return this.d.$1(d)}}
B.ahs.prototype={
gaMa(){var x=this.a.c
return x.e&&x.r},
Y(){var x=this
x.a8()
if(x.d==null&&x.gaMa())x.iQ()},
iQ(){return this.j(new B.c5O(this))},
Cl(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Cl=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.auE(j),$async$Cl)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c5P(u))
j=u.c
j.toString
p=B.lK(j)
x=4
return A.h(p.oU("body",s,r),$async$Cl)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c5Q(u))
j=u.c
j.toString
n=B.pe(o)
B.ix(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aMA(u.x,u.y,u.z,j,m,q,new A.aC(n,0,!1)),$async$Cl)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Ui(j),$async$Cl)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c5R(u))
j=u.c
if(n){k=l.a
j.toString
n=J.aS(k)
B.ix(j,n.gaa(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.k(["x",n.I(k," ")],y.N,y.X)))}else{j.toString
n=B.pe(l)
B.ix(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Cl,w)},
a50(d){return this.bgJ(d)},
bgJ(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a50=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.O(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.lK(t).aPb(p[1].a,p[0].a),$async$a50)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c5I(s,u,p))}else{p=B.pe(q)
B.ix(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a50,w)},
qG(d){return this.bjd(d)},
bjd(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qG=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cN(null,null,!0,null,new B.c5L(),r,null,!0,!0,y.y),$async$qG)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lK(r).aQH(d),$async$qG)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.pe(t)
B.ix(r,s==null?A.a("Foto\u011fraf silindi.",null):s)
u.j(new B.c5M(u,d))
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qG,w)},
a51(d,e,f,g,h){var x,w,v,u=null,t=A.X(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.an(f,A.J(f).i("an<1,2>")).gL(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aD(190,u,A.bD(t,g,!0,s,new A.e(d,y.O),new B.c5N(h,g),y.N),u)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaMa()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fy(C.A,m,m,D.cyy,new B.c61(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c62(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fy(C.A,m,m,D.cdh,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.k(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c63(n):m
t=A.j(d).e
t===$&&A.d()
return A.y(A.b([new A.br(C.rj,x,m,m),C.v,w,v,A.ap(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.q,m,m,D.c72,m,m,m,u,m,m)],y.p),C.n,D.cwE,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a51("body-pose","Poz",B.eLu(),n.w,new B.c64(n))
t=n.a51("body-distance","Kamera mesafesi",B.eLN(),n.x,new B.c65(n))
s=n.a51("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eLO(),n.y,new B.c66(n))
r=n.a51("body-lighting",A.a("I\u015f\u0131k",m),B.eOM(),n.z,new B.c67(n))
q=n.at
p=q?m:n.gbQ2()
o=y.p
return A.y(A.b([new A.br(C.rj,x,m,new A.e("body-limits",y.O)),C.v,w,C.J,v,C.p,A.a7(C.x,A.b([u,t,s,r,A.ct(D.aM7,D.c9H,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.aeZ,m,8,12),C.G,new A.eD(n.d,new B.c68(n,k),m,n.gCk(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.aqe.prototype={
B(){return new B.aqf()},
VD(d){return this.d.$1(d)},
c14(){return this.e.$0()}}
B.aqf.prototype={
gks(){var x=this.d
return x===$?this.d=this.a.c:x},
galP(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.m(x)
if(x==null)x=""
w=this.e=new A.L(new A.ai(x,C.D,C.C),$.F())}return w},
galQ(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ah(x,1)
if(x==null)x=""
w=$.F()
v.f!==$&&A.aA()
u=v.f=new A.L(new A.ai(x,C.D,C.C),w)}return u},
q(){var x=this.galP(),w=$.F()
x.G$=w
x.F$=0
x=this.galQ()
x.G$=w
x.F$=0
this.S()},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.galP()
r=A.b3(C.b.t(s.a.a),null)
q=C.b.t(u.galQ().a.a)
p=A.cy(A.aq(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
B.ix(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gks().bVh(new B.dja(r),new B.djb(u,p))
x=3
return A.h(u.a.VD(t),$async$nC)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
B.ix(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
O8(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$O8=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:q=u.c
q.toString
x=3
return A.h(A.cN(null,null,!0,null,new B.dj9(),q,null,!0,!0,y.y),$async$O8)
case 3:if(e!==!0||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.h(B.lK(q).aQF(),$async$O8)
case 4:t=e
if(u.c==null){x=1
break}s=B.pe(t)
q=u.c
q.toString
r=s==null
B.ix(q,r?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):s)
if(r)u.a.c14()
case 1:return A.o(v,w)}})
return A.p($async$O8,w)},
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
t.push(A.es(f,new A.e("pref-allergen-"+p,r),o,new B.dji(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f))}t=A.a7(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.bek[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.es(f,new A.e("pref-diet-"+m,r),l,new B.djj(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f))}r=A.a7(C.x,o,C.z,f,6,6)
o=g.galP()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),o,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cAb,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)
o=g.gks()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aD(320,f,l,f),C.G,A.fy(C.A,f,f,D.cCK,new B.djk(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gks().e){d=g.galQ()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.H(C.aC,new A.aD(320,f,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),d,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cbG,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f),f))}d=g.gks()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cU(C.A,f,D.cxK,new B.djl(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gks()
v=g.gks().e?new B.djm(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cU(C.A,f,D.cpw,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gks()
v=A.b([],y.t)
for(s=y.S,r=A.bR([30,90,180,365,g.gks().w],s),r=A.e7(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.k(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.ak(A.b([d,I.fm(f,!1,!1,v,D.cep,new B.djn(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.ap(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.cB3,f,f,f,g.gT3(),f,f))
o.push(C.bw)
o.push(C.bU)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.wn(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c7(D.aLb,D.cdA,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbjl(),x))
return A.y(o,C.n,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","JL(w)","Jw(w)","A<C>(A1)","A<~>(D)","A<~>({photo:H6?})","A<~>(l)"])
B.dCI.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pe(x)},
$S:0}
B.dCM.prototype={
$1(d){var x=this.a
return x.j(new B.dCL(x,this.b))},
$S:2}
B.dCL.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dCN.prototype={
$0(){var x=this.a
x.j(new B.dCK(x))},
$S:0}
B.dCK.prototype={
$0(){var x=this.a
x.e=C.aeV
x.d=D.KK;++x.w},
$S:0}
B.dCJ.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dxo.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.auP(w.d.aw(-5184e8),w.d)
x=w.d
w.f=v.aZl(x,x.aw(864e8))},
$S:0}
B.dxh.prototype={
$1(d){return new B.JL(this.a.gaAi(),null,this.b,null)},
$S:z+2}
B.dxm.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dxk(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.czH,u,u,u,new B.dxl(d),u,u)],y.p),new A.aD(520,u,x,u),u,u,!0,t)},
$S:12}
B.dxk.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.dxl.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.dxn.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.pz(A.bh(12),A.dYH(x.b,r,C.dN,!1,180,r,r),C.aN),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.v)(w),++s)u.push(new A.H(C.bV,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.ac(w.c)
w=C.i.ah(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.k(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cx(A.y(u,C.n,r,C.d,C.I,0,C.f),r,C.m,r,r,r,r,r,C.a3)
x=A.j(d).e
x===$&&A.d()
x=A.a0(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dxi(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.bb(A.b([x,A.ap(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.q,r,r,D.c5i,r,r,r,new B.dxj(d),r,r)],v),u,r,D.cxp,!1,q)},
$S:12}
B.dxi.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.dxj.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.dxg.prototype={
$1(d){return new B.Jw(this.a.gaAi(),null)},
$S:z+3}
B.dxu.prototype={
$0(){var x=this.a
x.d=x.d.aw(-864e8)
x.iQ()},
$S:0}
B.dxv.prototype={
$0(){var x=this.a
x.d=x.d.aw(864e8)
x.iQ()},
$S:0}
B.dxw.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a69(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaR(u),s=this.a,r=y.p,q=A.b([new B.aQD(t,s.a.c.c,s.gbaB(),v)],r),p=e.b
if(C.c.ad(p,new B.dxq(s))){x=A.a2(p)
w=x.i("eQ<1,l>")
C.c.v(q,A.b([C.v,new A.br(M.jj,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.k(["x",A.ea(new A.eQ(new A.a6(p,new B.dxr(s),x.i("a6<1>")),new B.dxs(),w),w.i("ad.E")).I(0,", ")],y.N,y.X)),v,D.cir)],r))}q.push(C.v)
q.push(new A.eD(s.f,new B.dxt(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.k(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b36(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.B,v,C.d,C.e,0,C.f)},
$S:1860}
B.dxq.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:598}
B.dxr.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:598}
B.dxs.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1862}
B.dxt.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.aS(e)
if(q.gaa(e))q=C.a2
else{x=A.b([],y.p)
for(q=q.gL(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.aCF(r,r,new A.e("water-"+t,w),A.c(C.b.N(C.h.m(A.bO(s)),2,"0")+":"+C.b.N(C.h.m(A.cu(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dxp(v,d,u),r,!1))}q=A.a7(C.x,x,C.z,r,6,6)}return q},
$S:1863}
B.dxp.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lK(s).aQP(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pe(r)
B.ix(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cny.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.ak(A.b([A.aO(e,w.ax.b,x,x,18),C.af,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aD(this.a,x,A.b7(new A.H(C.L,A.y(u,C.n,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1864}
B.cnz.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cN2.prototype={
$1(d){return this.a.T2("")},
$S:7}
B.cMQ.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pe(x)},
$S:0}
B.cMP.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.ew1(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].cY(C.aK)},
$S:0}
B.cMR.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cMS.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cMX.prototype={
$2(d,e){return new A.B(d.a+e.ga9C().a,d.b+e.ga9C().b)},
$S:1865}
B.cMY.prototype={
$1(d){var x=this.a
return x.j(new B.cMW(x,d))},
$S:4}
B.cMW.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.galR():w},
$S:0}
B.cMZ.prototype={
$0(){var x=this.a
return x.j(new B.cMV(x,this.b))},
$S:0}
B.cMV.prototype={
$0(){var x=this.b
return this.a.z.push(new B.yP(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cN_.prototype={
$1(d){var x=A.cy(d)
if(x==null||x<=0)return
this.b.j(new B.cMU(this.a,x))},
$S:3}
B.cMU.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cN0.prototype={
$0(){var x=this.b
return x.j(new B.cMT(this.a,x))},
$S:0}
B.cMT.prototype={
$0(){return C.c.hK(this.b.z,this.a.b)},
$S:0}
B.cN1.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.cN6.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lK(v).aUS(A.bd(A.ab(x),A.aa(x),A.af(x),0,0,0,0).aw(-5184e8),A.bd(A.ab(x),A.aa(x),A.af(x),0,0,0,0).aw(864e8))},
$S:0}
B.cN5.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunuSil",u),u,u,u,u,u,u,u,u,u)
x=A.c(this.a.e==null?A.a("\xd6\u011f\xfcn ve kalemleri silinir.",u):A.a("\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.cN3(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.c1U,u,u,u,new B.cN4(d),u,u)],y.p),x,u,u,!0,t)},
$S:12}
B.cN3.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.cN4.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.cNa.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=J.aS(a1)
if(d.gaa(a1)){d=A.j(a0).e
d===$&&A.d()
d=new A.br(C.R,A.i(d,"wellness.son7GundeOgun",e),e,new A.e("meals-empty",y.O))}else{x=y.p
w=A.b([],x)
for(d=d.gL(a1),v=this.a,u=y.O,t=y.f,s=this.b.ok,r=s.Q,s=s.x,q=y.N;d.k();){p=d.gu()
o=p.a
n=A.b([],x)
m=p.e
if(m!=null)n.push(new A.H(D.aC4,new B.S0(m,72,e),e))
m=A.k(["breakfast",A.a("Kahvalt\u0131",e),"lunch",A.a("\xd6\u011fle",e),"dinner",A.a("Ak\u015fam",e),"snack",A.a("Ara \xf6\u011f\xfcn",e)],q,q)
l=p.c
m=m.h(0,l)
if(m==null)m=l
l=p.b
k=B.a1I(l)
j=C.b.N(C.h.m(A.bO(l)),2,"0")
l=C.b.N(C.h.m(A.cu(l)),2,"0")
i=p.gc_t()
h=p.gc_s()
i=C.i.ac(i)===C.i.ac(h)?B.j9(i)+" kcal":B.j9(i)+"\u2013"+B.j9(h)+" kcal"
i=A.b([A.c(m+" \xb7 "+k+" "+(j+":"+l)+" \xb7 "+i,e,e,e,e,e,s,e,e,e),C.J],x)
for(m=p.f,l=m.length,g=0;g<m.length;m.length===l||(0,A.v)(m),++g){f=m[g]
k=C.i.ac(f.c)
j=f.d
h=f.e
j=C.i.ac(j)===C.i.ac(h)?B.j9(j)+" kcal":B.j9(j)+"\u2013"+B.j9(h)+" kcal"
h=f.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",e):""
i.push(A.c("\u2022 "+f.b+" "+k+" g \xb7 "+j+h,e,e,e,e,e,r,e,e,e))}m=p.d
if(m!=null)i.push(A.c(m,e,e,e,e,e,r,e,e,e))
n.push(new A.e_(1,C.aH,A.y(i,C.n,e,C.d,C.e,0,C.f),e))
m=a0.D(t)
m=m==null?e:m.f
m=(m==null?$.b8():m).e
m===$&&A.d()
n.push(A.b_(e,e,e,H.eO,e,e,new A.e("meal-edit-"+o,u),new B.cN8(v,a0,p),e,e,e,e,A.i(m,"wellness.duzenle",e),e))
m=a0.D(t)
m=m==null?e:m.f
m=(m==null?$.b8():m).e
m===$&&A.d()
n.push(A.b_(e,e,e,E.dU,e,e,new A.e("meal-delete-"+o,u),new B.cN9(v,p),e,e,e,e,A.i(m,"wellness.sil",e),e))
w.push(new A.c5(e,e,e,e,C.aC,new A.H(C.ag,A.ak(n,C.n,e,C.d,C.e,0,e),e),new A.e("meal-"+o,u)))}d=A.y(w,C.B,e,C.d,C.e,0,C.f)}return d},
$S:1866}
B.cN8.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.cN7(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cN7.prototype={
$1(d){var x=this.a
return new B.JL(x.b,x,null,null)},
$S:z+2}
B.cN9.prototype={
$0(){return this.a.qG(this.b)},
$S:0}
B.d2L.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.rl(u.a,v,C.i.ac(this.a.a.d*A.b9(d,C.dJ,y.w).w.b),new B.d2K(),C.dN,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.Bq(v,w==null?x.k2:w,!0)
break A}x=C.jk
break A}return x},
$S:1867}
B.d2K.prototype={
$3(d,e,f){return C.jk},
$S:123}
B.bUe.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lK(v).aMx(A.bd(A.ab(x),A.aa(x),A.af(x),0,0,0,0).aw(-11232e8),A.bd(A.ab(x),A.aa(x),A.af(x),0,0,0,0).aw(864e8))},
$S:0}
B.bUh.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.bUg(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bUg.prototype={
$1(d){return new B.Jw(new A.aC(Date.now(),0,!1),null)},
$S:z+3}
B.bUi.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.aS(e)
if(j.gaa(e)){j=A.j(d).e
j===$&&A.d()
j=new A.br(C.R,A.i(j,"wellness.son14GundeHareket",k),k,new A.e("activity-empty",y.O))}else{x=A.b([],y.p)
for(j=j.gL(e),w=this.a,v=y.N,u=y.X,t=y.O,s=y.f,r=y.s;j.k();){q=j.gu()
p=q.a
o=B.egz()
n=q.c
o=o.h(0,n)
if(o==null)o=n
n=A.k(["light",A.a("Hafif",k),"moderate",A.a("Orta",k),"vigorous",A.a("Yo\u011fun",k)],v,v)
m=q.d
n=n.h(0,m)
if(n==null)n=m
n=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.k(["x",o,"x2",n,"durationMin",q.e],v,u)),k,k,k,k,k,k,k,k,k)
o=q.b
o=A.b([B.a1I(o)+" "+(C.b.N(C.h.m(A.bO(o)),2,"0")+":"+C.b.N(C.h.m(A.cu(o)),2,"0"))],r)
m=q.f
if(m!=null)o.push(C.i.ah(m,1)+" km")
m=q.r
if(m!=null)o.push(A.a("{x} ad\u0131m",A.k(["x",B.j9(m)],v,u)))
m=q.w
l=q.x
o.push(A.a("{x} (yakla\u015f\u0131k)",A.k(["x",C.i.ac(m)===C.i.ac(l)?B.j9(m)+" kcal":B.j9(m)+"\u2013"+B.j9(l)+" kcal"],v,u)))
o=A.c(C.c.I(o," \xb7 "),k,k,k,k,k,k,k,k,k)
m=d.D(s)
m=m==null?k:m.f
m=(m==null?$.b8():m).e
m===$&&A.d()
x.push(new A.c5(k,k,k,k,C.aC,A.aM(!1,k,k,k,!0,k,k,k,!0,k,k,D.aLz,k,k,k,k,k,!1,k,k,k,k,k,o,k,n,k,A.b_(k,k,k,E.dU,k,k,new A.e("activity-delete-"+p,t),new B.bUf(w,d,q),k,k,k,k,A.i(m,"wellness.sil",k),k),k),new A.e("activity-"+p,t)))}j=A.y(x,C.w,k,C.d,C.e,0,C.f)}return j},
$S:1868}
B.bUf.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lK(s).aQE(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pe(r)
B.ix(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bU6.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bU7.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bUa.prototype={
$1(d){var x=this.a
return x.j(new B.bU9(x,d))},
$S:4}
B.bU9.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bUb.prototype={
$1(d){var x=this.a
return x.j(new B.bU8(x,d))},
$S:4}
B.bU8.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bUc.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.c5O.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.lK(w).aNW()},
$S:0}
B.c5P.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c5Q.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c5R.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c5I.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a2(x).i("cQ<1>")
x=A.a1(new A.cQ(x,w),w.i("aj.E"))
v.r=x},
$S:0}
B.c5L.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.fotografiSil",u),u,u,u,u,u,u,u,u,u)
x=A.j(d).e
x===$&&A.d()
x=A.c(A.i(x,"wellness.fotografVeBilgileriKalici",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.c5J(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.cog,u,u,u,new B.c5K(d),u,u)],y.p),x,u,u,!0,t)},
$S:12}
B.c5J.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.c5K.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.c5M.prototype={
$0(){var x=this.a
x.e.T(0,this.b.a)
x.f=null},
$S:0}
B.c5N.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c61.prototype={
$1(d){var x=this.a
return x.j(new B.c60(x,d))},
$S:19}
B.c60.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c62.prototype={
$1(d){var x=this.a
return x.j(new B.c6_(x,d))},
$S:19}
B.c6_.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c63.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.VD(t.c.aPM(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c64.prototype={
$1(d){var x=this.a
return x.j(new B.c5Z(x,d))},
$S:3}
B.c5Z.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c65.prototype={
$1(d){var x=this.a
return x.j(new B.c5Y(x,d))},
$S:3}
B.c5Y.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c66.prototype={
$1(d){var x=this.a
return x.j(new B.c5X(x,d))},
$S:3}
B.c5X.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c67.prototype={
$1(d){var x=this.a
return x.j(new B.c5W(x,d))},
$S:3}
B.c5W.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c68.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.aS(a3)
if(a1.gaa(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.br(C.R,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.az(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.k(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c5T(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.ak(A.b([t,A.er(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cAj,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gL(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.S0(o.c,184,e),C.a1,A.c(B.a1I(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.k(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.k(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.k(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.v)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.D(q)
k=k==null?e:k.f
k=(k==null?$.b8():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.D(q)
i=i==null?e:i.f
i=(i==null?$.b8():i).e
i===$&&A.d()
m.push(A.ak(A.b([new A.LP(l,new B.c5U(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.af3,new A.e("body-select-"+n,t)),k,C.hM,A.b_(e,e,e,E.dU,e,e,new A.e("body-delete-"+n,t),new B.c5V(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aD(200,e,new A.c5(e,e,e,e,C.A,new A.H(C.eM,A.y(m,C.n,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a7(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.gjy(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.k(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.v)(v),++j)x.push(new A.H(C.bC,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.H(C.bC,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.v)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.S0(g.c,160,e),A.c(B.a1I(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a7(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Yapay zek\xe2 ile g\xf6rsel ko\u015ful de\u011ferlendirmesi ba\u011fl\u0131 de\u011fil; sonu\xe7 kural tabanl\u0131d\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.b7(new A.H(C.L,A.y(x,C.n,e,C.d,C.e,0,C.f),e),e,e,e,D.cet,C.A,e)],d))}return A.y(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1869}
B.c5T.prototype={
$0(){return this.a.a50(this.b)},
$S:0}
B.c5U.prototype={
$1(d){var x=this.a
return x.j(new B.c5S(x,d,this.b))},
$S:19}
B.c5S.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.K(0,w.c.a)}else w.a.e.T(0,w.c.a)},
$S:0}
B.c5V.prototype={
$0(){return this.a.qG(this.b)},
$S:0}
B.dja.prototype={
$0(){return this.a},
$S:1870}
B.djb.prototype={
$0(){return this.a.gks().e?this.b:null},
$S:329}
B.dj9.prototype={
$1(d){var x,w,v,u,t=null,s=A.j(d).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.tumBeslenmeVerileriniSil",t),t,t,t,t,t,t,t,t,t)
x=A.c(A.a("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",t),t,t,t,t,t,t,t,t,t)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.dj7(d),t,t)
v=A.pK(A.x(d).ax.fy,t,t,t,t,t,t)
u=A.j(d).e
u===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(u,"wellness.kaliciOlarakSil",t),t,t,t,t,t,t,t,t,t),C.q,t,t,D.cbA,t,t,t,new B.dj8(d),t,v)],y.p),x,t,t,!0,s)},
$S:12}
B.dj7.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.dj8.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.dji.prototype={
$1(d){var x=this.a
return x.j(new B.djh(x,d,this.b))},
$S:2}
B.djh.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gks()
if(r.b){x=A.a1(q.gks().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gks().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bTZ(x)},
$S:0}
B.djj.prototype={
$1(d){var x=this.a
return x.j(new B.djg(x,d,this.b))},
$S:2}
B.djg.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gks()
if(r.b){x=A.a1(q.gks().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gks().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bU4(x)},
$S:0}
B.djk.prototype={
$1(d){var x=this.a
return x.j(new B.djf(x,d))},
$S:19}
B.djf.prototype={
$0(){var x=this.a,w=x.gks(),v=this.b===!0
return x.d=w.aPM(v,v&&null)},
$S:0}
B.djl.prototype={
$1(d){var x=this.a
return x.j(new B.dje(x,d))},
$S:2}
B.dje.prototype={
$0(){var x=this.a
return x.d=x.gks().aPH(this.b)},
$S:0}
B.djm.prototype={
$1(d){var x=this.a
return x.j(new B.djd(x,d))},
$S:2}
B.djd.prototype={
$0(){var x=this.a
return x.d=x.gks().bU0(this.b)},
$S:0}
B.djn.prototype={
$1(d){var x=this.a
return x.j(new B.djc(x,d))},
$S:48}
B.djc.prototype={
$0(){var x=this.a
return x.d=x.gks().bUK(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.asu.prototype,"gajI","a3j",4)
var u
w(u=B.arP.prototype,"gCk","iQ",1)
x(u,"gbaB","Yp",5)
v(u,"gbai",0,0,null,["$1$photo","$0"],["Ad","baj"],6,0,0)
w(u,"gbCb","pk",0)
w(u,"gb9U","Ym",0)
x(u=B.ama.prototype,"gbQ1","T2",7)
w(u,"gbag","bah",1)
w(u,"gT3","nC",0)
w(B.amc.prototype,"gCk","iQ",1)
w(B.agA.prototype,"gCk","iQ",1)
w(B.agy.prototype,"gT3","nC",0)
w(u=B.ahs.prototype,"gCk","iQ",1)
w(u,"gbQ2","Cl",0)
w(u=B.aqf.prototype,"gT3","nC",0)
w(u,"gbjl","O8",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Xb,B.yP])
w(B.JY,A.iP)
x(A.E,[B.Jp,B.arO,B.JL,B.amb,B.S0,B.agz,B.Jw,B.ahr,B.aqe])
x(A.G,[B.asu,B.arP,B.ama,B.amc,B.aXa,B.agA,B.agy,B.ahs,B.aqf])
x(A.dF,[B.dCI,B.dCL,B.dCN,B.dCK,B.dCJ,B.dxo,B.dxk,B.dxl,B.dxi,B.dxj,B.dxu,B.dxv,B.dxp,B.cnz,B.cMQ,B.cMP,B.cMR,B.cMS,B.cMW,B.cMZ,B.cMV,B.cMU,B.cN0,B.cMT,B.cN1,B.cN6,B.cN3,B.cN4,B.cN8,B.cN9,B.bUe,B.bUh,B.bUf,B.bU6,B.bU7,B.bU9,B.bU8,B.bUc,B.c5O,B.c5P,B.c5Q,B.c5R,B.c5I,B.c5J,B.c5K,B.c5M,B.c60,B.c6_,B.c63,B.c5Z,B.c5Y,B.c5X,B.c5W,B.c5T,B.c5S,B.c5V,B.dja,B.djb,B.dj7,B.dj8,B.djh,B.djg,B.djf,B.dje,B.djd,B.djc])
x(A.dc,[B.dCM,B.dxh,B.dxm,B.dxn,B.dxg,B.dxq,B.dxr,B.dxs,B.cny,B.cN2,B.cMY,B.cN_,B.cN5,B.cN7,B.d2K,B.bUg,B.bUa,B.bUb,B.c5L,B.c5N,B.c61,B.c62,B.c64,B.c65,B.c66,B.c67,B.c5U,B.dj9,B.dji,B.djj,B.djk,B.djl,B.djm,B.djn])
x(A.ex,[B.dxw,B.dxt,B.cMX,B.cNa,B.d2L,B.bUi,B.c68])
x(A.N,[B.aQD,B.b36])})()
A.da(b.typeUniverse,JSON.parse('{"arO":{"E":[],"r":[]},"JL":{"E":[],"r":[]},"amb":{"E":[],"r":[]},"S0":{"E":[],"r":[]},"agz":{"E":[],"r":[]},"Jw":{"E":[],"r":[]},"ahr":{"E":[],"r":[]},"aqe":{"E":[],"r":[]},"Jp":{"E":[],"r":[]},"asu":{"G":["Jp"]},"arP":{"G":["arO"]},"aQD":{"N":[],"r":[]},"b36":{"N":[],"r":[]},"ama":{"G":["JL"]},"amc":{"G":["amb"]},"aXa":{"G":["S0"]},"agA":{"G":["agz"]},"agy":{"G":["Jw"]},"ahs":{"G":["ahr"]},"aqf":{"G":["aqe"]}}'))
var y=(function rtii(){var x=A.V
return{f:x("iD"),r:x("ay<l>"),c:x("ay<D>"),W:x("z<vF>"),I:x("z<ay<l>>"),t:x("z<ay<D>>"),n:x("z<yP>"),s:x("z<l>"),p:x("z<r>"),G:x("yP"),w:x("hw"),K:x("R"),k:x("eD<u<vu>>"),V:x("eD<u<vF>>"),P:x("eD<u<yQ>>"),l:x("eD<u<A0>>"),m:x("eD<E6>"),v:x("U<l>"),N:x("l"),O:x("e<l>"),o:x("aga"),y:x("C"),z:x("@"),S:x("D"),X:x("R?"),E:x("Xb?"),U:x("+(lJ,l,Xb)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.asq=new A.aU(0,1/0,0,820)
D.aC4=new A.aB(0,0,12,0)
D.aHM=new A.W(61818,"MaterialIcons",!1)
D.Fc=new A.W(63165,"MaterialIcons",!1)
D.aJE=new A.W(983193,"MaterialIcons",!1)
D.aKq=new A.W(984725,"MaterialIcons",!1)
D.aHm=new A.W(61352,"MaterialIcons",!1)
D.aLb=new A.aI(D.aHm,null,null,null,null)
D.aJ7=new A.W(63160,"MaterialIcons",!1)
D.aLi=new A.aI(D.aJ7,null,null,null,null)
D.aLz=new A.aI(D.Fc,null,null,null,null)
D.aK5=new A.W(983659,"MaterialIcons",!1)
D.aM7=new A.aI(D.aK5,null,null,null,null)
D.aOb=new A.bN(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aSx=x([200,500],A.V("z<D>"))
D.aIv=new A.W(62541,"MaterialIcons",!1)
D.KK=new B.JY("Bug\xfcn",D.aIv,0,"today")
D.cKP=new B.JY("\xd6\u011f\xfcnler",C.ii,1,"meals")
D.cKN=new B.JY("Hareket",D.Fc,2,"activity")
D.cKM=new B.JY("V\xfccut foto\u011fraflar\u0131",C.EY,3,"body")
D.cKO=new B.JY("Ayarlar",C.x8,4,"settings")
D.b4i=x([D.KK,D.cKP,D.cKN,D.cKM,D.cKO],A.V("z<JY>"))
D.b8n=x([],y.W)
D.b8o=x([],A.V("z<Gu>"))
D.bek=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.c0r=new A.e("activity-editor",y.O)
D.c15=new A.e("act-intensity",y.O)
D.c1U=new A.e("meal-delete-confirm",y.O)
D.c2V=new A.e("activity-add",y.O)
D.c34=new A.e("wellness-add-activity",y.O)
D.c5i=new A.e("meal-photo-continue",y.O)
D.c72=new A.e("body-consent-save",y.O)
D.c8O=new A.e("meal-type",y.O)
D.c9H=new A.e("body-upload",y.O)
D.cai=new A.e("wellness-prev-day",y.O)
D.cbA=new A.e("wellness-delete-all-confirm",y.O)
D.cbG=new A.e("pref-weight",y.O)
D.cci=new A.e("wellness-error",y.O)
D.cdb=new A.e("meal-note",y.O)
D.cdd=new A.e("act-duration",y.O)
D.cdh=new A.e("body-consent",y.O)
D.cdq=new A.e("meal-manual-add",y.O)
D.cdA=new A.e("wellness-delete-all",y.O)
D.cep=new A.e("pref-retention",y.O)
D.cet=new A.e("body-compare-result",y.O)
D.cex=new A.e("wellness-day",y.O)
D.ceY=new A.e("meal-manual",y.O)
D.cfs=new A.e("act-steps",y.O)
D.chf=new A.e("meal-editor",y.O)
D.cir=new A.e("wellness-allergen-warnings",y.O)
D.cjz=new A.e("wellness-view",y.O)
D.cjA=new A.e("wellness-week",y.O)
D.ckI=new A.e("act-save",y.O)
D.clV=new A.e("wellness-add-meal",y.O)
D.cnq=new A.e("wellness-photo-meal",y.O)
D.cog=new A.e("body-delete-confirm",y.O)
D.cpw=new A.e("pref-body-consent",y.O)
D.cr6=new A.e("meal-save",y.O)
D.cuz=new A.e("act-kind",y.O)
D.cv8=new A.e("meal-food-search",y.O)
D.cvW=new A.e("meal-preview",y.O)
D.cwE=new A.e("body-gate",y.O)
D.cxp=new A.e("meal-photo-result",y.O)
D.cxK=new A.e("pref-photo-consent",y.O)
D.cyy=new A.e("body-adult",y.O)
D.czz=new A.e("act-distance",y.O)
D.czH=new A.e("photo-consent-grant",y.O)
D.cAb=new A.e("pref-water",y.O)
D.cAj=new A.e("body-compare",y.O)
D.cB3=new A.e("pref-save",y.O)
D.cBF=new A.e("meal-manual-name",y.O)
D.cCK=new A.e("pref-adult",y.O)
D.cF1=new A.e("wellness-next-day",y.O)
D.cHs=new B.agz(null)})()};
(a=>{a["qRPOXW7n52Rh9nbG3dPKTPoh5Mc="]=a.current})($__dart_deferred_initializers__);