((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,E,G,H,I,K,L,M,N,B={
eF8(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.YF(a2,a1,0,0,0)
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
return new B.YF(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
Pm(d){return B.eF9(d)},
eF9(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Pm=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.epP(d,null),$async$Pm)
case 8:x=7
return A.h(f.iQ(),$async$Pm)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pU(r))
x=10
return A.h(B.epP(d,p),$async$Pm)
case 10:x=9
return A.h(f.iQ(),$async$Pm)
case 9:o=f
x=11
return A.h(o.b.qH(C.Fb),$async$Pm)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eF8(J.uo(C.cL.gcZ(n)),m,l,q,r)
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
return A.p($async$Pm,w)},
YF:function YF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eqf(){var x=null,w=y.N
return A.l(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
eo3(){var x=null,w=y.N
return A.l(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
eo2(){var x=y.N
return A.l(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eTy(){var x=y.N
return A.l(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eTS(){var x=y.N
return A.l(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eTT(){var x=y.N
return A.l(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eWY(){var x=y.N
return A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
mh(d){var x,w,v,u=C.h.p(C.i.aa(d)),t=new A.dZ("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b3I(d,e){return C.i.aa(d)===C.i.aa(e)?B.mh(d)+" kcal":B.mh(d)+"\u2013"+B.mh(e)+" kcal"},
eDW(d,e,f,g){return new B.zM(null,null,null,g,d,f,e)},
zM:function zM(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pN(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.ar){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.aX){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a_){w=d.a
x=w
break A}}return x},
a3l(d){var x=null
return""+A.ah(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ab(d)-1]},
emx(d){return C.b.S(C.h.p(A.c_(d)),2,"0")+":"+C.b.S(C.h.p(A.cB(d)),2,"0")},
awY(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$awY=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.Bv("image/png,image/jpeg,image/webp"),$async$awY)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!N.Is.l(0,u)){u=A.k(d).e
u===$&&A.d()
A.ae(d,A.i(u,"wellness.yalnizcaJpegPngVeya",null))
v=null
x=1
break}t=r.c
if(t.length>5242880){u=A.k(d).e
u===$&&A.d()
A.ae(d,A.i(u,"wellness.fotografEnFazla5",null))
v=null
x=1
break}x=4
return A.h(B.Pm(t),$async$awY)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.k(d).e
u===$&&A.d()
A.ae(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.b9(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$awY,w)},
eK8(){return new B.Kk(null)},
KV:function KV(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Kk:function Kk(d){this.a=d},
auI:function auI(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dIf:function dIf(d,e){this.a=d
this.b=e},
dIj:function dIj(d,e){this.a=d
this.b=e},
dIi:function dIi(d,e){this.a=d
this.b=e},
dIk:function dIk(d){this.a=d},
dIh:function dIh(d){this.a=d},
dIg:function dIg(d,e){this.a=d
this.b=e},
au1:function au1(d,e,f){this.c=d
this.d=e
this.a=f},
au2:function au2(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dCQ:function dCQ(d,e){this.a=d
this.b=e},
dCJ:function dCJ(d,e){this.a=d
this.b=e},
dCO:function dCO(){},
dCM:function dCM(d){this.a=d},
dCN:function dCN(d){this.a=d},
dCP:function dCP(d,e){this.a=d
this.b=e},
dCK:function dCK(d){this.a=d},
dCL:function dCL(d){this.a=d},
dCI:function dCI(d){this.a=d},
dCW:function dCW(d){this.a=d},
dCX:function dCX(d){this.a=d},
dCY:function dCY(d,e){this.a=d
this.b=e},
dCS:function dCS(d){this.a=d},
dCT:function dCT(d){this.a=d},
dCU:function dCU(){},
dCV:function dCV(d){this.a=d},
dCR:function dCR(d,e,f){this.a=d
this.b=e
this.c=f},
aNW:function aNW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
coE:function coE(d,e){this.a=d
this.b=e},
coF:function coF(d,e){this.a=d
this.b=e},
b0F:function b0F(d,e){this.c=d
this.a=e},
KH:function KH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ao6:function ao6(d,e,f,g,h,i,j,k){var _=this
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
cPL:function cPL(d){this.a=d},
cPy:function cPy(d,e){this.a=d
this.b=e},
cPx:function cPx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPz:function cPz(d){this.a=d},
cPA:function cPA(d){this.a=d},
cPF:function cPF(){},
cPG:function cPG(d){this.a=d},
cPE:function cPE(d,e){this.a=d
this.b=e},
cPH:function cPH(d,e){this.a=d
this.b=e},
cPD:function cPD(d,e){this.a=d
this.b=e},
cPI:function cPI(d,e){this.a=d
this.b=e},
cPC:function cPC(d,e){this.a=d
this.b=e},
cPJ:function cPJ(d,e){this.a=d
this.b=e},
cPB:function cPB(d,e){this.a=d
this.b=e},
cPK:function cPK(d){this.a=d},
ao7:function ao7(d){this.a=d},
ao8:function ao8(){this.c=this.a=this.d=null},
cPM:function cPM(d,e){this.a=d
this.b=e},
cPR:function cPR(d,e){this.a=d
this.b=e},
cPQ:function cPQ(d,e,f){this.a=d
this.b=e
this.c=f},
cPO:function cPO(d,e,f){this.a=d
this.b=e
this.c=f},
cPN:function cPN(d){this.a=d},
cPP:function cPP(d,e){this.a=d
this.b=e},
Tb:function Tb(d,e,f){this.c=d
this.d=e
this.a=f},
aUv:function aUv(){this.c=this.a=this.d=null},
d6n:function d6n(d,e){this.a=d
this.b=e},
d6m:function d6m(){},
aih:function aih(d){this.a=d},
aii:function aii(){this.c=this.a=this.d=null},
bU_:function bU_(d,e){this.a=d
this.b=e},
bU3:function bU3(d,e){this.a=d
this.b=e},
bU2:function bU2(){},
bU4:function bU4(d){this.a=d},
bU1:function bU1(d,e){this.a=d
this.b=e},
bU0:function bU0(d,e,f){this.a=d
this.b=e
this.c=f},
Kr:function Kr(d,e){this.c=d
this.a=e},
aig:function aig(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bTS:function bTS(d){this.a=d},
bTT:function bTT(d){this.a=d},
bTW:function bTW(d){this.a=d},
bTV:function bTV(d,e){this.a=d
this.b=e},
bTX:function bTX(d){this.a=d},
bTU:function bTU(d,e){this.a=d
this.b=e},
bTY:function bTY(d){this.a=d},
aja:function aja(d,e,f){this.c=d
this.d=e
this.a=f},
ajb:function ajb(d,e){var _=this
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
c5S:function c5S(d){this.a=d},
c5T:function c5T(d){this.a=d},
c5U:function c5U(d){this.a=d},
c5V:function c5V(d){this.a=d},
c5P:function c5P(d,e,f){this.a=d
this.b=e
this.c=f},
c5Q:function c5Q(d,e){this.a=d
this.b=e},
c5R:function c5R(d,e){this.a=d
this.b=e},
c65:function c65(d){this.a=d},
c64:function c64(d,e){this.a=d
this.b=e},
c66:function c66(d){this.a=d},
c63:function c63(d,e){this.a=d
this.b=e},
c67:function c67(d){this.a=d},
c68:function c68(d){this.a=d},
c62:function c62(d,e){this.a=d
this.b=e},
c69:function c69(d){this.a=d},
c61:function c61(d,e){this.a=d
this.b=e},
c6a:function c6a(d){this.a=d},
c60:function c60(d,e){this.a=d
this.b=e},
c6b:function c6b(d){this.a=d},
c6_:function c6_(d,e){this.a=d
this.b=e},
c6c:function c6c(d,e){this.a=d
this.b=e},
c5X:function c5X(d,e){this.a=d
this.b=e},
c5Y:function c5Y(d,e){this.a=d
this.b=e},
c5W:function c5W(d,e,f){this.a=d
this.b=e
this.c=f},
c5Z:function c5Z(d,e){this.a=d
this.b=e},
asn:function asn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aso:function aso(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dnZ:function dnZ(d){this.a=d},
do_:function do_(d,e){this.a=d
this.b=e},
do6:function do6(d,e){this.a=d
this.b=e},
do5:function do5(d,e,f){this.a=d
this.b=e
this.c=f},
do7:function do7(d,e){this.a=d
this.b=e},
do4:function do4(d,e,f){this.a=d
this.b=e
this.c=f},
do8:function do8(d){this.a=d},
do3:function do3(d,e){this.a=d
this.b=e},
do9:function do9(d){this.a=d},
do2:function do2(d,e){this.a=d
this.b=e},
doa:function doa(d){this.a=d},
do1:function do1(d,e){this.a=d
this.b=e},
dob:function dob(d){this.a=d},
do0:function do0(d,e){this.a=d
this.b=e},
epP(d,e){return A.FZ(d,!0,null,e)},
mb(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.ar3:x}},D
J=c[1]
A=c[0]
C=c[2]
F=c[120]
E=c[147]
G=c[182]
H=c[128]
I=c[192]
K=c[169]
L=c[282]
M=c[155]
N=c[215]
B=a.updateHolder(c[14],B)
D=c[281]
B.YF.prototype={
aL(){var x=this
return A.l(["width",x.a,"height",x.b,"brightness",A.FY(C.i.ah(x.c,1)),"contrast",A.FY(C.i.ah(x.d,1)),"sharpness",A.FY(C.i.ah(x.e,1))],y.N,y.K)}}
B.zM.prototype={
aL(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.l(["food_id",w,"grams",t,"source","food_db"],v,u):A.l(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gabY(){var x,w,v=this,u=v.a
if(u!=null)return u.asg(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.KV.prototype={
O(){return"_Tab."+this.b}}
B.Kk.prototype={
B(){return new B.auI(D.Ki)}}
B.auI.prototype={
T(){var x=this
x.a5()
if(x.e==null&&x.f==null)x.Ri()},
Ri(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Ri=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.mb(o)
x=3
return A.h(t.aZB(),$async$Ri)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dIf(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aZW(),$async$Ri)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ae(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.l(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Ri,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aXL[x]
n.push(A.cJ(A.aL(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dIj(v,w),v.d===w,!1,u))}q=A.b([new A.bp(I.wB,q,u,new A.e("wellness-limits",r)),C.v,new A.uW(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bp(C.P,p,u,D.c3j))
else if(s==null){r=A.k(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.au1(s,v.gamn(),u)
break
case 1:n=new B.ao7(u)
break
case 2:n=D.cxJ
break
case 3:n=new B.aja(s,v.gamn(),u)
break
case 4:n=new B.asn(s,v.gamn(),new B.dIk(v),u)
break
default:n=u}q.push(new A.eI(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.B,D.cb1,C.d,C.e,0,C.f)},
a5w(d){return this.bP8(d)},
bP8(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a5w=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.mb(r).avU(d),$async$a5w)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pN(t)
if(s!=null){r=u.c
r.toString
A.ae(r,s)
v=!1
x=1
break}u.j(new B.dIg(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a5w,w)}}
B.au1.prototype={
B(){var x=new A.av(Date.now(),0,!1)
return new B.au2(A.ba(A.ad(x),A.ab(x),A.ah(x),0,0,0,0))},
Xy(d){return this.d.$1(d)}}
B.au2.prototype={
T(){this.a5()
if(this.e==null)this.hG()},
hG(){var x=this.c
x.toString
this.j(new B.dCQ(this,B.mb(x)))},
gaDm(){var x=new A.av(Date.now(),0,!1),w=this.d,v=new A.av(Date.now(),0,!1)
if(w.A(0,A.ba(A.ad(v),A.ab(v),A.ah(v),0,0,0,0)))w=x
else{w=this.d
w=A.ba(A.ad(w),A.ab(w),A.ah(w),12,0,0,0)}return w},
a_j(d){return this.bef(d)},
bef(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a_j=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.mb(r).aQ5(d),$async$a_j)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pN(t)
A.ae(r,s==null?""+d+" ml su eklendi.":s)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$a_j,w)},
zW(d){return this.bdY(d)},
bdX(){return this.zW(null)},
bdY(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$zW=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.mb(t)
t=v.c
t.toString
x=5
return A.h(A.bK(!0,new B.dCJ(v,d),t,y.y),$async$zW)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hG()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Wd(d.e),$async$zW)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$zW,w)},
os(){return this.bHo()},
bHo(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$os=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eH(null,null,!0,null,new B.dCO(),t,null,!0,!0,y.y),$async$os)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aT0(!0)
x=6
return A.h(u.a.Xy(i),$async$os)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.awY(t),$async$os)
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
o=B.mb(t)
x=8
return A.h(o.o4("meal",r,q),$async$os)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pN(n)
A.ae(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.b_d(t,p),$async$os)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Wd(t),$async$os)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pN(m)
A.ae(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eH(null,null,!0,null,new B.dCP(j,k),t,null,!0,!0,y.y),$async$os)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.zW(k),$async$os)
case 17:x=14
break
case 15:x=18
return A.h(o.Wd(k.e),$async$os)
case 18:j=u.c
if(j!=null){t=A.k(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$os,w)},
a_h(){var x=0,w=A.q(y.H),v=this,u
var $async$a_h=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bK(!0,new B.dCI(v),u,y.y),$async$a_h)
case 2:if(e===!0&&v.c!=null)v.hG()
return A.o(null,w)}})
return A.p($async$a_h,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.k(d).e
o===$&&A.d()
o=A.b0(q,q,K.rg,q,q,D.c1j,new B.dCW(r),q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.av(Date.now(),0,!1)
w=x.A(0,A.ba(A.ad(w),A.ab(w),A.ah(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.l(["x",B.a3l(x)],y.N,y.X)):B.a3l(x)
x=A.c(x,D.c5H,q,q,q,q,p.ok.w,q,q,q)
w=A.k(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.av(Date.now(),0,!1)
t=y.p
w=A.af(A.b([o,new A.eM(1,C.b5,x,q),A.b0(q,q,C.cd,q,q,D.cx6,v.A(0,A.ba(A.ad(u),A.ab(u),A.ah(u),0,0,0,0))?q:new B.dCX(r),q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.k(d).e
x===$&&A.d()
x=A.cv(C.aU,D.cdo,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbdW(),q)
o=A.k(d).e
o===$&&A.d()
o=A.c7(C.x2,D.ceY,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbHn(),q)
s=A.k(d).e
s===$&&A.d()
return A.y(A.b([w,C.o,A.a4(C.x,A.b([x,o,A.c7(D.aGG,D.bUZ,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbdw(),q)],t),C.z,q,8,8),C.G,new A.eu(r.e,new B.dCY(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCa(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aNW.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.coE(A.bb(d,C.b4,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b3I(m.c,m.d)
n=o.$5("energy",D.aD9,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.l(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.aa(m.e)
x=C.i.aa(m.f)
w=C.i.aa(m.r)
v=C.i.aa(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aF_,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.mh(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.l(["x",B.mh(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aNX[u]
s=""+t
x.push(A.jM(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.coF(this,t),r,r))}l=o.$6$action("water",D.aFL,"Su",v+" ml",l,new A.G(C.ae,A.a4(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b3I(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.l(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.l(["x",B.mh(v)],y.N,y.X)):""],y.N,y.X))}return A.a4(C.x,A.b([n,k,l,o.$5("activity",D.Ez,"Hareket",x,w),o.$5("variety",C.Qg,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.l(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b0F.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a3(x).i("cO<1>"),x=new A.cO(x,w),x=new A.aD(x,x.gH(0),w.i("aD<aj.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("aj.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a3l(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.l(["meals",p,"x",C.i.aa(o)===C.i.aa(n)?B.mh(o)+" kcal":B.mh(o)+"\u2013"+B.mh(n)+" kcal"],v,u))}k.push(A.aJ(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.D(A.b([p,A.a("{x} ml su",A.l(["x",B.mh(r.z)],v,u)),A.a("{activityMin} dk hareket",A.l(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.cb2,C.A,m)}}
B.KH.prototype={
B(){var x=$.H()
return new B.ao6(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b0f)}}
B.ao6.prototype={
gaov(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.c_(x)<11)v="breakfast"
else{if(A.c_(x)<16)x="lunch"
else x=A.c_(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
ac(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
n.an()
x=n.a.d
if(x!=null){w=x.d
if(w==null)w=""
n.e.sbm(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.zM(m,r,o<=0?C.yx:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zM(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cPL(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.H()
u.F$=0}t.N()},
UQ(d){return this.bqW(d)},
bqW(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$UQ=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.mb(s).aVy(d),$async$UQ)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cPy(u,t))
case 1:return A.o(v,w)}})
return A.p($async$UQ,w)},
bdV(){var x,w,v,u=this,t=u.r.a.a,s=A.cC(A.ap(t,",","."))
t=u.w.a.a
x=A.cC(A.ap(t,",","."))
t=u.x.a.a
w=A.cC(A.ap(t,",","."))
if(C.b.t(u.f.a.a).length===0||s==null||s<=0){t=u.c
t.toString
v=A.k(t).e
v===$&&A.d()
A.ae(t,A.i(v,"wellness.adVeGramGirin",null))
return}if(x==null||w==null||x<0||w<x){t=u.c
t.toString
v=A.k(t).e
v===$&&A.d()
A.ae(t,A.i(v,"wellness.enerjiAraliginiEnAz",null))
return}u.j(new B.cPx(u,s,x,w))},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.k(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cPz(u))
t=u.c
t.toString
t=B.mb(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gaov()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.avO(n?null:o.a,s,p,j,r,q,m),$async$mC)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cPA(u))
k=B.pN(l)
if(k!=null){j=u.c
j.toString
A.ae(j,k)
x=1
break}j=u.c
j.toString
t=A.k(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.ogunKaydedildi",null))
t=u.c
t.toString
A.Y(t,!1).a0(!0)
case 1:return A.o(v,w)}})
return A.p($async$mC,w)},
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cE(d,C.yx,new B.cPF()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.bA,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.gaov()
w=A.k(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.eqf(),u=new A.am(u,A.J(u).i("am<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.aw(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bE(w,x,!0,v,D.c_L,new B.cPG(g),u)
x=A.k(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.k,!1,f,!0,C.n,f,A.a0(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aL(C.fL,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cn1,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbVW(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.ae,new A.bp(C.P,w,f,f),f))
x.push(C.o)
w=A.b([],a3)
for(v=J.p_(g.Q,12),t=v.$ti,v=new A.aD(v,v.gH(0),t.i("aD<aj.E>")),r=y.O,t=t.i("aj.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.aa(q.e)+" g"
m=q.e
l=C.i.aa(m)
k=q.asg(m).a
m=q.asg(m).b
m=C.i.aa(k)===C.i.aa(m)?B.mh(k)+" kcal":B.mh(k)+"\u2013"+B.mh(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dWv(),A.a3(k).i("a9<1,j>")).D(0,", ")
w.push(A.aJ(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cPH(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,L.Rn,f))}x.push(new A.aE(f,180,A.bx(w,f,f,f,f,f,!1,!1),f))
x.push(C.bK)
w=A.k(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.k(a4).e
w===$&&A.d()
x.push(new A.G(new A.aA(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dJ(d,0,y.G),v=J.P(w.a),w=w.b,t=new A.dy(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aI(A.cb())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gabY().a
m=i.gabY().b
n=C.i.aa(n)===C.i.aa(m)?B.mh(n)+" kcal":B.mh(n)+"\u2013"+B.mh(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eW(f,!1,f,D.aJG,f,!1,f,C.h.p(C.i.aa(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cPI(p,g),f,f,f,f,f,C.p,C.q,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.cs():k).e
k===$&&A.d()
x.push(new A.G(C.ae,A.af(A.b([new A.e0(1,C.aH,n,f),new A.aE(90,f,m,f),A.b0(f,f,C.co,f,f,new A.e("meal-item-remove-"+l,r),new B.cPJ(p,g),f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.k(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.k(a4).e
t===$&&A.d()
t=A.b([new A.aE(200,f,A.Z(f,C.k,!1,f,!0,C.n,f,A.a0(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.ctF,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.b9("grams",g.r,"gram"),new A.b9("min",g.w,"en az kcal"),new A.b9("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aE(110,f,A.Z(f,C.k,!1,f,!0,C.n,f,A.a0(),o.b,f,f,f,f,f,2,new A.bX(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f))}r=A.k(a4).e
r===$&&A.d()
t.push(A.a5(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c4t,f,f,g.gbdU(),f,f))
x.push(A.hM(A.b([v,A.a4(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.c6b,f,!1,f,f,f,C.A,w))
w=A.k(a4).e
w===$&&A.d()
x.push(A.Z(f,C.k,!1,f,!0,C.n,f,A.a0(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c4d,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f))
a1.push(A.as(A.bx(x,f,f,f,f,f,!1,!1),1))
a1.push(C.o)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.l(["x",B.b3I(a0.a,a0.b)],u,y.X)),D.cnQ,f,f,f,f,a2,f,f,f))
a1.push(C.o)
a2=A.k(a4).e
a2===$&&A.d()
a2=A.a5(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cPK(a4),f,f)
d=g.at
x=d?f:g.gUR()
a1.push(A.af(A.b([a2,C.aa,A.aC(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.t,f,f,D.ciJ,f,f,f,x,f,f)],a3),C.w,f,C.dw,C.e,0,f))
return A.wK(f,f,new A.bQ(D.ane,new A.G(C.r,A.y(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.c8D,C.fW,f,f,f)}}
B.ao7.prototype={
B(){return new B.ao8()}}
B.ao8.prototype={
T(){this.a5()
if(this.d==null)this.hG()},
hG(){this.j(new B.cPM(this,new A.av(Date.now(),0,!1)))},
q2(d){return this.bnj(d)},
bnj(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q2=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=u.c
p.toString
t=A.k(p).e
t===$&&A.d()
t=A.i(t,"wellness.ogunuSil",null)
s=d.e==null?A.a("\xd6\u011f\xfcn ve kalemleri silinir.",null):A.a("\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",null)
r=u.c
r.toString
r=A.k(r).e
r===$&&A.d()
x=3
return A.h(A.d4(p,null,"meal-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$q2)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.mb(p).aU4(d),$async$q2)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pN(q)
A.ae(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q2,w)},
n(d){var x=A.x(d)
return new A.eu(this.d,new B.cPR(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCa(),null,y.P)}}
B.Tb.prototype={
B(){return new B.aUv()}}
B.aUv.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=B.mb(x).aZp(w.a.c)}},
n(d){var x=A.x(d),w=A.bf(10),v=this.a.d
return A.o2(w,new A.aE(v,v*1.25,A.bT(new B.d6n(this,x.ax),this.d,y.v),null),C.aJ)}}
B.aih.prototype={
B(){return new B.aii()}}
B.aii.prototype={
T(){this.a5()
if(this.d==null)this.hG()},
hG(){this.j(new B.bU_(this,new A.av(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.k(d).e
r===$&&A.d()
r=A.cv(C.aU,D.bUP,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bU3(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.k(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a4(C.x,A.b([r,A.kq(A.cw(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.a9,t,8,8),C.o,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.eu(u.d,new B.bU4(u),t,u.gCa(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.Kr.prototype={
B(){var x=$.H()
return new B.aig(new A.L(new A.ak("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.aig.prototype={
q(){var x=this,w=x.f,v=w.G$=$.H()
w.F$=0
w=x.r
w.G$=v
w.F$=0
w=x.w
w.G$=v
w.F$=0
x.N()},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:m=A.b5(u.f.a.a,null)
l=A.b5(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.k(t).e
s===$&&A.d()
A.ae(t,A.i(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bTS(u))
t=u.c
t.toString
t=B.mb(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.avF(A.cC(A.ap(p,",",".")),m,q,r,s,l),$async$mC)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bTT(u))
n=B.pN(o)
if(n!=null){t=u.c
t.toString
A.ae(t,n)
x=1
break}t=u.c
t.toString
s=A.k(t).e
s===$&&A.d()
A.ae(t,A.i(s,"wellness.hareketKaydedildi",null))
s=u.c
s.toString
A.Y(s,!1).a0(!0)
case 1:return A.o(v,w)}})
return A.p($async$mC,w)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.k(d).e
n===$&&A.d()
n=A.c(A.i(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.k(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.eo3(),t=new A.am(t,A.J(t).i("am<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.aw(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bE(w,x,!0,u,D.cmr,new B.bTW(p),t)
x=p.e
w=A.k(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.eo2(),q=new A.am(q,A.J(q).i("am<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.aw(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bE(w,x,!0,v,D.bT3,new B.bTX(p),t)
w=A.k(d).e
w===$&&A.d()
w=A.Z(o,C.k,!1,o,!0,C.n,o,A.a0(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c4f,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
v=A.k(d).e
v===$&&A.d()
v=A.Z(o,C.k,!1,o,!0,C.n,o,A.a0(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.crw,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
t=A.k(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.Z(o,C.k,!1,o,!0,C.n,o,A.a0(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c6L,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)],s),C.w,o,C.d,C.H,12,C.f)
v=A.k(d).e
v===$&&A.d()
v=A.a5(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bTY(d),o,o)
x=p.x?o:p.gUR()
w=A.k(d).e
w===$&&A.d()
return A.bH(A.b([v,A.aC(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.t,o,o,D.ccb,o,o,o,x,o,o)],s),new A.aE(420,o,t,o),o,D.bSm,!0,n)}}
B.aja.prototype={
B(){return new B.ajb(A.aM(y.N),D.b0e)},
Xy(d){return this.d.$1(d)}}
B.ajb.prototype={
gaPt(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a5()
if(x.d==null&&x.gaPt())x.hG()},
hG(){return this.j(new B.c5S(this))},
Cb(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Cb=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.awY(j),$async$Cb)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c5T(u))
j=u.c
j.toString
p=B.mb(j)
x=4
return A.h(p.o4("body",s,r),$async$Cb)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c5U(u))
j=u.c
j.toString
n=B.pN(o)
A.ae(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aPT(u.x,u.y,u.z,j,m,q,new A.av(n,0,!1)),$async$Cb)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Wd(j),$async$Cb)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c5V(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b6(k)
A.ae(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.l(["x",n.D(k," ")],y.N,y.X)))}else{j.toString
n=B.pN(l)
A.ae(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hG()
case 1:return A.o(v,w)}})
return A.p($async$Cb,w)},
a7k(d){return this.bkH(d)},
bkH(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a7k=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.P(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.mb(t).aSw(p[1].a,p[0].a),$async$a7k)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c5P(s,u,p))}else{p=B.pN(q)
A.ae(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a7k,w)},
q2(d){return this.bng(d)},
bng(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q2=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=u.c
p.toString
t=A.k(p).e
t===$&&A.d()
t=A.i(t,"wellness.fotografiSil",null)
s=u.c
s.toString
s=A.k(s).e
s===$&&A.d()
s=A.i(s,"wellness.fotografVeBilgileriKalici",null)
r=u.c
r.toString
r=A.k(r).e
r===$&&A.d()
x=3
return A.h(A.d4(p,null,"body-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$q2)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.mb(p).aU2(d),$async$q2)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pN(q)
A.ae(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c5Q(u,d))
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q2,w)},
a7l(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.am(f,A.J(f).i("am<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.aw(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aE(190,u,A.bE(t,g,!0,s,new A.e(d,y.O),new B.c5R(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaPt()){x=A.a(l,m)
w=n.Q
v=A.k(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fj(C.A,m,m,D.cqu,new B.c65(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c66(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fj(C.A,m,m,D.c4j,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.l(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c67(n):m
t=A.k(d).e
t===$&&A.d()
return A.y(A.b([new A.bp(C.r3,x,m,m),C.v,w,v,A.aC(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.t,m,m,D.bYY,m,m,m,u,m,m)],y.p),C.m,D.cow,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.k(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a7l("body-pose","Poz",B.eTy(),n.w,new B.c68(n))
t=n.a7l("body-distance","Kamera mesafesi",B.eTS(),n.x,new B.c69(n))
s=n.a7l("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eTT(),n.y,new B.c6a(n))
r=n.a7l("body-lighting",A.a("I\u015f\u0131k",m),B.eWY(),n.z,new B.c6b(n))
q=n.at
p=q?m:n.gbVX()
o=y.p
return A.y(A.b([new A.bp(C.r3,x,m,new A.e("body-limits",y.O)),C.v,w,C.J,v,C.o,A.a4(C.x,A.b([u,t,s,r,A.cv(D.aHw,D.c0F,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a9D,m,8,12),C.G,new A.eu(n.d,new B.c6c(n,k),m,n.gCa(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.asn.prototype={
B(){return new B.aso()},
Xy(d){return this.d.$1(d)},
c7q(){return this.e.$0()}}
B.aso.prototype={
gjl(){var x=this.d
return x===$?this.d=this.a.c:x},
gaot(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.L(new A.ak(x,C.D,C.C),$.H())}return w},
gaou(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ah(x,1)
if(x==null)x=""
w=$.H()
v.f!==$&&A.aB()
u=v.f=new A.L(new A.ak(x,C.D,C.C),w)}return u},
q(){var x=this.gaot(),w=$.H()
x.G$=w
x.F$=0
x=this.gaou()
x.G$=w
x.F$=0
this.N()},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gaot()
r=A.b5(C.b.t(s.a.a),null)
q=C.b.t(u.gaou().a.a)
p=A.cC(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ae(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjl().c0l(new B.dnZ(r),new B.do_(u,p))
x=3
return A.h(u.a.Xy(t),$async$mC)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.k(s).e
q===$&&A.d()
A.ae(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mC,w)},
Px(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Px=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=A.k(o).e
t===$&&A.d()
t=A.i(t,"wellness.tumBeslenmeVerileriniSil",null)
s=A.a("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",null)
r=u.c
r.toString
r=A.k(r).e
r===$&&A.d()
x=3
return A.h(A.d4(o,null,"wellness-delete-all-confirm",A.i(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$Px)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.mb(o).aU0(),$async$Px)
case 4:q=e
if(u.c==null){x=1
break}p=B.pN(q)
o=u.c
o.toString
t=p==null
A.ae(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.c7q()
case 1:return A.o(v,w)}})
return A.p($async$Px,w)},
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a0),d=A.k(a0).e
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
t.push(A.ez(f,new A.e("pref-allergen-"+p,r),o,new B.do6(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a4(C.x,t,C.z,f,6,6)
s=A.k(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b5i[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.ez(f,new A.e("pref-diet-"+m,r),l,new B.do7(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a4(C.x,o,C.z,f,6,6)
o=g.gaot()
l=A.k(a0).e
l===$&&A.d()
l=A.Z(f,C.k,!1,f,!0,C.n,f,A.a0(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cs8,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)
o=g.gjl()
k=A.k(a0).e
k===$&&A.d()
o=A.b([d,v,C.o,t,C.G,s,C.o,r,C.G,new A.aE(320,f,l,f),C.G,A.fj(C.A,f,f,D.cuM,new B.do8(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjl().e){d=g.gaou()
v=A.k(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.au,new A.aE(320,f,A.Z(f,C.k,!1,f,!0,C.n,f,A.a0(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c2H,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f),f))}d=g.gjl()
v=A.k(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.k(a0).e
t===$&&A.d()
o.push(A.cQ(C.A,f,D.cpE,new B.do9(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjl()
v=g.gjl().e?new B.doa(g):f
t=A.k(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cQ(C.A,f,D.ch7,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.o)
d=A.k(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjl()
v=A.b([],y.t)
for(s=y.S,r=A.bU([30,90,180,365,g.gjl().w],s),r=A.e6(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.aw(h,!0,A.c(A.a("{d} g\xfcn",A.l(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.af(A.b([d,H.fl(f,!1,!1,v,D.c5x,new B.dob(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.k(a0).e
d===$&&A.d()
o.push(A.aC(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.t,f,f,D.ct3,f,f,f,g.gUR(),f,f))
o.push(C.bu)
o.push(C.bK)
d=A.k(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.o)
x=A.vf(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.k(a0).e
w===$&&A.d()
o.push(A.c7(D.aGy,D.c4E,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbno(),x))
return A.y(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","KH(v)","Kr(v)","A<C>(AX)","A<~>(E)","A<~>({photo:I3?})","A<~>(j)"])
B.dIf.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pN(x)},
$S:0}
B.dIj.prototype={
$1(d){var x=this.a
return x.j(new B.dIi(x,this.b))},
$S:2}
B.dIi.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dIk.prototype={
$0(){var x=this.a
x.j(new B.dIh(x))},
$S:0}
B.dIh.prototype={
$0(){var x=this.a
x.e=C.a9B
x.d=D.Ki;++x.w},
$S:0}
B.dIg.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dCQ.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.axL(w.d.ap(-5184e8),w.d)
x=w.d
w.f=v.b1E(x,x.ap(864e8))},
$S:0}
B.dCJ.prototype={
$1(d){return new B.KH(this.a.gaDm(),null,this.b,null)},
$S:z+2}
B.dCO.prototype={
$1(d){var x,w,v,u=null,t=A.k(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.k(d).e
w===$&&A.d()
w=A.a5(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dCM(d),u,u)
v=A.k(d).e
v===$&&A.d()
return A.bH(A.b([w,A.aC(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.t,u,u,D.crE,u,u,u,new B.dCN(d),u,u)],y.p),new A.aE(520,u,x,u),u,u,!0,t)},
$S:40}
B.dCM.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dCN.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dCP.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.k(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.o2(A.bf(12),A.bki(x.b,r,C.d9,!1,180,r,r),C.aJ),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.G(C.bE,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.o)
w=x.a
t=C.i.aa(w.c)
w=C.i.ah(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.l(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cr(A.y(u,C.m,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.a0)
x=A.k(d).e
x===$&&A.d()
x=A.a5(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dCK(d),r,r)
w=A.k(d).e
w===$&&A.d()
return A.bH(A.b([x,A.aC(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.t,r,r,D.bXe,r,r,r,new B.dCL(d),r,r)],v),u,r,D.cpi,!1,q)},
$S:40}
B.dCK.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dCL.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dCI.prototype={
$1(d){return new B.Kr(this.a.gaDm(),null)},
$S:z+3}
B.dCW.prototype={
$0(){var x=this.a
x.d=x.d.ap(-864e8)
x.hG()},
$S:0}
B.dCX.prototype={
$0(){var x=this.a
x.d=x.d.ap(864e8)
x.hG()},
$S:0}
B.dCY.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a7H(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaK(u),s=this.a,r=y.p,q=A.b([new B.aNW(t,s.a.c.c,s.gbee(),v)],r),p=e.b
if(C.c.a7(p,new B.dCS(s))){x=A.a3(p)
w=x.i("eU<1,j>")
C.c.v(q,A.b([C.v,new A.bp(M.ib,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.l(["x",A.ea(new A.eU(new A.a6(p,new B.dCT(s),x.i("a6<1>")),new B.dCU(),w),w.i("ac.E")).D(0,", ")],y.N,y.X)),v,D.c9Q)],r))}q.push(C.v)
q.push(new A.eu(s.f,new B.dCV(s),v,v,v,y.l))
q.push(C.G)
s=A.k(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.l(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.o)
q.push(new B.b0F(u,v))
q.push(C.o)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.B,v,C.d,C.e,0,C.f)},
$S:1987}
B.dCS.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:636}
B.dCT.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:636}
B.dCU.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1989}
B.dCV.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b6(e)
if(q.gab(e))q=C.a_
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(F.Xo(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.c_(s)),2,"0")+":"+C.b.S(C.h.p(A.cB(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dCR(v,d,u),r,!1))}q=A.a4(C.x,x,C.z,r,6,6)}return q},
$S:1990}
B.dCR.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.mb(s).aUa(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pN(r)
A.ae(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.coE.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.af(A.b([A.aL(e,w.ax.b,x,x,18),C.aa,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.o,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aE(this.a,x,A.aS(new A.G(C.L,A.y(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1991}
B.coF.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cPL.prototype={
$1(d){return this.a.UQ("")},
$S:7}
B.cPy.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pN(x)},
$S:0}
B.cPx.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eDW(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bE(C.aD)},
$S:0}
B.cPz.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cPA.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cPF.prototype={
$2(d,e){return new A.B(d.a+e.gabY().a,d.b+e.gabY().b)},
$S:1992}
B.cPG.prototype={
$1(d){var x=this.a
return x.j(new B.cPE(x,d))},
$S:4}
B.cPE.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gaov():w},
$S:0}
B.cPH.prototype={
$0(){var x=this.a
return x.j(new B.cPD(x,this.b))},
$S:0}
B.cPD.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zM(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cPI.prototype={
$1(d){var x=A.cC(d)
if(x==null||x<=0)return
this.b.j(new B.cPC(this.a,x))},
$S:3}
B.cPC.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cPJ.prototype={
$0(){var x=this.b
return x.j(new B.cPB(this.a,x))},
$S:0}
B.cPB.prototype={
$0(){return C.c.fl(this.b.z,this.a.b)},
$S:0}
B.cPK.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.cPM.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.mb(v).aYc(A.ba(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ap(-5184e8),A.ba(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ap(864e8))},
$S:0}
B.cPR.prototype={
$2(d,e){var x
if(J.bk(e)){x=A.k(d).e
x===$&&A.d()
x=new A.bp(C.P,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bh(e,new B.cPQ(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1993}
B.cPQ.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.axg,new B.Tb(l,72,q),q))
l=d.c
x=B.eqf().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a3l(x)+" "+B.emx(x)+" \xb7 "+B.b3I(d.gc5J(),d.gc5I()),q,q,q,q,q,w.x,q,q,q),C.J],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.aa(u.c)
s=u.d
r=u.e
s=C.i.aa(s)===C.i.aa(r)?B.mh(s)+" kcal":B.mh(s)+"\u2013"+B.mh(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.as(A.y(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.k(n).e
l===$&&A.d()
x=this.a
m.push(A.b0(q,q,G.eF,q,q,new A.e("meal-edit-"+p,o),new B.cPO(x,n,d),q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.k(n).e
n===$&&A.d()
m.push(A.b0(q,q,E.dP,q,q,new A.e("meal-delete-"+p,o),new B.cPP(x,d),q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.G(C.ac,A.af(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.au,q)},
$S:1994}
B.cPO.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bK(!0,new B.cPN(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cPN.prototype={
$1(d){var x=this.a
return new B.KH(x.b,x,null,null)},
$S:z+2}
B.cPP.prototype={
$0(){return this.a.q2(this.b)},
$S:0}
B.d6n.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.qr(u.a,v,C.i.aa(this.a.a.d*A.bb(d,C.dF,y.w).w.b),new B.d6m(),C.d9,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.wE(v,w==null?x.k2:w,!0)
break A}x=C.jd
break A}return x},
$S:1995}
B.d6m.prototype={
$3(d,e,f){return C.jd},
$S:121}
B.bU_.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.mb(v).aPQ(A.ba(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ap(-11232e8),A.ba(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ap(864e8))},
$S:0}
B.bU3.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bK(!0,new B.bU2(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bU2.prototype={
$1(d){return new B.Kr(new A.av(Date.now(),0,!1),null)},
$S:z+3}
B.bU4.prototype={
$2(d,e){var x
if(J.bk(e)){x=A.k(d).e
x===$&&A.d()
x=new A.bp(C.P,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bh(e,new B.bU1(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:1996}
B.bU1.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.eo3().h(0,r)
r=q==null?r:q
q=d.d
x=B.eo2().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.l(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a3l(r)+" "+B.emx(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ah(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.l(["x",B.mh(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.l(["x",B.b3I(d.w,d.x)],x,w)))
r=A.c(C.c.D(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.k(x).e
w===$&&A.d()
return A.aS(A.aJ(!1,u,u,u,!0,u,u,u,!0,u,u,D.aGX,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.b0(u,u,E.dP,u,u,new A.e("activity-delete-"+t,s),new B.bU0(this.a,x,d),u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.au,u)},
$S:1997}
B.bU0.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.mb(s).aU_(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pN(r)
A.ae(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bTS.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bTT.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bTW.prototype={
$1(d){var x=this.a
return x.j(new B.bTV(x,d))},
$S:4}
B.bTV.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bTX.prototype={
$1(d){var x=this.a
return x.j(new B.bTU(x,d))},
$S:4}
B.bTU.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bTY.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.c5S.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.mb(w).aRf()},
$S:0}
B.c5T.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c5U.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c5V.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c5P.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a3(x).i("cO<1>")
x=A.a1(new A.cO(x,w),w.i("aj.E"))
v.r=x},
$S:0}
B.c5Q.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c5R.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c65.prototype={
$1(d){var x=this.a
return x.j(new B.c64(x,d))},
$S:17}
B.c64.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c66.prototype={
$1(d){var x=this.a
return x.j(new B.c63(x,d))},
$S:17}
B.c63.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c67.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.Xy(t.c.aT5(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c68.prototype={
$1(d){var x=this.a
return x.j(new B.c62(x,d))},
$S:3}
B.c62.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c69.prototype={
$1(d){var x=this.a
return x.j(new B.c61(x,d))},
$S:3}
B.c61.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c6a.prototype={
$1(d){var x=this.a
return x.j(new B.c60(x,d))},
$S:3}
B.c60.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c6b.prototype={
$1(d){var x=this.a
return x.j(new B.c6_(x,d))},
$S:3}
B.c6_.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c6c.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b6(a3)
if(a1.gab(a3)){a1=A.k(a2).e
a1===$&&A.d()
a0.push(new A.bp(C.P,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.as(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.l(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c5X(x,a3):e
r=A.k(a2).e
r===$&&A.d()
s=A.af(A.b([t,A.e8(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.csg,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.Tb(o.c,184,e),C.X,A.c(B.a3l(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.l(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.l(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.l(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.U(q)
k=k==null?e:k.f
k=(k==null?$.cs():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.U(q)
i=i==null?e:i.f
i=(i==null?$.cs():i).e
i===$&&A.d()
m.push(A.af(A.b([new A.ML(l,new B.c5Y(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a9H,new A.e("body-select-"+n,t)),k,C.hC,A.b0(e,e,E.dP,e,e,new A.e("body-delete-"+n,t),new B.c5Z(x,o),e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aE(200,e,new A.bD(e,e,e,e,C.A,new A.G(C.fF,A.y(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.o,A.a4(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghe(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.l(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.G(C.bA,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.bA,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.Tb(g.c,160,e),A.c(B.a3l(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a4(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.aS(new A.G(C.L,A.y(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c5D,C.A,e)],d))}return A.y(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1998}
B.c5X.prototype={
$0(){return this.a.a7k(this.b)},
$S:0}
B.c5Y.prototype={
$1(d){var x=this.a
return x.j(new B.c5W(x,d,this.b))},
$S:17}
B.c5W.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c5Z.prototype={
$0(){return this.a.q2(this.b)},
$S:0}
B.dnZ.prototype={
$0(){return this.a},
$S:1999}
B.do_.prototype={
$0(){return this.a.gjl().e?this.b:null},
$S:359}
B.do6.prototype={
$1(d){var x=this.a
return x.j(new B.do5(x,d,this.b))},
$S:2}
B.do5.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a1(q.gjl().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c_4(x)},
$S:0}
B.do7.prototype={
$1(d){var x=this.a
return x.j(new B.do4(x,d,this.b))},
$S:2}
B.do4.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a1(q.gjl().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c_b(x)},
$S:0}
B.do8.prototype={
$1(d){var x=this.a
return x.j(new B.do3(x,d))},
$S:17}
B.do3.prototype={
$0(){var x=this.a,w=x.gjl(),v=this.b===!0
return x.d=w.aT5(v,v&&null)},
$S:0}
B.do9.prototype={
$1(d){var x=this.a
return x.j(new B.do2(x,d))},
$S:2}
B.do2.prototype={
$0(){var x=this.a
return x.d=x.gjl().aT0(this.b)},
$S:0}
B.doa.prototype={
$1(d){var x=this.a
return x.j(new B.do1(x,d))},
$S:2}
B.do1.prototype={
$0(){var x=this.a
return x.d=x.gjl().c_7(this.b)},
$S:0}
B.dob.prototype={
$1(d){var x=this.a
return x.j(new B.do0(x,d))},
$S:49}
B.do0.prototype={
$0(){var x=this.a
return x.d=x.gjl().c_N(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.auI.prototype,"gamn","a5w",4)
var u
w(u=B.au2.prototype,"gCa","hG",1)
x(u,"gbee","a_j",5)
v(u,"gbdW",0,0,null,["$1$photo","$0"],["zW","bdX"],6,0,0)
w(u,"gbHn","os",0)
w(u,"gbdw","a_h",0)
x(u=B.ao6.prototype,"gbVW","UQ",7)
w(u,"gbdU","bdV",1)
w(u,"gUR","mC",0)
w(B.ao8.prototype,"gCa","hG",1)
w(B.aii.prototype,"gCa","hG",1)
w(B.aig.prototype,"gUR","mC",0)
w(u=B.ajb.prototype,"gCa","hG",1)
w(u,"gbVX","Cb",0)
w(u=B.aso.prototype,"gUR","mC",0)
w(u,"gbno","Px",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.YF,B.zM])
w(B.KV,A.j1)
x(A.D,[B.Kk,B.au1,B.KH,B.ao7,B.Tb,B.aih,B.Kr,B.aja,B.asn])
x(A.F,[B.auI,B.au2,B.ao6,B.ao8,B.aUv,B.aii,B.aig,B.ajb,B.aso])
x(A.ds,[B.dIf,B.dIi,B.dIk,B.dIh,B.dIg,B.dCQ,B.dCM,B.dCN,B.dCK,B.dCL,B.dCW,B.dCX,B.dCR,B.coF,B.cPy,B.cPx,B.cPz,B.cPA,B.cPE,B.cPH,B.cPD,B.cPC,B.cPJ,B.cPB,B.cPK,B.cPM,B.cPO,B.cPP,B.bU_,B.bU3,B.bU0,B.bTS,B.bTT,B.bTV,B.bTU,B.bTY,B.c5S,B.c5T,B.c5U,B.c5V,B.c5P,B.c5Q,B.c64,B.c63,B.c67,B.c62,B.c61,B.c60,B.c6_,B.c5X,B.c5W,B.c5Z,B.dnZ,B.do_,B.do5,B.do4,B.do3,B.do2,B.do1,B.do0])
x(A.d0,[B.dIj,B.dCJ,B.dCO,B.dCP,B.dCI,B.dCS,B.dCT,B.dCU,B.coE,B.cPL,B.cPG,B.cPI,B.cPQ,B.cPN,B.d6m,B.bU2,B.bU1,B.bTW,B.bTX,B.c5R,B.c65,B.c66,B.c68,B.c69,B.c6a,B.c6b,B.c5Y,B.do6,B.do7,B.do8,B.do9,B.doa,B.dob])
x(A.el,[B.dCY,B.dCV,B.cPF,B.cPR,B.d6n,B.bU4,B.c6c])
x(A.O,[B.aNW,B.b0F])})()
A.cW(b.typeUniverse,JSON.parse('{"au1":{"D":[],"r":[]},"KH":{"D":[],"r":[]},"ao7":{"D":[],"r":[]},"Tb":{"D":[],"r":[]},"aih":{"D":[],"r":[]},"Kr":{"D":[],"r":[]},"aja":{"D":[],"r":[]},"asn":{"D":[],"r":[]},"Kk":{"D":[],"r":[]},"auI":{"F":["Kk"]},"au2":{"F":["au1"]},"aNW":{"O":[],"r":[]},"b0F":{"O":[],"r":[]},"ao6":{"F":["KH"]},"ao8":{"F":["ao7"]},"aUv":{"F":["Tb"]},"aii":{"F":["aih"]},"aig":{"F":["Kr"]},"ajb":{"F":["aja"]},"aso":{"F":["asn"]}}'))
var y=(function rtii(){var x=A.T
return{T:x("pY"),f:x("jN"),r:x("aw<j>"),c:x("aw<E>"),W:x("z<wv>"),I:x("z<aw<j>>"),t:x("z<aw<E>>"),n:x("z<zM>"),s:x("z<j>"),p:x("z<r>"),G:x("zM"),z:x("tj"),w:x("hq"),K:x("R"),k:x("eu<u<pY>>"),V:x("eu<u<wv>>"),P:x("eu<u<tj>>"),l:x("eu<u<AW>>"),m:x("eu<F4>"),v:x("U<j>"),N:x("j"),O:x("e<j>"),o:x("ai_"),y:x("C"),A:x("@"),S:x("E"),X:x("R?"),E:x("YF?"),U:x("+(ma,j,YF)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ane=new A.aW(0,1/0,0,820)
D.axg=new A.aA(0,0,12,0)
D.aD9=new A.V(61818,"MaterialIcons",!1)
D.Ez=new A.V(63165,"MaterialIcons",!1)
D.aF_=new A.V(983193,"MaterialIcons",!1)
D.aFL=new A.V(984725,"MaterialIcons",!1)
D.aCL=new A.V(61352,"MaterialIcons",!1)
D.aGy=new A.aH(D.aCL,null,null,null,null)
D.aEr=new A.V(63160,"MaterialIcons",!1)
D.aGG=new A.aH(D.aEr,null,null,null,null)
D.aGX=new A.aH(D.Ez,null,null,null,null)
D.aFs=new A.V(983659,"MaterialIcons",!1)
D.aHw=new A.aH(D.aFs,null,null,null,null)
D.aJG=new A.bX(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aNX=x([200,500],A.T("z<E>"))
D.aDS=new A.V(62541,"MaterialIcons",!1)
D.Ki=new B.KV("Bug\xfcn",D.aDS,0,"today")
D.cB7=new B.KV("\xd6\u011f\xfcnler",C.i6,1,"meals")
D.cB5=new B.KV("Hareket",D.Ez,2,"activity")
D.cB4=new B.KV("V\xfccut foto\u011fraflar\u0131",C.Ek,3,"body")
D.cB6=new B.KV("Ayarlar",C.wV,4,"settings")
D.aXL=x([D.Ki,D.cB7,D.cB5,D.cB4,D.cB6],A.T("z<KV>"))
D.b0e=x([],y.W)
D.b0f=x([],A.T("z<Ho>"))
D.b5i=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bSm=new A.e("activity-editor",y.O)
D.bT3=new A.e("act-intensity",y.O)
D.bUP=new A.e("activity-add",y.O)
D.bUZ=new A.e("wellness-add-activity",y.O)
D.bXe=new A.e("meal-photo-continue",y.O)
D.bYY=new A.e("body-consent-save",y.O)
D.c_L=new A.e("meal-type",y.O)
D.c0F=new A.e("body-upload",y.O)
D.c1j=new A.e("wellness-prev-day",y.O)
D.c2H=new A.e("pref-weight",y.O)
D.c3j=new A.e("wellness-error",y.O)
D.c4d=new A.e("meal-note",y.O)
D.c4f=new A.e("act-duration",y.O)
D.c4j=new A.e("body-consent",y.O)
D.c4t=new A.e("meal-manual-add",y.O)
D.c4E=new A.e("wellness-delete-all",y.O)
D.c5x=new A.e("pref-retention",y.O)
D.c5D=new A.e("body-compare-result",y.O)
D.c5H=new A.e("wellness-day",y.O)
D.c6b=new A.e("meal-manual",y.O)
D.c6L=new A.e("act-steps",y.O)
D.c8D=new A.e("meal-editor",y.O)
D.c9Q=new A.e("wellness-allergen-warnings",y.O)
D.cb1=new A.e("wellness-view",y.O)
D.cb2=new A.e("wellness-week",y.O)
D.ccb=new A.e("act-save",y.O)
D.cdo=new A.e("wellness-add-meal",y.O)
D.ceY=new A.e("wellness-photo-meal",y.O)
D.ch7=new A.e("pref-body-consent",y.O)
D.ciJ=new A.e("meal-save",y.O)
D.cmr=new A.e("act-kind",y.O)
D.cn1=new A.e("meal-food-search",y.O)
D.cnQ=new A.e("meal-preview",y.O)
D.cow=new A.e("body-gate",y.O)
D.cpi=new A.e("meal-photo-result",y.O)
D.cpE=new A.e("pref-photo-consent",y.O)
D.cqu=new A.e("body-adult",y.O)
D.crw=new A.e("act-distance",y.O)
D.crE=new A.e("photo-consent-grant",y.O)
D.cs8=new A.e("pref-water",y.O)
D.csg=new A.e("body-compare",y.O)
D.ct3=new A.e("pref-save",y.O)
D.ctF=new A.e("meal-manual-name",y.O)
D.cuM=new A.e("pref-adult",y.O)
D.cx6=new A.e("wellness-next-day",y.O)
D.cxJ=new B.aih(null)})()};
(a=>{a["ycWH1LqLjvxrsWoZaygfLAcvzN4="]=a.current})($__dart_deferred_initializers__);