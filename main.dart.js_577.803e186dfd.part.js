((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
evT(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.XU(a2,a1,0,0,0)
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
return new B.XU(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
OI(d){return B.evU(d)},
evU(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$OI=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.egT(d,null),$async$OI)
case 8:x=7
return A.h(f.iK(),$async$OI)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pI(r))
x=10
return A.h(B.egT(d,p),$async$OI)
case 10:x=9
return A.h(f.iK(),$async$OI)
case 9:o=f
x=11
return A.h(o.b.ql(C.EA),$async$OI)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.evT(J.ud(C.cH.gcY(n)),m,l,q,r)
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
return A.p($async$OI,w)},
XU:function XU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ehh(){var x=null,w=y.N
return A.l(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
ef5(){var x=null,w=y.N
return A.l(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
ef4(){var x=y.N
return A.l(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eKa(){var x=y.N
return A.l(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eKu(){var x=y.N
return A.l(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eKv(){var x=y.N
return A.l(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eNx(){var x=y.N
return A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
m1(d){var x,w,v,u=C.h.p(C.i.a8(d)),t=new A.dY("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b1x(d,e){return C.i.a8(d)===C.i.a8(e)?B.m1(d)+" kcal":B.m1(d)+"\u2013"+B.m1(e)+" kcal"},
euJ(d,e,f,g){return new B.zm(null,null,null,g,d,f,e)},
zm:function zm(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pB(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.as){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b1){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a2){w=d.a
x=w
break A}}return x},
a2A(d){var x=null
return""+A.am(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ab(d)-1]},
edA(d){return C.b.S(C.h.p(A.c_(d)),2,"0")+":"+C.b.S(C.h.p(A.cC(d)),2,"0")},
av8(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$av8=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.KX("image/png,image/jpeg,image/webp"),$async$av8)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.HI.l(0,u)){u=A.j(d).e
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
return A.h(B.OI(t),$async$av8)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.j(d).e
u===$&&A.d()
A.ae(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.bi(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$av8,w)},
eAT(){return new B.JK(null)},
Kj:function Kj(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
JK:function JK(d){this.a=d},
asY:function asY(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dAw:function dAw(d,e){this.a=d
this.b=e},
dAA:function dAA(d,e){this.a=d
this.b=e},
dAz:function dAz(d,e){this.a=d
this.b=e},
dAB:function dAB(d){this.a=d},
dAy:function dAy(d){this.a=d},
dAx:function dAx(d,e){this.a=d
this.b=e},
ash:function ash(d,e,f){this.c=d
this.d=e
this.a=f},
asi:function asi(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dva:function dva(d,e){this.a=d
this.b=e},
dv3:function dv3(d,e){this.a=d
this.b=e},
dv8:function dv8(){},
dv6:function dv6(d){this.a=d},
dv7:function dv7(d){this.a=d},
dv9:function dv9(d,e){this.a=d
this.b=e},
dv4:function dv4(d){this.a=d},
dv5:function dv5(d){this.a=d},
dv2:function dv2(d){this.a=d},
dvg:function dvg(d){this.a=d},
dvh:function dvh(d){this.a=d},
dvi:function dvi(d,e){this.a=d
this.b=e},
dvc:function dvc(d){this.a=d},
dvd:function dvd(d){this.a=d},
dve:function dve(){},
dvf:function dvf(d){this.a=d},
dvb:function dvb(d,e,f){this.a=d
this.b=e
this.c=f},
aM2:function aM2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cjD:function cjD(d,e){this.a=d
this.b=e},
cjE:function cjE(d,e){this.a=d
this.b=e},
aZu:function aZu(d,e){this.c=d
this.a=e},
K6:function K6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amB:function amB(d,e,f,g,h,i,j,k){var _=this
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
cK9:function cK9(d){this.a=d},
cJX:function cJX(d,e){this.a=d
this.b=e},
cJW:function cJW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cJY:function cJY(d){this.a=d},
cJZ:function cJZ(d){this.a=d},
cK3:function cK3(){},
cK4:function cK4(d){this.a=d},
cK2:function cK2(d,e){this.a=d
this.b=e},
cK5:function cK5(d,e){this.a=d
this.b=e},
cK1:function cK1(d,e){this.a=d
this.b=e},
cK6:function cK6(d,e){this.a=d
this.b=e},
cK0:function cK0(d,e){this.a=d
this.b=e},
cK7:function cK7(d,e){this.a=d
this.b=e},
cK_:function cK_(d,e){this.a=d
this.b=e},
cK8:function cK8(d){this.a=d},
amC:function amC(d){this.a=d},
amD:function amD(){this.c=this.a=this.d=null},
cKa:function cKa(d,e){this.a=d
this.b=e},
cKf:function cKf(d,e){this.a=d
this.b=e},
cKe:function cKe(d,e,f){this.a=d
this.b=e
this.c=f},
cKc:function cKc(d,e,f){this.a=d
this.b=e
this.c=f},
cKb:function cKb(d){this.a=d},
cKd:function cKd(d,e){this.a=d
this.b=e},
Sp:function Sp(d,e,f){this.c=d
this.d=e
this.a=f},
aSx:function aSx(){this.c=this.a=this.d=null},
d05:function d05(d,e){this.a=d
this.b=e},
d04:function d04(){},
agY:function agY(d){this.a=d},
agZ:function agZ(){this.c=this.a=this.d=null},
bQp:function bQp(d,e){this.a=d
this.b=e},
bQt:function bQt(d,e){this.a=d
this.b=e},
bQs:function bQs(){},
bQu:function bQu(d){this.a=d},
bQr:function bQr(d,e){this.a=d
this.b=e},
bQq:function bQq(d,e,f){this.a=d
this.b=e
this.c=f},
JR:function JR(d,e){this.c=d
this.a=e},
agX:function agX(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bQh:function bQh(d){this.a=d},
bQi:function bQi(d){this.a=d},
bQl:function bQl(d){this.a=d},
bQk:function bQk(d,e){this.a=d
this.b=e},
bQm:function bQm(d){this.a=d},
bQj:function bQj(d,e){this.a=d
this.b=e},
bQn:function bQn(d){this.a=d},
ahQ:function ahQ(d,e,f){this.c=d
this.d=e
this.a=f},
ahR:function ahR(d,e){var _=this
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
c1S:function c1S(d){this.a=d},
c1T:function c1T(d){this.a=d},
c1U:function c1U(d){this.a=d},
c1V:function c1V(d){this.a=d},
c1P:function c1P(d,e,f){this.a=d
this.b=e
this.c=f},
c1Q:function c1Q(d,e){this.a=d
this.b=e},
c1R:function c1R(d,e){this.a=d
this.b=e},
c25:function c25(d){this.a=d},
c24:function c24(d,e){this.a=d
this.b=e},
c26:function c26(d){this.a=d},
c23:function c23(d,e){this.a=d
this.b=e},
c27:function c27(d){this.a=d},
c28:function c28(d){this.a=d},
c22:function c22(d,e){this.a=d
this.b=e},
c29:function c29(d){this.a=d},
c21:function c21(d,e){this.a=d
this.b=e},
c2a:function c2a(d){this.a=d},
c20:function c20(d,e){this.a=d
this.b=e},
c2b:function c2b(d){this.a=d},
c2_:function c2_(d,e){this.a=d
this.b=e},
c2c:function c2c(d,e){this.a=d
this.b=e},
c1X:function c1X(d,e){this.a=d
this.b=e},
c1Y:function c1Y(d,e){this.a=d
this.b=e},
c1W:function c1W(d,e,f){this.a=d
this.b=e
this.c=f},
c1Z:function c1Z(d,e){this.a=d
this.b=e},
aqI:function aqI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqJ:function aqJ(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dh_:function dh_(d){this.a=d},
dh0:function dh0(d,e){this.a=d
this.b=e},
dh7:function dh7(d,e){this.a=d
this.b=e},
dh6:function dh6(d,e,f){this.a=d
this.b=e
this.c=f},
dh8:function dh8(d,e){this.a=d
this.b=e},
dh5:function dh5(d,e,f){this.a=d
this.b=e
this.c=f},
dh9:function dh9(d){this.a=d},
dh4:function dh4(d,e){this.a=d
this.b=e},
dha:function dha(d){this.a=d},
dh3:function dh3(d,e){this.a=d
this.b=e},
dhb:function dhb(d){this.a=d},
dh2:function dh2(d,e){this.a=d
this.b=e},
dhc:function dhc(d){this.a=d},
dh1:function dh1(d,e){this.a=d
this.b=e},
egT(d,e){return A.Fq(d,!0,null,e)},
lX(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.apY:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[113]
F=c[156]
E=c[138]
H=c[177]
I=c[119]
K=c[187]
L=c[163]
M=c[147]
N=c[277]
O=c[210]
B=a.updateHolder(c[14],B)
D=c[276]
B.XU.prototype={
aK(){var x=this
return A.l(["width",x.a,"height",x.b,"brightness",A.TD(C.i.af(x.c,1)),"contrast",A.TD(C.i.af(x.d,1)),"sharpness",A.TD(C.i.af(x.e,1))],y.N,y.K)}}
B.zm.prototype={
aK(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.l(["food_id",w,"grams",t,"source","food_db"],v,u):A.l(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gaaq(){var x,w,v=this,u=v.a
if(u!=null)return u.aqu(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.Kj.prototype={
O(){return"_Tab."+this.b}}
B.JK.prototype={
B(){return new B.asY(D.JF)}}
B.asY.prototype={
V(){var x=this
x.a5()
if(x.e==null&&x.f==null)x.Qi()},
Qi(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Qi=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.lX(o)
x=3
return A.h(t.aXj(),$async$Qi)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dAw(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aXE(),$async$Qi)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ae(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.l(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Qi,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aVV[x]
n.push(A.cN(A.aK(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dAA(v,w),v.d===w,!1,u))}q=A.b([new A.bt(K.wf,q,u,new A.e("wellness-limits",r)),C.v,new A.uF(n,p.a,C.A,8,u),C.F],o)
p=v.f
if(p!=null)q.push(new A.bt(C.P,p,u,D.c_i))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.ash(s,v.gakA(),u)
break
case 1:n=new B.amC(u)
break
case 2:n=D.csz
break
case 3:n=new B.ahQ(s,v.gakA(),u)
break
case 4:n=new B.aqI(s,v.gakA(),new B.dAB(v),u)
break
default:n=u}q.push(new A.f5(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.B,D.c6z,C.d,C.e,0,C.f)},
a4_(d){return this.bLw(d)},
bLw(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a4_=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lX(r).au2(d),$async$a4_)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pB(t)
if(s!=null){r=u.c
r.toString
A.ae(r,s)
v=!1
x=1
break}u.j(new B.dAx(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a4_,w)}}
B.ash.prototype={
B(){var x=new A.aB(Date.now(),0,!1)
return new B.asi(A.bb(A.ad(x),A.ab(x),A.am(x),0,0,0,0))},
Wi(d){return this.d.$1(d)}}
B.asi.prototype={
V(){this.a5()
if(this.e==null)this.hD()},
hD(){var x=this.c
x.toString
this.j(new B.dva(this,B.lX(x)))},
gaBk(){var x=new A.aB(Date.now(),0,!1),w=this.d,v=new A.aB(Date.now(),0,!1)
if(w.A(0,A.bb(A.ad(v),A.ab(v),A.am(v),0,0,0,0)))w=x
else{w=this.d
w=A.bb(A.ad(w),A.ab(w),A.am(w),12,0,0,0)}return w},
Z3(d){return this.bbP(d)},
bbP(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$Z3=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lX(r).aNU(d),$async$Z3)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pB(t)
A.ae(r,s==null?""+d+" ml su eklendi.":s)
u.hD()
case 1:return A.o(v,w)}})
return A.p($async$Z3,w)},
zA(d){return this.bbx(d)},
bbw(){return this.zA(null)},
bbx(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$zA=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.lX(t)
t=v.c
t.toString
x=5
return A.h(A.bM(!0,new B.dv3(v,d),t,y.y),$async$zA)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hD()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.UZ(d.e),$async$zA)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$zA,w)},
og(){return this.bE_()},
bE_(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$og=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eE(null,null,!0,null,new B.dv8(),t,null,!0,!0,y.y),$async$og)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aQN(!0)
x=6
return A.h(u.a.Wi(i),$async$og)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.av8(t),$async$og)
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
o=B.lX(t)
x=8
return A.h(o.nV("meal",r,q),$async$og)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pB(n)
A.ae(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aXW(t,p),$async$og)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.UZ(t),$async$og)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pB(m)
A.ae(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eE(null,null,!0,null,new B.dv9(j,k),t,null,!0,!0,y.y),$async$og)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.zA(k),$async$og)
case 17:x=14
break
case 15:x=18
return A.h(o.UZ(k.e),$async$og)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$og,w)},
Z0(){var x=0,w=A.q(y.H),v=this,u
var $async$Z0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bM(!0,new B.dv2(v),u,y.y),$async$Z0)
case 2:if(e===!0&&v.c!=null)v.hD()
return A.o(null,w)}})
return A.p($async$Z0,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.b0(q,q,q,L.qW,q,q,D.bYk,new B.dvg(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aB(Date.now(),0,!1)
w=x.A(0,A.bb(A.ad(w),A.ab(w),A.am(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.l(["x",B.a2A(x)],y.N,y.X)):B.a2A(x)
x=A.c(x,D.c1z,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aB(Date.now(),0,!1)
t=y.p
w=A.ah(A.b([o,new A.eW(1,C.ba,x,q),A.b0(q,q,q,C.cr,q,q,D.crX,v.A(0,A.bb(A.ad(u),A.ab(u),A.am(u),0,0,0,0))?q:new B.dvh(r),q,q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.cu(F.aY,D.c8T,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbbv(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c9(C.El,D.cap,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbDZ(),q)
s=A.j(d).e
s===$&&A.d()
return A.y(A.b([w,C.p,A.a4(C.x,A.b([x,o,A.c9(D.aFh,D.bR6,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbb6(),q)],t),C.z,q,8,8),C.F,new A.er(r.e,new B.dvi(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gBL(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aM2.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cjD(A.b9(d,C.bh,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b1x(m.c,m.d)
n=o.$5("energy",D.aBL,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.l(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.a8(m.e)
x=C.i.a8(m.f)
w=C.i.a8(m.r)
v=C.i.a8(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aDB,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.m1(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.l(["x",B.m1(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aMk[u]
s=""+t
x.push(A.k_(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cjE(this,t),r,r))}l=o.$6$action("water",D.aEo,"Su",v+" ml",l,new A.G(C.ag,A.a4(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b1x(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.l(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.l(["x",B.m1(v)],y.N,y.X)):""],y.N,y.X))}return A.a4(C.x,A.b([n,k,l,o.$5("activity",D.DX,"Hareket",x,w),o.$5("variety",C.Pv,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.l(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.aZu.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a1(x).i("cP<1>"),x=new A.cP(x,w),x=new A.aH(x,x.gG(0),w.i("aH<aj.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("aj.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a2A(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.l(["meals",p,"x",C.i.a8(o)===C.i.a8(n)?B.m1(o)+" kcal":B.m1(o)+"\u2013"+B.m1(n)+" kcal"],v,u))}k.push(A.aL(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.F(A.b([p,A.a("{x} ml su",A.l(["x",B.m1(r.z)],v,u)),A.a("{activityMin} dk hareket",A.l(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.c6A,C.A,m)}}
B.K6.prototype={
B(){var x=$.H()
return new B.amB(new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),A.b([],y.n),D.aZh)}}
B.amB.prototype={
gamL(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.c_(x)<11)v="breakfast"
else{if(A.c_(x)<16)x="lunch"
else x=A.c_(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
ag(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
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
if(q)r=new B.zm(m,r,o<=0?C.xZ:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zm(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cK9(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.H$=$.H()
u.E$=0}t.P()},
TG(d){return this.bnZ(d)},
bnZ(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$TG=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.lX(s).aTh(d),$async$TG)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cJX(u,t))
case 1:return A.o(v,w)}})
return A.p($async$TG,w)},
bbu(){var x,w,v,u=this,t=u.r.a.a,s=A.cx(A.ap(t,",","."))
t=u.w.a.a
x=A.cx(A.ap(t,",","."))
t=u.x.a.a
w=A.cx(A.ap(t,",","."))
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
return}u.j(new B.cJW(u,s,x,w))},
mx(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mx=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cJY(u))
t=u.c
t.toString
t=B.lX(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gamL()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.atX(n?null:o.a,s,p,j,r,q,m),$async$mx)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cJZ(u))
k=B.pB(l)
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
A.a_(t,!1).a0(!0)
case 1:return A.o(v,w)}})
return A.p($async$mx,w)},
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cF(d,C.xZ,new B.cK3()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.bw,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.gamL()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.ehh(),u=new A.an(u,A.J(u).i("an<1,2>")).gL(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.G,f,t))}u=y.N
v=A.bG(w,x,!0,v,D.bWO,new B.cK4(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Y(f,C.j,!1,f,!0,C.n,f,A.Z(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aK(C.f0,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.ci6,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbS8(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.ag,new A.bt(C.P,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.nE(g.Q,12),t=v.$ti,v=new A.aH(v,v.gG(0),t.i("aH<aj.E>")),r=y.O,t=t.i("aj.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.a8(q.e)+" g"
m=q.e
l=C.i.a8(m)
k=q.aqu(m).a
m=q.aqu(m).b
m=C.i.a8(k)===C.i.a8(m)?B.m1(k)+" kcal":B.m1(k)+"\u2013"+B.m1(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dOk(),A.a1(k).i("a9<1,k>")).F(0,", ")
w.push(A.aL(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cK5(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,N.QA,f))}x.push(new A.aD(f,180,A.bC(w,f,f,f,f,f,!1),f))
x.push(C.bL)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.G(new A.aA(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dI(d,0,y.G),v=J.Q(w.a),w=w.b,t=new A.dz(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aG(A.c4())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gaaq().a
m=i.gaaq().b
n=C.i.a8(n)===C.i.a8(m)?B.m1(n)+" kcal":B.m1(n)+"\u2013"+B.m1(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eX(f,!1,f,D.aIc,f,!1,f,C.h.p(C.i.a8(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a6,f,1,f,!1,new B.cK6(p,g),f,f,f,f,f,C.o,C.q,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.cB():k).e
k===$&&A.d()
x.push(new A.G(C.ag,A.ah(A.b([new A.eb(1,C.aI,n,f),new A.aD(90,f,m,f),A.b0(f,f,f,C.cq,f,f,new A.e("meal-item-remove-"+l,r),new B.cK7(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aD(200,f,A.Y(f,C.j,!1,f,!0,C.n,f,A.Z(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.coD,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.bi("grams",g.r,"gram"),new A.bi("min",g.w,"en az kcal"),new A.bi("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aD(110,f,A.Y(f,C.j,!1,f,!0,C.n,f,A.Z(),o.b,f,f,f,f,f,2,new A.bR(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a5(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c0r,f,f,g.gbbt(),f,f))
x.push(A.hS(A.b([v,A.a4(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.c1Z,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Y(f,C.j,!1,f,!0,C.n,f,A.Z(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c0b,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f))
a1.push(A.at(A.bC(x,f,f,f,f,f,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.l(["x",B.b1x(a0.a,a0.b)],u,y.X)),D.ciU,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a5(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cK8(a4),f,f)
d=g.at
x=d?f:g.gTH()
a1.push(A.ah(A.b([a2,C.ac,A.aC(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.ce3,f,f,f,x,f,f)],a3),C.w,f,C.dm,C.e,0,f))
return A.wn(f,f,new A.bO(D.ama,new A.G(C.r,A.y(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.c4i,C.fN,f,f,f)}}
B.amC.prototype={
B(){return new B.amD()}}
B.amD.prototype={
V(){this.a5()
if(this.d==null)this.hD()},
hD(){this.j(new B.cKa(this,new A.aB(Date.now(),0,!1)))},
pJ(d){return this.bkw(d)},
bkw(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pJ=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.dc(p,null,"meal-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pJ)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.lX(p).aRP(d),$async$pJ)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pB(q)
A.ae(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hD()
case 1:return A.o(v,w)}})
return A.p($async$pJ,w)},
n(d){var x=A.x(d)
return new A.er(this.d,new B.cKf(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gBL(),null,y.P)}}
B.Sp.prototype={
B(){return new B.aSx()}}
B.aSx.prototype={
V(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=B.lX(x).aX7(w.a.c)}},
n(d){var x=A.x(d),w=A.bf(10),v=this.a.d
return A.q_(w,new A.aD(v,v*1.25,A.bV(new B.d05(this,x.ax),this.d,y.v),null),C.aD)}}
B.agY.prototype={
B(){return new B.agZ()}}
B.agZ.prototype={
V(){this.a5()
if(this.d==null)this.hD()},
hD(){this.j(new B.bQp(this,new A.aB(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.cu(F.aY,D.bQX,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bQt(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a4(C.x,A.b([r,A.ln(A.cA(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,x,t,t)],v),C.a9,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.er(u.d,new B.bQu(u),t,u.gBL(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.JR.prototype={
B(){var x=$.H()
return new B.agX(new A.M(new A.ai("30",C.D,C.C),x),new A.M(C.y,x),new A.M(C.y,x))}}
B.agX.prototype={
q(){var x=this,w=x.f,v=w.H$=$.H()
w.E$=0
w=x.r
w.H$=v
w.E$=0
w=x.w
w.H$=v
w.E$=0
x.P()},
mx(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$mx=A.m(function(d,e){if(d===1)return A.n(e,w)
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
break}u.j(new B.bQh(u))
t=u.c
t.toString
t=B.lX(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.atO(A.cx(A.ap(p,",",".")),m,q,r,s,l),$async$mx)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bQi(u))
n=B.pB(o)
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
A.a_(s,!1).a0(!0)
case 1:return A.o(v,w)}})
return A.p($async$mx,w)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.j(d).e
n===$&&A.d()
n=A.c(A.i(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.ef5(),t=new A.an(t,A.J(t).i("an<1,2>")).gL(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.G,o,s))}t=y.N
u=A.bG(w,x,!0,u,D.chy,new B.bQl(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.ef4(),q=new A.an(q,A.J(q).i("an<1,2>")).gL(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.G,o,s))}x=A.bG(w,x,!0,v,D.bPe,new B.bQm(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Y(o,C.j,!1,o,!0,C.n,o,A.Z(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c0d,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Y(o,C.j,!1,o,!0,C.n,o,A.Z(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.cmw,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.Y(o,C.j,!1,o,!0,C.n,o,A.Z(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c2v,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)],s),C.w,o,C.d,C.H,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a5(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bQn(d),o,o)
x=p.x?o:p.gTH()
w=A.j(d).e
w===$&&A.d()
return A.bF(A.b([v,A.aC(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.u,o,o,D.c7H,o,o,o,x,o,o)],s),new A.aD(420,o,t,o),o,D.bOA,!0,n)}}
B.ahQ.prototype={
B(){return new B.ahR(A.aM(y.N),D.aZg)},
Wi(d){return this.d.$1(d)}}
B.ahR.prototype={
gaNi(){var x=this.a.c
return x.e&&x.r},
V(){var x=this
x.a5()
if(x.d==null&&x.gaNi())x.hD()},
hD(){return this.j(new B.c1S(this))},
BM(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$BM=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.av8(j),$async$BM)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c1T(u))
j=u.c
j.toString
p=B.lX(j)
x=4
return A.h(p.nV("body",s,r),$async$BM)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c1U(u))
j=u.c
j.toString
n=B.pB(o)
A.ae(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aNI(u.x,u.y,u.z,j,m,q,new A.aB(n,0,!1)),$async$BM)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.UZ(j),$async$BM)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c1V(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b3(k)
A.ae(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.l(["x",n.F(k," ")],y.N,y.X)))}else{j.toString
n=B.pB(l)
A.ae(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hD()
case 1:return A.o(v,w)}})
return A.p($async$BM,w)},
a5J(d){return this.bi_(d)},
bi_(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a5J=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.Q(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.lX(t).aQh(p[1].a,p[0].a),$async$a5J)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c1P(s,u,p))}else{p=B.pB(q)
A.ae(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a5J,w)},
pJ(d){return this.bkt(d)},
bkt(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pJ=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.dc(p,null,"body-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pJ)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.lX(p).aRN(d),$async$pJ)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pB(q)
A.ae(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c1Q(u,d))
u.hD()
case 1:return A.o(v,w)}})
return A.p($async$pJ,w)},
a5K(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.an(f,A.J(f).i("an<1,2>")).gL(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.G,u,w))}return new A.aD(190,u,A.bG(t,g,!0,s,new A.e(d,y.O),new B.c1R(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaNi()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fA(C.A,m,m,D.clv,new B.c25(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c26(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fA(C.A,m,m,D.c0h,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.l(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c27(n):m
t=A.j(d).e
t===$&&A.d()
return A.y(A.b([new A.bt(C.qL,x,m,m),C.v,w,v,A.aC(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.u,m,m,D.bV4,m,m,m,u,m,m)],y.p),C.m,D.cjz,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a5K("body-pose","Poz",B.eKa(),n.w,new B.c28(n))
t=n.a5K("body-distance","Kamera mesafesi",B.eKu(),n.x,new B.c29(n))
s=n.a5K("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eKv(),n.y,new B.c2a(n))
r=n.a5K("body-lighting",A.a("I\u015f\u0131k",m),B.eNx(),n.z,new B.c2b(n))
q=n.at
p=q?m:n.gbS9()
o=y.p
return A.y(A.b([new A.bt(C.qL,x,m,new A.e("body-limits",y.O)),C.v,w,C.J,v,C.p,A.a4(C.x,A.b([u,t,s,r,A.cu(D.aG6,D.bXH,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a8G,m,8,12),C.F,new A.er(n.d,new B.c2c(n,k),m,n.gBL(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.aqI.prototype={
B(){return new B.aqJ()},
Wi(d){return this.d.$1(d)},
c3k(){return this.e.$0()}}
B.aqJ.prototype={
gjh(){var x=this.d
return x===$?this.d=this.a.c:x},
gamJ(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.M(new A.ai(x,C.D,C.C),$.H())}return w},
gamK(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.af(x,1)
if(x==null)x=""
w=$.H()
v.f!==$&&A.az()
u=v.f=new A.M(new A.ai(x,C.D,C.C),w)}return u},
q(){var x=this.gamJ(),w=$.H()
x.H$=w
x.E$=0
x=this.gamK()
x.H$=w
x.E$=0
this.P()},
mx(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mx=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gamJ()
r=A.b4(C.b.t(s.a.a),null)
q=C.b.t(u.gamK().a.a)
p=A.cx(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ae(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjh().bXs(new B.dh_(r),new B.dh0(u,p))
x=3
return A.h(u.a.Wi(t),$async$mx)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
A.ae(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mx,w)},
OG(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$OG=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.dc(o,null,"wellness-delete-all-confirm",A.i(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$OG)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.lX(o).aRL(),$async$OG)
case 4:q=e
if(u.c==null){x=1
break}p=B.pB(q)
o=u.c
o.toString
t=p==null
A.ae(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.c3k()
case 1:return A.o(v,w)}})
return A.p($async$OG,w)},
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
t.push(A.eq(f,new A.e("pref-allergen-"+p,r),o,new B.dh7(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a4(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b3b[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.eq(f,new A.e("pref-diet-"+m,r),l,new B.dh8(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a4(C.x,o,C.z,f,6,6)
o=g.gamJ()
l=A.j(a0).e
l===$&&A.d()
l=A.Y(f,C.j,!1,f,!0,C.n,f,A.Z(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cn8,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)
o=g.gjh()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.F,s,C.p,r,C.F,new A.aD(320,f,l,f),C.F,A.fA(C.A,f,f,D.cpI,new B.dh9(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjh().e){d=g.gamK()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.aw,new A.aD(320,f,A.Y(f,C.j,!1,f,!0,C.n,f,A.Z(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.bZG,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f),f))}d=g.gjh()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cS(C.A,f,D.ckF,new B.dha(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjh()
v=g.gjh().e?new B.dhb(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cS(C.A,f,D.ccv,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjh()
v=A.b([],y.t)
for(s=y.S,r=A.bQ([30,90,180,365,g.gjh().w],s),r=A.e3(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.l(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.G,f,j))}o.push(A.ah(A.b([d,I.fi(f,!1,!1,v,D.c1r,new B.dhc(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.F)
d=A.j(a0).e
d===$&&A.d()
o.push(A.aC(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.co1,f,f,f,g.gTH(),f,f))
o.push(C.br)
o.push(C.bL)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.wV(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c9(D.aF9,D.c0B,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbkB(),x))
return A.y(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","K6(v)","JR(v)","A<C>(At)","A<~>(E)","A<~>({photo:Hr?})","A<~>(k)"])
B.dAw.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pB(x)},
$S:0}
B.dAA.prototype={
$1(d){var x=this.a
return x.j(new B.dAz(x,this.b))},
$S:2}
B.dAz.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dAB.prototype={
$0(){var x=this.a
x.j(new B.dAy(x))},
$S:0}
B.dAy.prototype={
$0(){var x=this.a
x.e=C.a8E
x.d=D.JF;++x.w},
$S:0}
B.dAx.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dva.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.avQ(w.d.ar(-5184e8),w.d)
x=w.d
w.f=v.b_l(x,x.ar(864e8))},
$S:0}
B.dv3.prototype={
$1(d){return new B.K6(this.a.gaBk(),null,this.b,null)},
$S:z+2}
B.dv8.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a5(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dv6(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bF(A.b([w,A.aC(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.u,u,u,D.cmE,u,u,u,new B.dv7(d),u,u)],y.p),new A.aD(520,u,x,u),u,u,!0,t)},
$S:39}
B.dv6.prototype={
$0(){return A.a_(this.a,!1).a0(!1)},
$S:0}
B.dv7.prototype={
$0(){return A.a_(this.a,!1).a0(!0)},
$S:0}
B.dv9.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.q_(A.bf(12),A.dWN(x.b,r,C.dA,!1,180,r,r),C.aD),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.G(C.bM,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.a8(w.c)
w=C.i.af(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.l(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cq(A.y(u,C.m,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.Z)
x=A.j(d).e
x===$&&A.d()
x=A.a5(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dv4(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.bF(A.b([x,A.aC(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.u,r,r,D.bTl,r,r,r,new B.dv5(d),r,r)],v),u,r,D.ckk,!1,q)},
$S:39}
B.dv4.prototype={
$0(){return A.a_(this.a,!1).a0(!1)},
$S:0}
B.dv5.prototype={
$0(){return A.a_(this.a,!1).a0(!0)},
$S:0}
B.dv2.prototype={
$1(d){return new B.JR(this.a.gaBk(),null)},
$S:z+3}
B.dvg.prototype={
$0(){var x=this.a
x.d=x.d.ar(-864e8)
x.hD()},
$S:0}
B.dvh.prototype={
$0(){var x=this.a
x.d=x.d.ar(864e8)
x.hD()},
$S:0}
B.dvi.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a6M(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaJ(u),s=this.a,r=y.p,q=A.b([new B.aM2(t,s.a.c.c,s.gbbO(),v)],r),p=e.b
if(C.c.a7(p,new B.dvc(s))){x=A.a1(p)
w=x.i("eR<1,k>")
C.c.v(q,A.b([C.v,new A.bt(M.iY,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.l(["x",A.e7(new A.eR(new A.a6(p,new B.dvd(s),x.i("a6<1>")),new B.dve(),w),w.i("aa.E")).F(0,", ")],y.N,y.X)),v,D.c5t)],r))}q.push(C.v)
q.push(new A.er(s.f,new B.dvf(s),v,v,v,y.l))
q.push(C.F)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.l(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.aZu(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.B,v,C.d,C.e,0,C.f)},
$S:1930}
B.dvc.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:429}
B.dvd.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:429}
B.dve.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1932}
B.dvf.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b3(e)
if(q.gab(e))q=C.a1
else{x=A.b([],y.p)
for(q=q.gL(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.aBq(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.c_(s)),2,"0")+":"+C.b.S(C.h.p(A.cC(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dvb(v,d,u),r,!1))}q=A.a4(C.x,x,C.z,r,6,6)}return q},
$S:1933}
B.dvb.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lX(s).aRV(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pB(r)
A.ae(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hD()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cjD.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.ah(A.b([A.aK(e,w.ax.b,x,x,18),C.ac,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aD(this.a,x,A.aS(new A.G(C.K,A.y(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1934}
B.cjE.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cK9.prototype={
$1(d){return this.a.TG("")},
$S:7}
B.cJX.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pB(x)},
$S:0}
B.cJW.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.euJ(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bL(C.aG)},
$S:0}
B.cJY.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cJZ.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cK3.prototype={
$2(d,e){return new A.B(d.a+e.gaaq().a,d.b+e.gaaq().b)},
$S:1935}
B.cK4.prototype={
$1(d){var x=this.a
return x.j(new B.cK2(x,d))},
$S:4}
B.cK2.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gamL():w},
$S:0}
B.cK5.prototype={
$0(){var x=this.a
return x.j(new B.cK1(x,this.b))},
$S:0}
B.cK1.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zm(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cK6.prototype={
$1(d){var x=A.cx(d)
if(x==null||x<=0)return
this.b.j(new B.cK0(this.a,x))},
$S:3}
B.cK0.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cK7.prototype={
$0(){var x=this.b
return x.j(new B.cK_(this.a,x))},
$S:0}
B.cK_.prototype={
$0(){return C.c.ff(this.b.z,this.a.b)},
$S:0}
B.cK8.prototype={
$0(){return A.a_(this.a,!1).a0(!1)},
$S:0}
B.cKa.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lX(v).aVV(A.bb(A.ad(x),A.ab(x),A.am(x),0,0,0,0).ar(-5184e8),A.bb(A.ad(x),A.ab(x),A.am(x),0,0,0,0).ar(864e8))},
$S:0}
B.cKf.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bt(C.P,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bc(e,new B.cKe(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1936}
B.cKe.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.avZ,new B.Sp(l,72,q),q))
l=d.c
x=B.ehh().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a2A(x)+" "+B.edA(x)+" \xb7 "+B.b1x(d.gc1I(),d.gc1H()),q,q,q,q,q,w.x,q,q,q),C.J],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.a8(u.c)
s=u.d
r=u.e
s=C.i.a8(s)===C.i.a8(r)?B.m1(s)+" kcal":B.m1(s)+"\u2013"+B.m1(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.at(A.y(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.b0(q,q,q,H.ew,q,q,new A.e("meal-edit-"+p,o),new B.cKc(x,n,d),q,q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.b0(q,q,q,E.dI,q,q,new A.e("meal-delete-"+p,o),new B.cKd(x,d),q,q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.G(C.ad,A.ah(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aw,q)},
$S:1937}
B.cKc.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bM(!0,new B.cKb(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hD()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cKb.prototype={
$1(d){var x=this.a
return new B.K6(x.b,x,null,null)},
$S:z+2}
B.cKd.prototype={
$0(){return this.a.pJ(this.b)},
$S:0}
B.d05.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.t_(u.a,v,C.i.a8(this.a.a.d*A.b9(d,C.dw,y.w).w.b),new B.d04(),C.dA,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.BQ(v,w==null?x.k2:w,!0)
break A}x=C.j0
break A}return x},
$S:1938}
B.d04.prototype={
$3(d,e,f){return C.j0},
$S:128}
B.bQp.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lX(v).aNF(A.bb(A.ad(x),A.ab(x),A.am(x),0,0,0,0).ar(-11232e8),A.bb(A.ad(x),A.ab(x),A.am(x),0,0,0,0).ar(864e8))},
$S:0}
B.bQt.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bM(!0,new B.bQs(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hD()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bQs.prototype={
$1(d){return new B.JR(new A.aB(Date.now(),0,!1),null)},
$S:z+3}
B.bQu.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bt(C.P,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bc(e,new B.bQr(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:1939}
B.bQr.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.ef5().h(0,r)
r=q==null?r:q
q=d.d
x=B.ef4().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.l(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a2A(r)+" "+B.edA(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.af(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.l(["x",B.m1(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.l(["x",B.b1x(d.w,d.x)],x,w)))
r=A.c(C.c.F(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aS(A.aL(!1,u,u,u,!0,u,u,u,!0,u,u,D.aFy,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.b0(u,u,u,E.dI,u,u,new A.e("activity-delete-"+t,s),new B.bQq(this.a,x,d),u,u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aw,u)},
$S:1940}
B.bQq.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lX(s).aRK(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pB(r)
A.ae(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hD()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bQh.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bQi.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bQl.prototype={
$1(d){var x=this.a
return x.j(new B.bQk(x,d))},
$S:4}
B.bQk.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bQm.prototype={
$1(d){var x=this.a
return x.j(new B.bQj(x,d))},
$S:4}
B.bQj.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bQn.prototype={
$0(){return A.a_(this.a,!1).a0(!1)},
$S:0}
B.c1S.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.lX(w).aP2()},
$S:0}
B.c1T.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c1U.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c1V.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c1P.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a1(x).i("cP<1>")
x=A.a0(new A.cP(x,w),w.i("aj.E"))
v.r=x},
$S:0}
B.c1Q.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c1R.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c25.prototype={
$1(d){var x=this.a
return x.j(new B.c24(x,d))},
$S:18}
B.c24.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c26.prototype={
$1(d){var x=this.a
return x.j(new B.c23(x,d))},
$S:18}
B.c23.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c27.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.Wi(t.c.aQS(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hD()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c28.prototype={
$1(d){var x=this.a
return x.j(new B.c22(x,d))},
$S:3}
B.c22.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c29.prototype={
$1(d){var x=this.a
return x.j(new B.c21(x,d))},
$S:3}
B.c21.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c2a.prototype={
$1(d){var x=this.a
return x.j(new B.c20(x,d))},
$S:3}
B.c20.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c2b.prototype={
$1(d){var x=this.a
return x.j(new B.c2_(x,d))},
$S:3}
B.c2_.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c2c.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b3(a3)
if(a1.gab(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bt(C.P,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.at(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.l(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c1X(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.ah(A.b([t,A.ek(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cng,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gL(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.Sp(o.c,184,e),C.a0,A.c(B.a2A(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.l(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.l(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.l(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.U(q)
k=k==null?e:k.f
k=(k==null?$.cB():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.U(q)
i=i==null?e:i.f
i=(i==null?$.cB():i).e
i===$&&A.d()
m.push(A.ah(A.b([new A.M4(l,new B.c1Y(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a8K,new A.e("body-select-"+n,t)),k,C.hn,A.b0(e,e,e,E.dI,e,e,new A.e("body-delete-"+n,t),new B.c1Z(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aD(200,e,new A.bB(e,e,e,e,C.A,new A.G(C.et,A.y(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a4(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghL(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.l(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.G(C.bw,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.bw,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.Sp(g.c,160,e),A.c(B.a2A(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a4(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.F,A.aS(new A.G(C.K,A.y(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c1v,C.A,e)],d))}return A.y(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1941}
B.c1X.prototype={
$0(){return this.a.a5J(this.b)},
$S:0}
B.c1Y.prototype={
$1(d){var x=this.a
return x.j(new B.c1W(x,d,this.b))},
$S:18}
B.c1W.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c1Z.prototype={
$0(){return this.a.pJ(this.b)},
$S:0}
B.dh_.prototype={
$0(){return this.a},
$S:1942}
B.dh0.prototype={
$0(){return this.a.gjh().e?this.b:null},
$S:551}
B.dh7.prototype={
$1(d){var x=this.a
return x.j(new B.dh6(x,d,this.b))},
$S:2}
B.dh6.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjh()
if(r.b){x=A.a0(q.gjh().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjh().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bW9(x)},
$S:0}
B.dh8.prototype={
$1(d){var x=this.a
return x.j(new B.dh5(x,d,this.b))},
$S:2}
B.dh5.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjh()
if(r.b){x=A.a0(q.gjh().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjh().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bWf(x)},
$S:0}
B.dh9.prototype={
$1(d){var x=this.a
return x.j(new B.dh4(x,d))},
$S:18}
B.dh4.prototype={
$0(){var x=this.a,w=x.gjh(),v=this.b===!0
return x.d=w.aQS(v,v&&null)},
$S:0}
B.dha.prototype={
$1(d){var x=this.a
return x.j(new B.dh3(x,d))},
$S:2}
B.dh3.prototype={
$0(){var x=this.a
return x.d=x.gjh().aQN(this.b)},
$S:0}
B.dhb.prototype={
$1(d){var x=this.a
return x.j(new B.dh2(x,d))},
$S:2}
B.dh2.prototype={
$0(){var x=this.a
return x.d=x.gjh().bWb(this.b)},
$S:0}
B.dhc.prototype={
$1(d){var x=this.a
return x.j(new B.dh1(x,d))},
$S:52}
B.dh1.prototype={
$0(){var x=this.a
return x.d=x.gjh().bWU(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.asY.prototype,"gakA","a4_",4)
var u
w(u=B.asi.prototype,"gBL","hD",1)
x(u,"gbbO","Z3",5)
v(u,"gbbv",0,0,null,["$1$photo","$0"],["zA","bbw"],6,0,0)
w(u,"gbDZ","og",0)
w(u,"gbb6","Z0",0)
x(u=B.amB.prototype,"gbS8","TG",7)
w(u,"gbbt","bbu",1)
w(u,"gTH","mx",0)
w(B.amD.prototype,"gBL","hD",1)
w(B.agZ.prototype,"gBL","hD",1)
w(B.agX.prototype,"gTH","mx",0)
w(u=B.ahR.prototype,"gBL","hD",1)
w(u,"gbS9","BM",0)
w(u=B.aqJ.prototype,"gTH","mx",0)
w(u,"gbkB","OG",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.XU,B.zm])
w(B.Kj,A.iT)
x(A.D,[B.JK,B.ash,B.K6,B.amC,B.Sp,B.agY,B.JR,B.ahQ,B.aqI])
x(A.F,[B.asY,B.asi,B.amB,B.amD,B.aSx,B.agZ,B.agX,B.ahR,B.aqJ])
x(A.dx,[B.dAw,B.dAz,B.dAB,B.dAy,B.dAx,B.dva,B.dv6,B.dv7,B.dv4,B.dv5,B.dvg,B.dvh,B.dvb,B.cjE,B.cJX,B.cJW,B.cJY,B.cJZ,B.cK2,B.cK5,B.cK1,B.cK0,B.cK7,B.cK_,B.cK8,B.cKa,B.cKc,B.cKd,B.bQp,B.bQt,B.bQq,B.bQh,B.bQi,B.bQk,B.bQj,B.bQn,B.c1S,B.c1T,B.c1U,B.c1V,B.c1P,B.c1Q,B.c24,B.c23,B.c27,B.c22,B.c21,B.c20,B.c2_,B.c1X,B.c1W,B.c1Z,B.dh_,B.dh0,B.dh6,B.dh5,B.dh4,B.dh3,B.dh2,B.dh1])
x(A.d5,[B.dAA,B.dv3,B.dv8,B.dv9,B.dv2,B.dvc,B.dvd,B.dve,B.cjD,B.cK9,B.cK4,B.cK6,B.cKe,B.cKb,B.d04,B.bQs,B.bQr,B.bQl,B.bQm,B.c1R,B.c25,B.c26,B.c28,B.c29,B.c2a,B.c2b,B.c1Y,B.dh7,B.dh8,B.dh9,B.dha,B.dhb,B.dhc])
x(A.ep,[B.dvi,B.dvf,B.cK3,B.cKf,B.d05,B.bQu,B.c2c])
x(A.N,[B.aM2,B.aZu])})()
A.d2(b.typeUniverse,JSON.parse('{"ash":{"D":[],"r":[]},"K6":{"D":[],"r":[]},"amC":{"D":[],"r":[]},"Sp":{"D":[],"r":[]},"agY":{"D":[],"r":[]},"JR":{"D":[],"r":[]},"ahQ":{"D":[],"r":[]},"aqI":{"D":[],"r":[]},"JK":{"D":[],"r":[]},"asY":{"F":["JK"]},"asi":{"F":["ash"]},"aM2":{"N":[],"r":[]},"aZu":{"N":[],"r":[]},"amB":{"F":["K6"]},"amD":{"F":["amC"]},"aSx":{"F":["Sp"]},"agZ":{"F":["agY"]},"agX":{"F":["JR"]},"ahR":{"F":["ahQ"]},"aqJ":{"F":["aqI"]}}'))
var y=(function rtii(){var x=A.T
return{T:x("pO"),f:x("jH"),r:x("ay<k>"),c:x("ay<E>"),W:x("z<wa>"),I:x("z<ay<k>>"),t:x("z<ay<E>>"),n:x("z<zm>"),s:x("z<k>"),p:x("z<r>"),G:x("zm"),z:x("t9"),w:x("hA"),K:x("R"),k:x("er<u<pO>>"),V:x("er<u<wa>>"),P:x("er<u<t9>>"),l:x("er<u<As>>"),m:x("er<Ez>"),v:x("U<k>"),N:x("k"),O:x("e<k>"),o:x("agG"),y:x("C"),A:x("@"),S:x("E"),X:x("R?"),E:x("XU?"),U:x("+(lW,k,XU)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ama=new A.aT(0,1/0,0,820)
D.avZ=new A.aA(0,0,12,0)
D.aBL=new A.V(61818,"MaterialIcons",!1)
D.DX=new A.V(63165,"MaterialIcons",!1)
D.aDB=new A.V(983193,"MaterialIcons",!1)
D.aEo=new A.V(984725,"MaterialIcons",!1)
D.aBm=new A.V(61352,"MaterialIcons",!1)
D.aF9=new A.aI(D.aBm,null,null,null,null)
D.aD2=new A.V(63160,"MaterialIcons",!1)
D.aFh=new A.aI(D.aD2,null,null,null,null)
D.aFy=new A.aI(D.DX,null,null,null,null)
D.aE4=new A.V(983659,"MaterialIcons",!1)
D.aG6=new A.aI(D.aE4,null,null,null,null)
D.aIc=new A.bR(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aMk=x([200,500],A.T("z<E>"))
D.aCt=new A.V(62541,"MaterialIcons",!1)
D.JF=new B.Kj("Bug\xfcn",D.aCt,0,"today")
D.cvW=new B.Kj("\xd6\u011f\xfcnler",C.hT,1,"meals")
D.cvU=new B.Kj("Hareket",D.DX,2,"activity")
D.cvT=new B.Kj("V\xfccut foto\u011fraflar\u0131",C.DJ,3,"body")
D.cvV=new B.Kj("Ayarlar",C.wy,4,"settings")
D.aVV=x([D.JF,D.cvW,D.cvU,D.cvT,D.cvV],A.T("z<Kj>"))
D.aZg=x([],y.W)
D.aZh=x([],A.T("z<GQ>"))
D.b3b=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bOA=new A.e("activity-editor",y.O)
D.bPe=new A.e("act-intensity",y.O)
D.bQX=new A.e("activity-add",y.O)
D.bR6=new A.e("wellness-add-activity",y.O)
D.bTl=new A.e("meal-photo-continue",y.O)
D.bV4=new A.e("body-consent-save",y.O)
D.bWO=new A.e("meal-type",y.O)
D.bXH=new A.e("body-upload",y.O)
D.bYk=new A.e("wellness-prev-day",y.O)
D.bZG=new A.e("pref-weight",y.O)
D.c_i=new A.e("wellness-error",y.O)
D.c0b=new A.e("meal-note",y.O)
D.c0d=new A.e("act-duration",y.O)
D.c0h=new A.e("body-consent",y.O)
D.c0r=new A.e("meal-manual-add",y.O)
D.c0B=new A.e("wellness-delete-all",y.O)
D.c1r=new A.e("pref-retention",y.O)
D.c1v=new A.e("body-compare-result",y.O)
D.c1z=new A.e("wellness-day",y.O)
D.c1Z=new A.e("meal-manual",y.O)
D.c2v=new A.e("act-steps",y.O)
D.c4i=new A.e("meal-editor",y.O)
D.c5t=new A.e("wellness-allergen-warnings",y.O)
D.c6z=new A.e("wellness-view",y.O)
D.c6A=new A.e("wellness-week",y.O)
D.c7H=new A.e("act-save",y.O)
D.c8T=new A.e("wellness-add-meal",y.O)
D.cap=new A.e("wellness-photo-meal",y.O)
D.ccv=new A.e("pref-body-consent",y.O)
D.ce3=new A.e("meal-save",y.O)
D.chy=new A.e("act-kind",y.O)
D.ci6=new A.e("meal-food-search",y.O)
D.ciU=new A.e("meal-preview",y.O)
D.cjz=new A.e("body-gate",y.O)
D.ckk=new A.e("meal-photo-result",y.O)
D.ckF=new A.e("pref-photo-consent",y.O)
D.clv=new A.e("body-adult",y.O)
D.cmw=new A.e("act-distance",y.O)
D.cmE=new A.e("photo-consent-grant",y.O)
D.cn8=new A.e("pref-water",y.O)
D.cng=new A.e("body-compare",y.O)
D.co1=new A.e("pref-save",y.O)
D.coD=new A.e("meal-manual-name",y.O)
D.cpI=new A.e("pref-adult",y.O)
D.crX=new A.e("wellness-next-day",y.O)
D.csz=new B.agY(null)})()};
(a=>{a["SCBRTZcnUm4MHKEbTMUp3MDU0Dk="]=a.current})($__dart_deferred_initializers__);