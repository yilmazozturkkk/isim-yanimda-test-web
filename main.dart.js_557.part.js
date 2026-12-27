((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
euV(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.WW(a2,a1,0,0,0)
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
return new B.WW(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
O9(d){return B.euW(d)},
euW(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$O9=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.eg8(d,null),$async$O9)
case 8:x=7
return A.h(f.jS(),$async$O9)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.p0(r))
x=10
return A.h(B.eg8(d,p),$async$O9)
case 10:x=9
return A.h(f.jS(),$async$O9)
case 9:o=f
x=11
return A.h(o.b.rm(C.FM),$async$O9)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.euV(J.tf(C.cS.ge5(n)),m,l,q,r)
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
return A.p($async$O9,w)},
WW:function WW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eMR(){var x=null,w=y.N
return A.k(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
eep(){var x=null,w=y.N
return A.k(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
eHY(){var x=y.N
return A.k(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eJe(){var x=y.N
return A.k(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eJx(){var x=y.N
return A.k(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eJy(){var x=y.N
return A.k(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eMw(){var x=y.N
return A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
j6(d){var x,w,v,u=C.h.m(C.i.ac(d)),t=new A.dZ("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a8(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.m(0)},
e0s(d,e){return C.i.ac(d)===C.i.ac(e)?B.j6(d)+" kcal":B.j6(d)+"\u2013"+B.j6(e)+" kcal"},
etO(d,e,f,g){return new B.yo(null,null,null,g,d,f,e)},
yo:function yo(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
oV(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.as){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b2){x=A.a("Oturum a\xe7man\u0131z gerekiyor.",null)
break A}if(d instanceof A.a3){w=d.a
x=w
break A}}return x},
iu(d,e){var x=null,w=A.dp(d)
return w==null?x:w.ab(A.aS(x,x,x,x,x,C.j,x,A.c(e,x,x,x,x,x,x,x,x,x),x,C.H,x,x,x,x,x,x,x,x,x,x))},
a1o(d){var x=null
return""+A.ae(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.a7(d)-1]},
aud(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$aud=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.Kr("image/png,image/jpeg,image/webp"),$async$aud)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.IL.l(0,u)){u=A.j(d).e
u===$&&A.d()
B.iu(d,A.i(u,"wellness.yalnizcaJpegPngVeya",null))
v=null
x=1
break}t=r.c
if(t.length>5242880){u=A.j(d).e
u===$&&A.d()
B.iu(d,A.i(u,"wellness.fotografEnFazla5",null))
v=null
x=1
break}x=4
return A.h(B.O9(t),$async$aud)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.j(d).e
u===$&&A.d()
B.iu(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.bh(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$aud,w)},
ezV(){return new B.Ja(null)},
JJ:function JJ(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Ja:function Ja(d){this.a=d},
as4:function as4(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dAJ:function dAJ(d,e){this.a=d
this.b=e},
dAN:function dAN(d,e){this.a=d
this.b=e},
dAM:function dAM(d,e){this.a=d
this.b=e},
dAO:function dAO(d){this.a=d},
dAL:function dAL(d){this.a=d},
dAK:function dAK(d,e){this.a=d
this.b=e},
aro:function aro(d,e,f){this.c=d
this.d=e
this.a=f},
arp:function arp(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dvt:function dvt(d,e){this.a=d
this.b=e},
dvm:function dvm(d,e){this.a=d
this.b=e},
dvr:function dvr(){},
dvp:function dvp(d){this.a=d},
dvq:function dvq(d){this.a=d},
dvs:function dvs(d,e){this.a=d
this.b=e},
dvn:function dvn(d){this.a=d},
dvo:function dvo(d){this.a=d},
dvl:function dvl(d){this.a=d},
dvz:function dvz(d){this.a=d},
dvA:function dvA(d){this.a=d},
dvB:function dvB(d,e){this.a=d
this.b=e},
dvv:function dvv(d){this.a=d},
dvw:function dvw(d){this.a=d},
dvx:function dvx(){},
dvy:function dvy(d){this.a=d},
dvu:function dvu(d,e,f){this.a=d
this.b=e
this.c=f},
aQb:function aQb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cmv:function cmv(d,e){this.a=d
this.b=e},
cmw:function cmw(d,e){this.a=d
this.b=e},
b2I:function b2I(d,e){this.c=d
this.a=e},
Jw:function Jw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alO:function alO(d,e,f,g,h,i,j,k){var _=this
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
cLw:function cLw(d){this.a=d},
cLj:function cLj(d,e){this.a=d
this.b=e},
cLi:function cLi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cLk:function cLk(d){this.a=d},
cLl:function cLl(d){this.a=d},
cLq:function cLq(){},
cLr:function cLr(d){this.a=d},
cLp:function cLp(d,e){this.a=d
this.b=e},
cLs:function cLs(d,e){this.a=d
this.b=e},
cLo:function cLo(d,e){this.a=d
this.b=e},
cLt:function cLt(d,e){this.a=d
this.b=e},
cLn:function cLn(d,e){this.a=d
this.b=e},
cLu:function cLu(d,e){this.a=d
this.b=e},
cLm:function cLm(d,e){this.a=d
this.b=e},
cLv:function cLv(d){this.a=d},
alP:function alP(d){this.a=d},
alQ:function alQ(){this.c=this.a=this.d=null},
cLA:function cLA(d,e){this.a=d
this.b=e},
cLz:function cLz(d){this.a=d},
cLx:function cLx(d){this.a=d},
cLy:function cLy(d){this.a=d},
cLE:function cLE(d,e){this.a=d
this.b=e},
cLC:function cLC(d,e,f){this.a=d
this.b=e
this.c=f},
cLB:function cLB(d){this.a=d},
cLD:function cLD(d,e){this.a=d
this.b=e},
RJ:function RJ(d,e,f){this.c=d
this.d=e
this.a=f},
aWM:function aWM(){this.c=this.a=this.d=null},
d19:function d19(d,e){this.a=d
this.b=e},
d18:function d18(){},
agc:function agc(d){this.a=d},
agd:function agd(){this.c=this.a=this.d=null},
bTL:function bTL(d,e){this.a=d
this.b=e},
bTO:function bTO(d,e){this.a=d
this.b=e},
bTN:function bTN(){},
bTP:function bTP(d){this.a=d},
bTM:function bTM(d,e,f){this.a=d
this.b=e
this.c=f},
Jh:function Jh(d,e){this.c=d
this.a=e},
agb:function agb(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bTD:function bTD(d){this.a=d},
bTE:function bTE(d){this.a=d},
bTH:function bTH(d){this.a=d},
bTG:function bTG(d,e){this.a=d
this.b=e},
bTI:function bTI(d){this.a=d},
bTF:function bTF(d,e){this.a=d
this.b=e},
bTJ:function bTJ(d){this.a=d},
ah3:function ah3(d,e,f){this.c=d
this.d=e
this.a=f},
ah4:function ah4(d,e){var _=this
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
c5_:function c5_(d){this.a=d},
c50:function c50(d){this.a=d},
c51:function c51(d){this.a=d},
c52:function c52(d){this.a=d},
c4U:function c4U(d,e,f){this.a=d
this.b=e
this.c=f},
c4X:function c4X(){},
c4V:function c4V(d){this.a=d},
c4W:function c4W(d){this.a=d},
c4Y:function c4Y(d,e){this.a=d
this.b=e},
c4Z:function c4Z(d,e){this.a=d
this.b=e},
c5d:function c5d(d){this.a=d},
c5c:function c5c(d,e){this.a=d
this.b=e},
c5e:function c5e(d){this.a=d},
c5b:function c5b(d,e){this.a=d
this.b=e},
c5f:function c5f(d){this.a=d},
c5g:function c5g(d){this.a=d},
c5a:function c5a(d,e){this.a=d
this.b=e},
c5h:function c5h(d){this.a=d},
c59:function c59(d,e){this.a=d
this.b=e},
c5i:function c5i(d){this.a=d},
c58:function c58(d,e){this.a=d
this.b=e},
c5j:function c5j(d){this.a=d},
c57:function c57(d,e){this.a=d
this.b=e},
c5k:function c5k(d,e){this.a=d
this.b=e},
c54:function c54(d,e){this.a=d
this.b=e},
c55:function c55(d,e){this.a=d
this.b=e},
c53:function c53(d,e,f){this.a=d
this.b=e
this.c=f},
c56:function c56(d,e){this.a=d
this.b=e},
apP:function apP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apQ:function apQ(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dhr:function dhr(d){this.a=d},
dhs:function dhs(d,e){this.a=d
this.b=e},
dhq:function dhq(){},
dho:function dho(d){this.a=d},
dhp:function dhp(d){this.a=d},
dhz:function dhz(d,e){this.a=d
this.b=e},
dhy:function dhy(d,e,f){this.a=d
this.b=e
this.c=f},
dhA:function dhA(d,e){this.a=d
this.b=e},
dhx:function dhx(d,e,f){this.a=d
this.b=e
this.c=f},
dhB:function dhB(d){this.a=d},
dhw:function dhw(d,e){this.a=d
this.b=e},
dhC:function dhC(d){this.a=d},
dhv:function dhv(d,e){this.a=d
this.b=e},
dhD:function dhD(d){this.a=d},
dhu:function dhu(d,e){this.a=d
this.b=e},
dhE:function dhE(d){this.a=d},
dht:function dht(d,e){this.a=d
this.b=e},
eg8(d,e){return A.EB(d,!0,null,e)},
lE(d){var x=d.D(y.o)
x=x==null?null:x.f
return x==null?C.aw7:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[110]
F=c[153]
E=c[135]
H=c[166]
I=c[116]
K=c[183]
L=c[159]
M=c[144]
N=c[268]
O=c[206]
B=a.updateHolder(c[14],B)
D=c[267]
B.WW.prototype={
aP(){var x=this
return A.k(["width",x.a,"height",x.b,"brightness",A.SQ(C.i.ag(x.c,1)),"contrast",A.SQ(C.i.ag(x.d,1)),"sharpness",A.SQ(C.i.ag(x.e,1))],y.N,y.K)}}
B.yo.prototype={
aP(){var x=this,w=x.b,v=y.N,u=y.z,t=x.e
return w!=null?A.k(["food_id",w,"grams",t,"source","food_db"],v,u):A.k(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
ga9s(){var x,w,v=this,u=v.a
if(u!=null)return u.apo(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.JJ.prototype={
R(){return"_Tab."+this.b}}
B.Ja.prototype={
B(){return new B.as4(D.KE)}}
B.as4.prototype={
Y(){var x=this
x.a9()
if(x.e==null&&x.f==null)x.PB()},
PB(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$PB=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.lE(o)
x=3
return A.h(t.aVZ(),$async$PB)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dAJ(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aWk(),$async$PB)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)B.iu(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.k(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$PB,w)},
p(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.b4s[x]
n.push(A.cU(A.aM(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dAN(v,w),v.d===w,u,u))}q=A.b([new A.bs(K.wN,q,u,new A.e("wellness-limits",r)),C.v,new A.vN(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bs(C.R,p,u,D.ccp))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.aro(s,v.gajx(),u)
break
case 1:n=new B.alP(u)
break
case 2:n=D.cHv
break
case 3:n=new B.ah3(s,v.gajx(),u)
break
case 4:n=new B.apP(s,v.gajx(),new B.dAO(v),u)
break
default:n=u}q.push(new A.f9(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.B,D.cjG,C.d,C.e,0,C.f)},
a3b(d){return this.bJ0(d)},
bJ0(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a3b=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lE(r).asS(d),$async$a3b)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.oV(t)
if(s!=null){r=u.c
r.toString
B.iu(r,s)
v=!1
x=1
break}u.j(new B.dAK(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a3b,w)}}
B.aro.prototype={
B(){var x=new A.aD(Date.now(),0,!1)
return new B.arp(A.bb(A.ab(x),A.a7(x),A.ae(x),0,0,0,0))},
Vw(d){return this.d.$1(d)}}
B.arp.prototype={
Y(){this.a9()
if(this.e==null)this.iQ()},
iQ(){var x=this.c
x.toString
this.j(new B.dvt(this,B.lE(x)))},
gaA4(){var x=new A.aD(Date.now(),0,!1),w=this.d,v=new A.aD(Date.now(),0,!1)
if(w.A(0,A.bb(A.ab(v),A.a7(v),A.ae(v),0,0,0,0)))w=x
else{w=this.d
w=A.bb(A.ab(w),A.a7(w),A.ae(w),12,0,0,0)}return w},
Yj(d){return this.bah(d)},
bah(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$Yj=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lE(r).aMv(d),$async$Yj)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.oV(t)
B.iu(r,s==null?""+d+" ml su eklendi.":s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Yj,w)},
A9(d){return this.ba_(d)},
b9Z(){return this.A9(null)},
ba_(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$A9=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.lE(t)
t=v.c
t.toString
x=5
return A.h(A.bP(!0,new B.dvm(v,d),t,y.y),$async$A9)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.iQ()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Ub(d.e),$async$A9)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$A9,w)},
pi(){return this.bBM()},
bBM(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$pi=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.cN(null,null,!0,null,new B.dvr(),t,null,!0,!0,y.y),$async$pi)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aPp(!0)
x=6
return A.h(u.a.Vw(i),$async$pi)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.aud(t),$async$pi)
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
o=B.lE(t)
x=8
return A.h(o.oS("meal",r,q),$async$pi)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.oV(n)
B.iu(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aWD(t,p),$async$pi)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Ub(t),$async$pi)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.oV(m)
B.iu(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.cN(null,null,!0,null,new B.dvs(j,k),t,null,!0,!0,y.y),$async$pi)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.A9(k),$async$pi)
case 17:x=14
break
case 15:x=18
return A.h(o.Ub(k.e),$async$pi)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
B.iu(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$pi,w)},
Yg(){var x=0,w=A.q(y.H),v=this,u
var $async$Yg=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bP(!0,new B.dvl(v),u,y.y),$async$Yg)
case 2:if(e===!0&&v.c!=null)v.iQ()
return A.o(null,w)}})
return A.p($async$Yg,w)},
p(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.b0(q,q,q,L.ru,q,q,D.cap,new B.dvz(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aD(Date.now(),0,!1)
w=x.A(0,A.bb(A.ab(w),A.a7(w),A.ae(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.k(["x",B.a1o(x)],y.N,y.X)):B.a1o(x)
x=A.c(x,D.ceE,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aD(Date.now(),0,!1)
t=y.p
w=A.al(A.b([o,new A.f1(1,C.bi,x,q),A.b0(q,q,q,C.cF,q,q,D.cF4,v.A(0,A.bb(A.ab(u),A.a7(u),A.ae(u),0,0,0,0))?q:new B.dvA(r),q,q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.ct(F.b2,D.cm1,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gb9Y(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c5(C.Fx,D.cnw,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbBL(),q)
s=A.j(d).e
s===$&&A.d()
return A.y(A.b([w,C.p,A.a8(C.x,A.b([x,o,A.c5(D.aLs,D.c3b,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gb9z(),q)],t),C.z,q,8,8),C.G,new A.eC(r.e,new B.dvB(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCf(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aQb.prototype={
p(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cmv(A.b8(d,C.bm,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.e0s(m.c,m.d)
n=o.$5("energy",D.aHX,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.k(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.ac(m.e)
x=C.i.ac(m.f)
w=C.i.ac(m.r)
v=C.i.ac(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aJN,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.j6(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.k(["x",B.j6(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aSG[u]
s=""+t
x.push(A.kH(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cmw(this,t),r,r))}l=o.$6$action("water",D.aKz,"Su",v+" ml",l,new A.H(C.al,A.a8(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.e0s(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.k(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.k(["x",B.j6(v)],y.N,y.X)):""],y.N,y.X))}return A.a8(C.x,A.b([n,k,l,o.$5("activity",D.F9,"Hareket",x,w),o.$5("variety",C.Qv,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.k(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b2I.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a2(x).i("cP<1>"),x=new A.cP(x,w),x=new A.aG(x,x.gH(0),w.i("aG<ak.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ak.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a1o(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.k(["meals",p,"x",C.i.ac(o)===C.i.ac(n)?B.j6(o)+" kcal":B.j6(o)+"\u2013"+B.j6(n)+" kcal"],v,u))}k.push(A.aN(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.I(A.b([p,A.a("{x} ml su",A.k(["x",B.j6(r.z)],v,u)),A.a("{activityMin} dk hareket",A.k(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.bi(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.cjH,C.A,m)}}
B.Jw.prototype={
B(){var x=$.F()
return new B.alO(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b8y)}}
B.alO.prototype={
galH(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.bJ(x)<11)v="breakfast"
else{if(A.bJ(x)<16)x="lunch"
else x=A.bJ(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
al(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
n.aq()
x=n.a.d
if(x!=null){w=x.d
if(w==null)w=""
n.e.sbX(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.yo(m,r,o<=0?C.z9:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.yo(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aR.id$.push(new B.cLw(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.F()
u.F$=0}t.S()},
SW(d){return this.bm4(d)},
bm4(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$SW=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.lE(s).aRW(d),$async$SW)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cLj(u,t))
case 1:return A.o(v,w)}})
return A.p($async$SW,w)},
b9X(){var x,w,v,u=this,t=u.r.a.a,s=A.cx(A.aq(t,",","."))
t=u.w.a.a
x=A.cx(A.aq(t,",","."))
t=u.x.a.a
w=A.cx(A.aq(t,",","."))
if(C.b.t(u.f.a.a).length===0||s==null||s<=0){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
B.iu(t,A.i(v,"wellness.adVeGramGirin",null))
return}if(x==null||w==null||x<0||w<x){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
B.iu(t,A.i(v,"wellness.enerjiAraliginiEnAz",null))
return}u.j(new B.cLi(u,s,x,w))},
nB(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$nB=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
B.iu(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cLk(u))
t=u.c
t.toString
t=B.lE(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.galH()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.asM(n?null:o.a,s,p,j,r,q,m),$async$nB)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cLl(u))
k=B.oV(l)
if(k!=null){j=u.c
j.toString
B.iu(j,k)
x=1
break}j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
B.iu(j,A.i(t,"wellness.ogunKaydedildi",null))
t=u.c
t.toString
A.S(t,!1).U(!0)
case 1:return A.o(v,w)}})
return A.p($async$nB,w)},
p(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.dP(d,C.z9,new B.cLq()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.H(C.bD,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.galH()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.eMR(),u=new A.an(u,A.J(u).i("an<1,2>")).gJ(0),t=y.r;u.k();){s=u.d
v.push(new A.ax(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bD(w,x,!0,v,D.c8W,new B.cLr(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aM(C.fR,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cvf,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbPA(),f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.H(C.al,new A.bs(C.R,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.nj(g.Q,12),t=v.$ti,v=new A.aG(v,v.gH(0),t.i("aG<ak.E>")),r=y.O,t=t.i("ak.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.ac(q.e)+" g"
m=q.e
l=C.i.ac(m)
k=q.apo(m).a
m=q.apo(m).b
m=C.i.ac(k)===C.i.ac(m)?B.j6(k)+" kcal":B.j6(k)+"\u2013"+B.j6(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dOu(),A.a2(k).i("a9<1,l>")).I(0,", ")
w.push(A.aN(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cLs(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,N.Rw,f))}x.push(new A.aC(f,180,A.bA(w,f,f,f,f,f,!1),f))
x.push(C.bU)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.H(new A.aB(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dW(d,0,y.G),v=J.O(w.a),w=w.b,t=new A.dJ(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aF(A.cb())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.ga9s().a
m=i.ga9s().b
n=C.i.ac(n)===C.i.ac(m)?B.j6(n)+" kcal":B.j6(n)+"\u2013"+B.j6(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eX(f,!1,f,D.aOk,f,!1,f,C.h.m(C.i.ac(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cLt(p,g),f,f,f,f,f,C.o,C.r,f,f)
l=p.b
k=a4.D(q)
k=k==null?f:k.f
k=(k==null?$.aV():k).e
k===$&&A.d()
x.push(new A.H(C.al,A.al(A.b([new A.dR(1,C.aD,n,f),new A.aC(90,f,m,f),A.b0(f,f,f,C.cP,f,f,new A.e("meal-item-remove-"+l,r),new B.cLu(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aC(200,f,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cBJ,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f)],a3)
for(q=[new A.bh("grams",g.r,"gram"),new A.bh("min",g.w,"en az kcal"),new A.bh("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aC(110,f,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),o.b,f,f,f,f,f,2,new A.bO(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a0(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.cdx,f,f,g.gb9W(),f,f))
x.push(A.hN(A.b([v,A.a8(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.cf4,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cdi,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f))
a1.push(A.aA(A.bA(x,f,f,f,f,f,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.k(["x",B.e0s(a0.a,a0.b)],u,y.X)),D.cw1,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a0(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cLv(a4),f,f)
d=g.at
x=d?f:g.gSX()
a1.push(A.al(A.b([a2,C.ac,A.ao(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.crd,f,f,f,x,f,f)],a3),C.w,f,C.dB,C.e,0,f))
return A.vv(f,f,new A.bM(D.asj,new A.H(C.t,A.y(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.chm,C.h7,f,f,f)}}
B.alP.prototype={
B(){return new B.alQ()}}
B.alQ.prototype={
Y(){this.a9()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.cLA(this,new A.aD(Date.now(),0,!1)))},
qE(d){return this.biU(d)},
biU(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qE=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cN(null,null,!0,null,new B.cLz(d),r,null,!0,!0,y.y),$async$qE)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lE(r).aQs(d),$async$qE)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.oV(t)
B.iu(r,s==null?A.a("\xd6\u011f\xfcn silindi.",null):s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qE,w)},
p(d){var x=A.x(d)
return new A.eC(this.d,new B.cLE(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCf(),null,y.P)}}
B.RJ.prototype={
B(){return new B.aWM()}}
B.aWM.prototype={
Y(){var x,w=this
w.a9()
if(w.d==null){x=w.c
x.toString
w.d=B.lE(x).aVN(w.a.c)}},
p(d){var x=A.x(d),w=A.bg(10),v=this.a.d
return A.pg(w,new A.aC(v,v*1.25,A.bU(new B.d19(this,x.ax),this.d,y.v),null),C.aN)}}
B.agc.prototype={
B(){return new B.agd()}}
B.agd.prototype={
Y(){this.a9()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.bTL(this,new A.aD(Date.now(),0,!1)))},
p(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.ct(F.b2,D.c31,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bTO(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a8(C.x,A.b([r,A.l2(A.cz(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,x,t,t)],v),C.ab,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.eC(u.d,new B.bTP(u),t,u.gCf(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.Jh.prototype={
B(){var x=$.F()
return new B.agb(new A.L(new A.aj("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.agb.prototype={
q(){var x=this,w=x.f,v=w.G$=$.F()
w.F$=0
w=x.r
w.G$=v
w.F$=0
w=x.w
w.G$=v
w.F$=0
x.S()},
nB(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$nB=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:m=A.b4(u.f.a.a,null)
l=A.b4(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.iu(t,A.i(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bTD(u))
t=u.c
t.toString
t=B.lE(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.asD(A.cx(A.aq(p,",",".")),m,q,r,s,l),$async$nB)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bTE(u))
n=B.oV(o)
if(n!=null){t=u.c
t.toString
B.iu(t,n)
x=1
break}t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.iu(t,A.i(s,"wellness.hareketKaydedildi",null))
s=u.c
s.toString
A.S(s,!1).U(!0)
case 1:return A.o(v,w)}})
return A.p($async$nB,w)},
p(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.j(d).e
n===$&&A.d()
n=A.c(A.i(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.eep(),t=new A.an(t,A.J(t).i("an<1,2>")).gJ(0),s=y.r;t.k();){r=t.d
u.push(new A.ax(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bD(w,x,!0,u,D.cuG,new B.bTH(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.eHY(),q=new A.an(q,A.J(q).i("an<1,2>")).gJ(0);q.k();){r=q.d
v.push(new A.ax(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bD(w,x,!0,v,D.c1c,new B.bTI(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.l,!1,o,!0,C.j,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cdk,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.l,!1,o,!0,C.j,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.czE,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.Z(o,C.l,!1,o,!0,C.j,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cfz,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)],s),C.w,o,C.d,C.I,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a0(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bTJ(d),o,o)
x=p.x?o:p.gSX()
w=A.j(d).e
w===$&&A.d()
return A.b9(A.b([v,A.ao(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.q,o,o,D.ckQ,o,o,o,x,o,o)],s),new A.aC(420,o,t,o),o,D.c0y,!0,n)}}
B.ah3.prototype={
B(){return new B.ah4(A.aO(y.N),D.b8x)},
Vw(d){return this.d.$1(d)}}
B.ah4.prototype={
gaLT(){var x=this.a.c
return x.e&&x.r},
Y(){var x=this
x.a9()
if(x.d==null&&x.gaLT())x.iQ()},
iQ(){return this.j(new B.c5_(this))},
Cg(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Cg=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.aud(j),$async$Cg)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c50(u))
j=u.c
j.toString
p=B.lE(j)
x=4
return A.h(p.oS("body",s,r),$async$Cg)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c51(u))
j=u.c
j.toString
n=B.oV(o)
B.iu(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aMi(u.x,u.y,u.z,j,m,q,new A.aD(n,0,!1)),$async$Cg)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Ub(j),$async$Cg)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c52(u))
j=u.c
if(n){k=l.a
j.toString
n=J.aJ(k)
B.iu(j,n.ga6(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.k(["x",n.I(k," ")],y.N,y.X)))}else{j.toString
n=B.oV(l)
B.iu(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Cg,w)},
a4S(d){return this.bgm(d)},
bgm(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a4S=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.O(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.lE(t).aOU(p[1].a,p[0].a),$async$a4S)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c4U(s,u,p))}else{p=B.oV(q)
B.iu(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a4S,w)},
qE(d){return this.biR(d)},
biR(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qE=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cN(null,null,!0,null,new B.c4X(),r,null,!0,!0,y.y),$async$qE)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lE(r).aQq(d),$async$qE)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.oV(t)
B.iu(r,s==null?A.a("Foto\u011fraf silindi.",null):s)
u.j(new B.c4Y(u,d))
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qE,w)},
a4T(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.an(f,A.J(f).i("an<1,2>")).gJ(0),w=y.r;x.k();){v=x.d
s.push(new A.ax(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aC(190,u,A.bD(t,g,!0,s,new A.e(d,y.O),new B.c4Z(h,g),y.N),u)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaLT()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fx(C.A,m,m,D.cyD,new B.c5d(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c5e(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fx(C.A,m,m,D.cdo,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.k(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c5f(n):m
t=A.j(d).e
t===$&&A.d()
return A.y(A.b([new A.bs(C.rg,x,m,m),C.v,w,v,A.ao(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.q,m,m,D.c7a,m,m,m,u,m,m)],y.p),C.n,D.cwJ,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a4T("body-pose","Poz",B.eJe(),n.w,new B.c5g(n))
t=n.a4T("body-distance","Kamera mesafesi",B.eJx(),n.x,new B.c5h(n))
s=n.a4T("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eJy(),n.y,new B.c5i(n))
r=n.a4T("body-lighting",A.a("I\u015f\u0131k",m),B.eMw(),n.z,new B.c5j(n))
q=n.at
p=q?m:n.gbPB()
o=y.p
return A.y(A.b([new A.bs(C.rg,x,m,new A.e("body-limits",y.O)),C.v,w,C.J,v,C.p,A.a8(C.x,A.b([u,t,s,r,A.ct(D.aMg,D.c9O,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.aeU,m,8,12),C.G,new A.eC(n.d,new B.c5k(n,k),m,n.gCf(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.apP.prototype={
B(){return new B.apQ()},
Vw(d){return this.d.$1(d)},
c0B(){return this.e.$0()}}
B.apQ.prototype={
gkr(){var x=this.d
return x===$?this.d=this.a.c:x},
galE(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.m(x)
if(x==null)x=""
w=this.e=new A.L(new A.aj(x,C.D,C.C),$.F())}return w},
galG(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ag(x,1)
if(x==null)x=""
w=$.F()
v.f!==$&&A.az()
u=v.f=new A.L(new A.aj(x,C.D,C.C),w)}return u},
q(){var x=this.galE(),w=$.F()
x.G$=w
x.F$=0
x=this.galG()
x.G$=w
x.F$=0
this.S()},
nB(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$nB=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.galE()
r=A.b4(C.b.t(s.a.a),null)
q=C.b.t(u.galG().a.a)
p=A.cx(A.aq(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
B.iu(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gkr().bUQ(new B.dhr(r),new B.dhs(u,p))
x=3
return A.h(u.a.Vw(t),$async$nB)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
B.iu(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$nB,w)},
O_(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$O_=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:q=u.c
q.toString
x=3
return A.h(A.cN(null,null,!0,null,new B.dhq(),q,null,!0,!0,y.y),$async$O_)
case 3:if(e!==!0||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.h(B.lE(q).aQo(),$async$O_)
case 4:t=e
if(u.c==null){x=1
break}s=B.oV(t)
q=u.c
q.toString
r=s==null
B.iu(q,r?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):s)
if(r)u.a.c0B()
case 1:return A.o(v,w)}})
return A.p($async$O_,w)},
p(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a0),d=A.j(a0).e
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
t.push(A.er(f,new A.e("pref-allergen-"+p,r),o,new B.dhz(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f))}t=A.a8(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.beu[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.er(f,new A.e("pref-diet-"+m,r),l,new B.dhA(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f))}r=A.a8(C.x,o,C.z,f,6,6)
o=g.galE()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cAg,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)
o=g.gkr()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aC(320,f,l,f),C.G,A.fx(C.A,f,f,D.cCO,new B.dhB(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gkr().e){d=g.galG()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.H(C.aF,new A.aC(320,f,A.Z(f,C.l,!1,f,!0,C.j,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cbN,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f),f))}d=g.gkr()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cT(C.A,f,D.cxP,new B.dhC(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gkr()
v=g.gkr().e?new B.dhD(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cT(C.A,f,D.cpC,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gkr()
v=A.b([],y.t)
for(s=y.S,r=A.bQ([30,90,180,365,g.gkr().w],s),r=A.eb(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ax(h,!0,A.c(A.a("{d} g\xfcn",A.k(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.al(A.b([d,I.fl(f,!1,!1,v,D.cew,new B.dhE(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.ao(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.cB7,f,f,f,g.gSX(),f,f))
o.push(C.bu)
o.push(C.bU)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.tZ(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c5(D.aLl,D.cdH,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbiZ(),x))
return A.y(o,C.n,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","Jw(w)","Jh(w)","A<C>(zC)","A<~>(D)","A<~>({photo:GJ?})","A<~>(l)"])
B.dAJ.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.oV(x)},
$S:0}
B.dAN.prototype={
$1(d){var x=this.a
return x.j(new B.dAM(x,this.b))},
$S:2}
B.dAM.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dAO.prototype={
$0(){var x=this.a
x.j(new B.dAL(x))},
$S:0}
B.dAL.prototype={
$0(){var x=this.a
x.e=C.aeQ
x.d=D.KE;++x.w},
$S:0}
B.dAK.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dvt.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.auD(w.d.aw(-5184e8),w.d)
x=w.d
w.f=v.aZ3(x,x.aw(864e8))},
$S:0}
B.dvm.prototype={
$1(d){return new B.Jw(this.a.gaA4(),null,this.b,null)},
$S:z+2}
B.dvr.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dvp(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.b9(A.b([w,A.ao(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.czM,u,u,u,new B.dvq(d),u,u)],y.p),new A.aC(520,u,x,u),u,u,!0,t)},
$S:12}
B.dvp.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.dvq.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.dvs.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.pg(A.bg(12),A.dWz(x.b,r,C.dO,!1,180,r,r),C.aN),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.v)(w),++s)u.push(new A.H(C.c1,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.ac(w.c)
w=C.i.ag(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.k(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cu(A.y(u,C.n,r,C.d,C.I,0,C.f),r,C.m,r,r,r,r,r,C.a2)
x=A.j(d).e
x===$&&A.d()
x=A.a0(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dvn(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.b9(A.b([x,A.ao(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.q,r,r,D.c5p,r,r,r,new B.dvo(d),r,r)],v),u,r,D.cxu,!1,q)},
$S:12}
B.dvn.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.dvo.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.dvl.prototype={
$1(d){return new B.Jh(this.a.gaA4(),null)},
$S:z+3}
B.dvz.prototype={
$0(){var x=this.a
x.d=x.d.aw(-864e8)
x.iQ()},
$S:0}
B.dvA.prototype={
$0(){var x=this.a
x.d=x.d.aw(864e8)
x.iQ()},
$S:0}
B.dvB.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a5R(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaR(u),s=this.a,r=y.p,q=A.b([new B.aQb(t,s.a.c.c,s.gbag(),v)],r),p=e.b
if(C.c.ad(p,new B.dvv(s))){x=A.a2(p)
w=x.i("eP<1,l>")
C.c.v(q,A.b([C.v,new A.bs(M.jh,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.k(["x",A.e7(new A.eP(new A.a6(p,new B.dvw(s),x.i("a6<1>")),new B.dvx(),w),w.i("ad.E")).I(0,", ")],y.N,y.X)),v,D.ciy)],r))}q.push(C.v)
q.push(new A.eC(s.f,new B.dvy(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.k(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b2I(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.B,v,C.d,C.e,0,C.f)},
$S:1824}
B.dvv.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:548}
B.dvw.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:548}
B.dvx.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1826}
B.dvy.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.aJ(e)
if(q.ga6(e))q=C.a4
else{x=A.b([],y.p)
for(q=q.gJ(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.aCc(r,r,new A.e("water-"+t,w),A.c(C.b.N(C.h.m(A.bJ(s)),2,"0")+":"+C.b.N(C.h.m(A.cn(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dvu(v,d,u),r,!1))}q=A.a8(C.x,x,C.z,r,6,6)}return q},
$S:1827}
B.dvu.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lE(s).aQy(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.oV(r)
B.iu(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cmv.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.al(A.b([A.aM(e,w.ax.b,x,x,18),C.ac,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aC(this.a,x,A.bi(new A.H(C.K,A.y(u,C.n,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1828}
B.cmw.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cLw.prototype={
$1(d){return this.a.SW("")},
$S:7}
B.cLj.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.oV(x)},
$S:0}
B.cLi.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.etO(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].cW(C.aK)},
$S:0}
B.cLk.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cLl.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cLq.prototype={
$2(d,e){return new A.B(d.a+e.ga9s().a,d.b+e.ga9s().b)},
$S:1829}
B.cLr.prototype={
$1(d){var x=this.a
return x.j(new B.cLp(x,d))},
$S:4}
B.cLp.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.galH():w},
$S:0}
B.cLs.prototype={
$0(){var x=this.a
return x.j(new B.cLo(x,this.b))},
$S:0}
B.cLo.prototype={
$0(){var x=this.b
return this.a.z.push(new B.yo(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cLt.prototype={
$1(d){var x=A.cx(d)
if(x==null||x<=0)return
this.b.j(new B.cLn(this.a,x))},
$S:3}
B.cLn.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cLu.prototype={
$0(){var x=this.b
return x.j(new B.cLm(this.a,x))},
$S:0}
B.cLm.prototype={
$0(){return C.c.hJ(this.b.z,this.a.b)},
$S:0}
B.cLv.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.cLA.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lE(v).aUA(A.bb(A.ab(x),A.a7(x),A.ae(x),0,0,0,0).aw(-5184e8),A.bb(A.ab(x),A.a7(x),A.ae(x),0,0,0,0).aw(864e8))},
$S:0}
B.cLz.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunuSil",u),u,u,u,u,u,u,u,u,u)
x=A.c(this.a.e==null?A.a("\xd6\u011f\xfcn ve kalemleri silinir.",u):A.a("\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.cLx(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.b9(A.b([w,A.ao(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.c20,u,u,u,new B.cLy(d),u,u)],y.p),x,u,u,!0,t)},
$S:12}
B.cLx.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.cLy.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.cLE.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=J.aJ(a1)
if(d.ga6(a1)){d=A.j(a0).e
d===$&&A.d()
d=new A.bs(C.R,A.i(d,"wellness.son7GundeOgun",e),e,new A.e("meals-empty",y.O))}else{x=y.p
w=A.b([],x)
for(d=d.gJ(a1),v=this.a,u=y.O,t=y.f,s=this.b.ok,r=s.Q,s=s.x,q=y.N;d.k();){p=d.gu()
o=p.a
n=A.b([],x)
m=p.e
if(m!=null)n.push(new A.H(D.aCc,new B.RJ(m,72,e),e))
m=A.k(["breakfast",A.a("Kahvalt\u0131",e),"lunch",A.a("\xd6\u011fle",e),"dinner",A.a("Ak\u015fam",e),"snack",A.a("Ara \xf6\u011f\xfcn",e)],q,q)
l=p.c
m=m.h(0,l)
if(m==null)m=l
l=p.b
k=B.a1o(l)
j=C.b.N(C.h.m(A.bJ(l)),2,"0")
l=C.b.N(C.h.m(A.cn(l)),2,"0")
i=p.gc__()
h=p.gbZZ()
i=C.i.ac(i)===C.i.ac(h)?B.j6(i)+" kcal":B.j6(i)+"\u2013"+B.j6(h)+" kcal"
i=A.b([A.c(m+" \xb7 "+k+" "+(j+":"+l)+" \xb7 "+i,e,e,e,e,e,s,e,e,e),C.J],x)
for(m=p.f,l=m.length,g=0;g<m.length;m.length===l||(0,A.v)(m),++g){f=m[g]
k=C.i.ac(f.c)
j=f.d
h=f.e
j=C.i.ac(j)===C.i.ac(h)?B.j6(j)+" kcal":B.j6(j)+"\u2013"+B.j6(h)+" kcal"
h=f.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",e):""
i.push(A.c("\u2022 "+f.b+" "+k+" g \xb7 "+j+h,e,e,e,e,e,r,e,e,e))}m=p.d
if(m!=null)i.push(A.c(m,e,e,e,e,e,r,e,e,e))
n.push(new A.dR(1,C.aD,A.y(i,C.n,e,C.d,C.e,0,C.f),e))
m=a0.D(t)
m=m==null?e:m.f
m=(m==null?$.aV():m).e
m===$&&A.d()
n.push(A.b0(e,e,e,H.eO,e,e,new A.e("meal-edit-"+o,u),new B.cLC(v,a0,p),e,e,e,e,A.i(m,"wellness.duzenle",e),e))
m=a0.D(t)
m=m==null?e:m.f
m=(m==null?$.aV():m).e
m===$&&A.d()
n.push(A.b0(e,e,e,E.dU,e,e,new A.e("meal-delete-"+o,u),new B.cLD(v,p),e,e,e,e,A.i(m,"wellness.sil",e),e))
w.push(new A.cw(e,e,e,e,C.aF,new A.H(C.ag,A.al(n,C.n,e,C.d,C.e,0,e),e),new A.e("meal-"+o,u)))}d=A.y(w,C.B,e,C.d,C.e,0,C.f)}return d},
$S:1830}
B.cLC.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.cLB(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cLB.prototype={
$1(d){var x=this.a
return new B.Jw(x.b,x,null,null)},
$S:z+2}
B.cLD.prototype={
$0(){return this.a.qE(this.b)},
$S:0}
B.d19.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.r2(u.a,v,C.i.ac(this.a.a.d*A.b8(d,C.dK,y.w).w.b),new B.d18(),C.dO,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.B5(v,w==null?x.k2:w,!0)
break A}x=C.ji
break A}return x},
$S:1831}
B.d18.prototype={
$3(d,e,f){return C.ji},
$S:127}
B.bTL.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lE(v).aMf(A.bb(A.ab(x),A.a7(x),A.ae(x),0,0,0,0).aw(-11232e8),A.bb(A.ab(x),A.a7(x),A.ae(x),0,0,0,0).aw(864e8))},
$S:0}
B.bTO.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.bTN(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bTN.prototype={
$1(d){return new B.Jh(new A.aD(Date.now(),0,!1),null)},
$S:z+3}
B.bTP.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.aJ(e)
if(j.ga6(e)){j=A.j(d).e
j===$&&A.d()
j=new A.bs(C.R,A.i(j,"wellness.son14GundeHareket",k),k,new A.e("activity-empty",y.O))}else{x=A.b([],y.p)
for(j=j.gJ(e),w=this.a,v=y.N,u=y.X,t=y.O,s=y.f,r=y.s;j.k();){q=j.gu()
p=q.a
o=B.eep()
n=q.c
o=o.h(0,n)
if(o==null)o=n
n=A.k(["light",A.a("Hafif",k),"moderate",A.a("Orta",k),"vigorous",A.a("Yo\u011fun",k)],v,v)
m=q.d
n=n.h(0,m)
if(n==null)n=m
n=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.k(["x",o,"x2",n,"durationMin",q.e],v,u)),k,k,k,k,k,k,k,k,k)
o=q.b
o=A.b([B.a1o(o)+" "+(C.b.N(C.h.m(A.bJ(o)),2,"0")+":"+C.b.N(C.h.m(A.cn(o)),2,"0"))],r)
m=q.f
if(m!=null)o.push(C.i.ag(m,1)+" km")
m=q.r
if(m!=null)o.push(A.a("{x} ad\u0131m",A.k(["x",B.j6(m)],v,u)))
m=q.w
l=q.x
o.push(A.a("{x} (yakla\u015f\u0131k)",A.k(["x",C.i.ac(m)===C.i.ac(l)?B.j6(m)+" kcal":B.j6(m)+"\u2013"+B.j6(l)+" kcal"],v,u)))
o=A.c(C.c.I(o," \xb7 "),k,k,k,k,k,k,k,k,k)
m=d.D(s)
m=m==null?k:m.f
m=(m==null?$.aV():m).e
m===$&&A.d()
x.push(new A.cw(k,k,k,k,C.aF,A.aN(!1,k,k,k,!0,k,k,k,!0,k,k,D.aLJ,k,k,k,k,k,!1,k,k,k,k,k,o,k,n,k,A.b0(k,k,k,E.dU,k,k,new A.e("activity-delete-"+p,t),new B.bTM(w,d,q),k,k,k,k,A.i(m,"wellness.sil",k),k),k),new A.e("activity-"+p,t)))}j=A.y(x,C.w,k,C.d,C.e,0,C.f)}return j},
$S:1832}
B.bTM.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lE(s).aQn(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.oV(r)
B.iu(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bTD.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bTE.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bTH.prototype={
$1(d){var x=this.a
return x.j(new B.bTG(x,d))},
$S:4}
B.bTG.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bTI.prototype={
$1(d){var x=this.a
return x.j(new B.bTF(x,d))},
$S:4}
B.bTF.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bTJ.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.c5_.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.lE(w).aNE()},
$S:0}
B.c50.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c51.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c52.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c4U.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a2(x).i("cP<1>")
x=A.a1(new A.cP(x,w),w.i("ak.E"))
v.r=x},
$S:0}
B.c4X.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.fotografiSil",u),u,u,u,u,u,u,u,u,u)
x=A.j(d).e
x===$&&A.d()
x=A.c(A.i(x,"wellness.fotografVeBilgileriKalici",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.c4V(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.b9(A.b([w,A.ao(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.com,u,u,u,new B.c4W(d),u,u)],y.p),x,u,u,!0,t)},
$S:12}
B.c4V.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.c4W.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.c4Y.prototype={
$0(){var x=this.a
x.e.T(0,this.b.a)
x.f=null},
$S:0}
B.c4Z.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c5d.prototype={
$1(d){var x=this.a
return x.j(new B.c5c(x,d))},
$S:19}
B.c5c.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c5e.prototype={
$1(d){var x=this.a
return x.j(new B.c5b(x,d))},
$S:19}
B.c5b.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c5f.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.Vw(t.c.aPu(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c5g.prototype={
$1(d){var x=this.a
return x.j(new B.c5a(x,d))},
$S:3}
B.c5a.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c5h.prototype={
$1(d){var x=this.a
return x.j(new B.c59(x,d))},
$S:3}
B.c59.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c5i.prototype={
$1(d){var x=this.a
return x.j(new B.c58(x,d))},
$S:3}
B.c58.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c5j.prototype={
$1(d){var x=this.a
return x.j(new B.c57(x,d))},
$S:3}
B.c57.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c5k.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.aJ(a3)
if(a1.ga6(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bs(C.R,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.aA(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.k(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c54(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.al(A.b([t,A.eq(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cAo,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gJ(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.RJ(o.c,184,e),C.a1,A.c(B.a1o(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.k(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.k(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.k(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.v)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.D(q)
k=k==null?e:k.f
k=(k==null?$.aV():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.D(q)
i=i==null?e:i.f
i=(i==null?$.aV():i).e
i===$&&A.d()
m.push(A.al(A.b([new A.Lx(l,new B.c55(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.aeZ,new A.e("body-select-"+n,t)),k,C.iD,A.b0(e,e,e,E.dU,e,e,new A.e("body-delete-"+n,t),new B.c56(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aC(200,e,new A.cw(e,e,e,e,C.A,new A.H(C.fd,A.y(m,C.n,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a8(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.gjx(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.k(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.v)(v),++j)x.push(new A.H(C.bD,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.H(C.bD,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.v)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.RJ(g.c,160,e),A.c(B.a1o(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a8(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Yapay zek\xe2 ile g\xf6rsel ko\u015ful de\u011ferlendirmesi ba\u011fl\u0131 de\u011fil; sonu\xe7 kural tabanl\u0131d\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.bi(new A.H(C.K,A.y(x,C.n,e,C.d,C.e,0,C.f),e),e,e,e,D.ceA,C.A,e)],d))}return A.y(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1833}
B.c54.prototype={
$0(){return this.a.a4S(this.b)},
$S:0}
B.c55.prototype={
$1(d){var x=this.a
return x.j(new B.c53(x,d,this.b))},
$S:19}
B.c53.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.L(0,w.c.a)}else w.a.e.T(0,w.c.a)},
$S:0}
B.c56.prototype={
$0(){return this.a.qE(this.b)},
$S:0}
B.dhr.prototype={
$0(){return this.a},
$S:1834}
B.dhs.prototype={
$0(){return this.a.gkr().e?this.b:null},
$S:510}
B.dhq.prototype={
$1(d){var x,w,v,u,t=null,s=A.j(d).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.tumBeslenmeVerileriniSil",t),t,t,t,t,t,t,t,t,t)
x=A.c(A.a("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",t),t,t,t,t,t,t,t,t,t)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.dho(d),t,t)
v=A.pp(A.x(d).ax.fy,t,t,t,t,t,t)
u=A.j(d).e
u===$&&A.d()
return A.b9(A.b([w,A.ao(!1,A.c(A.i(u,"wellness.kaliciOlarakSil",t),t,t,t,t,t,t,t,t,t),C.q,t,t,D.cbH,t,t,t,new B.dhp(d),t,v)],y.p),x,t,t,!0,s)},
$S:12}
B.dho.prototype={
$0(){return A.S(this.a,!1).U(!1)},
$S:0}
B.dhp.prototype={
$0(){return A.S(this.a,!1).U(!0)},
$S:0}
B.dhz.prototype={
$1(d){var x=this.a
return x.j(new B.dhy(x,d,this.b))},
$S:2}
B.dhy.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gkr()
if(r.b){x=A.a1(q.gkr().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gkr().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bTx(x)},
$S:0}
B.dhA.prototype={
$1(d){var x=this.a
return x.j(new B.dhx(x,d,this.b))},
$S:2}
B.dhx.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gkr()
if(r.b){x=A.a1(q.gkr().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gkr().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.v)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bTD(x)},
$S:0}
B.dhB.prototype={
$1(d){var x=this.a
return x.j(new B.dhw(x,d))},
$S:19}
B.dhw.prototype={
$0(){var x=this.a,w=x.gkr(),v=this.b===!0
return x.d=w.aPu(v,v&&null)},
$S:0}
B.dhC.prototype={
$1(d){var x=this.a
return x.j(new B.dhv(x,d))},
$S:2}
B.dhv.prototype={
$0(){var x=this.a
return x.d=x.gkr().aPp(this.b)},
$S:0}
B.dhD.prototype={
$1(d){var x=this.a
return x.j(new B.dhu(x,d))},
$S:2}
B.dhu.prototype={
$0(){var x=this.a
return x.d=x.gkr().bTz(this.b)},
$S:0}
B.dhE.prototype={
$1(d){var x=this.a
return x.j(new B.dht(x,d))},
$S:49}
B.dht.prototype={
$0(){var x=this.a
return x.d=x.gkr().bUi(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.as4.prototype,"gajx","a3b",4)
var u
w(u=B.arp.prototype,"gCf","iQ",1)
x(u,"gbag","Yj",5)
v(u,"gb9Y",0,0,null,["$1$photo","$0"],["A9","b9Z"],6,0,0)
w(u,"gbBL","pi",0)
w(u,"gb9z","Yg",0)
x(u=B.alO.prototype,"gbPA","SW",7)
w(u,"gb9W","b9X",1)
w(u,"gSX","nB",0)
w(B.alQ.prototype,"gCf","iQ",1)
w(B.agd.prototype,"gCf","iQ",1)
w(B.agb.prototype,"gSX","nB",0)
w(u=B.ah4.prototype,"gCf","iQ",1)
w(u,"gbPB","Cg",0)
w(u=B.apQ.prototype,"gSX","nB",0)
w(u,"gbiZ","O_",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.WW,B.yo])
w(B.JJ,A.iL)
x(A.E,[B.Ja,B.aro,B.Jw,B.alP,B.RJ,B.agc,B.Jh,B.ah3,B.apP])
x(A.G,[B.as4,B.arp,B.alO,B.alQ,B.aWM,B.agd,B.agb,B.ah4,B.apQ])
x(A.dF,[B.dAJ,B.dAM,B.dAO,B.dAL,B.dAK,B.dvt,B.dvp,B.dvq,B.dvn,B.dvo,B.dvz,B.dvA,B.dvu,B.cmw,B.cLj,B.cLi,B.cLk,B.cLl,B.cLp,B.cLs,B.cLo,B.cLn,B.cLu,B.cLm,B.cLv,B.cLA,B.cLx,B.cLy,B.cLC,B.cLD,B.bTL,B.bTO,B.bTM,B.bTD,B.bTE,B.bTG,B.bTF,B.bTJ,B.c5_,B.c50,B.c51,B.c52,B.c4U,B.c4V,B.c4W,B.c4Y,B.c5c,B.c5b,B.c5f,B.c5a,B.c59,B.c58,B.c57,B.c54,B.c53,B.c56,B.dhr,B.dhs,B.dho,B.dhp,B.dhy,B.dhx,B.dhw,B.dhv,B.dhu,B.dht])
x(A.db,[B.dAN,B.dvm,B.dvr,B.dvs,B.dvl,B.dvv,B.dvw,B.dvx,B.cmv,B.cLw,B.cLr,B.cLt,B.cLz,B.cLB,B.d18,B.bTN,B.bTH,B.bTI,B.c4X,B.c4Z,B.c5d,B.c5e,B.c5g,B.c5h,B.c5i,B.c5j,B.c55,B.dhq,B.dhz,B.dhA,B.dhB,B.dhC,B.dhD,B.dhE])
x(A.ey,[B.dvB,B.dvy,B.cLq,B.cLE,B.d19,B.bTP,B.c5k])
x(A.N,[B.aQb,B.b2I])})()
A.d8(b.typeUniverse,JSON.parse('{"aro":{"E":[],"r":[]},"Jw":{"E":[],"r":[]},"alP":{"E":[],"r":[]},"RJ":{"E":[],"r":[]},"agc":{"E":[],"r":[]},"Jh":{"E":[],"r":[]},"ah3":{"E":[],"r":[]},"apP":{"E":[],"r":[]},"Ja":{"E":[],"r":[]},"as4":{"G":["Ja"]},"arp":{"G":["aro"]},"aQb":{"N":[],"r":[]},"b2I":{"N":[],"r":[]},"alO":{"G":["Jw"]},"alQ":{"G":["alP"]},"aWM":{"G":["RJ"]},"agd":{"G":["agc"]},"agb":{"G":["Jh"]},"ah4":{"G":["ah3"]},"apQ":{"G":["apP"]}}'))
var y=(function rtii(){var x=A.U
return{f:x("h7"),r:x("ax<l>"),c:x("ax<D>"),W:x("z<vi>"),I:x("z<ax<l>>"),t:x("z<ax<D>>"),n:x("z<yo>"),s:x("z<l>"),p:x("z<r>"),G:x("yo"),w:x("hw"),K:x("R"),k:x("eC<u<v8>>"),V:x("eC<u<vi>>"),P:x("eC<u<yp>>"),l:x("eC<u<zB>>"),m:x("eC<DK>"),v:x("V<l>"),N:x("l"),O:x("e<l>"),o:x("afO"),y:x("C"),z:x("@"),S:x("D"),X:x("R?"),E:x("WW?"),U:x("+(lC,l,WW)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.asj=new A.aU(0,1/0,0,820)
D.aCc=new A.aB(0,0,12,0)
D.aHX=new A.X(61818,"MaterialIcons",!1)
D.F9=new A.X(63165,"MaterialIcons",!1)
D.aJN=new A.X(983193,"MaterialIcons",!1)
D.aKz=new A.X(984725,"MaterialIcons",!1)
D.aHx=new A.X(61352,"MaterialIcons",!1)
D.aLl=new A.aI(D.aHx,null,null,null,null)
D.aJi=new A.X(63160,"MaterialIcons",!1)
D.aLs=new A.aI(D.aJi,null,null,null,null)
D.aLJ=new A.aI(D.F9,null,null,null,null)
D.aKe=new A.X(983659,"MaterialIcons",!1)
D.aMg=new A.aI(D.aKe,null,null,null,null)
D.aOk=new A.bO(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aSG=x([200,500],A.U("z<D>"))
D.aIG=new A.X(62541,"MaterialIcons",!1)
D.KE=new B.JJ("Bug\xfcn",D.aIG,0,"today")
D.cKS=new B.JJ("\xd6\u011f\xfcnler",C.id,1,"meals")
D.cKQ=new B.JJ("Hareket",D.F9,2,"activity")
D.cKP=new B.JJ("V\xfccut foto\u011fraflar\u0131",C.EU,3,"body")
D.cKR=new B.JJ("Ayarlar",C.x3,4,"settings")
D.b4s=x([D.KE,D.cKS,D.cKQ,D.cKP,D.cKR],A.U("z<JJ>"))
D.b8x=x([],y.W)
D.b8y=x([],A.U("z<G6>"))
D.beu=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.c0y=new A.e("activity-editor",y.O)
D.c1c=new A.e("act-intensity",y.O)
D.c20=new A.e("meal-delete-confirm",y.O)
D.c31=new A.e("activity-add",y.O)
D.c3b=new A.e("wellness-add-activity",y.O)
D.c5p=new A.e("meal-photo-continue",y.O)
D.c7a=new A.e("body-consent-save",y.O)
D.c8W=new A.e("meal-type",y.O)
D.c9O=new A.e("body-upload",y.O)
D.cap=new A.e("wellness-prev-day",y.O)
D.cbH=new A.e("wellness-delete-all-confirm",y.O)
D.cbN=new A.e("pref-weight",y.O)
D.ccp=new A.e("wellness-error",y.O)
D.cdi=new A.e("meal-note",y.O)
D.cdk=new A.e("act-duration",y.O)
D.cdo=new A.e("body-consent",y.O)
D.cdx=new A.e("meal-manual-add",y.O)
D.cdH=new A.e("wellness-delete-all",y.O)
D.cew=new A.e("pref-retention",y.O)
D.ceA=new A.e("body-compare-result",y.O)
D.ceE=new A.e("wellness-day",y.O)
D.cf4=new A.e("meal-manual",y.O)
D.cfz=new A.e("act-steps",y.O)
D.chm=new A.e("meal-editor",y.O)
D.ciy=new A.e("wellness-allergen-warnings",y.O)
D.cjG=new A.e("wellness-view",y.O)
D.cjH=new A.e("wellness-week",y.O)
D.ckQ=new A.e("act-save",y.O)
D.cm1=new A.e("wellness-add-meal",y.O)
D.cnw=new A.e("wellness-photo-meal",y.O)
D.com=new A.e("body-delete-confirm",y.O)
D.cpC=new A.e("pref-body-consent",y.O)
D.crd=new A.e("meal-save",y.O)
D.cuG=new A.e("act-kind",y.O)
D.cvf=new A.e("meal-food-search",y.O)
D.cw1=new A.e("meal-preview",y.O)
D.cwJ=new A.e("body-gate",y.O)
D.cxu=new A.e("meal-photo-result",y.O)
D.cxP=new A.e("pref-photo-consent",y.O)
D.cyD=new A.e("body-adult",y.O)
D.czE=new A.e("act-distance",y.O)
D.czM=new A.e("photo-consent-grant",y.O)
D.cAg=new A.e("pref-water",y.O)
D.cAo=new A.e("body-compare",y.O)
D.cB7=new A.e("pref-save",y.O)
D.cBJ=new A.e("meal-manual-name",y.O)
D.cCO=new A.e("pref-adult",y.O)
D.cF4=new A.e("wellness-next-day",y.O)
D.cHv=new B.agc(null)})()};
(a=>{a["ZCQxsRFE4GiTIMWZA9A5xVNyhos="]=a.current})($__dart_deferred_initializers__);