((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
ezu(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Xn(a2,a1,0,0,0)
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
return new B.Xn(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
Os(d){return B.ezv(d)},
ezv(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Os=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.eks(d,null),$async$Os)
case 8:x=7
return A.h(f.jS(),$async$Os)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.py(r))
x=10
return A.h(B.eks(d,p),$async$Os)
case 10:x=9
return A.h(f.jS(),$async$Os)
case 9:o=f
x=11
return A.h(o.b.rl(C.FN),$async$Os)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.ezu(J.u1(C.cS.ge7(n)),m,l,q,r)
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
return A.p($async$Os,w)},
Xn:function Xn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ekS(){var x=null,w=y.N
return A.k(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
eiG(){var x=null,w=y.N
return A.k(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
eiF(){var x=y.N
return A.k(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eNM(){var x=y.N
return A.k(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eO4(){var x=y.N
return A.k(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eO5(){var x=y.N
return A.k(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eR1(){var x=y.N
return A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
lZ(d){var x,w,v,u=C.h.n(C.i.ab(d)),t=new A.e_("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a7(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.n(0)},
b60(d,e){return C.i.ab(d)===C.i.ab(e)?B.lZ(d)+" kcal":B.lZ(d)+"\u2013"+B.lZ(e)+" kcal"},
eyn(d,e,f,g){return new B.z6(null,null,null,g,d,f,e)},
z6:function z6(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
ps(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.as){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b0){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a3){w=d.a
x=w
break A}}return x},
a2_(d){var x=null
return""+A.am(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ab(d)-1]},
ehc(d){return C.b.S(C.h.n(A.c1(d)),2,"0")+":"+C.b.S(C.h.n(A.cD(d)),2,"0")},
auK(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$auK=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.KI("image/png,image/jpeg,image/webp"),$async$auK)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.IS.l(0,u)){u=A.j(d).e
u===$&&A.d()
A.aD(d,A.i(u,"wellness.yalnizcaJpegPngVeya",null))
v=null
x=1
break}t=r.c
if(t.length>5242880){u=A.j(d).e
u===$&&A.d()
A.aD(d,A.i(u,"wellness.fotografEnFazla5",null))
v=null
x=1
break}x=4
return A.h(B.Os(t),$async$auK)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.j(d).e
u===$&&A.d()
A.aD(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.bi(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$auK,w)},
eEv(){return new B.Jv(null)},
K3:function K3(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Jv:function Jv(d){this.a=d},
asB:function asB(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dEZ:function dEZ(d,e){this.a=d
this.b=e},
dF2:function dF2(d,e){this.a=d
this.b=e},
dF1:function dF1(d,e){this.a=d
this.b=e},
dF3:function dF3(d){this.a=d},
dF0:function dF0(d){this.a=d},
dF_:function dF_(d,e){this.a=d
this.b=e},
arV:function arV(d,e,f){this.c=d
this.d=e
this.a=f},
arW:function arW(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dzx:function dzx(d,e){this.a=d
this.b=e},
dzq:function dzq(d,e){this.a=d
this.b=e},
dzv:function dzv(){},
dzt:function dzt(d){this.a=d},
dzu:function dzu(d){this.a=d},
dzw:function dzw(d,e){this.a=d
this.b=e},
dzr:function dzr(d){this.a=d},
dzs:function dzs(d){this.a=d},
dzp:function dzp(d){this.a=d},
dzD:function dzD(d){this.a=d},
dzE:function dzE(d){this.a=d},
dzF:function dzF(d,e){this.a=d
this.b=e},
dzz:function dzz(d){this.a=d},
dzA:function dzA(d){this.a=d},
dzB:function dzB(){},
dzC:function dzC(d){this.a=d},
dzy:function dzy(d,e,f){this.a=d
this.b=e
this.c=f},
aQC:function aQC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
co5:function co5(d,e){this.a=d
this.b=e},
co6:function co6(d,e){this.a=d
this.b=e},
b2Y:function b2Y(d,e){this.c=d
this.a=e},
JR:function JR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aml:function aml(d,e,f,g,h,i,j,k){var _=this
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
cO8:function cO8(d){this.a=d},
cNW:function cNW(d,e){this.a=d
this.b=e},
cNV:function cNV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cNX:function cNX(d){this.a=d},
cNY:function cNY(d){this.a=d},
cO2:function cO2(){},
cO3:function cO3(d){this.a=d},
cO1:function cO1(d,e){this.a=d
this.b=e},
cO4:function cO4(d,e){this.a=d
this.b=e},
cO0:function cO0(d,e){this.a=d
this.b=e},
cO5:function cO5(d,e){this.a=d
this.b=e},
cO_:function cO_(d,e){this.a=d
this.b=e},
cO6:function cO6(d,e){this.a=d
this.b=e},
cNZ:function cNZ(d,e){this.a=d
this.b=e},
cO7:function cO7(d){this.a=d},
amm:function amm(d){this.a=d},
amn:function amn(){this.c=this.a=this.d=null},
cOc:function cOc(d,e){this.a=d
this.b=e},
cOb:function cOb(d){this.a=d},
cO9:function cO9(d){this.a=d},
cOa:function cOa(d){this.a=d},
cOh:function cOh(d,e){this.a=d
this.b=e},
cOg:function cOg(d,e,f){this.a=d
this.b=e
this.c=f},
cOe:function cOe(d,e,f){this.a=d
this.b=e
this.c=f},
cOd:function cOd(d){this.a=d},
cOf:function cOf(d,e){this.a=d
this.b=e},
S7:function S7(d,e,f){this.c=d
this.d=e
this.a=f},
aX4:function aX4(){this.c=this.a=this.d=null},
d4u:function d4u(d,e){this.a=d
this.b=e},
d4t:function d4t(){},
agL:function agL(d){this.a=d},
agM:function agM(){this.c=this.a=this.d=null},
bUm:function bUm(d,e){this.a=d
this.b=e},
bUq:function bUq(d,e){this.a=d
this.b=e},
bUp:function bUp(){},
bUr:function bUr(d){this.a=d},
bUo:function bUo(d,e){this.a=d
this.b=e},
bUn:function bUn(d,e,f){this.a=d
this.b=e
this.c=f},
JC:function JC(d,e){this.c=d
this.a=e},
agK:function agK(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bUe:function bUe(d){this.a=d},
bUf:function bUf(d){this.a=d},
bUi:function bUi(d){this.a=d},
bUh:function bUh(d,e){this.a=d
this.b=e},
bUj:function bUj(d){this.a=d},
bUg:function bUg(d,e){this.a=d
this.b=e},
bUk:function bUk(d){this.a=d},
ahD:function ahD(d,e,f){this.c=d
this.d=e
this.a=f},
ahE:function ahE(d,e){var _=this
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
c63:function c63(d){this.a=d},
c64:function c64(d){this.a=d},
c65:function c65(d){this.a=d},
c66:function c66(d){this.a=d},
c5Y:function c5Y(d,e,f){this.a=d
this.b=e
this.c=f},
c60:function c60(){},
c5Z:function c5Z(d){this.a=d},
c6_:function c6_(d){this.a=d},
c61:function c61(d,e){this.a=d
this.b=e},
c62:function c62(d,e){this.a=d
this.b=e},
c6h:function c6h(d){this.a=d},
c6g:function c6g(d,e){this.a=d
this.b=e},
c6i:function c6i(d){this.a=d},
c6f:function c6f(d,e){this.a=d
this.b=e},
c6j:function c6j(d){this.a=d},
c6k:function c6k(d){this.a=d},
c6e:function c6e(d,e){this.a=d
this.b=e},
c6l:function c6l(d){this.a=d},
c6d:function c6d(d,e){this.a=d
this.b=e},
c6m:function c6m(d){this.a=d},
c6c:function c6c(d,e){this.a=d
this.b=e},
c6n:function c6n(d){this.a=d},
c6b:function c6b(d,e){this.a=d
this.b=e},
c6o:function c6o(d,e){this.a=d
this.b=e},
c68:function c68(d,e){this.a=d
this.b=e},
c69:function c69(d,e){this.a=d
this.b=e},
c67:function c67(d,e,f){this.a=d
this.b=e
this.c=f},
c6a:function c6a(d,e){this.a=d
this.b=e},
aqm:function aqm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqn:function aqn(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dl7:function dl7(d){this.a=d},
dl8:function dl8(d,e){this.a=d
this.b=e},
dl6:function dl6(){},
dl4:function dl4(d){this.a=d},
dl5:function dl5(d){this.a=d},
dlf:function dlf(d,e){this.a=d
this.b=e},
dle:function dle(d,e,f){this.a=d
this.b=e
this.c=f},
dlg:function dlg(d,e){this.a=d
this.b=e},
dld:function dld(d,e,f){this.a=d
this.b=e
this.c=f},
dlh:function dlh(d){this.a=d},
dlc:function dlc(d,e){this.a=d
this.b=e},
dli:function dli(d){this.a=d},
dlb:function dlb(d,e){this.a=d
this.b=e},
dlj:function dlj(d){this.a=d},
dla:function dla(d,e){this.a=d
this.b=e},
dlk:function dlk(d){this.a=d},
dl9:function dl9(d,e){this.a=d
this.b=e},
eks(d,e){return A.F9(d,!0,null,e)},
lS(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.awo:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[110]
F=c[153]
E=c[135]
H=c[173]
I=c[115]
K=c[183]
L=c[159]
M=c[144]
N=c[268]
O=c[205]
B=a.updateHolder(c[14],B)
D=c[267]
B.Xn.prototype={
aP(){var x=this
return A.k(["width",x.a,"height",x.b,"brightness",A.Tk(C.i.ag(x.c,1)),"contrast",A.Tk(C.i.ag(x.d,1)),"sharpness",A.Tk(C.i.ag(x.e,1))],y.N,y.K)}}
B.z6.prototype={
aP(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.k(["food_id",w,"grams",t,"source","food_db"],v,u):A.k(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
ga9I(){var x,w,v=this,u=v.a
if(u!=null)return u.apH(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.K3.prototype={
O(){return"_Tab."+this.b}}
B.Jv.prototype={
B(){return new B.asB(D.KQ)}}
B.asB.prototype={
Y(){var x=this
x.a8()
if(x.e==null&&x.f==null)x.PP()},
PP(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$PP=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.lS(o)
x=3
return A.h(t.aWo(),$async$PP)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dEZ(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aWJ(),$async$PP)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.aD(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.k(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$PP,w)},
p(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.b4y[x]
n.push(A.cT(A.aP(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dF2(v,w),v.d===w,!1,u))}q=A.b([new A.bs(K.wQ,q,u,new A.e("wellness-limits",r)),C.v,new A.ws(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bs(C.Q,p,u,D.cdo))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.arV(s,v.gajR(),u)
break
case 1:n=new B.amm(u)
break
case 2:n=D.cIx
break
case 3:n=new B.ahD(s,v.gajR(),u)
break
case 4:n=new B.aqm(s,v.gajR(),new B.dF3(v),u)
break
default:n=u}q.push(new A.fb(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.z(q,C.B,D.ckG,C.d,C.e,0,C.f)},
a3m(d){return this.bJD(d)},
bJD(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a3m=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lS(r).atc(d),$async$a3m)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.ps(t)
if(s!=null){r=u.c
r.toString
A.aD(r,s)
v=!1
x=1
break}u.j(new B.dF_(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a3m,w)}}
B.arV.prototype={
B(){var x=new A.aC(Date.now(),0,!1)
return new B.arW(A.bb(A.ad(x),A.ab(x),A.am(x),0,0,0,0))},
VH(d){return this.d.$1(d)}}
B.arW.prototype={
Y(){this.a8()
if(this.e==null)this.iQ()},
iQ(){var x=this.c
x.toString
this.j(new B.dzx(this,B.lS(x)))},
gaAs(){var x=new A.aC(Date.now(),0,!1),w=this.d,v=new A.aC(Date.now(),0,!1)
if(w.A(0,A.bb(A.ad(v),A.ab(v),A.am(v),0,0,0,0)))w=x
else{w=this.d
w=A.bb(A.ad(w),A.ab(w),A.am(w),12,0,0,0)}return w},
Yt(d){return this.baI(d)},
baI(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$Yt=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lS(r).aMV(d),$async$Yt)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.ps(t)
A.aD(r,s==null?""+d+" ml su eklendi.":s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Yt,w)},
Ae(d){return this.baq(d)},
bap(){return this.Ae(null)},
baq(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$Ae=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.lS(t)
t=v.c
t.toString
x=5
return A.h(A.bP(!0,new B.dzq(v,d),t,y.y),$async$Ae)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.iQ()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Um(d.e),$async$Ae)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$Ae,w)},
pm(){return this.bCn()},
bCn(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$pm=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.cW(null,null,!0,null,new B.dzv(),t,null,!0,!0,y.y),$async$pm)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aPO(!0)
x=6
return A.h(u.a.VH(i),$async$pm)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.auK(t),$async$pm)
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
o=B.lS(t)
x=8
return A.h(o.oV("meal",r,q),$async$pm)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.ps(n)
A.aD(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aX1(t,p),$async$pm)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Um(t),$async$pm)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.ps(m)
A.aD(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.cW(null,null,!0,null,new B.dzw(j,k),t,null,!0,!0,y.y),$async$pm)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.Ae(k),$async$pm)
case 17:x=14
break
case 15:x=18
return A.h(o.Um(k.e),$async$pm)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
A.aD(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$pm,w)},
Yq(){var x=0,w=A.q(y.H),v=this,u
var $async$Yq=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bP(!0,new B.dzp(v),u,y.y),$async$Yq)
case 2:if(e===!0&&v.c!=null)v.iQ()
return A.o(null,w)}})
return A.p($async$Yq,w)},
p(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.b_(q,q,q,L.rz,q,q,D.cbn,new B.dzD(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aC(Date.now(),0,!1)
w=x.A(0,A.bb(A.ad(w),A.ab(w),A.am(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.k(["x",B.a2_(x)],y.N,y.X)):B.a2_(x)
x=A.c(x,D.cfE,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aC(Date.now(),0,!1)
t=y.p
w=A.aj(A.b([o,new A.f6(1,C.bm,x,q),A.b_(q,q,q,C.cG,q,q,D.cG6,v.A(0,A.bb(A.ad(u),A.ab(u),A.am(u),0,0,0,0))?q:new B.dzE(r),q,q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.ct(F.b3,D.cn0,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbao(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c7(C.Fx,D.cow,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbCm(),q)
s=A.j(d).e
s===$&&A.d()
return A.z(A.b([w,C.p,A.a5(C.x,A.b([x,o,A.c7(D.aLu,D.c46,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gba_(),q)],t),C.z,q,8,8),C.G,new A.eF(r.e,new B.dzF(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCn(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aQC.prototype={
p(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.co5(A.b8(d,C.bl,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b60(m.c,m.d)
n=o.$5("energy",D.aHX,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.k(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.ab(m.e)
x=C.i.ab(m.f)
w=C.i.ab(m.r)
v=C.i.ab(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aJQ,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.lZ(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.k(["x",B.lZ(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aSK[u]
s=""+t
x.push(A.km(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.co6(this,t),r,r))}l=o.$6$action("water",D.aKC,"Su",v+" ml",l,new A.H(C.al,A.a5(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b60(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.k(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.k(["x",B.lZ(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.Fa,"Hareket",x,w),o.$5("variety",C.QI,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.k(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b2Y.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a2(x).i("cQ<1>"),x=new A.cQ(x,w),x=new A.aH(x,x.gF(0),w.i("aH<ai.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ai.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a2_(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.k(["meals",p,"x",C.i.ab(o)===C.i.ab(n)?B.lZ(o)+" kcal":B.lZ(o)+"\u2013"+B.lZ(n)+" kcal"],v,u))}k.push(A.aN(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.H(A.b([p,A.a("{x} ml su",A.k(["x",B.lZ(r.z)],v,u)),A.a("{activityMin} dk hareket",A.k(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.z(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.ckH,C.A,m)}}
B.JR.prototype={
B(){var x=$.G()
return new B.aml(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b8H)}}
B.aml.prototype={
gam0(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.c1(x)<11)v="breakfast"
else{if(A.c1(x)<16)x="lunch"
else x=A.c1(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
ak(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
n.ap()
x=n.a.d
if(x!=null){w=x.d
if(w==null)w=""
n.e.sbY(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.z6(m,r,o<=0?C.zd:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.z6(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cO8(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.G()
u.E$=0}t.P()},
T6(d){return this.bmx(d)},
bmx(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$T6=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.lS(s).aSj(d),$async$T6)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cNW(u,t))
case 1:return A.o(v,w)}})
return A.p($async$T6,w)},
ban(){var x,w,v,u=this,t=u.r.a.a,s=A.cy(A.aq(t,",","."))
t=u.w.a.a
x=A.cy(A.aq(t,",","."))
t=u.x.a.a
w=A.cy(A.aq(t,",","."))
if(C.b.t(u.f.a.a).length===0||s==null||s<=0){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
A.aD(t,A.i(v,"wellness.adVeGramGirin",null))
return}if(x==null||w==null||x<0||w<x){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
A.aD(t,A.i(v,"wellness.enerjiAraliginiEnAz",null))
return}u.j(new B.cNV(u,s,x,w))},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.aD(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cNX(u))
t=u.c
t.toString
t=B.lS(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gam0()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.at6(n?null:o.a,s,p,j,r,q,m),$async$nC)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cNY(u))
k=B.ps(l)
if(k!=null){j=u.c
j.toString
A.aD(j,k)
x=1
break}j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.aD(j,A.i(t,"wellness.ogunKaydedildi",null))
t=u.c
t.toString
A.S(t,!1).T(!0)
case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
p(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.dP(d,C.zd,new B.cO2()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.H(C.bC,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.gam0()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.ekS(),u=new A.an(u,A.J(u).i("an<1,2>")).gL(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bF(w,x,!0,v,D.c9T,new B.cO3(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aP(C.fi,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cwd,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbQd(),f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.H(C.al,new A.bs(C.Q,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.nD(g.Q,12),t=v.$ti,v=new A.aH(v,v.gF(0),t.i("aH<ai.E>")),r=y.O,t=t.i("ai.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.ab(q.e)+" g"
m=q.e
l=C.i.ab(m)
k=q.apH(m).a
m=q.apH(m).b
m=C.i.ab(k)===C.i.ab(m)?B.lZ(k)+" kcal":B.lZ(k)+"\u2013"+B.lZ(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a8(k,A.dSC(),A.a2(k).i("a8<1,l>")).H(0,", ")
w.push(A.aN(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cO4(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,N.RL,f))}x.push(new A.aE(f,180,A.bC(w,f,f,f,f,f,!1),f))
x.push(C.bU)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.H(new A.aB(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dL(d,0,y.G),v=J.Q(w.a),w=w.b,t=new A.dA(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gv()):A.aG(A.c8())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.ga9I().a
m=i.ga9I().b
n=C.i.ab(n)===C.i.ab(m)?B.lZ(n)+" kcal":B.lZ(n)+"\u2013"+B.lZ(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.f_(f,!1,f,D.aOo,f,!1,f,C.h.n(C.i.ab(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a6,f,1,f,!1,new B.cO5(p,g),f,f,f,f,f,C.o,C.r,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.cC():k).e
k===$&&A.d()
x.push(new A.H(C.al,A.aj(A.b([new A.ee(1,C.aN,n,f),new A.aE(90,f,m,f),A.b_(f,f,f,C.cE,f,f,new A.e("meal-item-remove-"+l,r),new B.cO6(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aE(200,f,A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cCI,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f)],a3)
for(q=[new A.bi("grams",g.r,"gram"),new A.bi("min",g.w,"en az kcal"),new A.bi("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aE(110,f,A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),o.b,f,f,f,f,f,2,new A.bQ(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a0(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.cex,f,f,g.gbam(),f,f))
x.push(A.hR(A.b([v,A.a5(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.cg4,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.ceh,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f))
a1.push(A.av(A.bC(x,f,f,f,f,f,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.k(["x",B.b60(a0.a,a0.b)],u,y.X)),D.cx0,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a0(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cO7(a4),f,f)
d=g.at
x=d?f:g.gT7()
a1.push(A.aj(A.b([a2,C.ae,A.ap(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.csc,f,f,f,x,f,f)],a3),C.w,f,C.dB,C.e,0,f))
return A.wd(f,f,new A.bO(D.asC,new A.H(C.t,A.z(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.cim,C.hb,f,f,f)}}
B.amm.prototype={
B(){return new B.amn()}}
B.amn.prototype={
Y(){this.a8()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.cOc(this,new A.aC(Date.now(),0,!1)))},
qH(d){return this.bjl(d)},
bjl(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qH=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cW(null,null,!0,null,new B.cOb(d),r,null,!0,!0,y.y),$async$qH)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lS(r).aQQ(d),$async$qH)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.ps(t)
A.aD(r,s==null?A.a("\xd6\u011f\xfcn silindi.",null):s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qH,w)},
p(d){var x=A.x(d)
return new A.eF(this.d,new B.cOh(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCn(),null,y.P)}}
B.S7.prototype={
B(){return new B.aX4()}}
B.aX4.prototype={
Y(){var x,w=this
w.a8()
if(w.d==null){x=w.c
x.toString
w.d=B.lS(x).aWc(w.a.c)}},
p(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.pO(w,new A.aE(v,v*1.25,A.bV(new B.d4u(this,x.ax),this.d,y.v),null),C.aM)}}
B.agL.prototype={
B(){return new B.agM()}}
B.agM.prototype={
Y(){this.a8()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.bUm(this,new A.aC(Date.now(),0,!1)))},
p(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.ct(F.b3,D.c3X,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bUq(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.z(A.b([A.a5(C.x,A.b([r,A.le(A.cA(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,x,t,t)],v),C.aa,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.eF(u.d,new B.bUr(u),t,u.gCn(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.JC.prototype={
B(){var x=$.G()
return new B.agK(new A.L(new A.ah("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.agK.prototype={
q(){var x=this,w=x.f,v=w.G$=$.G()
w.E$=0
w=x.r
w.G$=v
w.E$=0
w=x.w
w.G$=v
w.E$=0
x.P()},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:m=A.b4(u.f.a.a,null)
l=A.b4(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
A.aD(t,A.i(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bUe(u))
t=u.c
t.toString
t=B.lS(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.asY(A.cy(A.aq(p,",",".")),m,q,r,s,l),$async$nC)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bUf(u))
n=B.ps(o)
if(n!=null){t=u.c
t.toString
A.aD(t,n)
x=1
break}t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
A.aD(t,A.i(s,"wellness.hareketKaydedildi",null))
s=u.c
s.toString
A.S(s,!1).T(!0)
case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
p(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.j(d).e
n===$&&A.d()
n=A.c(A.i(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.eiG(),t=new A.an(t,A.J(t).i("an<1,2>")).gL(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bF(w,x,!0,u,D.cvF,new B.bUi(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.eiF(),q=new A.an(q,A.J(q).i("an<1,2>")).gL(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bF(w,x,!0,v,D.c29,new B.bUj(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.j,!1,o,!0,C.m,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cej,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.j,!1,o,!0,C.m,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cAD,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.z(A.b([u,x,w,v,A.Z(o,C.j,!1,o,!0,C.m,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cgz,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)],s),C.w,o,C.d,C.H,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a0(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bUk(d),o,o)
x=p.x?o:p.gT7()
w=A.j(d).e
w===$&&A.d()
return A.be(A.b([v,A.ap(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.q,o,o,D.clO,o,o,o,x,o,o)],s),new A.aE(420,o,t,o),o,D.c1v,!0,n)}}
B.ahD.prototype={
B(){return new B.ahE(A.aK(y.N),D.b8G)},
VH(d){return this.d.$1(d)}}
B.ahE.prototype={
gaMi(){var x=this.a.c
return x.e&&x.r},
Y(){var x=this
x.a8()
if(x.d==null&&x.gaMi())x.iQ()},
iQ(){return this.j(new B.c63(this))},
Co(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Co=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.auK(j),$async$Co)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c64(u))
j=u.c
j.toString
p=B.lS(j)
x=4
return A.h(p.oV("body",s,r),$async$Co)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c65(u))
j=u.c
j.toString
n=B.ps(o)
A.aD(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aMI(u.x,u.y,u.z,j,m,q,new A.aC(n,0,!1)),$async$Co)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Um(j),$async$Co)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c66(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b3(k)
A.aD(j,n.gae(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.k(["x",n.H(k," ")],y.N,y.X)))}else{j.toString
n=B.ps(l)
A.aD(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Co,w)},
a54(d){return this.bgP(d)},
bgP(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a54=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.Q(d),s=u.e;t.k();){r=t.gv()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.lS(t).aPi(p[1].a,p[0].a),$async$a54)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c5Y(s,u,p))}else{p=B.ps(q)
A.aD(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a54,w)},
qH(d){return this.bji(d)},
bji(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qH=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cW(null,null,!0,null,new B.c60(),r,null,!0,!0,y.y),$async$qH)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lS(r).aQO(d),$async$qH)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.ps(t)
A.aD(r,s==null?A.a("Foto\u011fraf silindi.",null):s)
u.j(new B.c61(u,d))
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qH,w)},
a55(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.an(f,A.J(f).i("an<1,2>")).gL(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aE(190,u,A.bF(t,g,!0,s,new A.e(d,y.O),new B.c62(h,g),y.N),u)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaMi()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fA(C.A,m,m,D.czC,new B.c6h(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c6i(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fA(C.A,m,m,D.cen,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.k(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c6j(n):m
t=A.j(d).e
t===$&&A.d()
return A.z(A.b([new A.bs(C.rm,x,m,m),C.v,w,v,A.ap(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.q,m,m,D.c87,m,m,m,u,m,m)],y.p),C.n,D.cxI,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a55("body-pose","Poz",B.eNM(),n.w,new B.c6k(n))
t=n.a55("body-distance","Kamera mesafesi",B.eO4(),n.x,new B.c6l(n))
s=n.a55("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eO5(),n.y,new B.c6m(n))
r=n.a55("body-lighting",A.a("I\u015f\u0131k",m),B.eR1(),n.z,new B.c6n(n))
q=n.at
p=q?m:n.gbQe()
o=y.p
return A.z(A.b([new A.bs(C.rm,x,m,new A.e("body-limits",y.O)),C.v,w,C.I,v,C.p,A.a5(C.x,A.b([u,t,s,r,A.ct(D.aMj,D.caM,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.afa,m,8,12),C.G,new A.eF(n.d,new B.c6o(n,k),m,n.gCn(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.aqm.prototype={
B(){return new B.aqn()},
VH(d){return this.d.$1(d)},
c1h(){return this.e.$0()}}
B.aqn.prototype={
gkr(){var x=this.d
return x===$?this.d=this.a.c:x},
galZ(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.n(x)
if(x==null)x=""
w=this.e=new A.L(new A.ah(x,C.D,C.C),$.G())}return w},
gam_(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ag(x,1)
if(x==null)x=""
w=$.G()
v.f!==$&&A.aA()
u=v.f=new A.L(new A.ah(x,C.D,C.C),w)}return u},
q(){var x=this.galZ(),w=$.G()
x.G$=w
x.E$=0
x=this.gam_()
x.G$=w
x.E$=0
this.P()},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.galZ()
r=A.b4(C.b.t(s.a.a),null)
q=C.b.t(u.gam_().a.a)
p=A.cy(A.aq(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.aD(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gkr().bVu(new B.dl7(r),new B.dl8(u,p))
x=3
return A.h(u.a.VH(t),$async$nC)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
A.aD(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
Od(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$Od=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:q=u.c
q.toString
x=3
return A.h(A.cW(null,null,!0,null,new B.dl6(),q,null,!0,!0,y.y),$async$Od)
case 3:if(e!==!0||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.h(B.lS(q).aQM(),$async$Od)
case 4:t=e
if(u.c==null){x=1
break}s=B.ps(t)
q=u.c
q.toString
r=s==null
A.aD(q,r?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):s)
if(r)u.a.c1h()
case 1:return A.o(v,w)}})
return A.p($async$Od,w)},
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
t.push(A.et(f,new A.e("pref-allergen-"+p,r),o,new B.dlf(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.beG[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.et(f,new A.e("pref-diet-"+m,r),l,new B.dlg(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.z,f,6,6)
o=g.galZ()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cBe,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)
o=g.gkr()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aE(320,f,l,f),C.G,A.fA(C.A,f,f,D.cDP,new B.dlh(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gkr().e){d=g.gam_()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.H(C.aB,new A.aE(320,f,A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.ccL,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f),f))}d=g.gkr()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cU(C.A,f,D.cyO,new B.dli(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gkr()
v=g.gkr().e?new B.dlj(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cU(C.A,f,D.cqD,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gkr()
v=A.b([],y.t)
for(s=y.S,r=A.bR([30,90,180,365,g.gkr().w],s),r=A.e6(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.k(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.aj(A.b([d,I.fm(f,!1,!1,v,D.cfw,new B.dlk(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.ap(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.cC6,f,f,f,g.gT7(),f,f))
o.push(C.bx)
o.push(C.bU)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.I)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.wK(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c7(D.aLn,D.ceH,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbjq(),x))
return A.z(o,C.n,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","JR(v)","JC(v)","A<C>(Ag)","A<~>(D)","A<~>({photo:Hb?})","A<~>(l)"])
B.dEZ.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.ps(x)},
$S:0}
B.dF2.prototype={
$1(d){var x=this.a
return x.j(new B.dF1(x,this.b))},
$S:2}
B.dF1.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dF3.prototype={
$0(){var x=this.a
x.j(new B.dF0(x))},
$S:0}
B.dF0.prototype={
$0(){var x=this.a
x.e=C.af6
x.d=D.KQ;++x.w},
$S:0}
B.dF_.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dzx.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.auZ(w.d.au(-5184e8),w.d)
x=w.d
w.f=v.aZs(x,x.au(864e8))},
$S:0}
B.dzq.prototype={
$1(d){return new B.JR(this.a.gaAs(),null,this.b,null)},
$S:z+2}
B.dzv.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dzt(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.be(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.cAL,u,u,u,new B.dzu(d),u,u)],y.p),new A.aE(520,u,x,u),u,u,!0,t)},
$S:13}
B.dzt.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dzu.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dzw.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.pO(A.bh(12),A.e_O(x.b,r,C.dN,!1,180,r,r),C.aM),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.H(C.bV,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.ab(w.c)
w=C.i.ag(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.k(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cw(A.z(u,C.n,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.a2)
x=A.j(d).e
x===$&&A.d()
x=A.a0(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dzr(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.be(A.b([x,A.ap(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.q,r,r,D.c6m,r,r,r,new B.dzs(d),r,r)],v),u,r,D.cyt,!1,q)},
$S:13}
B.dzr.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dzs.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dzp.prototype={
$1(d){return new B.JC(this.a.gaAs(),null)},
$S:z+3}
B.dzD.prototype={
$0(){var x=this.a
x.d=x.d.au(-864e8)
x.iQ()},
$S:0}
B.dzE.prototype={
$0(){var x=this.a
x.d=x.d.au(864e8)
x.iQ()},
$S:0}
B.dzF.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a6n(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaO(u),s=this.a,r=y.p,q=A.b([new B.aQC(t,s.a.c.c,s.gbaH(),v)],r),p=e.b
if(C.c.aa(p,new B.dzz(s))){x=A.a2(p)
w=x.i("eT<1,l>")
C.c.u(q,A.b([C.v,new A.bs(M.jl,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.k(["x",A.e9(new A.eT(new A.a6(p,new B.dzA(s),x.i("a6<1>")),new B.dzB(),w),w.i("aa.E")).H(0,", ")],y.N,y.X)),v,D.cjy)],r))}q.push(C.v)
q.push(new A.eF(s.f,new B.dzC(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.I)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.k(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b2Y(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.z(q,C.B,v,C.d,C.e,0,C.f)},
$S:1904}
B.dzz.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:604}
B.dzA.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:604}
B.dzB.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1906}
B.dzC.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b3(e)
if(q.gae(e))q=C.a1
else{x=A.b([],y.p)
for(q=q.gL(e),w=y.O,v=this.a;q.k();){u=q.gv()
t=u.a
s=u.b
x.push(G.aCF(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.n(A.c1(s)),2,"0")+":"+C.b.S(C.h.n(A.cD(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dzy(v,d,u),r,!1))}q=A.a5(C.x,x,C.z,r,6,6)}return q},
$S:1907}
B.dzy.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lS(s).aQW(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.ps(r)
A.aD(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.co5.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.aj(A.b([A.aP(e,w.ax.b,x,x,18),C.ae,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.I,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aE(this.a,x,A.aS(new A.H(C.K,A.z(u,C.n,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1908}
B.co6.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cO8.prototype={
$1(d){return this.a.T6("")},
$S:7}
B.cNW.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.ps(x)},
$S:0}
B.cNV.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eyn(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].cX(C.aJ)},
$S:0}
B.cNX.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cNY.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cO2.prototype={
$2(d,e){return new A.B(d.a+e.ga9I().a,d.b+e.ga9I().b)},
$S:1909}
B.cO3.prototype={
$1(d){var x=this.a
return x.j(new B.cO1(x,d))},
$S:4}
B.cO1.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gam0():w},
$S:0}
B.cO4.prototype={
$0(){var x=this.a
return x.j(new B.cO0(x,this.b))},
$S:0}
B.cO0.prototype={
$0(){var x=this.b
return this.a.z.push(new B.z6(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cO5.prototype={
$1(d){var x=A.cy(d)
if(x==null||x<=0)return
this.b.j(new B.cO_(this.a,x))},
$S:3}
B.cO_.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cO6.prototype={
$0(){var x=this.b
return x.j(new B.cNZ(this.a,x))},
$S:0}
B.cNZ.prototype={
$0(){return C.c.hK(this.b.z,this.a.b)},
$S:0}
B.cO7.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.cOc.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lS(v).aUZ(A.bb(A.ad(x),A.ab(x),A.am(x),0,0,0,0).au(-5184e8),A.bb(A.ad(x),A.ab(x),A.am(x),0,0,0,0).au(864e8))},
$S:0}
B.cOb.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunuSil",u),u,u,u,u,u,u,u,u,u)
x=A.c(this.a.e==null?A.a("\xd6\u011f\xfcn ve kalemleri silinir.",u):A.a("\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.cO9(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.be(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.c2X,u,u,u,new B.cOa(d),u,u)],y.p),x,u,u,!0,t)},
$S:13}
B.cO9.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.cOa.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.cOh.prototype={
$2(d,e){var x
if(J.bk(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bs(C.Q,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.z(A.b([A.bc(e,new B.cOg(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1910}
B.cOg.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.H(D.aCf,new B.S7(l,72,q),q))
l=d.c
x=B.ekS().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a2_(x)+" "+B.ehc(x)+" \xb7 "+B.b60(d.gc_G(),d.gc_F()),q,q,q,q,q,w.x,q,q,q),C.I],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.ab(u.c)
s=u.d
r=u.e
s=C.i.ab(s)===C.i.ab(r)?B.lZ(s)+" kcal":B.lZ(s)+"\u2013"+B.lZ(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.av(A.z(n,C.n,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.b_(q,q,q,H.eO,q,q,new A.e("meal-edit-"+p,o),new B.cOe(x,n,d),q,q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.b_(q,q,q,E.dT,q,q,new A.e("meal-delete-"+p,o),new B.cOf(x,d),q,q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.H(C.ag,A.aj(m,C.n,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aB,q)},
$S:1911}
B.cOe.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.cOd(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOd.prototype={
$1(d){var x=this.a
return new B.JR(x.b,x,null,null)},
$S:z+2}
B.cOf.prototype={
$0(){return this.a.qH(this.b)},
$S:0}
B.d4u.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.rL(u.a,v,C.i.ab(this.a.a.d*A.b8(d,C.dK,y.w).w.b),new B.d4t(),C.dN,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.BC(v,w==null?x.k2:w,!0)
break A}x=C.jm
break A}return x},
$S:1912}
B.d4t.prototype={
$3(d,e,f){return C.jm},
$S:124}
B.bUm.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lS(v).aMF(A.bb(A.ad(x),A.ab(x),A.am(x),0,0,0,0).au(-11232e8),A.bb(A.ad(x),A.ab(x),A.am(x),0,0,0,0).au(864e8))},
$S:0}
B.bUq.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.bUp(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bUp.prototype={
$1(d){return new B.JC(new A.aC(Date.now(),0,!1),null)},
$S:z+3}
B.bUr.prototype={
$2(d,e){var x
if(J.bk(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bs(C.Q,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.z(A.b([A.bc(e,new B.bUo(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:1913}
B.bUo.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.eiG().h(0,r)
r=q==null?r:q
q=d.d
x=B.eiF().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.k(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a2_(r)+" "+B.ehc(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ag(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.k(["x",B.lZ(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.k(["x",B.b60(d.w,d.x)],x,w)))
r=A.c(C.c.H(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aS(A.aN(!1,u,u,u,!0,u,u,u,!0,u,u,D.aLL,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.b_(u,u,u,E.dT,u,u,new A.e("activity-delete-"+t,s),new B.bUn(this.a,x,d),u,u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aB,u)},
$S:1914}
B.bUn.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lS(s).aQL(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.ps(r)
A.aD(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bUe.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bUf.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bUi.prototype={
$1(d){var x=this.a
return x.j(new B.bUh(x,d))},
$S:4}
B.bUh.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bUj.prototype={
$1(d){var x=this.a
return x.j(new B.bUg(x,d))},
$S:4}
B.bUg.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bUk.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.c63.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.lS(w).aO3()},
$S:0}
B.c64.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c65.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c66.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c5Y.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a2(x).i("cQ<1>")
x=A.a1(new A.cQ(x,w),w.i("ai.E"))
v.r=x},
$S:0}
B.c60.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.fotografiSil",u),u,u,u,u,u,u,u,u,u)
x=A.j(d).e
x===$&&A.d()
x=A.c(A.i(x,"wellness.fotografVeBilgileriKalici",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.c5Z(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.be(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.cpn,u,u,u,new B.c6_(d),u,u)],y.p),x,u,u,!0,t)},
$S:13}
B.c5Z.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.c6_.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.c61.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c62.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c6h.prototype={
$1(d){var x=this.a
return x.j(new B.c6g(x,d))},
$S:19}
B.c6g.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c6i.prototype={
$1(d){var x=this.a
return x.j(new B.c6f(x,d))},
$S:19}
B.c6f.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c6j.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.VH(t.c.aPT(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c6k.prototype={
$1(d){var x=this.a
return x.j(new B.c6e(x,d))},
$S:3}
B.c6e.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c6l.prototype={
$1(d){var x=this.a
return x.j(new B.c6d(x,d))},
$S:3}
B.c6d.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c6m.prototype={
$1(d){var x=this.a
return x.j(new B.c6c(x,d))},
$S:3}
B.c6c.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c6n.prototype={
$1(d){var x=this.a
return x.j(new B.c6b(x,d))},
$S:3}
B.c6b.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c6o.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b3(a3)
if(a1.gae(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bs(C.Q,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.av(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.k(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c68(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.aj(A.b([t,A.es(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cBm,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gL(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gv()
n=o.a
m=A.b([new B.S7(o.c,184,e),C.a0,A.c(B.a2_(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.k(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.k(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.k(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.U(q)
k=k==null?e:k.f
k=(k==null?$.cC():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.U(q)
i=i==null?e:i.f
i=(i==null?$.cC():i).e
i===$&&A.d()
m.push(A.aj(A.b([new A.LS(l,new B.c69(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.afe,new A.e("body-select-"+n,t)),k,C.hM,A.b_(e,e,e,E.dT,e,e,new A.e("body-delete-"+n,t),new B.c6a(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aE(200,e,new A.bB(e,e,e,e,C.A,new A.H(C.eM,A.z(m,C.n,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.u(a0,A.b([s,C.p,A.a5(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.gjx(),e,e,e,e,e,x.w,e,e,e),C.I,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.k(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.H(C.bC,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.H(C.bC,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.z(A.b([new B.S7(g.c,160,e),A.c(B.a2_(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.u(a0,A.b([C.G,A.aS(new A.H(C.K,A.z(x,C.n,e,C.d,C.e,0,C.f),e),e,e,e,D.cfA,C.A,e)],d))}return A.z(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1915}
B.c68.prototype={
$0(){return this.a.a54(this.b)},
$S:0}
B.c69.prototype={
$1(d){var x=this.a
return x.j(new B.c67(x,d,this.b))},
$S:19}
B.c67.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c6a.prototype={
$0(){return this.a.qH(this.b)},
$S:0}
B.dl7.prototype={
$0(){return this.a},
$S:1916}
B.dl8.prototype={
$0(){return this.a.gkr().e?this.b:null},
$S:334}
B.dl6.prototype={
$1(d){var x,w,v,u,t=null,s=A.j(d).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.tumBeslenmeVerileriniSil",t),t,t,t,t,t,t,t,t,t)
x=A.c(A.a("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",t),t,t,t,t,t,t,t,t,t)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.dl4(d),t,t)
v=A.q_(A.x(d).ax.fy,t,t,t,t,t,t)
u=A.j(d).e
u===$&&A.d()
return A.be(A.b([w,A.ap(!1,A.c(A.i(u,"wellness.kaliciOlarakSil",t),t,t,t,t,t,t,t,t,t),C.q,t,t,D.ccF,t,t,t,new B.dl5(d),t,v)],y.p),x,t,t,!0,s)},
$S:13}
B.dl4.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dl5.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dlf.prototype={
$1(d){var x=this.a
return x.j(new B.dle(x,d,this.b))},
$S:2}
B.dle.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gkr()
if(r.b){x=A.a1(q.gkr().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gkr().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bUb(x)},
$S:0}
B.dlg.prototype={
$1(d){var x=this.a
return x.j(new B.dld(x,d,this.b))},
$S:2}
B.dld.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gkr()
if(r.b){x=A.a1(q.gkr().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gkr().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bUh(x)},
$S:0}
B.dlh.prototype={
$1(d){var x=this.a
return x.j(new B.dlc(x,d))},
$S:19}
B.dlc.prototype={
$0(){var x=this.a,w=x.gkr(),v=this.b===!0
return x.d=w.aPT(v,v&&null)},
$S:0}
B.dli.prototype={
$1(d){var x=this.a
return x.j(new B.dlb(x,d))},
$S:2}
B.dlb.prototype={
$0(){var x=this.a
return x.d=x.gkr().aPO(this.b)},
$S:0}
B.dlj.prototype={
$1(d){var x=this.a
return x.j(new B.dla(x,d))},
$S:2}
B.dla.prototype={
$0(){var x=this.a
return x.d=x.gkr().bUd(this.b)},
$S:0}
B.dlk.prototype={
$1(d){var x=this.a
return x.j(new B.dl9(x,d))},
$S:49}
B.dl9.prototype={
$0(){var x=this.a
return x.d=x.gkr().bUX(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.asB.prototype,"gajR","a3m",4)
var u
w(u=B.arW.prototype,"gCn","iQ",1)
x(u,"gbaH","Yt",5)
v(u,"gbao",0,0,null,["$1$photo","$0"],["Ae","bap"],6,0,0)
w(u,"gbCm","pm",0)
w(u,"gba_","Yq",0)
x(u=B.aml.prototype,"gbQd","T6",7)
w(u,"gbam","ban",1)
w(u,"gT7","nC",0)
w(B.amn.prototype,"gCn","iQ",1)
w(B.agM.prototype,"gCn","iQ",1)
w(B.agK.prototype,"gT7","nC",0)
w(u=B.ahE.prototype,"gCn","iQ",1)
w(u,"gbQe","Co",0)
w(u=B.aqn.prototype,"gT7","nC",0)
w(u,"gbjq","Od",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Xn,B.z6])
w(B.K3,A.iT)
x(A.E,[B.Jv,B.arV,B.JR,B.amm,B.S7,B.agL,B.JC,B.ahD,B.aqm])
x(A.F,[B.asB,B.arW,B.aml,B.amn,B.aX4,B.agM,B.agK,B.ahE,B.aqn])
x(A.dG,[B.dEZ,B.dF1,B.dF3,B.dF0,B.dF_,B.dzx,B.dzt,B.dzu,B.dzr,B.dzs,B.dzD,B.dzE,B.dzy,B.co6,B.cNW,B.cNV,B.cNX,B.cNY,B.cO1,B.cO4,B.cO0,B.cO_,B.cO6,B.cNZ,B.cO7,B.cOc,B.cO9,B.cOa,B.cOe,B.cOf,B.bUm,B.bUq,B.bUn,B.bUe,B.bUf,B.bUh,B.bUg,B.bUk,B.c63,B.c64,B.c65,B.c66,B.c5Y,B.c5Z,B.c6_,B.c61,B.c6g,B.c6f,B.c6j,B.c6e,B.c6d,B.c6c,B.c6b,B.c68,B.c67,B.c6a,B.dl7,B.dl8,B.dl4,B.dl5,B.dle,B.dld,B.dlc,B.dlb,B.dla,B.dl9])
x(A.de,[B.dF2,B.dzq,B.dzv,B.dzw,B.dzp,B.dzz,B.dzA,B.dzB,B.co5,B.cO8,B.cO3,B.cO5,B.cOb,B.cOg,B.cOd,B.d4t,B.bUp,B.bUo,B.bUi,B.bUj,B.c60,B.c62,B.c6h,B.c6i,B.c6k,B.c6l,B.c6m,B.c6n,B.c69,B.dl6,B.dlf,B.dlg,B.dlh,B.dli,B.dlj,B.dlk])
x(A.ey,[B.dzF,B.dzC,B.cO2,B.cOh,B.d4u,B.bUr,B.c6o])
x(A.N,[B.aQC,B.b2Y])})()
A.dc(b.typeUniverse,JSON.parse('{"arV":{"E":[],"r":[]},"JR":{"E":[],"r":[]},"amm":{"E":[],"r":[]},"S7":{"E":[],"r":[]},"agL":{"E":[],"r":[]},"JC":{"E":[],"r":[]},"ahD":{"E":[],"r":[]},"aqm":{"E":[],"r":[]},"Jv":{"E":[],"r":[]},"asB":{"F":["Jv"]},"arW":{"F":["arV"]},"aQC":{"N":[],"r":[]},"b2Y":{"N":[],"r":[]},"aml":{"F":["JR"]},"amn":{"F":["amm"]},"aX4":{"F":["S7"]},"agM":{"F":["agL"]},"agK":{"F":["JC"]},"ahE":{"F":["ahD"]},"aqn":{"F":["aqm"]}}'))
var y=(function rtii(){var x=A.U
return{T:x("pC"),f:x("jD"),r:x("ay<l>"),c:x("ay<D>"),W:x("y<w1>"),I:x("y<ay<l>>"),t:x("y<ay<D>>"),n:x("y<z6>"),s:x("y<l>"),p:x("y<r>"),G:x("z6"),z:x("rW"),w:x("hz"),K:x("R"),k:x("eF<u<pC>>"),V:x("eF<u<w1>>"),P:x("eF<u<rW>>"),l:x("eF<u<Af>>"),m:x("eF<Ei>"),v:x("V<l>"),N:x("l"),O:x("e<l>"),o:x("agm"),y:x("C"),A:x("@"),S:x("D"),X:x("R?"),E:x("Xn?"),U:x("+(lR,l,Xn)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.asC=new A.aU(0,1/0,0,820)
D.aCf=new A.aB(0,0,12,0)
D.aHX=new A.X(61818,"MaterialIcons",!1)
D.Fa=new A.X(63165,"MaterialIcons",!1)
D.aJQ=new A.X(983193,"MaterialIcons",!1)
D.aKC=new A.X(984725,"MaterialIcons",!1)
D.aHy=new A.X(61352,"MaterialIcons",!1)
D.aLn=new A.aI(D.aHy,null,null,null,null)
D.aJi=new A.X(63160,"MaterialIcons",!1)
D.aLu=new A.aI(D.aJi,null,null,null,null)
D.aLL=new A.aI(D.Fa,null,null,null,null)
D.aKh=new A.X(983659,"MaterialIcons",!1)
D.aMj=new A.aI(D.aKh,null,null,null,null)
D.aOo=new A.bQ(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aSK=x([200,500],A.U("y<D>"))
D.aIG=new A.X(62541,"MaterialIcons",!1)
D.KQ=new B.K3("Bug\xfcn",D.aIG,0,"today")
D.cLU=new B.K3("\xd6\u011f\xfcnler",C.ij,1,"meals")
D.cLS=new B.K3("Hareket",D.Fa,2,"activity")
D.cLR=new B.K3("V\xfccut foto\u011fraflar\u0131",C.EW,3,"body")
D.cLT=new B.K3("Ayarlar",C.x6,4,"settings")
D.b4y=x([D.KQ,D.cLU,D.cLS,D.cLR,D.cLT],A.U("y<K3>"))
D.b8G=x([],y.W)
D.b8H=x([],A.U("y<GB>"))
D.beG=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.c1v=new A.e("activity-editor",y.O)
D.c29=new A.e("act-intensity",y.O)
D.c2X=new A.e("meal-delete-confirm",y.O)
D.c3X=new A.e("activity-add",y.O)
D.c46=new A.e("wellness-add-activity",y.O)
D.c6m=new A.e("meal-photo-continue",y.O)
D.c87=new A.e("body-consent-save",y.O)
D.c9T=new A.e("meal-type",y.O)
D.caM=new A.e("body-upload",y.O)
D.cbn=new A.e("wellness-prev-day",y.O)
D.ccF=new A.e("wellness-delete-all-confirm",y.O)
D.ccL=new A.e("pref-weight",y.O)
D.cdo=new A.e("wellness-error",y.O)
D.ceh=new A.e("meal-note",y.O)
D.cej=new A.e("act-duration",y.O)
D.cen=new A.e("body-consent",y.O)
D.cex=new A.e("meal-manual-add",y.O)
D.ceH=new A.e("wellness-delete-all",y.O)
D.cfw=new A.e("pref-retention",y.O)
D.cfA=new A.e("body-compare-result",y.O)
D.cfE=new A.e("wellness-day",y.O)
D.cg4=new A.e("meal-manual",y.O)
D.cgz=new A.e("act-steps",y.O)
D.cim=new A.e("meal-editor",y.O)
D.cjy=new A.e("wellness-allergen-warnings",y.O)
D.ckG=new A.e("wellness-view",y.O)
D.ckH=new A.e("wellness-week",y.O)
D.clO=new A.e("act-save",y.O)
D.cn0=new A.e("wellness-add-meal",y.O)
D.cow=new A.e("wellness-photo-meal",y.O)
D.cpn=new A.e("body-delete-confirm",y.O)
D.cqD=new A.e("pref-body-consent",y.O)
D.csc=new A.e("meal-save",y.O)
D.cvF=new A.e("act-kind",y.O)
D.cwd=new A.e("meal-food-search",y.O)
D.cx0=new A.e("meal-preview",y.O)
D.cxI=new A.e("body-gate",y.O)
D.cyt=new A.e("meal-photo-result",y.O)
D.cyO=new A.e("pref-photo-consent",y.O)
D.czC=new A.e("body-adult",y.O)
D.cAD=new A.e("act-distance",y.O)
D.cAL=new A.e("photo-consent-grant",y.O)
D.cBe=new A.e("pref-water",y.O)
D.cBm=new A.e("body-compare",y.O)
D.cC6=new A.e("pref-save",y.O)
D.cCI=new A.e("meal-manual-name",y.O)
D.cDP=new A.e("pref-adult",y.O)
D.cG6=new A.e("wellness-next-day",y.O)
D.cIx=new B.agL(null)})()};
(a=>{a["dwEUhyIw63F278+irW0SBoZPZ7A="]=a.current})($__dart_deferred_initializers__);