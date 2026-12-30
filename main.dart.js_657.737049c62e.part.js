((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,E,G,H,I,K,L,M,N,B={
eMw(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Zl(a2,a1,0,0,0)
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
return new B.Zl(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
PR(d){return B.eMx(d)},
eMx(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$PR=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.ex1(d,null),$async$PR)
case 8:x=7
return A.h(f.iR(),$async$PR)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.nX(r))
x=10
return A.h(B.ex1(d,p),$async$PR)
case 10:x=9
return A.h(f.iR(),$async$PR)
case 9:o=f
x=11
return A.h(o.b.qO(C.Fq),$async$PR)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eMw(J.ux(C.cD.gcX(n)),m,l,q,r)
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
return A.p($async$PR,w)},
Zl:function Zl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ext(){var x=null,w=y.N
return A.j(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
eve(){var x=null,w=y.N
return A.j(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
evd(){var x=y.N
return A.j(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
f08(){var x=y.N
return A.j(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
f0s(){var x=y.N
return A.j(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
f0t(){var x=y.N
return A.j(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
f3B(){var x=y.N
return A.j(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
mr(d){var x,w,v,u=C.h.p(C.i.a9(d)),t=new A.e0("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b5g(d,e){return C.i.a9(d)===C.i.a9(e)?B.mr(d)+" kcal":B.mr(d)+"\u2013"+B.mr(e)+" kcal"},
eLh(d,e,f,g){return new B.A0(null,null,null,g,d,f,e)},
A0:function A0(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pU(d){var x,w
A:{x=null
if(d instanceof A.G)break A
if(d instanceof A.ar){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.aX){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.X){w=d.a
x=w
break A}}return x},
a42(d){var x=null
return""+A.ah(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ab(d)-1]},
etH(d){return C.b.R(C.h.p(A.bY(d)),2,"0")+":"+C.b.R(C.h.p(A.cx(d)),2,"0")},
ayd(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$ayd=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.yI("image/png,image/jpeg,image/webp"),$async$ayd)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!N.IK.l(0,u)){u=A.l(d).e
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
return A.h(B.PR(t),$async$ayd)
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
return A.p($async$ayd,w)},
eRy(){return new B.KE(null)},
Ld:function Ld(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
KE:function KE(d){this.a=d},
avU:function avU(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dOp:function dOp(d,e){this.a=d
this.b=e},
dOt:function dOt(d,e){this.a=d
this.b=e},
dOs:function dOs(d,e){this.a=d
this.b=e},
dOu:function dOu(d){this.a=d},
dOr:function dOr(d){this.a=d},
dOq:function dOq(d,e){this.a=d
this.b=e},
avc:function avc(d,e,f){this.c=d
this.d=e
this.a=f},
avd:function avd(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dIP:function dIP(d,e){this.a=d
this.b=e},
dII:function dII(d,e){this.a=d
this.b=e},
dIN:function dIN(){},
dIL:function dIL(d){this.a=d},
dIM:function dIM(d){this.a=d},
dIO:function dIO(d,e){this.a=d
this.b=e},
dIJ:function dIJ(d){this.a=d},
dIK:function dIK(d){this.a=d},
dIH:function dIH(d){this.a=d},
dIV:function dIV(d){this.a=d},
dIW:function dIW(d){this.a=d},
dIX:function dIX(d,e){this.a=d
this.b=e},
dIR:function dIR(d){this.a=d},
dIS:function dIS(d){this.a=d},
dIT:function dIT(){},
dIU:function dIU(d){this.a=d},
dIQ:function dIQ(d,e,f){this.a=d
this.b=e
this.c=f},
aPd:function aPd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
crc:function crc(d,e){this.a=d
this.b=e},
crd:function crd(d,e){this.a=d
this.b=e},
b2a:function b2a(d,e){this.c=d
this.a=e},
L_:function L_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apa:function apa(d,e,f,g,h,i,j,k){var _=this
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
cTI:function cTI(d){this.a=d},
cTv:function cTv(d,e){this.a=d
this.b=e},
cTu:function cTu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTw:function cTw(d){this.a=d},
cTx:function cTx(d){this.a=d},
cTC:function cTC(){},
cTD:function cTD(d){this.a=d},
cTB:function cTB(d,e){this.a=d
this.b=e},
cTE:function cTE(d,e){this.a=d
this.b=e},
cTA:function cTA(d,e){this.a=d
this.b=e},
cTF:function cTF(d,e){this.a=d
this.b=e},
cTz:function cTz(d,e){this.a=d
this.b=e},
cTG:function cTG(d,e){this.a=d
this.b=e},
cTy:function cTy(d,e){this.a=d
this.b=e},
cTH:function cTH(d){this.a=d},
apb:function apb(d){this.a=d},
apc:function apc(){this.c=this.a=this.d=null},
cTJ:function cTJ(d,e){this.a=d
this.b=e},
cTO:function cTO(d,e){this.a=d
this.b=e},
cTN:function cTN(d,e,f){this.a=d
this.b=e
this.c=f},
cTL:function cTL(d,e,f){this.a=d
this.b=e
this.c=f},
cTK:function cTK(d){this.a=d},
cTM:function cTM(d,e){this.a=d
this.b=e},
TM:function TM(d,e,f){this.c=d
this.d=e
this.a=f},
aVW:function aVW(){this.c=this.a=this.d=null},
db2:function db2(d,e){this.a=d
this.b=e},
db1:function db1(){},
ajb:function ajb(d){this.a=d},
ajc:function ajc(){this.c=this.a=this.d=null},
bW1:function bW1(d,e){this.a=d
this.b=e},
bW5:function bW5(d,e){this.a=d
this.b=e},
bW4:function bW4(){},
bW6:function bW6(d){this.a=d},
bW3:function bW3(d,e){this.a=d
this.b=e},
bW2:function bW2(d,e,f){this.a=d
this.b=e
this.c=f},
KL:function KL(d,e){this.c=d
this.a=e},
aja:function aja(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bVU:function bVU(d){this.a=d},
bVV:function bVV(d){this.a=d},
bVY:function bVY(d){this.a=d},
bVX:function bVX(d,e){this.a=d
this.b=e},
bVZ:function bVZ(d){this.a=d},
bVW:function bVW(d,e){this.a=d
this.b=e},
bW_:function bW_(d){this.a=d},
ak4:function ak4(d,e,f){this.c=d
this.d=e
this.a=f},
ak5:function ak5(d,e){var _=this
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
c7V:function c7V(d){this.a=d},
c7W:function c7W(d){this.a=d},
c7X:function c7X(d){this.a=d},
c7Y:function c7Y(d){this.a=d},
c7S:function c7S(d,e,f){this.a=d
this.b=e
this.c=f},
c7T:function c7T(d,e){this.a=d
this.b=e},
c7U:function c7U(d,e){this.a=d
this.b=e},
c88:function c88(d){this.a=d},
c87:function c87(d,e){this.a=d
this.b=e},
c89:function c89(d){this.a=d},
c86:function c86(d,e){this.a=d
this.b=e},
c8a:function c8a(d){this.a=d},
c8b:function c8b(d){this.a=d},
c85:function c85(d,e){this.a=d
this.b=e},
c8c:function c8c(d){this.a=d},
c84:function c84(d,e){this.a=d
this.b=e},
c8d:function c8d(d){this.a=d},
c83:function c83(d,e){this.a=d
this.b=e},
c8e:function c8e(d){this.a=d},
c82:function c82(d,e){this.a=d
this.b=e},
c8f:function c8f(d,e){this.a=d
this.b=e},
c8_:function c8_(d,e){this.a=d
this.b=e},
c80:function c80(d,e){this.a=d
this.b=e},
c7Z:function c7Z(d,e,f){this.a=d
this.b=e
this.c=f},
c81:function c81(d,e){this.a=d
this.b=e},
atu:function atu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
atv:function atv(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dta:function dta(d){this.a=d},
dtb:function dtb(d,e){this.a=d
this.b=e},
dti:function dti(d,e){this.a=d
this.b=e},
dth:function dth(d,e,f){this.a=d
this.b=e
this.c=f},
dtj:function dtj(d,e){this.a=d
this.b=e},
dtg:function dtg(d,e,f){this.a=d
this.b=e
this.c=f},
dtk:function dtk(d){this.a=d},
dtf:function dtf(d,e){this.a=d
this.b=e},
dtl:function dtl(d){this.a=d},
dte:function dte(d,e){this.a=d
this.b=e},
dtm:function dtm(d){this.a=d},
dtd:function dtd(d,e){this.a=d
this.b=e},
dtn:function dtn(d){this.a=d},
dtc:function dtc(d,e){this.a=d
this.b=e},
ex1(d,e){return A.Gd(d,!0,null,e)},
ml(d){var x=d.V(y.o)
x=x==null?null:x.f
return x==null?C.arF:x}},D
J=c[1]
A=c[0]
C=c[2]
F=c[127]
E=c[156]
G=c[191]
H=c[135]
I=c[200]
K=c[178]
L=c[293]
M=c[164]
N=c[225]
B=a.updateHolder(c[14],B)
D=c[292]
B.Zl.prototype={
aL(){var x=this
return A.j(["width",x.a,"height",x.b,"brightness",A.Gc(C.i.ah(x.c,1)),"contrast",A.Gc(C.i.ah(x.d,1)),"sharpness",A.Gc(C.i.ah(x.e,1))],y.N,y.K)}}
B.A0.prototype={
aL(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.j(["food_id",w,"grams",t,"source","food_db"],v,u):A.j(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gadA(){var x,w,v=this,u=v.a
if(u!=null)return u.au6(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.Ld.prototype={
O(){return"_Tab."+this.b}}
B.KE.prototype={
B(){return new B.avU(D.Kz)}}
B.avU.prototype={
T(){var x=this
x.a3()
if(x.e==null&&x.f==null)x.Sj()},
Sj(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Sj=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.ml(o)
x=3
return A.h(t.b0N(),$async$Sj)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dOp(u,s))
x=!u.r&&s instanceof A.G?4:5
break
case 4:u.r=!0
x=6
return A.h(t.b17(),$async$Sj)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.G){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ac(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.j(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Sj,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aYB[x]
n.push(A.cH(A.aK(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dOt(v,w),v.d===w,!1,u))}q=A.b([new A.bj(I.wJ,q,u,new A.e("wellness-limits",r)),C.v,new A.v4(n,p.a,C.B,8,u),C.F],o)
p=v.f
if(p!=null)q.push(new A.bj(C.N,p,u,D.c5L))
else if(s==null){r=A.l(d).e
r===$&&A.d()
q.push(A.c(A.k(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.avc(s,v.gao6(),u)
break
case 1:n=new B.apb(u)
break
case 2:n=D.cB8
break
case 3:n=new B.ak4(s,v.gao6(),u)
break
case 4:n=new B.atu(s,v.gao6(),new B.dOu(v),u)
break
default:n=u}q.push(new A.eI(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.z,D.cdJ,C.d,C.e,0,C.f)},
a70(d){return this.bSD(d)},
bSD(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a70=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.ml(r).axJ(d),$async$a70)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pU(t)
if(s!=null){r=u.c
r.toString
A.ac(r,s)
v=!1
x=1
break}u.j(new B.dOq(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a70,w)}}
B.avc.prototype={
B(){var x=new A.aw(Date.now(),0,!1)
return new B.avd(A.bd(A.ad(x),A.ab(x),A.ah(x),0,0,0,0))},
YQ(d){return this.d.$1(d)}}
B.avd.prototype={
T(){this.a3()
if(this.e==null)this.hG()},
hG(){var x=this.c
x.toString
this.j(new B.dIP(this,B.ml(x)))},
gaFd(){var x=new A.aw(Date.now(),0,!1),w=this.d,v=new A.aw(Date.now(),0,!1)
if(w.A(0,A.bd(A.ad(v),A.ab(v),A.ah(v),0,0,0,0)))w=x
else{w=this.d
w=A.bd(A.ad(w),A.ab(w),A.ah(w),12,0,0,0)}return w},
a0B(d){return this.bgC(d)},
bgC(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a0B=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.ml(r).aSa(d),$async$a0B)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pU(t)
A.ac(r,s==null?""+d+" ml su eklendi.":s)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$a0B,w)},
Aa(d){return this.bgh(d)},
bgg(){return this.Aa(null)},
bgh(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$Aa=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.ml(t)
t=v.c
t.toString
x=5
return A.h(A.bA(!0,new B.dII(v,d),t,y.y),$async$Aa)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hG()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Xs(d.e),$async$Aa)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$Aa,w)},
ov(){return this.bKJ()},
bKJ(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ov=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eK(null,null,!0,null,new B.dIN(),t,null,!0,!0,y.y),$async$ov)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aV8(!0)
x=6
return A.h(u.a.YQ(i),$async$ov)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.ayd(t),$async$ov)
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
o=B.ml(t)
x=8
return A.h(o.o7("meal",r,q),$async$ov)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.G)){j=B.pU(n)
A.ac(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.b1q(t,p),$async$ov)
case 9:m=e
l=!(m instanceof A.G)
x=l?10:11
break
case 10:x=12
return A.h(o.Xs(t),$async$ov)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pU(m)
A.ac(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eK(null,null,!0,null,new B.dIO(j,k),t,null,!0,!0,y.y),$async$ov)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.Aa(k),$async$ov)
case 17:x=14
break
case 15:x=18
return A.h(o.Xs(k.e),$async$ov)
case 18:j=u.c
if(j!=null){t=A.l(j).e
t===$&&A.d()
A.ac(j,A.k(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$ov,w)},
a0y(){var x=0,w=A.q(y.H),v=this,u
var $async$a0y=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bA(!0,new B.dIH(v),u,y.y),$async$a0y)
case 2:if(e===!0&&v.c!=null)v.hG()
return A.o(null,w)}})
return A.p($async$a0y,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.l(d).e
o===$&&A.d()
o=A.aW(q,q,K.og,q,q,D.c3D,new B.dIV(r),q,q,q,A.k(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aw(Date.now(),0,!1)
w=x.A(0,A.bd(A.ad(w),A.ab(w),A.ah(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.j(["x",B.a42(x)],y.N,y.X)):B.a42(x)
x=A.c(x,D.c8d,q,q,q,q,p.ok.w,q,q,q)
w=A.l(d).e
w===$&&A.d()
w=A.k(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aw(Date.now(),0,!1)
t=y.p
w=A.af(A.b([o,new A.eG(1,C.b2,x,q),A.aW(q,q,C.bZ,q,q,D.cAw,v.A(0,A.bd(A.ad(u),A.ab(u),A.ah(u),0,0,0,0))?q:new B.dIW(r),q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.l(d).e
x===$&&A.d()
x=A.cu(C.aG,D.cg9,A.c(A.k(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbgf(),q)
o=A.l(d).e
o===$&&A.d()
o=A.bV(C.xb,D.chM,A.c(A.k(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbKI(),q)
s=A.l(d).e
s===$&&A.d()
return A.y(A.b([w,C.o,A.a5(C.x,A.b([x,o,A.bV(D.aHs,D.bWU,A.c(A.k(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbfN(),q)],t),C.y,q,8,8),C.F,new A.ee(r.e,new B.dIX(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCz(),q,y.m)],t),C.z,q,C.d,C.e,0,C.f)}}
B.aPd.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.crc(A.bf(d,C.b6,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b5g(m.c,m.d)
n=o.$5("energy",D.aDS,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.j(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.a9(m.e)
x=C.i.a9(m.f)
w=C.i.a9(m.r)
v=C.i.a9(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aFJ,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.mr(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.j(["x",B.mr(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aOK[u]
s=""+t
x.push(A.k_(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.crd(this,t),r,r))}l=o.$6$action("water",D.aGt,"Su",v+" ml",l,new A.H(C.ae,A.a5(C.x,x,C.y,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b5g(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.j(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.j(["x",B.mr(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.EL,"Hareket",x,w),o.$5("variety",C.Qx,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.j(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.y,r,12,12)}}
B.b2a.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a4(x).i("cP<1>"),x=new A.cP(x,w),x=new A.aD(x,x.gG(0),w.i("aD<ak.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ak.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a42(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.j(["meals",p,"x",C.i.a9(o)===C.i.a9(n)?B.mr(o)+" kcal":B.mr(o)+"\u2013"+B.mr(n)+" kcal"],v,u))}k.push(A.aJ(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.D(A.b([p,A.a("{x} ml su",A.j(["x",B.mr(r.z)],v,u)),A.a("{activityMin} dk hareket",A.j(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aR(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.cdK,C.B,m)}}
B.L_.prototype={
B(){var x=$.I()
return new B.apa(new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),new A.M(C.A,x),A.b([],y.n),D.b15)}}
B.apa.prototype={
gaqn(){var x,w,v=this.y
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
if(q)r=new B.A0(m,r,o<=0?C.yJ:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.A0(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aS.id$.push(new B.cTI(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.H$=$.I()
u.E$=0}t.N()},
W3(d){return this.btX(d)},
btX(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$W3=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.ml(s).aXH(d),$async$W3)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cTv(u,t))
case 1:return A.o(v,w)}})
return A.p($async$W3,w)},
bge(){var x,w,v,u=this,t=u.r.a.a,s=A.d5(A.at(t,",","."))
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
return}u.j(new B.cTu(u,s,x,w))},
mE(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mE=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.l(j).e
t===$&&A.d()
A.ac(j,A.k(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cTw(u))
t=u.c
t.toString
t=B.ml(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gaqn()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.axD(n?null:o.a,s,p,j,r,q,m),$async$mE)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cTx(u))
k=B.pU(l)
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
return A.p($async$mE,w)},
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cl(d,C.yJ,new B.cTC()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.H(C.bB,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.gaqn()
w=A.l(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.ext(),u=new A.al(u,A.K(u).i("al<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.au(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.E,f,t))}u=y.N
v=A.bH(w,x,!0,v,D.c1Z,new B.cTD(g),u)
x=A.l(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aK(C.fS,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cqa,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbZK(),f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.H(C.ae,new A.bj(C.N,w,f,f),f))
x.push(C.o)
w=A.b([],a3)
for(v=J.p4(g.Q,12),t=v.$ti,v=new A.aD(v,v.gG(0),t.i("aD<ak.E>")),r=y.O,t=t.i("ak.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.a9(q.e)+" g"
m=q.e
l=C.i.a9(m)
k=q.au6(m).a
m=q.au6(m).b
m=C.i.a9(k)===C.i.a9(m)?B.mr(k)+" kcal":B.mr(k)+"\u2013"+B.mr(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.aa(k,A.e2p(),A.a4(k).i("aa<1,i>")).D(0,", ")
w.push(A.aJ(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cTE(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,L.RI,f))}x.push(new A.aF(f,180,A.bt(w,f,f,f,f,f,!1,!1),f))
x.push(C.bN)
w=A.l(a4).e
w===$&&A.d()
x.push(A.c(A.k(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.l(a4).e
w===$&&A.d()
x.push(new A.H(new A.az(0,8,0,8),A.c(A.k(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.du(d,0,y.G),v=J.N(w.a),w=w.b,t=new A.di(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aH(A.c5())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gadA().a
m=i.gadA().b
n=C.i.a9(n)===C.i.a9(m)?B.mr(n)+" kcal":B.mr(n)+"\u2013"+B.mr(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eV(f,!1,f,D.aKt,f,!1,f,C.h.p(C.i.a9(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cTF(p,g),f,f,f,f,f,C.p,C.q,f,f)
l=p.b
k=a4.V(q)
k=k==null?f:k.f
k=(k==null?$.cq():k).e
k===$&&A.d()
x.push(new A.H(C.ae,A.af(A.b([new A.dG(1,C.aw,n,f),new A.aF(90,f,m,f),A.aW(f,f,C.bO,f,f,new A.e("meal-item-remove-"+l,r),new B.cTG(p,g),f,f,f,A.k(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.l(a4).e
w===$&&A.d()
w=A.c(A.k(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.l(a4).e
t===$&&A.d()
t=A.b([new A.aF(200,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cx1,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.bc("grams",g.r,"gram"),new A.bc("min",g.w,"en az kcal"),new A.bc("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aF(110,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),o.b,f,f,f,f,f,2,new A.bX(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f))}r=A.l(a4).e
r===$&&A.d()
t.push(A.a3(A.c(A.k(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c6Y,f,f,g.gbgd(),f,f))
x.push(A.hF(A.b([v,A.a5(C.x,t,C.y,f,8,8)],a3),f,f,f,!1,D.c8I,f,!1,f,f,f,C.B,w))
w=A.l(a4).e
w===$&&A.d()
x.push(A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c6H,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f))
a1.push(A.as(A.bt(x,f,f,f,f,f,!1,!1),1))
a1.push(C.o)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.j(["x",B.b5g(a0.a,a0.b)],u,y.X)),D.cr0,f,f,f,f,a2,f,f,f))
a1.push(C.o)
a2=A.l(a4).e
a2===$&&A.d()
a2=A.a3(A.c(A.k(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cTH(a4),f,f)
d=g.at
x=d?f:g.gW4()
a1.push(A.af(A.b([a2,C.ac,A.ax(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.r,f,f,D.clJ,f,f,f,x,f,f)],a3),C.w,f,C.dy,C.e,0,f))
return A.wT(f,f,new A.bQ(D.anL,new A.H(C.t,A.y(a1,C.z,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.cbe,C.h2,f,f,f)}}
B.apb.prototype={
B(){return new B.apc()}}
B.apc.prototype={
T(){this.a3()
if(this.d==null)this.hG()},
hG(){this.j(new B.cTJ(this,new A.aw(Date.now(),0,!1)))},
q8(d){return this.bpW(d)},
bpW(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q8=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.cS(p,null,"meal-delete-confirm",A.k(r,"wellness.sil",null),!1,s,t),$async$q8)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.ml(p).aWd(d),$async$q8)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pU(q)
A.ac(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q8,w)},
n(d){var x=A.x(d)
return new A.ee(this.d,new B.cTO(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCz(),null,y.P)}}
B.TM.prototype={
B(){return new B.aVW()}}
B.aVW.prototype={
T(){var x,w=this
w.a3()
if(w.d==null){x=w.c
x.toString
w.d=B.ml(x).b0B(w.a.c)}},
n(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.nq(w,new A.aF(v,v*1.25,A.bR(new B.db2(this,x.ax),this.d,y.v),null),C.aK)}}
B.ajb.prototype={
B(){return new B.ajc()}}
B.ajc.prototype={
T(){this.a3()
if(this.d==null)this.hG()},
hG(){this.j(new B.bW1(this,new A.aw(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.l(d).e
r===$&&A.d()
r=A.cu(C.aG,D.bWK,A.c(A.k(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bW5(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.l(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a5(C.x,A.b([r,A.kd(A.cv(!1,A.c(A.k(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.a9,t,8,8),C.o,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.ee(u.d,new B.bW6(u),t,u.gCz(),t,y.k)],v),C.z,t,C.d,C.e,0,C.f)}}
B.KL.prototype={
B(){var x=$.I()
return new B.aja(new A.M(new A.aj("30",C.D,C.C),x),new A.M(C.A,x),new A.M(C.A,x))}}
B.aja.prototype={
q(){var x=this,w=x.f,v=w.H$=$.I()
w.E$=0
w=x.r
w.H$=v
w.E$=0
w=x.w
w.H$=v
w.E$=0
x.N()},
mE(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$mE=A.m(function(d,e){if(d===1)return A.n(e,w)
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
break}u.j(new B.bVU(u))
t=u.c
t.toString
t=B.ml(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.axu(A.d5(A.at(p,",",".")),m,q,r,s,l),$async$mE)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bVV(u))
n=B.pU(o)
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
return A.p($async$mE,w)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.l(d).e
n===$&&A.d()
n=A.c(A.k(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.l(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.eve(),t=new A.al(t,A.K(t).i("al<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.au(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}t=y.N
u=A.bH(w,x,!0,u,D.cpy,new B.bVY(p),t)
x=p.e
w=A.l(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.evd(),q=new A.al(q,A.K(q).i("al<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.au(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}x=A.bH(w,x,!0,v,D.bUW,new B.bVZ(p),t)
w=A.l(d).e
w===$&&A.d()
w=A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c6J,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
v=A.l(d).e
v===$&&A.d()
v=A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cuP,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
t=A.l(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c9h,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)],s),C.w,o,C.d,C.I,12,C.f)
v=A.l(d).e
v===$&&A.d()
v=A.a3(A.c(A.k(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bW_(d),o,o)
x=p.x?o:p.gW4()
w=A.l(d).e
w===$&&A.d()
return A.bL(A.b([v,A.ax(!1,A.c(A.k(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.r,o,o,D.ceV,o,o,o,x,o,o)],s),new A.aF(420,o,t,o),o,D.bUd,!0,n)}}
B.ak4.prototype={
B(){return new B.ak5(A.aM(y.N),D.b14)},
YQ(d){return this.d.$1(d)}}
B.ak5.prototype={
gaRy(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a3()
if(x.d==null&&x.gaRy())x.hG()},
hG(){return this.j(new B.c7V(this))},
CA(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$CA=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.ayd(j),$async$CA)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c7W(u))
j=u.c
j.toString
p=B.ml(j)
x=4
return A.h(p.o7("body",s,r),$async$CA)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.G)){u.j(new B.c7X(u))
j=u.c
j.toString
n=B.pU(o)
A.ac(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aRY(u.x,u.y,u.z,j,m,q,new A.aw(n,0,!1)),$async$CA)
case 5:l=e
n=l instanceof A.G
x=!n?6:7
break
case 6:x=8
return A.h(p.Xs(j),$async$CA)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c7Y(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b0(k)
A.ac(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.j(["x",n.D(k," ")],y.N,y.X)))}else{j.toString
n=B.pU(l)
A.ac(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hG()
case 1:return A.o(v,w)}})
return A.p($async$CA,w)},
a8S(d){return this.bng(d)},
bng(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a8S=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.N(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.ml(t).aUC(p[1].a,p[0].a),$async$a8S)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.G){s.a=q.a
u.j(new B.c7S(s,u,p))}else{p=B.pU(q)
A.ac(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a8S,w)},
q8(d){return this.bpS(d)},
bpS(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q8=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.cS(p,null,"body-delete-confirm",A.k(r,"wellness.sil",null),!1,s,t),$async$q8)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.ml(p).aWb(d),$async$q8)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pU(q)
A.ac(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c7T(u,d))
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q8,w)},
a8T(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.al(f,A.K(f).i("al<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.au(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.E,u,w))}return new A.aF(190,u,A.bH(t,g,!0,s,new A.e(d,y.O),new B.c7U(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaRy()){x=A.a(l,m)
w=n.Q
v=A.l(d).e
v===$&&A.d()
v=A.c(A.k(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fh(C.B,m,m,D.ctL,new B.c88(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c89(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fh(C.B,m,m,D.c6O,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.j(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c8a(n):m
t=A.l(d).e
t===$&&A.d()
return A.y(A.b([new A.bj(C.r7,x,m,m),C.v,w,v,A.ax(!1,A.c(A.k(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.r,m,m,D.c06,m,m,m,u,m,m)],y.p),C.l,D.crI,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.l(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.k(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a8T("body-pose","Poz",B.f08(),n.w,new B.c8b(n))
t=n.a8T("body-distance","Kamera mesafesi",B.f0s(),n.x,new B.c8c(n))
s=n.a8T("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.f0t(),n.y,new B.c8d(n))
r=n.a8T("body-lighting",A.a("I\u015f\u0131k",m),B.f3B(),n.z,new B.c8e(n))
q=n.at
p=q?m:n.gbZL()
o=y.p
return A.y(A.b([new A.bj(C.r7,x,m,new A.e("body-limits",y.O)),C.v,w,C.K,v,C.o,A.a5(C.x,A.b([u,t,s,r,A.cu(D.aIj,D.c2U,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.aa4,m,8,12),C.F,new A.ee(n.d,new B.c8f(n,k),m,n.gCz(),m,y.V)],o),C.z,m,C.d,C.e,0,C.f)}}
B.atu.prototype={
B(){return new B.atv()},
YQ(d){return this.d.$1(d)},
cbp(){return this.e.$0()}}
B.atv.prototype={
gjm(){var x=this.d
return x===$?this.d=this.a.c:x},
gaql(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.M(new A.aj(x,C.D,C.C),$.I())}return w},
gaqm(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ah(x,1)
if(x==null)x=""
w=$.I()
v.f!==$&&A.aC()
u=v.f=new A.M(new A.aj(x,C.D,C.C),w)}return u},
q(){var x=this.gaql(),w=$.I()
x.H$=w
x.E$=0
x=this.gaqm()
x.H$=w
x.E$=0
this.N()},
mE(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mE=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gaql()
r=A.ba(C.b.t(s.a.a),null)
q=C.b.t(u.gaqm().a.a)
p=A.d5(A.at(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ac(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjm().c4g(new B.dta(r),new B.dtb(u,p))
x=3
return A.h(u.a.YQ(t),$async$mE)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.l(s).e
q===$&&A.d()
A.ac(s,A.k(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mE,w)},
Qr(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Qr=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.cS(o,null,"wellness-delete-all-confirm",A.k(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$Qr)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.ml(o).aW9(),$async$Qr)
case 4:q=e
if(u.c==null){x=1
break}p=B.pU(q)
o=u.c
o.toString
t=p==null
A.ac(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.cbp()
case 1:return A.o(v,w)}})
return A.p($async$Qr,w)},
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
t.push(A.ep(f,new A.e("pref-allergen-"+p,r),o,new B.dti(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.y,f,6,6)
s=A.l(a0).e
s===$&&A.d()
s=A.c(A.k(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b6d[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.ep(f,new A.e("pref-diet-"+m,r),l,new B.dtj(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.y,f,6,6)
o=g.gaql()
l=A.l(a0).e
l===$&&A.d()
l=A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cvr,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)
o=g.gjm()
k=A.l(a0).e
k===$&&A.d()
o=A.b([d,v,C.o,t,C.F,s,C.o,r,C.F,new A.aF(320,f,l,f),C.F,A.fh(C.B,f,f,D.cy9,new B.dtk(g),f,A.c(A.k(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjm().e){d=g.gaqm()
v=A.l(a0).e
v===$&&A.d()
v=A.k(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.H(C.al,new A.aF(320,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c56,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f),f))}d=g.gjm()
v=A.l(a0).e
v===$&&A.d()
v=A.c(A.k(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.l(a0).e
t===$&&A.d()
o.push(A.cQ(C.B,f,D.csS,new B.dtl(g),A.c(A.k(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjm()
v=g.gjm().e?new B.dtm(g):f
t=A.l(a0).e
t===$&&A.d()
t=A.c(A.k(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cQ(C.B,f,D.ck_,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.o)
d=A.l(a0).e
d===$&&A.d()
d=A.c(A.k(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjm()
v=A.b([],y.t)
for(s=y.S,r=A.bU([30,90,180,365,g.gjm().w],s),r=A.ec(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.au(h,!0,A.c(A.a("{d} g\xfcn",A.j(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.E,f,j))}o.push(A.af(A.b([d,H.fr(f,!1,!1,v,D.c83,new B.dtn(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.F)
d=A.l(a0).e
d===$&&A.d()
o.push(A.ax(!1,A.c(A.k(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.r,f,f,D.cwp,f,f,f,g.gW4(),f,f))
o.push(C.bw)
o.push(C.bN)
d=A.l(a0).e
d===$&&A.d()
o.push(A.c(A.k(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.K)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.o)
x=A.tC(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.l(a0).e
w===$&&A.d()
o.push(A.bV(D.aHj,D.c78,A.c(A.k(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbq0(),x))
return A.y(o,C.l,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","L_(w)","KL(w)","A<D>(Bd)","A<~>(F)","A<~>({photo:Il?})","A<~>(i)"])
B.dOp.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.G){w.e=x.a
w.f=null}else w.f=B.pU(x)},
$S:0}
B.dOt.prototype={
$1(d){var x=this.a
return x.j(new B.dOs(x,this.b))},
$S:2}
B.dOs.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dOu.prototype={
$0(){var x=this.a
x.j(new B.dOr(x))},
$S:0}
B.dOr.prototype={
$0(){var x=this.a
x.e=C.aa2
x.d=D.Kz;++x.w},
$S:0}
B.dOq.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dIP.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.azA(w.d.ao(-5184e8),w.d)
x=w.d
w.f=v.b3S(x,x.ao(864e8))},
$S:0}
B.dII.prototype={
$1(d){return new B.L_(this.a.gaFd(),null,this.b,null)},
$S:z+2}
B.dIN.prototype={
$1(d){var x,w,v,u=null,t=A.l(d).e
t===$&&A.d()
t=A.c(A.k(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.l(d).e
w===$&&A.d()
w=A.a3(A.c(A.k(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dIL(d),u,u)
v=A.l(d).e
v===$&&A.d()
return A.bL(A.b([w,A.ax(!1,A.c(A.k(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.r,u,u,D.cuX,u,u,u,new B.dIM(d),u,u)],y.p),new A.aF(520,u,x,u),u,u,!0,t)},
$S:41}
B.dIL.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.dIM.prototype={
$0(){return A.Y(this.a,!1).a1(!0)},
$S:0}
B.dIO.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.l(d).e
q===$&&A.d()
q=A.c(A.k(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.nq(A.bh(12),A.aEj(x.b,r,C.d_,!1,180,r,r,r),C.aK),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.v)(w),++s)u.push(new A.H(C.bG,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.o)
w=x.a
t=C.i.a9(w.c)
w=C.i.ah(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.j(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cy(A.y(u,C.l,r,C.d,C.I,0,C.f),r,C.m,r,r,r,r,r,C.a1)
x=A.l(d).e
x===$&&A.d()
x=A.a3(A.c(A.k(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dIJ(d),r,r)
w=A.l(d).e
w===$&&A.d()
return A.bL(A.b([x,A.ax(!1,A.c(A.k(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.r,r,r,D.bZe,r,r,r,new B.dIK(d),r,r)],v),u,r,D.csw,!1,q)},
$S:41}
B.dIJ.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.dIK.prototype={
$0(){return A.Y(this.a,!1).a1(!0)},
$S:0}
B.dIH.prototype={
$1(d){return new B.KL(this.a.gaFd(),null)},
$S:z+3}
B.dIV.prototype={
$0(){var x=this.a
x.d=x.d.ao(-864e8)
x.hG()},
$S:0}
B.dIW.prototype={
$0(){var x=this.a
x.d=x.d.ao(864e8)
x.hG()},
$S:0}
B.dIX.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a8u(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaK(u),s=this.a,r=y.p,q=A.b([new B.aPd(t,s.a.c.c,s.gbgB(),v)],r),p=e.b
if(C.c.a7(p,new B.dIR(s))){x=A.a4(p)
w=x.i("f1<1,i>")
C.c.v(q,A.b([C.v,new A.bj(M.ij,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.j(["x",A.ea(new A.f1(new A.a7(p,new B.dIS(s),x.i("a7<1>")),new B.dIT(),w),w.i("ae.E")).D(0,", ")],y.N,y.X)),v,D.cct)],r))}q.push(C.v)
q.push(new A.ee(s.f,new B.dIU(s),v,v,v,y.l))
q.push(C.F)
s=A.l(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.k(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.K)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.j(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.o)
q.push(new B.b2a(u,v))
q.push(C.o)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.z,v,C.d,C.e,0,C.f)},
$S:2020}
B.dIR.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:434}
B.dIS.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:434}
B.dIT.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:2022}
B.dIU.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b0(e)
if(q.gab(e))q=C.U
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(F.Y3(r,r,new A.e("water-"+t,w),A.c(C.b.R(C.h.p(A.bY(s)),2,"0")+":"+C.b.R(C.h.p(A.cx(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dIQ(v,d,u),r,!1))}q=A.a5(C.x,x,C.y,r,6,6)}return q},
$S:2023}
B.dIQ.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.ml(s).aWj(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pU(r)
A.ac(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.crc.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.af(A.b([A.aK(e,w.ax.b,x,x,18),C.ac,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.o,A.c(g,x,x,x,x,x,v.r,x,x,x),C.K,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aF(this.a,x,A.aR(new A.H(C.L,A.y(u,C.l,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.B,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:2024}
B.crd.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cTI.prototype={
$1(d){return this.a.W3("")},
$S:7}
B.cTv.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.G){w.Q=x.a
w.as=null}else w.as=B.pU(x)},
$S:0}
B.cTu.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eLh(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bJ(C.aI)},
$S:0}
B.cTw.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cTx.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cTC.prototype={
$2(d,e){return new A.B(d.a+e.gadA().a,d.b+e.gadA().b)},
$S:2025}
B.cTD.prototype={
$1(d){var x=this.a
return x.j(new B.cTB(x,d))},
$S:4}
B.cTB.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gaqn():w},
$S:0}
B.cTE.prototype={
$0(){var x=this.a
return x.j(new B.cTA(x,this.b))},
$S:0}
B.cTA.prototype={
$0(){var x=this.b
return this.a.z.push(new B.A0(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cTF.prototype={
$1(d){var x=A.d5(d)
if(x==null||x<=0)return
this.b.j(new B.cTz(this.a,x))},
$S:3}
B.cTz.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cTG.prototype={
$0(){var x=this.b
return x.j(new B.cTy(this.a,x))},
$S:0}
B.cTy.prototype={
$0(){return C.c.f6(this.b.z,this.a.b)},
$S:0}
B.cTH.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.cTJ.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.ml(v).b_n(A.bd(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ao(-5184e8),A.bd(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ao(864e8))},
$S:0}
B.cTO.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.l(d).e
x===$&&A.d()
x=new A.bj(C.N,A.k(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bg(e,new B.cTN(this.a,this.b,d),y.z)],y.p),C.z,null,C.d,C.e,0,C.f)
return x},
$S:2026}
B.cTN.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.H(D.axW,new B.TM(l,72,q),q))
l=d.c
x=B.ext().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a42(x)+" "+B.etH(x)+" \xb7 "+B.b5g(d.gc9H(),d.gc9G()),q,q,q,q,q,w.x,q,q,q),C.K],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.v)(l),++v){u=l[v]
t=C.i.a9(u.c)
s=u.d
r=u.e
s=C.i.a9(s)===C.i.a9(r)?B.mr(s)+" kcal":B.mr(s)+"\u2013"+B.mr(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.as(A.y(n,C.l,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.l(n).e
l===$&&A.d()
x=this.a
m.push(A.aW(q,q,G.eI,q,q,new A.e("meal-edit-"+p,o),new B.cTL(x,n,d),q,q,q,A.k(l,"wellness.duzenle",q),q))
n=A.l(n).e
n===$&&A.d()
m.push(A.aW(q,q,E.dw,q,q,new A.e("meal-delete-"+p,o),new B.cTM(x,d),q,q,q,A.k(n,"wellness.sil",q),q))
return A.aR(new A.H(C.aa,A.af(m,C.l,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.al,q)},
$S:2027}
B.cTL.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bA(!0,new B.cTK(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cTK.prototype={
$1(d){var x=this.a
return new B.L_(x.b,x,null,null)},
$S:z+2}
B.cTM.prototype={
$0(){return this.a.q8(this.b)},
$S:0}
B.db2.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.G){x=A.qx(u.a,v,C.i.a9(this.a.a.d*A.bf(d,C.dH,y.w).w.b),new B.db1(),C.d_,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.wN(v,w==null?x.k2:w,!0)
break A}x=C.jm
break A}return x},
$S:2028}
B.db1.prototype={
$3(d,e,f){return C.jm},
$S:118}
B.bW1.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.ml(v).aRV(A.bd(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ao(-11232e8),A.bd(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ao(864e8))},
$S:0}
B.bW5.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bA(!0,new B.bW4(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bW4.prototype={
$1(d){return new B.KL(new A.aw(Date.now(),0,!1),null)},
$S:z+3}
B.bW6.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.l(d).e
x===$&&A.d()
x=new A.bj(C.N,A.k(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bg(e,new B.bW3(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:2029}
B.bW3.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.eve().h(0,r)
r=q==null?r:q
q=d.d
x=B.evd().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.j(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a42(r)+" "+B.etH(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ah(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.j(["x",B.mr(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.j(["x",B.b5g(d.w,d.x)],x,w)))
r=A.c(C.c.D(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.l(x).e
w===$&&A.d()
return A.aR(A.aJ(!1,u,u,u,!0,u,u,u,!0,u,u,D.aHJ,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.aW(u,u,E.dw,u,u,new A.e("activity-delete-"+t,s),new B.bW2(this.a,x,d),u,u,u,A.k(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.al,u)},
$S:2030}
B.bW2.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.ml(s).aW8(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pU(r)
A.ac(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bVU.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bVV.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bVY.prototype={
$1(d){var x=this.a
return x.j(new B.bVX(x,d))},
$S:4}
B.bVX.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bVZ.prototype={
$1(d){var x=this.a
return x.j(new B.bVW(x,d))},
$S:4}
B.bVW.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bW_.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.c7V.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ml(w).aTk()},
$S:0}
B.c7W.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c7X.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c7Y.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c7S.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a4(x).i("cP<1>")
x=A.a2(new A.cP(x,w),w.i("ak.E"))
v.r=x},
$S:0}
B.c7T.prototype={
$0(){var x=this.a
x.e.P(0,this.b.a)
x.f=null},
$S:0}
B.c7U.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c88.prototype={
$1(d){var x=this.a
return x.j(new B.c87(x,d))},
$S:16}
B.c87.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c89.prototype={
$1(d){var x=this.a
return x.j(new B.c86(x,d))},
$S:16}
B.c86.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c8a.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.YQ(t.c.aVd(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c8b.prototype={
$1(d){var x=this.a
return x.j(new B.c85(x,d))},
$S:3}
B.c85.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c8c.prototype={
$1(d){var x=this.a
return x.j(new B.c84(x,d))},
$S:3}
B.c84.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c8d.prototype={
$1(d){var x=this.a
return x.j(new B.c83(x,d))},
$S:3}
B.c83.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c8e.prototype={
$1(d){var x=this.a
return x.j(new B.c82(x,d))},
$S:3}
B.c82.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c8f.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b0(a3)
if(a1.gab(a3)){a1=A.l(a2).e
a1===$&&A.d()
a0.push(new A.bj(C.N,A.k(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.as(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.j(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c8_(x,a3):e
r=A.l(a2).e
r===$&&A.d()
s=A.af(A.b([t,A.e_(A.c(A.k(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cvz,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.TM(o.c,184,e),C.Z,A.c(B.a42(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.j(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.j(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.j(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.j(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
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
m.push(A.af(A.b([new A.N4(l,new B.c80(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.aa8,new A.e("body-select-"+n,t)),k,C.hL,A.aW(e,e,E.dw,e,e,new A.e("body-delete-"+n,t),new B.c81(x,o),e,e,e,A.k(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aF(200,e,new A.by(e,e,e,e,C.B,new A.H(C.f6,A.y(m,C.l,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.o,A.a5(C.x,r,C.y,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghf(),e,e,e,e,e,x.w,e,e,e),C.K,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.j(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.v)(v),++j)x.push(new A.H(C.bB,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.H(C.bB,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.v)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.TM(g.c,160,e),A.c(B.a42(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.y,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.F,A.aR(new A.H(C.L,A.y(x,C.l,e,C.d,C.e,0,C.f),e),e,e,e,D.c89,C.B,e)],d))}return A.y(a0,C.z,e,C.d,C.e,0,C.f)},
$S:2031}
B.c8_.prototype={
$0(){return this.a.a8S(this.b)},
$S:0}
B.c80.prototype={
$1(d){var x=this.a
return x.j(new B.c7Z(x,d,this.b))},
$S:16}
B.c7Z.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.P(0,w.c.a)},
$S:0}
B.c81.prototype={
$0(){return this.a.q8(this.b)},
$S:0}
B.dta.prototype={
$0(){return this.a},
$S:2032}
B.dtb.prototype={
$0(){return this.a.gjm().e?this.b:null},
$S:564}
B.dti.prototype={
$1(d){var x=this.a
return x.j(new B.dth(x,d,this.b))},
$S:2}
B.dth.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjm()
if(r.b){x=A.a2(q.gjm().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjm().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c2Z(x)},
$S:0}
B.dtj.prototype={
$1(d){var x=this.a
return x.j(new B.dtg(x,d,this.b))},
$S:2}
B.dtg.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjm()
if(r.b){x=A.a2(q.gjm().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjm().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c35(x)},
$S:0}
B.dtk.prototype={
$1(d){var x=this.a
return x.j(new B.dtf(x,d))},
$S:16}
B.dtf.prototype={
$0(){var x=this.a,w=x.gjm(),v=this.b===!0
return x.d=w.aVd(v,v&&null)},
$S:0}
B.dtl.prototype={
$1(d){var x=this.a
return x.j(new B.dte(x,d))},
$S:2}
B.dte.prototype={
$0(){var x=this.a
return x.d=x.gjm().aV8(this.b)},
$S:0}
B.dtm.prototype={
$1(d){var x=this.a
return x.j(new B.dtd(x,d))},
$S:2}
B.dtd.prototype={
$0(){var x=this.a
return x.d=x.gjm().c31(this.b)},
$S:0}
B.dtn.prototype={
$1(d){var x=this.a
return x.j(new B.dtc(x,d))},
$S:50}
B.dtc.prototype={
$0(){var x=this.a
return x.d=x.gjm().c3I(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.avU.prototype,"gao6","a70",4)
var u
w(u=B.avd.prototype,"gCz","hG",1)
x(u,"gbgB","a0B",5)
v(u,"gbgf",0,0,null,["$1$photo","$0"],["Aa","bgg"],6,0,0)
w(u,"gbKI","ov",0)
w(u,"gbfN","a0y",0)
x(u=B.apa.prototype,"gbZK","W3",7)
w(u,"gbgd","bge",1)
w(u,"gW4","mE",0)
w(B.apc.prototype,"gCz","hG",1)
w(B.ajc.prototype,"gCz","hG",1)
w(B.aja.prototype,"gW4","mE",0)
w(u=B.ak5.prototype,"gCz","hG",1)
w(u,"gbZL","CA",0)
w(u=B.atv.prototype,"gW4","mE",0)
w(u,"gbq0","Qr",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Zl,B.A0])
w(B.Ld,A.iz)
x(A.C,[B.KE,B.avc,B.L_,B.apb,B.TM,B.ajb,B.KL,B.ak4,B.atu])
x(A.E,[B.avU,B.avd,B.apa,B.apc,B.aVW,B.ajc,B.aja,B.ak5,B.atv])
x(A.db,[B.dOp,B.dOs,B.dOu,B.dOr,B.dOq,B.dIP,B.dIL,B.dIM,B.dIJ,B.dIK,B.dIV,B.dIW,B.dIQ,B.crd,B.cTv,B.cTu,B.cTw,B.cTx,B.cTB,B.cTE,B.cTA,B.cTz,B.cTG,B.cTy,B.cTH,B.cTJ,B.cTL,B.cTM,B.bW1,B.bW5,B.bW2,B.bVU,B.bVV,B.bVX,B.bVW,B.bW_,B.c7V,B.c7W,B.c7X,B.c7Y,B.c7S,B.c7T,B.c87,B.c86,B.c8a,B.c85,B.c84,B.c83,B.c82,B.c8_,B.c7Z,B.c81,B.dta,B.dtb,B.dth,B.dtg,B.dtf,B.dte,B.dtd,B.dtc])
x(A.cX,[B.dOt,B.dII,B.dIN,B.dIO,B.dIH,B.dIR,B.dIS,B.dIT,B.crc,B.cTI,B.cTD,B.cTF,B.cTN,B.cTK,B.db1,B.bW4,B.bW3,B.bVY,B.bVZ,B.c7U,B.c88,B.c89,B.c8b,B.c8c,B.c8d,B.c8e,B.c80,B.dti,B.dtj,B.dtk,B.dtl,B.dtm,B.dtn])
x(A.e5,[B.dIX,B.dIU,B.cTC,B.cTO,B.db2,B.bW6,B.c8f])
x(A.O,[B.aPd,B.b2a])})()
A.cM(b.typeUniverse,JSON.parse('{"avc":{"C":[],"r":[]},"L_":{"C":[],"r":[]},"apb":{"C":[],"r":[]},"TM":{"C":[],"r":[]},"ajb":{"C":[],"r":[]},"KL":{"C":[],"r":[]},"ak4":{"C":[],"r":[]},"atu":{"C":[],"r":[]},"KE":{"C":[],"r":[]},"avU":{"E":["KE"]},"avd":{"E":["avc"]},"aPd":{"O":[],"r":[]},"b2a":{"O":[],"r":[]},"apa":{"E":["L_"]},"apc":{"E":["apb"]},"aVW":{"E":["TM"]},"ajc":{"E":["ajb"]},"aja":{"E":["KL"]},"ak5":{"E":["ak4"]},"atv":{"E":["atu"]}}'))
var y=(function rtii(){var x=A.S
return{T:x("q3"),f:x("jJ"),r:x("au<i>"),c:x("au<F>"),W:x("z<wD>"),I:x("z<au<i>>"),t:x("z<au<F>>"),n:x("z<A0>"),s:x("z<i>"),p:x("z<r>"),G:x("A0"),z:x("ts"),w:x("ho"),K:x("R"),k:x("ee<u<q3>>"),V:x("ee<u<wD>>"),P:x("ee<u<ts>>"),l:x("ee<u<Bc>>"),m:x("ee<Fi>"),v:x("U<i>"),N:x("i"),O:x("e<i>"),o:x("aiU"),y:x("D"),A:x("@"),S:x("F"),X:x("R?"),E:x("Zl?"),U:x("+(jw,i,Zl)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.anL=new A.b_(0,1/0,0,820)
D.axW=new A.az(0,0,12,0)
D.aDS=new A.V(61818,"MaterialIcons",!1)
D.EL=new A.V(63165,"MaterialIcons",!1)
D.aFJ=new A.V(983193,"MaterialIcons",!1)
D.aGt=new A.V(984725,"MaterialIcons",!1)
D.aDu=new A.V(61352,"MaterialIcons",!1)
D.aHj=new A.aI(D.aDu,null,null,null,null)
D.aFb=new A.V(63160,"MaterialIcons",!1)
D.aHs=new A.aI(D.aFb,null,null,null,null)
D.aHJ=new A.aI(D.EL,null,null,null,null)
D.aGa=new A.V(983659,"MaterialIcons",!1)
D.aIj=new A.aI(D.aGa,null,null,null,null)
D.aKt=new A.bX(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aOK=x([200,500],A.S("z<F>"))
D.aEB=new A.V(62541,"MaterialIcons",!1)
D.Kz=new B.Ld("Bug\xfcn",D.aEB,0,"today")
D.cEx=new B.Ld("\xd6\u011f\xfcnler",C.ht,1,"meals")
D.cEv=new B.Ld("Hareket",D.EL,2,"activity")
D.cEu=new B.Ld("V\xfccut foto\u011fraflar\u0131",C.Ex,3,"body")
D.cEw=new B.Ld("Ayarlar",C.x3,4,"settings")
D.aYB=x([D.Kz,D.cEx,D.cEv,D.cEu,D.cEw],A.S("z<Ld>"))
D.b14=x([],y.W)
D.b15=x([],A.S("z<HG>"))
D.b6d=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bUd=new A.e("activity-editor",y.O)
D.bUW=new A.e("act-intensity",y.O)
D.bWK=new A.e("activity-add",y.O)
D.bWU=new A.e("wellness-add-activity",y.O)
D.bZe=new A.e("meal-photo-continue",y.O)
D.c06=new A.e("body-consent-save",y.O)
D.c1Z=new A.e("meal-type",y.O)
D.c2U=new A.e("body-upload",y.O)
D.c3D=new A.e("wellness-prev-day",y.O)
D.c56=new A.e("pref-weight",y.O)
D.c5L=new A.e("wellness-error",y.O)
D.c6H=new A.e("meal-note",y.O)
D.c6J=new A.e("act-duration",y.O)
D.c6O=new A.e("body-consent",y.O)
D.c6Y=new A.e("meal-manual-add",y.O)
D.c78=new A.e("wellness-delete-all",y.O)
D.c83=new A.e("pref-retention",y.O)
D.c89=new A.e("body-compare-result",y.O)
D.c8d=new A.e("wellness-day",y.O)
D.c8I=new A.e("meal-manual",y.O)
D.c9h=new A.e("act-steps",y.O)
D.cbe=new A.e("meal-editor",y.O)
D.cct=new A.e("wellness-allergen-warnings",y.O)
D.cdJ=new A.e("wellness-view",y.O)
D.cdK=new A.e("wellness-week",y.O)
D.ceV=new A.e("act-save",y.O)
D.cg9=new A.e("wellness-add-meal",y.O)
D.chM=new A.e("wellness-photo-meal",y.O)
D.ck_=new A.e("pref-body-consent",y.O)
D.clJ=new A.e("meal-save",y.O)
D.cpy=new A.e("act-kind",y.O)
D.cqa=new A.e("meal-food-search",y.O)
D.cr0=new A.e("meal-preview",y.O)
D.crI=new A.e("body-gate",y.O)
D.csw=new A.e("meal-photo-result",y.O)
D.csS=new A.e("pref-photo-consent",y.O)
D.ctL=new A.e("body-adult",y.O)
D.cuP=new A.e("act-distance",y.O)
D.cuX=new A.e("photo-consent-grant",y.O)
D.cvr=new A.e("pref-water",y.O)
D.cvz=new A.e("body-compare",y.O)
D.cwp=new A.e("pref-save",y.O)
D.cx1=new A.e("meal-manual-name",y.O)
D.cy9=new A.e("pref-adult",y.O)
D.cAw=new A.e("wellness-next-day",y.O)
D.cB8=new B.ajb(null)})()};
(a=>{a["Jg5vchAyxb2bGyMMP7+UF/Z/a9c="]=a.current})($__dart_deferred_initializers__);