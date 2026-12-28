((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
eAa(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Xu(a2,a1,0,0,0)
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
return new B.Xu(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
OC(d){return B.eAb(d)},
eAb(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$OC=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.el9(d,null),$async$OC)
case 8:x=7
return A.h(f.jT(),$async$OC)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pA(r))
x=10
return A.h(B.el9(d,p),$async$OC)
case 10:x=9
return A.h(f.jT(),$async$OC)
case 9:o=f
x=11
return A.h(o.b.rl(C.FR),$async$OC)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eAa(J.u3(C.cS.ge7(n)),m,l,q,r)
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
return A.p($async$OC,w)},
Xu:function Xu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
elz(){var x=null,w=y.N
return A.k(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
ejo(){var x=null,w=y.N
return A.k(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
ejn(){var x=y.N
return A.k(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eOs(){var x=y.N
return A.k(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eOL(){var x=y.N
return A.k(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eOM(){var x=y.N
return A.k(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eRI(){var x=y.N
return A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
m_(d){var x,w,v,u=C.h.n(C.i.ac(d)),t=new A.e_("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a7(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.n(0)},
b6m(d,e){return C.i.ac(d)===C.i.ac(e)?B.m_(d)+" kcal":B.m_(d)+"\u2013"+B.m_(e)+" kcal"},
ez3(d,e,f,g){return new B.z9(null,null,null,g,d,f,e)},
z9:function z9(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pu(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.as){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b0){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a3){w=d.a
x=w
break A}}return x},
iC(d,e){var x=null,w=A.dq(d)
return w==null?x:w.aa(A.aR(x,x,x,x,x,C.j,x,A.c(e,x,x,x,x,x,x,x,x,x),x,C.H,x,x,x,x,x,x,x,x,x,x))},
a27(d){var x=null
return""+A.am(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ac(d)-1]},
ehT(d){return C.b.U(C.h.n(A.c_(d)),2,"0")+":"+C.b.U(C.h.n(A.cD(d)),2,"0")},
auZ(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$auZ=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.KT("image/png,image/jpeg,image/webp"),$async$auZ)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.IT.l(0,u)){u=A.j(d).e
u===$&&A.d()
B.iC(d,A.i(u,"wellness.yalnizcaJpegPngVeya",null))
v=null
x=1
break}t=r.c
if(t.length>5242880){u=A.j(d).e
u===$&&A.d()
B.iC(d,A.i(u,"wellness.fotografEnFazla5",null))
v=null
x=1
break}x=4
return A.h(B.OC(t),$async$auZ)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.j(d).e
u===$&&A.d()
B.iC(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.bi(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$auZ,w)},
eFb(){return new B.JC(null)},
Ka:function Ka(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
JC:function JC(d){this.a=d},
asP:function asP(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dFp:function dFp(d,e){this.a=d
this.b=e},
dFt:function dFt(d,e){this.a=d
this.b=e},
dFs:function dFs(d,e){this.a=d
this.b=e},
dFu:function dFu(d){this.a=d},
dFr:function dFr(d){this.a=d},
dFq:function dFq(d,e){this.a=d
this.b=e},
as8:function as8(d,e,f){this.c=d
this.d=e
this.a=f},
as9:function as9(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dzY:function dzY(d,e){this.a=d
this.b=e},
dzR:function dzR(d,e){this.a=d
this.b=e},
dzW:function dzW(){},
dzU:function dzU(d){this.a=d},
dzV:function dzV(d){this.a=d},
dzX:function dzX(d,e){this.a=d
this.b=e},
dzS:function dzS(d){this.a=d},
dzT:function dzT(d){this.a=d},
dzQ:function dzQ(d){this.a=d},
dA3:function dA3(d){this.a=d},
dA4:function dA4(d){this.a=d},
dA5:function dA5(d,e){this.a=d
this.b=e},
dA_:function dA_(d){this.a=d},
dA0:function dA0(d){this.a=d},
dA1:function dA1(){},
dA2:function dA2(d){this.a=d},
dzZ:function dzZ(d,e,f){this.a=d
this.b=e
this.c=f},
aQV:function aQV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cot:function cot(d,e){this.a=d
this.b=e},
cou:function cou(d,e){this.a=d
this.b=e},
b3g:function b3g(d,e){this.c=d
this.a=e},
JY:function JY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amz:function amz(d,e,f,g,h,i,j,k){var _=this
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
cOw:function cOw(d){this.a=d},
cOj:function cOj(d,e){this.a=d
this.b=e},
cOi:function cOi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cOk:function cOk(d){this.a=d},
cOl:function cOl(d){this.a=d},
cOq:function cOq(){},
cOr:function cOr(d){this.a=d},
cOp:function cOp(d,e){this.a=d
this.b=e},
cOs:function cOs(d,e){this.a=d
this.b=e},
cOo:function cOo(d,e){this.a=d
this.b=e},
cOt:function cOt(d,e){this.a=d
this.b=e},
cOn:function cOn(d,e){this.a=d
this.b=e},
cOu:function cOu(d,e){this.a=d
this.b=e},
cOm:function cOm(d,e){this.a=d
this.b=e},
cOv:function cOv(d){this.a=d},
amA:function amA(d){this.a=d},
amB:function amB(){this.c=this.a=this.d=null},
cOA:function cOA(d,e){this.a=d
this.b=e},
cOz:function cOz(d){this.a=d},
cOx:function cOx(d){this.a=d},
cOy:function cOy(d){this.a=d},
cOF:function cOF(d,e){this.a=d
this.b=e},
cOE:function cOE(d,e,f){this.a=d
this.b=e
this.c=f},
cOC:function cOC(d,e,f){this.a=d
this.b=e
this.c=f},
cOB:function cOB(d){this.a=d},
cOD:function cOD(d,e){this.a=d
this.b=e},
Sh:function Sh(d,e,f){this.c=d
this.d=e
this.a=f},
aXn:function aXn(){this.c=this.a=this.d=null},
d4S:function d4S(d,e){this.a=d
this.b=e},
d4R:function d4R(){},
agZ:function agZ(d){this.a=d},
ah_:function ah_(){this.c=this.a=this.d=null},
bUI:function bUI(d,e){this.a=d
this.b=e},
bUM:function bUM(d,e){this.a=d
this.b=e},
bUL:function bUL(){},
bUN:function bUN(d){this.a=d},
bUK:function bUK(d,e){this.a=d
this.b=e},
bUJ:function bUJ(d,e,f){this.a=d
this.b=e
this.c=f},
JJ:function JJ(d,e){this.c=d
this.a=e},
agY:function agY(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bUA:function bUA(d){this.a=d},
bUB:function bUB(d){this.a=d},
bUE:function bUE(d){this.a=d},
bUD:function bUD(d,e){this.a=d
this.b=e},
bUF:function bUF(d){this.a=d},
bUC:function bUC(d,e){this.a=d
this.b=e},
bUG:function bUG(d){this.a=d},
ahR:function ahR(d,e,f){this.c=d
this.d=e
this.a=f},
ahS:function ahS(d,e){var _=this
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
c6s:function c6s(d){this.a=d},
c6t:function c6t(d){this.a=d},
c6u:function c6u(d){this.a=d},
c6v:function c6v(d){this.a=d},
c6m:function c6m(d,e,f){this.a=d
this.b=e
this.c=f},
c6p:function c6p(){},
c6n:function c6n(d){this.a=d},
c6o:function c6o(d){this.a=d},
c6q:function c6q(d,e){this.a=d
this.b=e},
c6r:function c6r(d,e){this.a=d
this.b=e},
c6G:function c6G(d){this.a=d},
c6F:function c6F(d,e){this.a=d
this.b=e},
c6H:function c6H(d){this.a=d},
c6E:function c6E(d,e){this.a=d
this.b=e},
c6I:function c6I(d){this.a=d},
c6J:function c6J(d){this.a=d},
c6D:function c6D(d,e){this.a=d
this.b=e},
c6K:function c6K(d){this.a=d},
c6C:function c6C(d,e){this.a=d
this.b=e},
c6L:function c6L(d){this.a=d},
c6B:function c6B(d,e){this.a=d
this.b=e},
c6M:function c6M(d){this.a=d},
c6A:function c6A(d,e){this.a=d
this.b=e},
c6N:function c6N(d,e){this.a=d
this.b=e},
c6x:function c6x(d,e){this.a=d
this.b=e},
c6y:function c6y(d,e){this.a=d
this.b=e},
c6w:function c6w(d,e,f){this.a=d
this.b=e
this.c=f},
c6z:function c6z(d,e){this.a=d
this.b=e},
aqA:function aqA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqB:function aqB(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dly:function dly(d){this.a=d},
dlz:function dlz(d,e){this.a=d
this.b=e},
dlx:function dlx(){},
dlv:function dlv(d){this.a=d},
dlw:function dlw(d){this.a=d},
dlG:function dlG(d,e){this.a=d
this.b=e},
dlF:function dlF(d,e,f){this.a=d
this.b=e
this.c=f},
dlH:function dlH(d,e){this.a=d
this.b=e},
dlE:function dlE(d,e,f){this.a=d
this.b=e
this.c=f},
dlI:function dlI(d){this.a=d},
dlD:function dlD(d,e){this.a=d
this.b=e},
dlJ:function dlJ(d){this.a=d},
dlC:function dlC(d,e){this.a=d
this.b=e},
dlK:function dlK(d){this.a=d},
dlB:function dlB(d,e){this.a=d
this.b=e},
dlL:function dlL(d){this.a=d},
dlA:function dlA(d,e){this.a=d
this.b=e},
el9(d,e){return A.Ff(d,!0,null,e)},
lT(d){var x=d.K(y.o)
x=x==null?null:x.f
return x==null?C.awn:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[110]
F=c[153]
E=c[135]
H=c[173]
I=c[116]
K=c[183]
L=c[159]
M=c[144]
N=c[268]
O=c[205]
B=a.updateHolder(c[14],B)
D=c[267]
B.Xu.prototype={
aQ(){var x=this
return A.k(["width",x.a,"height",x.b,"brightness",A.Tt(C.i.ah(x.c,1)),"contrast",A.Tt(C.i.ah(x.d,1)),"sharpness",A.Tt(C.i.ah(x.e,1))],y.N,y.K)}}
B.z9.prototype={
aQ(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.k(["food_id",w,"grams",t,"source","food_db"],v,u):A.k(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
ga9J(){var x,w,v=this,u=v.a
if(u!=null)return u.apI(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.Ka.prototype={
P(){return"_Tab."+this.b}}
B.JC.prototype={
B(){return new B.asP(D.KP)}}
B.asP.prototype={
Y(){var x=this
x.a8()
if(x.e==null&&x.f==null)x.PQ()},
PQ(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$PQ=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.lT(o)
x=3
return A.h(t.aWs(),$async$PQ)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dFp(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aWN(),$async$PQ)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)B.iC(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.k(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$PQ,w)},
p(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.b4A[x]
n.push(A.cU(A.aO(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dFt(v,w),v.d===w,!1,u))}q=A.b([new A.bs(K.wR,q,u,new A.e("wellness-limits",r)),C.v,new A.ww(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bs(C.R,p,u,D.cdk))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.as8(s,v.gajS(),u)
break
case 1:n=new B.amA(u)
break
case 2:n=D.cIy
break
case 3:n=new B.ahR(s,v.gajS(),u)
break
case 4:n=new B.aqA(s,v.gajS(),new B.dFu(v),u)
break
default:n=u}q.push(new A.fa(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.z(q,C.B,D.ckC,C.d,C.e,0,C.f)},
a3n(d){return this.bJI(d)},
bJI(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a3n=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lT(r).ate(d),$async$a3n)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pu(t)
if(s!=null){r=u.c
r.toString
B.iC(r,s)
v=!1
x=1
break}u.j(new B.dFq(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a3n,w)}}
B.as8.prototype={
B(){var x=new A.aC(Date.now(),0,!1)
return new B.as9(A.bc(A.ad(x),A.ac(x),A.am(x),0,0,0,0))},
VI(d){return this.d.$1(d)}}
B.as9.prototype={
Y(){this.a8()
if(this.e==null)this.iQ()},
iQ(){var x=this.c
x.toString
this.j(new B.dzY(this,B.lT(x)))},
gaAv(){var x=new A.aC(Date.now(),0,!1),w=this.d,v=new A.aC(Date.now(),0,!1)
if(w.A(0,A.bc(A.ad(v),A.ac(v),A.am(v),0,0,0,0)))w=x
else{w=this.d
w=A.bc(A.ad(w),A.ac(w),A.am(w),12,0,0,0)}return w},
Yu(d){return this.baM(d)},
baM(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$Yu=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lT(r).aMZ(d),$async$Yu)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pu(t)
B.iC(r,s==null?""+d+" ml su eklendi.":s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Yu,w)},
Ae(d){return this.bau(d)},
bat(){return this.Ae(null)},
bau(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$Ae=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.lT(t)
t=v.c
t.toString
x=5
return A.h(A.bP(!0,new B.dzR(v,d),t,y.y),$async$Ae)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.iQ()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Un(d.e),$async$Ae)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$Ae,w)},
pm(){return this.bCs()},
bCs(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$pm=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.cL(null,null,!0,null,new B.dzW(),t,null,!0,!0,y.y),$async$pm)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aPS(!0)
x=6
return A.h(u.a.VI(i),$async$pm)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.auZ(t),$async$pm)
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
o=B.lT(t)
x=8
return A.h(o.oV("meal",r,q),$async$pm)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pu(n)
B.iC(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aX5(t,p),$async$pm)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Un(t),$async$pm)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pu(m)
B.iC(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.cL(null,null,!0,null,new B.dzX(j,k),t,null,!0,!0,y.y),$async$pm)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.Ae(k),$async$pm)
case 17:x=14
break
case 15:x=18
return A.h(o.Un(k.e),$async$pm)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
B.iC(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$pm,w)},
Yr(){var x=0,w=A.q(y.H),v=this,u
var $async$Yr=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bP(!0,new B.dzQ(v),u,y.y),$async$Yr)
case 2:if(e===!0&&v.c!=null)v.iQ()
return A.o(null,w)}})
return A.p($async$Yr,w)},
p(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.b_(q,q,q,L.rA,q,q,D.cbj,new B.dA3(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aC(Date.now(),0,!1)
w=x.A(0,A.bc(A.ad(w),A.ac(w),A.am(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.k(["x",B.a27(x)],y.N,y.X)):B.a27(x)
x=A.c(x,D.cfA,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aC(Date.now(),0,!1)
t=y.p
w=A.aj(A.b([o,new A.f5(1,C.bm,x,q),A.b_(q,q,q,C.cG,q,q,D.cG7,v.A(0,A.bc(A.ad(u),A.ac(u),A.am(u),0,0,0,0))?q:new B.dA4(r),q,q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.ct(F.b4,D.cmY,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbas(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c7(C.FB,D.cot,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbCr(),q)
s=A.j(d).e
s===$&&A.d()
return A.z(A.b([w,C.p,A.a5(C.x,A.b([x,o,A.c7(D.aLw,D.c43,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gba3(),q)],t),C.z,q,8,8),C.G,new A.eE(r.e,new B.dA5(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCn(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aQV.prototype={
p(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cot(A.b8(d,C.bl,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b6m(m.c,m.d)
n=o.$5("energy",D.aHZ,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.k(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.ac(m.e)
x=C.i.ac(m.f)
w=C.i.ac(m.r)
v=C.i.ac(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aJS,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.m_(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.k(["x",B.m_(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aSM[u]
s=""+t
x.push(A.kY(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cou(this,t),r,r))}l=o.$6$action("water",D.aKE,"Su",v+" ml",l,new A.H(C.al,A.a5(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b6m(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.k(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.k(["x",B.m_(v)],y.N,y.X)):""],y.N,y.X))}return A.a5(C.x,A.b([n,k,l,o.$5("activity",D.Fe,"Hareket",x,w),o.$5("variety",C.QG,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.k(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b3g.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a2(x).i("cR<1>"),x=new A.cR(x,w),x=new A.aG(x,x.gF(0),w.i("aG<ai.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ai.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a27(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.k(["meals",p,"x",C.i.ac(o)===C.i.ac(n)?B.m_(o)+" kcal":B.m_(o)+"\u2013"+B.m_(n)+" kcal"],v,u))}k.push(A.aM(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.H(A.b([p,A.a("{x} ml su",A.k(["x",B.m_(r.z)],v,u)),A.a("{activityMin} dk hareket",A.k(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.z(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.ckD,C.A,m)}}
B.JY.prototype={
B(){var x=$.F()
return new B.amz(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b8J)}}
B.amz.prototype={
gam1(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.c_(x)<11)v="breakfast"
else{if(A.c_(x)<16)x="lunch"
else x=A.c_(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
al(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
n.aq()
x=n.a.d
if(x!=null){w=x.d
if(w==null)w=""
n.e.sbZ(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.z9(m,r,o<=0?C.ze:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.z9(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aP.id$.push(new B.cOw(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.F()
u.E$=0}t.R()},
T7(d){return this.bmC(d)},
bmC(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$T7=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.lT(s).aSn(d),$async$T7)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cOj(u,t))
case 1:return A.o(v,w)}})
return A.p($async$T7,w)},
bar(){var x,w,v,u=this,t=u.r.a.a,s=A.cy(A.aq(t,",","."))
t=u.w.a.a
x=A.cy(A.aq(t,",","."))
t=u.x.a.a
w=A.cy(A.aq(t,",","."))
if(C.b.t(u.f.a.a).length===0||s==null||s<=0){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
B.iC(t,A.i(v,"wellness.adVeGramGirin",null))
return}if(x==null||w==null||x<0||w<x){t=u.c
t.toString
v=A.j(t).e
v===$&&A.d()
B.iC(t,A.i(v,"wellness.enerjiAraliginiEnAz",null))
return}u.j(new B.cOi(u,s,x,w))},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
B.iC(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cOk(u))
t=u.c
t.toString
t=B.lT(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gam1()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.at8(n?null:o.a,s,p,j,r,q,m),$async$nC)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cOl(u))
k=B.pu(l)
if(k!=null){j=u.c
j.toString
B.iC(j,k)
x=1
break}j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
B.iC(j,A.i(t,"wellness.ogunKaydedildi",null))
t=u.c
t.toString
A.S(t,!1).T(!0)
case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
p(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.dP(d,C.ze,new B.cOq()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.H(C.bC,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.gam1()
w=A.j(a4).e
w===$&&A.d()
w=A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.elz(),u=new A.an(u,A.J(u).i("an<1,2>")).gM(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bF(w,x,!0,v,D.c9P,new B.cOr(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),g.d,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aO(C.fi,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cwc,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbQi(),f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.H(C.al,new A.bs(C.R,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.nF(g.Q,12),t=v.$ti,v=new A.aG(v,v.gF(0),t.i("aG<ai.E>")),r=y.O,t=t.i("ai.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.ac(q.e)+" g"
m=q.e
l=C.i.ac(m)
k=q.apI(m).a
m=q.apI(m).b
m=C.i.ac(k)===C.i.ac(m)?B.m_(k)+" kcal":B.m_(k)+"\u2013"+B.m_(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a8(k,A.dTf(),A.a2(k).i("a8<1,l>")).H(0,", ")
w.push(A.aM(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cOs(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,N.RJ,f))}x.push(new A.aD(f,180,A.bC(w,f,f,f,f,f,!1),f))
x.push(C.bU)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.H(new A.aB(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dP(d,0,y.G),v=J.Q(w.a),w=w.b,t=new A.dD(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gv()):A.aF(A.c9())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.ga9J().a
m=i.ga9J().b
n=C.i.ac(n)===C.i.ac(m)?B.m_(n)+" kcal":B.m_(n)+"\u2013"+B.m_(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eZ(f,!1,f,D.aOq,f,!1,f,C.h.n(C.i.ac(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cOt(p,g),f,f,f,f,f,C.o,C.r,f,f)
l=p.b
k=a4.K(q)
k=k==null?f:k.f
k=(k==null?$.cC():k).e
k===$&&A.d()
x.push(new A.H(C.al,A.aj(A.b([new A.ed(1,C.aN,n,f),new A.aD(90,f,m,f),A.b_(f,f,f,C.cE,f,f,new A.e("meal-item-remove-"+l,r),new B.cOu(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aD(200,f,A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),g.f,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cCJ,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f)],a3)
for(q=[new A.bi("grams",g.r,"gram"),new A.bi("min",g.w,"en az kcal"),new A.bi("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aD(110,f,A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),o.b,f,f,f,f,f,2,new A.bQ(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a0(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.cet,f,f,g.gbaq(),f,f))
x.push(A.hQ(A.b([v,A.a5(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.cg0,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),g.e,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.ced,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f))
a1.push(A.av(A.bC(x,f,f,f,f,f,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.k(["x",B.b6m(a0.a,a0.b)],u,y.X)),D.cx_,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a0(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cOv(a4),f,f)
d=g.at
x=d?f:g.gT8()
a1.push(A.aj(A.b([a2,C.ae,A.ap(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.csa,f,f,f,x,f,f)],a3),C.w,f,C.dB,C.e,0,f))
return A.wh(f,f,new A.bO(D.asB,new A.H(C.t,A.z(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.cii,C.hb,f,f,f)}}
B.amA.prototype={
B(){return new B.amB()}}
B.amB.prototype={
Y(){this.a8()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.cOA(this,new A.aC(Date.now(),0,!1)))},
qH(d){return this.bjq(d)},
bjq(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qH=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cL(null,null,!0,null,new B.cOz(d),r,null,!0,!0,y.y),$async$qH)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lT(r).aQU(d),$async$qH)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.pu(t)
B.iC(r,s==null?A.a("\xd6\u011f\xfcn silindi.",null):s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qH,w)},
p(d){var x=A.x(d)
return new A.eE(this.d,new B.cOF(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCn(),null,y.P)}}
B.Sh.prototype={
B(){return new B.aXn()}}
B.aXn.prototype={
Y(){var x,w=this
w.a8()
if(w.d==null){x=w.c
x.toString
w.d=B.lT(x).aWg(w.a.c)}},
p(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.pQ(w,new A.aD(v,v*1.25,A.bV(new B.d4S(this,x.ax),this.d,y.v),null),C.aM)}}
B.agZ.prototype={
B(){return new B.ah_()}}
B.ah_.prototype={
Y(){this.a8()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.bUI(this,new A.aC(Date.now(),0,!1)))},
p(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.ct(F.b4,D.c3U,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bUM(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.z(A.b([A.a5(C.x,A.b([r,A.lf(A.cA(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,x,t,t)],v),C.ab,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.eE(u.d,new B.bUN(u),t,u.gCn(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.JJ.prototype={
B(){var x=$.F()
return new B.agY(new A.L(new A.ah("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.agY.prototype={
q(){var x=this,w=x.f,v=w.G$=$.F()
w.E$=0
w=x.r
w.G$=v
w.E$=0
w=x.w
w.G$=v
w.E$=0
x.R()},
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
B.iC(t,A.i(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bUA(u))
t=u.c
t.toString
t=B.lT(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.at_(A.cy(A.aq(p,",",".")),m,q,r,s,l),$async$nC)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bUB(u))
n=B.pu(o)
if(n!=null){t=u.c
t.toString
B.iC(t,n)
x=1
break}t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.iC(t,A.i(s,"wellness.hareketKaydedildi",null))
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
w=A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.ejo(),t=new A.an(t,A.J(t).i("an<1,2>")).gM(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bF(w,x,!0,u,D.cvD,new B.bUE(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.ejn(),q=new A.an(q,A.J(q).i("an<1,2>")).gM(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bF(w,x,!0,v,D.c24,new B.bUF(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.k,!1,o,!0,C.j,o,A.a_(),p.f,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cef,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.k,!1,o,!0,C.j,o,A.a_(),p.r,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cAD,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.z(A.b([u,x,w,v,A.Z(o,C.k,!1,o,!0,C.j,o,A.a_(),p.w,o,o,o,o,o,2,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cgv,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)],s),C.w,o,C.d,C.I,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a0(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bUG(d),o,o)
x=p.x?o:p.gT8()
w=A.j(d).e
w===$&&A.d()
return A.bb(A.b([v,A.ap(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.q,o,o,D.clL,o,o,o,x,o,o)],s),new A.aD(420,o,t,o),o,D.c1q,!0,n)}}
B.ahR.prototype={
B(){return new B.ahS(A.aJ(y.N),D.b8I)},
VI(d){return this.d.$1(d)}}
B.ahS.prototype={
gaMm(){var x=this.a.c
return x.e&&x.r},
Y(){var x=this
x.a8()
if(x.d==null&&x.gaMm())x.iQ()},
iQ(){return this.j(new B.c6s(this))},
Co(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Co=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.auZ(j),$async$Co)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c6t(u))
j=u.c
j.toString
p=B.lT(j)
x=4
return A.h(p.oV("body",s,r),$async$Co)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c6u(u))
j=u.c
j.toString
n=B.pu(o)
B.iC(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aMM(u.x,u.y,u.z,j,m,q,new A.aC(n,0,!1)),$async$Co)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Un(j),$async$Co)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c6v(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b3(k)
B.iC(j,n.gaf(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.k(["x",n.H(k," ")],y.N,y.X)))}else{j.toString
n=B.pu(l)
B.iC(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Co,w)},
a55(d){return this.bgT(d)},
bgT(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a55=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.Q(d),s=u.e;t.k();){r=t.gv()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.lT(t).aPm(p[1].a,p[0].a),$async$a55)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c6m(s,u,p))}else{p=B.pu(q)
B.iC(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a55,w)},
qH(d){return this.bjn(d)},
bjn(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qH=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cL(null,null,!0,null,new B.c6p(),r,null,!0,!0,y.y),$async$qH)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lT(r).aQS(d),$async$qH)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.pu(t)
B.iC(r,s==null?A.a("Foto\u011fraf silindi.",null):s)
u.j(new B.c6q(u,d))
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qH,w)},
a56(d,e,f,g,h){var x,w,v,u=null,t=A.X(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.an(f,A.J(f).i("an<1,2>")).gM(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aD(190,u,A.bF(t,g,!0,s,new A.e(d,y.O),new B.c6r(h,g),y.N),u)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaMm()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fz(C.A,m,m,D.czC,new B.c6G(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c6H(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fz(C.A,m,m,D.cej,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.k(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c6I(n):m
t=A.j(d).e
t===$&&A.d()
return A.z(A.b([new A.bs(C.rn,x,m,m),C.v,w,v,A.ap(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.q,m,m,D.c83,m,m,m,u,m,m)],y.p),C.n,D.cxI,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a56("body-pose","Poz",B.eOs(),n.w,new B.c6J(n))
t=n.a56("body-distance","Kamera mesafesi",B.eOL(),n.x,new B.c6K(n))
s=n.a56("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eOM(),n.y,new B.c6L(n))
r=n.a56("body-lighting",A.a("I\u015f\u0131k",m),B.eRI(),n.z,new B.c6M(n))
q=n.at
p=q?m:n.gbQj()
o=y.p
return A.z(A.b([new A.bs(C.rn,x,m,new A.e("body-limits",y.O)),C.v,w,C.J,v,C.p,A.a5(C.x,A.b([u,t,s,r,A.ct(D.aMl,D.caI,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.af9,m,8,12),C.G,new A.eE(n.d,new B.c6N(n,k),m,n.gCn(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.aqA.prototype={
B(){return new B.aqB()},
VI(d){return this.d.$1(d)},
c1m(){return this.e.$0()}}
B.aqB.prototype={
gks(){var x=this.d
return x===$?this.d=this.a.c:x},
gam_(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.n(x)
if(x==null)x=""
w=this.e=new A.L(new A.ah(x,C.D,C.C),$.F())}return w},
gam0(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ah(x,1)
if(x==null)x=""
w=$.F()
v.f!==$&&A.aA()
u=v.f=new A.L(new A.ah(x,C.D,C.C),w)}return u},
q(){var x=this.gam_(),w=$.F()
x.G$=w
x.E$=0
x=this.gam0()
x.G$=w
x.E$=0
this.R()},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gam_()
r=A.b4(C.b.t(s.a.a),null)
q=C.b.t(u.gam0().a.a)
p=A.cy(A.aq(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
B.iC(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gks().bVz(new B.dly(r),new B.dlz(u,p))
x=3
return A.h(u.a.VI(t),$async$nC)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
B.iC(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
Oe(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$Oe=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:q=u.c
q.toString
x=3
return A.h(A.cL(null,null,!0,null,new B.dlx(),q,null,!0,!0,y.y),$async$Oe)
case 3:if(e!==!0||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.h(B.lT(q).aQQ(),$async$Oe)
case 4:t=e
if(u.c==null){x=1
break}s=B.pu(t)
q=u.c
q.toString
r=s==null
B.iC(q,r?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):s)
if(r)u.a.c1m()
case 1:return A.o(v,w)}})
return A.p($async$Oe,w)},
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
t.push(A.es(f,new A.e("pref-allergen-"+p,r),o,new B.dlG(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a5(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.beI[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.es(f,new A.e("pref-diet-"+m,r),l,new B.dlH(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a5(C.x,o,C.z,f,6,6)
o=g.gam_()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),o,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cBf,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)
o=g.gks()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aD(320,f,l,f),C.G,A.fz(C.A,f,f,D.cDQ,new B.dlI(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gks().e){d=g.gam0()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.H(C.aB,new A.aD(320,f,A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),d,f,f,f,f,f,2,A.X(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.ccH,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f),f))}d=g.gks()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cV(C.A,f,D.cyO,new B.dlJ(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gks()
v=g.gks().e?new B.dlK(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cV(C.A,f,D.cqA,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gks()
v=A.b([],y.t)
for(s=y.S,r=A.bR([30,90,180,365,g.gks().w],s),r=A.e6(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.k(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.aj(A.b([d,I.fl(f,!1,!1,v,D.cfs,new B.dlL(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.ap(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.cC7,f,f,f,g.gT8(),f,f))
o.push(C.bx)
o.push(C.bU)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.wO(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c7(D.aLp,D.ceD,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbjv(),x))
return A.z(o,C.n,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","JY(v)","JJ(v)","A<C>(Aj)","A<~>(D)","A<~>({photo:Hi?})","A<~>(l)"])
B.dFp.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pu(x)},
$S:0}
B.dFt.prototype={
$1(d){var x=this.a
return x.j(new B.dFs(x,this.b))},
$S:2}
B.dFs.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dFu.prototype={
$0(){var x=this.a
x.j(new B.dFr(x))},
$S:0}
B.dFr.prototype={
$0(){var x=this.a
x.e=C.af5
x.d=D.KP;++x.w},
$S:0}
B.dFq.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dzY.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.av0(w.d.av(-5184e8),w.d)
x=w.d
w.f=v.aZw(x,x.av(864e8))},
$S:0}
B.dzR.prototype={
$1(d){return new B.JY(this.a.gaAv(),null,this.b,null)},
$S:z+2}
B.dzW.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dzU(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.cAL,u,u,u,new B.dzV(d),u,u)],y.p),new A.aD(520,u,x,u),u,u,!0,t)},
$S:11}
B.dzU.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dzV.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dzX.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.pQ(A.bh(12),A.e0u(x.b,r,C.dN,!1,180,r,r),C.aM),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.H(C.bV,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.ac(w.c)
w=C.i.ah(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.k(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cw(A.z(u,C.n,r,C.d,C.I,0,C.f),r,C.m,r,r,r,r,r,C.a3)
x=A.j(d).e
x===$&&A.d()
x=A.a0(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dzS(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.bb(A.b([x,A.ap(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.q,r,r,D.c6i,r,r,r,new B.dzT(d),r,r)],v),u,r,D.cyt,!1,q)},
$S:11}
B.dzS.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dzT.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dzQ.prototype={
$1(d){return new B.JJ(this.a.gaAv(),null)},
$S:z+3}
B.dA3.prototype={
$0(){var x=this.a
x.d=x.d.av(-864e8)
x.iQ()},
$S:0}
B.dA4.prototype={
$0(){var x=this.a
x.d=x.d.av(864e8)
x.iQ()},
$S:0}
B.dA5.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a6y(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaP(u),s=this.a,r=y.p,q=A.b([new B.aQV(t,s.a.c.c,s.gbaL(),v)],r),p=e.b
if(C.c.ab(p,new B.dA_(s))){x=A.a2(p)
w=x.i("eS<1,l>")
C.c.u(q,A.b([C.v,new A.bs(M.jl,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.k(["x",A.e9(new A.eS(new A.a6(p,new B.dA0(s),x.i("a6<1>")),new B.dA1(),w),w.i("ab.E")).H(0,", ")],y.N,y.X)),v,D.cju)],r))}q.push(C.v)
q.push(new A.eE(s.f,new B.dA2(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.k(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b3g(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.z(q,C.B,v,C.d,C.e,0,C.f)},
$S:1905}
B.dA_.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:604}
B.dA0.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:604}
B.dA1.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1907}
B.dA2.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b3(e)
if(q.gaf(e))q=C.a2
else{x=A.b([],y.p)
for(q=q.gM(e),w=y.O,v=this.a;q.k();){u=q.gv()
t=u.a
s=u.b
x.push(G.aD_(r,r,new A.e("water-"+t,w),A.c(C.b.U(C.h.n(A.c_(s)),2,"0")+":"+C.b.U(C.h.n(A.cD(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dzZ(v,d,u),r,!1))}q=A.a5(C.x,x,C.z,r,6,6)}return q},
$S:1908}
B.dzZ.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lT(s).aR_(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pu(r)
B.iC(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cot.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.aj(A.b([A.aO(e,w.ax.b,x,x,18),C.ae,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aD(this.a,x,A.aS(new A.H(C.L,A.z(u,C.n,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1909}
B.cou.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cOw.prototype={
$1(d){return this.a.T7("")},
$S:7}
B.cOj.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pu(x)},
$S:0}
B.cOi.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.ez3(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].cX(C.aJ)},
$S:0}
B.cOk.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cOl.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cOq.prototype={
$2(d,e){return new A.B(d.a+e.ga9J().a,d.b+e.ga9J().b)},
$S:1910}
B.cOr.prototype={
$1(d){var x=this.a
return x.j(new B.cOp(x,d))},
$S:4}
B.cOp.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gam1():w},
$S:0}
B.cOs.prototype={
$0(){var x=this.a
return x.j(new B.cOo(x,this.b))},
$S:0}
B.cOo.prototype={
$0(){var x=this.b
return this.a.z.push(new B.z9(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cOt.prototype={
$1(d){var x=A.cy(d)
if(x==null||x<=0)return
this.b.j(new B.cOn(this.a,x))},
$S:3}
B.cOn.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cOu.prototype={
$0(){var x=this.b
return x.j(new B.cOm(this.a,x))},
$S:0}
B.cOm.prototype={
$0(){return C.c.hK(this.b.z,this.a.b)},
$S:0}
B.cOv.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.cOA.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lT(v).aV2(A.bc(A.ad(x),A.ac(x),A.am(x),0,0,0,0).av(-5184e8),A.bc(A.ad(x),A.ac(x),A.am(x),0,0,0,0).av(864e8))},
$S:0}
B.cOz.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunuSil",u),u,u,u,u,u,u,u,u,u)
x=A.c(this.a.e==null?A.a("\xd6\u011f\xfcn ve kalemleri silinir.",u):A.a("\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.cOx(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.c2T,u,u,u,new B.cOy(d),u,u)],y.p),x,u,u,!0,t)},
$S:11}
B.cOx.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.cOy.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.cOF.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bs(C.R,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.z(A.b([A.bd(e,new B.cOE(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1911}
B.cOE.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.H(D.aCe,new B.Sh(l,72,q),q))
l=d.c
x=B.elz().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a27(x)+" "+B.ehT(x)+" \xb7 "+B.b6m(d.gc_L(),d.gc_K()),q,q,q,q,q,w.x,q,q,q),C.J],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.ac(u.c)
s=u.d
r=u.e
s=C.i.ac(s)===C.i.ac(r)?B.m_(s)+" kcal":B.m_(s)+"\u2013"+B.m_(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.av(A.z(n,C.n,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.b_(q,q,q,H.eO,q,q,new A.e("meal-edit-"+p,o),new B.cOC(x,n,d),q,q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.b_(q,q,q,E.dT,q,q,new A.e("meal-delete-"+p,o),new B.cOD(x,d),q,q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.H(C.ag,A.aj(m,C.n,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aB,q)},
$S:1912}
B.cOC.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.cOB(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOB.prototype={
$1(d){var x=this.a
return new B.JY(x.b,x,null,null)},
$S:z+2}
B.cOD.prototype={
$0(){return this.a.qH(this.b)},
$S:0}
B.d4S.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.rO(u.a,v,C.i.ac(this.a.a.d*A.b8(d,C.dK,y.w).w.b),new B.d4R(),C.dN,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.BG(v,w==null?x.k2:w,!0)
break A}x=C.jm
break A}return x},
$S:1913}
B.d4R.prototype={
$3(d,e,f){return C.jm},
$S:129}
B.bUI.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lT(v).aMJ(A.bc(A.ad(x),A.ac(x),A.am(x),0,0,0,0).av(-11232e8),A.bc(A.ad(x),A.ac(x),A.am(x),0,0,0,0).av(864e8))},
$S:0}
B.bUM.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bP(!0,new B.bUL(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bUL.prototype={
$1(d){return new B.JJ(new A.aC(Date.now(),0,!1),null)},
$S:z+3}
B.bUN.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bs(C.R,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.z(A.b([A.bd(e,new B.bUK(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:1914}
B.bUK.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.ejo().h(0,r)
r=q==null?r:q
q=d.d
x=B.ejn().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.k(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a27(r)+" "+B.ehT(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ah(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.k(["x",B.m_(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.k(["x",B.b6m(d.w,d.x)],x,w)))
r=A.c(C.c.H(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aS(A.aM(!1,u,u,u,!0,u,u,u,!0,u,u,D.aLN,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.b_(u,u,u,E.dT,u,u,new A.e("activity-delete-"+t,s),new B.bUJ(this.a,x,d),u,u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aB,u)},
$S:1915}
B.bUJ.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lT(s).aQP(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pu(r)
B.iC(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bUA.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bUB.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bUE.prototype={
$1(d){var x=this.a
return x.j(new B.bUD(x,d))},
$S:4}
B.bUD.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bUF.prototype={
$1(d){var x=this.a
return x.j(new B.bUC(x,d))},
$S:4}
B.bUC.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bUG.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.c6s.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.lT(w).aO7()},
$S:0}
B.c6t.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c6u.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c6v.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c6m.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a2(x).i("cR<1>")
x=A.a1(new A.cR(x,w),w.i("ai.E"))
v.r=x},
$S:0}
B.c6p.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.fotografiSil",u),u,u,u,u,u,u,u,u,u)
x=A.j(d).e
x===$&&A.d()
x=A.c(A.i(x,"wellness.fotografVeBilgileriKalici",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.c6n(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.cpk,u,u,u,new B.c6o(d),u,u)],y.p),x,u,u,!0,t)},
$S:11}
B.c6n.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.c6o.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.c6q.prototype={
$0(){var x=this.a
x.e.S(0,this.b.a)
x.f=null},
$S:0}
B.c6r.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c6G.prototype={
$1(d){var x=this.a
return x.j(new B.c6F(x,d))},
$S:19}
B.c6F.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c6H.prototype={
$1(d){var x=this.a
return x.j(new B.c6E(x,d))},
$S:19}
B.c6E.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c6I.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.VI(t.c.aPX(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c6J.prototype={
$1(d){var x=this.a
return x.j(new B.c6D(x,d))},
$S:3}
B.c6D.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c6K.prototype={
$1(d){var x=this.a
return x.j(new B.c6C(x,d))},
$S:3}
B.c6C.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c6L.prototype={
$1(d){var x=this.a
return x.j(new B.c6B(x,d))},
$S:3}
B.c6B.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c6M.prototype={
$1(d){var x=this.a
return x.j(new B.c6A(x,d))},
$S:3}
B.c6A.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c6N.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b3(a3)
if(a1.gaf(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bs(C.R,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.av(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.k(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c6x(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.aj(A.b([t,A.er(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cBn,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gM(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gv()
n=o.a
m=A.b([new B.Sh(o.c,184,e),C.a1,A.c(B.a27(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.k(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.k(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.k(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.K(q)
k=k==null?e:k.f
k=(k==null?$.cC():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.K(q)
i=i==null?e:i.f
i=(i==null?$.cC():i).e
i===$&&A.d()
m.push(A.aj(A.b([new A.M1(l,new B.c6y(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.afd,new A.e("body-select-"+n,t)),k,C.hM,A.b_(e,e,e,E.dT,e,e,new A.e("body-delete-"+n,t),new B.c6z(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aD(200,e,new A.bB(e,e,e,e,C.A,new A.H(C.eM,A.z(m,C.n,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.u(a0,A.b([s,C.p,A.a5(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.gjy(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.k(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.H(C.bC,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.H(C.bC,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.z(A.b([new B.Sh(g.c,160,e),A.c(B.a27(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a5(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.u(a0,A.b([C.G,A.aS(new A.H(C.L,A.z(x,C.n,e,C.d,C.e,0,C.f),e),e,e,e,D.cfw,C.A,e)],d))}return A.z(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1916}
B.c6x.prototype={
$0(){return this.a.a55(this.b)},
$S:0}
B.c6y.prototype={
$1(d){var x=this.a
return x.j(new B.c6w(x,d,this.b))},
$S:19}
B.c6w.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.S(0,w.c.a)},
$S:0}
B.c6z.prototype={
$0(){return this.a.qH(this.b)},
$S:0}
B.dly.prototype={
$0(){return this.a},
$S:1917}
B.dlz.prototype={
$0(){return this.a.gks().e?this.b:null},
$S:333}
B.dlx.prototype={
$1(d){var x,w,v,u,t=null,s=A.j(d).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.tumBeslenmeVerileriniSil",t),t,t,t,t,t,t,t,t,t)
x=A.c(A.a("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",t),t,t,t,t,t,t,t,t,t)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.dlv(d),t,t)
v=A.q1(A.x(d).ax.fy,t,t,t,t,t,t)
u=A.j(d).e
u===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(u,"wellness.kaliciOlarakSil",t),t,t,t,t,t,t,t,t,t),C.q,t,t,D.ccB,t,t,t,new B.dlw(d),t,v)],y.p),x,t,t,!0,s)},
$S:11}
B.dlv.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dlw.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dlG.prototype={
$1(d){var x=this.a
return x.j(new B.dlF(x,d,this.b))},
$S:2}
B.dlF.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gks()
if(r.b){x=A.a1(q.gks().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gks().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bUg(x)},
$S:0}
B.dlH.prototype={
$1(d){var x=this.a
return x.j(new B.dlE(x,d,this.b))},
$S:2}
B.dlE.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gks()
if(r.b){x=A.a1(q.gks().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gks().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bUm(x)},
$S:0}
B.dlI.prototype={
$1(d){var x=this.a
return x.j(new B.dlD(x,d))},
$S:19}
B.dlD.prototype={
$0(){var x=this.a,w=x.gks(),v=this.b===!0
return x.d=w.aPX(v,v&&null)},
$S:0}
B.dlJ.prototype={
$1(d){var x=this.a
return x.j(new B.dlC(x,d))},
$S:2}
B.dlC.prototype={
$0(){var x=this.a
return x.d=x.gks().aPS(this.b)},
$S:0}
B.dlK.prototype={
$1(d){var x=this.a
return x.j(new B.dlB(x,d))},
$S:2}
B.dlB.prototype={
$0(){var x=this.a
return x.d=x.gks().bUi(this.b)},
$S:0}
B.dlL.prototype={
$1(d){var x=this.a
return x.j(new B.dlA(x,d))},
$S:47}
B.dlA.prototype={
$0(){var x=this.a
return x.d=x.gks().bV1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.asP.prototype,"gajS","a3n",4)
var u
w(u=B.as9.prototype,"gCn","iQ",1)
x(u,"gbaL","Yu",5)
v(u,"gbas",0,0,null,["$1$photo","$0"],["Ae","bat"],6,0,0)
w(u,"gbCr","pm",0)
w(u,"gba3","Yr",0)
x(u=B.amz.prototype,"gbQi","T7",7)
w(u,"gbaq","bar",1)
w(u,"gT8","nC",0)
w(B.amB.prototype,"gCn","iQ",1)
w(B.ah_.prototype,"gCn","iQ",1)
w(B.agY.prototype,"gT8","nC",0)
w(u=B.ahS.prototype,"gCn","iQ",1)
w(u,"gbQj","Co",0)
w(u=B.aqB.prototype,"gT8","nC",0)
w(u,"gbjv","Oe",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Xu,B.z9])
w(B.Ka,A.iS)
x(A.E,[B.JC,B.as8,B.JY,B.amA,B.Sh,B.agZ,B.JJ,B.ahR,B.aqA])
x(A.G,[B.asP,B.as9,B.amz,B.amB,B.aXn,B.ah_,B.agY,B.ahS,B.aqB])
x(A.dH,[B.dFp,B.dFs,B.dFu,B.dFr,B.dFq,B.dzY,B.dzU,B.dzV,B.dzS,B.dzT,B.dA3,B.dA4,B.dzZ,B.cou,B.cOj,B.cOi,B.cOk,B.cOl,B.cOp,B.cOs,B.cOo,B.cOn,B.cOu,B.cOm,B.cOv,B.cOA,B.cOx,B.cOy,B.cOC,B.cOD,B.bUI,B.bUM,B.bUJ,B.bUA,B.bUB,B.bUD,B.bUC,B.bUG,B.c6s,B.c6t,B.c6u,B.c6v,B.c6m,B.c6n,B.c6o,B.c6q,B.c6F,B.c6E,B.c6I,B.c6D,B.c6C,B.c6B,B.c6A,B.c6x,B.c6w,B.c6z,B.dly,B.dlz,B.dlv,B.dlw,B.dlF,B.dlE,B.dlD,B.dlC,B.dlB,B.dlA])
x(A.dd,[B.dFt,B.dzR,B.dzW,B.dzX,B.dzQ,B.dA_,B.dA0,B.dA1,B.cot,B.cOw,B.cOr,B.cOt,B.cOz,B.cOE,B.cOB,B.d4R,B.bUL,B.bUK,B.bUE,B.bUF,B.c6p,B.c6r,B.c6G,B.c6H,B.c6J,B.c6K,B.c6L,B.c6M,B.c6y,B.dlx,B.dlG,B.dlH,B.dlI,B.dlJ,B.dlK,B.dlL])
x(A.ex,[B.dA5,B.dA2,B.cOq,B.cOF,B.d4S,B.bUN,B.c6N])
x(A.N,[B.aQV,B.b3g])})()
A.db(b.typeUniverse,JSON.parse('{"as8":{"E":[],"r":[]},"JY":{"E":[],"r":[]},"amA":{"E":[],"r":[]},"Sh":{"E":[],"r":[]},"agZ":{"E":[],"r":[]},"JJ":{"E":[],"r":[]},"ahR":{"E":[],"r":[]},"aqA":{"E":[],"r":[]},"JC":{"E":[],"r":[]},"asP":{"G":["JC"]},"as9":{"G":["as8"]},"aQV":{"N":[],"r":[]},"b3g":{"N":[],"r":[]},"amz":{"G":["JY"]},"amB":{"G":["amA"]},"aXn":{"G":["Sh"]},"ah_":{"G":["agZ"]},"agY":{"G":["JJ"]},"ahS":{"G":["ahR"]},"aqB":{"G":["aqA"]}}'))
var y=(function rtii(){var x=A.V
return{T:x("pE"),f:x("jC"),r:x("ay<l>"),c:x("ay<D>"),W:x("y<w5>"),I:x("y<ay<l>>"),t:x("y<ay<D>>"),n:x("y<z9>"),s:x("y<l>"),p:x("y<r>"),G:x("z9"),z:x("rZ"),w:x("hy"),K:x("R"),k:x("eE<u<pE>>"),V:x("eE<u<w5>>"),P:x("eE<u<rZ>>"),l:x("eE<u<Ai>>"),m:x("eE<Em>"),v:x("U<l>"),N:x("l"),O:x("e<l>"),o:x("agA"),y:x("C"),A:x("@"),S:x("D"),X:x("R?"),E:x("Xu?"),U:x("+(lS,l,Xu)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.asB=new A.aU(0,1/0,0,820)
D.aCe=new A.aB(0,0,12,0)
D.aHZ=new A.W(61818,"MaterialIcons",!1)
D.Fe=new A.W(63165,"MaterialIcons",!1)
D.aJS=new A.W(983193,"MaterialIcons",!1)
D.aKE=new A.W(984725,"MaterialIcons",!1)
D.aHz=new A.W(61352,"MaterialIcons",!1)
D.aLp=new A.aH(D.aHz,null,null,null,null)
D.aJk=new A.W(63160,"MaterialIcons",!1)
D.aLw=new A.aH(D.aJk,null,null,null,null)
D.aLN=new A.aH(D.Fe,null,null,null,null)
D.aKj=new A.W(983659,"MaterialIcons",!1)
D.aMl=new A.aH(D.aKj,null,null,null,null)
D.aOq=new A.bQ(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aSM=x([200,500],A.V("y<D>"))
D.aII=new A.W(62541,"MaterialIcons",!1)
D.KP=new B.Ka("Bug\xfcn",D.aII,0,"today")
D.cLV=new B.Ka("\xd6\u011f\xfcnler",C.ii,1,"meals")
D.cLT=new B.Ka("Hareket",D.Fe,2,"activity")
D.cLS=new B.Ka("V\xfccut foto\u011fraflar\u0131",C.F_,3,"body")
D.cLU=new B.Ka("Ayarlar",C.x7,4,"settings")
D.b4A=x([D.KP,D.cLV,D.cLT,D.cLS,D.cLU],A.V("y<Ka>"))
D.b8I=x([],y.W)
D.b8J=x([],A.V("y<GI>"))
D.beI=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.c1q=new A.e("activity-editor",y.O)
D.c24=new A.e("act-intensity",y.O)
D.c2T=new A.e("meal-delete-confirm",y.O)
D.c3U=new A.e("activity-add",y.O)
D.c43=new A.e("wellness-add-activity",y.O)
D.c6i=new A.e("meal-photo-continue",y.O)
D.c83=new A.e("body-consent-save",y.O)
D.c9P=new A.e("meal-type",y.O)
D.caI=new A.e("body-upload",y.O)
D.cbj=new A.e("wellness-prev-day",y.O)
D.ccB=new A.e("wellness-delete-all-confirm",y.O)
D.ccH=new A.e("pref-weight",y.O)
D.cdk=new A.e("wellness-error",y.O)
D.ced=new A.e("meal-note",y.O)
D.cef=new A.e("act-duration",y.O)
D.cej=new A.e("body-consent",y.O)
D.cet=new A.e("meal-manual-add",y.O)
D.ceD=new A.e("wellness-delete-all",y.O)
D.cfs=new A.e("pref-retention",y.O)
D.cfw=new A.e("body-compare-result",y.O)
D.cfA=new A.e("wellness-day",y.O)
D.cg0=new A.e("meal-manual",y.O)
D.cgv=new A.e("act-steps",y.O)
D.cii=new A.e("meal-editor",y.O)
D.cju=new A.e("wellness-allergen-warnings",y.O)
D.ckC=new A.e("wellness-view",y.O)
D.ckD=new A.e("wellness-week",y.O)
D.clL=new A.e("act-save",y.O)
D.cmY=new A.e("wellness-add-meal",y.O)
D.cot=new A.e("wellness-photo-meal",y.O)
D.cpk=new A.e("body-delete-confirm",y.O)
D.cqA=new A.e("pref-body-consent",y.O)
D.csa=new A.e("meal-save",y.O)
D.cvD=new A.e("act-kind",y.O)
D.cwc=new A.e("meal-food-search",y.O)
D.cx_=new A.e("meal-preview",y.O)
D.cxI=new A.e("body-gate",y.O)
D.cyt=new A.e("meal-photo-result",y.O)
D.cyO=new A.e("pref-photo-consent",y.O)
D.czC=new A.e("body-adult",y.O)
D.cAD=new A.e("act-distance",y.O)
D.cAL=new A.e("photo-consent-grant",y.O)
D.cBf=new A.e("pref-water",y.O)
D.cBn=new A.e("body-compare",y.O)
D.cC7=new A.e("pref-save",y.O)
D.cCJ=new A.e("meal-manual-name",y.O)
D.cDQ=new A.e("pref-adult",y.O)
D.cG7=new A.e("wellness-next-day",y.O)
D.cIy=new B.agZ(null)})()};
(a=>{a["IV3M6T956gYyYjgpqRCrlFMIy20="]=a.current})($__dart_deferred_initializers__);