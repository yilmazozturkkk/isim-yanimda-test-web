((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,E,G,H,I,K,L,M,N,B={
eKq(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Z6(a2,a1,0,0,0)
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
return new B.Z6(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
PI(d){return B.eKr(d)},
eKr(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$PI=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.euX(d,null),$async$PI)
case 8:x=7
return A.h(f.iQ(),$async$PI)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pW(r))
x=10
return A.h(B.euX(d,p),$async$PI)
case 10:x=9
return A.h(f.iQ(),$async$PI)
case 9:o=f
x=11
return A.h(o.b.qL(C.Fi),$async$PI)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eKq(J.ut(C.cM.gcZ(n)),m,l,q,r)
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
return A.p($async$PI,w)},
Z6:function Z6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
evo(){var x=null,w=y.N
return A.j(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
eta(){var x=null,w=y.N
return A.j(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
et9(){var x=y.N
return A.j(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eYX(){var x=y.N
return A.j(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eZg(){var x=y.N
return A.j(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eZh(){var x=y.N
return A.j(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
f1m(){var x=y.N
return A.j(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
mn(d){var x,w,v,u=C.h.p(C.i.a9(d)),t=new A.e0("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b4M(d,e){return C.i.a9(d)===C.i.a9(e)?B.mn(d)+" kcal":B.mn(d)+"\u2013"+B.mn(e)+" kcal"},
eJb(d,e,f,g){return new B.zV(null,null,null,g,d,f,e)},
zV:function zV(d,e,f,g,h,i,j){var _=this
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
if(d instanceof A.aq){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.aV){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.X){w=d.a
x=w
break A}}return x},
a3N(d){var x=null
return""+A.ag(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.aa(d)-1]},
erD(d){return C.b.S(C.h.p(A.bY(d)),2,"0")+":"+C.b.S(C.h.p(A.cx(d)),2,"0")},
axR(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$axR=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.BG("image/png,image/jpeg,image/webp"),$async$axR)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!N.IC.l(0,u)){u=A.l(d).e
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
return A.h(B.PI(t),$async$axR)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.l(d).e
u===$&&A.d()
A.ac(d,A.k(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.ba(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$axR,w)},
ePs(){return new B.Kx(null)},
L7:function L7(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Kx:function Kx(d){this.a=d},
avx:function avx(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dMz:function dMz(d,e){this.a=d
this.b=e},
dMD:function dMD(d,e){this.a=d
this.b=e},
dMC:function dMC(d,e){this.a=d
this.b=e},
dME:function dME(d){this.a=d},
dMB:function dMB(d){this.a=d},
dMA:function dMA(d,e){this.a=d
this.b=e},
auR:function auR(d,e,f){this.c=d
this.d=e
this.a=f},
auS:function auS(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dH9:function dH9(d,e){this.a=d
this.b=e},
dH2:function dH2(d,e){this.a=d
this.b=e},
dH7:function dH7(){},
dH5:function dH5(d){this.a=d},
dH6:function dH6(d){this.a=d},
dH8:function dH8(d,e){this.a=d
this.b=e},
dH3:function dH3(d){this.a=d},
dH4:function dH4(d){this.a=d},
dH1:function dH1(d){this.a=d},
dHf:function dHf(d){this.a=d},
dHg:function dHg(d){this.a=d},
dHh:function dHh(d,e){this.a=d
this.b=e},
dHb:function dHb(d){this.a=d},
dHc:function dHc(d){this.a=d},
dHd:function dHd(){},
dHe:function dHe(d){this.a=d},
dHa:function dHa(d,e,f){this.a=d
this.b=e
this.c=f},
aOQ:function aOQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cqj:function cqj(d,e){this.a=d
this.b=e},
cqk:function cqk(d,e){this.a=d
this.b=e},
b1H:function b1H(d,e){this.c=d
this.a=e},
KU:function KU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aoS:function aoS(d,e,f,g,h,i,j,k){var _=this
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
cSx:function cSx(d){this.a=d},
cSk:function cSk(d,e){this.a=d
this.b=e},
cSj:function cSj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cSl:function cSl(d){this.a=d},
cSm:function cSm(d){this.a=d},
cSr:function cSr(){},
cSs:function cSs(d){this.a=d},
cSq:function cSq(d,e){this.a=d
this.b=e},
cSt:function cSt(d,e){this.a=d
this.b=e},
cSp:function cSp(d,e){this.a=d
this.b=e},
cSu:function cSu(d,e){this.a=d
this.b=e},
cSo:function cSo(d,e){this.a=d
this.b=e},
cSv:function cSv(d,e){this.a=d
this.b=e},
cSn:function cSn(d,e){this.a=d
this.b=e},
cSw:function cSw(d){this.a=d},
aoT:function aoT(d){this.a=d},
aoU:function aoU(){this.c=this.a=this.d=null},
cSy:function cSy(d,e){this.a=d
this.b=e},
cSD:function cSD(d,e){this.a=d
this.b=e},
cSC:function cSC(d,e,f){this.a=d
this.b=e
this.c=f},
cSA:function cSA(d,e,f){this.a=d
this.b=e
this.c=f},
cSz:function cSz(d){this.a=d},
cSB:function cSB(d,e){this.a=d
this.b=e},
TB:function TB(d,e,f){this.c=d
this.d=e
this.a=f},
aVv:function aVv(){this.c=this.a=this.d=null},
d9Q:function d9Q(d,e){this.a=d
this.b=e},
d9P:function d9P(){},
aiV:function aiV(d){this.a=d},
aiW:function aiW(){this.c=this.a=this.d=null},
bVk:function bVk(d,e){this.a=d
this.b=e},
bVo:function bVo(d,e){this.a=d
this.b=e},
bVn:function bVn(){},
bVp:function bVp(d){this.a=d},
bVm:function bVm(d,e){this.a=d
this.b=e},
bVl:function bVl(d,e,f){this.a=d
this.b=e
this.c=f},
KE:function KE(d,e){this.c=d
this.a=e},
aiU:function aiU(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bVc:function bVc(d){this.a=d},
bVd:function bVd(d){this.a=d},
bVg:function bVg(d){this.a=d},
bVf:function bVf(d,e){this.a=d
this.b=e},
bVh:function bVh(d){this.a=d},
bVe:function bVe(d,e){this.a=d
this.b=e},
bVi:function bVi(d){this.a=d},
ajO:function ajO(d,e,f){this.c=d
this.d=e
this.a=f},
ajP:function ajP(d,e){var _=this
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
c7d:function c7d(d){this.a=d},
c7e:function c7e(d){this.a=d},
c7f:function c7f(d){this.a=d},
c7g:function c7g(d){this.a=d},
c7a:function c7a(d,e,f){this.a=d
this.b=e
this.c=f},
c7b:function c7b(d,e){this.a=d
this.b=e},
c7c:function c7c(d,e){this.a=d
this.b=e},
c7r:function c7r(d){this.a=d},
c7q:function c7q(d,e){this.a=d
this.b=e},
c7s:function c7s(d){this.a=d},
c7p:function c7p(d,e){this.a=d
this.b=e},
c7t:function c7t(d){this.a=d},
c7u:function c7u(d){this.a=d},
c7o:function c7o(d,e){this.a=d
this.b=e},
c7v:function c7v(d){this.a=d},
c7n:function c7n(d,e){this.a=d
this.b=e},
c7w:function c7w(d){this.a=d},
c7m:function c7m(d,e){this.a=d
this.b=e},
c7x:function c7x(d){this.a=d},
c7l:function c7l(d,e){this.a=d
this.b=e},
c7y:function c7y(d,e){this.a=d
this.b=e},
c7i:function c7i(d,e){this.a=d
this.b=e},
c7j:function c7j(d,e){this.a=d
this.b=e},
c7h:function c7h(d,e,f){this.a=d
this.b=e
this.c=f},
c7k:function c7k(d,e){this.a=d
this.b=e},
at9:function at9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ata:function ata(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
drA:function drA(d){this.a=d},
drB:function drB(d,e){this.a=d
this.b=e},
drI:function drI(d,e){this.a=d
this.b=e},
drH:function drH(d,e,f){this.a=d
this.b=e
this.c=f},
drJ:function drJ(d,e){this.a=d
this.b=e},
drG:function drG(d,e,f){this.a=d
this.b=e
this.c=f},
drK:function drK(d){this.a=d},
drF:function drF(d,e){this.a=d
this.b=e},
drL:function drL(d){this.a=d},
drE:function drE(d,e){this.a=d
this.b=e},
drM:function drM(d){this.a=d},
drD:function drD(d,e){this.a=d
this.b=e},
drN:function drN(d){this.a=d},
drC:function drC(d,e){this.a=d
this.b=e},
euX(d,e){return A.G8(d,!0,null,e)},
mh(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.ark:x}},D
J=c[1]
A=c[0]
C=c[2]
F=c[127]
E=c[155]
G=c[190]
H=c[135]
I=c[200]
K=c[177]
L=c[293]
M=c[163]
N=c[224]
B=a.updateHolder(c[14],B)
D=c[292]
B.Z6.prototype={
aL(){var x=this
return A.j(["width",x.a,"height",x.b,"brightness",A.G7(C.i.ai(x.c,1)),"contrast",A.G7(C.i.ai(x.d,1)),"sharpness",A.G7(C.i.ai(x.e,1))],y.N,y.K)}}
B.zV.prototype={
aL(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.j(["food_id",w,"grams",t,"source","food_db"],v,u):A.j(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gad0(){var x,w,v=this,u=v.a
if(u!=null)return u.atw(v.e)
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
B(){return new B.avx(D.Ks)}}
B.avx.prototype={
T(){var x=this
x.a3()
if(x.e==null&&x.f==null)x.S0()},
S0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$S0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.mh(o)
x=3
return A.h(t.b0_(),$async$S0)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dMz(u,s))
x=!u.r&&s instanceof A.H?4:5
break
case 4:u.r=!0
x=6
return A.h(t.b0k(),$async$S0)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.H){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ac(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.j(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$S0,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aY5[x]
n.push(A.cI(A.aL(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dMD(v,w),v.d===w,!1,u))}q=A.b([new A.bl(I.wD,q,u,new A.e("wellness-limits",r)),C.w,new A.v_(n,p.a,C.B,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bl(C.N,p,u,D.c4X))
else if(s==null){r=A.l(d).e
r===$&&A.d()
q.push(A.c(A.k(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.auR(s,v.ganu(),u)
break
case 1:n=new B.aoT(u)
break
case 2:n=D.cA0
break
case 3:n=new B.ajO(s,v.ganu(),u)
break
case 4:n=new B.at9(s,v.ganu(),new B.dME(v),u)
break
default:n=u}q.push(new A.eK(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.A,D.ccS,C.d,C.e,0,C.f)},
a6t(d){return this.bRe(d)},
bRe(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a6t=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.mh(r).ax8(d),$async$a6t)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pP(t)
if(s!=null){r=u.c
r.toString
A.ac(r,s)
v=!1
x=1
break}u.j(new B.dMA(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a6t,w)}}
B.auR.prototype={
B(){var x=new A.aw(Date.now(),0,!1)
return new B.auS(A.bb(A.ad(x),A.aa(x),A.ag(x),0,0,0,0))},
Yo(d){return this.d.$1(d)}}
B.auS.prototype={
T(){this.a3()
if(this.e==null)this.hG()},
hG(){var x=this.c
x.toString
this.j(new B.dH9(this,B.mh(x)))},
gaEE(){var x=new A.aw(Date.now(),0,!1),w=this.d,v=new A.aw(Date.now(),0,!1)
if(w.A(0,A.bb(A.ad(v),A.aa(v),A.ag(v),0,0,0,0)))w=x
else{w=this.d
w=A.bb(A.ad(w),A.aa(w),A.ag(w),12,0,0,0)}return w},
a09(d){return this.bfM(d)},
bfM(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a09=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.mh(r).aRr(d),$async$a09)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pP(t)
A.ac(r,s==null?""+d+" ml su eklendi.":s)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$a09,w)},
A5(d){return this.bfs(d)},
bfr(){return this.A5(null)},
bfs(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$A5=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.mh(t)
t=v.c
t.toString
x=5
return A.h(A.bI(!0,new B.dH2(v,d),t,y.y),$async$A5)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hG()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.X1(d.e),$async$A5)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$A5,w)},
ot(){return this.bJr()},
bJr(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ot=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eI(null,null,!0,null,new B.dH7(),t,null,!0,!0,y.y),$async$ot)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aUo(!0)
x=6
return A.h(u.a.Yo(i),$async$ot)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.axR(t),$async$ot)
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
return A.h(o.o5("meal",r,q),$async$ot)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.H)){j=B.pP(n)
A.ac(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.b0D(t,p),$async$ot)
case 9:m=e
l=!(m instanceof A.H)
x=l?10:11
break
case 10:x=12
return A.h(o.X1(t),$async$ot)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pP(m)
A.ac(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eI(null,null,!0,null,new B.dH8(j,k),t,null,!0,!0,y.y),$async$ot)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.A5(k),$async$ot)
case 17:x=14
break
case 15:x=18
return A.h(o.X1(k.e),$async$ot)
case 18:j=u.c
if(j!=null){t=A.l(j).e
t===$&&A.d()
A.ac(j,A.k(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$ot,w)},
a06(){var x=0,w=A.q(y.H),v=this,u
var $async$a06=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bI(!0,new B.dH1(v),u,y.y),$async$a06)
case 2:if(e===!0&&v.c!=null)v.hG()
return A.o(null,w)}})
return A.p($async$a06,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.l(d).e
o===$&&A.d()
o=A.aW(q,q,K.ob,q,q,D.c2Q,new B.dHf(r),q,q,q,A.k(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aw(Date.now(),0,!1)
w=x.A(0,A.bb(A.ad(w),A.aa(w),A.ag(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.j(["x",B.a3N(x)],y.N,y.X)):B.a3N(x)
x=A.c(x,D.c7o,q,q,q,q,p.ok.w,q,q,q)
w=A.l(d).e
w===$&&A.d()
w=A.k(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aw(Date.now(),0,!1)
t=y.p
w=A.af(A.b([o,new A.eJ(1,C.b6,x,q),A.aW(q,q,C.bY,q,q,D.czo,v.A(0,A.bb(A.ad(u),A.aa(u),A.ag(u),0,0,0,0))?q:new B.dHg(r),q,q,q,w,q)],t),C.v,q,C.d,C.e,0,q)
x=A.l(d).e
x===$&&A.d()
x=A.cv(C.aK,D.cfh,A.c(A.k(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbfq(),q)
o=A.l(d).e
o===$&&A.d()
o=A.bX(C.x4,D.cgS,A.c(A.k(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbJq(),q)
s=A.l(d).e
s===$&&A.d()
return A.y(A.b([w,C.o,A.a5(C.x,A.b([x,o,A.bX(D.aH0,D.bWd,A.c(A.k(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbeZ(),q)],t),C.y,q,8,8),C.G,new A.ed(r.e,new B.dHh(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCt(),q,y.m)],t),C.A,q,C.d,C.e,0,C.f)}}
B.aOQ.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cqj(A.bc(d,C.b3,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b4M(m.c,m.d)
n=o.$5("energy",D.aDq,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.j(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.a9(m.e)
x=C.i.a9(m.f)
w=C.i.a9(m.r)
v=C.i.a9(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aFh,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.mn(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.j(["x",B.mn(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aOi[u]
s=""+t
x.push(A.jT(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cqk(this,t),r,r))}l=o.$6$action("water",D.aG2,"Su",v+" ml",l,new A.G(C.ae,A.a5(C.x,x,C.y,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b4M(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.j(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.j(["x",B.mn(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.EE,"Hareket",x,w),o.$5("variety",C.Qo,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.j(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.y,r,12,12)}}
B.b1H.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a3(x).i("cQ<1>"),x=new A.cQ(x,w),x=new A.aD(x,x.gH(0),w.i("aD<ak.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ak.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a3N(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.j(["meals",p,"x",C.i.a9(o)===C.i.a9(n)?B.mn(o)+" kcal":B.mn(o)+"\u2013"+B.mn(n)+" kcal"],v,u))}k.push(A.aJ(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.D(A.b([p,A.a("{x} ml su",A.j(["x",B.mn(r.z)],v,u)),A.a("{activityMin} dk hareket",A.j(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aR(A.y(k,C.v,m,C.d,C.e,0,C.f),m,m,m,D.ccT,C.B,m)}}
B.KU.prototype={
B(){var x=$.I()
return new B.aoS(new A.M(C.z,x),new A.M(C.z,x),new A.M(C.z,x),new A.M(C.z,x),new A.M(C.z,x),new A.M(C.z,x),A.b([],y.n),D.b0A)}}
B.aoS.prototype={
gapL(){var x,w,v=this.y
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
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.zV(m,r,o<=0?C.yB:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zV(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aS.id$.push(new B.cSx(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.F$=$.I()
u.E$=0}t.N()},
VD(d){return this.bsO(d)},
bsO(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$VD=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.mh(s).aWW(d),$async$VD)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cSk(u,t))
case 1:return A.o(v,w)}})
return A.p($async$VD,w)},
bfp(){var x,w,v,u=this,t=u.r.a.a,s=A.cE(A.ap(t,",","."))
t=u.w.a.a
x=A.cE(A.ap(t,",","."))
t=u.x.a.a
w=A.cE(A.ap(t,",","."))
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
return}u.j(new B.cSj(u,s,x,w))},
mD(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mD=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.l(j).e
t===$&&A.d()
A.ac(j,A.k(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cSl(u))
t=u.c
t.toString
t=B.mh(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gapL()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.ax2(n?null:o.a,s,p,j,r,q,m),$async$mD)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cSm(u))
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
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cA(d,C.yB,new B.cSr()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.bA,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.w)
x=g.gapL()
w=A.l(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.evo(),u=new A.al(u,A.J(u).i("al<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.au(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.E,f,t))}u=y.N
v=A.bE(w,x,!0,v,D.c1c,new B.cSs(g),u)
x=A.l(a4).e
x===$&&A.d()
x=A.b([v,C.w,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aL(C.fM,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cp9,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbYg(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.ae,new A.bl(C.N,w,f,f),f))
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
k=q.atw(m).a
m=q.atw(m).b
m=C.i.a9(k)===C.i.a9(m)?B.mn(k)+" kcal":B.mn(k)+"\u2013"+B.mn(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.e0t(),A.a3(k).i("a9<1,i>")).D(0,", ")
w.push(A.aJ(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cSt(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,L.Ru,f))}x.push(new A.aE(f,180,A.bu(w,f,f,f,f,f,!1,!1),f))
x.push(C.bK)
w=A.l(a4).e
w===$&&A.d()
x.push(A.c(A.k(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.l(a4).e
w===$&&A.d()
x.push(new A.G(new A.aA(0,8,0,8),A.c(A.k(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dC(d,0,y.G),v=J.N(w.a),w=w.b,t=new A.dq(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aI(A.c9())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gad0().a
m=i.gad0().b
n=C.i.a9(n)===C.i.a9(m)?B.mn(n)+" kcal":B.mn(n)+"\u2013"+B.mn(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eT(f,!1,f,D.aK1,f,!1,f,C.h.p(C.i.a9(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a6,f,1,f,!1,new B.cSu(p,g),f,f,f,f,f,C.p,C.q,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.ct():k).e
k===$&&A.d()
x.push(new A.G(C.ae,A.af(A.b([new A.dQ(1,C.az,n,f),new A.aE(90,f,m,f),A.aW(f,f,C.bS,f,f,new A.e("meal-item-remove-"+l,r),new B.cSv(p,g),f,f,f,A.k(k,"wellness.kaldir",f),f)],a3),C.v,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.w)
w=A.l(a4).e
w===$&&A.d()
w=A.c(A.k(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.l(a4).e
t===$&&A.d()
t=A.b([new A.aE(200,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cvW,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.ba("grams",g.r,"gram"),new A.ba("min",g.w,"en az kcal"),new A.ba("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aE(110,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),o.b,f,f,f,f,f,2,new A.bV(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f))}r=A.l(a4).e
r===$&&A.d()
t.push(A.a4(A.c(A.k(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c69,f,f,g.gbfo(),f,f))
x.push(A.hN(A.b([v,A.a5(C.x,t,C.y,f,8,8)],a3),f,f,f,!1,D.c7T,f,!1,f,f,f,C.B,w))
w=A.l(a4).e
w===$&&A.d()
x.push(A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c5T,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f))
a1.push(A.at(A.bu(x,f,f,f,f,f,!1,!1),1))
a1.push(C.o)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.j(["x",B.b4M(a0.a,a0.b)],u,y.X)),D.cq_,f,f,f,f,a2,f,f,f))
a1.push(C.o)
a2=A.l(a4).e
a2===$&&A.d()
a2=A.a4(A.c(A.k(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cSw(a4),f,f)
d=g.at
x=d?f:g.gVE()
a1.push(A.af(A.b([a2,C.ac,A.ay(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.t,f,f,D.ckL,f,f,f,x,f,f)],a3),C.v,f,C.dw,C.e,0,f))
return A.wQ(f,f,new A.bQ(D.anr,new A.G(C.r,A.y(a1,C.A,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.cao,C.fX,f,f,f)}}
B.aoT.prototype={
B(){return new B.aoU()}}
B.aoU.prototype={
T(){this.a3()
if(this.d==null)this.hG()},
hG(){this.j(new B.cSy(this,new A.aw(Date.now(),0,!1)))},
q5(d){return this.boW(d)},
boW(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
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
return A.h(A.cY(p,null,"meal-delete-confirm",A.k(r,"wellness.sil",null),!1,s,t),$async$q5)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.mh(p).aVs(d),$async$q5)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pP(q)
A.ac(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q5,w)},
n(d){var x=A.x(d)
return new A.ed(this.d,new B.cSD(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCt(),null,y.P)}}
B.TB.prototype={
B(){return new B.aVv()}}
B.aVv.prototype={
T(){var x,w=this
w.a3()
if(w.d==null){x=w.c
x.toString
w.d=B.mh(x).b_O(w.a.c)}},
n(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.o5(w,new A.aE(v,v*1.25,A.bT(new B.d9Q(this,x.ax),this.d,y.v),null),C.aJ)}}
B.aiV.prototype={
B(){return new B.aiW()}}
B.aiW.prototype={
T(){this.a3()
if(this.d==null)this.hG()},
hG(){this.j(new B.bVk(this,new A.aw(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.l(d).e
r===$&&A.d()
r=A.cv(C.aK,D.bW3,A.c(A.k(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bVo(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.l(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a5(C.x,A.b([r,A.kA(A.cw(!1,A.c(A.k(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.a9,t,8,8),C.o,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.w,new A.ed(u.d,new B.bVp(u),t,u.gCt(),t,y.k)],v),C.A,t,C.d,C.e,0,C.f)}}
B.KE.prototype={
B(){var x=$.I()
return new B.aiU(new A.M(new A.ah("30",C.D,C.C),x),new A.M(C.z,x),new A.M(C.z,x))}}
B.aiU.prototype={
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
break}u.j(new B.bVc(u))
t=u.c
t.toString
t=B.mh(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.awU(A.cE(A.ap(p,",",".")),m,q,r,s,l),$async$mD)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bVd(u))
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
for(t=B.eta(),t=new A.al(t,A.J(t).i("al<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.au(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}t=y.N
u=A.bE(w,x,!0,u,D.coy,new B.bVg(p),t)
x=p.e
w=A.l(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.et9(),q=new A.al(q,A.J(q).i("al<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.au(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}x=A.bE(w,x,!0,v,D.bUg,new B.bVh(p),t)
w=A.l(d).e
w===$&&A.d()
w=A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c5V,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
v=A.l(d).e
v===$&&A.d()
v=A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.ctM,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
t=A.l(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.a_(o,C.k,!1,o,!0,C.n,o,A.a0(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c8s,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)],s),C.v,o,C.d,C.H,12,C.f)
v=A.l(d).e
v===$&&A.d()
v=A.a4(A.c(A.k(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bVi(d),o,o)
x=p.x?o:p.gVE()
w=A.l(d).e
w===$&&A.d()
return A.bK(A.b([v,A.ay(!1,A.c(A.k(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.t,o,o,D.ce2,o,o,o,x,o,o)],s),new A.aE(420,o,t,o),o,D.bTy,!0,n)}}
B.ajO.prototype={
B(){return new B.ajP(A.aM(y.N),D.b0z)},
Yo(d){return this.d.$1(d)}}
B.ajP.prototype={
gaQP(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a3()
if(x.d==null&&x.gaQP())x.hG()},
hG(){return this.j(new B.c7d(this))},
Cu(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Cu=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.axR(j),$async$Cu)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c7e(u))
j=u.c
j.toString
p=B.mh(j)
x=4
return A.h(p.o5("body",s,r),$async$Cu)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.H)){u.j(new B.c7f(u))
j=u.c
j.toString
n=B.pP(o)
A.ac(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aRe(u.x,u.y,u.z,j,m,q,new A.aw(n,0,!1)),$async$Cu)
case 5:l=e
n=l instanceof A.H
x=!n?6:7
break
case 6:x=8
return A.h(p.X1(j),$async$Cu)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c7g(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b3(k)
A.ac(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.j(["x",n.D(k," ")],y.N,y.X)))}else{j.toString
n=B.pP(l)
A.ac(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hG()
case 1:return A.o(v,w)}})
return A.p($async$Cu,w)},
a8k(d){return this.bmi(d)},
bmi(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a8k=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.N(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.mh(t).aTT(p[1].a,p[0].a),$async$a8k)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.H){s.a=q.a
u.j(new B.c7a(s,u,p))}else{p=B.pP(q)
A.ac(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a8k,w)},
q5(d){return this.boT(d)},
boT(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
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
return A.h(A.cY(p,null,"body-delete-confirm",A.k(r,"wellness.sil",null),!1,s,t),$async$q5)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.mh(p).aVq(d),$async$q5)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pP(q)
A.ac(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c7b(u,d))
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q5,w)},
a8l(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.al(f,A.J(f).i("al<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.au(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.E,u,w))}return new A.aE(190,u,A.bE(t,g,!0,s,new A.e(d,y.O),new B.c7c(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaQP()){x=A.a(l,m)
w=n.Q
v=A.l(d).e
v===$&&A.d()
v=A.c(A.k(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fg(C.B,m,m,D.csJ,new B.c7r(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c7s(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fg(C.B,m,m,D.c6_,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.j(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c7t(n):m
t=A.l(d).e
t===$&&A.d()
return A.y(A.b([new A.bl(C.r7,x,m,m),C.w,w,v,A.ay(!1,A.c(A.k(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.t,m,m,D.c_m,m,m,m,u,m,m)],y.p),C.m,D.cqH,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.l(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.k(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a8l("body-pose","Poz",B.eYX(),n.w,new B.c7u(n))
t=n.a8l("body-distance","Kamera mesafesi",B.eZg(),n.x,new B.c7v(n))
s=n.a8l("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eZh(),n.y,new B.c7w(n))
r=n.a8l("body-lighting",A.a("I\u015f\u0131k",m),B.f1m(),n.z,new B.c7x(n))
q=n.at
p=q?m:n.gbYh()
o=y.p
return A.y(A.b([new A.bl(C.r7,x,m,new A.e("body-limits",y.O)),C.w,w,C.J,v,C.o,A.a5(C.x,A.b([u,t,s,r,A.cv(D.aHS,D.c27,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a9Q,m,8,12),C.G,new A.ed(n.d,new B.c7y(n,k),m,n.gCt(),m,y.V)],o),C.A,m,C.d,C.e,0,C.f)}}
B.at9.prototype={
B(){return new B.ata()},
Yo(d){return this.d.$1(d)},
c9U(){return this.e.$0()}}
B.ata.prototype={
gjl(){var x=this.d
return x===$?this.d=this.a.c:x},
gapJ(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.M(new A.ah(x,C.D,C.C),$.I())}return w},
gapK(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ai(x,1)
if(x==null)x=""
w=$.I()
v.f!==$&&A.aC()
u=v.f=new A.M(new A.ah(x,C.D,C.C),w)}return u},
q(){var x=this.gapJ(),w=$.I()
x.F$=w
x.E$=0
x=this.gapK()
x.F$=w
x.E$=0
this.N()},
mD(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mD=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gapJ()
r=A.b7(C.b.t(s.a.a),null)
q=C.b.t(u.gapK().a.a)
p=A.cE(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ac(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjl().c2M(new B.drA(r),new B.drB(u,p))
x=3
return A.h(u.a.Yo(t),$async$mD)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.l(s).e
q===$&&A.d()
A.ac(s,A.k(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mD,w)},
Q9(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Q9=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.cY(o,null,"wellness-delete-all-confirm",A.k(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$Q9)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.mh(o).aVo(),$async$Q9)
case 4:q=e
if(u.c==null){x=1
break}p=B.pP(q)
o=u.c
o.toString
t=p==null
A.ac(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.c9U()
case 1:return A.o(v,w)}})
return A.p($async$Q9,w)},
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
t.push(A.en(f,new A.e("pref-allergen-"+p,r),o,new B.drI(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.y,f,6,6)
s=A.l(a0).e
s===$&&A.d()
s=A.c(A.k(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b5I[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.en(f,new A.e("pref-diet-"+m,r),l,new B.drJ(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.y,f,6,6)
o=g.gapJ()
l=A.l(a0).e
l===$&&A.d()
l=A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cuo,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)
o=g.gjl()
k=A.l(a0).e
k===$&&A.d()
o=A.b([d,v,C.o,t,C.G,s,C.o,r,C.G,new A.aE(320,f,l,f),C.G,A.fg(C.B,f,f,D.cx2,new B.drK(g),f,A.c(A.k(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjl().e){d=g.gapK()
v=A.l(a0).e
v===$&&A.d()
v=A.k(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.al,new A.aE(320,f,A.a_(f,C.k,!1,f,!0,C.n,f,A.a0(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c4i,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f),f))}d=g.gjl()
v=A.l(a0).e
v===$&&A.d()
v=A.c(A.k(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.l(a0).e
t===$&&A.d()
o.push(A.cR(C.B,f,D.crQ,new B.drL(g),A.c(A.k(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjl()
v=g.gjl().e?new B.drM(g):f
t=A.l(a0).e
t===$&&A.d()
t=A.c(A.k(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cR(C.B,f,D.cj4,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.o)
d=A.l(a0).e
d===$&&A.d()
d=A.c(A.k(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjl()
v=A.b([],y.t)
for(s=y.S,r=A.bR([30,90,180,365,g.gjl().w],s),r=A.ea(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.au(h,!0,A.c(A.a("{d} g\xfcn",A.j(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.E,f,j))}o.push(A.af(A.b([d,H.fo(f,!1,!1,v,D.c7e,new B.drN(g),t.w,s)],u),C.v,f,C.d,C.e,0,f))
o.push(C.G)
d=A.l(a0).e
d===$&&A.d()
o.push(A.ay(!1,A.c(A.k(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.t,f,f,D.cvk,f,f,f,g.gVE(),f,f))
o.push(C.bu)
o.push(C.bK)
d=A.l(a0).e
d===$&&A.d()
o.push(A.c(A.k(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.o)
x=A.vj(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.l(a0).e
w===$&&A.d()
o.push(A.bX(D.aGT,D.c6k,A.c(A.k(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbp0(),x))
return A.y(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","KU(v)","KE(v)","A<D>(B7)","A<~>(F)","A<~>({photo:Ie?})","A<~>(i)"])
B.dMz.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.H){w.e=x.a
w.f=null}else w.f=B.pP(x)},
$S:0}
B.dMD.prototype={
$1(d){var x=this.a
return x.j(new B.dMC(x,this.b))},
$S:2}
B.dMC.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dME.prototype={
$0(){var x=this.a
x.j(new B.dMB(x))},
$S:0}
B.dMB.prototype={
$0(){var x=this.a
x.e=C.a9O
x.d=D.Ks;++x.w},
$S:0}
B.dMA.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dH9.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.az_(w.d.ao(-5184e8),w.d)
x=w.d
w.f=v.b33(x,x.ao(864e8))},
$S:0}
B.dH2.prototype={
$1(d){return new B.KU(this.a.gaEE(),null,this.b,null)},
$S:z+2}
B.dH7.prototype={
$1(d){var x,w,v,u=null,t=A.l(d).e
t===$&&A.d()
t=A.c(A.k(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.l(d).e
w===$&&A.d()
w=A.a4(A.c(A.k(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dH5(d),u,u)
v=A.l(d).e
v===$&&A.d()
return A.bK(A.b([w,A.ay(!1,A.c(A.k(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.t,u,u,D.ctU,u,u,u,new B.dH6(d),u,u)],y.p),new A.aE(520,u,x,u),u,u,!0,t)},
$S:41}
B.dH5.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dH6.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dH8.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.l(d).e
q===$&&A.d()
q=A.c(A.k(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.o5(A.bh(12),A.bll(x.b,r,C.d9,!1,180,r,r),C.aJ),C.w,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.G(C.bE,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.o)
w=x.a
t=C.i.a9(w.c)
w=C.i.ai(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.j(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cu(A.y(u,C.m,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.a0)
x=A.l(d).e
x===$&&A.d()
x=A.a4(A.c(A.k(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dH3(d),r,r)
w=A.l(d).e
w===$&&A.d()
return A.bK(A.b([x,A.ay(!1,A.c(A.k(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.t,r,r,D.bYx,r,r,r,new B.dH4(d),r,r)],v),u,r,D.crt,!1,q)},
$S:41}
B.dH3.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dH4.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dH1.prototype={
$1(d){return new B.KE(this.a.gaEE(),null)},
$S:z+3}
B.dHf.prototype={
$0(){var x=this.a
x.d=x.d.ao(-864e8)
x.hG()},
$S:0}
B.dHg.prototype={
$0(){var x=this.a
x.d=x.d.ao(864e8)
x.hG()},
$S:0}
B.dHh.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a8f(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaK(u),s=this.a,r=y.p,q=A.b([new B.aOQ(t,s.a.c.c,s.gbfL(),v)],r),p=e.b
if(C.c.a7(p,new B.dHb(s))){x=A.a3(p)
w=x.i("f_<1,i>")
C.c.v(q,A.b([C.w,new A.bl(M.id,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.j(["x",A.e7(new A.f_(new A.a7(p,new B.dHc(s),x.i("a7<1>")),new B.dHd(),w),w.i("ae.E")).D(0,", ")],y.N,y.X)),v,D.cbD)],r))}q.push(C.w)
q.push(new A.ed(s.f,new B.dHe(s),v,v,v,y.l))
q.push(C.G)
s=A.l(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.k(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.j(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.o)
q.push(new B.b1H(u,v))
q.push(C.o)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.A,v,C.d,C.e,0,C.f)},
$S:2006}
B.dHb.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:400}
B.dHc.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:400}
B.dHd.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:2008}
B.dHe.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b3(e)
if(q.gab(e))q=C.U
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(F.XP(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.bY(s)),2,"0")+":"+C.b.S(C.h.p(A.cx(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dHa(v,d,u),r,!1))}q=A.a5(C.x,x,C.y,r,6,6)}return q},
$S:2009}
B.dHa.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.mh(s).aVy(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pP(r)
A.ac(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cqj.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.af(A.b([A.aL(e,w.ax.b,x,x,18),C.ac,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.v,x,C.d,C.e,0,x),C.o,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aE(this.a,x,A.aR(new A.G(C.K,A.y(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.B,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:2010}
B.cqk.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cSx.prototype={
$1(d){return this.a.VD("")},
$S:7}
B.cSk.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.H){w.Q=x.a
w.as=null}else w.as=B.pP(x)},
$S:0}
B.cSj.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eJb(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bH(C.aG)},
$S:0}
B.cSl.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cSm.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cSr.prototype={
$2(d,e){return new A.B(d.a+e.gad0().a,d.b+e.gad0().b)},
$S:2011}
B.cSs.prototype={
$1(d){var x=this.a
return x.j(new B.cSq(x,d))},
$S:4}
B.cSq.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gapL():w},
$S:0}
B.cSt.prototype={
$0(){var x=this.a
return x.j(new B.cSp(x,this.b))},
$S:0}
B.cSp.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zV(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cSu.prototype={
$1(d){var x=A.cE(d)
if(x==null||x<=0)return
this.b.j(new B.cSo(this.a,x))},
$S:3}
B.cSo.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cSv.prototype={
$0(){var x=this.b
return x.j(new B.cSn(this.a,x))},
$S:0}
B.cSn.prototype={
$0(){return C.c.f5(this.b.z,this.a.b)},
$S:0}
B.cSw.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.cSy.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.mh(v).aZB(A.bb(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(-5184e8),A.bb(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(864e8))},
$S:0}
B.cSD.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.l(d).e
x===$&&A.d()
x=new A.bl(C.N,A.k(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.be(e,new B.cSC(this.a,this.b,d),y.z)],y.p),C.A,null,C.d,C.e,0,C.f)
return x},
$S:2012}
B.cSC.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.axx,new B.TB(l,72,q),q))
l=d.c
x=B.evo().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a3N(x)+" "+B.erD(x)+" \xb7 "+B.b4M(d.gc8b(),d.gc8a()),q,q,q,q,q,w.x,q,q,q),C.J],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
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
m.push(A.aW(q,q,G.eG,q,q,new A.e("meal-edit-"+p,o),new B.cSA(x,n,d),q,q,q,A.k(l,"wellness.duzenle",q),q))
n=A.l(n).e
n===$&&A.d()
m.push(A.aW(q,q,E.dQ,q,q,new A.e("meal-delete-"+p,o),new B.cSB(x,d),q,q,q,A.k(n,"wellness.sil",q),q))
return A.aR(new A.G(C.aa,A.af(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.al,q)},
$S:2013}
B.cSA.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bI(!0,new B.cSz(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cSz.prototype={
$1(d){var x=this.a
return new B.KU(x.b,x,null,null)},
$S:z+2}
B.cSB.prototype={
$0(){return this.a.q5(this.b)},
$S:0}
B.d9Q.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.H){x=A.qu(u.a,v,C.i.a9(this.a.a.d*A.bc(d,C.dF,y.w).w.b),new B.d9P(),C.d9,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.wK(v,w==null?x.k2:w,!0)
break A}x=C.jk
break A}return x},
$S:2014}
B.d9P.prototype={
$3(d,e,f){return C.jk},
$S:115}
B.bVk.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.mh(v).aRb(A.bb(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(-11232e8),A.bb(A.ad(x),A.aa(x),A.ag(x),0,0,0,0).ao(864e8))},
$S:0}
B.bVo.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bI(!0,new B.bVn(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bVn.prototype={
$1(d){return new B.KE(new A.aw(Date.now(),0,!1),null)},
$S:z+3}
B.bVp.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.l(d).e
x===$&&A.d()
x=new A.bl(C.N,A.k(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.be(e,new B.bVm(this.a,d),y.T)],y.p),C.v,null,C.d,C.e,0,C.f)
return x},
$S:2015}
B.bVm.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.eta().h(0,r)
r=q==null?r:q
q=d.d
x=B.et9().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.j(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a3N(r)+" "+B.erD(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ai(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.j(["x",B.mn(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.j(["x",B.b4M(d.w,d.x)],x,w)))
r=A.c(C.c.D(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.l(x).e
w===$&&A.d()
return A.aR(A.aJ(!1,u,u,u,!0,u,u,u,!0,u,u,D.aHh,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.aW(u,u,E.dQ,u,u,new A.e("activity-delete-"+t,s),new B.bVl(this.a,x,d),u,u,u,A.k(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.al,u)},
$S:2016}
B.bVl.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.mh(s).aVn(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pP(r)
A.ac(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bVc.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bVd.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bVg.prototype={
$1(d){var x=this.a
return x.j(new B.bVf(x,d))},
$S:4}
B.bVf.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bVh.prototype={
$1(d){var x=this.a
return x.j(new B.bVe(x,d))},
$S:4}
B.bVe.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bVi.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.c7d.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.mh(w).aSB()},
$S:0}
B.c7e.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c7f.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c7g.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c7a.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a3(x).i("cQ<1>")
x=A.a1(new A.cQ(x,w),w.i("ak.E"))
v.r=x},
$S:0}
B.c7b.prototype={
$0(){var x=this.a
x.e.P(0,this.b.a)
x.f=null},
$S:0}
B.c7c.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c7r.prototype={
$1(d){var x=this.a
return x.j(new B.c7q(x,d))},
$S:16}
B.c7q.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c7s.prototype={
$1(d){var x=this.a
return x.j(new B.c7p(x,d))},
$S:16}
B.c7p.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c7t.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.Yo(t.c.aUt(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c7u.prototype={
$1(d){var x=this.a
return x.j(new B.c7o(x,d))},
$S:3}
B.c7o.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c7v.prototype={
$1(d){var x=this.a
return x.j(new B.c7n(x,d))},
$S:3}
B.c7n.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c7w.prototype={
$1(d){var x=this.a
return x.j(new B.c7m(x,d))},
$S:3}
B.c7m.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c7x.prototype={
$1(d){var x=this.a
return x.j(new B.c7l(x,d))},
$S:3}
B.c7l.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c7y.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b3(a3)
if(a1.gab(a3)){a1=A.l(a2).e
a1===$&&A.d()
a0.push(new A.bl(C.N,A.k(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.at(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.j(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c7i(x,a3):e
r=A.l(a2).e
r===$&&A.d()
s=A.af(A.b([t,A.e_(A.c(A.k(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cuw,s)],d),C.v,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.TB(o.c,184,e),C.Y,A.c(B.a3N(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.j(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.j(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.j(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.j(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.U(q)
k=k==null?e:k.f
k=(k==null?$.ct():k).e
k===$&&A.d()
k=A.c(A.k(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.U(q)
i=i==null?e:i.f
i=(i==null?$.ct():i).e
i===$&&A.d()
m.push(A.af(A.b([new A.MY(l,new B.c7j(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a9U,new A.e("body-select-"+n,t)),k,C.hF,A.aW(e,e,E.dQ,e,e,new A.e("body-delete-"+n,t),new B.c7k(x,o),e,e,e,A.k(i,"wellness.sil",e),e)],d),C.v,e,C.d,C.e,0,e))
r.push(new A.aE(200,e,new A.by(e,e,e,e,C.B,new A.G(C.fG,A.y(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.o,A.a5(C.x,r,C.y,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghe(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.j(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.G(C.bA,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.bA,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.w)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.TB(g.c,160,e),A.c(B.a3N(g.b),e,e,e,e,e,e,e,e,e)],d),C.v,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.y,e,0,12))
x.push(C.w)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.aR(new A.G(C.K,A.y(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c7k,C.B,e)],d))}return A.y(a0,C.A,e,C.d,C.e,0,C.f)},
$S:2017}
B.c7i.prototype={
$0(){return this.a.a8k(this.b)},
$S:0}
B.c7j.prototype={
$1(d){var x=this.a
return x.j(new B.c7h(x,d,this.b))},
$S:16}
B.c7h.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.P(0,w.c.a)},
$S:0}
B.c7k.prototype={
$0(){return this.a.q5(this.b)},
$S:0}
B.drA.prototype={
$0(){return this.a},
$S:2018}
B.drB.prototype={
$0(){return this.a.gjl().e?this.b:null},
$S:535}
B.drI.prototype={
$1(d){var x=this.a
return x.j(new B.drH(x,d,this.b))},
$S:2}
B.drH.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a1(q.gjl().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c1v(x)},
$S:0}
B.drJ.prototype={
$1(d){var x=this.a
return x.j(new B.drG(x,d,this.b))},
$S:2}
B.drG.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a1(q.gjl().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c1C(x)},
$S:0}
B.drK.prototype={
$1(d){var x=this.a
return x.j(new B.drF(x,d))},
$S:16}
B.drF.prototype={
$0(){var x=this.a,w=x.gjl(),v=this.b===!0
return x.d=w.aUt(v,v&&null)},
$S:0}
B.drL.prototype={
$1(d){var x=this.a
return x.j(new B.drE(x,d))},
$S:2}
B.drE.prototype={
$0(){var x=this.a
return x.d=x.gjl().aUo(this.b)},
$S:0}
B.drM.prototype={
$1(d){var x=this.a
return x.j(new B.drD(x,d))},
$S:2}
B.drD.prototype={
$0(){var x=this.a
return x.d=x.gjl().c1y(this.b)},
$S:0}
B.drN.prototype={
$1(d){var x=this.a
return x.j(new B.drC(x,d))},
$S:49}
B.drC.prototype={
$0(){var x=this.a
return x.d=x.gjl().c2d(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.avx.prototype,"ganu","a6t",4)
var u
w(u=B.auS.prototype,"gCt","hG",1)
x(u,"gbfL","a09",5)
v(u,"gbfq",0,0,null,["$1$photo","$0"],["A5","bfr"],6,0,0)
w(u,"gbJq","ot",0)
w(u,"gbeZ","a06",0)
x(u=B.aoS.prototype,"gbYg","VD",7)
w(u,"gbfo","bfp",1)
w(u,"gVE","mD",0)
w(B.aoU.prototype,"gCt","hG",1)
w(B.aiW.prototype,"gCt","hG",1)
w(B.aiU.prototype,"gVE","mD",0)
w(u=B.ajP.prototype,"gCt","hG",1)
w(u,"gbYh","Cu",0)
w(u=B.ata.prototype,"gVE","mD",0)
w(u,"gbp0","Q9",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Z6,B.zV])
w(B.L7,A.iv)
x(A.C,[B.Kx,B.auR,B.KU,B.aoT,B.TB,B.aiV,B.KE,B.ajO,B.at9])
x(A.E,[B.avx,B.auS,B.aoS,B.aoU,B.aVv,B.aiW,B.aiU,B.ajP,B.ata])
x(A.db,[B.dMz,B.dMC,B.dME,B.dMB,B.dMA,B.dH9,B.dH5,B.dH6,B.dH3,B.dH4,B.dHf,B.dHg,B.dHa,B.cqk,B.cSk,B.cSj,B.cSl,B.cSm,B.cSq,B.cSt,B.cSp,B.cSo,B.cSv,B.cSn,B.cSw,B.cSy,B.cSA,B.cSB,B.bVk,B.bVo,B.bVl,B.bVc,B.bVd,B.bVf,B.bVe,B.bVi,B.c7d,B.c7e,B.c7f,B.c7g,B.c7a,B.c7b,B.c7q,B.c7p,B.c7t,B.c7o,B.c7n,B.c7m,B.c7l,B.c7i,B.c7h,B.c7k,B.drA,B.drB,B.drH,B.drG,B.drF,B.drE,B.drD,B.drC])
x(A.cT,[B.dMD,B.dH2,B.dH7,B.dH8,B.dH1,B.dHb,B.dHc,B.dHd,B.cqj,B.cSx,B.cSs,B.cSu,B.cSC,B.cSz,B.d9P,B.bVn,B.bVm,B.bVg,B.bVh,B.c7c,B.c7r,B.c7s,B.c7u,B.c7v,B.c7w,B.c7x,B.c7j,B.drI,B.drJ,B.drK,B.drL,B.drM,B.drN])
x(A.e5,[B.dHh,B.dHe,B.cSr,B.cSD,B.d9Q,B.bVp,B.c7y])
x(A.O,[B.aOQ,B.b1H])})()
A.cN(b.typeUniverse,JSON.parse('{"auR":{"C":[],"r":[]},"KU":{"C":[],"r":[]},"aoT":{"C":[],"r":[]},"TB":{"C":[],"r":[]},"aiV":{"C":[],"r":[]},"KE":{"C":[],"r":[]},"ajO":{"C":[],"r":[]},"at9":{"C":[],"r":[]},"Kx":{"C":[],"r":[]},"avx":{"E":["Kx"]},"auS":{"E":["auR"]},"aOQ":{"O":[],"r":[]},"b1H":{"O":[],"r":[]},"aoS":{"E":["KU"]},"aoU":{"E":["aoT"]},"aVv":{"E":["TB"]},"aiW":{"E":["aiV"]},"aiU":{"E":["KE"]},"ajP":{"E":["ajO"]},"ata":{"E":["at9"]}}'))
var y=(function rtii(){var x=A.S
return{T:x("q0"),f:x("jU"),r:x("au<i>"),c:x("au<F>"),W:x("z<wA>"),I:x("z<au<i>>"),t:x("z<au<F>>"),n:x("z<zV>"),s:x("z<i>"),p:x("z<r>"),G:x("zV"),z:x("tp"),w:x("hn"),K:x("R"),k:x("ed<u<q0>>"),V:x("ed<u<wA>>"),P:x("ed<u<tp>>"),l:x("ed<u<B6>>"),m:x("ed<Fe>"),v:x("U<i>"),N:x("i"),O:x("e<i>"),o:x("aiD"),y:x("D"),A:x("@"),S:x("F"),X:x("R?"),E:x("Z6?"),U:x("+(mg,i,Z6)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.anr=new A.aY(0,1/0,0,820)
D.axx=new A.aA(0,0,12,0)
D.aDq=new A.V(61818,"MaterialIcons",!1)
D.EE=new A.V(63165,"MaterialIcons",!1)
D.aFh=new A.V(983193,"MaterialIcons",!1)
D.aG2=new A.V(984725,"MaterialIcons",!1)
D.aD1=new A.V(61352,"MaterialIcons",!1)
D.aGT=new A.aH(D.aD1,null,null,null,null)
D.aEJ=new A.V(63160,"MaterialIcons",!1)
D.aH0=new A.aH(D.aEJ,null,null,null,null)
D.aHh=new A.aH(D.EE,null,null,null,null)
D.aFK=new A.V(983659,"MaterialIcons",!1)
D.aHS=new A.aH(D.aFK,null,null,null,null)
D.aK1=new A.bV(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aOi=x([200,500],A.S("z<F>"))
D.aE9=new A.V(62541,"MaterialIcons",!1)
D.Ks=new B.L7("Bug\xfcn",D.aE9,0,"today")
D.cDp=new B.L7("\xd6\u011f\xfcnler",C.ho,1,"meals")
D.cDn=new B.L7("Hareket",D.EE,2,"activity")
D.cDm=new B.L7("V\xfccut foto\u011fraflar\u0131",C.Ep,3,"body")
D.cDo=new B.L7("Ayarlar",C.wX,4,"settings")
D.aY5=x([D.Ks,D.cDp,D.cDn,D.cDm,D.cDo],A.S("z<L7>"))
D.b0z=x([],y.W)
D.b0A=x([],A.S("z<Hz>"))
D.b5I=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bTy=new A.e("activity-editor",y.O)
D.bUg=new A.e("act-intensity",y.O)
D.bW3=new A.e("activity-add",y.O)
D.bWd=new A.e("wellness-add-activity",y.O)
D.bYx=new A.e("meal-photo-continue",y.O)
D.c_m=new A.e("body-consent-save",y.O)
D.c1c=new A.e("meal-type",y.O)
D.c27=new A.e("body-upload",y.O)
D.c2Q=new A.e("wellness-prev-day",y.O)
D.c4i=new A.e("pref-weight",y.O)
D.c4X=new A.e("wellness-error",y.O)
D.c5T=new A.e("meal-note",y.O)
D.c5V=new A.e("act-duration",y.O)
D.c6_=new A.e("body-consent",y.O)
D.c69=new A.e("meal-manual-add",y.O)
D.c6k=new A.e("wellness-delete-all",y.O)
D.c7e=new A.e("pref-retention",y.O)
D.c7k=new A.e("body-compare-result",y.O)
D.c7o=new A.e("wellness-day",y.O)
D.c7T=new A.e("meal-manual",y.O)
D.c8s=new A.e("act-steps",y.O)
D.cao=new A.e("meal-editor",y.O)
D.cbD=new A.e("wellness-allergen-warnings",y.O)
D.ccS=new A.e("wellness-view",y.O)
D.ccT=new A.e("wellness-week",y.O)
D.ce2=new A.e("act-save",y.O)
D.cfh=new A.e("wellness-add-meal",y.O)
D.cgS=new A.e("wellness-photo-meal",y.O)
D.cj4=new A.e("pref-body-consent",y.O)
D.ckL=new A.e("meal-save",y.O)
D.coy=new A.e("act-kind",y.O)
D.cp9=new A.e("meal-food-search",y.O)
D.cq_=new A.e("meal-preview",y.O)
D.cqH=new A.e("body-gate",y.O)
D.crt=new A.e("meal-photo-result",y.O)
D.crQ=new A.e("pref-photo-consent",y.O)
D.csJ=new A.e("body-adult",y.O)
D.ctM=new A.e("act-distance",y.O)
D.ctU=new A.e("photo-consent-grant",y.O)
D.cuo=new A.e("pref-water",y.O)
D.cuw=new A.e("body-compare",y.O)
D.cvk=new A.e("pref-save",y.O)
D.cvW=new A.e("meal-manual-name",y.O)
D.cx2=new A.e("pref-adult",y.O)
D.czo=new A.e("wellness-next-day",y.O)
D.cA0=new B.aiV(null)})()};
(a=>{a["klkz/peUAoPVWtHSdmvWCW0hQNE="]=a.current})($__dart_deferred_initializers__);