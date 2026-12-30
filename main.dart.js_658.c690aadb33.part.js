((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,E,G,H,I,K,L,M,N,B={
eKZ(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Z8(a2,a1,0,0,0)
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
return new B.Z8(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
PJ(d){return B.eL_(d)},
eL_(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$PJ=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.evv(d,null),$async$PJ)
case 8:x=7
return A.h(f.iQ(),$async$PJ)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pW(r))
x=10
return A.h(B.evv(d,p),$async$PJ)
case 10:x=9
return A.h(f.iQ(),$async$PJ)
case 9:o=f
x=11
return A.h(o.b.qL(C.Fj),$async$PJ)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eKZ(J.uu(C.cM.gcZ(n)),m,l,q,r)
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
return A.p($async$PJ,w)},
Z8:function Z8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
evX(){var x=null,w=y.N
return A.j(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
etJ(){var x=null,w=y.N
return A.j(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
etI(){var x=y.N
return A.j(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eZv(){var x=y.N
return A.j(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eZP(){var x=y.N
return A.j(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eZQ(){var x=y.N
return A.j(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
f1V(){var x=y.N
return A.j(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
mn(d){var x,w,v,u=C.h.p(C.i.a9(d)),t=new A.e0("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b4R(d,e){return C.i.a9(d)===C.i.a9(e)?B.mn(d)+" kcal":B.mn(d)+"\u2013"+B.mn(e)+" kcal"},
eJK(d,e,f,g){return new B.zW(null,null,null,g,d,f,e)},
zW:function zW(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pP(d){var x,w
A:{x=null
if(d instanceof A.H)break A
if(d instanceof A.ar){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.aV){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.X){w=d.a
x=w
break A}}return x},
a3P(d){var x=null
return""+A.ag(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.aa(d)-1]},
esb(d){return C.b.S(C.h.p(A.bY(d)),2,"0")+":"+C.b.S(C.h.p(A.cw(d)),2,"0")},
axW(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$axW=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.BH("image/png,image/jpeg,image/webp"),$async$axW)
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
return A.h(B.PJ(t),$async$axW)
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
return A.p($async$axW,w)},
eQ0(){return new B.Kx(null)},
L7:function L7(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Kx:function Kx(d){this.a=d},
avC:function avC(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dN6:function dN6(d,e){this.a=d
this.b=e},
dNa:function dNa(d,e){this.a=d
this.b=e},
dN9:function dN9(d,e){this.a=d
this.b=e},
dNb:function dNb(d){this.a=d},
dN8:function dN8(d){this.a=d},
dN7:function dN7(d,e){this.a=d
this.b=e},
auV:function auV(d,e,f){this.c=d
this.d=e
this.a=f},
auW:function auW(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dHw:function dHw(d,e){this.a=d
this.b=e},
dHp:function dHp(d,e){this.a=d
this.b=e},
dHu:function dHu(){},
dHs:function dHs(d){this.a=d},
dHt:function dHt(d){this.a=d},
dHv:function dHv(d,e){this.a=d
this.b=e},
dHq:function dHq(d){this.a=d},
dHr:function dHr(d){this.a=d},
dHo:function dHo(d){this.a=d},
dHC:function dHC(d){this.a=d},
dHD:function dHD(d){this.a=d},
dHE:function dHE(d,e){this.a=d
this.b=e},
dHy:function dHy(d){this.a=d},
dHz:function dHz(d){this.a=d},
dHA:function dHA(){},
dHB:function dHB(d){this.a=d},
dHx:function dHx(d,e,f){this.a=d
this.b=e
this.c=f},
aOV:function aOV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cqo:function cqo(d,e){this.a=d
this.b=e},
cqp:function cqp(d,e){this.a=d
this.b=e},
b1M:function b1M(d,e){this.c=d
this.a=e},
KU:function KU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoV:function aoV(d,e,f,g,h,i,j,k){var _=this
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
cSC:function cSC(d){this.a=d},
cSp:function cSp(d,e){this.a=d
this.b=e},
cSo:function cSo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cSq:function cSq(d){this.a=d},
cSr:function cSr(d){this.a=d},
cSw:function cSw(){},
cSx:function cSx(d){this.a=d},
cSv:function cSv(d,e){this.a=d
this.b=e},
cSy:function cSy(d,e){this.a=d
this.b=e},
cSu:function cSu(d,e){this.a=d
this.b=e},
cSz:function cSz(d,e){this.a=d
this.b=e},
cSt:function cSt(d,e){this.a=d
this.b=e},
cSA:function cSA(d,e){this.a=d
this.b=e},
cSs:function cSs(d,e){this.a=d
this.b=e},
cSB:function cSB(d){this.a=d},
aoW:function aoW(d){this.a=d},
aoX:function aoX(){this.c=this.a=this.d=null},
cSD:function cSD(d,e){this.a=d
this.b=e},
cSI:function cSI(d,e){this.a=d
this.b=e},
cSH:function cSH(d,e,f){this.a=d
this.b=e
this.c=f},
cSF:function cSF(d,e,f){this.a=d
this.b=e
this.c=f},
cSE:function cSE(d){this.a=d},
cSG:function cSG(d,e){this.a=d
this.b=e},
TD:function TD(d,e,f){this.c=d
this.d=e
this.a=f},
aVA:function aVA(){this.c=this.a=this.d=null},
d9V:function d9V(d,e){this.a=d
this.b=e},
d9U:function d9U(){},
aiY:function aiY(d){this.a=d},
aiZ:function aiZ(){this.c=this.a=this.d=null},
bVp:function bVp(d,e){this.a=d
this.b=e},
bVt:function bVt(d,e){this.a=d
this.b=e},
bVs:function bVs(){},
bVu:function bVu(d){this.a=d},
bVr:function bVr(d,e){this.a=d
this.b=e},
bVq:function bVq(d,e,f){this.a=d
this.b=e
this.c=f},
KE:function KE(d,e){this.c=d
this.a=e},
aiX:function aiX(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bVh:function bVh(d){this.a=d},
bVi:function bVi(d){this.a=d},
bVl:function bVl(d){this.a=d},
bVk:function bVk(d,e){this.a=d
this.b=e},
bVm:function bVm(d){this.a=d},
bVj:function bVj(d,e){this.a=d
this.b=e},
bVn:function bVn(d){this.a=d},
ajR:function ajR(d,e,f){this.c=d
this.d=e
this.a=f},
ajS:function ajS(d,e){var _=this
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
c7i:function c7i(d){this.a=d},
c7j:function c7j(d){this.a=d},
c7k:function c7k(d){this.a=d},
c7l:function c7l(d){this.a=d},
c7f:function c7f(d,e,f){this.a=d
this.b=e
this.c=f},
c7g:function c7g(d,e){this.a=d
this.b=e},
c7h:function c7h(d,e){this.a=d
this.b=e},
c7w:function c7w(d){this.a=d},
c7v:function c7v(d,e){this.a=d
this.b=e},
c7x:function c7x(d){this.a=d},
c7u:function c7u(d,e){this.a=d
this.b=e},
c7y:function c7y(d){this.a=d},
c7z:function c7z(d){this.a=d},
c7t:function c7t(d,e){this.a=d
this.b=e},
c7A:function c7A(d){this.a=d},
c7s:function c7s(d,e){this.a=d
this.b=e},
c7B:function c7B(d){this.a=d},
c7r:function c7r(d,e){this.a=d
this.b=e},
c7C:function c7C(d){this.a=d},
c7q:function c7q(d,e){this.a=d
this.b=e},
c7D:function c7D(d,e){this.a=d
this.b=e},
c7n:function c7n(d,e){this.a=d
this.b=e},
c7o:function c7o(d,e){this.a=d
this.b=e},
c7m:function c7m(d,e,f){this.a=d
this.b=e
this.c=f},
c7p:function c7p(d,e){this.a=d
this.b=e},
atd:function atd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ate:function ate(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
drV:function drV(d){this.a=d},
drW:function drW(d,e){this.a=d
this.b=e},
ds2:function ds2(d,e){this.a=d
this.b=e},
ds1:function ds1(d,e,f){this.a=d
this.b=e
this.c=f},
ds3:function ds3(d,e){this.a=d
this.b=e},
ds0:function ds0(d,e,f){this.a=d
this.b=e
this.c=f},
ds4:function ds4(d){this.a=d},
ds_:function ds_(d,e){this.a=d
this.b=e},
ds5:function ds5(d){this.a=d},
drZ:function drZ(d,e){this.a=d
this.b=e},
ds6:function ds6(d){this.a=d},
drY:function drY(d,e){this.a=d
this.b=e},
ds7:function ds7(d){this.a=d},
drX:function drX(d,e){this.a=d
this.b=e},
evv(d,e){return A.G9(d,!0,null,e)},
mh(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.arm:x}},D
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
B.Z8.prototype={
aL(){var x=this
return A.j(["width",x.a,"height",x.b,"brightness",A.G8(C.i.ai(x.c,1)),"contrast",A.G8(C.i.ai(x.d,1)),"sharpness",A.G8(C.i.ai(x.e,1))],y.N,y.K)}}
B.zW.prototype={
aL(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.j(["food_id",w,"grams",t,"source","food_db"],v,u):A.j(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gadf(){var x,w,v=this,u=v.a
if(u!=null)return u.atK(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.L7.prototype={
O(){return"_Tab."+this.b}}
B.Kx.prototype={
B(){return new B.avC(D.Kt)}}
B.avC.prototype={
T(){var x=this
x.a3()
if(x.e==null&&x.f==null)x.S7()},
S7(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$S7=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.mh(o)
x=3
return A.h(t.b0j(),$async$S7)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dN6(u,s))
x=!u.r&&s instanceof A.H?4:5
break
case 4:u.r=!0
x=6
return A.h(t.b0E(),$async$S7)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.H){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ac(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.j(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$S7,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aY7[x]
n.push(A.cI(A.aL(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dNa(v,w),v.d===w,!1,u))}q=A.b([new A.bj(I.wD,q,u,new A.e("wellness-limits",r)),C.w,new A.v0(n,p.a,C.B,8,u),C.F],o)
p=v.f
if(p!=null)q.push(new A.bj(C.N,p,u,D.c52))
else if(s==null){r=A.l(d).e
r===$&&A.d()
q.push(A.c(A.k(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.auV(s,v.ganI(),u)
break
case 1:n=new B.aoW(u)
break
case 2:n=D.cA8
break
case 3:n=new B.ajR(s,v.ganI(),u)
break
case 4:n=new B.atd(s,v.ganI(),new B.dNb(v),u)
break
default:n=u}q.push(new A.eK(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.z,D.ccY,C.d,C.e,0,C.f)},
a6H(d){return this.bRN(d)},
bRN(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a6H=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.mh(r).axm(d),$async$a6H)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pP(t)
if(s!=null){r=u.c
r.toString
A.ac(r,s)
v=!1
x=1
break}u.j(new B.dN7(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a6H,w)}}
B.auV.prototype={
B(){var x=new A.aw(Date.now(),0,!1)
return new B.auW(A.bb(A.ad(x),A.aa(x),A.ag(x),0,0,0,0))},
YB(d){return this.d.$1(d)}}
B.auW.prototype={
T(){this.a3()
if(this.e==null)this.hG()},
hG(){var x=this.c
x.toString
this.j(new B.dHw(this,B.mh(x)))},
gaES(){var x=new A.aw(Date.now(),0,!1),w=this.d,v=new A.aw(Date.now(),0,!1)
if(w.A(0,A.bb(A.ad(v),A.aa(v),A.ag(v),0,0,0,0)))w=x
else{w=this.d
w=A.bb(A.ad(w),A.aa(w),A.ag(w),12,0,0,0)}return w},
a0m(d){return this.bg6(d)},
bg6(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a0m=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.mh(r).aRL(d),$async$a0m)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pP(t)
A.ac(r,s==null?""+d+" ml su eklendi.":s)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$a0m,w)},
A7(d){return this.bfM(d)},
bfL(){return this.A7(null)},
bfM(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$A7=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.mh(t)
t=v.c
t.toString
x=5
return A.h(A.bF(!0,new B.dHp(v,d),t,y.y),$async$A7)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hG()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Xe(d.e),$async$A7)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$A7,w)},
ou(){return this.bJW()},
bJW(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ou=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eI(null,null,!0,null,new B.dHu(),t,null,!0,!0,y.y),$async$ou)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aUI(!0)
x=6
return A.h(u.a.YB(i),$async$ou)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.axW(t),$async$ou)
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
o=B.mh(t)
x=8
return A.h(o.o6("meal",r,q),$async$ou)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.H)){j=B.pP(n)
A.ac(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.b0X(t,p),$async$ou)
case 9:m=e
l=!(m instanceof A.H)
x=l?10:11
break
case 10:x=12
return A.h(o.Xe(t),$async$ou)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pP(m)
A.ac(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eI(null,null,!0,null,new B.dHv(j,k),t,null,!0,!0,y.y),$async$ou)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.A7(k),$async$ou)
case 17:x=14
break
case 15:x=18
return A.h(o.Xe(k.e),$async$ou)
case 18:j=u.c
if(j!=null){t=A.l(j).e
t===$&&A.d()
A.ac(j,A.k(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$ou,w)},
a0j(){var x=0,w=A.q(y.H),v=this,u
var $async$a0j=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bF(!0,new B.dHo(v),u,y.y),$async$a0j)
case 2:if(e===!0&&v.c!=null)v.hG()
return A.o(null,w)}})
return A.p($async$a0j,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.l(d).e
o===$&&A.d()
o=A.aW(q,q,K.ob,q,q,D.c2V,new B.dHC(r),q,q,q,A.k(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aw(Date.now(),0,!1)
w=x.A(0,A.bb(A.ad(w),A.aa(w),A.ag(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.j(["x",B.a3P(x)],y.N,y.X)):B.a3P(x)
x=A.c(x,D.c7u,q,q,q,q,p.ok.w,q,q,q)
w=A.l(d).e
w===$&&A.d()
w=A.k(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aw(Date.now(),0,!1)
t=y.p
w=A.af(A.b([o,new A.eJ(1,C.b6,x,q),A.aW(q,q,C.bY,q,q,D.czw,v.A(0,A.bb(A.ad(u),A.aa(u),A.ag(u),0,0,0,0))?q:new B.dHD(r),q,q,q,w,q)],t),C.v,q,C.d,C.e,0,q)
x=A.l(d).e
x===$&&A.d()
x=A.ct(C.aF,D.cfn,A.c(A.k(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbfK(),q)
o=A.l(d).e
o===$&&A.d()
o=A.bX(C.x4,D.cgY,A.c(A.k(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbJV(),q)
s=A.l(d).e
s===$&&A.d()
return A.y(A.b([w,C.o,A.a5(C.x,A.b([x,o,A.bX(D.aH2,D.bWg,A.c(A.k(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbfi(),q)],t),C.y,q,8,8),C.F,new A.ed(r.e,new B.dHE(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCw(),q,y.m)],t),C.z,q,C.d,C.e,0,C.f)}}
B.aOV.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cqo(A.bd(d,C.b3,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b4R(m.c,m.d)
n=o.$5("energy",D.aDs,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.j(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.a9(m.e)
x=C.i.a9(m.f)
w=C.i.a9(m.r)
v=C.i.a9(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aFj,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.mn(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.j(["x",B.mn(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aOk[u]
s=""+t
x.push(A.jV(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cqp(this,t),r,r))}l=o.$6$action("water",D.aG3,"Su",v+" ml",l,new A.G(C.ae,A.a5(C.x,x,C.y,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b4R(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.j(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.j(["x",B.mn(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.EF,"Hareket",x,w),o.$5("variety",C.Qp,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.j(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.y,r,12,12)}}
B.b1M.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a4(x).i("cQ<1>"),x=new A.cQ(x,w),x=new A.aD(x,x.gH(0),w.i("aD<ak.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ak.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a3P(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.j(["meals",p,"x",C.i.a9(o)===C.i.a9(n)?B.mn(o)+" kcal":B.mn(o)+"\u2013"+B.mn(n)+" kcal"],v,u))}k.push(A.aI(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.D(A.b([p,A.a("{x} ml su",A.j(["x",B.mn(r.z)],v,u)),A.a("{activityMin} dk hareket",A.j(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aR(A.y(k,C.v,m,C.d,C.e,0,C.f),m,m,m,D.ccZ,C.B,m)}}
B.KU.prototype={
B(){var x=$.I()
return new B.aoV(new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),A.b([],y.n),D.b0C)}}
B.aoV.prototype={
gapZ(){var x,w,v=this.y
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
if(q)r=new B.zW(m,r,o<=0?C.yB:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zW(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aS.id$.push(new B.cSC(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.F$=$.I()
u.E$=0}t.N()},
VQ(d){return this.bth(d)},
bth(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$VQ=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.mh(s).aXf(d),$async$VQ)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cSp(u,t))
case 1:return A.o(v,w)}})
return A.p($async$VQ,w)},
bfJ(){var x,w,v,u=this,t=u.r.a.a,s=A.cF(A.ap(t,",","."))
t=u.w.a.a
x=A.cF(A.ap(t,",","."))
t=u.x.a.a
w=A.cF(A.ap(t,",","."))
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
return}u.j(new B.cSo(u,s,x,w))},
mD(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mD=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.l(j).e
t===$&&A.d()
A.ac(j,A.k(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cSq(u))
t=u.c
t.toString
t=B.mh(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gapZ()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.axg(n?null:o.a,s,p,j,r,q,m),$async$mD)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cSr(u))
k=B.pP(l)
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
A.Y(t,!1).a0(!0)
case 1:return A.o(v,w)}})
return A.p($async$mD,w)},
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cA(d,C.yB,new B.cSw()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.bA,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.w)
x=g.gapZ()
w=A.l(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.evX(),u=new A.al(u,A.K(u).i("al<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.au(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.E,f,t))}u=y.N
v=A.bE(w,x,!0,v,D.c1h,new B.cSx(g),u)
x=A.l(a4).e
x===$&&A.d()
x=A.b([v,C.w,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aL(C.fN,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cpg,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbYS(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.ae,new A.bj(C.N,w,f,f),f))
x.push(C.o)
w=A.b([],a3)
for(v=J.p1(g.Q,12),t=v.$ti,v=new A.aD(v,v.gH(0),t.i("aD<ak.E>")),r=y.O,t=t.i("ak.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.a9(q.e)+" g"
m=q.e
l=C.i.a9(m)
k=q.atK(m).a
m=q.atK(m).b
m=C.i.a9(k)===C.i.a9(m)?B.mn(k)+" kcal":B.mn(k)+"\u2013"+B.mn(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.e11(),A.a4(k).i("a9<1,i>")).D(0,", ")
w.push(A.aI(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cSy(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,L.Rw,f))}x.push(new A.aE(f,180,A.bt(w,f,f,f,f,f,!1,!1),f))
x.push(C.bL)
w=A.l(a4).e
w===$&&A.d()
x.push(A.c(A.k(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.l(a4).e
w===$&&A.d()
x.push(new A.G(new A.aA(0,8,0,8),A.c(A.k(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dC(d,0,y.G),v=J.N(w.a),w=w.b,t=new A.dq(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aJ(A.c9())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gadf().a
m=i.gadf().b
n=C.i.a9(n)===C.i.a9(m)?B.mn(n)+" kcal":B.mn(n)+"\u2013"+B.mn(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eV(f,!1,f,D.aK3,f,!1,f,C.h.p(C.i.a9(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a6,f,1,f,!1,new B.cSz(p,g),f,f,f,f,f,C.p,C.q,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.cq():k).e
k===$&&A.d()
x.push(new A.G(C.ae,A.af(A.b([new A.dQ(1,C.az,n,f),new A.aE(90,f,m,f),A.aW(f,f,C.bM,f,f,new A.e("meal-item-remove-"+l,r),new B.cSA(p,g),f,f,f,A.k(k,"wellness.kaldir",f),f)],a3),C.v,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.w)
w=A.l(a4).e
w===$&&A.d()
w=A.c(A.k(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.l(a4).e
t===$&&A.d()
t=A.b([new A.aE(200,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cw3,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.bc("grams",g.r,"gram"),new A.bc("min",g.w,"en az kcal"),new A.bc("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aE(110,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),o.b,f,f,f,f,f,2,new A.bV(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f))}r=A.l(a4).e
r===$&&A.d()
t.push(A.a3(A.c(A.k(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c6f,f,f,g.gbfI(),f,f))
x.push(A.hO(A.b([v,A.a5(C.x,t,C.y,f,8,8)],a3),f,f,f,!1,D.c7Z,f,!1,f,f,f,C.B,w))
w=A.l(a4).e
w===$&&A.d()
x.push(A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c5Z,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f))
a1.push(A.at(A.bt(x,f,f,f,f,f,!1,!1),1))
a1.push(C.o)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.j(["x",B.b4R(a0.a,a0.b)],u,y.X)),D.cq6,f,f,f,f,a2,f,f,f))
a1.push(C.o)
a2=A.l(a4).e
a2===$&&A.d()
a2=A.a3(A.c(A.k(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cSB(a4),f,f)
d=g.at
x=d?f:g.gVR()
a1.push(A.af(A.b([a2,C.ac,A.ax(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.t,f,f,D.ckR,f,f,f,x,f,f)],a3),C.v,f,C.dw,C.e,0,f))
return A.wR(f,f,new A.bQ(D.ant,new A.G(C.r,A.y(a1,C.z,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.cau,C.fY,f,f,f)}}
B.aoW.prototype={
B(){return new B.aoX()}}
B.aoX.prototype={
T(){this.a3()
if(this.d==null)this.hG()},
hG(){this.j(new B.cSD(this,new A.aw(Date.now(),0,!1)))},
q5(d){return this.bpj(d)},
bpj(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q5=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.cU(p,null,"meal-delete-confirm",A.k(r,"wellness.sil",null),!1,s,t),$async$q5)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.mh(p).aVM(d),$async$q5)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pP(q)
A.ac(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q5,w)},
n(d){var x=A.x(d)
return new A.ed(this.d,new B.cSI(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCw(),null,y.P)}}
B.TD.prototype={
B(){return new B.aVA()}}
B.aVA.prototype={
T(){var x,w=this
w.a3()
if(w.d==null){x=w.c
x.toString
w.d=B.mh(x).b07(w.a.c)}},
n(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.o5(w,new A.aE(v,v*1.25,A.bT(new B.d9V(this,x.ax),this.d,y.v),null),C.aK)}}
B.aiY.prototype={
B(){return new B.aiZ()}}
B.aiZ.prototype={
T(){this.a3()
if(this.d==null)this.hG()},
hG(){this.j(new B.bVp(this,new A.aw(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.l(d).e
r===$&&A.d()
r=A.ct(C.aF,D.bW6,A.c(A.k(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bVt(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.l(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a5(C.x,A.b([r,A.kB(A.cv(!1,A.c(A.k(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.aa,t,8,8),C.o,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.w,new A.ed(u.d,new B.bVu(u),t,u.gCw(),t,y.k)],v),C.z,t,C.d,C.e,0,C.f)}}
B.KE.prototype={
B(){var x=$.I()
return new B.aiX(new A.M(new A.ah("30",C.D,C.C),x),new A.M(C.A,x),new A.M(C.A,x))}}
B.aiX.prototype={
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
for(;;)switch(x){case 0:m=A.b7(u.f.a.a,null)
l=A.b7(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.l(t).e
s===$&&A.d()
A.ac(t,A.k(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bVh(u))
t=u.c
t.toString
t=B.mh(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.ax7(A.cF(A.ap(p,",",".")),m,q,r,s,l),$async$mD)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bVi(u))
n=B.pP(o)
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
A.Y(s,!1).a0(!0)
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
for(t=B.etJ(),t=new A.al(t,A.K(t).i("al<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.au(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}t=y.N
u=A.bE(w,x,!0,u,D.coF,new B.bVl(p),t)
x=p.e
w=A.l(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.etI(),q=new A.al(q,A.K(q).i("al<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.au(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}x=A.bE(w,x,!0,v,D.bUi,new B.bVm(p),t)
w=A.l(d).e
w===$&&A.d()
w=A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c60,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
v=A.l(d).e
v===$&&A.d()
v=A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.ctS,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
t=A.l(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c8y,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)],s),C.v,o,C.d,C.I,12,C.f)
v=A.l(d).e
v===$&&A.d()
v=A.a3(A.c(A.k(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bVn(d),o,o)
x=p.x?o:p.gVR()
w=A.l(d).e
w===$&&A.d()
return A.bK(A.b([v,A.ax(!1,A.c(A.k(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.t,o,o,D.ce8,o,o,o,x,o,o)],s),new A.aE(420,o,t,o),o,D.bTA,!0,n)}}
B.ajR.prototype={
B(){return new B.ajS(A.aM(y.N),D.b0B)},
YB(d){return this.d.$1(d)}}
B.ajS.prototype={
gaR8(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a3()
if(x.d==null&&x.gaR8())x.hG()},
hG(){return this.j(new B.c7i(this))},
Cx(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Cx=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.axW(j),$async$Cx)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c7j(u))
j=u.c
j.toString
p=B.mh(j)
x=4
return A.h(p.o6("body",s,r),$async$Cx)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.H)){u.j(new B.c7k(u))
j=u.c
j.toString
n=B.pP(o)
A.ac(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aRy(u.x,u.y,u.z,j,m,q,new A.aw(n,0,!1)),$async$Cx)
case 5:l=e
n=l instanceof A.H
x=!n?6:7
break
case 6:x=8
return A.h(p.Xe(j),$async$Cx)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c7l(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b4(k)
A.ac(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.j(["x",n.D(k," ")],y.N,y.X)))}else{j.toString
n=B.pP(l)
A.ac(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hG()
case 1:return A.o(v,w)}})
return A.p($async$Cx,w)},
a8y(d){return this.bmG(d)},
bmG(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a8y=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.N(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.mh(t).aUc(p[1].a,p[0].a),$async$a8y)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.H){s.a=q.a
u.j(new B.c7f(s,u,p))}else{p=B.pP(q)
A.ac(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a8y,w)},
q5(d){return this.bpg(d)},
bpg(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q5=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.cU(p,null,"body-delete-confirm",A.k(r,"wellness.sil",null),!1,s,t),$async$q5)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.mh(p).aVK(d),$async$q5)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pP(q)
A.ac(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c7g(u,d))
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q5,w)},
a8z(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.al(f,A.K(f).i("al<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.au(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.E,u,w))}return new A.aE(190,u,A.bE(t,g,!0,s,new A.e(d,y.O),new B.c7h(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaR8()){x=A.a(l,m)
w=n.Q
v=A.l(d).e
v===$&&A.d()
v=A.c(A.k(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fg(C.B,m,m,D.csP,new B.c7w(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c7x(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fg(C.B,m,m,D.c65,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.j(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c7y(n):m
t=A.l(d).e
t===$&&A.d()
return A.y(A.b([new A.bj(C.r7,x,m,m),C.w,w,v,A.ax(!1,A.c(A.k(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.t,m,m,D.c_q,m,m,m,u,m,m)],y.p),C.m,D.cqO,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.l(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.k(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a8z("body-pose","Poz",B.eZv(),n.w,new B.c7z(n))
t=n.a8z("body-distance","Kamera mesafesi",B.eZP(),n.x,new B.c7A(n))
s=n.a8z("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eZQ(),n.y,new B.c7B(n))
r=n.a8z("body-lighting",A.a("I\u015f\u0131k",m),B.f1V(),n.z,new B.c7C(n))
q=n.at
p=q?m:n.gbYT()
o=y.p
return A.y(A.b([new A.bj(C.r7,x,m,new A.e("body-limits",y.O)),C.w,w,C.J,v,C.o,A.a5(C.x,A.b([u,t,s,r,A.ct(D.aHU,D.c2c,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a9T,m,8,12),C.F,new A.ed(n.d,new B.c7D(n,k),m,n.gCw(),m,y.V)],o),C.z,m,C.d,C.e,0,C.f)}}
B.atd.prototype={
B(){return new B.ate()},
YB(d){return this.d.$1(d)},
cav(){return this.e.$0()}}
B.ate.prototype={
gjl(){var x=this.d
return x===$?this.d=this.a.c:x},
gapX(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.M(new A.ah(x,C.D,C.C),$.I())}return w},
gapY(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ai(x,1)
if(x==null)x=""
w=$.I()
v.f!==$&&A.aC()
u=v.f=new A.M(new A.ah(x,C.D,C.C),w)}return u},
q(){var x=this.gapX(),w=$.I()
x.F$=w
x.E$=0
x=this.gapY()
x.F$=w
x.E$=0
this.N()},
mD(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mD=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gapX()
r=A.b7(C.b.t(s.a.a),null)
q=C.b.t(u.gapY().a.a)
p=A.cF(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ac(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjl().c3n(new B.drV(r),new B.drW(u,p))
x=3
return A.h(u.a.YB(t),$async$mD)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.l(s).e
q===$&&A.d()
A.ac(s,A.k(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mD,w)},
Qg(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Qg=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.cU(o,null,"wellness-delete-all-confirm",A.k(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$Qg)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.mh(o).aVI(),$async$Qg)
case 4:q=e
if(u.c==null){x=1
break}p=B.pP(q)
o=u.c
o.toString
t=p==null
A.ac(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.cav()
case 1:return A.o(v,w)}})
return A.p($async$Qg,w)},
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
t.push(A.eo(f,new A.e("pref-allergen-"+p,r),o,new B.ds2(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.y,f,6,6)
s=A.l(a0).e
s===$&&A.d()
s=A.c(A.k(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b5K[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.eo(f,new A.e("pref-diet-"+m,r),l,new B.ds3(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.y,f,6,6)
o=g.gapX()
l=A.l(a0).e
l===$&&A.d()
l=A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cuu,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)
o=g.gjl()
k=A.l(a0).e
k===$&&A.d()
o=A.b([d,v,C.o,t,C.F,s,C.o,r,C.F,new A.aE(320,f,l,f),C.F,A.fg(C.B,f,f,D.cxa,new B.ds4(g),f,A.c(A.k(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjl().e){d=g.gapY()
v=A.l(a0).e
v===$&&A.d()
v=A.k(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.al,new A.aE(320,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c4o,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f),f))}d=g.gjl()
v=A.l(a0).e
v===$&&A.d()
v=A.c(A.k(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.l(a0).e
t===$&&A.d()
o.push(A.cR(C.B,f,D.crW,new B.ds5(g),A.c(A.k(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjl()
v=g.gjl().e?new B.ds6(g):f
t=A.l(a0).e
t===$&&A.d()
t=A.c(A.k(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cR(C.B,f,D.cja,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.o)
d=A.l(a0).e
d===$&&A.d()
d=A.c(A.k(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjl()
v=A.b([],y.t)
for(s=y.S,r=A.bR([30,90,180,365,g.gjl().w],s),r=A.ea(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.au(h,!0,A.c(A.a("{d} g\xfcn",A.j(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.E,f,j))}o.push(A.af(A.b([d,H.fp(f,!1,!1,v,D.c7k,new B.ds7(g),t.w,s)],u),C.v,f,C.d,C.e,0,f))
o.push(C.F)
d=A.l(a0).e
d===$&&A.d()
o.push(A.ax(!1,A.c(A.k(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.t,f,f,D.cvs,f,f,f,g.gVR(),f,f))
o.push(C.bu)
o.push(C.bL)
d=A.l(a0).e
d===$&&A.d()
o.push(A.c(A.k(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.o)
x=A.vk(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.l(a0).e
w===$&&A.d()
o.push(A.bX(D.aGU,D.c6q,A.c(A.k(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbpo(),x))
return A.y(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","KU(w)","KE(w)","A<D>(B8)","A<~>(F)","A<~>({photo:Ie?})","A<~>(i)"])
B.dN6.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.H){w.e=x.a
w.f=null}else w.f=B.pP(x)},
$S:0}
B.dNa.prototype={
$1(d){var x=this.a
return x.j(new B.dN9(x,this.b))},
$S:2}
B.dN9.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dNb.prototype={
$0(){var x=this.a
x.j(new B.dN8(x))},
$S:0}
B.dN8.prototype={
$0(){var x=this.a
x.e=C.a9R
x.d=D.Kt;++x.w},
$S:0}
B.dN7.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dHw.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.azd(w.d.ao(-5184e8),w.d)
x=w.d
w.f=v.b3n(x,x.ao(864e8))},
$S:0}
B.dHp.prototype={
$1(d){return new B.KU(this.a.gaES(),null,this.b,null)},
$S:z+2}
B.dHu.prototype={
$1(d){var x,w,v,u=null,t=A.l(d).e
t===$&&A.d()
t=A.c(A.k(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.l(d).e
w===$&&A.d()
w=A.a3(A.c(A.k(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dHs(d),u,u)
v=A.l(d).e
v===$&&A.d()
return A.bK(A.b([w,A.ax(!1,A.c(A.k(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.t,u,u,D.cu_,u,u,u,new B.dHt(d),u,u)],y.p),new A.aE(520,u,x,u),u,u,!0,t)},
$S:41}
B.dHs.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dHt.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dHv.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.l(d).e
q===$&&A.d()
q=A.c(A.k(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.o5(A.bh(12),A.blq(x.b,r,C.d9,!1,180,r,r),C.aK),C.w,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.v)(w),++s)u.push(new A.G(C.bE,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.o)
w=x.a
t=C.i.a9(w.c)
w=C.i.ai(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.j(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cx(A.y(u,C.m,r,C.d,C.I,0,C.f),r,C.l,r,r,r,r,r,C.a0)
x=A.l(d).e
x===$&&A.d()
x=A.a3(A.c(A.k(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dHq(d),r,r)
w=A.l(d).e
w===$&&A.d()
return A.bK(A.b([x,A.ax(!1,A.c(A.k(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.t,r,r,D.bYA,r,r,r,new B.dHr(d),r,r)],v),u,r,D.crA,!1,q)},
$S:41}
B.dHq.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dHr.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dHo.prototype={
$1(d){return new B.KE(this.a.gaES(),null)},
$S:z+3}
B.dHC.prototype={
$0(){var x=this.a
x.d=x.d.ao(-864e8)
x.hG()},
$S:0}
B.dHD.prototype={
$0(){var x=this.a
x.d=x.d.ao(864e8)
x.hG()},
$S:0}
B.dHE.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a8h(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaK(u),s=this.a,r=y.p,q=A.b([new B.aOV(t,s.a.c.c,s.gbg5(),v)],r),p=e.b
if(C.c.a7(p,new B.dHy(s))){x=A.a4(p)
w=x.i("f_<1,i>")
C.c.v(q,A.b([C.w,new A.bj(M.ie,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.j(["x",A.e8(new A.f_(new A.a7(p,new B.dHz(s),x.i("a7<1>")),new B.dHA(),w),w.i("ae.E")).D(0,", ")],y.N,y.X)),v,D.cbJ)],r))}q.push(C.w)
q.push(new A.ed(s.f,new B.dHB(s),v,v,v,y.l))
q.push(C.F)
s=A.l(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.k(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.j(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.o)
q.push(new B.b1M(u,v))
q.push(C.o)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.z,v,C.d,C.e,0,C.f)},
$S:2006}
B.dHy.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:401}
B.dHz.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:401}
B.dHA.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:2008}
B.dHB.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b4(e)
if(q.gab(e))q=C.U
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(F.XR(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.bY(s)),2,"0")+":"+C.b.S(C.h.p(A.cw(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dHx(v,d,u),r,!1))}q=A.a5(C.x,x,C.y,r,6,6)}return q},
$S:2009}
B.dHx.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.mh(s).aVS(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pP(r)
A.ac(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cqo.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.af(A.b([A.aL(e,w.ax.b,x,x,18),C.ac,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.v,x,C.d,C.e,0,x),C.o,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aE(this.a,x,A.aR(new A.G(C.K,A.y(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.B,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:2010}
B.cqp.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cSC.prototype={
$1(d){return this.a.VQ("")},
$S:7}
B.cSp.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.H){w.Q=x.a
w.as=null}else w.as=B.pP(x)},
$S:0}
B.cSo.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eJK(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bH(C.aH)},
$S:0}
B.cSq.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cSr.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cSw.prototype={
$2(d,e){return new A.B(d.a+e.gadf().a,d.b+e.gadf().b)},
$S:2011}
B.cSx.prototype={
$1(d){var x=this.a
return x.j(new B.cSv(x,d))},
$S:4}
B.cSv.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gapZ():w},
$S:0}
B.cSy.prototype={
$0(){var x=this.a
return x.j(new B.cSu(x,this.b))},
$S:0}
B.cSu.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zW(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cSz.prototype={
$1(d){var x=A.cF(d)
if(x==null||x<=0)return
this.b.j(new B.cSt(this.a,x))},
$S:3}
B.cSt.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cSA.prototype={
$0(){var x=this.b
return x.j(new B.cSs(this.a,x))},
$S:0}
B.cSs.prototype={
$0(){return C.c.f5(this.b.z,this.a.b)},
$S:0}
B.cSB.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.cSD.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.mh(v).aZV(A.bb(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(-5184e8),A.bb(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(864e8))},
$S:0}
B.cSI.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.l(d).e
x===$&&A.d()
x=new A.bj(C.N,A.k(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.cSH(this.a,this.b,d),y.z)],y.p),C.z,null,C.d,C.e,0,C.f)
return x},
$S:2012}
B.cSH.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.axz,new B.TD(l,72,q),q))
l=d.c
x=B.evX().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a3P(x)+" "+B.esb(x)+" \xb7 "+B.b4R(d.gc8N(),d.gc8M()),q,q,q,q,q,w.x,q,q,q),C.J],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.v)(l),++v){u=l[v]
t=C.i.a9(u.c)
s=u.d
r=u.e
s=C.i.a9(s)===C.i.a9(r)?B.mn(s)+" kcal":B.mn(s)+"\u2013"+B.mn(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.at(A.y(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.l(n).e
l===$&&A.d()
x=this.a
m.push(A.aW(q,q,G.eG,q,q,new A.e("meal-edit-"+p,o),new B.cSF(x,n,d),q,q,q,A.k(l,"wellness.duzenle",q),q))
n=A.l(n).e
n===$&&A.d()
m.push(A.aW(q,q,E.dQ,q,q,new A.e("meal-delete-"+p,o),new B.cSG(x,d),q,q,q,A.k(n,"wellness.sil",q),q))
return A.aR(new A.G(C.a9,A.af(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.al,q)},
$S:2013}
B.cSF.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bF(!0,new B.cSE(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cSE.prototype={
$1(d){var x=this.a
return new B.KU(x.b,x,null,null)},
$S:z+2}
B.cSG.prototype={
$0(){return this.a.q5(this.b)},
$S:0}
B.d9V.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.H){x=A.qu(u.a,v,C.i.a9(this.a.a.d*A.bd(d,C.dF,y.w).w.b),new B.d9U(),C.d9,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.wL(v,w==null?x.k2:w,!0)
break A}x=C.jk
break A}return x},
$S:2014}
B.d9U.prototype={
$3(d,e,f){return C.jk},
$S:115}
B.bVp.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.mh(v).aRv(A.bb(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(-11232e8),A.bb(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(864e8))},
$S:0}
B.bVt.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bF(!0,new B.bVs(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bVs.prototype={
$1(d){return new B.KE(new A.aw(Date.now(),0,!1),null)},
$S:z+3}
B.bVu.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.l(d).e
x===$&&A.d()
x=new A.bj(C.N,A.k(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.bVr(this.a,d),y.T)],y.p),C.v,null,C.d,C.e,0,C.f)
return x},
$S:2015}
B.bVr.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.etJ().h(0,r)
r=q==null?r:q
q=d.d
x=B.etI().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.j(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a3P(r)+" "+B.esb(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ai(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.j(["x",B.mn(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.j(["x",B.b4R(d.w,d.x)],x,w)))
r=A.c(C.c.D(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.l(x).e
w===$&&A.d()
return A.aR(A.aI(!1,u,u,u,!0,u,u,u,!0,u,u,D.aHj,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.aW(u,u,E.dQ,u,u,new A.e("activity-delete-"+t,s),new B.bVq(this.a,x,d),u,u,u,A.k(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.al,u)},
$S:2016}
B.bVq.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.mh(s).aVH(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pP(r)
A.ac(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bVh.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bVi.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bVl.prototype={
$1(d){var x=this.a
return x.j(new B.bVk(x,d))},
$S:4}
B.bVk.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bVm.prototype={
$1(d){var x=this.a
return x.j(new B.bVj(x,d))},
$S:4}
B.bVj.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bVn.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.c7i.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.mh(w).aSV()},
$S:0}
B.c7j.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c7k.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c7l.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c7f.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a4(x).i("cQ<1>")
x=A.a1(new A.cQ(x,w),w.i("ak.E"))
v.r=x},
$S:0}
B.c7g.prototype={
$0(){var x=this.a
x.e.P(0,this.b.a)
x.f=null},
$S:0}
B.c7h.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c7w.prototype={
$1(d){var x=this.a
return x.j(new B.c7v(x,d))},
$S:16}
B.c7v.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c7x.prototype={
$1(d){var x=this.a
return x.j(new B.c7u(x,d))},
$S:16}
B.c7u.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c7y.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.YB(t.c.aUN(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c7z.prototype={
$1(d){var x=this.a
return x.j(new B.c7t(x,d))},
$S:3}
B.c7t.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c7A.prototype={
$1(d){var x=this.a
return x.j(new B.c7s(x,d))},
$S:3}
B.c7s.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c7B.prototype={
$1(d){var x=this.a
return x.j(new B.c7r(x,d))},
$S:3}
B.c7r.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c7C.prototype={
$1(d){var x=this.a
return x.j(new B.c7q(x,d))},
$S:3}
B.c7q.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c7D.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b4(a3)
if(a1.gab(a3)){a1=A.l(a2).e
a1===$&&A.d()
a0.push(new A.bj(C.N,A.k(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.at(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.j(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c7n(x,a3):e
r=A.l(a2).e
r===$&&A.d()
s=A.af(A.b([t,A.dZ(A.c(A.k(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cuC,s)],d),C.v,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.TD(o.c,184,e),C.Y,A.c(B.a3P(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.j(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.j(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.j(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.j(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.v)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.U(q)
k=k==null?e:k.f
k=(k==null?$.cq():k).e
k===$&&A.d()
k=A.c(A.k(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.U(q)
i=i==null?e:i.f
i=(i==null?$.cq():i).e
i===$&&A.d()
m.push(A.af(A.b([new A.MZ(l,new B.c7o(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a9X,new A.e("body-select-"+n,t)),k,C.hF,A.aW(e,e,E.dQ,e,e,new A.e("body-delete-"+n,t),new B.c7p(x,o),e,e,e,A.k(i,"wellness.sil",e),e)],d),C.v,e,C.d,C.e,0,e))
r.push(new A.aE(200,e,new A.by(e,e,e,e,C.B,new A.G(C.fH,A.y(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.o,A.a5(C.x,r,C.y,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghe(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.j(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.v)(v),++j)x.push(new A.G(C.bA,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.bA,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.w)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.v)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.TD(g.c,160,e),A.c(B.a3P(g.b),e,e,e,e,e,e,e,e,e)],d),C.v,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.y,e,0,12))
x.push(C.w)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.F,A.aR(new A.G(C.K,A.y(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c7q,C.B,e)],d))}return A.y(a0,C.z,e,C.d,C.e,0,C.f)},
$S:2017}
B.c7n.prototype={
$0(){return this.a.a8y(this.b)},
$S:0}
B.c7o.prototype={
$1(d){var x=this.a
return x.j(new B.c7m(x,d,this.b))},
$S:16}
B.c7m.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.P(0,w.c.a)},
$S:0}
B.c7p.prototype={
$0(){return this.a.q5(this.b)},
$S:0}
B.drV.prototype={
$0(){return this.a},
$S:2018}
B.drW.prototype={
$0(){return this.a.gjl().e?this.b:null},
$S:536}
B.ds2.prototype={
$1(d){var x=this.a
return x.j(new B.ds1(x,d,this.b))},
$S:2}
B.ds1.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a1(q.gjl().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c26(x)},
$S:0}
B.ds3.prototype={
$1(d){var x=this.a
return x.j(new B.ds0(x,d,this.b))},
$S:2}
B.ds0.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a1(q.gjl().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c2d(x)},
$S:0}
B.ds4.prototype={
$1(d){var x=this.a
return x.j(new B.ds_(x,d))},
$S:16}
B.ds_.prototype={
$0(){var x=this.a,w=x.gjl(),v=this.b===!0
return x.d=w.aUN(v,v&&null)},
$S:0}
B.ds5.prototype={
$1(d){var x=this.a
return x.j(new B.drZ(x,d))},
$S:2}
B.drZ.prototype={
$0(){var x=this.a
return x.d=x.gjl().aUI(this.b)},
$S:0}
B.ds6.prototype={
$1(d){var x=this.a
return x.j(new B.drY(x,d))},
$S:2}
B.drY.prototype={
$0(){var x=this.a
return x.d=x.gjl().c29(this.b)},
$S:0}
B.ds7.prototype={
$1(d){var x=this.a
return x.j(new B.drX(x,d))},
$S:50}
B.drX.prototype={
$0(){var x=this.a
return x.d=x.gjl().c2P(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.avC.prototype,"ganI","a6H",4)
var u
w(u=B.auW.prototype,"gCw","hG",1)
x(u,"gbg5","a0m",5)
v(u,"gbfK",0,0,null,["$1$photo","$0"],["A7","bfL"],6,0,0)
w(u,"gbJV","ou",0)
w(u,"gbfi","a0j",0)
x(u=B.aoV.prototype,"gbYS","VQ",7)
w(u,"gbfI","bfJ",1)
w(u,"gVR","mD",0)
w(B.aoX.prototype,"gCw","hG",1)
w(B.aiZ.prototype,"gCw","hG",1)
w(B.aiX.prototype,"gVR","mD",0)
w(u=B.ajS.prototype,"gCw","hG",1)
w(u,"gbYT","Cx",0)
w(u=B.ate.prototype,"gVR","mD",0)
w(u,"gbpo","Qg",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Z8,B.zW])
w(B.L7,A.ix)
x(A.C,[B.Kx,B.auV,B.KU,B.aoW,B.TD,B.aiY,B.KE,B.ajR,B.atd])
x(A.E,[B.avC,B.auW,B.aoV,B.aoX,B.aVA,B.aiZ,B.aiX,B.ajS,B.ate])
x(A.db,[B.dN6,B.dN9,B.dNb,B.dN8,B.dN7,B.dHw,B.dHs,B.dHt,B.dHq,B.dHr,B.dHC,B.dHD,B.dHx,B.cqp,B.cSp,B.cSo,B.cSq,B.cSr,B.cSv,B.cSy,B.cSu,B.cSt,B.cSA,B.cSs,B.cSB,B.cSD,B.cSF,B.cSG,B.bVp,B.bVt,B.bVq,B.bVh,B.bVi,B.bVk,B.bVj,B.bVn,B.c7i,B.c7j,B.c7k,B.c7l,B.c7f,B.c7g,B.c7v,B.c7u,B.c7y,B.c7t,B.c7s,B.c7r,B.c7q,B.c7n,B.c7m,B.c7p,B.drV,B.drW,B.ds1,B.ds0,B.ds_,B.drZ,B.drY,B.drX])
x(A.cV,[B.dNa,B.dHp,B.dHu,B.dHv,B.dHo,B.dHy,B.dHz,B.dHA,B.cqo,B.cSC,B.cSx,B.cSz,B.cSH,B.cSE,B.d9U,B.bVs,B.bVr,B.bVl,B.bVm,B.c7h,B.c7w,B.c7x,B.c7z,B.c7A,B.c7B,B.c7C,B.c7o,B.ds2,B.ds3,B.ds4,B.ds5,B.ds6,B.ds7])
x(A.e5,[B.dHE,B.dHB,B.cSw,B.cSI,B.d9V,B.bVu,B.c7D])
x(A.O,[B.aOV,B.b1M])})()
A.cN(b.typeUniverse,JSON.parse('{"auV":{"C":[],"r":[]},"KU":{"C":[],"r":[]},"aoW":{"C":[],"r":[]},"TD":{"C":[],"r":[]},"aiY":{"C":[],"r":[]},"KE":{"C":[],"r":[]},"ajR":{"C":[],"r":[]},"atd":{"C":[],"r":[]},"Kx":{"C":[],"r":[]},"avC":{"E":["Kx"]},"auW":{"E":["auV"]},"aOV":{"O":[],"r":[]},"b1M":{"O":[],"r":[]},"aoV":{"E":["KU"]},"aoX":{"E":["aoW"]},"aVA":{"E":["TD"]},"aiZ":{"E":["aiY"]},"aiX":{"E":["KE"]},"ajS":{"E":["ajR"]},"ate":{"E":["atd"]}}'))
var y=(function rtii(){var x=A.S
return{T:x("q0"),f:x("jE"),r:x("au<i>"),c:x("au<F>"),W:x("z<wB>"),I:x("z<au<i>>"),t:x("z<au<F>>"),n:x("z<zW>"),s:x("z<i>"),p:x("z<r>"),G:x("zW"),z:x("tq"),w:x("hn"),K:x("R"),k:x("ed<u<q0>>"),V:x("ed<u<wB>>"),P:x("ed<u<tq>>"),l:x("ed<u<B7>>"),m:x("ed<Ff>"),v:x("U<i>"),N:x("i"),O:x("e<i>"),o:x("aiG"),y:x("D"),A:x("@"),S:x("F"),X:x("R?"),E:x("Z8?"),U:x("+(mg,i,Z8)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ant=new A.b_(0,1/0,0,820)
D.axz=new A.aA(0,0,12,0)
D.aDs=new A.V(61818,"MaterialIcons",!1)
D.EF=new A.V(63165,"MaterialIcons",!1)
D.aFj=new A.V(983193,"MaterialIcons",!1)
D.aG3=new A.V(984725,"MaterialIcons",!1)
D.aD3=new A.V(61352,"MaterialIcons",!1)
D.aGU=new A.aH(D.aD3,null,null,null,null)
D.aEL=new A.V(63160,"MaterialIcons",!1)
D.aH2=new A.aH(D.aEL,null,null,null,null)
D.aHj=new A.aH(D.EF,null,null,null,null)
D.aFM=new A.V(983659,"MaterialIcons",!1)
D.aHU=new A.aH(D.aFM,null,null,null,null)
D.aK3=new A.bV(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aOk=x([200,500],A.S("z<F>"))
D.aEb=new A.V(62541,"MaterialIcons",!1)
D.Kt=new B.L7("Bug\xfcn",D.aEb,0,"today")
D.cDx=new B.L7("\xd6\u011f\xfcnler",C.ho,1,"meals")
D.cDv=new B.L7("Hareket",D.EF,2,"activity")
D.cDu=new B.L7("V\xfccut foto\u011fraflar\u0131",C.Eq,3,"body")
D.cDw=new B.L7("Ayarlar",C.wX,4,"settings")
D.aY7=x([D.Kt,D.cDx,D.cDv,D.cDu,D.cDw],A.S("z<L7>"))
D.b0B=x([],y.W)
D.b0C=x([],A.S("z<Hz>"))
D.b5K=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bTA=new A.e("activity-editor",y.O)
D.bUi=new A.e("act-intensity",y.O)
D.bW6=new A.e("activity-add",y.O)
D.bWg=new A.e("wellness-add-activity",y.O)
D.bYA=new A.e("meal-photo-continue",y.O)
D.c_q=new A.e("body-consent-save",y.O)
D.c1h=new A.e("meal-type",y.O)
D.c2c=new A.e("body-upload",y.O)
D.c2V=new A.e("wellness-prev-day",y.O)
D.c4o=new A.e("pref-weight",y.O)
D.c52=new A.e("wellness-error",y.O)
D.c5Z=new A.e("meal-note",y.O)
D.c60=new A.e("act-duration",y.O)
D.c65=new A.e("body-consent",y.O)
D.c6f=new A.e("meal-manual-add",y.O)
D.c6q=new A.e("wellness-delete-all",y.O)
D.c7k=new A.e("pref-retention",y.O)
D.c7q=new A.e("body-compare-result",y.O)
D.c7u=new A.e("wellness-day",y.O)
D.c7Z=new A.e("meal-manual",y.O)
D.c8y=new A.e("act-steps",y.O)
D.cau=new A.e("meal-editor",y.O)
D.cbJ=new A.e("wellness-allergen-warnings",y.O)
D.ccY=new A.e("wellness-view",y.O)
D.ccZ=new A.e("wellness-week",y.O)
D.ce8=new A.e("act-save",y.O)
D.cfn=new A.e("wellness-add-meal",y.O)
D.cgY=new A.e("wellness-photo-meal",y.O)
D.cja=new A.e("pref-body-consent",y.O)
D.ckR=new A.e("meal-save",y.O)
D.coF=new A.e("act-kind",y.O)
D.cpg=new A.e("meal-food-search",y.O)
D.cq6=new A.e("meal-preview",y.O)
D.cqO=new A.e("body-gate",y.O)
D.crA=new A.e("meal-photo-result",y.O)
D.crW=new A.e("pref-photo-consent",y.O)
D.csP=new A.e("body-adult",y.O)
D.ctS=new A.e("act-distance",y.O)
D.cu_=new A.e("photo-consent-grant",y.O)
D.cuu=new A.e("pref-water",y.O)
D.cuC=new A.e("body-compare",y.O)
D.cvs=new A.e("pref-save",y.O)
D.cw3=new A.e("meal-manual-name",y.O)
D.cxa=new A.e("pref-adult",y.O)
D.czw=new A.e("wellness-next-day",y.O)
D.cA8=new B.aiY(null)})()};
(a=>{a["INnSGk54cRxf3Vd3TLxWOouKfKM="]=a.current})($__dart_deferred_initializers__);