((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
eCe(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Yr(a2,a1,0,0,0)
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
return new B.Yr(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
Pf(d){return B.eCf(d)},
eCf(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Pf=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.en1(d,null),$async$Pf)
case 8:x=7
return A.h(f.iS(),$async$Pf)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pS(r))
x=10
return A.h(B.en1(d,p),$async$Pf)
case 10:x=9
return A.h(f.iS(),$async$Pf)
case 9:o=f
x=11
return A.h(o.b.qD(C.F3),$async$Pf)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eCe(J.uk(C.cK.gcZ(n)),m,l,q,r)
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
return A.p($async$Pf,w)},
Yr:function Yr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ens(){var x=null,w=y.N
return A.l(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
elh(){var x=null,w=y.N
return A.l(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
elg(){var x=y.N
return A.l(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eQz(){var x=y.N
return A.l(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eQT(){var x=y.N
return A.l(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eQU(){var x=y.N
return A.l(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eTY(){var x=y.N
return A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
md(d){var x,w,v,u=C.h.p(C.i.aa(d)),t=new A.dY("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b38(d,e){return C.i.aa(d)===C.i.aa(e)?B.md(d)+" kcal":B.md(d)+"\u2013"+B.md(e)+" kcal"},
eB1(d,e,f,g){return new B.zD(null,null,null,g,d,f,e)},
zD:function zD(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pL(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.ar){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b_){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a0){w=d.a
x=w
break A}}return x},
a39(d){var x=null
return""+A.ah(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ab(d)-1]},
ejM(d){return C.b.S(C.h.p(A.c2(d)),2,"0")+":"+C.b.S(C.h.p(A.cD(d)),2,"0")},
awp(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$awp=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.FS("image/png,image/jpeg,image/webp"),$async$awp)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.Ij.l(0,u)){u=A.j(d).e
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
return A.h(B.Pf(t),$async$awp)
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
return A.p($async$awp,w)},
eHe(){return new B.Kc(null)},
KM:function KM(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Kc:function Kc(d){this.a=d},
aub:function aub(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dG1:function dG1(d,e){this.a=d
this.b=e},
dG5:function dG5(d,e){this.a=d
this.b=e},
dG4:function dG4(d,e){this.a=d
this.b=e},
dG6:function dG6(d){this.a=d},
dG3:function dG3(d){this.a=d},
dG2:function dG2(d,e){this.a=d
this.b=e},
atv:function atv(d,e,f){this.c=d
this.d=e
this.a=f},
atw:function atw(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dAK:function dAK(d,e){this.a=d
this.b=e},
dAD:function dAD(d,e){this.a=d
this.b=e},
dAI:function dAI(){},
dAG:function dAG(d){this.a=d},
dAH:function dAH(d){this.a=d},
dAJ:function dAJ(d,e){this.a=d
this.b=e},
dAE:function dAE(d){this.a=d},
dAF:function dAF(d){this.a=d},
dAC:function dAC(d){this.a=d},
dAQ:function dAQ(d){this.a=d},
dAR:function dAR(d){this.a=d},
dAS:function dAS(d,e){this.a=d
this.b=e},
dAM:function dAM(d){this.a=d},
dAN:function dAN(d){this.a=d},
dAO:function dAO(){},
dAP:function dAP(d){this.a=d},
dAL:function dAL(d,e,f){this.a=d
this.b=e
this.c=f},
aNn:function aNn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cnz:function cnz(d,e){this.a=d
this.b=e},
cnA:function cnA(d,e){this.a=d
this.b=e},
b06:function b06(d,e){this.c=d
this.a=e},
Kz:function Kz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
anJ:function anJ(d,e,f,g,h,i,j,k){var _=this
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
cOk:function cOk(d){this.a=d},
cO7:function cO7(d,e){this.a=d
this.b=e},
cO6:function cO6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cO8:function cO8(d){this.a=d},
cO9:function cO9(d){this.a=d},
cOe:function cOe(){},
cOf:function cOf(d){this.a=d},
cOd:function cOd(d,e){this.a=d
this.b=e},
cOg:function cOg(d,e){this.a=d
this.b=e},
cOc:function cOc(d,e){this.a=d
this.b=e},
cOh:function cOh(d,e){this.a=d
this.b=e},
cOb:function cOb(d,e){this.a=d
this.b=e},
cOi:function cOi(d,e){this.a=d
this.b=e},
cOa:function cOa(d,e){this.a=d
this.b=e},
cOj:function cOj(d){this.a=d},
anK:function anK(d){this.a=d},
anL:function anL(){this.c=this.a=this.d=null},
cOl:function cOl(d,e){this.a=d
this.b=e},
cOq:function cOq(d,e){this.a=d
this.b=e},
cOp:function cOp(d,e,f){this.a=d
this.b=e
this.c=f},
cOn:function cOn(d,e,f){this.a=d
this.b=e
this.c=f},
cOm:function cOm(d){this.a=d},
cOo:function cOo(d,e){this.a=d
this.b=e},
T_:function T_(d,e,f){this.c=d
this.d=e
this.a=f},
aTX:function aTX(){this.c=this.a=this.d=null},
d4K:function d4K(d,e){this.a=d
this.b=e},
d4J:function d4J(){},
ahY:function ahY(d){this.a=d},
ahZ:function ahZ(){this.c=this.a=this.d=null},
bT4:function bT4(d,e){this.a=d
this.b=e},
bT8:function bT8(d,e){this.a=d
this.b=e},
bT7:function bT7(){},
bT9:function bT9(d){this.a=d},
bT6:function bT6(d,e){this.a=d
this.b=e},
bT5:function bT5(d,e,f){this.a=d
this.b=e
this.c=f},
Kj:function Kj(d,e){this.c=d
this.a=e},
ahX:function ahX(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bSX:function bSX(d){this.a=d},
bSY:function bSY(d){this.a=d},
bT0:function bT0(d){this.a=d},
bT_:function bT_(d,e){this.a=d
this.b=e},
bT1:function bT1(d){this.a=d},
bSZ:function bSZ(d,e){this.a=d
this.b=e},
bT2:function bT2(d){this.a=d},
aiQ:function aiQ(d,e,f){this.c=d
this.d=e
this.a=f},
aiR:function aiR(d,e){var _=this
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
c4Q:function c4Q(d){this.a=d},
c4R:function c4R(d){this.a=d},
c4S:function c4S(d){this.a=d},
c4T:function c4T(d){this.a=d},
c4N:function c4N(d,e,f){this.a=d
this.b=e
this.c=f},
c4O:function c4O(d,e){this.a=d
this.b=e},
c4P:function c4P(d,e){this.a=d
this.b=e},
c53:function c53(d){this.a=d},
c52:function c52(d,e){this.a=d
this.b=e},
c54:function c54(d){this.a=d},
c51:function c51(d,e){this.a=d
this.b=e},
c55:function c55(d){this.a=d},
c56:function c56(d){this.a=d},
c50:function c50(d,e){this.a=d
this.b=e},
c57:function c57(d){this.a=d},
c5_:function c5_(d,e){this.a=d
this.b=e},
c58:function c58(d){this.a=d},
c4Z:function c4Z(d,e){this.a=d
this.b=e},
c59:function c59(d){this.a=d},
c4Y:function c4Y(d,e){this.a=d
this.b=e},
c5a:function c5a(d,e){this.a=d
this.b=e},
c4V:function c4V(d,e){this.a=d
this.b=e},
c4W:function c4W(d,e){this.a=d
this.b=e},
c4U:function c4U(d,e,f){this.a=d
this.b=e
this.c=f},
c4X:function c4X(d,e){this.a=d
this.b=e},
arS:function arS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
arT:function arT(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dm1:function dm1(d){this.a=d},
dm2:function dm2(d,e){this.a=d
this.b=e},
dm9:function dm9(d,e){this.a=d
this.b=e},
dm8:function dm8(d,e,f){this.a=d
this.b=e
this.c=f},
dma:function dma(d,e){this.a=d
this.b=e},
dm7:function dm7(d,e,f){this.a=d
this.b=e
this.c=f},
dmb:function dmb(d){this.a=d},
dm6:function dm6(d,e){this.a=d
this.b=e},
dmc:function dmc(d){this.a=d},
dm5:function dm5(d,e){this.a=d
this.b=e},
dmd:function dmd(d){this.a=d},
dm4:function dm4(d,e){this.a=d
this.b=e},
dme:function dme(d){this.a=d},
dm3:function dm3(d,e){this.a=d
this.b=e},
en1(d,e){return A.FP(d,!0,null,e)},
m7(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.aqV:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[116]
F=c[162]
E=c[145]
H=c[183]
I=c[125]
K=c[193]
L=c[169]
M=c[284]
N=c[153]
O=c[216]
B=a.updateHolder(c[14],B)
D=c[283]
B.Yr.prototype={
aN(){var x=this
return A.l(["width",x.a,"height",x.b,"brightness",A.FO(C.i.ag(x.c,1)),"contrast",A.FO(C.i.ag(x.d,1)),"sharpness",A.FO(C.i.ag(x.e,1))],y.N,y.K)}}
B.zD.prototype={
aN(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.l(["food_id",w,"grams",t,"source","food_db"],v,u):A.l(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gabt(){var x,w,v=this,u=v.a
if(u!=null)return u.arG(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.KM.prototype={
O(){return"_Tab."+this.b}}
B.Kc.prototype={
B(){return new B.aub(D.K9)}}
B.aub.prototype={
T(){var x=this
x.a5()
if(x.e==null&&x.f==null)x.QT()},
QT(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$QT=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.m7(o)
x=3
return A.h(t.aYN(),$async$QT)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dG1(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aZ7(),$async$QT)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ae(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.l(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$QT,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aXw[x]
n.push(A.cJ(A.aK(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dG5(v,w),v.d===w,!1,u))}q=A.b([new A.bp(K.wu,q,u,new A.e("wellness-limits",r)),C.v,new A.uP(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bp(C.P,p,u,D.c1T))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.atv(s,v.galO(),u)
break
case 1:n=new B.anK(u)
break
case 2:n=D.cw2
break
case 3:n=new B.aiQ(s,v.galO(),u)
break
case 4:n=new B.arS(s,v.galO(),new B.dG6(v),u)
break
default:n=u}q.push(new A.eM(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.B,D.c9w,C.d,C.e,0,C.f)},
a5_(d){return this.bNW(d)},
bNW(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a5_=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m7(r).avf(d),$async$a5_)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pL(t)
if(s!=null){r=u.c
r.toString
A.ae(r,s)
v=!1
x=1
break}u.j(new B.dG2(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a5_,w)}}
B.atv.prototype={
B(){var x=new A.av(Date.now(),0,!1)
return new B.atw(A.b9(A.ac(x),A.ab(x),A.ah(x),0,0,0,0))},
X7(d){return this.d.$1(d)}}
B.atw.prototype={
T(){this.a5()
if(this.e==null)this.hH()},
hH(){var x=this.c
x.toString
this.j(new B.dAK(this,B.m7(x)))},
gaCK(){var x=new A.av(Date.now(),0,!1),w=this.d,v=new A.av(Date.now(),0,!1)
if(w.A(0,A.b9(A.ac(v),A.ab(v),A.ah(v),0,0,0,0)))w=x
else{w=this.d
w=A.b9(A.ac(w),A.ab(w),A.ah(w),12,0,0,0)}return w},
ZT(d){return this.bdo(d)},
bdo(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$ZT=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m7(r).aPk(d),$async$ZT)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pL(t)
A.ae(r,s==null?""+d+" ml su eklendi.":s)
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$ZT,w)},
zP(d){return this.bd6(d)},
bd5(){return this.zP(null)},
bd6(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$zP=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.m7(t)
t=v.c
t.toString
x=5
return A.h(A.bL(!0,new B.dAD(v,d),t,y.y),$async$zP)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hH()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.VN(d.e),$async$zP)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$zP,w)},
os(){return this.bGf()},
bGf(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$os=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eG(null,null,!0,null,new B.dAI(),t,null,!0,!0,y.y),$async$os)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aSd(!0)
x=6
return A.h(u.a.X7(i),$async$os)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.awp(t),$async$os)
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
o=B.m7(t)
x=8
return A.h(o.o4("meal",r,q),$async$os)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pL(n)
A.ae(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aZp(t,p),$async$os)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.VN(t),$async$os)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pL(m)
A.ae(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eG(null,null,!0,null,new B.dAJ(j,k),t,null,!0,!0,y.y),$async$os)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.zP(k),$async$os)
case 17:x=14
break
case 15:x=18
return A.h(o.VN(k.e),$async$os)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$os,w)},
ZR(){var x=0,w=A.q(y.H),v=this,u
var $async$ZR=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bL(!0,new B.dAC(v),u,y.y),$async$ZR)
case 2:if(e===!0&&v.c!=null)v.hH()
return A.o(null,w)}})
return A.p($async$ZR,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.b0(q,q,L.r9,q,q,D.c_T,new B.dAQ(r),q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.av(Date.now(),0,!1)
w=x.A(0,A.b9(A.ac(w),A.ab(w),A.ah(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.l(["x",B.a39(x)],y.N,y.X)):B.a39(x)
x=A.c(x,D.c4f,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.av(Date.now(),0,!1)
t=y.p
w=A.af(A.b([o,new A.eL(1,C.b5,x,q),A.b0(q,q,C.cn,q,q,D.cvq,v.A(0,A.b9(A.ac(u),A.ab(u),A.ah(u),0,0,0,0))?q:new B.dAR(r),q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.cu(F.aZ,D.cbS,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbd4(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c8(C.wW,D.cdp,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbGe(),q)
s=A.j(d).e
s===$&&A.d()
return A.y(A.b([w,C.p,A.a4(C.x,A.b([x,o,A.c8(D.aGv,D.bTA,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbcF(),q)],t),C.z,q,8,8),C.G,new A.ex(r.e,new B.dAS(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gC_(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aNn.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cnz(A.ba(d,C.b4,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b38(m.c,m.d)
n=o.$5("energy",D.aD1,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.l(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.aa(m.e)
x=C.i.aa(m.f)
w=C.i.aa(m.r)
v=C.i.aa(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aER,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.md(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.l(["x",B.md(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aNK[u]
s=""+t
x.push(A.jJ(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cnA(this,t),r,r))}l=o.$6$action("water",D.aFC,"Su",v+" ml",l,new A.G(C.af,A.a4(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b38(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.l(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.l(["x",B.md(v)],y.N,y.X)):""],y.N,y.X))}return A.a4(C.x,A.b([n,k,l,o.$5("activity",D.Et,"Hareket",x,w),o.$5("variety",C.Q4,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.l(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b06.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a2(x).i("cO<1>"),x=new A.cO(x,w),x=new A.aE(x,x.gH(0),w.i("aE<aj.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("aj.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a39(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.l(["meals",p,"x",C.i.aa(o)===C.i.aa(n)?B.md(o)+" kcal":B.md(o)+"\u2013"+B.md(n)+" kcal"],v,u))}k.push(A.aL(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.E(A.b([p,A.a("{x} ml su",A.l(["x",B.md(r.z)],v,u)),A.a("{activityMin} dk hareket",A.l(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aT(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.c9x,C.A,m)}}
B.Kz.prototype={
B(){var x=$.H()
return new B.anJ(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b_Z)}}
B.anJ.prototype={
ganW(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.c2(x)<11)v="breakfast"
else{if(A.c2(x)<16)x="lunch"
else x=A.c2(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
ac(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
n.am()
x=n.a.d
if(x!=null){w=x.d
if(w==null)w=""
n.e.sbm(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.zD(m,r,o<=0?C.yo:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zD(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cOk(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.H()
u.F$=0}t.N()},
Uq(d){return this.bpQ(d)},
bpQ(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$Uq=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.m7(s).aUK(d),$async$Uq)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cO7(u,t))
case 1:return A.o(v,w)}})
return A.p($async$Uq,w)},
bd3(){var x,w,v,u=this,t=u.r.a.a,s=A.cA(A.ap(t,",","."))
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
return}u.j(new B.cO6(u,s,x,w))},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cO8(u))
t=u.c
t.toString
t=B.m7(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.ganW()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.av8(n?null:o.a,s,p,j,r,q,m),$async$mC)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cO9(u))
k=B.pL(l)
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
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cG(d,C.yo,new B.cOe()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.bz,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.ganW()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.ens(),u=new A.am(u,A.J(u).i("am<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bE(w,x,!0,v,D.bZk,new B.cOf(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aK(C.fK,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.clr,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbUE(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.af,new A.bp(C.P,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.oY(g.Q,12),t=v.$ti,v=new A.aE(v,v.gH(0),t.i("aE<aj.E>")),r=y.O,t=t.i("aj.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.aa(q.e)+" g"
m=q.e
l=C.i.aa(m)
k=q.arG(m).a
m=q.arG(m).b
m=C.i.aa(k)===C.i.aa(m)?B.md(k)+" kcal":B.md(k)+"\u2013"+B.md(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dU3(),A.a2(k).i("a9<1,k>")).E(0,", ")
w.push(A.aL(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cOg(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,M.Rc,f))}x.push(new A.aD(f,180,A.bz(w,f,f,f,f,f,!1,!1),f))
x.push(C.bO)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.G(new A.aA(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dJ(d,0,y.G),v=J.P(w.a),w=w.b,t=new A.dy(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aH(A.ca())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gabt().a
m=i.gabt().b
n=C.i.aa(n)===C.i.aa(m)?B.md(n)+" kcal":B.md(n)+"\u2013"+B.md(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eV(f,!1,f,D.aJu,f,!1,f,C.h.p(C.i.aa(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cOh(p,g),f,f,f,f,f,C.o,C.q,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.cz():k).e
k===$&&A.d()
x.push(new A.G(C.af,A.af(A.b([new A.e_(1,C.aI,n,f),new A.aD(90,f,m,f),A.b0(f,f,C.cm,f,f,new A.e("meal-item-remove-"+l,r),new B.cOi(p,g),f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aD(200,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cs1,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.b8("grams",g.r,"gram"),new A.b8("min",g.w,"en az kcal"),new A.b8("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aD(110,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),o.b,f,f,f,f,f,2,new A.bW(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a5(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c32,f,f,g.gbd2(),f,f))
x.push(A.i2(A.b([v,A.a4(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.c4J,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c2N,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f))
a1.push(A.aq(A.bz(x,f,f,f,f,f,!1,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.l(["x",B.b38(a0.a,a0.b)],u,y.X)),D.cme,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a5(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cOj(a4),f,f)
d=g.at
x=d?f:g.gUr()
a1.push(A.af(A.b([a2,C.aa,A.aC(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cha,f,f,f,x,f,f)],a3),C.w,f,C.dv,C.e,0,f))
return A.wA(f,f,new A.bP(D.an7,new A.G(C.r,A.y(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.c78,C.fV,f,f,f)}}
B.anK.prototype={
B(){return new B.anL()}}
B.anL.prototype={
T(){this.a5()
if(this.d==null)this.hH()},
hH(){this.j(new B.cOl(this,new A.av(Date.now(),0,!1)))},
q_(d){return this.bmk(d)},
bmk(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q_=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.d5(p,null,"meal-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$q_)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.m7(p).aTg(d),$async$q_)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pL(q)
A.ae(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$q_,w)},
n(d){var x=A.x(d)
return new A.ex(this.d,new B.cOq(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gC_(),null,y.P)}}
B.T_.prototype={
B(){return new B.aTX()}}
B.aTX.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=B.m7(x).aYB(w.a.c)}},
n(d){var x=A.x(d),w=A.bd(10),v=this.a.d
return A.nZ(w,new A.aD(v,v*1.25,A.bS(new B.d4K(this,x.ax),this.d,y.v),null),C.aH)}}
B.ahY.prototype={
B(){return new B.ahZ()}}
B.ahZ.prototype={
T(){this.a5()
if(this.d==null)this.hH()},
hH(){this.j(new B.bT4(this,new A.av(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.cu(F.aZ,D.bTq,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bT8(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a4(C.x,A.b([r,A.ko(A.cx(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.a9,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.ex(u.d,new B.bT9(u),t,u.gC_(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.Kj.prototype={
B(){var x=$.H()
return new B.ahX(new A.L(new A.ak("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.ahX.prototype={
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
break}u.j(new B.bSX(u))
t=u.c
t.toString
t=B.m7(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.av_(A.cA(A.ap(p,",",".")),m,q,r,s,l),$async$mC)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bSY(u))
n=B.pL(o)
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
for(t=B.elh(),t=new A.am(t,A.J(t).i("am<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bE(w,x,!0,u,D.ckR,new B.bT0(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.elg(),q=new A.am(q,A.J(q).i("am<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bE(w,x,!0,v,D.bRF,new B.bT1(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c2P,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.cpU,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c5i,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)],s),C.w,o,C.d,C.H,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a5(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bT2(d),o,o)
x=p.x?o:p.gUr()
w=A.j(d).e
w===$&&A.d()
return A.bH(A.b([v,A.aC(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.u,o,o,D.caF,o,o,o,x,o,o)],s),new A.aD(420,o,t,o),o,D.bR_,!0,n)}}
B.aiQ.prototype={
B(){return new B.aiR(A.aM(y.N),D.b_Y)},
X7(d){return this.d.$1(d)}}
B.aiR.prototype={
gaOJ(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a5()
if(x.d==null&&x.gaOJ())x.hH()},
hH(){return this.j(new B.c4Q(this))},
C0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$C0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.awp(j),$async$C0)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c4R(u))
j=u.c
j.toString
p=B.m7(j)
x=4
return A.h(p.o4("body",s,r),$async$C0)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c4S(u))
j=u.c
j.toString
n=B.pL(o)
A.ae(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aP8(u.x,u.y,u.z,j,m,q,new A.av(n,0,!1)),$async$C0)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.VN(j),$async$C0)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c4T(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b5(k)
A.ae(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.l(["x",n.E(k," ")],y.N,y.X)))}else{j.toString
n=B.pL(l)
A.ae(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hH()
case 1:return A.o(v,w)}})
return A.p($async$C0,w)},
a6O(d){return this.bjK(d)},
bjK(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a6O=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.P(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.m7(t).aRJ(p[1].a,p[0].a),$async$a6O)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c4N(s,u,p))}else{p=B.pL(q)
A.ae(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a6O,w)},
q_(d){return this.bmh(d)},
bmh(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q_=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.d5(p,null,"body-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$q_)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.m7(p).aTe(d),$async$q_)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pL(q)
A.ae(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c4O(u,d))
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$q_,w)},
a6P(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.am(f,A.J(f).i("am<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aD(190,u,A.bE(t,g,!0,s,new A.e(d,y.O),new B.c4P(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaOJ()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fn(C.A,m,m,D.coS,new B.c53(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c54(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fn(C.A,m,m,D.c2T,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.l(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c55(n):m
t=A.j(d).e
t===$&&A.d()
return A.y(A.b([new A.bp(C.qY,x,m,m),C.v,w,v,A.aC(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.u,m,m,D.bXy,m,m,m,u,m,m)],y.p),C.m,D.cmV,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a6P("body-pose","Poz",B.eQz(),n.w,new B.c56(n))
t=n.a6P("body-distance","Kamera mesafesi",B.eQT(),n.x,new B.c57(n))
s=n.a6P("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eQU(),n.y,new B.c58(n))
r=n.a6P("body-lighting",A.a("I\u015f\u0131k",m),B.eTY(),n.z,new B.c59(n))
q=n.at
p=q?m:n.gbUF()
o=y.p
return A.y(A.b([new A.bp(C.qY,x,m,new A.e("body-limits",y.O)),C.v,w,C.I,v,C.p,A.a4(C.x,A.b([u,t,s,r,A.cu(D.aHl,D.c_e,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a9u,m,8,12),C.G,new A.ex(n.d,new B.c5a(n,k),m,n.gC_(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.arS.prototype={
B(){return new B.arT()},
X7(d){return this.d.$1(d)},
c6_(){return this.e.$0()}}
B.arT.prototype={
gjm(){var x=this.d
return x===$?this.d=this.a.c:x},
ganU(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.L(new A.ak(x,C.D,C.C),$.H())}return w},
ganV(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ag(x,1)
if(x==null)x=""
w=$.H()
v.f!==$&&A.aB()
u=v.f=new A.L(new A.ak(x,C.D,C.C),w)}return u},
q(){var x=this.ganU(),w=$.H()
x.G$=w
x.F$=0
x=this.ganV()
x.G$=w
x.F$=0
this.N()},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.ganU()
r=A.b3(C.b.t(s.a.a),null)
q=C.b.t(u.ganV().a.a)
p=A.cA(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ae(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjm().c__(new B.dm1(r),new B.dm2(u,p))
x=3
return A.h(u.a.X7(t),$async$mC)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
A.ae(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mC,w)},
Pd(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Pd=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.d5(o,null,"wellness-delete-all-confirm",A.i(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$Pd)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.m7(o).aTc(),$async$Pd)
case 4:q=e
if(u.c==null){x=1
break}p=B.pL(q)
o=u.c
o.toString
t=p==null
A.ae(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.c6_()
case 1:return A.o(v,w)}})
return A.p($async$Pd,w)},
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
t.push(A.ez(f,new A.e("pref-allergen-"+p,r),o,new B.dm9(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a4(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b50[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.ez(f,new A.e("pref-diet-"+m,r),l,new B.dma(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a4(C.x,o,C.z,f,6,6)
o=g.ganU()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cqw,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)
o=g.gjm()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aD(320,f,l,f),C.G,A.fn(C.A,f,f,D.ct7,new B.dmb(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjm().e){d=g.ganV()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.aw,new A.aD(320,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c1g,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f),f))}d=g.gjm()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cQ(C.A,f,D.co1,new B.dmc(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjm()
v=g.gjm().e?new B.dmd(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cQ(C.A,f,D.cfz,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjm()
v=A.b([],y.t)
for(s=y.S,r=A.bX([30,90,180,365,g.gjm().w],s),r=A.e4(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.l(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.af(A.b([d,I.fg(f,!1,!1,v,D.c46,new B.dme(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.aC(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.crq,f,f,f,g.gUr(),f,f))
o.push(C.bu)
o.push(C.bO)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.I)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.v8(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c8(D.aGn,D.c3d,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbmp(),x))
return A.y(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","Kz(v)","Kj(v)","A<C>(AO)","A<~>(E)","A<~>({photo:HV?})","A<~>(k)"])
B.dG1.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pL(x)},
$S:0}
B.dG5.prototype={
$1(d){var x=this.a
return x.j(new B.dG4(x,this.b))},
$S:2}
B.dG4.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dG6.prototype={
$0(){var x=this.a
x.j(new B.dG3(x))},
$S:0}
B.dG3.prototype={
$0(){var x=this.a
x.e=C.a9s
x.d=D.K9;++x.w},
$S:0}
B.dG2.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dAK.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.ax7(w.d.ap(-5184e8),w.d)
x=w.d
w.f=v.b0S(x,x.ap(864e8))},
$S:0}
B.dAD.prototype={
$1(d){return new B.Kz(this.a.gaCK(),null,this.b,null)},
$S:z+2}
B.dAI.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a5(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dAG(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bH(A.b([w,A.aC(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.u,u,u,D.cq1,u,u,u,new B.dAH(d),u,u)],y.p),new A.aD(520,u,x,u),u,u,!0,t)},
$S:39}
B.dAG.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dAH.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dAJ.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.nZ(A.bd(12),A.bjA(x.b,r,C.d7,!1,180,r,r),C.aH),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.G(C.bE,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.aa(w.c)
w=C.i.ag(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.l(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cr(A.y(u,C.m,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.a_)
x=A.j(d).e
x===$&&A.d()
x=A.a5(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dAE(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.bH(A.b([x,A.aC(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.u,r,r,D.bVP,r,r,r,new B.dAF(d),r,r)],v),u,r,D.cnG,!1,q)},
$S:39}
B.dAE.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dAF.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dAC.prototype={
$1(d){return new B.Kj(this.a.gaCK(),null)},
$S:z+3}
B.dAQ.prototype={
$0(){var x=this.a
x.d=x.d.ap(-864e8)
x.hH()},
$S:0}
B.dAR.prototype={
$0(){var x=this.a
x.d=x.d.ap(864e8)
x.hH()},
$S:0}
B.dAS.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a7t(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaK(u),s=this.a,r=y.p,q=A.b([new B.aNn(t,s.a.c.c,s.gbdn(),v)],r),p=e.b
if(C.c.a8(p,new B.dAM(s))){x=A.a2(p)
w=x.i("eT<1,k>")
C.c.v(q,A.b([C.v,new A.bp(N.ia,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.l(["x",A.el(new A.eT(new A.a6(p,new B.dAN(s),x.i("a6<1>")),new B.dAO(),w),w.i("ad.E")).E(0,", ")],y.N,y.X)),v,D.c8l)],r))}q.push(C.v)
q.push(new A.ex(s.f,new B.dAP(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.I)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.l(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b06(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.B,v,C.d,C.e,0,C.f)},
$S:1969}
B.dAM.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:573}
B.dAN.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:573}
B.dAO.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1971}
B.dAP.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b5(e)
if(q.gab(e))q=C.a0
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.a9G(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.c2(s)),2,"0")+":"+C.b.S(C.h.p(A.cD(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dAL(v,d,u),r,!1))}q=A.a4(C.x,x,C.z,r,6,6)}return q},
$S:1972}
B.dAL.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m7(s).aTm(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pL(r)
A.ae(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hH()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cnz.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.af(A.b([A.aK(e,w.ax.b,x,x,18),C.aa,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.I,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aD(this.a,x,A.aT(new A.G(C.K,A.y(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1973}
B.cnA.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cOk.prototype={
$1(d){return this.a.Uq("")},
$S:7}
B.cO7.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pL(x)},
$S:0}
B.cO6.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eB1(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bE(C.aD)},
$S:0}
B.cO8.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cO9.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cOe.prototype={
$2(d,e){return new A.B(d.a+e.gabt().a,d.b+e.gabt().b)},
$S:1974}
B.cOf.prototype={
$1(d){var x=this.a
return x.j(new B.cOd(x,d))},
$S:4}
B.cOd.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.ganW():w},
$S:0}
B.cOg.prototype={
$0(){var x=this.a
return x.j(new B.cOc(x,this.b))},
$S:0}
B.cOc.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zD(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cOh.prototype={
$1(d){var x=A.cA(d)
if(x==null||x<=0)return
this.b.j(new B.cOb(this.a,x))},
$S:3}
B.cOb.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cOi.prototype={
$0(){var x=this.b
return x.j(new B.cOa(this.a,x))},
$S:0}
B.cOa.prototype={
$0(){return C.c.fk(this.b.z,this.a.b)},
$S:0}
B.cOj.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.cOl.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m7(v).aXo(A.b9(A.ac(x),A.ab(x),A.ah(x),0,0,0,0).ap(-5184e8),A.b9(A.ac(x),A.ab(x),A.ah(x),0,0,0,0).ap(864e8))},
$S:0}
B.cOq.prototype={
$2(d,e){var x
if(J.bo(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bp(C.P,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.cOp(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1975}
B.cOp.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.ax8,new B.T_(l,72,q),q))
l=d.c
x=B.ens().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a39(x)+" "+B.ejM(x)+" \xb7 "+B.b38(d.gc4l(),d.gc4k()),q,q,q,q,q,w.x,q,q,q),C.I],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.aa(u.c)
s=u.d
r=u.e
s=C.i.aa(s)===C.i.aa(r)?B.md(s)+" kcal":B.md(s)+"\u2013"+B.md(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.aq(A.y(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.b0(q,q,H.eF,q,q,new A.e("meal-edit-"+p,o),new B.cOn(x,n,d),q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.b0(q,q,E.dP,q,q,new A.e("meal-delete-"+p,o),new B.cOo(x,d),q,q,q,A.i(n,"wellness.sil",q),q))
return A.aT(new A.G(C.ac,A.af(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aw,q)},
$S:1976}
B.cOn.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bL(!0,new B.cOm(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOm.prototype={
$1(d){var x=this.a
return new B.Kz(x.b,x,null,null)},
$S:z+2}
B.cOo.prototype={
$0(){return this.a.q_(this.b)},
$S:0}
B.d4K.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.qn(u.a,v,C.i.aa(this.a.a.d*A.ba(d,C.dF,y.w).w.b),new B.d4J(),C.d7,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.wu(v,w==null?x.k2:w,!0)
break A}x=C.j8
break A}return x},
$S:1977}
B.d4J.prototype={
$3(d,e,f){return C.j8},
$S:111}
B.bT4.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m7(v).aP5(A.b9(A.ac(x),A.ab(x),A.ah(x),0,0,0,0).ap(-11232e8),A.b9(A.ac(x),A.ab(x),A.ah(x),0,0,0,0).ap(864e8))},
$S:0}
B.bT8.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bL(!0,new B.bT7(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bT7.prototype={
$1(d){return new B.Kj(new A.av(Date.now(),0,!1),null)},
$S:z+3}
B.bT9.prototype={
$2(d,e){var x
if(J.bo(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bp(C.P,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.bT6(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:1978}
B.bT6.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.elh().h(0,r)
r=q==null?r:q
q=d.d
x=B.elg().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.l(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a39(r)+" "+B.ejM(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ag(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.l(["x",B.md(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.l(["x",B.b38(d.w,d.x)],x,w)))
r=A.c(C.c.E(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aT(A.aL(!1,u,u,u,!0,u,u,u,!0,u,u,D.aGM,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.b0(u,u,E.dP,u,u,new A.e("activity-delete-"+t,s),new B.bT5(this.a,x,d),u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aw,u)},
$S:1979}
B.bT5.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m7(s).aTb(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pL(r)
A.ae(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hH()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bSX.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bSY.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bT0.prototype={
$1(d){var x=this.a
return x.j(new B.bT_(x,d))},
$S:4}
B.bT_.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bT1.prototype={
$1(d){var x=this.a
return x.j(new B.bSZ(x,d))},
$S:4}
B.bSZ.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bT2.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.c4Q.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.m7(w).aQt()},
$S:0}
B.c4R.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c4S.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c4T.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c4N.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a2(x).i("cO<1>")
x=A.a1(new A.cO(x,w),w.i("aj.E"))
v.r=x},
$S:0}
B.c4O.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c4P.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c53.prototype={
$1(d){var x=this.a
return x.j(new B.c52(x,d))},
$S:17}
B.c52.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c54.prototype={
$1(d){var x=this.a
return x.j(new B.c51(x,d))},
$S:17}
B.c51.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c55.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.X7(t.c.aSi(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c56.prototype={
$1(d){var x=this.a
return x.j(new B.c50(x,d))},
$S:3}
B.c50.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c57.prototype={
$1(d){var x=this.a
return x.j(new B.c5_(x,d))},
$S:3}
B.c5_.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c58.prototype={
$1(d){var x=this.a
return x.j(new B.c4Z(x,d))},
$S:3}
B.c4Z.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c59.prototype={
$1(d){var x=this.a
return x.j(new B.c4Y(x,d))},
$S:3}
B.c4Y.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c5a.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b5(a3)
if(a1.gab(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bp(C.P,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.aq(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.l(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c4V(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.af(A.b([t,A.e7(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cqE,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.T_(o.c,184,e),C.X,A.c(B.a39(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.l(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.l(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.l(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.U(q)
k=k==null?e:k.f
k=(k==null?$.cz():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.U(q)
i=i==null?e:i.f
i=(i==null?$.cz():i).e
i===$&&A.d()
m.push(A.af(A.b([new A.MD(l,new B.c4W(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a9y,new A.e("body-select-"+n,t)),k,C.hA,A.b0(e,e,E.dP,e,e,new A.e("body-delete-"+n,t),new B.c4X(x,o),e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aD(200,e,new A.bC(e,e,e,e,C.A,new A.G(C.fD,A.y(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a4(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghg(),e,e,e,e,e,x.w,e,e,e),C.I,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.l(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.G(C.bz,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.bz,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.T_(g.c,160,e),A.c(B.a39(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a4(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.aT(new A.G(C.K,A.y(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c4b,C.A,e)],d))}return A.y(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1980}
B.c4V.prototype={
$0(){return this.a.a6O(this.b)},
$S:0}
B.c4W.prototype={
$1(d){var x=this.a
return x.j(new B.c4U(x,d,this.b))},
$S:17}
B.c4U.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c4X.prototype={
$0(){return this.a.q_(this.b)},
$S:0}
B.dm1.prototype={
$0(){return this.a},
$S:1981}
B.dm2.prototype={
$0(){return this.a.gjm().e?this.b:null},
$S:527}
B.dm9.prototype={
$1(d){var x=this.a
return x.j(new B.dm8(x,d,this.b))},
$S:2}
B.dm8.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjm()
if(r.b){x=A.a1(q.gjm().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjm().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bYJ(x)},
$S:0}
B.dma.prototype={
$1(d){var x=this.a
return x.j(new B.dm7(x,d,this.b))},
$S:2}
B.dm7.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjm()
if(r.b){x=A.a1(q.gjm().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjm().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bYQ(x)},
$S:0}
B.dmb.prototype={
$1(d){var x=this.a
return x.j(new B.dm6(x,d))},
$S:17}
B.dm6.prototype={
$0(){var x=this.a,w=x.gjm(),v=this.b===!0
return x.d=w.aSi(v,v&&null)},
$S:0}
B.dmc.prototype={
$1(d){var x=this.a
return x.j(new B.dm5(x,d))},
$S:2}
B.dm5.prototype={
$0(){var x=this.a
return x.d=x.gjm().aSd(this.b)},
$S:0}
B.dmd.prototype={
$1(d){var x=this.a
return x.j(new B.dm4(x,d))},
$S:2}
B.dm4.prototype={
$0(){var x=this.a
return x.d=x.gjm().bYM(this.b)},
$S:0}
B.dme.prototype={
$1(d){var x=this.a
return x.j(new B.dm3(x,d))},
$S:49}
B.dm3.prototype={
$0(){var x=this.a
return x.d=x.gjm().bZr(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.aub.prototype,"galO","a5_",4)
var u
w(u=B.atw.prototype,"gC_","hH",1)
x(u,"gbdn","ZT",5)
v(u,"gbd4",0,0,null,["$1$photo","$0"],["zP","bd5"],6,0,0)
w(u,"gbGe","os",0)
w(u,"gbcF","ZR",0)
x(u=B.anJ.prototype,"gbUE","Uq",7)
w(u,"gbd2","bd3",1)
w(u,"gUr","mC",0)
w(B.anL.prototype,"gC_","hH",1)
w(B.ahZ.prototype,"gC_","hH",1)
w(B.ahX.prototype,"gUr","mC",0)
w(u=B.aiR.prototype,"gC_","hH",1)
w(u,"gbUF","C0",0)
w(u=B.arT.prototype,"gUr","mC",0)
w(u,"gbmp","Pd",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Yr,B.zD])
w(B.KM,A.iJ)
x(A.D,[B.Kc,B.atv,B.Kz,B.anK,B.T_,B.ahY,B.Kj,B.aiQ,B.arS])
x(A.F,[B.aub,B.atw,B.anJ,B.anL,B.aTX,B.ahZ,B.ahX,B.aiR,B.arT])
x(A.dq,[B.dG1,B.dG4,B.dG6,B.dG3,B.dG2,B.dAK,B.dAG,B.dAH,B.dAE,B.dAF,B.dAQ,B.dAR,B.dAL,B.cnA,B.cO7,B.cO6,B.cO8,B.cO9,B.cOd,B.cOg,B.cOc,B.cOb,B.cOi,B.cOa,B.cOj,B.cOl,B.cOn,B.cOo,B.bT4,B.bT8,B.bT5,B.bSX,B.bSY,B.bT_,B.bSZ,B.bT2,B.c4Q,B.c4R,B.c4S,B.c4T,B.c4N,B.c4O,B.c52,B.c51,B.c55,B.c50,B.c5_,B.c4Z,B.c4Y,B.c4V,B.c4U,B.c4X,B.dm1,B.dm2,B.dm8,B.dm7,B.dm6,B.dm5,B.dm4,B.dm3])
x(A.d3,[B.dG5,B.dAD,B.dAI,B.dAJ,B.dAC,B.dAM,B.dAN,B.dAO,B.cnz,B.cOk,B.cOf,B.cOh,B.cOp,B.cOm,B.d4J,B.bT7,B.bT6,B.bT0,B.bT1,B.c4P,B.c53,B.c54,B.c56,B.c57,B.c58,B.c59,B.c4W,B.dm9,B.dma,B.dmb,B.dmc,B.dmd,B.dme])
x(A.ej,[B.dAS,B.dAP,B.cOe,B.cOq,B.d4K,B.bT9,B.c5a])
x(A.N,[B.aNn,B.b06])})()
A.cV(b.typeUniverse,JSON.parse('{"atv":{"D":[],"r":[]},"Kz":{"D":[],"r":[]},"anK":{"D":[],"r":[]},"T_":{"D":[],"r":[]},"ahY":{"D":[],"r":[]},"Kj":{"D":[],"r":[]},"aiQ":{"D":[],"r":[]},"arS":{"D":[],"r":[]},"Kc":{"D":[],"r":[]},"aub":{"F":["Kc"]},"atw":{"F":["atv"]},"aNn":{"N":[],"r":[]},"b06":{"N":[],"r":[]},"anJ":{"F":["Kz"]},"anL":{"F":["anK"]},"aTX":{"F":["T_"]},"ahZ":{"F":["ahY"]},"ahX":{"F":["Kj"]},"aiR":{"F":["aiQ"]},"arT":{"F":["arS"]}}'))
var y=(function rtii(){var x=A.T
return{T:x("pW"),f:x("jK"),r:x("ay<k>"),c:x("ay<E>"),W:x("z<wl>"),I:x("z<ay<k>>"),t:x("z<ay<E>>"),n:x("z<zD>"),s:x("z<k>"),p:x("z<r>"),G:x("zD"),z:x("te"),w:x("hn"),K:x("R"),k:x("ex<u<pW>>"),V:x("ex<u<wl>>"),P:x("ex<u<te>>"),l:x("ex<u<AN>>"),m:x("ex<EX>"),v:x("U<k>"),N:x("k"),O:x("e<k>"),o:x("ahG"),y:x("C"),A:x("@"),S:x("E"),X:x("R?"),E:x("Yr?"),U:x("+(m6,k,Yr)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.an7=new A.aU(0,1/0,0,820)
D.ax8=new A.aA(0,0,12,0)
D.aD1=new A.V(61818,"MaterialIcons",!1)
D.Et=new A.V(63165,"MaterialIcons",!1)
D.aER=new A.V(983193,"MaterialIcons",!1)
D.aFC=new A.V(984725,"MaterialIcons",!1)
D.aCD=new A.V(61352,"MaterialIcons",!1)
D.aGn=new A.aI(D.aCD,null,null,null,null)
D.aEi=new A.V(63160,"MaterialIcons",!1)
D.aGv=new A.aI(D.aEi,null,null,null,null)
D.aGM=new A.aI(D.Et,null,null,null,null)
D.aFj=new A.V(983659,"MaterialIcons",!1)
D.aHl=new A.aI(D.aFj,null,null,null,null)
D.aJu=new A.bW(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aNK=x([200,500],A.T("z<E>"))
D.aDJ=new A.V(62541,"MaterialIcons",!1)
D.K9=new B.KM("Bug\xfcn",D.aDJ,0,"today")
D.czq=new B.KM("\xd6\u011f\xfcnler",C.i4,1,"meals")
D.czo=new B.KM("Hareket",D.Et,2,"activity")
D.czn=new B.KM("V\xfccut foto\u011fraflar\u0131",C.Ee,3,"body")
D.czp=new B.KM("Ayarlar",C.wP,4,"settings")
D.aXw=x([D.K9,D.czq,D.czo,D.czn,D.czp],A.T("z<KM>"))
D.b_Y=x([],y.W)
D.b_Z=x([],A.T("z<Hf>"))
D.b50=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bR_=new A.e("activity-editor",y.O)
D.bRF=new A.e("act-intensity",y.O)
D.bTq=new A.e("activity-add",y.O)
D.bTA=new A.e("wellness-add-activity",y.O)
D.bVP=new A.e("meal-photo-continue",y.O)
D.bXy=new A.e("body-consent-save",y.O)
D.bZk=new A.e("meal-type",y.O)
D.c_e=new A.e("body-upload",y.O)
D.c_T=new A.e("wellness-prev-day",y.O)
D.c1g=new A.e("pref-weight",y.O)
D.c1T=new A.e("wellness-error",y.O)
D.c2N=new A.e("meal-note",y.O)
D.c2P=new A.e("act-duration",y.O)
D.c2T=new A.e("body-consent",y.O)
D.c32=new A.e("meal-manual-add",y.O)
D.c3d=new A.e("wellness-delete-all",y.O)
D.c46=new A.e("pref-retention",y.O)
D.c4b=new A.e("body-compare-result",y.O)
D.c4f=new A.e("wellness-day",y.O)
D.c4J=new A.e("meal-manual",y.O)
D.c5i=new A.e("act-steps",y.O)
D.c78=new A.e("meal-editor",y.O)
D.c8l=new A.e("wellness-allergen-warnings",y.O)
D.c9w=new A.e("wellness-view",y.O)
D.c9x=new A.e("wellness-week",y.O)
D.caF=new A.e("act-save",y.O)
D.cbS=new A.e("wellness-add-meal",y.O)
D.cdp=new A.e("wellness-photo-meal",y.O)
D.cfz=new A.e("pref-body-consent",y.O)
D.cha=new A.e("meal-save",y.O)
D.ckR=new A.e("act-kind",y.O)
D.clr=new A.e("meal-food-search",y.O)
D.cme=new A.e("meal-preview",y.O)
D.cmV=new A.e("body-gate",y.O)
D.cnG=new A.e("meal-photo-result",y.O)
D.co1=new A.e("pref-photo-consent",y.O)
D.coS=new A.e("body-adult",y.O)
D.cpU=new A.e("act-distance",y.O)
D.cq1=new A.e("photo-consent-grant",y.O)
D.cqw=new A.e("pref-water",y.O)
D.cqE=new A.e("body-compare",y.O)
D.crq=new A.e("pref-save",y.O)
D.cs1=new A.e("meal-manual-name",y.O)
D.ct7=new A.e("pref-adult",y.O)
D.cvq=new A.e("wellness-next-day",y.O)
D.cw2=new B.ahY(null)})()};
(a=>{a["3Q2OrJpEyHDRiN21ixedwjkmnAA="]=a.current})($__dart_deferred_initializers__);