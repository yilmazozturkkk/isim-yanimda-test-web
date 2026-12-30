((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,F,G,H,I,K,L,M,B={
eOF(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.ZA(a2,a1,0,0,0)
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
return new B.ZA(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
Q4(d){return B.eOG(d)},
eOG(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Q4=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.ez2(d,null),$async$Q4)
case 8:x=7
return A.h(f.iR(),$async$Q4)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.o2(r))
x=10
return A.h(B.ez2(d,p),$async$Q4)
case 10:x=9
return A.h(f.iR(),$async$Q4)
case 9:o=f
x=11
return A.h(o.b.qN(C.FY),$async$Q4)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eOF(J.uB(C.cI.gcX(n)),m,l,q,r)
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
return A.p($async$Q4,w)},
ZA:function ZA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ezv(){var x=null,w=y.N
return A.i(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
exg(){var x=null,w=y.N
return A.i(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
exf(){var x=y.N
return A.i(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
f2A(){var x=y.N
return A.i(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
f2U(){var x=y.N
return A.i(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
f2V(){var x=y.N
return A.i(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
f63(){var x=y.N
return A.i(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
mv(d){var x,w,v,u=C.h.p(C.i.a9(d)),t=new A.e1("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a7(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b5N(d,e){return C.i.a9(d)===C.i.a9(e)?B.mv(d)+" kcal":B.mv(d)+"\u2013"+B.mv(e)+" kcal"},
eNq(d,e,f,g){return new B.A8(null,null,null,g,d,f,e)},
A8:function A8(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pY(d){var x,w
A:{x=null
if(d instanceof A.F)break A
if(d instanceof A.ar){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.aW){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.V){w=d.a
x=w
break A}}return x},
a4j(d){var x=null
return""+A.ah(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ac(d)-1]},
evJ(d){return C.c.P(C.h.p(A.bY(d)),2,"0")+":"+C.c.P(C.h.p(A.cx(d)),2,"0")},
ayI(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$ayI=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.yR("image/png,image/jpeg,image/webp"),$async$ayI)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!M.Jn.l(0,u)){u=A.l(d).e
u===$&&A.d()
A.ab(d,A.k(u,"wellness.yalnizcaJpegPngVeya",null))
v=null
x=1
break}t=r.c
if(t.length>5242880){u=A.l(d).e
u===$&&A.d()
A.ab(d,A.k(u,"wellness.fotografEnFazla5",null))
v=null
x=1
break}x=4
return A.h(B.Q4(t),$async$ayI)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.l(d).e
u===$&&A.d()
A.ab(d,A.k(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.bc(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$ayI,w)},
eTL(){return new B.KQ(null)},
Lp:function Lp(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
KQ:function KQ(d){this.a=d},
awo:function awo(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dQ2:function dQ2(d,e){this.a=d
this.b=e},
dQ6:function dQ6(d,e){this.a=d
this.b=e},
dQ5:function dQ5(d,e){this.a=d
this.b=e},
dQ7:function dQ7(d){this.a=d},
dQ4:function dQ4(d){this.a=d},
dQ3:function dQ3(d,e){this.a=d
this.b=e},
avH:function avH(d,e,f){this.c=d
this.d=e
this.a=f},
avI:function avI(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dKs:function dKs(d,e){this.a=d
this.b=e},
dKl:function dKl(d,e){this.a=d
this.b=e},
dKq:function dKq(){},
dKo:function dKo(d){this.a=d},
dKp:function dKp(d){this.a=d},
dKr:function dKr(d,e){this.a=d
this.b=e},
dKm:function dKm(d){this.a=d},
dKn:function dKn(d){this.a=d},
dKk:function dKk(d){this.a=d},
dKy:function dKy(d){this.a=d},
dKz:function dKz(d){this.a=d},
dKA:function dKA(d,e){this.a=d
this.b=e},
dKu:function dKu(d){this.a=d},
dKv:function dKv(d){this.a=d},
dKw:function dKw(){},
dKx:function dKx(d){this.a=d},
dKt:function dKt(d,e,f){this.a=d
this.b=e
this.c=f},
aPI:function aPI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
csg:function csg(d,e){this.a=d
this.b=e},
csh:function csh(d,e){this.a=d
this.b=e},
b2H:function b2H(d,e){this.c=d
this.a=e},
Lb:function Lb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apC:function apC(d,e,f,g,h,i,j,k){var _=this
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
cUX:function cUX(d){this.a=d},
cUK:function cUK(d,e){this.a=d
this.b=e},
cUJ:function cUJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUL:function cUL(d){this.a=d},
cUM:function cUM(d){this.a=d},
cUR:function cUR(){},
cUS:function cUS(d){this.a=d},
cUQ:function cUQ(d,e){this.a=d
this.b=e},
cUT:function cUT(d,e){this.a=d
this.b=e},
cUP:function cUP(d,e){this.a=d
this.b=e},
cUU:function cUU(d,e){this.a=d
this.b=e},
cUO:function cUO(d,e){this.a=d
this.b=e},
cUV:function cUV(d,e){this.a=d
this.b=e},
cUN:function cUN(d,e){this.a=d
this.b=e},
cUW:function cUW(d){this.a=d},
apD:function apD(d){this.a=d},
apE:function apE(){this.c=this.a=this.d=null},
cUY:function cUY(d,e){this.a=d
this.b=e},
cV2:function cV2(d,e){this.a=d
this.b=e},
cV1:function cV1(d,e,f){this.a=d
this.b=e
this.c=f},
cV_:function cV_(d,e,f){this.a=d
this.b=e
this.c=f},
cUZ:function cUZ(d){this.a=d},
cV0:function cV0(d,e){this.a=d
this.b=e},
U_:function U_(d,e,f){this.c=d
this.d=e
this.a=f},
aWq:function aWq(){this.c=this.a=this.d=null},
dch:function dch(d,e){this.a=d
this.b=e},
dcg:function dcg(){},
ajB:function ajB(d){this.a=d},
ajC:function ajC(){this.c=this.a=this.d=null},
bWT:function bWT(d,e){this.a=d
this.b=e},
bWX:function bWX(d,e){this.a=d
this.b=e},
bWW:function bWW(){},
bWY:function bWY(d){this.a=d},
bWV:function bWV(d,e){this.a=d
this.b=e},
bWU:function bWU(d,e,f){this.a=d
this.b=e
this.c=f},
KX:function KX(d,e){this.c=d
this.a=e},
ajA:function ajA(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bWL:function bWL(d){this.a=d},
bWM:function bWM(d){this.a=d},
bWP:function bWP(d){this.a=d},
bWO:function bWO(d,e){this.a=d
this.b=e},
bWQ:function bWQ(d){this.a=d},
bWN:function bWN(d,e){this.a=d
this.b=e},
bWR:function bWR(d){this.a=d},
aku:function aku(d,e,f){this.c=d
this.d=e
this.a=f},
akv:function akv(d,e){var _=this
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
c8M:function c8M(d){this.a=d},
c8N:function c8N(d){this.a=d},
c8O:function c8O(d){this.a=d},
c8P:function c8P(d){this.a=d},
c8J:function c8J(d,e,f){this.a=d
this.b=e
this.c=f},
c8K:function c8K(d,e){this.a=d
this.b=e},
c8L:function c8L(d,e){this.a=d
this.b=e},
c9_:function c9_(d){this.a=d},
c8Z:function c8Z(d,e){this.a=d
this.b=e},
c90:function c90(d){this.a=d},
c8Y:function c8Y(d,e){this.a=d
this.b=e},
c91:function c91(d){this.a=d},
c92:function c92(d){this.a=d},
c8X:function c8X(d,e){this.a=d
this.b=e},
c93:function c93(d){this.a=d},
c8W:function c8W(d,e){this.a=d
this.b=e},
c94:function c94(d){this.a=d},
c8V:function c8V(d,e){this.a=d
this.b=e},
c95:function c95(d){this.a=d},
c8U:function c8U(d,e){this.a=d
this.b=e},
c96:function c96(d,e){this.a=d
this.b=e},
c8R:function c8R(d,e){this.a=d
this.b=e},
c8S:function c8S(d,e){this.a=d
this.b=e},
c8Q:function c8Q(d,e,f){this.a=d
this.b=e
this.c=f},
c8T:function c8T(d,e){this.a=d
this.b=e},
atX:function atX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
atY:function atY(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
duC:function duC(d){this.a=d},
duD:function duD(d,e){this.a=d
this.b=e},
duK:function duK(d,e){this.a=d
this.b=e},
duJ:function duJ(d,e,f){this.a=d
this.b=e
this.c=f},
duL:function duL(d,e){this.a=d
this.b=e},
duI:function duI(d,e,f){this.a=d
this.b=e
this.c=f},
duM:function duM(d){this.a=d},
duH:function duH(d,e){this.a=d
this.b=e},
duN:function duN(d){this.a=d},
duG:function duG(d,e){this.a=d
this.b=e},
duO:function duO(d){this.a=d},
duF:function duF(d,e){this.a=d
this.b=e},
duP:function duP(d){this.a=d},
duE:function duE(d,e){this.a=d
this.b=e},
ez2(d,e){return A.Gm(d,!0,null,e)},
mp(d){var x=d.V(y.o)
x=x==null?null:x.f
return x==null?C.asq:x}},D
J=c[1]
A=c[0]
C=c[2]
E=c[155]
F=c[190]
G=c[134]
H=c[199]
I=c[177]
K=c[292]
L=c[163]
M=c[225]
B=a.updateHolder(c[14],B)
D=c[291]
B.ZA.prototype={
aM(){var x=this
return A.i(["width",x.a,"height",x.b,"brightness",A.Gl(C.i.ai(x.c,1)),"contrast",A.Gl(C.i.ai(x.d,1)),"sharpness",A.Gl(C.i.ai(x.e,1))],y.N,y.K)}}
B.A8.prototype={
aM(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.i(["food_id",w,"grams",t,"source","food_db"],v,u):A.i(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gadS(){var x,w,v=this,u=v.a
if(u!=null)return u.aur(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.Lp.prototype={
O(){return"_Tab."+this.b}}
B.KQ.prototype={
B(){return new B.awo(D.Lb)}}
B.awo.prototype={
U(){var x=this
x.a2()
if(x.e==null&&x.f==null)x.Sw()},
Sw(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Sw=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.mp(o)
x=3
return A.h(t.b1e(),$async$Sw)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dQ2(u,s))
x=!u.r&&s instanceof A.F?4:5
break
case 4:u.r=!0
x=6
return A.h(t.b1z(),$async$Sw)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.F){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ab(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.i(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Sw,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aZr[x]
n.push(A.cF(A.aK(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dQ6(v,w),v.d===w,!1,u))}q=A.b([new A.bi(H.x4,q,u,new A.e("wellness-limits",r)),C.v,new A.v9(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bi(C.N,p,u,D.c6P))
else if(s==null){r=A.l(d).e
r===$&&A.d()
q.push(A.c(A.k(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.avH(s,v.gaoo(),u)
break
case 1:n=new B.apD(u)
break
case 2:n=D.cCu
break
case 3:n=new B.aku(s,v.gaoo(),u)
break
case 4:n=new B.atX(s,v.gaoo(),new B.dQ7(v),u)
break
default:n=u}q.push(new A.eJ(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.z,D.ceP,C.d,C.e,0,C.f)},
a7j(d){return this.bTj(d)},
bTj(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a7j=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.mp(r).ay3(d),$async$a7j)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pY(t)
if(s!=null){r=u.c
r.toString
A.ab(r,s)
v=!1
x=1
break}u.j(new B.dQ3(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a7j,w)}}
B.avH.prototype={
B(){var x=new A.ax(Date.now(),0,!1)
return new B.avI(A.bd(A.ae(x),A.ac(x),A.ah(x),0,0,0,0))},
Z7(d){return this.d.$1(d)}}
B.avI.prototype={
U(){this.a2()
if(this.e==null)this.hH()},
hH(){var x=this.c
x.toString
this.j(new B.dKs(this,B.mp(x)))},
gaFy(){var x=new A.ax(Date.now(),0,!1),w=this.d,v=new A.ax(Date.now(),0,!1)
if(w.A(0,A.bd(A.ae(v),A.ac(v),A.ah(v),0,0,0,0)))w=x
else{w=this.d
w=A.bd(A.ae(w),A.ac(w),A.ah(w),12,0,0,0)}return w},
a0T(d){return this.bh3(d)},
bh3(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a0T=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.mp(r).aSA(d),$async$a0T)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pY(t)
A.ab(r,s==null?""+d+" ml su eklendi.":s)
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$a0T,w)},
Ac(d){return this.bgJ(d)},
bgI(){return this.Ac(null)},
bgJ(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$Ac=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.mp(t)
t=v.c
t.toString
x=5
return A.h(A.by(!0,new B.dKl(v,d),t,y.y),$async$Ac)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hH()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.XH(d.e),$async$Ac)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$Ac,w)},
ow(){return this.bLl()},
bLl(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ow=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eM(null,null,!0,null,new B.dKq(),t,null,!0,!0,y.y),$async$ow)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aVz(!0)
x=6
return A.h(u.a.Z7(i),$async$ow)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.ayI(t),$async$ow)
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
o=B.mp(t)
x=8
return A.h(o.o8("meal",r,q),$async$ow)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.F)){j=B.pY(n)
A.ab(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.b1S(t,p),$async$ow)
case 9:m=e
l=!(m instanceof A.F)
x=l?10:11
break
case 10:x=12
return A.h(o.XH(t),$async$ow)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pY(m)
A.ab(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eM(null,null,!0,null,new B.dKr(j,k),t,null,!0,!0,y.y),$async$ow)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.Ac(k),$async$ow)
case 17:x=14
break
case 15:x=18
return A.h(o.XH(k.e),$async$ow)
case 18:j=u.c
if(j!=null){t=A.l(j).e
t===$&&A.d()
A.ab(j,A.k(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$ow,w)},
a0Q(){var x=0,w=A.q(y.H),v=this,u
var $async$a0Q=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.by(!0,new B.dKk(v),u,y.y),$async$a0Q)
case 2:if(e===!0&&v.c!=null)v.hH()
return A.o(null,w)}})
return A.p($async$a0Q,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.l(d).e
o===$&&A.d()
o=A.aX(q,q,I.ox,q,q,D.c4G,new B.dKy(r),q,q,q,A.k(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.ax(Date.now(),0,!1)
w=x.A(0,A.bd(A.ae(w),A.ac(w),A.ah(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.i(["x",B.a4j(x)],y.N,y.X)):B.a4j(x)
x=A.c(x,D.c9i,q,q,q,q,p.ok.w,q,q,q)
w=A.l(d).e
w===$&&A.d()
w=A.k(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.ax(Date.now(),0,!1)
t=y.p
w=A.af(A.b([o,new A.eI(1,C.b6,x,q),A.aX(q,q,C.c0,q,q,D.cBS,v.A(0,A.bd(A.ae(u),A.ac(u),A.ah(u),0,0,0,0))?q:new B.dKz(r),q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.l(d).e
x===$&&A.d()
x=A.cv(C.aC,D.chi,A.c(A.k(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbgH(),q)
o=A.l(d).e
o===$&&A.d()
o=A.bV(C.xw,D.ciV,A.c(A.k(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbLk(),q)
s=A.l(d).e
s===$&&A.d()
return A.y(A.b([w,C.o,A.a5(C.x,A.b([x,o,A.bV(D.aId,D.bXT,A.c(A.k(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbge(),q)],t),C.y,q,8,8),C.G,new A.ef(r.e,new B.dKA(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCz(),q,y.m)],t),C.z,q,C.d,C.e,0,C.f)}}
B.aPI.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.csg(A.bf(d,C.b8,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b5N(m.c,m.d)
n=o.$5("energy",D.aEC,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.i(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.a9(m.e)
x=C.i.a9(m.f)
w=C.i.a9(m.r)
v=C.i.a9(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aGu,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.mv(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.i(["x",B.mv(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aPz[u]
s=""+t
x.push(A.k4(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.csh(this,t),r,r))}l=o.$6$action("water",D.aHe,"Su",v+" ml",l,new A.H(C.af,A.a5(C.x,x,C.y,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b5N(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.i(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.i(["x",B.mv(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.Ff,"Hareket",x,w),o.$5("variety",C.R8,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.i(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.y,r,12,12)}}
B.b2H.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a3(x).i("cP<1>"),x=new A.cP(x,w),x=new A.aD(x,x.gE(0),w.i("aD<ai.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ai.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a4j(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.i(["meals",p,"x",C.i.a9(o)===C.i.a9(n)?B.mv(o)+" kcal":B.mv(o)+"\u2013"+B.mv(n)+" kcal"],v,u))}k.push(A.aG(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.b.D(A.b([p,A.a("{x} ml su",A.i(["x",B.mv(r.z)],v,u)),A.a("{activityMin} dk hareket",A.i(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aR(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.ceQ,C.A,m)}}
B.Lb.prototype={
B(){var x=$.I()
return new B.apC(new A.N(C.B,x),new A.N(C.B,x),new A.N(C.B,x),new A.N(C.B,x),new A.N(C.B,x),new A.N(C.B,x),A.b([],y.n),D.b1X)}}
B.apC.prototype={
gaqG(){var x,w,v=this.y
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
if(q)r=new B.A8(m,r,o<=0?C.z2:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.A8(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aT.id$.push(new B.cUX(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.H$=$.I()
u.F$=0}t.N()},
Wi(d){return this.buw(d)},
buw(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$Wi=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.mp(s).aY8(d),$async$Wi)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cUK(u,t))
case 1:return A.o(v,w)}})
return A.p($async$Wi,w)},
bgG(){var x,w,v,u=this,t=u.r.a.a,s=A.d5(A.at(t,",","."))
t=u.w.a.a
x=A.d5(A.at(t,",","."))
t=u.x.a.a
w=A.d5(A.at(t,",","."))
if(C.c.t(u.f.a.a).length===0||s==null||s<=0){t=u.c
t.toString
v=A.l(t).e
v===$&&A.d()
A.ab(t,A.k(v,"wellness.adVeGramGirin",null))
return}if(x==null||w==null||x<0||w<x){t=u.c
t.toString
v=A.l(t).e
v===$&&A.d()
A.ab(t,A.k(v,"wellness.enerjiAraliginiEnAz",null))
return}u.j(new B.cUJ(u,s,x,w))},
mF(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mF=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.l(j).e
t===$&&A.d()
A.ab(j,A.k(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cUL(u))
t=u.c
t.toString
t=B.mp(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gaqG()
q=C.c.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.axY(n?null:o.a,s,p,j,r,q,m),$async$mF)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cUM(u))
k=B.pY(l)
if(k!=null){j=u.c
j.toString
A.ab(j,k)
x=1
break}j=u.c
j.toString
t=A.l(j).e
t===$&&A.d()
A.ab(j,A.k(t,"wellness.ogunKaydedildi",null))
t=u.c
t.toString
A.Y(t,!1).a1(!0)
case 1:return A.o(v,w)}})
return A.p($async$mF,w)},
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.b.cf(d,C.z2,new B.cUR()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.H(C.bE,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.gaqG()
w=A.l(a4).e
w===$&&A.d()
w=A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.ezv(),u=new A.ak(u,A.K(u).i("ak<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.au(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.E,f,t))}u=y.N
v=A.bH(w,x,!0,v,D.c31,new B.cUS(g),u)
x=A.l(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.a1(f,C.k,!1,f,!0,C.n,f,A.a2(),g.d,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aK(C.h2,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cro,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gc_u(),f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.H(C.af,new A.bi(C.N,w,f,f),f))
x.push(C.o)
w=A.b([],a3)
for(v=J.o7(g.Q,12),t=v.$ti,v=new A.aD(v,v.gE(0),t.i("aD<ai.E>")),r=y.O,t=t.i("ai.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.a9(q.e)+" g"
m=q.e
l=C.i.a9(m)
k=q.aur(m).a
m=q.aur(m).b
m=C.i.a9(k)===C.i.a9(m)?B.mv(k)+" kcal":B.mv(k)+"\u2013"+B.mv(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.e4j(),A.a3(k).i("a9<1,j>")).D(0,", ")
w.push(A.aG(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cUT(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,K.Sf,f))}x.push(new A.aF(f,180,A.bs(w,f,f,f,f,f,!1,!1),f))
x.push(C.bP)
w=A.l(a4).e
w===$&&A.d()
x.push(A.c(A.k(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.l(a4).e
w===$&&A.d()
x.push(new A.H(new A.av(0,8,0,8),A.c(A.k(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dr(d,0,y.G),v=J.M(w.a),w=w.b,t=new A.dh(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aJ(A.c5())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gadS().a
m=i.gadS().b
n=C.i.a9(n)===C.i.a9(m)?B.mv(n)+" kcal":B.mv(n)+"\u2013"+B.mv(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eK(f,!1,f,D.aLh,f,!1,f,C.h.p(C.i.a9(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cUU(p,g),f,f,f,f,f,C.p,C.q,f,f)
l=p.b
k=a4.V(q)
k=k==null?f:k.f
k=(k==null?$.cr():k).e
k===$&&A.d()
x.push(new A.H(C.af,A.af(A.b([new A.dG(1,C.aw,n,f),new A.aF(90,f,m,f),A.aX(f,f,C.bQ,f,f,new A.e("meal-item-remove-"+l,r),new B.cUV(p,g),f,f,f,A.k(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.l(a4).e
w===$&&A.d()
w=A.c(A.k(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.l(a4).e
t===$&&A.d()
t=A.b([new A.aF(200,f,A.a1(f,C.k,!1,f,!0,C.n,f,A.a2(),g.f,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cyj,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.bc("grams",g.r,"gram"),new A.bc("min",g.w,"en az kcal"),new A.bc("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aF(110,f,A.a1(f,C.k,!1,f,!0,C.n,f,A.a2(),o.b,f,f,f,f,f,2,new A.bX(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f))}r=A.l(a4).e
r===$&&A.d()
t.push(A.a4(A.c(A.k(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c81,f,f,g.gbgF(),f,f))
x.push(A.h1(A.b([v,A.a5(C.x,t,C.y,f,8,8)],a3),f,f,f,!1,D.c9N,f,!1,f,f,f,C.A,w))
w=A.l(a4).e
w===$&&A.d()
x.push(A.a1(f,C.k,!1,f,!0,C.n,f,A.a2(),g.e,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c7L,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f))
a1.push(A.as(A.bs(x,f,f,f,f,f,!1,!1),1))
a1.push(C.o)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.i(["x",B.b5N(a0.a,a0.b)],u,y.X)),D.csf,f,f,f,f,a2,f,f,f))
a1.push(C.o)
a2=A.l(a4).e
a2===$&&A.d()
a2=A.a4(A.c(A.k(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cUW(a4),f,f)
d=g.at
x=d?f:g.gWj()
a1.push(A.af(A.b([a2,C.ac,A.az(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.r,f,f,D.cmV,f,f,f,x,f,f)],a3),C.w,f,C.dE,C.e,0,f))
return A.x_(f,f,new A.bO(D.aot,new A.H(C.t,A.y(a1,C.z,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.ccj,C.hd,f,f,f)}}
B.apD.prototype={
B(){return new B.apE()}}
B.apE.prototype={
U(){this.a2()
if(this.d==null)this.hH()},
hH(){this.j(new B.cUY(this,new A.ax(Date.now(),0,!1)))},
q7(d){return this.bqp(d)},
bqp(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q7=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.cS(p,null,"meal-delete-confirm",A.k(r,"wellness.sil",null),!1,s,t),$async$q7)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.mp(p).aWF(d),$async$q7)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pY(q)
A.ab(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$q7,w)},
n(d){var x=A.x(d)
return new A.ef(this.d,new B.cV2(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCz(),null,y.P)}}
B.U_.prototype={
B(){return new B.aWq()}}
B.aWq.prototype={
U(){var x,w=this
w.a2()
if(w.d==null){x=w.c
x.toString
w.d=B.mp(x).b12(w.a.c)}},
n(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.nx(w,new A.aF(v,v*1.25,A.bL(new B.dch(this,x.ax),this.d,y.v),null),C.aK)}}
B.ajB.prototype={
B(){return new B.ajC()}}
B.ajC.prototype={
U(){this.a2()
if(this.d==null)this.hH()},
hH(){this.j(new B.bWT(this,new A.ax(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.l(d).e
r===$&&A.d()
r=A.cv(C.aC,D.bXJ,A.c(A.k(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bWX(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.l(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a5(C.x,A.b([r,A.kl(A.cw(!1,A.c(A.k(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.a9,t,8,8),C.o,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.ef(u.d,new B.bWY(u),t,u.gCz(),t,y.k)],v),C.z,t,C.d,C.e,0,C.f)}}
B.KX.prototype={
B(){var x=$.I()
return new B.ajA(new A.N(new A.al("30",C.D,C.C),x),new A.N(C.B,x),new A.N(C.B,x))}}
B.ajA.prototype={
q(){var x=this,w=x.f,v=w.H$=$.I()
w.F$=0
w=x.r
w.H$=v
w.F$=0
w=x.w
w.H$=v
w.F$=0
x.N()},
mF(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$mF=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:m=A.b9(u.f.a.a,null)
l=A.b9(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.l(t).e
s===$&&A.d()
A.ab(t,A.k(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bWL(u))
t=u.c
t.toString
t=B.mp(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.axP(A.d5(A.at(p,",",".")),m,q,r,s,l),$async$mF)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bWM(u))
n=B.pY(o)
if(n!=null){t=u.c
t.toString
A.ab(t,n)
x=1
break}t=u.c
t.toString
s=A.l(t).e
s===$&&A.d()
A.ab(t,A.k(s,"wellness.hareketKaydedildi",null))
s=u.c
s.toString
A.Y(s,!1).a1(!0)
case 1:return A.o(v,w)}})
return A.p($async$mF,w)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.l(d).e
n===$&&A.d()
n=A.c(A.k(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.l(d).e
w===$&&A.d()
w=A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.exg(),t=new A.ak(t,A.K(t).i("ak<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.au(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}t=y.N
u=A.bH(w,x,!0,u,D.cqM,new B.bWP(p),t)
x=p.e
w=A.l(d).e
w===$&&A.d()
w=A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.exf(),q=new A.ak(q,A.K(q).i("ak<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.au(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}x=A.bH(w,x,!0,v,D.bVV,new B.bWQ(p),t)
w=A.l(d).e
w===$&&A.d()
w=A.a1(o,C.k,!1,o,!0,C.n,o,A.a2(),p.f,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c7N,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
v=A.l(d).e
v===$&&A.d()
v=A.a1(o,C.k,!1,o,!0,C.n,o,A.a2(),p.r,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cw4,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)
t=A.l(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.a1(o,C.k,!1,o,!0,C.n,o,A.a2(),p.w,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cam,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.q,o,o,o,o)],s),C.w,o,C.d,C.I,12,C.f)
v=A.l(d).e
v===$&&A.d()
v=A.a4(A.c(A.k(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bWR(d),o,o)
x=p.x?o:p.gWj()
w=A.l(d).e
w===$&&A.d()
return A.bN(A.b([v,A.az(!1,A.c(A.k(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.r,o,o,D.cg1,o,o,o,x,o,o)],s),new A.aF(420,o,t,o),o,D.bVc,!0,n)}}
B.aku.prototype={
B(){return new B.akv(A.aM(y.N),D.b1W)},
Z7(d){return this.d.$1(d)}}
B.akv.prototype={
gaRY(){var x=this.a.c
return x.e&&x.r},
U(){var x=this
x.a2()
if(x.d==null&&x.gaRY())x.hH()},
hH(){return this.j(new B.c8M(this))},
CA(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$CA=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.ayI(j),$async$CA)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c8N(u))
j=u.c
j.toString
p=B.mp(j)
x=4
return A.h(p.o8("body",s,r),$async$CA)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.F)){u.j(new B.c8O(u))
j=u.c
j.toString
n=B.pY(o)
A.ab(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aSn(u.x,u.y,u.z,j,m,q,new A.ax(n,0,!1)),$async$CA)
case 5:l=e
n=l instanceof A.F
x=!n?6:7
break
case 6:x=8
return A.h(p.XH(j),$async$CA)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c8P(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b_(k)
A.ab(j,n.gaa(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.i(["x",n.D(k," ")],y.N,y.X)))}else{j.toString
n=B.pY(l)
A.ab(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hH()
case 1:return A.o(v,w)}})
return A.p($async$CA,w)},
a9a(d){return this.bnK(d)},
bnK(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a9a=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.M(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.mp(t).aV2(p[1].a,p[0].a),$async$a9a)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.F){s.a=q.a
u.j(new B.c8J(s,u,p))}else{p=B.pY(q)
A.ab(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a9a,w)},
q7(d){return this.bql(d)},
bql(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$q7=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.cS(p,null,"body-delete-confirm",A.k(r,"wellness.sil",null),!1,s,t),$async$q7)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.mp(p).aWD(d),$async$q7)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pY(q)
A.ab(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c8K(u,d))
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$q7,w)},
a9b(d,e,f,g,h){var x,w,v,u=null,t=A.X(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.ak(f,A.K(f).i("ak<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.au(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.E,u,w))}return new A.aF(190,u,A.bH(t,g,!0,s,new A.e(d,y.O),new B.c8L(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaRY()){x=A.a(l,m)
w=n.Q
v=A.l(d).e
v===$&&A.d()
v=A.c(A.k(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fi(C.A,m,m,D.cv_,new B.c9_(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c90(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fi(C.A,m,m,D.c7S,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.i(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c91(n):m
t=A.l(d).e
t===$&&A.d()
return A.y(A.b([new A.bi(C.rq,x,m,m),C.v,w,v,A.az(!1,A.c(A.k(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.r,m,m,D.c17,m,m,m,u,m,m)],y.p),C.l,D.csX,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.l(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.k(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a9b("body-pose","Poz",B.f2A(),n.w,new B.c92(n))
t=n.a9b("body-distance","Kamera mesafesi",B.f2U(),n.x,new B.c93(n))
s=n.a9b("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.f2V(),n.y,new B.c94(n))
r=n.a9b("body-lighting",A.a("I\u015f\u0131k",m),B.f63(),n.z,new B.c95(n))
q=n.at
p=q?m:n.gc_v()
o=y.p
return A.y(A.b([new A.bi(C.rq,x,m,new A.e("body-limits",y.O)),C.v,w,C.J,v,C.o,A.a5(C.x,A.b([u,t,s,r,A.cv(D.aJ4,D.c3X,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.aaK,m,8,12),C.G,new A.ef(n.d,new B.c96(n,k),m,n.gCz(),m,y.V)],o),C.z,m,C.d,C.e,0,C.f)}}
B.atX.prototype={
B(){return new B.atY()},
Z7(d){return this.d.$1(d)},
cch(){return this.e.$0()}}
B.atY.prototype={
gjo(){var x=this.d
return x===$?this.d=this.a.c:x},
gaqE(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.N(new A.al(x,C.D,C.C),$.I())}return w},
gaqF(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ai(x,1)
if(x==null)x=""
w=$.I()
v.f!==$&&A.aC()
u=v.f=new A.N(new A.al(x,C.D,C.C),w)}return u},
q(){var x=this.gaqE(),w=$.I()
x.H$=w
x.F$=0
x=this.gaqF()
x.H$=w
x.F$=0
this.N()},
mF(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mF=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gaqE()
r=A.b9(C.c.t(s.a.a),null)
q=C.c.t(u.gaqF().a.a)
p=A.d5(A.at(q,",","."))
if(C.c.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ab(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjo().c59(new B.duC(r),new B.duD(u,p))
x=3
return A.h(u.a.Z7(t),$async$mF)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.l(s).e
q===$&&A.d()
A.ab(s,A.k(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mF,w)},
QE(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$QE=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.cS(o,null,"wellness-delete-all-confirm",A.k(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$QE)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.mp(o).aWB(),$async$QE)
case 4:q=e
if(u.c==null){x=1
break}p=B.pY(q)
o=u.c
o.toString
t=p==null
A.ab(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.cch()
case 1:return A.o(v,w)}})
return A.p($async$QE,w)},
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
t.push(A.ej(f,new A.e("pref-allergen-"+p,r),o,new B.duK(g,p),C.b.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.y,f,6,6)
s=A.l(a0).e
s===$&&A.d()
s=A.c(A.k(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b71[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.ej(f,new A.e("pref-diet-"+m,r),l,new B.duL(g,m),C.b.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.y,f,6,6)
o=g.gaqE()
l=A.l(a0).e
l===$&&A.d()
l=A.a1(f,C.k,!1,f,!0,C.n,f,A.a2(),o,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.k(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cwI,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f)
o=g.gjo()
k=A.l(a0).e
k===$&&A.d()
o=A.b([d,v,C.o,t,C.G,s,C.o,r,C.G,new A.aF(320,f,l,f),C.G,A.fi(C.A,f,f,D.czu,new B.duM(g),f,A.c(A.k(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjo().e){d=g.gaqF()
v=A.l(a0).e
v===$&&A.d()
v=A.k(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.H(C.al,new A.aF(320,f,A.a1(f,C.k,!1,f,!0,C.n,f,A.a2(),d,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c69,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.q,f,f,f,f),f),f))}d=g.gjo()
v=A.l(a0).e
v===$&&A.d()
v=A.c(A.k(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.l(a0).e
t===$&&A.d()
o.push(A.cQ(C.A,f,D.cu6,new B.duN(g),A.c(A.k(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjo()
v=g.gjo().e?new B.duO(g):f
t=A.l(a0).e
t===$&&A.d()
t=A.c(A.k(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cQ(C.A,f,D.clb,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.o)
d=A.l(a0).e
d===$&&A.d()
d=A.c(A.k(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjo()
v=A.b([],y.t)
for(s=y.S,r=A.bU([30,90,180,365,g.gjo().w],s),r=A.ed(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.au(h,!0,A.c(A.a("{d} g\xfcn",A.i(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.E,f,j))}o.push(A.af(A.b([d,G.fk(f,!1,!1,v,D.c98,new B.duP(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.l(a0).e
d===$&&A.d()
o.push(A.az(!1,A.c(A.k(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.r,f,f,D.cxG,f,f,f,g.gWj(),f,f))
o.push(C.by)
o.push(C.bP)
d=A.l(a0).e
d===$&&A.d()
o.push(A.c(A.k(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.o)
x=A.tH(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.l(a0).e
w===$&&A.d()
o.push(A.bV(D.aI4,D.c8d,A.c(A.k(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbqu(),x))
return A.y(o,C.l,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","Lb(w)","KX(w)","A<D>(Bm)","A<~>(E)","A<~>({photo:Iw?})","A<~>(j)"])
B.dQ2.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.F){w.e=x.a
w.f=null}else w.f=B.pY(x)},
$S:0}
B.dQ6.prototype={
$1(d){var x=this.a
return x.j(new B.dQ5(x,this.b))},
$S:2}
B.dQ5.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dQ7.prototype={
$0(){var x=this.a
x.j(new B.dQ4(x))},
$S:0}
B.dQ4.prototype={
$0(){var x=this.a
x.e=C.aaI
x.d=D.Lb;++x.w},
$S:0}
B.dQ3.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dKs.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.azV(w.d.ao(-5184e8),w.d)
x=w.d
w.f=v.b4j(x,x.ao(864e8))},
$S:0}
B.dKl.prototype={
$1(d){return new B.Lb(this.a.gaFy(),null,this.b,null)},
$S:z+2}
B.dKq.prototype={
$1(d){var x,w,v,u=null,t=A.l(d).e
t===$&&A.d()
t=A.c(A.k(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.l(d).e
w===$&&A.d()
w=A.a4(A.c(A.k(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dKo(d),u,u)
v=A.l(d).e
v===$&&A.d()
return A.bN(A.b([w,A.az(!1,A.c(A.k(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.r,u,u,D.cwc,u,u,u,new B.dKp(d),u,u)],y.p),new A.aF(520,u,x,u),u,u,!0,t)},
$S:42}
B.dKo.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.dKp.prototype={
$0(){return A.Y(this.a,!1).a1(!0)},
$S:0}
B.dKr.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.l(d).e
q===$&&A.d()
q=A.c(A.k(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.nx(A.bh(12),A.aEO(x.b,r,C.d6,!1,180,r,r,r),C.aK),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.v)(w),++s)u.push(new A.H(C.bH,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.o)
w=x.a
t=C.i.a9(w.c)
w=C.i.ai(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.i(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cy(A.y(u,C.l,r,C.d,C.I,0,C.f),r,C.m,r,r,r,r,r,C.a1)
x=A.l(d).e
x===$&&A.d()
x=A.a4(A.c(A.k(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dKm(d),r,r)
w=A.l(d).e
w===$&&A.d()
return A.bN(A.b([x,A.az(!1,A.c(A.k(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.r,r,r,D.c_e,r,r,r,new B.dKn(d),r,r)],v),u,r,D.ctL,!1,q)},
$S:42}
B.dKm.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.dKn.prototype={
$0(){return A.Y(this.a,!1).a1(!0)},
$S:0}
B.dKk.prototype={
$1(d){return new B.KX(this.a.gaFy(),null)},
$S:z+3}
B.dKy.prototype={
$0(){var x=this.a
x.d=x.d.ao(-864e8)
x.hH()},
$S:0}
B.dKz.prototype={
$0(){var x=this.a
x.d=x.d.ao(864e8)
x.hH()},
$S:0}
B.dKA.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a8P(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.b.gaK(u),s=this.a,r=y.p,q=A.b([new B.aPI(t,s.a.c.c,s.gbh2(),v)],r),p=e.b
if(C.b.a6(p,new B.dKu(s))){x=A.a3(p)
w=x.i("f2<1,j>")
C.b.v(q,A.b([C.v,new A.bi(L.hE,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.i(["x",A.ea(new A.f2(new A.a6(p,new B.dKv(s),x.i("a6<1>")),new B.dKw(),w),w.i("ad.E")).D(0,", ")],y.N,y.X)),v,D.cdy)],r))}q.push(C.v)
q.push(new A.ef(s.f,new B.dKx(s),v,v,v,y.l))
q.push(C.G)
s=A.l(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.k(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.i(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.o)
q.push(new B.b2H(u,v))
q.push(C.o)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.z,v,C.d,C.e,0,C.f)},
$S:2028}
B.dKu.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:462}
B.dKv.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:462}
B.dKw.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:2030}
B.dKx.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b_(e)
if(q.gaa(e))q=C.U
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(A.Os(r,r,new A.e("water-"+t,w),A.c(C.c.P(C.h.p(A.bY(s)),2,"0")+":"+C.c.P(C.h.p(A.cx(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dKt(v,d,u),r,!1))}q=A.a5(C.x,x,C.y,r,6,6)}return q},
$S:2031}
B.dKt.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.mp(s).aWL(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pY(r)
A.ab(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hH()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.csg.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.af(A.b([A.aK(e,w.ax.b,x,x,18),C.ac,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.o,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aF(this.a,x,A.aR(new A.H(C.L,A.y(u,C.l,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:2032}
B.csh.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cUX.prototype={
$1(d){return this.a.Wi("")},
$S:7}
B.cUK.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.F){w.Q=x.a
w.as=null}else w.as=B.pY(x)},
$S:0}
B.cUJ.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eNq(w.b,w.d,w.c,C.c.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bK(C.aI)},
$S:0}
B.cUL.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cUM.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cUR.prototype={
$2(d,e){return new A.B(d.a+e.gadS().a,d.b+e.gadS().b)},
$S:2033}
B.cUS.prototype={
$1(d){var x=this.a
return x.j(new B.cUQ(x,d))},
$S:4}
B.cUQ.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gaqG():w},
$S:0}
B.cUT.prototype={
$0(){var x=this.a
return x.j(new B.cUP(x,this.b))},
$S:0}
B.cUP.prototype={
$0(){var x=this.b
return this.a.z.push(new B.A8(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cUU.prototype={
$1(d){var x=A.d5(d)
if(x==null||x<=0)return
this.b.j(new B.cUO(this.a,x))},
$S:3}
B.cUO.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cUV.prototype={
$0(){var x=this.b
return x.j(new B.cUN(this.a,x))},
$S:0}
B.cUN.prototype={
$0(){return C.b.eS(this.b.z,this.a.b)},
$S:0}
B.cUW.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.cUY.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.mp(v).b_Q(A.bd(A.ae(x),A.ac(x),A.ah(x),0,0,0,0).ao(-5184e8),A.bd(A.ae(x),A.ac(x),A.ah(x),0,0,0,0).ao(864e8))},
$S:0}
B.cV2.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.l(d).e
x===$&&A.d()
x=new A.bi(C.N,A.k(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bg(e,new B.cV1(this.a,this.b,d),y.z)],y.p),C.z,null,C.d,C.e,0,C.f)
return x},
$S:2034}
B.cV1.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.H(D.ayH,new B.U_(l,72,q),q))
l=d.c
x=B.ezv().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a4j(x)+" "+B.evJ(x)+" \xb7 "+B.b5N(d.gcaA(),d.gcaz()),q,q,q,q,q,w.x,q,q,q),C.J],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.v)(l),++v){u=l[v]
t=C.i.a9(u.c)
s=u.d
r=u.e
s=C.i.a9(s)===C.i.a9(r)?B.mv(s)+" kcal":B.mv(s)+"\u2013"+B.mv(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.as(A.y(n,C.l,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.l(n).e
l===$&&A.d()
x=this.a
m.push(A.aX(q,q,F.eS,q,q,new A.e("meal-edit-"+p,o),new B.cV_(x,n,d),q,q,q,A.k(l,"wellness.duzenle",q),q))
n=A.l(n).e
n===$&&A.d()
m.push(A.aX(q,q,E.dC,q,q,new A.e("meal-delete-"+p,o),new B.cV0(x,d),q,q,q,A.k(n,"wellness.sil",q),q))
return A.aR(new A.H(C.ab,A.af(m,C.l,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.al,q)},
$S:2035}
B.cV_.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.by(!0,new B.cUZ(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cUZ.prototype={
$1(d){var x=this.a
return new B.Lb(x.b,x,null,null)},
$S:z+2}
B.cV0.prototype={
$0(){return this.a.q7(this.b)},
$S:0}
B.dch.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.F){x=A.qB(u.a,v,C.i.a9(this.a.a.d*A.bf(d,C.dN,y.w).w.b),new B.dcg(),C.d6,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.wU(v,w==null?x.k2:w,!0)
break A}x=C.jw
break A}return x},
$S:2036}
B.dcg.prototype={
$3(d,e,f){return C.jw},
$S:117}
B.bWT.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.mp(v).aSk(A.bd(A.ae(x),A.ac(x),A.ah(x),0,0,0,0).ao(-11232e8),A.bd(A.ae(x),A.ac(x),A.ah(x),0,0,0,0).ao(864e8))},
$S:0}
B.bWX.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.by(!0,new B.bWW(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bWW.prototype={
$1(d){return new B.KX(new A.ax(Date.now(),0,!1),null)},
$S:z+3}
B.bWY.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.l(d).e
x===$&&A.d()
x=new A.bi(C.N,A.k(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bg(e,new B.bWV(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:2037}
B.bWV.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.exg().h(0,r)
r=q==null?r:q
q=d.d
x=B.exf().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.i(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a4j(r)+" "+B.evJ(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ai(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.i(["x",B.mv(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.i(["x",B.b5N(d.w,d.x)],x,w)))
r=A.c(C.b.D(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.l(x).e
w===$&&A.d()
return A.aR(A.aG(!1,u,u,u,!0,u,u,u,!0,u,u,D.aIu,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.aX(u,u,E.dC,u,u,new A.e("activity-delete-"+t,s),new B.bWU(this.a,x,d),u,u,u,A.k(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.al,u)},
$S:2038}
B.bWU.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.mp(s).aWA(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pY(r)
A.ab(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hH()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bWL.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bWM.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bWP.prototype={
$1(d){var x=this.a
return x.j(new B.bWO(x,d))},
$S:4}
B.bWO.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bWQ.prototype={
$1(d){var x=this.a
return x.j(new B.bWN(x,d))},
$S:4}
B.bWN.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bWR.prototype={
$0(){return A.Y(this.a,!1).a1(!1)},
$S:0}
B.c8M.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.mp(w).aTL()},
$S:0}
B.c8N.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c8O.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c8P.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c8J.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a3(x).i("cP<1>")
x=A.a0(new A.cP(x,w),w.i("ai.E"))
v.r=x},
$S:0}
B.c8K.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c8L.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c9_.prototype={
$1(d){var x=this.a
return x.j(new B.c8Z(x,d))},
$S:16}
B.c8Z.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c90.prototype={
$1(d){var x=this.a
return x.j(new B.c8Y(x,d))},
$S:16}
B.c8Y.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c91.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.Z7(t.c.aVE(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c92.prototype={
$1(d){var x=this.a
return x.j(new B.c8X(x,d))},
$S:3}
B.c8X.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c93.prototype={
$1(d){var x=this.a
return x.j(new B.c8W(x,d))},
$S:3}
B.c8W.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c94.prototype={
$1(d){var x=this.a
return x.j(new B.c8V(x,d))},
$S:3}
B.c8V.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c95.prototype={
$1(d){var x=this.a
return x.j(new B.c8U(x,d))},
$S:3}
B.c8U.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c96.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b_(a3)
if(a1.gaa(a3)){a1=A.l(a2).e
a1===$&&A.d()
a0.push(new A.bi(C.N,A.k(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.as(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.i(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c8R(x,a3):e
r=A.l(a2).e
r===$&&A.d()
s=A.af(A.b([t,A.e0(A.c(A.k(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cwQ,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.U_(o.c,184,e),C.Y,A.c(B.a4j(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.i(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.i(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.i(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.i(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.v)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.V(q)
k=k==null?e:k.f
k=(k==null?$.cr():k).e
k===$&&A.d()
k=A.c(A.k(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.V(q)
i=i==null?e:i.f
i=(i==null?$.cr():i).e
i===$&&A.d()
m.push(A.af(A.b([new A.Ng(l,new B.c8S(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.aaO,new A.e("body-select-"+n,t)),k,C.hU,A.aX(e,e,E.dC,e,e,new A.e("body-delete-"+n,t),new B.c8T(x,o),e,e,e,A.k(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aF(200,e,new A.bz(e,e,e,e,C.A,new A.H(C.fg,A.y(m,C.l,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.b.v(a0,A.b([s,C.o,A.a5(C.x,r,C.y,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghf(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.i(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.v)(v),++j)x.push(new A.H(C.bE,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.H(C.bE,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.v)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.U_(g.c,160,e),A.c(B.a4j(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.y,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.b.v(a0,A.b([C.G,A.aR(new A.H(C.L,A.y(x,C.l,e,C.d,C.e,0,C.f),e),e,e,e,D.c9e,C.A,e)],d))}return A.y(a0,C.z,e,C.d,C.e,0,C.f)},
$S:2039}
B.c8R.prototype={
$0(){return this.a.a9a(this.b)},
$S:0}
B.c8S.prototype={
$1(d){var x=this.a
return x.j(new B.c8Q(x,d,this.b))},
$S:16}
B.c8Q.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c8T.prototype={
$0(){return this.a.q7(this.b)},
$S:0}
B.duC.prototype={
$0(){return this.a},
$S:2040}
B.duD.prototype={
$0(){return this.a.gjo().e?this.b:null},
$S:530}
B.duK.prototype={
$1(d){var x=this.a
return x.j(new B.duJ(x,d,this.b))},
$S:2}
B.duJ.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjo()
if(r.b){x=A.a0(q.gjo().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjo().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c3S(x)},
$S:0}
B.duL.prototype={
$1(d){var x=this.a
return x.j(new B.duI(x,d,this.b))},
$S:2}
B.duI.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjo()
if(r.b){x=A.a0(q.gjo().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjo().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.c3Z(x)},
$S:0}
B.duM.prototype={
$1(d){var x=this.a
return x.j(new B.duH(x,d))},
$S:16}
B.duH.prototype={
$0(){var x=this.a,w=x.gjo(),v=this.b===!0
return x.d=w.aVE(v,v&&null)},
$S:0}
B.duN.prototype={
$1(d){var x=this.a
return x.j(new B.duG(x,d))},
$S:2}
B.duG.prototype={
$0(){var x=this.a
return x.d=x.gjo().aVz(this.b)},
$S:0}
B.duO.prototype={
$1(d){var x=this.a
return x.j(new B.duF(x,d))},
$S:2}
B.duF.prototype={
$0(){var x=this.a
return x.d=x.gjo().c3V(this.b)},
$S:0}
B.duP.prototype={
$1(d){var x=this.a
return x.j(new B.duE(x,d))},
$S:51}
B.duE.prototype={
$0(){var x=this.a
return x.d=x.gjo().c4B(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.awo.prototype,"gaoo","a7j",4)
var u
w(u=B.avI.prototype,"gCz","hH",1)
x(u,"gbh2","a0T",5)
v(u,"gbgH",0,0,null,["$1$photo","$0"],["Ac","bgI"],6,0,0)
w(u,"gbLk","ow",0)
w(u,"gbge","a0Q",0)
x(u=B.apC.prototype,"gc_u","Wi",7)
w(u,"gbgF","bgG",1)
w(u,"gWj","mF",0)
w(B.apE.prototype,"gCz","hH",1)
w(B.ajC.prototype,"gCz","hH",1)
w(B.ajA.prototype,"gWj","mF",0)
w(u=B.akv.prototype,"gCz","hH",1)
w(u,"gc_v","CA",0)
w(u=B.atY.prototype,"gWj","mF",0)
w(u,"gbqu","QE",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.ZA,B.A8])
w(B.Lp,A.iC)
x(A.C,[B.KQ,B.avH,B.Lb,B.apD,B.U_,B.ajB,B.KX,B.aku,B.atX])
x(A.G,[B.awo,B.avI,B.apC,B.apE,B.aWq,B.ajC,B.ajA,B.akv,B.atY])
x(A.dc,[B.dQ2,B.dQ5,B.dQ7,B.dQ4,B.dQ3,B.dKs,B.dKo,B.dKp,B.dKm,B.dKn,B.dKy,B.dKz,B.dKt,B.csh,B.cUK,B.cUJ,B.cUL,B.cUM,B.cUQ,B.cUT,B.cUP,B.cUO,B.cUV,B.cUN,B.cUW,B.cUY,B.cV_,B.cV0,B.bWT,B.bWX,B.bWU,B.bWL,B.bWM,B.bWO,B.bWN,B.bWR,B.c8M,B.c8N,B.c8O,B.c8P,B.c8J,B.c8K,B.c8Z,B.c8Y,B.c91,B.c8X,B.c8W,B.c8V,B.c8U,B.c8R,B.c8Q,B.c8T,B.duC,B.duD,B.duJ,B.duI,B.duH,B.duG,B.duF,B.duE])
x(A.cY,[B.dQ6,B.dKl,B.dKq,B.dKr,B.dKk,B.dKu,B.dKv,B.dKw,B.csg,B.cUX,B.cUS,B.cUU,B.cV1,B.cUZ,B.dcg,B.bWW,B.bWV,B.bWP,B.bWQ,B.c8L,B.c9_,B.c90,B.c92,B.c93,B.c94,B.c95,B.c8S,B.duK,B.duL,B.duM,B.duN,B.duO,B.duP])
x(A.e5,[B.dKA,B.dKx,B.cUR,B.cV2,B.dch,B.bWY,B.c96])
x(A.O,[B.aPI,B.b2H])})()
A.cR(b.typeUniverse,JSON.parse('{"avH":{"C":[],"r":[]},"Lb":{"C":[],"r":[]},"apD":{"C":[],"r":[]},"U_":{"C":[],"r":[]},"ajB":{"C":[],"r":[]},"KX":{"C":[],"r":[]},"aku":{"C":[],"r":[]},"atX":{"C":[],"r":[]},"KQ":{"C":[],"r":[]},"awo":{"G":["KQ"]},"avI":{"G":["avH"]},"aPI":{"O":[],"r":[]},"b2H":{"O":[],"r":[]},"apC":{"G":["Lb"]},"apE":{"G":["apD"]},"aWq":{"G":["U_"]},"ajC":{"G":["ajB"]},"ajA":{"G":["KX"]},"akv":{"G":["aku"]},"atY":{"G":["atX"]}}'))
var y=(function rtii(){var x=A.S
return{T:x("q7"),f:x("jQ"),r:x("au<j>"),c:x("au<E>"),W:x("z<wJ>"),I:x("z<au<j>>"),t:x("z<au<E>>"),n:x("z<A8>"),s:x("z<j>"),p:x("z<r>"),G:x("A8"),z:x("tx"),w:x("hs"),K:x("R"),k:x("ef<u<q7>>"),V:x("ef<u<wJ>>"),P:x("ef<u<tx>>"),l:x("ef<u<Bl>>"),m:x("ef<Fr>"),v:x("U<j>"),N:x("j"),O:x("e<j>"),o:x("ajj"),y:x("D"),A:x("@"),S:x("E"),X:x("R?"),E:x("ZA?"),U:x("+(jD,j,ZA)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aot=new A.b1(0,1/0,0,820)
D.ayH=new A.av(0,0,12,0)
D.aEC=new A.W(61818,"MaterialIcons",!1)
D.Ff=new A.W(63165,"MaterialIcons",!1)
D.aGu=new A.W(983193,"MaterialIcons",!1)
D.aHe=new A.W(984725,"MaterialIcons",!1)
D.aEe=new A.W(61352,"MaterialIcons",!1)
D.aI4=new A.aI(D.aEe,null,null,null,null)
D.aFX=new A.W(63160,"MaterialIcons",!1)
D.aId=new A.aI(D.aFX,null,null,null,null)
D.aIu=new A.aI(D.Ff,null,null,null,null)
D.aGW=new A.W(983659,"MaterialIcons",!1)
D.aJ4=new A.aI(D.aGW,null,null,null,null)
D.aLh=new A.bX(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aPz=x([200,500],A.S("z<E>"))
D.aFm=new A.W(62541,"MaterialIcons",!1)
D.Lb=new B.Lp("Bug\xfcn",D.aFm,0,"today")
D.cFW=new B.Lp("\xd6\u011f\xfcnler",C.hC,1,"meals")
D.cFU=new B.Lp("Hareket",D.Ff,2,"activity")
D.cFT=new B.Lp("V\xfccut foto\u011fraflar\u0131",C.F1,3,"body")
D.cFV=new B.Lp("Ayarlar",C.xo,4,"settings")
D.aZr=x([D.Lb,D.cFW,D.cFU,D.cFT,D.cFV],A.S("z<Lp>"))
D.b1W=x([],y.W)
D.b1X=x([],A.S("z<HR>"))
D.b71=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bVc=new A.e("activity-editor",y.O)
D.bVV=new A.e("act-intensity",y.O)
D.bXJ=new A.e("activity-add",y.O)
D.bXT=new A.e("wellness-add-activity",y.O)
D.c_e=new A.e("meal-photo-continue",y.O)
D.c17=new A.e("body-consent-save",y.O)
D.c31=new A.e("meal-type",y.O)
D.c3X=new A.e("body-upload",y.O)
D.c4G=new A.e("wellness-prev-day",y.O)
D.c69=new A.e("pref-weight",y.O)
D.c6P=new A.e("wellness-error",y.O)
D.c7L=new A.e("meal-note",y.O)
D.c7N=new A.e("act-duration",y.O)
D.c7S=new A.e("body-consent",y.O)
D.c81=new A.e("meal-manual-add",y.O)
D.c8d=new A.e("wellness-delete-all",y.O)
D.c98=new A.e("pref-retention",y.O)
D.c9e=new A.e("body-compare-result",y.O)
D.c9i=new A.e("wellness-day",y.O)
D.c9N=new A.e("meal-manual",y.O)
D.cam=new A.e("act-steps",y.O)
D.ccj=new A.e("meal-editor",y.O)
D.cdy=new A.e("wellness-allergen-warnings",y.O)
D.ceP=new A.e("wellness-view",y.O)
D.ceQ=new A.e("wellness-week",y.O)
D.cg1=new A.e("act-save",y.O)
D.chi=new A.e("wellness-add-meal",y.O)
D.ciV=new A.e("wellness-photo-meal",y.O)
D.clb=new A.e("pref-body-consent",y.O)
D.cmV=new A.e("meal-save",y.O)
D.cqM=new A.e("act-kind",y.O)
D.cro=new A.e("meal-food-search",y.O)
D.csf=new A.e("meal-preview",y.O)
D.csX=new A.e("body-gate",y.O)
D.ctL=new A.e("meal-photo-result",y.O)
D.cu6=new A.e("pref-photo-consent",y.O)
D.cv_=new A.e("body-adult",y.O)
D.cw4=new A.e("act-distance",y.O)
D.cwc=new A.e("photo-consent-grant",y.O)
D.cwI=new A.e("pref-water",y.O)
D.cwQ=new A.e("body-compare",y.O)
D.cxG=new A.e("pref-save",y.O)
D.cyj=new A.e("meal-manual-name",y.O)
D.czu=new A.e("pref-adult",y.O)
D.cBS=new A.e("wellness-next-day",y.O)
D.cCu=new B.ajB(null)})()};
(a=>{a["vxm1PhsXIoHunSqswBO3i0fnqO4="]=a.current})($__dart_deferred_initializers__);