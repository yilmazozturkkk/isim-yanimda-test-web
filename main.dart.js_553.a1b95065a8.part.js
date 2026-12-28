((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
eA_(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Xr(a2,a1,0,0,0)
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
return new B.Xr(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
Ou(d){return B.eA0(d)},
eA0(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Ou=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.ekY(d,null),$async$Ou)
case 8:x=7
return A.h(f.jS(),$async$Ou)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pz(r))
x=10
return A.h(B.ekY(d,p),$async$Ou)
case 10:x=9
return A.h(f.jS(),$async$Ou)
case 9:o=f
x=11
return A.h(o.b.rl(C.FT),$async$Ou)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eA_(J.u3(C.cS.ge7(n)),m,l,q,r)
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
return A.p($async$Ou,w)},
Xr:function Xr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eln(){var x=null,w=y.N
return A.k(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
ejb(){var x=null,w=y.N
return A.k(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
eja(){var x=y.N
return A.k(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eOg(){var x=y.N
return A.k(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eOz(){var x=y.N
return A.k(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eOA(){var x=y.N
return A.k(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eRw(){var x=y.N
return A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
m0(d){var x,w,v,u=C.h.n(C.i.ab(d)),t=new A.e_("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a7(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.n(0)},
b66(d,e){return C.i.ab(d)===C.i.ab(e)?B.m0(d)+" kcal":B.m0(d)+"\u2013"+B.m0(e)+" kcal"},
eyT(d,e,f,g){return new B.z7(null,null,null,g,d,f,e)},
z7:function z7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pt(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.as){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b0){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a3){w=d.a
x=w
break A}}return x},
a23(d){var x=null
return""+A.am(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.aa(d)-1]},
ehH(d){return C.b.S(C.h.n(A.c1(d)),2,"0")+":"+C.b.S(C.h.n(A.cD(d)),2,"0")},
auP(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$auP=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.KK("image/png,image/jpeg,image/webp"),$async$auP)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.J0.l(0,u)){u=A.j(d).e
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
return A.h(B.Ou(t),$async$auP)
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
return A.p($async$auP,w)},
eF0(){return new B.Jx(null)},
K5:function K5(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Jx:function Jx(d){this.a=d},
asG:function asG(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dFr:function dFr(d,e){this.a=d
this.b=e},
dFv:function dFv(d,e){this.a=d
this.b=e},
dFu:function dFu(d,e){this.a=d
this.b=e},
dFw:function dFw(d){this.a=d},
dFt:function dFt(d){this.a=d},
dFs:function dFs(d,e){this.a=d
this.b=e},
as_:function as_(d,e,f){this.c=d
this.d=e
this.a=f},
as0:function as0(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dA_:function dA_(d,e){this.a=d
this.b=e},
dzT:function dzT(d,e){this.a=d
this.b=e},
dzY:function dzY(){},
dzW:function dzW(d){this.a=d},
dzX:function dzX(d){this.a=d},
dzZ:function dzZ(d,e){this.a=d
this.b=e},
dzU:function dzU(d){this.a=d},
dzV:function dzV(d){this.a=d},
dzS:function dzS(d){this.a=d},
dA5:function dA5(d){this.a=d},
dA6:function dA6(d){this.a=d},
dA7:function dA7(d,e){this.a=d
this.b=e},
dA1:function dA1(d){this.a=d},
dA2:function dA2(d){this.a=d},
dA3:function dA3(){},
dA4:function dA4(d){this.a=d},
dA0:function dA0(d,e,f){this.a=d
this.b=e
this.c=f},
aQI:function aQI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
coy:function coy(d,e){this.a=d
this.b=e},
coz:function coz(d,e){this.a=d
this.b=e},
b33:function b33(d,e){this.c=d
this.a=e},
JT:function JT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amq:function amq(d,e,f,g,h,i,j,k){var _=this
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
cOB:function cOB(d){this.a=d},
cOo:function cOo(d,e){this.a=d
this.b=e},
cOn:function cOn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cOp:function cOp(d){this.a=d},
cOq:function cOq(d){this.a=d},
cOv:function cOv(){},
cOw:function cOw(d){this.a=d},
cOu:function cOu(d,e){this.a=d
this.b=e},
cOx:function cOx(d,e){this.a=d
this.b=e},
cOt:function cOt(d,e){this.a=d
this.b=e},
cOy:function cOy(d,e){this.a=d
this.b=e},
cOs:function cOs(d,e){this.a=d
this.b=e},
cOz:function cOz(d,e){this.a=d
this.b=e},
cOr:function cOr(d,e){this.a=d
this.b=e},
cOA:function cOA(d){this.a=d},
amr:function amr(d){this.a=d},
ams:function ams(){this.c=this.a=this.d=null},
cOF:function cOF(d,e){this.a=d
this.b=e},
cOE:function cOE(d){this.a=d},
cOC:function cOC(d){this.a=d},
cOD:function cOD(d){this.a=d},
cOK:function cOK(d,e){this.a=d
this.b=e},
cOJ:function cOJ(d,e,f){this.a=d
this.b=e
this.c=f},
cOH:function cOH(d,e,f){this.a=d
this.b=e
this.c=f},
cOG:function cOG(d){this.a=d},
cOI:function cOI(d,e){this.a=d
this.b=e},
Sa:function Sa(d,e,f){this.c=d
this.d=e
this.a=f},
aXa:function aXa(){this.c=this.a=this.d=null},
d4X:function d4X(d,e){this.a=d
this.b=e},
d4W:function d4W(){},
agQ:function agQ(d){this.a=d},
agR:function agR(){this.c=this.a=this.d=null},
bUO:function bUO(d,e){this.a=d
this.b=e},
bUS:function bUS(d,e){this.a=d
this.b=e},
bUR:function bUR(){},
bUT:function bUT(d){this.a=d},
bUQ:function bUQ(d,e){this.a=d
this.b=e},
bUP:function bUP(d,e,f){this.a=d
this.b=e
this.c=f},
JE:function JE(d,e){this.c=d
this.a=e},
agP:function agP(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bUG:function bUG(d){this.a=d},
bUH:function bUH(d){this.a=d},
bUK:function bUK(d){this.a=d},
bUJ:function bUJ(d,e){this.a=d
this.b=e},
bUL:function bUL(d){this.a=d},
bUI:function bUI(d,e){this.a=d
this.b=e},
bUM:function bUM(d){this.a=d},
ahI:function ahI(d,e,f){this.c=d
this.d=e
this.a=f},
ahJ:function ahJ(d,e){var _=this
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
c6v:function c6v(d){this.a=d},
c6w:function c6w(d){this.a=d},
c6x:function c6x(d){this.a=d},
c6y:function c6y(d){this.a=d},
c6p:function c6p(d,e,f){this.a=d
this.b=e
this.c=f},
c6s:function c6s(){},
c6q:function c6q(d){this.a=d},
c6r:function c6r(d){this.a=d},
c6t:function c6t(d,e){this.a=d
this.b=e},
c6u:function c6u(d,e){this.a=d
this.b=e},
c6J:function c6J(d){this.a=d},
c6I:function c6I(d,e){this.a=d
this.b=e},
c6K:function c6K(d){this.a=d},
c6H:function c6H(d,e){this.a=d
this.b=e},
c6L:function c6L(d){this.a=d},
c6M:function c6M(d){this.a=d},
c6G:function c6G(d,e){this.a=d
this.b=e},
c6N:function c6N(d){this.a=d},
c6F:function c6F(d,e){this.a=d
this.b=e},
c6O:function c6O(d){this.a=d},
c6E:function c6E(d,e){this.a=d
this.b=e},
c6P:function c6P(d){this.a=d},
c6D:function c6D(d,e){this.a=d
this.b=e},
c6Q:function c6Q(d,e){this.a=d
this.b=e},
c6A:function c6A(d,e){this.a=d
this.b=e},
c6B:function c6B(d,e){this.a=d
this.b=e},
c6z:function c6z(d,e,f){this.a=d
this.b=e
this.c=f},
c6C:function c6C(d,e){this.a=d
this.b=e},
aqr:function aqr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqs:function aqs(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dlA:function dlA(d){this.a=d},
dlB:function dlB(d,e){this.a=d
this.b=e},
dlz:function dlz(){},
dlx:function dlx(d){this.a=d},
dly:function dly(d){this.a=d},
dlI:function dlI(d,e){this.a=d
this.b=e},
dlH:function dlH(d,e,f){this.a=d
this.b=e
this.c=f},
dlJ:function dlJ(d,e){this.a=d
this.b=e},
dlG:function dlG(d,e,f){this.a=d
this.b=e
this.c=f},
dlK:function dlK(d){this.a=d},
dlF:function dlF(d,e){this.a=d
this.b=e},
dlL:function dlL(d){this.a=d},
dlE:function dlE(d,e){this.a=d
this.b=e},
dlM:function dlM(d){this.a=d},
dlD:function dlD(d,e){this.a=d
this.b=e},
dlN:function dlN(d){this.a=d},
dlC:function dlC(d,e){this.a=d
this.b=e},
ekY(d,e){return A.Fc(d,!0,null,e)},
lU(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.awx:x}},D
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
B.Xr.prototype={
aP(){var x=this
return A.k(["width",x.a,"height",x.b,"brightness",A.Tn(C.i.ag(x.c,1)),"contrast",A.Tn(C.i.ag(x.d,1)),"sharpness",A.Tn(C.i.ag(x.e,1))],y.N,y.K)}}
B.z7.prototype={
aP(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.k(["food_id",w,"grams",t,"source","food_db"],v,u):A.k(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
ga9R(){var x,w,v=this,u=v.a
if(u!=null)return u.apO(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.K5.prototype={
O(){return"_Tab."+this.b}}
B.Jx.prototype={
B(){return new B.asG(D.KY)}}
B.asG.prototype={
Y(){var x=this
x.a8()
if(x.e==null&&x.f==null)x.PV()},
PV(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$PV=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.lU(o)
x=3
return A.h(t.aWt(),$async$PV)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dFr(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aWO(),$async$PV)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.aD(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.k(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$PV,w)},
p(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.b4I[x]
n.push(A.cT(A.aP(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dFv(v,w),v.d===w,!1,u))}q=A.b([new A.bs(K.wS,q,u,new A.e("wellness-limits",r)),C.v,new A.wt(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bs(C.Q,p,u,D.cdu))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.as_(s,v.gajZ(),u)
break
case 1:n=new B.amr(u)
break
case 2:n=D.cIE
break
case 3:n=new B.ahI(s,v.gajZ(),u)
break
case 4:n=new B.aqr(s,v.gajZ(),new B.dFw(v),u)
break
default:n=u}q.push(new A.fb(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.z(q,C.B,D.ckM,C.d,C.e,0,C.f)},
a3s(d){return this.bJR(d)},
bJR(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a3s=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lU(r).atj(d),$async$a3s)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pt(t)
if(s!=null){r=u.c
r.toString
A.aD(r,s)
v=!1
x=1
break}u.j(new B.dFs(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a3s,w)}}
B.as_.prototype={
B(){var x=new A.aC(Date.now(),0,!1)
return new B.as0(A.bb(A.ad(x),A.aa(x),A.am(x),0,0,0,0))},
VL(d){return this.d.$1(d)}}
B.as0.prototype={
Y(){this.a8()
if(this.e==null)this.iQ()},
iQ(){var x=this.c
x.toString
this.j(new B.dA_(this,B.lU(x)))},
gaAA(){var x=new A.aC(Date.now(),0,!1),w=this.d,v=new A.aC(Date.now(),0,!1)
if(w.A(0,A.bb(A.ad(v),A.aa(v),A.am(v),0,0,0,0)))w=x
else{w=this.d
w=A.bb(A.ad(w),A.aa(w),A.am(w),12,0,0,0)}return w},
Yy(d){return this.baV(d)},
baV(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$Yy=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lU(r).aN2(d),$async$Yy)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pt(t)
A.aD(r,s==null?""+d+" ml su eklendi.":s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Yy,w)},
Ah(d){return this.baD(d)},
baC(){return this.Ah(null)},
baD(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$Ah=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.lU(t)
t=v.c
t.toString
x=5
return A.h(A.bP(!0,new B.dzT(v,d),t,y.y),$async$Ah)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.iQ()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Us(d.e),$async$Ah)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$Ah,w)},
pn(){return this.bCA()},
bCA(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$pn=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.cW(null,null,!0,null,new B.dzY(),t,null,!0,!0,y.y),$async$pn)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aPU(!0)
x=6
return A.h(u.a.VL(i),$async$pn)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.auP(t),$async$pn)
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
o=B.lU(t)
x=8
return A.h(o.oW("meal",r,q),$async$pn)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pt(n)
A.aD(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aX6(t,p),$async$pn)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Us(t),$async$pn)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pt(m)
A.aD(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.cW(null,null,!0,null,new B.dzZ(j,k),t,null,!0,!0,y.y),$async$pn)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.Ah(k),$async$pn)
case 17:x=14
break
case 15:x=18
return A.h(o.Us(k.e),$async$pn)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
A.aD(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$pn,w)},
Yv(){var x=0,w=A.q(y.H),v=this,u
var $async$Yv=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bP(!0,new B.dzS(v),u,y.y),$async$Yv)
case 2:if(e===!0&&v.c!=null)v.iQ()
return A.o(null,w)}})
return A.p($async$Yv,w)},
p(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.b_(q,q,q,L.rA,q,q,D.cbt,new B.dA5(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aC(Date.now(),0,!1)
w=x.A(0,A.bb(A.ad(w),A.aa(w),A.am(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.k(["x",B.a23(x)],y.N,y.X)):B.a23(x)
x=A.c(x,D.cfK,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aC(Date.now(),0,!1)
t=y.p
w=A.aj(A.b([o,new A.f7(1,C.bm,x,q),A.b_(q,q,q,C.cG,q,q,D.cGd,v.A(0,A.bb(A.ad(u),A.aa(u),A.am(u),0,0,0,0))?q:new B.dA6(r),q,q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.ct(F.b3,D.cn6,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbaB(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c7(C.FD,D.coC,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbCz(),q)
s=A.j(d).e
s===$&&A.d()
return A.z(A.b([w,C.p,A.a5(C.x,A.b([x,o,A.c7(D.aLE,D.c4c,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbac(),q)],t),C.z,q,8,8),C.G,new A.eG(r.e,new B.dA7(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCr(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aQI.prototype={
p(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.coy(A.b8(d,C.bl,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b66(m.c,m.d)
n=o.$5("energy",D.aI5,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.k(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.ab(m.e)
x=C.i.ab(m.f)
w=C.i.ab(m.r)
v=C.i.ab(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aJZ,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.m0(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.k(["x",B.m0(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aSU[u]
s=""+t
x.push(A.ko(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.coz(this,t),r,r))}l=o.$6$action("water",D.aKL,"Su",v+" ml",l,new A.H(C.al,A.a5(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b66(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.k(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.k(["x",B.m0(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.Ff,"Hareket",x,w),o.$5("variety",C.QQ,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.k(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b33.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a2(x).i("cQ<1>"),x=new A.cQ(x,w),x=new A.aH(x,x.gF(0),w.i("aH<ai.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ai.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a23(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.k(["meals",p,"x",C.i.ab(o)===C.i.ab(n)?B.m0(o)+" kcal":B.m0(o)+"\u2013"+B.m0(n)+" kcal"],v,u))}k.push(A.aN(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.H(A.b([p,A.a("{x} ml su",A.k(["x",B.m0(r.z)],v,u)),A.a("{activityMin} dk hareket",A.k(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.z(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.ckN,C.A,m)}}
B.JT.prototype={
B(){var x=$.G()
return new B.amq(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b8R)}}
B.amq.prototype={
gam8(){var x,w,v=this.y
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
if(q)r=new B.z7(m,r,o<=0?C.zf:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.z7(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cOB(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.G()
u.E$=0}t.P()},
Tc(d){return this.bmK(d)},
bmK(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$Tc=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.lU(s).aSo(d),$async$Tc)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cOo(u,t))
case 1:return A.o(v,w)}})
return A.p($async$Tc,w)},
baA(){var x,w,v,u=this,t=u.r.a.a,s=A.cy(A.aq(t,",","."))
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
return}u.j(new B.cOn(u,s,x,w))},
nB(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$nB=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.aD(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cOp(u))
t=u.c
t.toString
t=B.lU(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gam8()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.atd(n?null:o.a,s,p,j,r,q,m),$async$nB)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cOq(u))
k=B.pt(l)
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
return A.p($async$nB,w)},
p(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.dP(d,C.zf,new B.cOv()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.H(C.bC,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.gam8()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.eln(),u=new A.an(u,A.J(u).i("an<1,2>")).gL(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bF(w,x,!0,v,D.c9Z,new B.cOw(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aP(C.fi,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cwk,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbQr(),f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)],a3)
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
k=q.apO(m).a
m=q.apO(m).b
m=C.i.ab(k)===C.i.ab(m)?B.m0(k)+" kcal":B.m0(k)+"\u2013"+B.m0(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a8(k,A.dT4(),A.a2(k).i("a8<1,l>")).H(0,", ")
w.push(A.aN(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cOx(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,N.RS,f))}x.push(new A.aE(f,180,A.bC(w,f,f,f,f,f,!1),f))
x.push(C.bU)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.H(new A.aB(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dM(d,0,y.G),v=J.Q(w.a),w=w.b,t=new A.dA(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gv()):A.aG(A.c8())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.ga9R().a
m=i.ga9R().b
n=C.i.ab(n)===C.i.ab(m)?B.m0(n)+" kcal":B.m0(n)+"\u2013"+B.m0(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.f_(f,!1,f,D.aOy,f,!1,f,C.h.n(C.i.ab(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a6,f,1,f,!1,new B.cOy(p,g),f,f,f,f,f,C.o,C.r,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.cC():k).e
k===$&&A.d()
x.push(new A.H(C.al,A.aj(A.b([new A.ee(1,C.aN,n,f),new A.aE(90,f,m,f),A.b_(f,f,f,C.cE,f,f,new A.e("meal-item-remove-"+l,r),new B.cOz(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aE(200,f,A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cCP,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f)],a3)
for(q=[new A.bi("grams",g.r,"gram"),new A.bi("min",g.w,"en az kcal"),new A.bi("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aE(110,f,A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),o.b,f,f,f,f,f,2,new A.bQ(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a0(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.ceD,f,f,g.gbaz(),f,f))
x.push(A.hR(A.b([v,A.a5(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.cga,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cen,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f))
a1.push(A.av(A.bC(x,f,f,f,f,f,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.k(["x",B.b66(a0.a,a0.b)],u,y.X)),D.cx7,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a0(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cOA(a4),f,f)
d=g.at
x=d?f:g.gTd()
a1.push(A.aj(A.b([a2,C.ae,A.ap(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.csj,f,f,f,x,f,f)],a3),C.w,f,C.dB,C.e,0,f))
return A.we(f,f,new A.bO(D.asL,new A.H(C.t,A.z(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.cis,C.ha,f,f,f)}}
B.amr.prototype={
B(){return new B.ams()}}
B.ams.prototype={
Y(){this.a8()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.cOF(this,new A.aC(Date.now(),0,!1)))},
qI(d){return this.bjy(d)},
bjy(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qI=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cW(null,null,!0,null,new B.cOE(d),r,null,!0,!0,y.y),$async$qI)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lU(r).aQW(d),$async$qI)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.pt(t)
A.aD(r,s==null?A.a("\xd6\u011f\xfcn silindi.",null):s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qI,w)},
p(d){var x=A.x(d)
return new A.eG(this.d,new B.cOK(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCr(),null,y.P)}}
B.Sa.prototype={
B(){return new B.aXa()}}
B.aXa.prototype={
Y(){var x,w=this
w.a8()
if(w.d==null){x=w.c
x.toString
w.d=B.lU(x).aWh(w.a.c)}},
p(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.pP(w,new A.aE(v,v*1.25,A.bV(new B.d4X(this,x.ax),this.d,y.v),null),C.aM)}}
B.agQ.prototype={
B(){return new B.agR()}}
B.agR.prototype={
Y(){this.a8()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.bUO(this,new A.aC(Date.now(),0,!1)))},
p(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.ct(F.b3,D.c42,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bUS(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.z(A.b([A.a5(C.x,A.b([r,A.lg(A.cA(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,x,t,t)],v),C.aa,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.eG(u.d,new B.bUT(u),t,u.gCr(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.JE.prototype={
B(){var x=$.G()
return new B.agP(new A.L(new A.ah("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.agP.prototype={
q(){var x=this,w=x.f,v=w.G$=$.G()
w.E$=0
w=x.r
w.G$=v
w.E$=0
w=x.w
w.G$=v
w.E$=0
x.P()},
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
A.aD(t,A.i(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bUG(u))
t=u.c
t.toString
t=B.lU(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.at4(A.cy(A.aq(p,",",".")),m,q,r,s,l),$async$nB)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bUH(u))
n=B.pt(o)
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
for(t=B.ejb(),t=new A.an(t,A.J(t).i("an<1,2>")).gL(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bF(w,x,!0,u,D.cvM,new B.bUK(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.eja(),q=new A.an(q,A.J(q).i("an<1,2>")).gL(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bF(w,x,!0,v,D.c2f,new B.bUL(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.j,!1,o,!0,C.m,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cep,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.j,!1,o,!0,C.m,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cAK,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.z(A.b([u,x,w,v,A.Z(o,C.j,!1,o,!0,C.m,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cgF,o,C.a6,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)],s),C.w,o,C.d,C.H,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a0(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bUM(d),o,o)
x=p.x?o:p.gTd()
w=A.j(d).e
w===$&&A.d()
return A.be(A.b([v,A.ap(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.q,o,o,D.clU,o,o,o,x,o,o)],s),new A.aE(420,o,t,o),o,D.c1B,!0,n)}}
B.ahI.prototype={
B(){return new B.ahJ(A.aK(y.N),D.b8Q)},
VL(d){return this.d.$1(d)}}
B.ahJ.prototype={
gaMr(){var x=this.a.c
return x.e&&x.r},
Y(){var x=this
x.a8()
if(x.d==null&&x.gaMr())x.iQ()},
iQ(){return this.j(new B.c6v(this))},
Cs(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Cs=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.auP(j),$async$Cs)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c6w(u))
j=u.c
j.toString
p=B.lU(j)
x=4
return A.h(p.oW("body",s,r),$async$Cs)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c6x(u))
j=u.c
j.toString
n=B.pt(o)
A.aD(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aMQ(u.x,u.y,u.z,j,m,q,new A.aC(n,0,!1)),$async$Cs)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Us(j),$async$Cs)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c6y(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b3(k)
A.aD(j,n.gae(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.k(["x",n.H(k," ")],y.N,y.X)))}else{j.toString
n=B.pt(l)
A.aD(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Cs,w)},
a5a(d){return this.bh1(d)},
bh1(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a5a=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.Q(d),s=u.e;t.k();){r=t.gv()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.lU(t).aPp(p[1].a,p[0].a),$async$a5a)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c6p(s,u,p))}else{p=B.pt(q)
A.aD(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a5a,w)},
qI(d){return this.bjv(d)},
bjv(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qI=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cW(null,null,!0,null,new B.c6s(),r,null,!0,!0,y.y),$async$qI)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lU(r).aQU(d),$async$qI)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.pt(t)
A.aD(r,s==null?A.a("Foto\u011fraf silindi.",null):s)
u.j(new B.c6t(u,d))
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qI,w)},
a5b(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.an(f,A.J(f).i("an<1,2>")).gL(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aE(190,u,A.bF(t,g,!0,s,new A.e(d,y.O),new B.c6u(h,g),y.N),u)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaMr()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fA(C.A,m,m,D.czJ,new B.c6J(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c6K(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fA(C.A,m,m,D.cet,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.k(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c6L(n):m
t=A.j(d).e
t===$&&A.d()
return A.z(A.b([new A.bs(C.rn,x,m,m),C.v,w,v,A.ap(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.q,m,m,D.c8d,m,m,m,u,m,m)],y.p),C.n,D.cxP,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a5b("body-pose","Poz",B.eOg(),n.w,new B.c6M(n))
t=n.a5b("body-distance","Kamera mesafesi",B.eOz(),n.x,new B.c6N(n))
s=n.a5b("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eOA(),n.y,new B.c6O(n))
r=n.a5b("body-lighting",A.a("I\u015f\u0131k",m),B.eRw(),n.z,new B.c6P(n))
q=n.at
p=q?m:n.gbQs()
o=y.p
return A.z(A.b([new A.bs(C.rn,x,m,new A.e("body-limits",y.O)),C.v,w,C.I,v,C.p,A.a5(C.x,A.b([u,t,s,r,A.ct(D.aMt,D.caS,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.afj,m,8,12),C.G,new A.eG(n.d,new B.c6Q(n,k),m,n.gCr(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.aqr.prototype={
B(){return new B.aqs()},
VL(d){return this.d.$1(d)},
c1v(){return this.e.$0()}}
B.aqs.prototype={
gkr(){var x=this.d
return x===$?this.d=this.a.c:x},
gam6(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.n(x)
if(x==null)x=""
w=this.e=new A.L(new A.ah(x,C.D,C.C),$.G())}return w},
gam7(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ag(x,1)
if(x==null)x=""
w=$.G()
v.f!==$&&A.aA()
u=v.f=new A.L(new A.ah(x,C.D,C.C),w)}return u},
q(){var x=this.gam6(),w=$.G()
x.G$=w
x.E$=0
x=this.gam7()
x.G$=w
x.E$=0
this.P()},
nB(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$nB=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gam6()
r=A.b4(C.b.t(s.a.a),null)
q=C.b.t(u.gam7().a.a)
p=A.cy(A.aq(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.aD(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gkr().bVI(new B.dlA(r),new B.dlB(u,p))
x=3
return A.h(u.a.VL(t),$async$nB)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
A.aD(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$nB,w)},
Ok(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$Ok=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:q=u.c
q.toString
x=3
return A.h(A.cW(null,null,!0,null,new B.dlz(),q,null,!0,!0,y.y),$async$Ok)
case 3:if(e!==!0||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.h(B.lU(q).aQS(),$async$Ok)
case 4:t=e
if(u.c==null){x=1
break}s=B.pt(t)
q=u.c
q.toString
r=s==null
A.aD(q,r?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):s)
if(r)u.a.c1v()
case 1:return A.o(v,w)}})
return A.p($async$Ok,w)},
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
t.push(A.et(f,new A.e("pref-allergen-"+p,r),o,new B.dlI(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.beP[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.et(f,new A.e("pref-diet-"+m,r),l,new B.dlJ(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.z,f,6,6)
o=g.gam6()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cBl,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)
o=g.gkr()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aE(320,f,l,f),C.G,A.fA(C.A,f,f,D.cDW,new B.dlK(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gkr().e){d=g.gam7()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.H(C.aB,new A.aE(320,f,A.Z(f,C.j,!1,f,!0,C.m,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.ccR,f,C.a6,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f),f))}d=g.gkr()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cU(C.A,f,D.cyV,new B.dlL(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gkr()
v=g.gkr().e?new B.dlM(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cU(C.A,f,D.cqK,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gkr()
v=A.b([],y.t)
for(s=y.S,r=A.bR([30,90,180,365,g.gkr().w],s),r=A.e6(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.k(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.aj(A.b([d,I.fm(f,!1,!1,v,D.cfC,new B.dlN(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.ap(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.cCd,f,f,f,g.gTd(),f,f))
o.push(C.bx)
o.push(C.bU)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.I)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.wL(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c7(D.aLw,D.ceN,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbjD(),x))
return A.z(o,C.n,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","JT(v)","JE(v)","A<C>(Ai)","A<~>(D)","A<~>({photo:He?})","A<~>(l)"])
B.dFr.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pt(x)},
$S:0}
B.dFv.prototype={
$1(d){var x=this.a
return x.j(new B.dFu(x,this.b))},
$S:2}
B.dFu.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dFw.prototype={
$0(){var x=this.a
x.j(new B.dFt(x))},
$S:0}
B.dFt.prototype={
$0(){var x=this.a
x.e=C.aff
x.d=D.KY;++x.w},
$S:0}
B.dFs.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dA_.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.av5(w.d.au(-5184e8),w.d)
x=w.d
w.f=v.aZx(x,x.au(864e8))},
$S:0}
B.dzT.prototype={
$1(d){return new B.JT(this.a.gaAA(),null,this.b,null)},
$S:z+2}
B.dzY.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dzW(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.be(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.cAS,u,u,u,new B.dzX(d),u,u)],y.p),new A.aE(520,u,x,u),u,u,!0,t)},
$S:13}
B.dzW.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dzX.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dzZ.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.pP(A.bh(12),A.e0h(x.b,r,C.dO,!1,180,r,r),C.aM),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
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
x=A.a0(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dzU(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.be(A.b([x,A.ap(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.q,r,r,D.c6s,r,r,r,new B.dzV(d),r,r)],v),u,r,D.cyA,!1,q)},
$S:13}
B.dzU.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dzV.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dzS.prototype={
$1(d){return new B.JE(this.a.gaAA(),null)},
$S:z+3}
B.dA5.prototype={
$0(){var x=this.a
x.d=x.d.au(-864e8)
x.iQ()},
$S:0}
B.dA6.prototype={
$0(){var x=this.a
x.d=x.d.au(864e8)
x.iQ()},
$S:0}
B.dA7.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a6r(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaO(u),s=this.a,r=y.p,q=A.b([new B.aQI(t,s.a.c.c,s.gbaU(),v)],r),p=e.b
if(C.c.aa(p,new B.dA1(s))){x=A.a2(p)
w=x.i("eT<1,l>")
C.c.u(q,A.b([C.v,new A.bs(M.jn,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.k(["x",A.e9(new A.eT(new A.a6(p,new B.dA2(s),x.i("a6<1>")),new B.dA3(),w),w.i("ab.E")).H(0,", ")],y.N,y.X)),v,D.cjE)],r))}q.push(C.v)
q.push(new A.eG(s.f,new B.dA4(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.I)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.k(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b33(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.z(q,C.B,v,C.d,C.e,0,C.f)},
$S:1910}
B.dA1.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:423}
B.dA2.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:423}
B.dA3.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1912}
B.dA4.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b3(e)
if(q.gae(e))q=C.a1
else{x=A.b([],y.p)
for(q=q.gL(e),w=y.O,v=this.a;q.k();){u=q.gv()
t=u.a
s=u.b
x.push(G.aCK(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.n(A.c1(s)),2,"0")+":"+C.b.S(C.h.n(A.cD(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dA0(v,d,u),r,!1))}q=A.a5(C.x,x,C.z,r,6,6)}return q},
$S:1913}
B.dA0.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lU(s).aR1(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pt(r)
A.aD(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.coy.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.aj(A.b([A.aP(e,w.ax.b,x,x,18),C.ae,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.I,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aE(this.a,x,A.aS(new A.H(C.K,A.z(u,C.n,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1914}
B.coz.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cOB.prototype={
$1(d){return this.a.Tc("")},
$S:7}
B.cOo.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pt(x)},
$S:0}
B.cOn.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eyT(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].cX(C.aJ)},
$S:0}
B.cOp.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cOq.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cOv.prototype={
$2(d,e){return new A.B(d.a+e.ga9R().a,d.b+e.ga9R().b)},
$S:1915}
B.cOw.prototype={
$1(d){var x=this.a
return x.j(new B.cOu(x,d))},
$S:4}
B.cOu.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gam8():w},
$S:0}
B.cOx.prototype={
$0(){var x=this.a
return x.j(new B.cOt(x,this.b))},
$S:0}
B.cOt.prototype={
$0(){var x=this.b
return this.a.z.push(new B.z7(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cOy.prototype={
$1(d){var x=A.cy(d)
if(x==null||x<=0)return
this.b.j(new B.cOs(this.a,x))},
$S:3}
B.cOs.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cOz.prototype={
$0(){var x=this.b
return x.j(new B.cOr(this.a,x))},
$S:0}
B.cOr.prototype={
$0(){return C.c.hy(this.b.z,this.a.b)},
$S:0}
B.cOA.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.cOF.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lU(v).aV3(A.bb(A.ad(x),A.aa(x),A.am(x),0,0,0,0).au(-5184e8),A.bb(A.ad(x),A.aa(x),A.am(x),0,0,0,0).au(864e8))},
$S:0}
B.cOE.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunuSil",u),u,u,u,u,u,u,u,u,u)
x=A.c(this.a.e==null?A.a("\xd6\u011f\xfcn ve kalemleri silinir.",u):A.a("\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.cOC(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.be(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.c32,u,u,u,new B.cOD(d),u,u)],y.p),x,u,u,!0,t)},
$S:13}
B.cOC.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.cOD.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.cOK.prototype={
$2(d,e){var x
if(J.bk(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bs(C.Q,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.z(A.b([A.bc(e,new B.cOJ(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1916}
B.cOJ.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.H(D.aCo,new B.Sa(l,72,q),q))
l=d.c
x=B.eln().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a23(x)+" "+B.ehH(x)+" \xb7 "+B.b66(d.gc_U(),d.gc_T()),q,q,q,q,q,w.x,q,q,q),C.I],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.ab(u.c)
s=u.d
r=u.e
s=C.i.ab(s)===C.i.ab(r)?B.m0(s)+" kcal":B.m0(s)+"\u2013"+B.m0(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.av(A.z(n,C.n,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.b_(q,q,q,H.eO,q,q,new A.e("meal-edit-"+p,o),new B.cOH(x,n,d),q,q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.b_(q,q,q,E.dU,q,q,new A.e("meal-delete-"+p,o),new B.cOI(x,d),q,q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.H(C.ag,A.aj(m,C.n,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aB,q)},
$S:1917}
B.cOH.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.cOG(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOG.prototype={
$1(d){var x=this.a
return new B.JT(x.b,x,null,null)},
$S:z+2}
B.cOI.prototype={
$0(){return this.a.qI(this.b)},
$S:0}
B.d4X.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.rM(u.a,v,C.i.ab(this.a.a.d*A.b8(d,C.dK,y.w).w.b),new B.d4W(),C.dO,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.BF(v,w==null?x.k2:w,!0)
break A}x=C.jo
break A}return x},
$S:1918}
B.d4W.prototype={
$3(d,e,f){return C.jo},
$S:121}
B.bUO.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lU(v).aMN(A.bb(A.ad(x),A.aa(x),A.am(x),0,0,0,0).au(-11232e8),A.bb(A.ad(x),A.aa(x),A.am(x),0,0,0,0).au(864e8))},
$S:0}
B.bUS.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.bUR(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bUR.prototype={
$1(d){return new B.JE(new A.aC(Date.now(),0,!1),null)},
$S:z+3}
B.bUT.prototype={
$2(d,e){var x
if(J.bk(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bs(C.Q,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.z(A.b([A.bc(e,new B.bUQ(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:1919}
B.bUQ.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.ejb().h(0,r)
r=q==null?r:q
q=d.d
x=B.eja().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.k(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a23(r)+" "+B.ehH(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ag(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.k(["x",B.m0(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.k(["x",B.b66(d.w,d.x)],x,w)))
r=A.c(C.c.H(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aS(A.aN(!1,u,u,u,!0,u,u,u,!0,u,u,D.aLV,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.b_(u,u,u,E.dU,u,u,new A.e("activity-delete-"+t,s),new B.bUP(this.a,x,d),u,u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aB,u)},
$S:1920}
B.bUP.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lU(s).aQR(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pt(r)
A.aD(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bUG.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bUH.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bUK.prototype={
$1(d){var x=this.a
return x.j(new B.bUJ(x,d))},
$S:4}
B.bUJ.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bUL.prototype={
$1(d){var x=this.a
return x.j(new B.bUI(x,d))},
$S:4}
B.bUI.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bUM.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.c6v.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.lU(w).aOb()},
$S:0}
B.c6w.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c6x.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c6y.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c6p.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a2(x).i("cQ<1>")
x=A.a1(new A.cQ(x,w),w.i("ai.E"))
v.r=x},
$S:0}
B.c6s.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.fotografiSil",u),u,u,u,u,u,u,u,u,u)
x=A.j(d).e
x===$&&A.d()
x=A.c(A.i(x,"wellness.fotografVeBilgileriKalici",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.c6q(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.be(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.cpt,u,u,u,new B.c6r(d),u,u)],y.p),x,u,u,!0,t)},
$S:13}
B.c6q.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.c6r.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.c6t.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c6u.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c6J.prototype={
$1(d){var x=this.a
return x.j(new B.c6I(x,d))},
$S:19}
B.c6I.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c6K.prototype={
$1(d){var x=this.a
return x.j(new B.c6H(x,d))},
$S:19}
B.c6H.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c6L.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.VL(t.c.aPZ(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c6M.prototype={
$1(d){var x=this.a
return x.j(new B.c6G(x,d))},
$S:3}
B.c6G.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c6N.prototype={
$1(d){var x=this.a
return x.j(new B.c6F(x,d))},
$S:3}
B.c6F.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c6O.prototype={
$1(d){var x=this.a
return x.j(new B.c6E(x,d))},
$S:3}
B.c6E.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c6P.prototype={
$1(d){var x=this.a
return x.j(new B.c6D(x,d))},
$S:3}
B.c6D.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c6Q.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b3(a3)
if(a1.gae(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bs(C.Q,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.av(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.k(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c6A(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.aj(A.b([t,A.es(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cBt,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gL(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gv()
n=o.a
m=A.b([new B.Sa(o.c,184,e),C.a0,A.c(B.a23(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.k(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.k(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.k(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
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
m.push(A.aj(A.b([new A.LU(l,new B.c6B(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.afn,new A.e("body-select-"+n,t)),k,C.hL,A.b_(e,e,e,E.dU,e,e,new A.e("body-delete-"+n,t),new B.c6C(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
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
v.push(A.z(A.b([new B.Sa(g.c,160,e),A.c(B.a23(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.u(a0,A.b([C.G,A.aS(new A.H(C.K,A.z(x,C.n,e,C.d,C.e,0,C.f),e),e,e,e,D.cfG,C.A,e)],d))}return A.z(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1921}
B.c6A.prototype={
$0(){return this.a.a5a(this.b)},
$S:0}
B.c6B.prototype={
$1(d){var x=this.a
return x.j(new B.c6z(x,d,this.b))},
$S:19}
B.c6z.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c6C.prototype={
$0(){return this.a.qI(this.b)},
$S:0}
B.dlA.prototype={
$0(){return this.a},
$S:1922}
B.dlB.prototype={
$0(){return this.a.gkr().e?this.b:null},
$S:547}
B.dlz.prototype={
$1(d){var x,w,v,u,t=null,s=A.j(d).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.tumBeslenmeVerileriniSil",t),t,t,t,t,t,t,t,t,t)
x=A.c(A.a("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",t),t,t,t,t,t,t,t,t,t)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.dlx(d),t,t)
v=A.q0(A.x(d).ax.fy,t,t,t,t,t,t)
u=A.j(d).e
u===$&&A.d()
return A.be(A.b([w,A.ap(!1,A.c(A.i(u,"wellness.kaliciOlarakSil",t),t,t,t,t,t,t,t,t,t),C.q,t,t,D.ccL,t,t,t,new B.dly(d),t,v)],y.p),x,t,t,!0,s)},
$S:13}
B.dlx.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dly.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dlI.prototype={
$1(d){var x=this.a
return x.j(new B.dlH(x,d,this.b))},
$S:2}
B.dlH.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gkr()
if(r.b){x=A.a1(q.gkr().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gkr().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bUp(x)},
$S:0}
B.dlJ.prototype={
$1(d){var x=this.a
return x.j(new B.dlG(x,d,this.b))},
$S:2}
B.dlG.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gkr()
if(r.b){x=A.a1(q.gkr().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gkr().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bUv(x)},
$S:0}
B.dlK.prototype={
$1(d){var x=this.a
return x.j(new B.dlF(x,d))},
$S:19}
B.dlF.prototype={
$0(){var x=this.a,w=x.gkr(),v=this.b===!0
return x.d=w.aPZ(v,v&&null)},
$S:0}
B.dlL.prototype={
$1(d){var x=this.a
return x.j(new B.dlE(x,d))},
$S:2}
B.dlE.prototype={
$0(){var x=this.a
return x.d=x.gkr().aPU(this.b)},
$S:0}
B.dlM.prototype={
$1(d){var x=this.a
return x.j(new B.dlD(x,d))},
$S:2}
B.dlD.prototype={
$0(){var x=this.a
return x.d=x.gkr().bUr(this.b)},
$S:0}
B.dlN.prototype={
$1(d){var x=this.a
return x.j(new B.dlC(x,d))},
$S:51}
B.dlC.prototype={
$0(){var x=this.a
return x.d=x.gkr().bVa(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.asG.prototype,"gajZ","a3s",4)
var u
w(u=B.as0.prototype,"gCr","iQ",1)
x(u,"gbaU","Yy",5)
v(u,"gbaB",0,0,null,["$1$photo","$0"],["Ah","baC"],6,0,0)
w(u,"gbCz","pn",0)
w(u,"gbac","Yv",0)
x(u=B.amq.prototype,"gbQr","Tc",7)
w(u,"gbaz","baA",1)
w(u,"gTd","nB",0)
w(B.ams.prototype,"gCr","iQ",1)
w(B.agR.prototype,"gCr","iQ",1)
w(B.agP.prototype,"gTd","nB",0)
w(u=B.ahJ.prototype,"gCr","iQ",1)
w(u,"gbQs","Cs",0)
w(u=B.aqs.prototype,"gTd","nB",0)
w(u,"gbjD","Ok",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Xr,B.z7])
w(B.K5,A.iT)
x(A.E,[B.Jx,B.as_,B.JT,B.amr,B.Sa,B.agQ,B.JE,B.ahI,B.aqr])
x(A.F,[B.asG,B.as0,B.amq,B.ams,B.aXa,B.agR,B.agP,B.ahJ,B.aqs])
x(A.dG,[B.dFr,B.dFu,B.dFw,B.dFt,B.dFs,B.dA_,B.dzW,B.dzX,B.dzU,B.dzV,B.dA5,B.dA6,B.dA0,B.coz,B.cOo,B.cOn,B.cOp,B.cOq,B.cOu,B.cOx,B.cOt,B.cOs,B.cOz,B.cOr,B.cOA,B.cOF,B.cOC,B.cOD,B.cOH,B.cOI,B.bUO,B.bUS,B.bUP,B.bUG,B.bUH,B.bUJ,B.bUI,B.bUM,B.c6v,B.c6w,B.c6x,B.c6y,B.c6p,B.c6q,B.c6r,B.c6t,B.c6I,B.c6H,B.c6L,B.c6G,B.c6F,B.c6E,B.c6D,B.c6A,B.c6z,B.c6C,B.dlA,B.dlB,B.dlx,B.dly,B.dlH,B.dlG,B.dlF,B.dlE,B.dlD,B.dlC])
x(A.de,[B.dFv,B.dzT,B.dzY,B.dzZ,B.dzS,B.dA1,B.dA2,B.dA3,B.coy,B.cOB,B.cOw,B.cOy,B.cOE,B.cOJ,B.cOG,B.d4W,B.bUR,B.bUQ,B.bUK,B.bUL,B.c6s,B.c6u,B.c6J,B.c6K,B.c6M,B.c6N,B.c6O,B.c6P,B.c6B,B.dlz,B.dlI,B.dlJ,B.dlK,B.dlL,B.dlM,B.dlN])
x(A.ey,[B.dA7,B.dA4,B.cOv,B.cOK,B.d4X,B.bUT,B.c6Q])
x(A.N,[B.aQI,B.b33])})()
A.dc(b.typeUniverse,JSON.parse('{"as_":{"E":[],"r":[]},"JT":{"E":[],"r":[]},"amr":{"E":[],"r":[]},"Sa":{"E":[],"r":[]},"agQ":{"E":[],"r":[]},"JE":{"E":[],"r":[]},"ahI":{"E":[],"r":[]},"aqr":{"E":[],"r":[]},"Jx":{"E":[],"r":[]},"asG":{"F":["Jx"]},"as0":{"F":["as_"]},"aQI":{"N":[],"r":[]},"b33":{"N":[],"r":[]},"amq":{"F":["JT"]},"ams":{"F":["amr"]},"aXa":{"F":["Sa"]},"agR":{"F":["agQ"]},"agP":{"F":["JE"]},"ahJ":{"F":["ahI"]},"aqs":{"F":["aqr"]}}'))
var y=(function rtii(){var x=A.V
return{T:x("pD"),f:x("jE"),r:x("ay<l>"),c:x("ay<D>"),W:x("y<w2>"),I:x("y<ay<l>>"),t:x("y<ay<D>>"),n:x("y<z7>"),s:x("y<l>"),p:x("y<r>"),G:x("z7"),z:x("rX"),w:x("hz"),K:x("R"),k:x("eG<u<pD>>"),V:x("eG<u<w2>>"),P:x("eG<u<rX>>"),l:x("eG<u<Ah>>"),m:x("eG<El>"),v:x("U<l>"),N:x("l"),O:x("e<l>"),o:x("agq"),y:x("C"),A:x("@"),S:x("D"),X:x("R?"),E:x("Xr?"),U:x("+(lT,l,Xr)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.asL=new A.aU(0,1/0,0,820)
D.aCo=new A.aB(0,0,12,0)
D.aI5=new A.X(61818,"MaterialIcons",!1)
D.Ff=new A.X(63165,"MaterialIcons",!1)
D.aJZ=new A.X(983193,"MaterialIcons",!1)
D.aKL=new A.X(984725,"MaterialIcons",!1)
D.aHH=new A.X(61352,"MaterialIcons",!1)
D.aLw=new A.aI(D.aHH,null,null,null,null)
D.aJr=new A.X(63160,"MaterialIcons",!1)
D.aLE=new A.aI(D.aJr,null,null,null,null)
D.aLV=new A.aI(D.Ff,null,null,null,null)
D.aKq=new A.X(983659,"MaterialIcons",!1)
D.aMt=new A.aI(D.aKq,null,null,null,null)
D.aOy=new A.bQ(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aSU=x([200,500],A.V("y<D>"))
D.aIP=new A.X(62541,"MaterialIcons",!1)
D.KY=new B.K5("Bug\xfcn",D.aIP,0,"today")
D.cM0=new B.K5("\xd6\u011f\xfcnler",C.ik,1,"meals")
D.cLZ=new B.K5("Hareket",D.Ff,2,"activity")
D.cLY=new B.K5("V\xfccut foto\u011fraflar\u0131",C.F0,3,"body")
D.cM_=new B.K5("Ayarlar",C.x8,4,"settings")
D.b4I=x([D.KY,D.cM0,D.cLZ,D.cLY,D.cM_],A.V("y<K5>"))
D.b8Q=x([],y.W)
D.b8R=x([],A.V("y<GE>"))
D.beP=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.c1B=new A.e("activity-editor",y.O)
D.c2f=new A.e("act-intensity",y.O)
D.c32=new A.e("meal-delete-confirm",y.O)
D.c42=new A.e("activity-add",y.O)
D.c4c=new A.e("wellness-add-activity",y.O)
D.c6s=new A.e("meal-photo-continue",y.O)
D.c8d=new A.e("body-consent-save",y.O)
D.c9Z=new A.e("meal-type",y.O)
D.caS=new A.e("body-upload",y.O)
D.cbt=new A.e("wellness-prev-day",y.O)
D.ccL=new A.e("wellness-delete-all-confirm",y.O)
D.ccR=new A.e("pref-weight",y.O)
D.cdu=new A.e("wellness-error",y.O)
D.cen=new A.e("meal-note",y.O)
D.cep=new A.e("act-duration",y.O)
D.cet=new A.e("body-consent",y.O)
D.ceD=new A.e("meal-manual-add",y.O)
D.ceN=new A.e("wellness-delete-all",y.O)
D.cfC=new A.e("pref-retention",y.O)
D.cfG=new A.e("body-compare-result",y.O)
D.cfK=new A.e("wellness-day",y.O)
D.cga=new A.e("meal-manual",y.O)
D.cgF=new A.e("act-steps",y.O)
D.cis=new A.e("meal-editor",y.O)
D.cjE=new A.e("wellness-allergen-warnings",y.O)
D.ckM=new A.e("wellness-view",y.O)
D.ckN=new A.e("wellness-week",y.O)
D.clU=new A.e("act-save",y.O)
D.cn6=new A.e("wellness-add-meal",y.O)
D.coC=new A.e("wellness-photo-meal",y.O)
D.cpt=new A.e("body-delete-confirm",y.O)
D.cqK=new A.e("pref-body-consent",y.O)
D.csj=new A.e("meal-save",y.O)
D.cvM=new A.e("act-kind",y.O)
D.cwk=new A.e("meal-food-search",y.O)
D.cx7=new A.e("meal-preview",y.O)
D.cxP=new A.e("body-gate",y.O)
D.cyA=new A.e("meal-photo-result",y.O)
D.cyV=new A.e("pref-photo-consent",y.O)
D.czJ=new A.e("body-adult",y.O)
D.cAK=new A.e("act-distance",y.O)
D.cAS=new A.e("photo-consent-grant",y.O)
D.cBl=new A.e("pref-water",y.O)
D.cBt=new A.e("body-compare",y.O)
D.cCd=new A.e("pref-save",y.O)
D.cCP=new A.e("meal-manual-name",y.O)
D.cDW=new A.e("pref-adult",y.O)
D.cGd=new A.e("wellness-next-day",y.O)
D.cIE=new B.agQ(null)})()};
(a=>{a["OK6zuZc6pia2hszgM/pxoP8cac0="]=a.current})($__dart_deferred_initializers__);