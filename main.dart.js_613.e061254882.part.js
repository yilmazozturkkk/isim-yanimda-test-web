((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
eEh(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.YD(a2,a1,0,0,0)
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
return new B.YD(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
Pi(d){return B.eEi(d)},
eEi(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Pi=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.eoY(d,null),$async$Pi)
case 8:x=7
return A.h(f.iR(),$async$Pi)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pU(r))
x=10
return A.h(B.eoY(d,p),$async$Pi)
case 10:x=9
return A.h(f.iR(),$async$Pi)
case 9:o=f
x=11
return A.h(o.b.qH(C.F6),$async$Pi)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eEh(J.ul(C.cK.gcZ(n)),m,l,q,r)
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
return A.p($async$Pi,w)},
YD:function YD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
epo(){var x=null,w=y.N
return A.l(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
enb(){var x=null,w=y.N
return A.l(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
ena(){var x=y.N
return A.l(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eSI(){var x=y.N
return A.l(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eT1(){var x=y.N
return A.l(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eT2(){var x=y.N
return A.l(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eW5(){var x=y.N
return A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
me(d){var x,w,v,u=C.h.p(C.i.aa(d)),t=new A.dY("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b3B(d,e){return C.i.aa(d)===C.i.aa(e)?B.me(d)+" kcal":B.me(d)+"\u2013"+B.me(e)+" kcal"},
eD4(d,e,f,g){return new B.zI(null,null,null,g,d,f,e)},
zI:function zI(d,e,f,g,h,i,j){var _=this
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
if(d instanceof A.aq){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.aY){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a0){w=d.a
x=w
break A}}return x},
a3j(d){var x=null
return""+A.ah(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ab(d)-1]},
elF(d){return C.b.S(C.h.p(A.c2(d)),2,"0")+":"+C.b.S(C.h.p(A.cD(d)),2,"0")},
awQ(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$awQ=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.Bq("image/png,image/jpeg,image/webp"),$async$awQ)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.In.l(0,u)){u=A.k(d).e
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
return A.h(B.Pi(t),$async$awQ)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.k(d).e
u===$&&A.d()
A.ae(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.b8(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$awQ,w)},
eJi(){return new B.Kf(null)},
KQ:function KQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Kf:function Kf(d){this.a=d},
auB:function auB(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dHE:function dHE(d,e){this.a=d
this.b=e},
dHI:function dHI(d,e){this.a=d
this.b=e},
dHH:function dHH(d,e){this.a=d
this.b=e},
dHJ:function dHJ(d){this.a=d},
dHG:function dHG(d){this.a=d},
dHF:function dHF(d,e){this.a=d
this.b=e},
atV:function atV(d,e,f){this.c=d
this.d=e
this.a=f},
atW:function atW(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dCm:function dCm(d,e){this.a=d
this.b=e},
dCf:function dCf(d,e){this.a=d
this.b=e},
dCk:function dCk(){},
dCi:function dCi(d){this.a=d},
dCj:function dCj(d){this.a=d},
dCl:function dCl(d,e){this.a=d
this.b=e},
dCg:function dCg(d){this.a=d},
dCh:function dCh(d){this.a=d},
dCe:function dCe(d){this.a=d},
dCs:function dCs(d){this.a=d},
dCt:function dCt(d){this.a=d},
dCu:function dCu(d,e){this.a=d
this.b=e},
dCo:function dCo(d){this.a=d},
dCp:function dCp(d){this.a=d},
dCq:function dCq(){},
dCr:function dCr(d){this.a=d},
dCn:function dCn(d,e,f){this.a=d
this.b=e
this.c=f},
aNO:function aNO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
coo:function coo(d,e){this.a=d
this.b=e},
cop:function cop(d,e){this.a=d
this.b=e},
b0y:function b0y(d,e){this.c=d
this.a=e},
KC:function KC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ao1:function ao1(d,e,f,g,h,i,j,k){var _=this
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
cPu:function cPu(d){this.a=d},
cPh:function cPh(d,e){this.a=d
this.b=e},
cPg:function cPg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPi:function cPi(d){this.a=d},
cPj:function cPj(d){this.a=d},
cPo:function cPo(){},
cPp:function cPp(d){this.a=d},
cPn:function cPn(d,e){this.a=d
this.b=e},
cPq:function cPq(d,e){this.a=d
this.b=e},
cPm:function cPm(d,e){this.a=d
this.b=e},
cPr:function cPr(d,e){this.a=d
this.b=e},
cPl:function cPl(d,e){this.a=d
this.b=e},
cPs:function cPs(d,e){this.a=d
this.b=e},
cPk:function cPk(d,e){this.a=d
this.b=e},
cPt:function cPt(d){this.a=d},
ao2:function ao2(d){this.a=d},
ao3:function ao3(){this.c=this.a=this.d=null},
cPv:function cPv(d,e){this.a=d
this.b=e},
cPA:function cPA(d,e){this.a=d
this.b=e},
cPz:function cPz(d,e,f){this.a=d
this.b=e
this.c=f},
cPx:function cPx(d,e,f){this.a=d
this.b=e
this.c=f},
cPw:function cPw(d){this.a=d},
cPy:function cPy(d,e){this.a=d
this.b=e},
T7:function T7(d,e,f){this.c=d
this.d=e
this.a=f},
aUo:function aUo(){this.c=this.a=this.d=null},
d66:function d66(d,e){this.a=d
this.b=e},
d65:function d65(){},
aic:function aic(d){this.a=d},
aid:function aid(){this.c=this.a=this.d=null},
bTK:function bTK(d,e){this.a=d
this.b=e},
bTO:function bTO(d,e){this.a=d
this.b=e},
bTN:function bTN(){},
bTP:function bTP(d){this.a=d},
bTM:function bTM(d,e){this.a=d
this.b=e},
bTL:function bTL(d,e,f){this.a=d
this.b=e
this.c=f},
Km:function Km(d,e){this.c=d
this.a=e},
aib:function aib(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bTC:function bTC(d){this.a=d},
bTD:function bTD(d){this.a=d},
bTG:function bTG(d){this.a=d},
bTF:function bTF(d,e){this.a=d
this.b=e},
bTH:function bTH(d){this.a=d},
bTE:function bTE(d,e){this.a=d
this.b=e},
bTI:function bTI(d){this.a=d},
aj5:function aj5(d,e,f){this.c=d
this.d=e
this.a=f},
aj6:function aj6(d,e){var _=this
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
c5C:function c5C(d){this.a=d},
c5D:function c5D(d){this.a=d},
c5E:function c5E(d){this.a=d},
c5F:function c5F(d){this.a=d},
c5z:function c5z(d,e,f){this.a=d
this.b=e
this.c=f},
c5A:function c5A(d,e){this.a=d
this.b=e},
c5B:function c5B(d,e){this.a=d
this.b=e},
c5Q:function c5Q(d){this.a=d},
c5P:function c5P(d,e){this.a=d
this.b=e},
c5R:function c5R(d){this.a=d},
c5O:function c5O(d,e){this.a=d
this.b=e},
c5S:function c5S(d){this.a=d},
c5T:function c5T(d){this.a=d},
c5N:function c5N(d,e){this.a=d
this.b=e},
c5U:function c5U(d){this.a=d},
c5M:function c5M(d,e){this.a=d
this.b=e},
c5V:function c5V(d){this.a=d},
c5L:function c5L(d,e){this.a=d
this.b=e},
c5W:function c5W(d){this.a=d},
c5K:function c5K(d,e){this.a=d
this.b=e},
c5X:function c5X(d,e){this.a=d
this.b=e},
c5H:function c5H(d,e){this.a=d
this.b=e},
c5I:function c5I(d,e){this.a=d
this.b=e},
c5G:function c5G(d,e,f){this.a=d
this.b=e
this.c=f},
c5J:function c5J(d,e){this.a=d
this.b=e},
asg:function asg(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ash:function ash(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dnE:function dnE(d){this.a=d},
dnF:function dnF(d,e){this.a=d
this.b=e},
dnM:function dnM(d,e){this.a=d
this.b=e},
dnL:function dnL(d,e,f){this.a=d
this.b=e
this.c=f},
dnN:function dnN(d,e){this.a=d
this.b=e},
dnK:function dnK(d,e,f){this.a=d
this.b=e
this.c=f},
dnO:function dnO(d){this.a=d},
dnJ:function dnJ(d,e){this.a=d
this.b=e},
dnP:function dnP(d){this.a=d},
dnI:function dnI(d,e){this.a=d
this.b=e},
dnQ:function dnQ(d){this.a=d},
dnH:function dnH(d,e){this.a=d
this.b=e},
dnR:function dnR(d){this.a=d},
dnG:function dnG(d,e){this.a=d
this.b=e},
eoY(d,e){return A.FU(d,!0,null,e)},
m8(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.ar1:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[120]
F=c[161]
E=c[148]
H=c[186]
I=c[128]
K=c[196]
L=c[172]
M=c[287]
N=c[156]
O=c[219]
B=a.updateHolder(c[14],B)
D=c[286]
B.YD.prototype={
aN(){var x=this
return A.l(["width",x.a,"height",x.b,"brightness",A.FT(C.i.ag(x.c,1)),"contrast",A.FT(C.i.ag(x.d,1)),"sharpness",A.FT(C.i.ag(x.e,1))],y.N,y.K)}}
B.zI.prototype={
aN(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.l(["food_id",w,"grams",t,"source","food_db"],v,u):A.l(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gabT(){var x,w,v=this,u=v.a
if(u!=null)return u.as9(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.KQ.prototype={
O(){return"_Tab."+this.b}}
B.Kf.prototype={
B(){return new B.auB(D.Kd)}}
B.auB.prototype={
T(){var x=this
x.a5()
if(x.e==null&&x.f==null)x.Rb()},
Rb(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Rb=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.m8(o)
x=3
return A.h(t.aZj(),$async$Rb)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dHE(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aZE(),$async$Rb)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ae(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.l(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Rb,w)},
m(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aXG[x]
n.push(A.cJ(A.aL(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dHI(v,w),v.d===w,!1,u))}q=A.b([new A.bp(K.wx,q,u,new A.e("wellness-limits",r)),C.v,new A.uS(n,p.a,C.B,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bp(C.P,p,u,D.c2n))
else if(s==null){r=A.k(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.atV(s,v.gamg(),u)
break
case 1:n=new B.ao2(u)
break
case 2:n=D.cwH
break
case 3:n=new B.aj5(s,v.gamg(),u)
break
case 4:n=new B.asg(s,v.gamg(),new B.dHJ(v),u)
break
default:n=u}q.push(new A.eM(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.A,D.ca3,C.d,C.e,0,C.f)},
a5p(d){return this.bOK(d)},
bOK(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a5p=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m8(r).avJ(d),$async$a5p)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pN(t)
if(s!=null){r=u.c
r.toString
A.ae(r,s)
v=!1
x=1
break}u.j(new B.dHF(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a5p,w)}}
B.atV.prototype={
B(){var x=new A.av(Date.now(),0,!1)
return new B.atW(A.b9(A.ad(x),A.ab(x),A.ah(x),0,0,0,0))},
Xs(d){return this.d.$1(d)}}
B.atW.prototype={
T(){this.a5()
if(this.e==null)this.hG()},
hG(){var x=this.c
x.toString
this.j(new B.dCm(this,B.m8(x)))},
gaDc(){var x=new A.av(Date.now(),0,!1),w=this.d,v=new A.av(Date.now(),0,!1)
if(w.A(0,A.b9(A.ad(v),A.ab(v),A.ah(v),0,0,0,0)))w=x
else{w=this.d
w=A.b9(A.ad(w),A.ab(w),A.ah(w),12,0,0,0)}return w},
a_d(d){return this.bdW(d)},
bdW(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a_d=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m8(r).aPQ(d),$async$a_d)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pN(t)
A.ae(r,s==null?""+d+" ml su eklendi.":s)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$a_d,w)},
zV(d){return this.bdE(d)},
bdD(){return this.zV(null)},
bdE(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$zV=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.m8(t)
t=v.c
t.toString
x=5
return A.h(A.bL(!0,new B.dCf(v,d),t,y.y),$async$zV)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hG()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.W6(d.e),$async$zV)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$zV,w)},
os(){return this.bH1()},
bH1(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$os=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eG(null,null,!0,null,new B.dCk(),t,null,!0,!0,y.y),$async$os)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aSK(!0)
x=6
return A.h(u.a.Xs(i),$async$os)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.awQ(t),$async$os)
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
o=B.m8(t)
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
return A.h(o.aZW(t,p),$async$os)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.W6(t),$async$os)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pN(m)
A.ae(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eG(null,null,!0,null,new B.dCl(j,k),t,null,!0,!0,y.y),$async$os)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.zV(k),$async$os)
case 17:x=14
break
case 15:x=18
return A.h(o.W6(k.e),$async$os)
case 18:j=u.c
if(j!=null){t=A.k(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$os,w)},
a_b(){var x=0,w=A.q(y.H),v=this,u
var $async$a_b=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bL(!0,new B.dCe(v),u,y.y),$async$a_b)
case 2:if(e===!0&&v.c!=null)v.hG()
return A.o(null,w)}})
return A.p($async$a_b,w)},
m(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.k(d).e
o===$&&A.d()
o=A.b0(q,q,L.rb,q,q,D.c0n,new B.dCs(r),q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.av(Date.now(),0,!1)
w=x.A(0,A.b9(A.ad(w),A.ab(w),A.ah(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.l(["x",B.a3j(x)],y.N,y.X)):B.a3j(x)
x=A.c(x,D.c4K,q,q,q,q,p.ok.w,q,q,q)
w=A.k(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.av(Date.now(),0,!1)
t=y.p
w=A.af(A.b([o,new A.eL(1,C.b5,x,q),A.b0(q,q,C.cg,q,q,D.cw4,v.A(0,A.b9(A.ad(u),A.ab(u),A.ah(u),0,0,0,0))?q:new B.dCt(r),q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.k(d).e
x===$&&A.d()
x=A.cu(F.aX,D.ccp,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbdC(),q)
o=A.k(d).e
o===$&&A.d()
o=A.c7(C.x_,D.cdZ,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbH0(),q)
s=A.k(d).e
s===$&&A.d()
return A.y(A.b([w,C.p,A.a4(C.x,A.b([x,o,A.c7(D.aGD,D.bU2,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbdc(),q)],t),C.z,q,8,8),C.G,new A.ex(r.e,new B.dCu(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gC7(),q,y.m)],t),C.A,q,C.d,C.e,0,C.f)}}
B.aNO.prototype={
m(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.coo(A.ba(d,C.b4,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b3B(m.c,m.d)
n=o.$5("energy",D.aD7,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.l(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.aa(m.e)
x=C.i.aa(m.f)
w=C.i.aa(m.r)
v=C.i.aa(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aEY,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.me(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.l(["x",B.me(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aNT[u]
s=""+t
x.push(A.jJ(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cop(this,t),r,r))}l=o.$6$action("water",D.aFJ,"Su",v+" ml",l,new A.G(C.ae,A.a4(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b3B(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.l(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.l(["x",B.me(v)],y.N,y.X)):""],y.N,y.X))}return A.a4(C.x,A.b([n,k,l,o.$5("activity",D.Ew,"Hareket",x,w),o.$5("variety",C.Q9,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.l(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b0y.prototype={
m(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a2(x).i("cO<1>"),x=new A.cO(x,w),x=new A.aD(x,x.gH(0),w.i("aD<aj.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("aj.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a3j(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.l(["meals",p,"x",C.i.aa(o)===C.i.aa(n)?B.me(o)+" kcal":B.me(o)+"\u2013"+B.me(n)+" kcal"],v,u))}k.push(A.aJ(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.D(A.b([p,A.a("{x} ml su",A.l(["x",B.me(r.z)],v,u)),A.a("{activityMin} dk hareket",A.l(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.ca4,C.B,m)}}
B.KC.prototype={
B(){var x=$.H()
return new B.ao1(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b09)}}
B.ao1.prototype={
gaoo(){var x,w,v=this.y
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
if(q)r=new B.zI(m,r,o<=0?C.ys:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zI(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cPu(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.H()
u.F$=0}t.N()},
UJ(d){return this.bqB(d)},
bqB(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$UJ=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.m8(s).aVg(d),$async$UJ)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cPh(u,t))
case 1:return A.o(v,w)}})
return A.p($async$UJ,w)},
bdB(){var x,w,v,u=this,t=u.r.a.a,s=A.cA(A.ap(t,",","."))
t=u.w.a.a
x=A.cA(A.ap(t,",","."))
t=u.x.a.a
w=A.cA(A.ap(t,",","."))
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
return}u.j(new B.cPg(u,s,x,w))},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.k(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cPi(u))
t=u.c
t.toString
t=B.m8(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gaoo()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.avD(n?null:o.a,s,p,j,r,q,m),$async$mC)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cPj(u))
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
m(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cG(d,C.ys,new B.cPo()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.bA,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.gaoo()
w=A.k(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.epo(),u=new A.am(u,A.J(u).i("am<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.aw(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bF(w,x,!0,v,D.bZP,new B.cPp(g),u)
x=A.k(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aL(C.fK,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cm2,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbVs(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.ae,new A.bp(C.P,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.oZ(g.Q,12),t=v.$ti,v=new A.aD(v,v.gH(0),t.i("aD<aj.E>")),r=y.O,t=t.i("aj.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.aa(q.e)+" g"
m=q.e
l=C.i.aa(m)
k=q.as9(m).a
m=q.as9(m).b
m=C.i.aa(k)===C.i.aa(m)?B.me(k)+" kcal":B.me(k)+"\u2013"+B.me(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dVP(),A.a2(k).i("a9<1,j>")).D(0,", ")
w.push(A.aJ(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cPq(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,M.Rh,f))}x.push(new A.aE(f,180,A.bx(w,f,f,f,f,f,!1,!1),f))
x.push(C.bK)
w=A.k(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.k(a4).e
w===$&&A.d()
x.push(new A.G(new A.aA(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dJ(d,0,y.G),v=J.P(w.a),w=w.b,t=new A.dy(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aI(A.ca())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gabT().a
m=i.gabT().b
n=C.i.aa(n)===C.i.aa(m)?B.me(n)+" kcal":B.me(n)+"\u2013"+B.me(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eW(f,!1,f,D.aJD,f,!1,f,C.h.p(C.i.aa(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cPr(p,g),f,f,f,f,f,C.o,C.q,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.cx():k).e
k===$&&A.d()
x.push(new A.G(C.ae,A.af(A.b([new A.e_(1,C.aH,n,f),new A.aE(90,f,m,f),A.b0(f,f,C.cn,f,f,new A.e("meal-item-remove-"+l,r),new B.cPs(p,g),f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.k(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.k(a4).e
t===$&&A.d()
t=A.b([new A.aE(200,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.csF,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.b8("grams",g.r,"gram"),new A.b8("min",g.w,"en az kcal"),new A.b8("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aE(110,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),o.b,f,f,f,f,f,2,new A.bX(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f))}r=A.k(a4).e
r===$&&A.d()
t.push(A.a5(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c3x,f,f,g.gbdA(),f,f))
x.push(A.hT(A.b([v,A.a4(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.c5e,f,!1,f,f,f,C.B,w))
w=A.k(a4).e
w===$&&A.d()
x.push(A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c3h,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f))
a1.push(A.as(A.bx(x,f,f,f,f,f,!1,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.l(["x",B.b3B(a0.a,a0.b)],u,y.X)),D.cmR,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.k(a4).e
a2===$&&A.d()
a2=A.a5(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cPt(a4),f,f)
d=g.at
x=d?f:g.gUK()
a1.push(A.af(A.b([a2,C.aa,A.aC(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.t,f,f,D.chK,f,f,f,x,f,f)],a3),C.w,f,C.dw,C.e,0,f))
return A.wF(f,f,new A.bP(D.and,new A.G(C.r,A.y(a1,C.A,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.c7F,C.fV,f,f,f)}}
B.ao2.prototype={
B(){return new B.ao3()}}
B.ao3.prototype={
T(){this.a5()
if(this.d==null)this.hG()},
hG(){this.j(new B.cPv(this,new A.av(Date.now(),0,!1)))},
q2(d){return this.bmZ(d)},
bmZ(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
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
return A.h(B.m8(p).aTN(d),$async$q2)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pN(q)
A.ae(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q2,w)},
m(d){var x=A.x(d)
return new A.ex(this.d,new B.cPA(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gC7(),null,y.P)}}
B.T7.prototype={
B(){return new B.aUo()}}
B.aUo.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=B.m8(x).aZ7(w.a.c)}},
m(d){var x=A.x(d),w=A.bd(10),v=this.a.d
return A.o_(w,new A.aE(v,v*1.25,A.bS(new B.d66(this,x.ax),this.d,y.v),null),C.aI)}}
B.aic.prototype={
B(){return new B.aid()}}
B.aid.prototype={
T(){this.a5()
if(this.d==null)this.hG()},
hG(){this.j(new B.bTK(this,new A.av(Date.now(),0,!1)))},
m(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.k(d).e
r===$&&A.d()
r=A.cu(F.aX,D.bTT,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bTO(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.k(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a4(C.x,A.b([r,A.ko(A.cv(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.a9,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.ex(u.d,new B.bTP(u),t,u.gC7(),t,y.k)],v),C.A,t,C.d,C.e,0,C.f)}}
B.Km.prototype={
B(){var x=$.H()
return new B.aib(new A.L(new A.ak("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.aib.prototype={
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
break}u.j(new B.bTC(u))
t=u.c
t.toString
t=B.m8(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.avu(A.cA(A.ap(p,",",".")),m,q,r,s,l),$async$mC)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bTD(u))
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
m(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.k(d).e
n===$&&A.d()
n=A.c(A.i(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.k(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.enb(),t=new A.am(t,A.J(t).i("am<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.aw(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bF(w,x,!0,u,D.cls,new B.bTG(p),t)
x=p.e
w=A.k(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.ena(),q=new A.am(q,A.J(q).i("am<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.aw(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bF(w,x,!0,v,D.bS7,new B.bTH(p),t)
w=A.k(d).e
w===$&&A.d()
w=A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c3j,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
v=A.k(d).e
v===$&&A.d()
v=A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cqw,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
t=A.k(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.c5O,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)],s),C.w,o,C.d,C.H,12,C.f)
v=A.k(d).e
v===$&&A.d()
v=A.a5(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bTI(d),o,o)
x=p.x?o:p.gUK()
w=A.k(d).e
w===$&&A.d()
return A.bH(A.b([v,A.aC(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.t,o,o,D.cbc,o,o,o,x,o,o)],s),new A.aE(420,o,t,o),o,D.bRq,!0,n)}}
B.aj5.prototype={
B(){return new B.aj6(A.aM(y.N),D.b08)},
Xs(d){return this.d.$1(d)}}
B.aj6.prototype={
gaPd(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a5()
if(x.d==null&&x.gaPd())x.hG()},
hG(){return this.j(new B.c5C(this))},
C8(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$C8=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.awQ(j),$async$C8)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c5D(u))
j=u.c
j.toString
p=B.m8(j)
x=4
return A.h(p.o4("body",s,r),$async$C8)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c5E(u))
j=u.c
j.toString
n=B.pN(o)
A.ae(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aPD(u.x,u.y,u.z,j,m,q,new A.av(n,0,!1)),$async$C8)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.W6(j),$async$C8)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c5F(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b6(k)
A.ae(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.l(["x",n.D(k," ")],y.N,y.X)))}else{j.toString
n=B.pN(l)
A.ae(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hG()
case 1:return A.o(v,w)}})
return A.p($async$C8,w)},
a7d(d){return this.bkn(d)},
bkn(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a7d=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.P(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.m8(t).aSf(p[1].a,p[0].a),$async$a7d)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c5z(s,u,p))}else{p=B.pN(q)
A.ae(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a7d,w)},
q2(d){return this.bmW(d)},
bmW(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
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
return A.h(B.m8(p).aTL(d),$async$q2)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pN(q)
A.ae(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c5A(u,d))
u.hG()
case 1:return A.o(v,w)}})
return A.p($async$q2,w)},
a7e(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.am(f,A.J(f).i("am<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.aw(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aE(190,u,A.bF(t,g,!0,s,new A.e(d,y.O),new B.c5B(h,g),y.N),u)},
m(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaPd()){x=A.a(l,m)
w=n.Q
v=A.k(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fi(C.B,m,m,D.cpu,new B.c5Q(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c5R(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fi(C.B,m,m,D.c3n,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.l(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c5S(n):m
t=A.k(d).e
t===$&&A.d()
return A.y(A.b([new A.bp(C.r_,x,m,m),C.v,w,v,A.aC(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.t,m,m,D.bY1,m,m,m,u,m,m)],y.p),C.m,D.cnx,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.k(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a7e("body-pose","Poz",B.eSI(),n.w,new B.c5T(n))
t=n.a7e("body-distance","Kamera mesafesi",B.eT1(),n.x,new B.c5U(n))
s=n.a7e("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eT2(),n.y,new B.c5V(n))
r=n.a7e("body-lighting",A.a("I\u015f\u0131k",m),B.eW5(),n.z,new B.c5W(n))
q=n.at
p=q?m:n.gbVt()
o=y.p
return A.y(A.b([new A.bp(C.r_,x,m,new A.e("body-limits",y.O)),C.v,w,C.I,v,C.p,A.a4(C.x,A.b([u,t,s,r,A.cu(D.aHt,D.c_J,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a9z,m,8,12),C.G,new A.ex(n.d,new B.c5X(n,k),m,n.gC7(),m,y.V)],o),C.A,m,C.d,C.e,0,C.f)}}
B.asg.prototype={
B(){return new B.ash()},
Xs(d){return this.d.$1(d)},
c6R(){return this.e.$0()}}
B.ash.prototype={
gjl(){var x=this.d
return x===$?this.d=this.a.c:x},
gaom(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.L(new A.ak(x,C.D,C.C),$.H())}return w},
gaon(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ag(x,1)
if(x==null)x=""
w=$.H()
v.f!==$&&A.aB()
u=v.f=new A.L(new A.ak(x,C.D,C.C),w)}return u},
q(){var x=this.gaom(),w=$.H()
x.G$=w
x.F$=0
x=this.gaon()
x.G$=w
x.F$=0
this.N()},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gaom()
r=A.b5(C.b.t(s.a.a),null)
q=C.b.t(u.gaon().a.a)
p=A.cA(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ae(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjl().c_Q(new B.dnE(r),new B.dnF(u,p))
x=3
return A.h(u.a.Xs(t),$async$mC)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.k(s).e
q===$&&A.d()
A.ae(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mC,w)},
Pq(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Pq=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.d4(o,null,"wellness-delete-all-confirm",A.i(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$Pq)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.m8(o).aTJ(),$async$Pq)
case 4:q=e
if(u.c==null){x=1
break}p=B.pN(q)
o=u.c
o.toString
t=p==null
A.ae(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.c6R()
case 1:return A.o(v,w)}})
return A.p($async$Pq,w)},
m(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a0),d=A.k(a0).e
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
t.push(A.ez(f,new A.e("pref-allergen-"+p,r),o,new B.dnM(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a4(C.x,t,C.z,f,6,6)
s=A.k(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b5b[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.ez(f,new A.e("pref-diet-"+m,r),l,new B.dnN(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a4(C.x,o,C.z,f,6,6)
o=g.gaom()
l=A.k(a0).e
l===$&&A.d()
l=A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cr8,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)
o=g.gjl()
k=A.k(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aE(320,f,l,f),C.G,A.fi(C.B,f,f,D.ctL,new B.dnO(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjl().e){d=g.gaon()
v=A.k(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.ax,new A.aE(320,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.c1L,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f),f))}d=g.gjl()
v=A.k(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.k(a0).e
t===$&&A.d()
o.push(A.cQ(C.B,f,D.coE,new B.dnP(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjl()
v=g.gjl().e?new B.dnQ(g):f
t=A.k(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cQ(C.B,f,D.cg8,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.k(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjl()
v=A.b([],y.t)
for(s=y.S,r=A.bU([30,90,180,365,g.gjl().w],s),r=A.e5(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.aw(h,!0,A.c(A.a("{d} g\xfcn",A.l(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.af(A.b([d,I.fk(f,!1,!1,v,D.c4B,new B.dnR(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.k(a0).e
d===$&&A.d()
o.push(A.aC(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.t,f,f,D.cs3,f,f,f,g.gUK(),f,f))
o.push(C.bu)
o.push(C.bK)
d=A.k(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.I)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.vb(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.k(a0).e
w===$&&A.d()
o.push(A.c7(D.aGv,D.c3I,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbn3(),x))
return A.y(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","KC(v)","Km(v)","A<C>(AR)","A<~>(E)","A<~>({photo:HY?})","A<~>(j)"])
B.dHE.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pN(x)},
$S:0}
B.dHI.prototype={
$1(d){var x=this.a
return x.j(new B.dHH(x,this.b))},
$S:2}
B.dHH.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dHJ.prototype={
$0(){var x=this.a
x.j(new B.dHG(x))},
$S:0}
B.dHG.prototype={
$0(){var x=this.a
x.e=C.a9x
x.d=D.Kd;++x.w},
$S:0}
B.dHF.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dCm.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.axB(w.d.ap(-5184e8),w.d)
x=w.d
w.f=v.b1o(x,x.ap(864e8))},
$S:0}
B.dCf.prototype={
$1(d){return new B.KC(this.a.gaDc(),null,this.b,null)},
$S:z+2}
B.dCk.prototype={
$1(d){var x,w,v,u=null,t=A.k(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.k(d).e
w===$&&A.d()
w=A.a5(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dCi(d),u,u)
v=A.k(d).e
v===$&&A.d()
return A.bH(A.b([w,A.aC(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.t,u,u,D.cqE,u,u,u,new B.dCj(d),u,u)],y.p),new A.aE(520,u,x,u),u,u,!0,t)},
$S:40}
B.dCi.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dCj.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dCl.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.k(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.o_(A.bd(12),A.bk5(x.b,r,C.d8,!1,180,r,r),C.aI),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.G(C.bE,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.aa(w.c)
w=C.i.ag(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.l(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cr(A.y(u,C.m,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.a0)
x=A.k(d).e
x===$&&A.d()
x=A.a5(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dCg(d),r,r)
w=A.k(d).e
w===$&&A.d()
return A.bH(A.b([x,A.aC(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.t,r,r,D.bWi,r,r,r,new B.dCh(d),r,r)],v),u,r,D.coi,!1,q)},
$S:40}
B.dCg.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dCh.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dCe.prototype={
$1(d){return new B.Km(this.a.gaDc(),null)},
$S:z+3}
B.dCs.prototype={
$0(){var x=this.a
x.d=x.d.ap(-864e8)
x.hG()},
$S:0}
B.dCt.prototype={
$0(){var x=this.a
x.d=x.d.ap(864e8)
x.hG()},
$S:0}
B.dCu.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a7D(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaK(u),s=this.a,r=y.p,q=A.b([new B.aNO(t,s.a.c.c,s.gbdV(),v)],r),p=e.b
if(C.c.a8(p,new B.dCo(s))){x=A.a2(p)
w=x.i("eU<1,j>")
C.c.v(q,A.b([C.v,new A.bp(N.ia,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.l(["x",A.eb(new A.eU(new A.a6(p,new B.dCp(s),x.i("a6<1>")),new B.dCq(),w),w.i("ac.E")).D(0,", ")],y.N,y.X)),v,D.c8S)],r))}q.push(C.v)
q.push(new A.ex(s.f,new B.dCr(s),v,v,v,y.l))
q.push(C.G)
s=A.k(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.I)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.l(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b0y(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.A,v,C.d,C.e,0,C.f)},
$S:1975}
B.dCo.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:444}
B.dCp.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:444}
B.dCq.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1977}
B.dCr.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b6(e)
if(q.gab(e))q=C.a_
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.Xm(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.c2(s)),2,"0")+":"+C.b.S(C.h.p(A.cD(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dCn(v,d,u),r,!1))}q=A.a4(C.x,x,C.z,r,6,6)}return q},
$S:1978}
B.dCn.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m8(s).aTT(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pN(r)
A.ae(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.coo.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.af(A.b([A.aL(e,w.ax.b,x,x,18),C.aa,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.I,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aE(this.a,x,A.aS(new A.G(C.L,A.y(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.B,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1979}
B.cop.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cPu.prototype={
$1(d){return this.a.UJ("")},
$S:7}
B.cPh.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pN(x)},
$S:0}
B.cPg.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eD4(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bE(C.aD)},
$S:0}
B.cPi.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cPj.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cPo.prototype={
$2(d,e){return new A.B(d.a+e.gabT().a,d.b+e.gabT().b)},
$S:1980}
B.cPp.prototype={
$1(d){var x=this.a
return x.j(new B.cPn(x,d))},
$S:4}
B.cPn.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gaoo():w},
$S:0}
B.cPq.prototype={
$0(){var x=this.a
return x.j(new B.cPm(x,this.b))},
$S:0}
B.cPm.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zI(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cPr.prototype={
$1(d){var x=A.cA(d)
if(x==null||x<=0)return
this.b.j(new B.cPl(this.a,x))},
$S:3}
B.cPl.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cPs.prototype={
$0(){var x=this.b
return x.j(new B.cPk(this.a,x))},
$S:0}
B.cPk.prototype={
$0(){return C.c.fk(this.b.z,this.a.b)},
$S:0}
B.cPt.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.cPv.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m8(v).aXV(A.b9(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ap(-5184e8),A.b9(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ap(864e8))},
$S:0}
B.cPA.prototype={
$2(d,e){var x
if(J.bk(e)){x=A.k(d).e
x===$&&A.d()
x=new A.bp(C.P,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.cPz(this.a,this.b,d),y.z)],y.p),C.A,null,C.d,C.e,0,C.f)
return x},
$S:1981}
B.cPz.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.axe,new B.T7(l,72,q),q))
l=d.c
x=B.epo().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a3j(x)+" "+B.elF(x)+" \xb7 "+B.b3B(d.gc5b(),d.gc5a()),q,q,q,q,q,w.x,q,q,q),C.I],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.aa(u.c)
s=u.d
r=u.e
s=C.i.aa(s)===C.i.aa(r)?B.me(s)+" kcal":B.me(s)+"\u2013"+B.me(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.as(A.y(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.k(n).e
l===$&&A.d()
x=this.a
m.push(A.b0(q,q,H.eF,q,q,new A.e("meal-edit-"+p,o),new B.cPx(x,n,d),q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.k(n).e
n===$&&A.d()
m.push(A.b0(q,q,E.dP,q,q,new A.e("meal-delete-"+p,o),new B.cPy(x,d),q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.G(C.ac,A.af(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.ax,q)},
$S:1982}
B.cPx.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bL(!0,new B.cPw(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cPw.prototype={
$1(d){var x=this.a
return new B.KC(x.b,x,null,null)},
$S:z+2}
B.cPy.prototype={
$0(){return this.a.q2(this.b)},
$S:0}
B.d66.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.qr(u.a,v,C.i.aa(this.a.a.d*A.ba(d,C.dF,y.w).w.b),new B.d65(),C.d8,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.wy(v,w==null?x.k2:w,!0)
break A}x=C.jc
break A}return x},
$S:1983}
B.d65.prototype={
$3(d,e,f){return C.jc},
$S:117}
B.bTK.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m8(v).aPA(A.b9(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ap(-11232e8),A.b9(A.ad(x),A.ab(x),A.ah(x),0,0,0,0).ap(864e8))},
$S:0}
B.bTO.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bL(!0,new B.bTN(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bTN.prototype={
$1(d){return new B.Km(new A.av(Date.now(),0,!1),null)},
$S:z+3}
B.bTP.prototype={
$2(d,e){var x
if(J.bk(e)){x=A.k(d).e
x===$&&A.d()
x=new A.bp(C.P,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.bTM(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:1984}
B.bTM.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.enb().h(0,r)
r=q==null?r:q
q=d.d
x=B.ena().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.l(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a3j(r)+" "+B.elF(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ag(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.l(["x",B.me(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.l(["x",B.b3B(d.w,d.x)],x,w)))
r=A.c(C.c.D(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.k(x).e
w===$&&A.d()
return A.aS(A.aJ(!1,u,u,u,!0,u,u,u,!0,u,u,D.aGU,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.b0(u,u,E.dP,u,u,new A.e("activity-delete-"+t,s),new B.bTL(this.a,x,d),u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.ax,u)},
$S:1985}
B.bTL.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m8(s).aTI(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pN(r)
A.ae(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hG()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bTC.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bTD.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bTG.prototype={
$1(d){var x=this.a
return x.j(new B.bTF(x,d))},
$S:4}
B.bTF.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bTH.prototype={
$1(d){var x=this.a
return x.j(new B.bTE(x,d))},
$S:4}
B.bTE.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bTI.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.c5C.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.m8(w).aR_()},
$S:0}
B.c5D.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c5E.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c5F.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c5z.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a2(x).i("cO<1>")
x=A.a1(new A.cO(x,w),w.i("aj.E"))
v.r=x},
$S:0}
B.c5A.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c5B.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c5Q.prototype={
$1(d){var x=this.a
return x.j(new B.c5P(x,d))},
$S:17}
B.c5P.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c5R.prototype={
$1(d){var x=this.a
return x.j(new B.c5O(x,d))},
$S:17}
B.c5O.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c5S.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.Xs(t.c.aSP(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hG()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c5T.prototype={
$1(d){var x=this.a
return x.j(new B.c5N(x,d))},
$S:3}
B.c5N.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c5U.prototype={
$1(d){var x=this.a
return x.j(new B.c5M(x,d))},
$S:3}
B.c5M.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c5V.prototype={
$1(d){var x=this.a
return x.j(new B.c5L(x,d))},
$S:3}
B.c5L.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c5W.prototype={
$1(d){var x=this.a
return x.j(new B.c5K(x,d))},
$S:3}
B.c5K.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c5X.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b6(a3)
if(a1.gab(a3)){a1=A.k(a2).e
a1===$&&A.d()
a0.push(new A.bp(C.P,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.as(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.l(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c5H(x,a3):e
r=A.k(a2).e
r===$&&A.d()
s=A.af(A.b([t,A.e7(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.crg,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.T7(o.c,184,e),C.X,A.c(B.a3j(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.l(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.l(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.l(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.U(q)
k=k==null?e:k.f
k=(k==null?$.cx():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.U(q)
i=i==null?e:i.f
i=(i==null?$.cx():i).e
i===$&&A.d()
m.push(A.af(A.b([new A.MG(l,new B.c5I(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a9D,new A.e("body-select-"+n,t)),k,C.hA,A.b0(e,e,E.dP,e,e,new A.e("body-delete-"+n,t),new B.c5J(x,o),e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aE(200,e,new A.bC(e,e,e,e,C.B,new A.G(C.fD,A.y(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a4(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghg(),e,e,e,e,e,x.w,e,e,e),C.I,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.l(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.G(C.bA,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.bA,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.T7(g.c,160,e),A.c(B.a3j(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a4(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.aS(new A.G(C.L,A.y(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c4G,C.B,e)],d))}return A.y(a0,C.A,e,C.d,C.e,0,C.f)},
$S:1986}
B.c5H.prototype={
$0(){return this.a.a7d(this.b)},
$S:0}
B.c5I.prototype={
$1(d){var x=this.a
return x.j(new B.c5G(x,d,this.b))},
$S:17}
B.c5G.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c5J.prototype={
$0(){return this.a.q2(this.b)},
$S:0}
B.dnE.prototype={
$0(){return this.a},
$S:1987}
B.dnF.prototype={
$0(){return this.a.gjl().e?this.b:null},
$S:553}
B.dnM.prototype={
$1(d){var x=this.a
return x.j(new B.dnL(x,d,this.b))},
$S:2}
B.dnL.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a1(q.gjl().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bZz(x)},
$S:0}
B.dnN.prototype={
$1(d){var x=this.a
return x.j(new B.dnK(x,d,this.b))},
$S:2}
B.dnK.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjl()
if(r.b){x=A.a1(q.gjl().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjl().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bZG(x)},
$S:0}
B.dnO.prototype={
$1(d){var x=this.a
return x.j(new B.dnJ(x,d))},
$S:17}
B.dnJ.prototype={
$0(){var x=this.a,w=x.gjl(),v=this.b===!0
return x.d=w.aSP(v,v&&null)},
$S:0}
B.dnP.prototype={
$1(d){var x=this.a
return x.j(new B.dnI(x,d))},
$S:2}
B.dnI.prototype={
$0(){var x=this.a
return x.d=x.gjl().aSK(this.b)},
$S:0}
B.dnQ.prototype={
$1(d){var x=this.a
return x.j(new B.dnH(x,d))},
$S:2}
B.dnH.prototype={
$0(){var x=this.a
return x.d=x.gjl().bZC(this.b)},
$S:0}
B.dnR.prototype={
$1(d){var x=this.a
return x.j(new B.dnG(x,d))},
$S:51}
B.dnG.prototype={
$0(){var x=this.a
return x.d=x.gjl().c_h(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.auB.prototype,"gamg","a5p",4)
var u
w(u=B.atW.prototype,"gC7","hG",1)
x(u,"gbdV","a_d",5)
v(u,"gbdC",0,0,null,["$1$photo","$0"],["zV","bdD"],6,0,0)
w(u,"gbH0","os",0)
w(u,"gbdc","a_b",0)
x(u=B.ao1.prototype,"gbVs","UJ",7)
w(u,"gbdA","bdB",1)
w(u,"gUK","mC",0)
w(B.ao3.prototype,"gC7","hG",1)
w(B.aid.prototype,"gC7","hG",1)
w(B.aib.prototype,"gUK","mC",0)
w(u=B.aj6.prototype,"gC7","hG",1)
w(u,"gbVt","C8",0)
w(u=B.ash.prototype,"gUK","mC",0)
w(u,"gbn3","Pq",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.YD,B.zI])
w(B.KQ,A.iJ)
x(A.D,[B.Kf,B.atV,B.KC,B.ao2,B.T7,B.aic,B.Km,B.aj5,B.asg])
x(A.F,[B.auB,B.atW,B.ao1,B.ao3,B.aUo,B.aid,B.aib,B.aj6,B.ash])
x(A.dn,[B.dHE,B.dHH,B.dHJ,B.dHG,B.dHF,B.dCm,B.dCi,B.dCj,B.dCg,B.dCh,B.dCs,B.dCt,B.dCn,B.cop,B.cPh,B.cPg,B.cPi,B.cPj,B.cPn,B.cPq,B.cPm,B.cPl,B.cPs,B.cPk,B.cPt,B.cPv,B.cPx,B.cPy,B.bTK,B.bTO,B.bTL,B.bTC,B.bTD,B.bTF,B.bTE,B.bTI,B.c5C,B.c5D,B.c5E,B.c5F,B.c5z,B.c5A,B.c5P,B.c5O,B.c5S,B.c5N,B.c5M,B.c5L,B.c5K,B.c5H,B.c5G,B.c5J,B.dnE,B.dnF,B.dnL,B.dnK,B.dnJ,B.dnI,B.dnH,B.dnG])
x(A.cX,[B.dHI,B.dCf,B.dCk,B.dCl,B.dCe,B.dCo,B.dCp,B.dCq,B.coo,B.cPu,B.cPp,B.cPr,B.cPz,B.cPw,B.d65,B.bTN,B.bTM,B.bTG,B.bTH,B.c5B,B.c5Q,B.c5R,B.c5T,B.c5U,B.c5V,B.c5W,B.c5I,B.dnM,B.dnN,B.dnO,B.dnP,B.dnQ,B.dnR])
x(A.el,[B.dCu,B.dCr,B.cPo,B.cPA,B.d66,B.bTP,B.c5X])
x(A.O,[B.aNO,B.b0y])})()
A.cV(b.typeUniverse,JSON.parse('{"atV":{"D":[],"r":[]},"KC":{"D":[],"r":[]},"ao2":{"D":[],"r":[]},"T7":{"D":[],"r":[]},"aic":{"D":[],"r":[]},"Km":{"D":[],"r":[]},"aj5":{"D":[],"r":[]},"asg":{"D":[],"r":[]},"Kf":{"D":[],"r":[]},"auB":{"F":["Kf"]},"atW":{"F":["atV"]},"aNO":{"O":[],"r":[]},"b0y":{"O":[],"r":[]},"ao1":{"F":["KC"]},"ao3":{"F":["ao2"]},"aUo":{"F":["T7"]},"aid":{"F":["aic"]},"aib":{"F":["Km"]},"aj6":{"F":["aj5"]},"ash":{"F":["asg"]}}'))
var y=(function rtii(){var x=A.T
return{T:x("pY"),f:x("jK"),r:x("aw<j>"),c:x("aw<E>"),W:x("z<wp>"),I:x("z<aw<j>>"),t:x("z<aw<E>>"),n:x("z<zI>"),s:x("z<j>"),p:x("z<r>"),G:x("zI"),z:x("th"),w:x("hp"),K:x("R"),k:x("ex<u<pY>>"),V:x("ex<u<wp>>"),P:x("ex<u<th>>"),l:x("ex<u<AQ>>"),m:x("ex<F0>"),v:x("U<j>"),N:x("j"),O:x("e<j>"),o:x("ahV"),y:x("C"),A:x("@"),S:x("E"),X:x("R?"),E:x("YD?"),U:x("+(m7,j,YD)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.and=new A.aV(0,1/0,0,820)
D.axe=new A.aA(0,0,12,0)
D.aD7=new A.V(61818,"MaterialIcons",!1)
D.Ew=new A.V(63165,"MaterialIcons",!1)
D.aEY=new A.V(983193,"MaterialIcons",!1)
D.aFJ=new A.V(984725,"MaterialIcons",!1)
D.aCJ=new A.V(61352,"MaterialIcons",!1)
D.aGv=new A.aH(D.aCJ,null,null,null,null)
D.aEp=new A.V(63160,"MaterialIcons",!1)
D.aGD=new A.aH(D.aEp,null,null,null,null)
D.aGU=new A.aH(D.Ew,null,null,null,null)
D.aFq=new A.V(983659,"MaterialIcons",!1)
D.aHt=new A.aH(D.aFq,null,null,null,null)
D.aJD=new A.bX(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aNT=x([200,500],A.T("z<E>"))
D.aDQ=new A.V(62541,"MaterialIcons",!1)
D.Kd=new B.KQ("Bug\xfcn",D.aDQ,0,"today")
D.cA5=new B.KQ("\xd6\u011f\xfcnler",C.i4,1,"meals")
D.cA3=new B.KQ("Hareket",D.Ew,2,"activity")
D.cA2=new B.KQ("V\xfccut foto\u011fraflar\u0131",C.Eh,3,"body")
D.cA4=new B.KQ("Ayarlar",C.wS,4,"settings")
D.aXG=x([D.Kd,D.cA5,D.cA3,D.cA2,D.cA4],A.T("z<KQ>"))
D.b08=x([],y.W)
D.b09=x([],A.T("z<Hi>"))
D.b5b=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bRq=new A.e("activity-editor",y.O)
D.bS7=new A.e("act-intensity",y.O)
D.bTT=new A.e("activity-add",y.O)
D.bU2=new A.e("wellness-add-activity",y.O)
D.bWi=new A.e("meal-photo-continue",y.O)
D.bY1=new A.e("body-consent-save",y.O)
D.bZP=new A.e("meal-type",y.O)
D.c_J=new A.e("body-upload",y.O)
D.c0n=new A.e("wellness-prev-day",y.O)
D.c1L=new A.e("pref-weight",y.O)
D.c2n=new A.e("wellness-error",y.O)
D.c3h=new A.e("meal-note",y.O)
D.c3j=new A.e("act-duration",y.O)
D.c3n=new A.e("body-consent",y.O)
D.c3x=new A.e("meal-manual-add",y.O)
D.c3I=new A.e("wellness-delete-all",y.O)
D.c4B=new A.e("pref-retention",y.O)
D.c4G=new A.e("body-compare-result",y.O)
D.c4K=new A.e("wellness-day",y.O)
D.c5e=new A.e("meal-manual",y.O)
D.c5O=new A.e("act-steps",y.O)
D.c7F=new A.e("meal-editor",y.O)
D.c8S=new A.e("wellness-allergen-warnings",y.O)
D.ca3=new A.e("wellness-view",y.O)
D.ca4=new A.e("wellness-week",y.O)
D.cbc=new A.e("act-save",y.O)
D.ccp=new A.e("wellness-add-meal",y.O)
D.cdZ=new A.e("wellness-photo-meal",y.O)
D.cg8=new A.e("pref-body-consent",y.O)
D.chK=new A.e("meal-save",y.O)
D.cls=new A.e("act-kind",y.O)
D.cm2=new A.e("meal-food-search",y.O)
D.cmR=new A.e("meal-preview",y.O)
D.cnx=new A.e("body-gate",y.O)
D.coi=new A.e("meal-photo-result",y.O)
D.coE=new A.e("pref-photo-consent",y.O)
D.cpu=new A.e("body-adult",y.O)
D.cqw=new A.e("act-distance",y.O)
D.cqE=new A.e("photo-consent-grant",y.O)
D.cr8=new A.e("pref-water",y.O)
D.crg=new A.e("body-compare",y.O)
D.cs3=new A.e("pref-save",y.O)
D.csF=new A.e("meal-manual-name",y.O)
D.ctL=new A.e("pref-adult",y.O)
D.cw4=new A.e("wellness-next-day",y.O)
D.cwH=new B.aic(null)})()};
(a=>{a["rDd3QLTd8RqKFrbHftYloSbnJV8="]=a.current})($__dart_deferred_initializers__);