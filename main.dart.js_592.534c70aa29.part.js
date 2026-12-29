((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
eye(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Y6(a2,a1,0,0,0)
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
return new B.Y6(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
OV(d){return B.eyf(d)},
eyf(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$OV=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.eja(d,null),$async$OV)
case 8:x=7
return A.h(f.iO(),$async$OV)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pN(r))
x=10
return A.h(B.eja(d,p),$async$OV)
case 10:x=9
return A.h(f.iO(),$async$OV)
case 9:o=f
x=11
return A.h(o.b.qu(C.ES),$async$OV)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eye(J.ue(C.cJ.gd_(n)),m,l,q,r)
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
return A.p($async$OV,w)},
Y6:function Y6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ejA(){var x=null,w=y.N
return A.l(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
ehn(){var x=null,w=y.N
return A.l(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
ehm(){var x=y.N
return A.l(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eMy(){var x=y.N
return A.l(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eMS(){var x=y.N
return A.l(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eMT(){var x=y.N
return A.l(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
ePU(){var x=y.N
return A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
m5(d){var x,w,v,u=C.h.p(C.i.a8(d)),t=new A.dZ("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b27(d,e){return C.i.a8(d)===C.i.a8(e)?B.m5(d)+" kcal":B.m5(d)+"\u2013"+B.m5(e)+" kcal"},
ex2(d,e,f,g){return new B.zr(null,null,null,g,d,f,e)},
zr:function zr(d,e,f,g,h,i,j){var _=this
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
if(d instanceof A.as){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b1){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a2){w=d.a
x=w
break A}}return x},
a2O(d){var x=null
return""+A.al(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ab(d)-1]},
efR(d){return C.b.S(C.h.p(A.c2(d)),2,"0")+":"+C.b.S(C.h.p(A.cE(d)),2,"0")},
avC(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$avC=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.L3("image/png,image/jpeg,image/webp"),$async$avC)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.I3.l(0,u)){u=A.j(d).e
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
return A.h(B.OV(t),$async$avC)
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
return A.p($async$avC,w)},
eDe(){return new B.JQ(null)},
Kq:function Kq(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
JQ:function JQ(d){this.a=d},
ato:function ato(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dCp:function dCp(d,e){this.a=d
this.b=e},
dCt:function dCt(d,e){this.a=d
this.b=e},
dCs:function dCs(d,e){this.a=d
this.b=e},
dCu:function dCu(d){this.a=d},
dCr:function dCr(d){this.a=d},
dCq:function dCq(d,e){this.a=d
this.b=e},
asJ:function asJ(d,e,f){this.c=d
this.d=e
this.a=f},
asK:function asK(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dx9:function dx9(d,e){this.a=d
this.b=e},
dx2:function dx2(d,e){this.a=d
this.b=e},
dx7:function dx7(){},
dx5:function dx5(d){this.a=d},
dx6:function dx6(d){this.a=d},
dx8:function dx8(d,e){this.a=d
this.b=e},
dx3:function dx3(d){this.a=d},
dx4:function dx4(d){this.a=d},
dx1:function dx1(d){this.a=d},
dxf:function dxf(d){this.a=d},
dxg:function dxg(d){this.a=d},
dxh:function dxh(d,e){this.a=d
this.b=e},
dxb:function dxb(d){this.a=d},
dxc:function dxc(d){this.a=d},
dxd:function dxd(){},
dxe:function dxe(d){this.a=d},
dxa:function dxa(d,e,f){this.a=d
this.b=e
this.c=f},
aMw:function aMw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cl8:function cl8(d,e){this.a=d
this.b=e},
cl9:function cl9(d,e){this.a=d
this.b=e},
b_5:function b_5(d,e){this.c=d
this.a=e},
Kd:function Kd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
an0:function an0(d,e,f,g,h,i,j,k){var _=this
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
cLN:function cLN(d){this.a=d},
cLA:function cLA(d,e){this.a=d
this.b=e},
cLz:function cLz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cLB:function cLB(d){this.a=d},
cLC:function cLC(d){this.a=d},
cLH:function cLH(){},
cLI:function cLI(d){this.a=d},
cLG:function cLG(d,e){this.a=d
this.b=e},
cLJ:function cLJ(d,e){this.a=d
this.b=e},
cLF:function cLF(d,e){this.a=d
this.b=e},
cLK:function cLK(d,e){this.a=d
this.b=e},
cLE:function cLE(d,e){this.a=d
this.b=e},
cLL:function cLL(d,e){this.a=d
this.b=e},
cLD:function cLD(d,e){this.a=d
this.b=e},
cLM:function cLM(d){this.a=d},
an1:function an1(d){this.a=d},
an2:function an2(){this.c=this.a=this.d=null},
cLO:function cLO(d,e){this.a=d
this.b=e},
cLT:function cLT(d,e){this.a=d
this.b=e},
cLS:function cLS(d,e,f){this.a=d
this.b=e
this.c=f},
cLQ:function cLQ(d,e,f){this.a=d
this.b=e
this.c=f},
cLP:function cLP(d){this.a=d},
cLR:function cLR(d,e){this.a=d
this.b=e},
SE:function SE(d,e,f){this.c=d
this.d=e
this.a=f},
aT3:function aT3(){this.c=this.a=this.d=null},
d1Z:function d1Z(d,e){this.a=d
this.b=e},
d1Y:function d1Y(){},
ahk:function ahk(d){this.a=d},
ahl:function ahl(){this.c=this.a=this.d=null},
bRn:function bRn(d,e){this.a=d
this.b=e},
bRr:function bRr(d,e){this.a=d
this.b=e},
bRq:function bRq(){},
bRs:function bRs(d){this.a=d},
bRp:function bRp(d,e){this.a=d
this.b=e},
bRo:function bRo(d,e,f){this.a=d
this.b=e
this.c=f},
JX:function JX(d,e){this.c=d
this.a=e},
ahj:function ahj(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bRf:function bRf(d){this.a=d},
bRg:function bRg(d){this.a=d},
bRj:function bRj(d){this.a=d},
bRi:function bRi(d,e){this.a=d
this.b=e},
bRk:function bRk(d){this.a=d},
bRh:function bRh(d,e){this.a=d
this.b=e},
bRl:function bRl(d){this.a=d},
aic:function aic(d,e,f){this.c=d
this.d=e
this.a=f},
aid:function aid(d,e){var _=this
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
c3_:function c3_(d){this.a=d},
c30:function c30(d){this.a=d},
c31:function c31(d){this.a=d},
c32:function c32(d){this.a=d},
c2X:function c2X(d,e,f){this.a=d
this.b=e
this.c=f},
c2Y:function c2Y(d,e){this.a=d
this.b=e},
c2Z:function c2Z(d,e){this.a=d
this.b=e},
c3d:function c3d(d){this.a=d},
c3c:function c3c(d,e){this.a=d
this.b=e},
c3e:function c3e(d){this.a=d},
c3b:function c3b(d,e){this.a=d
this.b=e},
c3f:function c3f(d){this.a=d},
c3g:function c3g(d){this.a=d},
c3a:function c3a(d,e){this.a=d
this.b=e},
c3h:function c3h(d){this.a=d},
c39:function c39(d,e){this.a=d
this.b=e},
c3i:function c3i(d){this.a=d},
c38:function c38(d,e){this.a=d
this.b=e},
c3j:function c3j(d){this.a=d},
c37:function c37(d,e){this.a=d
this.b=e},
c3k:function c3k(d,e){this.a=d
this.b=e},
c34:function c34(d,e){this.a=d
this.b=e},
c35:function c35(d,e){this.a=d
this.b=e},
c33:function c33(d,e,f){this.a=d
this.b=e
this.c=f},
c36:function c36(d,e){this.a=d
this.b=e},
ar8:function ar8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ar9:function ar9(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
diX:function diX(d){this.a=d},
diY:function diY(d,e){this.a=d
this.b=e},
dj4:function dj4(d,e){this.a=d
this.b=e},
dj3:function dj3(d,e,f){this.a=d
this.b=e
this.c=f},
dj5:function dj5(d,e){this.a=d
this.b=e},
dj2:function dj2(d,e,f){this.a=d
this.b=e
this.c=f},
dj6:function dj6(d){this.a=d},
dj1:function dj1(d,e){this.a=d
this.b=e},
dj7:function dj7(d){this.a=d},
dj0:function dj0(d,e){this.a=d
this.b=e},
dj8:function dj8(d){this.a=d},
dj_:function dj_(d,e){this.a=d
this.b=e},
dj9:function dj9(d){this.a=d},
diZ:function diZ(d,e){this.a=d
this.b=e},
eja(d,e){return A.FA(d,!0,null,e)},
m0(d){var x=d.V(y.o)
x=x==null?null:x.f
return x==null?C.aql:x}},D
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
B.Y6.prototype={
aM(){var x=this
return A.l(["width",x.a,"height",x.b,"brightness",A.Fz(C.i.ag(x.c,1)),"contrast",A.Fz(C.i.ag(x.d,1)),"sharpness",A.Fz(C.i.ag(x.e,1))],y.N,y.K)}}
B.zr.prototype={
aM(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.l(["food_id",w,"grams",t,"source","food_db"],v,u):A.l(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gaaU(){var x,w,v=this,u=v.a
if(u!=null)return u.aqX(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.Kq.prototype={
O(){return"_Tab."+this.b}}
B.JQ.prototype={
B(){return new B.ato(D.JZ)}}
B.ato.prototype={
T(){var x=this
x.a5()
if(x.e==null&&x.f==null)x.QC()},
QC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$QC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.m0(o)
x=3
return A.h(t.aXO(),$async$QC)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dCp(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aY8(),$async$QC)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ae(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.l(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$QC,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aWF[x]
n.push(A.cN(A.aL(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dCt(v,w),v.d===w,!1,u))}q=A.b([new A.bt(K.wq,q,u,new A.e("wellness-limits",r)),C.w,new A.uG(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bt(C.P,p,u,D.c0u))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.asJ(s,v.gal7(),u)
break
case 1:n=new B.an1(u)
break
case 2:n=D.cu0
break
case 3:n=new B.aic(s,v.gal7(),u)
break
case 4:n=new B.ar8(s,v.gal7(),new B.dCu(v),u)
break
default:n=u}q.push(new A.f3(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.z(q,C.B,D.c7R,C.d,C.e,0,C.f)},
a4r(d){return this.bMs(d)},
bMs(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a4r=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m0(r).auv(d),$async$a4r)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pG(t)
if(s!=null){r=u.c
r.toString
A.ae(r,s)
v=!1
x=1
break}u.j(new B.dCq(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a4r,w)}}
B.asJ.prototype={
B(){var x=new A.aB(Date.now(),0,!1)
return new B.asK(A.bc(A.ad(x),A.ab(x),A.al(x),0,0,0,0))},
WH(d){return this.d.$1(d)}}
B.asK.prototype={
T(){this.a5()
if(this.e==null)this.hG()},
hG(){var x=this.c
x.toString
this.j(new B.dx9(this,B.m0(x)))},
gaBQ(){var x=new A.aB(Date.now(),0,!1),w=this.d,v=new A.aB(Date.now(),0,!1)
if(w.A(0,A.bc(A.ad(v),A.ab(v),A.al(v),0,0,0,0)))w=x
else{w=this.d
w=A.bc(A.ad(w),A.ab(w),A.al(w),12,0,0,0)}return w},
Zs(d){return this.bcm(d)},
bcm(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$Zs=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m0(r).aOo(d),$async$Zs)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pG(t)
A.ae(r,s==null?""+d+" ml su eklendi.":s)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$Zs,w)},
zJ(d){return this.bc4(d)},
bc3(){return this.zJ(null)},
bc4(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$zJ=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.m0(t)
t=v.c
t.toString
x=5
return A.h(A.bL(!0,new B.dx2(v,d),t,y.y),$async$zJ)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hG()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Vl(d.e),$async$zJ)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$zJ,w)},
or(){return this.bEW()},
bEW(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$or=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eG(null,null,!0,null,new B.dx7(),t,null,!0,!0,y.y),$async$or)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aRg(!0)
x=6
return A.h(u.a.WH(i),$async$or)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.avC(t),$async$or)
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
o=B.m0(t)
x=8
return A.h(o.o3("meal",r,q),$async$or)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pG(n)
A.ae(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aYq(t,p),$async$or)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Vl(t),$async$or)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pG(m)
A.ae(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eG(null,null,!0,null,new B.dx8(j,k),t,null,!0,!0,y.y),$async$or)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.zJ(k),$async$or)
case 17:x=14
break
case 15:x=18
return A.h(o.Vl(k.e),$async$or)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$or,w)},
Zp(){var x=0,w=A.q(y.H),v=this,u
var $async$Zp=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bL(!0,new B.dx1(v),u,y.y),$async$Zp)
case 2:if(e===!0&&v.c!=null)v.hG()
return A.o(null,w)}})
return A.p($async$Zp,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.aZ(q,q,q,L.r0,q,q,D.bZw,new B.dxf(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aB(Date.now(),0,!1)
w=x.A(0,A.bc(A.ad(w),A.ab(w),A.al(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.l(["x",B.a2O(x)],y.N,y.X)):B.a2O(x)
x=A.c(x,D.c2M,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aB(Date.now(),0,!1)
t=y.p
w=A.ag(A.b([o,new A.eR(1,C.b8,x,q),A.aZ(q,q,q,C.cs,q,q,D.cto,v.A(0,A.bc(A.ad(u),A.ab(u),A.al(u),0,0,0,0))?q:new B.dxg(r),q,q,q,q,w,q)],t),C.v,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.cu(F.aY,D.caa,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbc2(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c9(C.wT,D.cbG,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbEV(),q)
s=A.j(d).e
s===$&&A.d()
return A.z(A.b([w,C.p,A.a5(C.x,A.b([x,o,A.c9(D.aFH,D.bSe,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbbE(),q)],t),C.z,q,8,8),C.G,new A.eu(r.e,new B.dxh(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gBT(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aMw.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cl8(A.b9(d,C.bc,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b27(m.c,m.d)
n=o.$5("energy",D.aCa,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.l(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.a8(m.e)
x=C.i.a8(m.f)
w=C.i.a8(m.r)
v=C.i.a8(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aE0,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.m5(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.l(["x",B.m5(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aMU[u]
s=""+t
x.push(A.k0(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cl9(this,t),r,r))}l=o.$6$action("water",D.aEO,"Su",v+" ml",l,new A.G(C.ag,A.a5(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b27(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.l(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.l(["x",B.m5(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.Eg,"Hareket",x,w),o.$5("variety",C.PV,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.l(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b_5.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a1(x).i("cM<1>"),x=new A.cM(x,w),x=new A.aI(x,x.gH(0),w.i("aI<ai.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ai.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a2O(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.l(["meals",p,"x",C.i.a8(o)===C.i.a8(n)?B.m5(o)+" kcal":B.m5(o)+"\u2013"+B.m5(n)+" kcal"],v,u))}k.push(A.aK(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.E(A.b([p,A.a("{x} ml su",A.l(["x",B.m5(r.z)],v,u)),A.a("{activityMin} dk hareket",A.l(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.z(k,C.v,m,C.d,C.e,0,C.f),m,m,m,D.c7S,C.A,m)}}
B.Kd.prototype={
B(){var x=$.H()
return new B.an0(new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),A.b([],y.n),D.b_4)}}
B.an0.prototype={
ganf(){var x,w,v=this.y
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
n.e.sbm(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.zr(m,r,o<=0?C.yh:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zr(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cLN(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.H()
u.F$=0}t.P()},
U2(d){return this.boD(d)},
boD(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$U2=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.m0(s).aTL(d),$async$U2)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cLA(u,t))
case 1:return A.o(v,w)}})
return A.p($async$U2,w)},
bc1(){var x,w,v,u=this,t=u.r.a.a,s=A.cy(A.ap(t,",","."))
t=u.w.a.a
x=A.cy(A.ap(t,",","."))
t=u.x.a.a
w=A.cy(A.ap(t,",","."))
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
return}u.j(new B.cLz(u,s,x,w))},
mD(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mD=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cLB(u))
t=u.c
t.toString
t=B.m0(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.ganf()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.aup(n?null:o.a,s,p,j,r,q,m),$async$mD)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cLC(u))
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
return A.p($async$mD,w)},
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cH(d,C.yh,new B.cLH()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.by,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.w)
x=g.ganf()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.ejA(),u=new A.an(u,A.J(u).i("an<1,2>")).gL(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bH(w,x,!0,v,D.bXZ,new B.cLI(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.w,A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aL(C.f3,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cju,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbT5(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.ag,new A.bt(C.P,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.oV(g.Q,12),t=v.$ti,v=new A.aI(v,v.gH(0),t.i("aI<ai.E>")),r=y.O,t=t.i("ai.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.a8(q.e)+" g"
m=q.e
l=C.i.a8(m)
k=q.aqX(m).a
m=q.aqX(m).b
m=C.i.a8(k)===C.i.a8(m)?B.m5(k)+" kcal":B.m5(k)+"\u2013"+B.m5(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dQk(),A.a1(k).i("a9<1,k>")).E(0,", ")
w.push(A.aK(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cLJ(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,M.QZ,f))}x.push(new A.aD(f,180,A.by(w,f,f,f,f,f,!1,!1),f))
x.push(C.bN)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.G(new A.aA(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dK(d,0,y.G),v=J.P(w.a),w=w.b,t=new A.dz(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aG(A.c7())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gaaU().a
m=i.gaaU().b
n=C.i.a8(n)===C.i.a8(m)?B.m5(n)+" kcal":B.m5(n)+"\u2013"+B.m5(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eY(f,!1,f,D.aIH,f,!1,f,C.h.p(C.i.a8(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cLK(p,g),f,f,f,f,f,C.o,C.q,f,f)
l=p.b
k=a4.V(q)
k=k==null?f:k.f
k=(k==null?$.cF():k).e
k===$&&A.d()
x.push(new A.G(C.ag,A.ag(A.b([new A.e7(1,C.aJ,n,f),new A.aD(90,f,m,f),A.aZ(f,f,f,C.cr,f,f,new A.e("meal-item-remove-"+l,r),new B.cLL(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.v,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.w)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aD(200,f,A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cq2,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.b8("grams",g.r,"gram"),new A.b8("min",g.w,"en az kcal"),new A.b8("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aD(110,f,A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),o.b,f,f,f,f,f,2,new A.bU(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a4(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c1E,f,f,g.gbc0(),f,f))
x.push(A.hV(A.b([v,A.a5(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.c3d,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c1o,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f))
a1.push(A.au(A.by(x,f,f,f,f,f,!1,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.l(["x",B.b27(a0.a,a0.b)],u,y.X)),D.ckh,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a4(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cLM(a4),f,f)
d=g.at
x=d?f:g.gU3()
a1.push(A.ag(A.b([a2,C.ab,A.aC(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cfn,f,f,f,x,f,f)],a3),C.v,f,C.dp,C.e,0,f))
return A.wq(f,f,new A.bN(D.amB,new A.G(C.r,A.z(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.c5y,C.fQ,f,f,f)}}
B.an1.prototype={
B(){return new B.an2()}}
B.an2.prototype={
T(){this.a5()
if(this.d==null)this.hG()},
hG(){this.j(new B.cLO(this,new A.aB(Date.now(),0,!1)))},
pS(d){return this.bla(d)},
bla(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pS=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.dc(p,null,"meal-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pS)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.m0(p).aSi(d),$async$pS)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pG(q)
A.ae(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$pS,w)},
n(d){var x=A.x(d)
return new A.eu(this.d,new B.cLT(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gBT(),null,y.P)}}
B.SE.prototype={
B(){return new B.aT3()}}
B.aT3.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=B.m0(x).aXC(w.a.c)}},
n(d){var x=A.x(d),w=A.bg(10),v=this.a.d
return A.nT(w,new A.aD(v,v*1.25,A.bT(new B.d1Z(this,x.ax),this.d,y.v),null),C.az)}}
B.ahk.prototype={
B(){return new B.ahl()}}
B.ahl.prototype={
T(){this.a5()
if(this.d==null)this.hG()},
hG(){this.j(new B.bRn(this,new A.aB(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.cu(F.aY,D.bS4,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bRr(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.z(A.b([A.a5(C.x,A.b([r,A.lo(A.cB(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,x,t,t)],v),C.a9,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.w,new A.eu(u.d,new B.bRs(u),t,u.gBT(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.JX.prototype={
B(){var x=$.H()
return new B.ahj(new A.M(new A.aj("30",C.D,C.C),x),new A.M(C.y,x),new A.M(C.y,x))}}
B.ahj.prototype={
q(){var x=this,w=x.f,v=w.G$=$.H()
w.F$=0
w=x.r
w.G$=v
w.F$=0
w=x.w
w.G$=v
w.F$=0
x.P()},
mD(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$mD=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:m=A.b4(u.f.a.a,null)
l=A.b4(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
A.ae(t,A.i(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bRf(u))
t=u.c
t.toString
t=B.m0(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.aug(A.cy(A.ap(p,",",".")),m,q,r,s,l),$async$mD)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bRg(u))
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
return A.p($async$mD,w)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.j(d).e
n===$&&A.d()
n=A.c(A.i(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.ehn(),t=new A.an(t,A.J(t).i("an<1,2>")).gL(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bH(w,x,!0,u,D.ciV,new B.bRj(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.ehm(),q=new A.an(q,A.J(q).i("an<1,2>")).gL(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bH(w,x,!0,v,D.bQm,new B.bRk(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.k,!1,o,!0,C.n,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c1q,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.k,!1,o,!0,C.n,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.cnW,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.z(A.b([u,x,w,v,A.Z(o,C.k,!1,o,!0,C.n,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c3L,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)],s),C.v,o,C.d,C.H,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a4(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bRl(d),o,o)
x=p.x?o:p.gU3()
w=A.j(d).e
w===$&&A.d()
return A.bG(A.b([v,A.aC(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.u,o,o,D.c8Z,o,o,o,x,o,o)],s),new A.aD(420,o,t,o),o,D.bPI,!0,n)}}
B.aic.prototype={
B(){return new B.aid(A.aM(y.N),D.b_3)},
WH(d){return this.d.$1(d)}}
B.aid.prototype={
gaNN(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a5()
if(x.d==null&&x.gaNN())x.hG()},
hG(){return this.j(new B.c3_(this))},
BU(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$BU=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.avC(j),$async$BU)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c30(u))
j=u.c
j.toString
p=B.m0(j)
x=4
return A.h(p.o3("body",s,r),$async$BU)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c31(u))
j=u.c
j.toString
n=B.pG(o)
A.ae(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aOc(u.x,u.y,u.z,j,m,q,new A.aB(n,0,!1)),$async$BU)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Vl(j),$async$BU)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c32(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b5(k)
A.ae(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.l(["x",n.E(k," ")],y.N,y.X)))}else{j.toString
n=B.pG(l)
A.ae(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hG()
case 1:return A.o(v,w)}})
return A.p($async$BU,w)},
a6c(d){return this.biC(d)},
biC(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a6c=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.P(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.m0(t).aQL(p[1].a,p[0].a),$async$a6c)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c2X(s,u,p))}else{p=B.pG(q)
A.ae(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a6c,w)},
pS(d){return this.bl7(d)},
bl7(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pS=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.dc(p,null,"body-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pS)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.m0(p).aSg(d),$async$pS)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pG(q)
A.ae(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c2Y(u,d))
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$pS,w)},
a6d(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.an(f,A.J(f).i("an<1,2>")).gL(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aD(190,u,A.bH(t,g,!0,s,new A.e(d,y.O),new B.c2Z(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaNN()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fs(C.A,m,m,D.cmV,new B.c3d(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c3e(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fs(C.A,m,m,D.c1u,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.l(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c3f(n):m
t=A.j(d).e
t===$&&A.d()
return A.z(A.b([new A.bt(C.qQ,x,m,m),C.w,w,v,A.aC(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.u,m,m,D.bWd,m,m,m,u,m,m)],y.p),C.m,D.ckY,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a6d("body-pose","Poz",B.eMy(),n.w,new B.c3g(n))
t=n.a6d("body-distance","Kamera mesafesi",B.eMS(),n.x,new B.c3h(n))
s=n.a6d("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eMT(),n.y,new B.c3i(n))
r=n.a6d("body-lighting",A.a("I\u015f\u0131k",m),B.ePU(),n.z,new B.c3j(n))
q=n.at
p=q?m:n.gbT6()
o=y.p
return A.z(A.b([new A.bt(C.qQ,x,m,new A.e("body-limits",y.O)),C.w,w,C.J,v,C.p,A.a5(C.x,A.b([u,t,s,r,A.cu(D.aGx,D.bYS,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a94,m,8,12),C.G,new A.eu(n.d,new B.c3k(n,k),m,n.gBT(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.ar8.prototype={
B(){return new B.ar9()},
WH(d){return this.d.$1(d)},
c4d(){return this.e.$0()}}
B.ar9.prototype={
gjm(){var x=this.d
return x===$?this.d=this.a.c:x},
gand(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.M(new A.aj(x,C.D,C.C),$.H())}return w},
gane(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ag(x,1)
if(x==null)x=""
w=$.H()
v.f!==$&&A.az()
u=v.f=new A.M(new A.aj(x,C.D,C.C),w)}return u},
q(){var x=this.gand(),w=$.H()
x.G$=w
x.F$=0
x=this.gane()
x.G$=w
x.F$=0
this.P()},
mD(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mD=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gand()
r=A.b4(C.b.t(s.a.a),null)
q=C.b.t(u.gane().a.a)
p=A.cy(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ae(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjm().bYk(new B.diX(r),new B.diY(u,p))
x=3
return A.h(u.a.WH(t),$async$mD)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
A.ae(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mD,w)},
OZ(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$OZ=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.dc(o,null,"wellness-delete-all-confirm",A.i(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$OZ)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.m0(o).aSe(),$async$OZ)
case 4:q=e
if(u.c==null){x=1
break}p=B.pG(q)
o=u.c
o.toString
t=p==null
A.ae(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.c4d()
case 1:return A.o(v,w)}})
return A.p($async$OZ,w)},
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
t.push(A.ex(f,new A.e("pref-allergen-"+p,r),o,new B.dj4(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b46[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.ex(f,new A.e("pref-diet-"+m,r),l,new B.dj5(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.z,f,6,6)
o=g.gand()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.coy,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)
o=g.gjm()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aD(320,f,l,f),C.G,A.fs(C.A,f,f,D.cr7,new B.dj6(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjm().e){d=g.gane()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.aw,new A.aD(320,f,A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c_S,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f),f))}d=g.gjm()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cS(C.A,f,D.cm4,new B.dj7(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjm()
v=g.gjm().e?new B.dj8(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cS(C.A,f,D.cdO,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjm()
v=A.b([],y.t)
for(s=y.S,r=A.bR([30,90,180,365,g.gjm().w],s),r=A.e5(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.l(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.ag(A.b([d,I.fl(f,!1,!1,v,D.c2E,new B.dj9(g),t.w,s)],u),C.v,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.aC(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cpr,f,f,f,g.gU3(),f,f))
o.push(C.bt)
o.push(C.bN)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.wZ(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c9(D.aFz,D.c1O,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gblf(),x))
return A.z(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","Kd(v)","JX(v)","A<C>(AB)","A<~>(E)","A<~>({photo:Hy?})","A<~>(k)"])
B.dCp.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pG(x)},
$S:0}
B.dCt.prototype={
$1(d){var x=this.a
return x.j(new B.dCs(x,this.b))},
$S:2}
B.dCs.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dCu.prototype={
$0(){var x=this.a
x.j(new B.dCr(x))},
$S:0}
B.dCr.prototype={
$0(){var x=this.a
x.e=C.a92
x.d=D.JZ;++x.w},
$S:0}
B.dCq.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dx9.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.awj(w.d.au(-5184e8),w.d)
x=w.d
w.f=v.b_R(x,x.au(864e8))},
$S:0}
B.dx2.prototype={
$1(d){return new B.Kd(this.a.gaBQ(),null,this.b,null)},
$S:z+2}
B.dx7.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a4(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dx5(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bG(A.b([w,A.aC(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.u,u,u,D.co3,u,u,u,new B.dx6(d),u,u)],y.p),new A.aD(520,u,x,u),u,u,!0,t)},
$S:40}
B.dx5.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dx6.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dx8.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.nT(A.bg(12),A.big(x.b,r,C.d4,!1,180,r,r),C.az),C.w,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.G(C.bO,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.a8(w.c)
w=C.i.ag(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.l(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cr(A.z(u,C.m,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.Z)
x=A.j(d).e
x===$&&A.d()
x=A.a4(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dx3(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.bG(A.b([x,A.aC(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.u,r,r,D.bUu,r,r,r,new B.dx4(d),r,r)],v),u,r,D.clJ,!1,q)},
$S:40}
B.dx3.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dx4.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dx1.prototype={
$1(d){return new B.JX(this.a.gaBQ(),null)},
$S:z+3}
B.dxf.prototype={
$0(){var x=this.a
x.d=x.d.au(-864e8)
x.hG()},
$S:0}
B.dxg.prototype={
$0(){var x=this.a
x.d=x.d.au(864e8)
x.hG()},
$S:0}
B.dxh.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a72(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaJ(u),s=this.a,r=y.p,q=A.b([new B.aMw(t,s.a.c.c,s.gbcl(),v)],r),p=e.b
if(C.c.a7(p,new B.dxb(s))){x=A.a1(p)
w=x.i("eS<1,k>")
C.c.v(q,A.b([C.w,new A.bt(N.j0,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.l(["x",A.ec(new A.eS(new A.a6(p,new B.dxc(s),x.i("a6<1>")),new B.dxd(),w),w.i("aa.E")).E(0,", ")],y.N,y.X)),v,D.c6J)],r))}q.push(C.w)
q.push(new A.eu(s.f,new B.dxe(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.l(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b_5(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.z(q,C.B,v,C.d,C.e,0,C.f)},
$S:1935}
B.dxb.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:602}
B.dxc.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:602}
B.dxd.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1937}
B.dxe.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b5(e)
if(q.gab(e))q=C.a1
else{x=A.b([],y.p)
for(q=q.gL(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.aBU(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.c2(s)),2,"0")+":"+C.b.S(C.h.p(A.cE(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dxa(v,d,u),r,!1))}q=A.a5(C.x,x,C.z,r,6,6)}return q},
$S:1938}
B.dxa.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m0(s).aSo(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pG(r)
A.ae(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cl8.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.ag(A.b([A.aL(e,w.ax.b,x,x,18),C.ab,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.v,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aD(this.a,x,A.aS(new A.G(C.K,A.z(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1939}
B.cl9.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cLN.prototype={
$1(d){return this.a.U2("")},
$S:7}
B.cLA.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pG(x)},
$S:0}
B.cLz.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.ex2(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bK(C.aG)},
$S:0}
B.cLB.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cLC.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cLH.prototype={
$2(d,e){return new A.B(d.a+e.gaaU().a,d.b+e.gaaU().b)},
$S:1940}
B.cLI.prototype={
$1(d){var x=this.a
return x.j(new B.cLG(x,d))},
$S:4}
B.cLG.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.ganf():w},
$S:0}
B.cLJ.prototype={
$0(){var x=this.a
return x.j(new B.cLF(x,this.b))},
$S:0}
B.cLF.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zr(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cLK.prototype={
$1(d){var x=A.cy(d)
if(x==null||x<=0)return
this.b.j(new B.cLE(this.a,x))},
$S:3}
B.cLE.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cLL.prototype={
$0(){var x=this.b
return x.j(new B.cLD(this.a,x))},
$S:0}
B.cLD.prototype={
$0(){return C.c.fh(this.b.z,this.a.b)},
$S:0}
B.cLM.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.cLO.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m0(v).aWq(A.bc(A.ad(x),A.ab(x),A.al(x),0,0,0,0).au(-5184e8),A.bc(A.ad(x),A.ab(x),A.al(x),0,0,0,0).au(864e8))},
$S:0}
B.cLT.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bt(C.P,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.z(A.b([A.bd(e,new B.cLS(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1941}
B.cLS.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.awm,new B.SE(l,72,q),q))
l=d.c
x=B.ejA().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a2O(x)+" "+B.efR(x)+" \xb7 "+B.b27(d.gc2B(),d.gc2A()),q,q,q,q,q,w.x,q,q,q),C.J],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.a8(u.c)
s=u.d
r=u.e
s=C.i.a8(s)===C.i.a8(r)?B.m5(s)+" kcal":B.m5(s)+"\u2013"+B.m5(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.au(A.z(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.aZ(q,q,q,H.ey,q,q,new A.e("meal-edit-"+p,o),new B.cLQ(x,n,d),q,q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.aZ(q,q,q,E.dI,q,q,new A.e("meal-delete-"+p,o),new B.cLR(x,d),q,q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.G(C.ac,A.ag(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aw,q)},
$S:1942}
B.cLQ.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bL(!0,new B.cLP(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cLP.prototype={
$1(d){var x=this.a
return new B.Kd(x.b,x,null,null)},
$S:z+2}
B.cLR.prototype={
$0(){return this.a.pS(this.b)},
$S:0}
B.d1Z.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.qi(u.a,v,C.i.a8(this.a.a.d*A.b9(d,C.dz,y.w).w.b),new B.d1Y(),C.d4,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.C_(v,w==null?x.k2:w,!0)
break A}x=C.j3
break A}return x},
$S:1943}
B.d1Y.prototype={
$3(d,e,f){return C.j3},
$S:116}
B.bRn.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m0(v).aO9(A.bc(A.ad(x),A.ab(x),A.al(x),0,0,0,0).au(-11232e8),A.bc(A.ad(x),A.ab(x),A.al(x),0,0,0,0).au(864e8))},
$S:0}
B.bRr.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bL(!0,new B.bRq(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bRq.prototype={
$1(d){return new B.JX(new A.aB(Date.now(),0,!1),null)},
$S:z+3}
B.bRs.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bt(C.P,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.z(A.b([A.bd(e,new B.bRp(this.a,d),y.T)],y.p),C.v,null,C.d,C.e,0,C.f)
return x},
$S:1944}
B.bRp.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.ehn().h(0,r)
r=q==null?r:q
q=d.d
x=B.ehm().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.l(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a2O(r)+" "+B.efR(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ag(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.l(["x",B.m5(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.l(["x",B.b27(d.w,d.x)],x,w)))
r=A.c(C.c.E(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aS(A.aK(!1,u,u,u,!0,u,u,u,!0,u,u,D.aFY,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.aZ(u,u,u,E.dI,u,u,new A.e("activity-delete-"+t,s),new B.bRo(this.a,x,d),u,u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aw,u)},
$S:1945}
B.bRo.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m0(s).aSd(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pG(r)
A.ae(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bRf.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bRg.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bRj.prototype={
$1(d){var x=this.a
return x.j(new B.bRi(x,d))},
$S:4}
B.bRi.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bRk.prototype={
$1(d){var x=this.a
return x.j(new B.bRh(x,d))},
$S:4}
B.bRh.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bRl.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.c3_.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.m0(w).aPw()},
$S:0}
B.c30.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c31.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c32.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c2X.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a1(x).i("cM<1>")
x=A.a0(new A.cM(x,w),w.i("ai.E"))
v.r=x},
$S:0}
B.c2Y.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c2Z.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c3d.prototype={
$1(d){var x=this.a
return x.j(new B.c3c(x,d))},
$S:17}
B.c3c.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c3e.prototype={
$1(d){var x=this.a
return x.j(new B.c3b(x,d))},
$S:17}
B.c3b.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c3f.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.WH(t.c.aRl(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c3g.prototype={
$1(d){var x=this.a
return x.j(new B.c3a(x,d))},
$S:3}
B.c3a.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c3h.prototype={
$1(d){var x=this.a
return x.j(new B.c39(x,d))},
$S:3}
B.c39.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c3i.prototype={
$1(d){var x=this.a
return x.j(new B.c38(x,d))},
$S:3}
B.c38.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c3j.prototype={
$1(d){var x=this.a
return x.j(new B.c37(x,d))},
$S:3}
B.c37.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c3k.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b5(a3)
if(a1.gab(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bt(C.P,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.au(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.l(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c34(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.ag(A.b([t,A.el(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.coG,s)],d),C.v,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gL(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.SE(o.c,184,e),C.a0,A.c(B.a2O(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.l(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.l(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.l(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.V(q)
k=k==null?e:k.f
k=(k==null?$.cF():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.V(q)
i=i==null?e:i.f
i=(i==null?$.cF():i).e
i===$&&A.d()
m.push(A.ag(A.b([new A.Md(l,new B.c35(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a98,new A.e("body-select-"+n,t)),k,C.hu,A.aZ(e,e,e,E.dI,e,e,new A.e("body-delete-"+n,t),new B.c36(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.v,e,C.d,C.e,0,e))
r.push(new A.aD(200,e,new A.bC(e,e,e,e,C.A,new A.G(C.eu,A.z(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a5(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghd(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.l(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.G(C.by,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.by,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.w)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.z(A.b([new B.SE(g.c,160,e),A.c(B.a2O(g.b),e,e,e,e,e,e,e,e,e)],d),C.v,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.z,e,0,12))
x.push(C.w)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.aS(new A.G(C.K,A.z(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c2I,C.A,e)],d))}return A.z(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1946}
B.c34.prototype={
$0(){return this.a.a6c(this.b)},
$S:0}
B.c35.prototype={
$1(d){var x=this.a
return x.j(new B.c33(x,d,this.b))},
$S:17}
B.c33.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c36.prototype={
$0(){return this.a.pS(this.b)},
$S:0}
B.diX.prototype={
$0(){return this.a},
$S:1947}
B.diY.prototype={
$0(){return this.a.gjm().e?this.b:null},
$S:522}
B.dj4.prototype={
$1(d){var x=this.a
return x.j(new B.dj3(x,d,this.b))},
$S:2}
B.dj3.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjm()
if(r.b){x=A.a0(q.gjm().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjm().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bX5(x)},
$S:0}
B.dj5.prototype={
$1(d){var x=this.a
return x.j(new B.dj2(x,d,this.b))},
$S:2}
B.dj2.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjm()
if(r.b){x=A.a0(q.gjm().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjm().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bXb(x)},
$S:0}
B.dj6.prototype={
$1(d){var x=this.a
return x.j(new B.dj1(x,d))},
$S:17}
B.dj1.prototype={
$0(){var x=this.a,w=x.gjm(),v=this.b===!0
return x.d=w.aRl(v,v&&null)},
$S:0}
B.dj7.prototype={
$1(d){var x=this.a
return x.j(new B.dj0(x,d))},
$S:2}
B.dj0.prototype={
$0(){var x=this.a
return x.d=x.gjm().aRg(this.b)},
$S:0}
B.dj8.prototype={
$1(d){var x=this.a
return x.j(new B.dj_(x,d))},
$S:2}
B.dj_.prototype={
$0(){var x=this.a
return x.d=x.gjm().bX7(this.b)},
$S:0}
B.dj9.prototype={
$1(d){var x=this.a
return x.j(new B.diZ(x,d))},
$S:51}
B.diZ.prototype={
$0(){var x=this.a
return x.d=x.gjm().bXN(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.ato.prototype,"gal7","a4r",4)
var u
w(u=B.asK.prototype,"gBT","hG",1)
x(u,"gbcl","Zs",5)
v(u,"gbc2",0,0,null,["$1$photo","$0"],["zJ","bc3"],6,0,0)
w(u,"gbEV","or",0)
w(u,"gbbE","Zp",0)
x(u=B.an0.prototype,"gbT5","U2",7)
w(u,"gbc0","bc1",1)
w(u,"gU3","mD",0)
w(B.an2.prototype,"gBT","hG",1)
w(B.ahl.prototype,"gBT","hG",1)
w(B.ahj.prototype,"gU3","mD",0)
w(u=B.aid.prototype,"gBT","hG",1)
w(u,"gbT6","BU",0)
w(u=B.ar9.prototype,"gU3","mD",0)
w(u,"gblf","OZ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Y6,B.zr])
w(B.Kq,A.iH)
x(A.D,[B.JQ,B.asJ,B.Kd,B.an1,B.SE,B.ahk,B.JX,B.aic,B.ar8])
x(A.F,[B.ato,B.asK,B.an0,B.an2,B.aT3,B.ahl,B.ahj,B.aid,B.ar9])
x(A.dp,[B.dCp,B.dCs,B.dCu,B.dCr,B.dCq,B.dx9,B.dx5,B.dx6,B.dx3,B.dx4,B.dxf,B.dxg,B.dxa,B.cl9,B.cLA,B.cLz,B.cLB,B.cLC,B.cLG,B.cLJ,B.cLF,B.cLE,B.cLL,B.cLD,B.cLM,B.cLO,B.cLQ,B.cLR,B.bRn,B.bRr,B.bRo,B.bRf,B.bRg,B.bRi,B.bRh,B.bRl,B.c3_,B.c30,B.c31,B.c32,B.c2X,B.c2Y,B.c3c,B.c3b,B.c3f,B.c3a,B.c39,B.c38,B.c37,B.c34,B.c33,B.c36,B.diX,B.diY,B.dj3,B.dj2,B.dj1,B.dj0,B.dj_,B.diZ])
x(A.d1,[B.dCt,B.dx2,B.dx7,B.dx8,B.dx1,B.dxb,B.dxc,B.dxd,B.cl8,B.cLN,B.cLI,B.cLK,B.cLS,B.cLP,B.d1Y,B.bRq,B.bRp,B.bRj,B.bRk,B.c2Z,B.c3d,B.c3e,B.c3g,B.c3h,B.c3i,B.c3j,B.c35,B.dj4,B.dj5,B.dj6,B.dj7,B.dj8,B.dj9])
x(A.ei,[B.dxh,B.dxe,B.cLH,B.cLT,B.d1Z,B.bRs,B.c3k])
x(A.N,[B.aMw,B.b_5])})()
A.cV(b.typeUniverse,JSON.parse('{"asJ":{"D":[],"r":[]},"Kd":{"D":[],"r":[]},"an1":{"D":[],"r":[]},"SE":{"D":[],"r":[]},"ahk":{"D":[],"r":[]},"JX":{"D":[],"r":[]},"aic":{"D":[],"r":[]},"ar8":{"D":[],"r":[]},"JQ":{"D":[],"r":[]},"ato":{"F":["JQ"]},"asK":{"F":["asJ"]},"aMw":{"N":[],"r":[]},"b_5":{"N":[],"r":[]},"an0":{"F":["Kd"]},"an2":{"F":["an1"]},"aT3":{"F":["SE"]},"ahl":{"F":["ahk"]},"ahj":{"F":["JX"]},"aid":{"F":["aic"]},"ar9":{"F":["ar8"]}}'))
var y=(function rtii(){var x=A.T
return{T:x("pR"),f:x("jL"),r:x("ay<k>"),c:x("ay<E>"),W:x("y<wc>"),I:x("y<ay<k>>"),t:x("y<ay<E>>"),n:x("y<zr>"),s:x("y<k>"),p:x("y<r>"),G:x("zr"),z:x("tb"),w:x("hs"),K:x("R"),k:x("eu<u<pR>>"),V:x("eu<u<wc>>"),P:x("eu<u<tb>>"),l:x("eu<u<AA>>"),m:x("eu<EH>"),v:x("V<k>"),N:x("k"),O:x("e<k>"),o:x("ah2"),y:x("C"),A:x("@"),S:x("E"),X:x("R?"),E:x("Y6?"),U:x("+(m_,k,Y6)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.amB=new A.aU(0,1/0,0,820)
D.awm=new A.aA(0,0,12,0)
D.aCa=new A.U(61818,"MaterialIcons",!1)
D.Eg=new A.U(63165,"MaterialIcons",!1)
D.aE0=new A.U(983193,"MaterialIcons",!1)
D.aEO=new A.U(984725,"MaterialIcons",!1)
D.aBM=new A.U(61352,"MaterialIcons",!1)
D.aFz=new A.aH(D.aBM,null,null,null,null)
D.aDs=new A.U(63160,"MaterialIcons",!1)
D.aFH=new A.aH(D.aDs,null,null,null,null)
D.aFY=new A.aH(D.Eg,null,null,null,null)
D.aEu=new A.U(983659,"MaterialIcons",!1)
D.aGx=new A.aH(D.aEu,null,null,null,null)
D.aIH=new A.bU(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aMU=x([200,500],A.T("y<E>"))
D.aCT=new A.U(62541,"MaterialIcons",!1)
D.JZ=new B.Kq("Bug\xfcn",D.aCT,0,"today")
D.cxo=new B.Kq("\xd6\u011f\xfcnler",C.hZ,1,"meals")
D.cxm=new B.Kq("Hareket",D.Eg,2,"activity")
D.cxl=new B.Kq("V\xfccut foto\u011fraflar\u0131",C.E1,3,"body")
D.cxn=new B.Kq("Ayarlar",C.wL,4,"settings")
D.aWF=x([D.JZ,D.cxo,D.cxm,D.cxl,D.cxn],A.T("y<Kq>"))
D.b_3=x([],y.W)
D.b_4=x([],A.T("y<GW>"))
D.b46=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bPI=new A.e("activity-editor",y.O)
D.bQm=new A.e("act-intensity",y.O)
D.bS4=new A.e("activity-add",y.O)
D.bSe=new A.e("wellness-add-activity",y.O)
D.bUu=new A.e("meal-photo-continue",y.O)
D.bWd=new A.e("body-consent-save",y.O)
D.bXZ=new A.e("meal-type",y.O)
D.bYS=new A.e("body-upload",y.O)
D.bZw=new A.e("wellness-prev-day",y.O)
D.c_S=new A.e("pref-weight",y.O)
D.c0u=new A.e("wellness-error",y.O)
D.c1o=new A.e("meal-note",y.O)
D.c1q=new A.e("act-duration",y.O)
D.c1u=new A.e("body-consent",y.O)
D.c1E=new A.e("meal-manual-add",y.O)
D.c1O=new A.e("wellness-delete-all",y.O)
D.c2E=new A.e("pref-retention",y.O)
D.c2I=new A.e("body-compare-result",y.O)
D.c2M=new A.e("wellness-day",y.O)
D.c3d=new A.e("meal-manual",y.O)
D.c3L=new A.e("act-steps",y.O)
D.c5y=new A.e("meal-editor",y.O)
D.c6J=new A.e("wellness-allergen-warnings",y.O)
D.c7R=new A.e("wellness-view",y.O)
D.c7S=new A.e("wellness-week",y.O)
D.c8Z=new A.e("act-save",y.O)
D.caa=new A.e("wellness-add-meal",y.O)
D.cbG=new A.e("wellness-photo-meal",y.O)
D.cdO=new A.e("pref-body-consent",y.O)
D.cfn=new A.e("meal-save",y.O)
D.ciV=new A.e("act-kind",y.O)
D.cju=new A.e("meal-food-search",y.O)
D.ckh=new A.e("meal-preview",y.O)
D.ckY=new A.e("body-gate",y.O)
D.clJ=new A.e("meal-photo-result",y.O)
D.cm4=new A.e("pref-photo-consent",y.O)
D.cmV=new A.e("body-adult",y.O)
D.cnW=new A.e("act-distance",y.O)
D.co3=new A.e("photo-consent-grant",y.O)
D.coy=new A.e("pref-water",y.O)
D.coG=new A.e("body-compare",y.O)
D.cpr=new A.e("pref-save",y.O)
D.cq2=new A.e("meal-manual-name",y.O)
D.cr7=new A.e("pref-adult",y.O)
D.cto=new A.e("wellness-next-day",y.O)
D.cu0=new B.ahk(null)})()};
(a=>{a["J4got7I6iXk3ra+FWdHX02lMhPE="]=a.current})($__dart_deferred_initializers__);