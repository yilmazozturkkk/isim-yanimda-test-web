((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,E,G,H,I,K,L,M,N,B={
eLP(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Ze(a2,a1,0,0,0)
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
return new B.Ze(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
PN(d){return B.eLQ(d)},
eLQ(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$PN=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.ewk(d,null),$async$PN)
case 8:x=7
return A.h(f.iQ(),$async$PN)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pY(r))
x=10
return A.h(B.ewk(d,p),$async$PN)
case 10:x=9
return A.h(f.iQ(),$async$PN)
case 9:o=f
x=11
return A.h(o.b.qN(C.Fj),$async$PN)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eLP(J.uw(C.cM.gcZ(n)),m,l,q,r)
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
return A.p($async$PN,w)},
Ze:function Ze(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ewM(){var x=null,w=y.N
return A.i(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
eux(){var x=null,w=y.N
return A.i(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
euw(){var x=y.N
return A.i(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
f_n(){var x=y.N
return A.i(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
f_H(){var x=y.N
return A.i(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
f_I(){var x=y.N
return A.i(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
f2N(){var x=y.N
return A.i(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
mq(d){var x,w,v,u=C.h.p(C.i.a9(d)),t=new A.e0("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b4Z(d,e){return C.i.a9(d)===C.i.a9(e)?B.mq(d)+" kcal":B.mq(d)+"\u2013"+B.mq(e)+" kcal"},
eKA(d,e,f,g){return new B.A_(null,null,null,g,d,f,e)},
A_:function A_(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pR(d){var x,w
A:{x=null
if(d instanceof A.F)break A
if(d instanceof A.aq){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.aX){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.X){w=d.a
x=w
break A}}return x},
a3W(d){var x=null
return""+A.ag(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.aa(d)-1]},
et_(d){return C.b.R(C.h.p(A.bY(d)),2,"0")+":"+C.b.R(C.h.p(A.cw(d)),2,"0")},
ay4(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$ay4=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.yI("image/png,image/jpeg,image/webp"),$async$ay4)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!N.ID.l(0,u)){u=A.l(d).e
u===$&&A.d()
A.ac(d,A.k(u,"wellness.yalnizcaJpegPngVeya",null))
v=null
x=1
break}t=r.c
if(t.length>5242880){u=A.l(d).e
u===$&&A.d()
A.ac(d,A.k(u,"wellness.fotografEnFazla5",null))
v=null
x=1
break}x=4
return A.h(B.PN(t),$async$ay4)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.l(d).e
u===$&&A.d()
A.ac(d,A.k(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.bc(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$ay4,w)},
eQR(){return new B.KB(null)},
La:function La(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
KB:function KB(d){this.a=d},
avL:function avL(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dNQ:function dNQ(d,e){this.a=d
this.b=e},
dNU:function dNU(d,e){this.a=d
this.b=e},
dNT:function dNT(d,e){this.a=d
this.b=e},
dNV:function dNV(d){this.a=d},
dNS:function dNS(d){this.a=d},
dNR:function dNR(d,e){this.a=d
this.b=e},
av3:function av3(d,e,f){this.c=d
this.d=e
this.a=f},
av4:function av4(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dIf:function dIf(d,e){this.a=d
this.b=e},
dI8:function dI8(d,e){this.a=d
this.b=e},
dId:function dId(){},
dIb:function dIb(d){this.a=d},
dIc:function dIc(d){this.a=d},
dIe:function dIe(d,e){this.a=d
this.b=e},
dI9:function dI9(d){this.a=d},
dIa:function dIa(d){this.a=d},
dI7:function dI7(d){this.a=d},
dIl:function dIl(d){this.a=d},
dIm:function dIm(d){this.a=d},
dIn:function dIn(d,e){this.a=d
this.b=e},
dIh:function dIh(d){this.a=d},
dIi:function dIi(d){this.a=d},
dIj:function dIj(){},
dIk:function dIk(d){this.a=d},
dIg:function dIg(d,e,f){this.a=d
this.b=e
this.c=f},
aP1:function aP1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cqL:function cqL(d,e){this.a=d
this.b=e},
cqM:function cqM(d,e){this.a=d
this.b=e},
b1U:function b1U(d,e){this.c=d
this.a=e},
KX:function KX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ap2:function ap2(d,e,f,g,h,i,j,k){var _=this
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
cTd:function cTd(d){this.a=d},
cT0:function cT0(d,e){this.a=d
this.b=e},
cT_:function cT_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cT1:function cT1(d){this.a=d},
cT2:function cT2(d){this.a=d},
cT7:function cT7(){},
cT8:function cT8(d){this.a=d},
cT6:function cT6(d,e){this.a=d
this.b=e},
cT9:function cT9(d,e){this.a=d
this.b=e},
cT5:function cT5(d,e){this.a=d
this.b=e},
cTa:function cTa(d,e){this.a=d
this.b=e},
cT4:function cT4(d,e){this.a=d
this.b=e},
cTb:function cTb(d,e){this.a=d
this.b=e},
cT3:function cT3(d,e){this.a=d
this.b=e},
cTc:function cTc(d){this.a=d},
ap3:function ap3(d){this.a=d},
ap4:function ap4(){this.c=this.a=this.d=null},
cTe:function cTe(d,e){this.a=d
this.b=e},
cTj:function cTj(d,e){this.a=d
this.b=e},
cTi:function cTi(d,e,f){this.a=d
this.b=e
this.c=f},
cTg:function cTg(d,e,f){this.a=d
this.b=e
this.c=f},
cTf:function cTf(d){this.a=d},
cTh:function cTh(d,e){this.a=d
this.b=e},
TI:function TI(d,e,f){this.c=d
this.d=e
this.a=f},
aVH:function aVH(){this.c=this.a=this.d=null},
dax:function dax(d,e){this.a=d
this.b=e},
daw:function daw(){},
aj4:function aj4(d){this.a=d},
aj5:function aj5(){this.c=this.a=this.d=null},
bVA:function bVA(d,e){this.a=d
this.b=e},
bVE:function bVE(d,e){this.a=d
this.b=e},
bVD:function bVD(){},
bVF:function bVF(d){this.a=d},
bVC:function bVC(d,e){this.a=d
this.b=e},
bVB:function bVB(d,e,f){this.a=d
this.b=e
this.c=f},
KI:function KI(d,e){this.c=d
this.a=e},
aj3:function aj3(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bVs:function bVs(d){this.a=d},
bVt:function bVt(d){this.a=d},
bVw:function bVw(d){this.a=d},
bVv:function bVv(d,e){this.a=d
this.b=e},
bVx:function bVx(d){this.a=d},
bVu:function bVu(d,e){this.a=d
this.b=e},
bVy:function bVy(d){this.a=d},
ajY:function ajY(d,e,f){this.c=d
this.d=e
this.a=f},
ajZ:function ajZ(d,e){var _=this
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
c7t:function c7t(d){this.a=d},
c7u:function c7u(d){this.a=d},
c7v:function c7v(d){this.a=d},
c7w:function c7w(d){this.a=d},
c7q:function c7q(d,e,f){this.a=d
this.b=e
this.c=f},
c7r:function c7r(d,e){this.a=d
this.b=e},
c7s:function c7s(d,e){this.a=d
this.b=e},
c7H:function c7H(d){this.a=d},
c7G:function c7G(d,e){this.a=d
this.b=e},
c7I:function c7I(d){this.a=d},
c7F:function c7F(d,e){this.a=d
this.b=e},
c7J:function c7J(d){this.a=d},
c7K:function c7K(d){this.a=d},
c7E:function c7E(d,e){this.a=d
this.b=e},
c7L:function c7L(d){this.a=d},
c7D:function c7D(d,e){this.a=d
this.b=e},
c7M:function c7M(d){this.a=d},
c7C:function c7C(d,e){this.a=d
this.b=e},
c7N:function c7N(d){this.a=d},
c7B:function c7B(d,e){this.a=d
this.b=e},
c7O:function c7O(d,e){this.a=d
this.b=e},
c7y:function c7y(d,e){this.a=d
this.b=e},
c7z:function c7z(d,e){this.a=d
this.b=e},
c7x:function c7x(d,e,f){this.a=d
this.b=e
this.c=f},
c7A:function c7A(d,e){this.a=d
this.b=e},
atm:function atm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
atn:function atn(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dsF:function dsF(d){this.a=d},
dsG:function dsG(d,e){this.a=d
this.b=e},
dsN:function dsN(d,e){this.a=d
this.b=e},
dsM:function dsM(d,e,f){this.a=d
this.b=e
this.c=f},
dsO:function dsO(d,e){this.a=d
this.b=e},
dsL:function dsL(d,e,f){this.a=d
this.b=e
this.c=f},
dsP:function dsP(d){this.a=d},
dsK:function dsK(d,e){this.a=d
this.b=e},
dsQ:function dsQ(d){this.a=d},
dsJ:function dsJ(d,e){this.a=d
this.b=e},
dsR:function dsR(d){this.a=d},
dsI:function dsI(d,e){this.a=d
this.b=e},
dsS:function dsS(d){this.a=d},
dsH:function dsH(d,e){this.a=d
this.b=e},
ewk(d,e){return A.Gc(d,!0,null,e)},
mk(d){var x=d.V(y.o)
x=x==null?null:x.f
return x==null?C.art:x}},D
J=c[1]
A=c[0]
C=c[2]
F=c[127]
E=c[155]
G=c[190]
H=c[135]
I=c[200]
K=c[177]
L=c[294]
M=c[163]
N=c[225]
B=a.updateHolder(c[14],B)
D=c[293]
B.Ze.prototype={
aL(){var x=this
return A.i(["width",x.a,"height",x.b,"brightness",A.Gb(C.i.ah(x.c,1)),"contrast",A.Gb(C.i.ah(x.d,1)),"sharpness",A.Gb(C.i.ah(x.e,1))],y.N,y.K)}}
B.A_.prototype={
aL(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.i(["food_id",w,"grams",t,"source","food_db"],v,u):A.i(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gady(){var x,w,v=this,u=v.a
if(u!=null)return u.au5(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.La.prototype={
P(){return"_Tab."+this.b}}
B.KB.prototype={
B(){return new B.avL(D.Kt)}}
B.avL.prototype={
T(){var x=this
x.a3()
if(x.e==null&&x.f==null)x.Si()},
Si(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Si=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.mk(o)
x=3
return A.h(t.b0J(),$async$Si)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dNQ(u,s))
x=!u.r&&s instanceof A.F?4:5
break
case 4:u.r=!0
x=6
return A.h(t.b13(),$async$Si)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.F){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ac(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.i(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Si,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aYf[x]
n.push(A.cH(A.aL(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dNU(v,w),v.d===w,!1,u))}q=A.b([new A.bj(I.wE,q,u,new A.e("wellness-limits",r)),C.w,new A.v3(n,p.a,C.B,8,u),C.F],o)
p=v.f
if(p!=null)q.push(new A.bj(C.N,p,u,D.c5m))
else if(s==null){r=A.l(d).e
r===$&&A.d()
q.push(A.c(A.k(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.av3(s,v.gao3(),u)
break
case 1:n=new B.ap3(u)
break
case 2:n=D.cAC
break
case 3:n=new B.ajY(s,v.gao3(),u)
break
case 4:n=new B.atm(s,v.gao3(),new B.dNV(v),u)
break
default:n=u}q.push(new A.eK(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.z,D.cdi,C.d,C.e,0,C.f)},
a6Z(d){return this.bSt(d)},
bSt(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a6Z=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.mk(r).axI(d),$async$a6Z)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pR(t)
if(s!=null){r=u.c
r.toString
A.ac(r,s)
v=!1
x=1
break}u.j(new B.dNR(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a6Z,w)}}
B.av3.prototype={
B(){var x=new A.aw(Date.now(),0,!1)
return new B.av4(A.bd(A.ad(x),A.aa(x),A.ag(x),0,0,0,0))},
YO(d){return this.d.$1(d)}}
B.av4.prototype={
T(){this.a3()
if(this.e==null)this.hG()},
hG(){var x=this.c
x.toString
this.j(new B.dIf(this,B.mk(x)))},
gaFc(){var x=new A.aw(Date.now(),0,!1),w=this.d,v=new A.aw(Date.now(),0,!1)
if(w.A(0,A.bd(A.ad(v),A.aa(v),A.ag(v),0,0,0,0)))w=x
else{w=this.d
w=A.bd(A.ad(w),A.aa(w),A.ag(w),12,0,0,0)}return w},
a0z(d){return this.bgy(d)},
bgy(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a0z=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.mk(r).aS9(d),$async$a0z)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pR(t)
A.ac(r,s==null?""+d+" ml su eklendi.":s)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$a0z,w)},
Aa(d){return this.bgd(d)},
bgc(){return this.Aa(null)},
bgd(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$Aa=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.mk(t)
t=v.c
t.toString
x=5
return A.h(A.bA(!0,new B.dI8(v,d),t,y.y),$async$Aa)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hG()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Xr(d.e),$async$Aa)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$Aa,w)},
ou(){return this.bKz()},
bKz(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ou=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eJ(null,null,!0,null,new B.dId(),t,null,!0,!0,y.y),$async$ou)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aV7(!0)
x=6
return A.h(u.a.YO(i),$async$ou)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.ay4(t),$async$ou)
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
o=B.mk(t)
x=8
return A.h(o.o6("meal",r,q),$async$ou)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.F)){j=B.pR(n)
A.ac(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.b1m(t,p),$async$ou)
case 9:m=e
l=!(m instanceof A.F)
x=l?10:11
break
case 10:x=12
return A.h(o.Xr(t),$async$ou)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pR(m)
A.ac(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eJ(null,null,!0,null,new B.dIe(j,k),t,null,!0,!0,y.y),$async$ou)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.Aa(k),$async$ou)
case 17:x=14
break
case 15:x=18
return A.h(o.Xr(k.e),$async$ou)
case 18:j=u.c
if(j!=null){t=A.l(j).e
t===$&&A.d()
A.ac(j,A.k(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$ou,w)},
a0w(){var x=0,w=A.q(y.H),v=this,u
var $async$a0w=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bA(!0,new B.dI7(v),u,y.y),$async$a0w)
case 2:if(e===!0&&v.c!=null)v.hG()
return A.o(null,w)}})
return A.p($async$a0w,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.l(d).e
o===$&&A.d()
o=A.aW(q,q,K.oc,q,q,D.c3e,new B.dIl(r),q,q,q,A.k(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aw(Date.now(),0,!1)
w=x.A(0,A.bd(A.ad(w),A.aa(w),A.ag(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.i(["x",B.a3W(x)],y.N,y.X)):B.a3W(x)
x=A.c(x,D.c7O,q,q,q,q,p.ok.w,q,q,q)
w=A.l(d).e
w===$&&A.d()
w=A.k(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aw(Date.now(),0,!1)
t=y.p
w=A.af(A.b([o,new A.eI(1,C.b4,x,q),A.aW(q,q,C.bY,q,q,D.cA_,v.A(0,A.bd(A.ad(u),A.aa(u),A.ag(u),0,0,0,0))?q:new B.dIm(r),q,q,q,w,q)],t),C.v,q,C.d,C.e,0,q)
x=A.l(d).e
x===$&&A.d()
x=A.cu(C.aG,D.cfJ,A.c(A.k(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbgb(),q)
o=A.l(d).e
o===$&&A.d()
o=A.bX(C.x6,D.chk,A.c(A.k(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbKy(),q)
s=A.l(d).e
s===$&&A.d()
return A.y(A.b([w,C.o,A.a5(C.x,A.b([x,o,A.bX(D.aH8,D.bWx,A.c(A.k(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbfJ(),q)],t),C.y,q,8,8),C.F,new A.ed(r.e,new B.dIn(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCz(),q,y.m)],t),C.z,q,C.d,C.e,0,C.f)}}
B.aP1.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cqL(A.be(d,C.b3,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b4Z(m.c,m.d)
n=o.$5("energy",D.aDy,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.i(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.a9(m.e)
x=C.i.a9(m.f)
w=C.i.a9(m.r)
v=C.i.a9(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aFp,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.mq(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.i(["x",B.mq(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aOq[u]
s=""+t
x.push(A.jZ(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cqM(this,t),r,r))}l=o.$6$action("water",D.aG9,"Su",v+" ml",l,new A.H(C.ae,A.a5(C.x,x,C.y,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b4Z(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.i(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.i(["x",B.mq(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.EF,"Hareket",x,w),o.$5("variety",C.Qp,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.i(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.y,r,12,12)}}
B.b1U.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a4(x).i("cP<1>"),x=new A.cP(x,w),x=new A.aD(x,x.gH(0),w.i("aD<aj.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("aj.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a3W(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.i(["meals",p,"x",C.i.a9(o)===C.i.a9(n)?B.mq(o)+" kcal":B.mq(o)+"\u2013"+B.mq(n)+" kcal"],v,u))}k.push(A.aI(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.D(A.b([p,A.a("{x} ml su",A.i(["x",B.mq(r.z)],v,u)),A.a("{activityMin} dk hareket",A.i(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aR(A.y(k,C.v,m,C.d,C.e,0,C.f),m,m,m,D.cdj,C.B,m)}}
B.KX.prototype={
B(){var x=$.I()
return new B.ap2(new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),A.b([],y.n),D.b0K)}}
B.ap2.prototype={
gaqk(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.bY(x)<11)v="breakfast"
else{if(A.bY(x)<16)x="lunch"
else x=A.bY(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
ac(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
n.an()
x=n.a.d
if(x!=null){w=x.d
if(w==null)w=""
n.e.sbk(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.A_(m,r,o<=0?C.yD:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.A_(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aS.id$.push(new B.cTd(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.F$=$.I()
u.E$=0}t.N()},
W2(d){return this.btS(d)},
btS(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$W2=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.mk(s).aXF(d),$async$W2)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cT0(u,t))
case 1:return A.o(v,w)}})
return A.p($async$W2,w)},
bga(){var x,w,v,u=this,t=u.r.a.a,s=A.d5(A.at(t,",","."))
t=u.w.a.a
x=A.d5(A.at(t,",","."))
t=u.x.a.a
w=A.d5(A.at(t,",","."))
if(C.b.t(u.f.a.a).length===0||s==null||s<=0){t=u.c
t.toString
v=A.l(t).e
v===$&&A.d()
A.ac(t,A.k(v,"wellness.adVeGramGirin",null))
return}if(x==null||w==null||x<0||w<x){t=u.c
t.toString
v=A.l(t).e
v===$&&A.d()
A.ac(t,A.k(v,"wellness.enerjiAraliginiEnAz",null))
return}u.j(new B.cT_(u,s,x,w))},
mD(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mD=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.l(j).e
t===$&&A.d()
A.ac(j,A.k(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cT1(u))
t=u.c
t.toString
t=B.mk(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gaqk()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.axC(n?null:o.a,s,p,j,r,q,m),$async$mD)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cT2(u))
k=B.pR(l)
if(k!=null){j=u.c
j.toString
A.ac(j,k)
x=1
break}j=u.c
j.toString
t=A.l(j).e
t===$&&A.d()
A.ac(j,A.k(t,"wellness.ogunKaydedildi",null))
t=u.c
t.toString
A.Y(t,!1).a1(!0)
case 1:return A.o(v,w)}})
return A.p($async$mD,w)},
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.ct(d,C.yD,new B.cT7()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.H(C.bA,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.w)
x=g.gaqk()
w=A.l(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.ewM(),u=new A.al(u,A.K(u).i("al<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.au(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.E,f,t))}u=y.N
v=A.bG(w,x,!0,v,D.c1A,new B.cT8(g),u)
x=A.l(a4).e
x===$&&A.d()
x=A.b([v,C.w,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aL(C.fO,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cpI,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbZz(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.H(C.ae,new A.bj(C.N,w,f,f),f))
x.push(C.o)
w=A.b([],a3)
for(v=J.p2(g.Q,12),t=v.$ti,v=new A.aD(v,v.gH(0),t.i("aD<aj.E>")),r=y.O,t=t.i("aj.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.a9(q.e)+" g"
m=q.e
l=C.i.a9(m)
k=q.au5(m).a
m=q.au5(m).b
m=C.i.a9(k)===C.i.a9(m)?B.mq(k)+" kcal":B.mq(k)+"\u2013"+B.mq(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.e1L(),A.a4(k).i("a9<1,j>")).D(0,", ")
w.push(A.aI(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cT9(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,L.RA,f))}x.push(new A.aF(f,180,A.bs(w,f,f,f,f,f,!1,!1),f))
x.push(C.bL)
w=A.l(a4).e
w===$&&A.d()
x.push(A.c(A.k(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.l(a4).e
w===$&&A.d()
x.push(new A.H(new A.aA(0,8,0,8),A.c(A.k(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dD(d,0,y.G),v=J.N(w.a),w=w.b,t=new A.dq(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aJ(A.c9())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gady().a
m=i.gady().b
n=C.i.a9(n)===C.i.a9(m)?B.mq(n)+" kcal":B.mq(n)+"\u2013"+B.mq(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eV(f,!1,f,D.aK9,f,!1,f,C.h.p(C.i.a9(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a6,f,1,f,!1,new B.cTa(p,g),f,f,f,f,f,C.p,C.q,f,f)
l=p.b
k=a4.V(q)
k=k==null?f:k.f
k=(k==null?$.cq():k).e
k===$&&A.d()
x.push(new A.H(C.ae,A.af(A.b([new A.dQ(1,C.az,n,f),new A.aF(90,f,m,f),A.aW(f,f,C.bM,f,f,new A.e("meal-item-remove-"+l,r),new B.cTb(p,g),f,f,f,A.k(k,"wellness.kaldir",f),f)],a3),C.v,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.w)
w=A.l(a4).e
w===$&&A.d()
w=A.c(A.k(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.l(a4).e
t===$&&A.d()
t=A.b([new A.aF(200,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cww,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.bc("grams",g.r,"gram"),new A.bc("min",g.w,"en az kcal"),new A.bc("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aF(110,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),o.b,f,f,f,f,f,2,new A.bW(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f))}r=A.l(a4).e
r===$&&A.d()
t.push(A.a3(A.c(A.k(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c6z,f,f,g.gbg9(),f,f))
x.push(A.hS(A.b([v,A.a5(C.x,t,C.y,f,8,8)],a3),f,f,f,!1,D.c8i,f,!1,f,f,f,C.B,w))
w=A.l(a4).e
w===$&&A.d()
x.push(A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c6i,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f))
a1.push(A.as(A.bs(x,f,f,f,f,f,!1,!1),1))
a1.push(C.o)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.i(["x",B.b4Z(a0.a,a0.b)],u,y.X)),D.cqy,f,f,f,f,a2,f,f,f))
a1.push(C.o)
a2=A.l(a4).e
a2===$&&A.d()
a2=A.a3(A.c(A.k(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cTc(a4),f,f)
d=g.at
x=d?f:g.gW3()
a1.push(A.af(A.b([a2,C.ac,A.ax(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.t,f,f,D.clg,f,f,f,x,f,f)],a3),C.v,f,C.dx,C.e,0,f))
return A.wT(f,f,new A.bQ(D.anz,new A.H(C.r,A.y(a1,C.z,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.caO,C.h_,f,f,f)}}
B.ap3.prototype={
B(){return new B.ap4()}}
B.ap4.prototype={
T(){this.a3()
if(this.d==null)this.hG()},
hG(){this.j(new B.cTe(this,new A.aw(Date.now(),0,!1)))},
q6(d){return this.bpR(d)},
bpR(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q6=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=u.c
p.toString
t=A.l(p).e
t===$&&A.d()
t=A.k(t,"wellness.ogunuSil",null)
s=d.e==null?A.a("\xd6\u011f\xfcn ve kalemleri silinir.",null):A.a("\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",null)
r=u.c
r.toString
r=A.l(r).e
r===$&&A.d()
x=3
return A.h(A.cS(p,null,"meal-delete-confirm",A.k(r,"wellness.sil",null),!1,s,t),$async$q6)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.mk(p).aWb(d),$async$q6)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pR(q)
A.ac(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q6,w)},
n(d){var x=A.x(d)
return new A.ed(this.d,new B.cTj(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCz(),null,y.P)}}
B.TI.prototype={
B(){return new B.aVH()}}
B.aVH.prototype={
T(){var x,w=this
w.a3()
if(w.d==null){x=w.c
x.toString
w.d=B.mk(x).b0x(w.a.c)}},
n(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.nq(w,new A.aF(v,v*1.25,A.bR(new B.dax(this,x.ax),this.d,y.v),null),C.aK)}}
B.aj4.prototype={
B(){return new B.aj5()}}
B.aj5.prototype={
T(){this.a3()
if(this.d==null)this.hG()},
hG(){this.j(new B.bVA(this,new A.aw(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.l(d).e
r===$&&A.d()
r=A.cu(C.aG,D.bWn,A.c(A.k(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bVE(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.l(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a5(C.x,A.b([r,A.kE(A.cv(!1,A.c(A.k(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.aa,t,8,8),C.o,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.w,new A.ed(u.d,new B.bVF(u),t,u.gCz(),t,y.k)],v),C.z,t,C.d,C.e,0,C.f)}}
B.KI.prototype={
B(){var x=$.I()
return new B.aj3(new A.M(new A.ah("30",C.D,C.C),x),new A.M(C.A,x),new A.M(C.A,x))}}
B.aj3.prototype={
q(){var x=this,w=x.f,v=w.F$=$.I()
w.E$=0
w=x.r
w.F$=v
w.E$=0
w=x.w
w.F$=v
w.E$=0
x.N()},
mD(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$mD=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:m=A.ba(u.f.a.a,null)
l=A.ba(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.l(t).e
s===$&&A.d()
A.ac(t,A.k(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bVs(u))
t=u.c
t.toString
t=B.mk(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.axt(A.d5(A.at(p,",",".")),m,q,r,s,l),$async$mD)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bVt(u))
n=B.pR(o)
if(n!=null){t=u.c
t.toString
A.ac(t,n)
x=1
break}t=u.c
t.toString
s=A.l(t).e
s===$&&A.d()
A.ac(t,A.k(s,"wellness.hareketKaydedildi",null))
s=u.c
s.toString
A.Y(s,!1).a1(!0)
case 1:return A.o(v,w)}})
return A.p($async$mD,w)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.l(d).e
n===$&&A.d()
n=A.c(A.k(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.l(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.eux(),t=new A.al(t,A.K(t).i("al<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.au(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}t=y.N
u=A.bG(w,x,!0,u,D.cp5,new B.bVw(p),t)
x=p.e
w=A.l(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.euw(),q=new A.al(q,A.K(q).i("al<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.au(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}x=A.bG(w,x,!0,v,D.bUz,new B.bVx(p),t)
w=A.l(d).e
w===$&&A.d()
w=A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c6k,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
v=A.l(d).e
v===$&&A.d()
v=A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cuk,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
t=A.l(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c8S,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)],s),C.v,o,C.d,C.I,12,C.f)
v=A.l(d).e
v===$&&A.d()
v=A.a3(A.c(A.k(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bVy(d),o,o)
x=p.x?o:p.gW3()
w=A.l(d).e
w===$&&A.d()
return A.bK(A.b([v,A.ax(!1,A.c(A.k(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.t,o,o,D.ceu,o,o,o,x,o,o)],s),new A.aF(420,o,t,o),o,D.bTR,!0,n)}}
B.ajY.prototype={
B(){return new B.ajZ(A.aM(y.N),D.b0J)},
YO(d){return this.d.$1(d)}}
B.ajZ.prototype={
gaRx(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a3()
if(x.d==null&&x.gaRx())x.hG()},
hG(){return this.j(new B.c7t(this))},
CA(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$CA=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.ay4(j),$async$CA)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c7u(u))
j=u.c
j.toString
p=B.mk(j)
x=4
return A.h(p.o6("body",s,r),$async$CA)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.F)){u.j(new B.c7v(u))
j=u.c
j.toString
n=B.pR(o)
A.ac(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aRX(u.x,u.y,u.z,j,m,q,new A.aw(n,0,!1)),$async$CA)
case 5:l=e
n=l instanceof A.F
x=!n?6:7
break
case 6:x=8
return A.h(p.Xr(j),$async$CA)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c7w(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b2(k)
A.ac(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.i(["x",n.D(k," ")],y.N,y.X)))}else{j.toString
n=B.pR(l)
A.ac(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hG()
case 1:return A.o(v,w)}})
return A.p($async$CA,w)},
a8Q(d){return this.bnb(d)},
bnb(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a8Q=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.N(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.mk(t).aUB(p[1].a,p[0].a),$async$a8Q)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.F){s.a=q.a
u.j(new B.c7q(s,u,p))}else{p=B.pR(q)
A.ac(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a8Q,w)},
q6(d){return this.bpN(d)},
bpN(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q6=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=u.c
p.toString
t=A.l(p).e
t===$&&A.d()
t=A.k(t,"wellness.fotografiSil",null)
s=u.c
s.toString
s=A.l(s).e
s===$&&A.d()
s=A.k(s,"wellness.fotografVeBilgileriKalici",null)
r=u.c
r.toString
r=A.l(r).e
r===$&&A.d()
x=3
return A.h(A.cS(p,null,"body-delete-confirm",A.k(r,"wellness.sil",null),!1,s,t),$async$q6)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.mk(p).aW9(d),$async$q6)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pR(q)
A.ac(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c7r(u,d))
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q6,w)},
a8R(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.al(f,A.K(f).i("al<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.au(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.E,u,w))}return new A.aF(190,u,A.bG(t,g,!0,s,new A.e(d,y.O),new B.c7s(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaRx()){x=A.a(l,m)
w=n.Q
v=A.l(d).e
v===$&&A.d()
v=A.c(A.k(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fh(C.B,m,m,D.cth,new B.c7H(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c7I(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fh(C.B,m,m,D.c6p,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.i(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c7J(n):m
t=A.l(d).e
t===$&&A.d()
return A.y(A.b([new A.bj(C.r6,x,m,m),C.w,w,v,A.ax(!1,A.c(A.k(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.t,m,m,D.c_I,m,m,m,u,m,m)],y.p),C.m,D.crf,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.l(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.k(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a8R("body-pose","Poz",B.f_n(),n.w,new B.c7K(n))
t=n.a8R("body-distance","Kamera mesafesi",B.f_H(),n.x,new B.c7L(n))
s=n.a8R("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.f_I(),n.y,new B.c7M(n))
r=n.a8R("body-lighting",A.a("I\u015f\u0131k",m),B.f2N(),n.z,new B.c7N(n))
q=n.at
p=q?m:n.gbZA()
o=y.p
return A.y(A.b([new A.bj(C.r6,x,m,new A.e("body-limits",y.O)),C.w,w,C.L,v,C.o,A.a5(C.x,A.b([u,t,s,r,A.cu(D.aI_,D.c2v,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a9Z,m,8,12),C.F,new A.ed(n.d,new B.c7O(n,k),m,n.gCz(),m,y.V)],o),C.z,m,C.d,C.e,0,C.f)}}
B.atm.prototype={
B(){return new B.atn()},
YO(d){return this.d.$1(d)},
cbd(){return this.e.$0()}}
B.atn.prototype={
gjl(){var x=this.d
return x===$?this.d=this.a.c:x},
gaqi(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.M(new A.ah(x,C.D,C.C),$.I())}return w},
gaqj(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ah(x,1)
if(x==null)x=""
w=$.I()
v.f!==$&&A.aC()
u=v.f=new A.M(new A.ah(x,C.D,C.C),w)}return u},
q(){var x=this.gaqi(),w=$.I()
x.F$=w
x.E$=0
x=this.gaqj()
x.F$=w
x.E$=0
this.N()},
mD(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mD=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gaqi()
r=A.ba(C.b.t(s.a.a),null)
q=C.b.t(u.gaqj().a.a)
p=A.d5(A.at(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ac(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjl().c44(new B.dsF(r),new B.dsG(u,p))
x=3
return A.h(u.a.YO(t),$async$mD)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.l(s).e
q===$&&A.d()
A.ac(s,A.k(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mD,w)},
Qq(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Qq=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=A.l(o).e
t===$&&A.d()
t=A.k(t,"wellness.tumBeslenmeVerileriniSil",null)
s=A.a("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",null)
r=u.c
r.toString
r=A.l(r).e
r===$&&A.d()
x=3
return A.h(A.cS(o,null,"wellness-delete-all-confirm",A.k(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$Qq)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.mk(o).aW7(),$async$Qq)
case 4:q=e
if(u.c==null){x=1
break}p=B.pR(q)
o=u.c
o.toString
t=p==null
A.ac(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.cbd()
case 1:return A.o(v,w)}})
return A.p($async$Qq,w)},
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a0),d=A.l(a0).e
d===$&&A.d()
x=e.ok
w=x.w
d=A.c(A.k(d,"wellness.alerjenler",f),f,f,f,f,f,w,f,f,f)
x=x.Q
v=A.c(A.a("Se\xe7tikleriniz \xf6\u011f\xfcnlerde uyar\u0131 olarak g\xf6sterilir. Besin i\xe7eri\u011fi tarife g\xf6re de\u011fi\u015febilir; t\u0131bbi alerji y\xf6netiminin yerini tutmaz.",f),f,f,f,f,f,x,f,f,f)
u=y.p
t=A.b([],u)
for(s=["gluten","s\xfct","yumurta","sert kabuklu","yer f\u0131st\u0131\u011f\u0131","susam","bal\u0131k","kabuklu deniz \xfcr\xfcn\xfc","soya","hardal","kereviz"],r=y.O,q=0;q<11;++q){p=s[q]
o=A.c(A.a(p,f),f,f,f,f,f,f,f,f,f)
n=g.d
t.push(A.eo(f,new A.e("pref-allergen-"+p,r),o,new B.dsN(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.y,f,6,6)
s=A.l(a0).e
s===$&&A.d()
s=A.c(A.k(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b5S[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.eo(f,new A.e("pref-diet-"+m,r),l,new B.dsO(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.y,f,6,6)
o=g.gaqi()
l=A.l(a0).e
l===$&&A.d()
l=A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cuX,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)
o=g.gjl()
k=A.l(a0).e
k===$&&A.d()
o=A.b([d,v,C.o,t,C.F,s,C.o,r,C.F,new A.aF(320,f,l,f),C.F,A.fh(C.B,f,f,D.cxD,new B.dsP(g),f,A.c(A.k(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjl().e){d=g.gaqj()
v=A.l(a0).e
v===$&&A.d()
v=A.k(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.H(C.am,new A.aF(320,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c4I,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f),f))}d=g.gjl()
v=A.l(a0).e
v===$&&A.d()
v=A.c(A.k(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.l(a0).e
t===$&&A.d()
o.push(A.cQ(C.B,f,D.cso,new B.dsQ(g),A.c(A.k(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjl()
v=g.gjl().e?new B.dsR(g):f
t=A.l(a0).e
t===$&&A.d()
t=A.c(A.k(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cQ(C.B,f,D.cjx,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.o)
d=A.l(a0).e
d===$&&A.d()
d=A.c(A.k(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjl()
v=A.b([],y.t)
for(s=y.S,r=A.bS([30,90,180,365,g.gjl().w],s),r=A.ea(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.au(h,!0,A.c(A.a("{d} g\xfcn",A.i(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.E,f,j))}o.push(A.af(A.b([d,H.fp(f,!1,!1,v,D.c7E,new B.dsS(g),t.w,s)],u),C.v,f,C.d,C.e,0,f))
o.push(C.F)
d=A.l(a0).e
d===$&&A.d()
o.push(A.ax(!1,A.c(A.k(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.t,f,f,D.cvV,f,f,f,g.gW3(),f,f))
o.push(C.bu)
o.push(C.bL)
d=A.l(a0).e
d===$&&A.d()
o.push(A.c(A.k(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.L)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.o)
x=A.vn(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.l(a0).e
w===$&&A.d()
o.push(A.bX(D.aH_,D.c6K,A.c(A.k(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbpW(),x))
return A.y(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","KX(w)","KI(w)","A<D>(Bb)","A<~>(G)","A<~>({photo:Ii?})","A<~>(j)"])
B.dNQ.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.F){w.e=x.a
w.f=null}else w.f=B.pR(x)},
$S:0}
B.dNU.prototype={
$1(d){var x=this.a
return x.j(new B.dNT(x,this.b))},
$S:2}
B.dNT.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dNV.prototype={
$0(){var x=this.a
x.j(new B.dNS(x))},
$S:0}
B.dNS.prototype={
$0(){var x=this.a
x.e=C.a9X
x.d=D.Kt;++x.w},
$S:0}
B.dNR.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dIf.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.azz(w.d.ao(-5184e8),w.d)
x=w.d
w.f=v.b3O(x,x.ao(864e8))},
$S:0}
B.dI8.prototype={
$1(d){return new B.KX(this.a.gaFc(),null,this.b,null)},
$S:z+2}
B.dId.prototype={
$1(d){var x,w,v,u=null,t=A.l(d).e
t===$&&A.d()
t=A.c(A.k(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.l(d).e
w===$&&A.d()
w=A.a3(A.c(A.k(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dIb(d),u,u)
v=A.l(d).e
v===$&&A.d()
return A.bK(A.b([w,A.ax(!1,A.c(A.k(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.t,u,u,D.cus,u,u,u,new B.dIc(d),u,u)],y.p),new A.aF(520,u,x,u),u,u,!0,t)},
$S:41}
B.dIb.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.dIc.prototype={
$0(){return A.Y(this.a,!1).a1(!0)},
$S:0}
B.dIe.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.l(d).e
q===$&&A.d()
q=A.c(A.k(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.nq(A.bh(12),A.aE9(x.b,r,C.cZ,!1,180,r,r,r),C.aK),C.w,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.v)(w),++s)u.push(new A.H(C.bF,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.o)
w=x.a
t=C.i.a9(w.c)
w=C.i.ah(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.i(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cx(A.y(u,C.m,r,C.d,C.I,0,C.f),r,C.l,r,r,r,r,r,C.a0)
x=A.l(d).e
x===$&&A.d()
x=A.a3(A.c(A.k(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dI9(d),r,r)
w=A.l(d).e
w===$&&A.d()
return A.bK(A.b([x,A.ax(!1,A.c(A.k(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.t,r,r,D.bYS,r,r,r,new B.dIa(d),r,r)],v),u,r,D.cs2,!1,q)},
$S:41}
B.dI9.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.dIa.prototype={
$0(){return A.Y(this.a,!1).a1(!0)},
$S:0}
B.dI7.prototype={
$1(d){return new B.KI(this.a.gaFc(),null)},
$S:z+3}
B.dIl.prototype={
$0(){var x=this.a
x.d=x.d.ao(-864e8)
x.hG()},
$S:0}
B.dIm.prototype={
$0(){var x=this.a
x.d=x.d.ao(864e8)
x.hG()},
$S:0}
B.dIn.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a8n(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaK(u),s=this.a,r=y.p,q=A.b([new B.aP1(t,s.a.c.c,s.gbgx(),v)],r),p=e.b
if(C.c.a7(p,new B.dIh(s))){x=A.a4(p)
w=x.i("f0<1,j>")
C.c.v(q,A.b([C.w,new A.bj(M.ig,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.i(["x",A.e8(new A.f0(new A.a7(p,new B.dIi(s),x.i("a7<1>")),new B.dIj(),w),w.i("ae.E")).D(0,", ")],y.N,y.X)),v,D.cc2)],r))}q.push(C.w)
q.push(new A.ed(s.f,new B.dIk(s),v,v,v,y.l))
q.push(C.F)
s=A.l(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.k(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.L)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.i(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.o)
q.push(new B.b1U(u,v))
q.push(C.o)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.z,v,C.d,C.e,0,C.f)},
$S:2012}
B.dIh.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:434}
B.dIi.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:434}
B.dIj.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:2014}
B.dIk.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b2(e)
if(q.gab(e))q=C.U
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(F.XX(r,r,new A.e("water-"+t,w),A.c(C.b.R(C.h.p(A.bY(s)),2,"0")+":"+C.b.R(C.h.p(A.cw(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dIg(v,d,u),r,!1))}q=A.a5(C.x,x,C.y,r,6,6)}return q},
$S:2015}
B.dIg.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.mk(s).aWh(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pR(r)
A.ac(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cqL.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.af(A.b([A.aL(e,w.ax.b,x,x,18),C.ac,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.v,x,C.d,C.e,0,x),C.o,A.c(g,x,x,x,x,x,v.r,x,x,x),C.L,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aF(this.a,x,A.aR(new A.H(C.K,A.y(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.B,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:2016}
B.cqM.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cTd.prototype={
$1(d){return this.a.W2("")},
$S:7}
B.cT0.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.F){w.Q=x.a
w.as=null}else w.as=B.pR(x)},
$S:0}
B.cT_.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eKA(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bH(C.aI)},
$S:0}
B.cT1.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cT2.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cT7.prototype={
$2(d,e){return new A.B(d.a+e.gady().a,d.b+e.gady().b)},
$S:2017}
B.cT8.prototype={
$1(d){var x=this.a
return x.j(new B.cT6(x,d))},
$S:4}
B.cT6.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gaqk():w},
$S:0}
B.cT9.prototype={
$0(){var x=this.a
return x.j(new B.cT5(x,this.b))},
$S:0}
B.cT5.prototype={
$0(){var x=this.b
return this.a.z.push(new B.A_(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cTa.prototype={
$1(d){var x=A.d5(d)
if(x==null||x<=0)return
this.b.j(new B.cT4(this.a,x))},
$S:3}
B.cT4.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cTb.prototype={
$0(){var x=this.b
return x.j(new B.cT3(this.a,x))},
$S:0}
B.cT3.prototype={
$0(){return C.c.f6(this.b.z,this.a.b)},
$S:0}
B.cTc.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.cTe.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.mk(v).b_k(A.bd(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(-5184e8),A.bd(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(864e8))},
$S:0}
B.cTj.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.l(d).e
x===$&&A.d()
x=new A.bj(C.N,A.k(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.cTi(this.a,this.b,d),y.z)],y.p),C.z,null,C.d,C.e,0,C.f)
return x},
$S:2018}
B.cTi.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.H(D.axG,new B.TI(l,72,q),q))
l=d.c
x=B.ewM().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a3W(x)+" "+B.et_(x)+" \xb7 "+B.b4Z(d.gc9v(),d.gc9u()),q,q,q,q,q,w.x,q,q,q),C.L],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.v)(l),++v){u=l[v]
t=C.i.a9(u.c)
s=u.d
r=u.e
s=C.i.a9(s)===C.i.a9(r)?B.mq(s)+" kcal":B.mq(s)+"\u2013"+B.mq(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.as(A.y(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.l(n).e
l===$&&A.d()
x=this.a
m.push(A.aW(q,q,G.eH,q,q,new A.e("meal-edit-"+p,o),new B.cTg(x,n,d),q,q,q,A.k(l,"wellness.duzenle",q),q))
n=A.l(n).e
n===$&&A.d()
m.push(A.aW(q,q,E.dv,q,q,new A.e("meal-delete-"+p,o),new B.cTh(x,d),q,q,q,A.k(n,"wellness.sil",q),q))
return A.aR(new A.H(C.a9,A.af(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.am,q)},
$S:2019}
B.cTg.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bA(!0,new B.cTf(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cTf.prototype={
$1(d){var x=this.a
return new B.KX(x.b,x,null,null)},
$S:z+2}
B.cTh.prototype={
$0(){return this.a.q6(this.b)},
$S:0}
B.dax.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.F){x=A.qw(u.a,v,C.i.a9(this.a.a.d*A.be(d,C.dG,y.w).w.b),new B.daw(),C.cZ,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.wN(v,w==null?x.k2:w,!0)
break A}x=C.jl
break A}return x},
$S:2020}
B.daw.prototype={
$3(d,e,f){return C.jl},
$S:116}
B.bVA.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.mk(v).aRU(A.bd(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(-11232e8),A.bd(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(864e8))},
$S:0}
B.bVE.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bA(!0,new B.bVD(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bVD.prototype={
$1(d){return new B.KI(new A.aw(Date.now(),0,!1),null)},
$S:z+3}
B.bVF.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.l(d).e
x===$&&A.d()
x=new A.bj(C.N,A.k(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.bVC(this.a,d),y.T)],y.p),C.v,null,C.d,C.e,0,C.f)
return x},
$S:2021}
B.bVC.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.eux().h(0,r)
r=q==null?r:q
q=d.d
x=B.euw().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.i(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a3W(r)+" "+B.et_(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ah(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.i(["x",B.mq(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.i(["x",B.b4Z(d.w,d.x)],x,w)))
r=A.c(C.c.D(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.l(x).e
w===$&&A.d()
return A.aR(A.aI(!1,u,u,u,!0,u,u,u,!0,u,u,D.aHp,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.aW(u,u,E.dv,u,u,new A.e("activity-delete-"+t,s),new B.bVB(this.a,x,d),u,u,u,A.k(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.am,u)},
$S:2022}
B.bVB.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.mk(s).aW6(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pR(r)
A.ac(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bVs.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bVt.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bVw.prototype={
$1(d){var x=this.a
return x.j(new B.bVv(x,d))},
$S:4}
B.bVv.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bVx.prototype={
$1(d){var x=this.a
return x.j(new B.bVu(x,d))},
$S:4}
B.bVu.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bVy.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.c7t.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.mk(w).aTj()},
$S:0}
B.c7u.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c7v.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c7w.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c7q.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a4(x).i("cP<1>")
x=A.a1(new A.cP(x,w),w.i("aj.E"))
v.r=x},
$S:0}
B.c7r.prototype={
$0(){var x=this.a
x.e.O(0,this.b.a)
x.f=null},
$S:0}
B.c7s.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c7H.prototype={
$1(d){var x=this.a
return x.j(new B.c7G(x,d))},
$S:16}
B.c7G.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c7I.prototype={
$1(d){var x=this.a
return x.j(new B.c7F(x,d))},
$S:16}
B.c7F.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c7J.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.YO(t.c.aVc(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c7K.prototype={
$1(d){var x=this.a
return x.j(new B.c7E(x,d))},
$S:3}
B.c7E.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c7L.prototype={
$1(d){var x=this.a
return x.j(new B.c7D(x,d))},
$S:3}
B.c7D.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c7M.prototype={
$1(d){var x=this.a
return x.j(new B.c7C(x,d))},
$S:3}
B.c7C.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c7N.prototype={
$1(d){var x=this.a
return x.j(new B.c7B(x,d))},
$S:3}
B.c7B.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c7O.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b2(a3)
if(a1.gab(a3)){a1=A.l(a2).e
a1===$&&A.d()
a0.push(new A.bj(C.N,A.k(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.as(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.i(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c7y(x,a3):e
r=A.l(a2).e
r===$&&A.d()
s=A.af(A.b([t,A.dZ(A.c(A.k(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cv4,s)],d),C.v,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.TI(o.c,184,e),C.Y,A.c(B.a3W(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.i(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.i(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.i(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.i(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.v)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.V(q)
k=k==null?e:k.f
k=(k==null?$.cq():k).e
k===$&&A.d()
k=A.c(A.k(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.V(q)
i=i==null?e:i.f
i=(i==null?$.cq():i).e
i===$&&A.d()
m.push(A.af(A.b([new A.N1(l,new B.c7z(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.aa2,new A.e("body-select-"+n,t)),k,C.hI,A.aW(e,e,E.dv,e,e,new A.e("body-delete-"+n,t),new B.c7A(x,o),e,e,e,A.k(i,"wellness.sil",e),e)],d),C.v,e,C.d,C.e,0,e))
r.push(new A.aF(200,e,new A.by(e,e,e,e,C.B,new A.H(C.fI,A.y(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.o,A.a5(C.x,r,C.y,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghe(),e,e,e,e,e,x.w,e,e,e),C.L,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.i(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.v)(v),++j)x.push(new A.H(C.bA,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.H(C.bA,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.w)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.v)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.TI(g.c,160,e),A.c(B.a3W(g.b),e,e,e,e,e,e,e,e,e)],d),C.v,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.y,e,0,12))
x.push(C.w)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.F,A.aR(new A.H(C.K,A.y(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c7K,C.B,e)],d))}return A.y(a0,C.z,e,C.d,C.e,0,C.f)},
$S:2023}
B.c7y.prototype={
$0(){return this.a.a8Q(this.b)},
$S:0}
B.c7z.prototype={
$1(d){var x=this.a
return x.j(new B.c7x(x,d,this.b))},
$S:16}
B.c7x.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.O(0,w.c.a)},
$S:0}
B.c7A.prototype={
$0(){return this.a.q6(this.b)},
$S:0}
B.dsF.prototype={
$0(){return this.a},
$S:2024}
B.dsG.prototype={
$0(){return this.a.gjl().e?this.b:null},
$S:562}
B.dsN.prototype={
$1(d){var x=this.a
return x.j(new B.dsM(x,d,this.b))},
$S:2}
B.dsM.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a1(q.gjl().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c2O(x)},
$S:0}
B.dsO.prototype={
$1(d){var x=this.a
return x.j(new B.dsL(x,d,this.b))},
$S:2}
B.dsL.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a1(q.gjl().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c2V(x)},
$S:0}
B.dsP.prototype={
$1(d){var x=this.a
return x.j(new B.dsK(x,d))},
$S:16}
B.dsK.prototype={
$0(){var x=this.a,w=x.gjl(),v=this.b===!0
return x.d=w.aVc(v,v&&null)},
$S:0}
B.dsQ.prototype={
$1(d){var x=this.a
return x.j(new B.dsJ(x,d))},
$S:2}
B.dsJ.prototype={
$0(){var x=this.a
return x.d=x.gjl().aV7(this.b)},
$S:0}
B.dsR.prototype={
$1(d){var x=this.a
return x.j(new B.dsI(x,d))},
$S:2}
B.dsI.prototype={
$0(){var x=this.a
return x.d=x.gjl().c2R(this.b)},
$S:0}
B.dsS.prototype={
$1(d){var x=this.a
return x.j(new B.dsH(x,d))},
$S:50}
B.dsH.prototype={
$0(){var x=this.a
return x.d=x.gjl().c3w(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.avL.prototype,"gao3","a6Z",4)
var u
w(u=B.av4.prototype,"gCz","hG",1)
x(u,"gbgx","a0z",5)
v(u,"gbgb",0,0,null,["$1$photo","$0"],["Aa","bgc"],6,0,0)
w(u,"gbKy","ou",0)
w(u,"gbfJ","a0w",0)
x(u=B.ap2.prototype,"gbZz","W2",7)
w(u,"gbg9","bga",1)
w(u,"gW3","mD",0)
w(B.ap4.prototype,"gCz","hG",1)
w(B.aj5.prototype,"gCz","hG",1)
w(B.aj3.prototype,"gW3","mD",0)
w(u=B.ajZ.prototype,"gCz","hG",1)
w(u,"gbZA","CA",0)
w(u=B.atn.prototype,"gW3","mD",0)
w(u,"gbpW","Qq",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Ze,B.A_])
w(B.La,A.iz)
x(A.C,[B.KB,B.av3,B.KX,B.ap3,B.TI,B.aj4,B.KI,B.ajY,B.atm])
x(A.E,[B.avL,B.av4,B.ap2,B.ap4,B.aVH,B.aj5,B.aj3,B.ajZ,B.atn])
x(A.db,[B.dNQ,B.dNT,B.dNV,B.dNS,B.dNR,B.dIf,B.dIb,B.dIc,B.dI9,B.dIa,B.dIl,B.dIm,B.dIg,B.cqM,B.cT0,B.cT_,B.cT1,B.cT2,B.cT6,B.cT9,B.cT5,B.cT4,B.cTb,B.cT3,B.cTc,B.cTe,B.cTg,B.cTh,B.bVA,B.bVE,B.bVB,B.bVs,B.bVt,B.bVv,B.bVu,B.bVy,B.c7t,B.c7u,B.c7v,B.c7w,B.c7q,B.c7r,B.c7G,B.c7F,B.c7J,B.c7E,B.c7D,B.c7C,B.c7B,B.c7y,B.c7x,B.c7A,B.dsF,B.dsG,B.dsM,B.dsL,B.dsK,B.dsJ,B.dsI,B.dsH])
x(A.cX,[B.dNU,B.dI8,B.dId,B.dIe,B.dI7,B.dIh,B.dIi,B.dIj,B.cqL,B.cTd,B.cT8,B.cTa,B.cTi,B.cTf,B.daw,B.bVD,B.bVC,B.bVw,B.bVx,B.c7s,B.c7H,B.c7I,B.c7K,B.c7L,B.c7M,B.c7N,B.c7z,B.dsN,B.dsO,B.dsP,B.dsQ,B.dsR,B.dsS])
x(A.e5,[B.dIn,B.dIk,B.cT7,B.cTj,B.dax,B.bVF,B.c7O])
x(A.O,[B.aP1,B.b1U])})()
A.cM(b.typeUniverse,JSON.parse('{"av3":{"C":[],"r":[]},"KX":{"C":[],"r":[]},"ap3":{"C":[],"r":[]},"TI":{"C":[],"r":[]},"aj4":{"C":[],"r":[]},"KI":{"C":[],"r":[]},"ajY":{"C":[],"r":[]},"atm":{"C":[],"r":[]},"KB":{"C":[],"r":[]},"avL":{"E":["KB"]},"av4":{"E":["av3"]},"aP1":{"O":[],"r":[]},"b1U":{"O":[],"r":[]},"ap2":{"E":["KX"]},"ap4":{"E":["ap3"]},"aVH":{"E":["TI"]},"aj5":{"E":["aj4"]},"aj3":{"E":["KI"]},"ajZ":{"E":["ajY"]},"atn":{"E":["atm"]}}'))
var y=(function rtii(){var x=A.S
return{T:x("q2"),f:x("jH"),r:x("au<j>"),c:x("au<G>"),W:x("z<wD>"),I:x("z<au<j>>"),t:x("z<au<G>>"),n:x("z<A_>"),s:x("z<j>"),p:x("z<r>"),G:x("A_"),z:x("tr"),w:x("ho"),K:x("R"),k:x("ed<u<q2>>"),V:x("ed<u<wD>>"),P:x("ed<u<tr>>"),l:x("ed<u<Ba>>"),m:x("ed<Fh>"),v:x("U<j>"),N:x("j"),O:x("e<j>"),o:x("aiN"),y:x("D"),A:x("@"),S:x("G"),X:x("R?"),E:x("Ze?"),U:x("+(ju,j,Ze)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.anz=new A.b_(0,1/0,0,820)
D.axG=new A.aA(0,0,12,0)
D.aDy=new A.V(61818,"MaterialIcons",!1)
D.EF=new A.V(63165,"MaterialIcons",!1)
D.aFp=new A.V(983193,"MaterialIcons",!1)
D.aG9=new A.V(984725,"MaterialIcons",!1)
D.aDa=new A.V(61352,"MaterialIcons",!1)
D.aH_=new A.aH(D.aDa,null,null,null,null)
D.aES=new A.V(63160,"MaterialIcons",!1)
D.aH8=new A.aH(D.aES,null,null,null,null)
D.aHp=new A.aH(D.EF,null,null,null,null)
D.aFR=new A.V(983659,"MaterialIcons",!1)
D.aI_=new A.aH(D.aFR,null,null,null,null)
D.aK9=new A.bW(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aOq=x([200,500],A.S("z<G>"))
D.aEh=new A.V(62541,"MaterialIcons",!1)
D.Kt=new B.La("Bug\xfcn",D.aEh,0,"today")
D.cE0=new B.La("\xd6\u011f\xfcnler",C.hs,1,"meals")
D.cDZ=new B.La("Hareket",D.EF,2,"activity")
D.cDY=new B.La("V\xfccut foto\u011fraflar\u0131",C.Er,3,"body")
D.cE_=new B.La("Ayarlar",C.wZ,4,"settings")
D.aYf=x([D.Kt,D.cE0,D.cDZ,D.cDY,D.cE_],A.S("z<La>"))
D.b0J=x([],y.W)
D.b0K=x([],A.S("z<HD>"))
D.b5S=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bTR=new A.e("activity-editor",y.O)
D.bUz=new A.e("act-intensity",y.O)
D.bWn=new A.e("activity-add",y.O)
D.bWx=new A.e("wellness-add-activity",y.O)
D.bYS=new A.e("meal-photo-continue",y.O)
D.c_I=new A.e("body-consent-save",y.O)
D.c1A=new A.e("meal-type",y.O)
D.c2v=new A.e("body-upload",y.O)
D.c3e=new A.e("wellness-prev-day",y.O)
D.c4I=new A.e("pref-weight",y.O)
D.c5m=new A.e("wellness-error",y.O)
D.c6i=new A.e("meal-note",y.O)
D.c6k=new A.e("act-duration",y.O)
D.c6p=new A.e("body-consent",y.O)
D.c6z=new A.e("meal-manual-add",y.O)
D.c6K=new A.e("wellness-delete-all",y.O)
D.c7E=new A.e("pref-retention",y.O)
D.c7K=new A.e("body-compare-result",y.O)
D.c7O=new A.e("wellness-day",y.O)
D.c8i=new A.e("meal-manual",y.O)
D.c8S=new A.e("act-steps",y.O)
D.caO=new A.e("meal-editor",y.O)
D.cc2=new A.e("wellness-allergen-warnings",y.O)
D.cdi=new A.e("wellness-view",y.O)
D.cdj=new A.e("wellness-week",y.O)
D.ceu=new A.e("act-save",y.O)
D.cfJ=new A.e("wellness-add-meal",y.O)
D.chk=new A.e("wellness-photo-meal",y.O)
D.cjx=new A.e("pref-body-consent",y.O)
D.clg=new A.e("meal-save",y.O)
D.cp5=new A.e("act-kind",y.O)
D.cpI=new A.e("meal-food-search",y.O)
D.cqy=new A.e("meal-preview",y.O)
D.crf=new A.e("body-gate",y.O)
D.cs2=new A.e("meal-photo-result",y.O)
D.cso=new A.e("pref-photo-consent",y.O)
D.cth=new A.e("body-adult",y.O)
D.cuk=new A.e("act-distance",y.O)
D.cus=new A.e("photo-consent-grant",y.O)
D.cuX=new A.e("pref-water",y.O)
D.cv4=new A.e("body-compare",y.O)
D.cvV=new A.e("pref-save",y.O)
D.cww=new A.e("meal-manual-name",y.O)
D.cxD=new A.e("pref-adult",y.O)
D.cA_=new A.e("wellness-next-day",y.O)
D.cAC=new B.aj4(null)})()};
(a=>{a["lpKewfZ+2gTrAp8PEJjDNo4flV8="]=a.current})($__dart_deferred_initializers__);