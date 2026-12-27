((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
ezE(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Xq(a2,a1,0,0,0)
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
return new B.Xq(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
OA(d){return B.ezF(d)},
ezF(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$OA=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.ekI(d,null),$async$OA)
case 8:x=7
return A.h(f.jT(),$async$OA)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pA(r))
x=10
return A.h(B.ekI(d,p),$async$OA)
case 10:x=9
return A.h(f.jT(),$async$OA)
case 9:o=f
x=11
return A.h(o.b.rl(C.FO),$async$OA)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.ezE(J.u2(C.cS.ge6(n)),m,l,q,r)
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
return A.p($async$OA,w)},
Xq:function Xq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
el6(){var x=null,w=y.N
return A.k(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
eiY(){var x=null,w=y.N
return A.k(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
eiX(){var x=y.N
return A.k(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eNV(){var x=y.N
return A.k(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eOd(){var x=y.N
return A.k(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eOe(){var x=y.N
return A.k(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eRa(){var x=y.N
return A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
m_(d){var x,w,v,u=C.h.n(C.i.ac(d)),t=new A.e_("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a7(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.n(0)},
b6g(d,e){return C.i.ac(d)===C.i.ac(e)?B.m_(d)+" kcal":B.m_(d)+"\u2013"+B.m_(e)+" kcal"},
eyx(d,e,f,g){return new B.z9(null,null,null,g,d,f,e)},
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
a23(d){var x=null
return""+A.am(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ac(d)-1]},
eht(d){return C.b.U(C.h.n(A.c_(d)),2,"0")+":"+C.b.U(C.h.n(A.cD(d)),2,"0")},
auU(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$auU=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.KR("image/png,image/jpeg,image/webp"),$async$auU)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.IO.l(0,u)){u=A.j(d).e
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
return A.h(B.OA(t),$async$auU)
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
return A.p($async$auU,w)},
eEF(){return new B.JA(null)},
K8:function K8(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
JA:function JA(d){this.a=d},
asK:function asK(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dF1:function dF1(d,e){this.a=d
this.b=e},
dF5:function dF5(d,e){this.a=d
this.b=e},
dF4:function dF4(d,e){this.a=d
this.b=e},
dF6:function dF6(d){this.a=d},
dF3:function dF3(d){this.a=d},
dF2:function dF2(d,e){this.a=d
this.b=e},
as3:function as3(d,e,f){this.c=d
this.d=e
this.a=f},
as4:function as4(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dzA:function dzA(d,e){this.a=d
this.b=e},
dzt:function dzt(d,e){this.a=d
this.b=e},
dzy:function dzy(){},
dzw:function dzw(d){this.a=d},
dzx:function dzx(d){this.a=d},
dzz:function dzz(d,e){this.a=d
this.b=e},
dzu:function dzu(d){this.a=d},
dzv:function dzv(d){this.a=d},
dzs:function dzs(d){this.a=d},
dzG:function dzG(d){this.a=d},
dzH:function dzH(d){this.a=d},
dzI:function dzI(d,e){this.a=d
this.b=e},
dzC:function dzC(d){this.a=d},
dzD:function dzD(d){this.a=d},
dzE:function dzE(){},
dzF:function dzF(d){this.a=d},
dzB:function dzB(d,e,f){this.a=d
this.b=e
this.c=f},
aQP:function aQP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cok:function cok(d,e){this.a=d
this.b=e},
col:function col(d,e){this.a=d
this.b=e},
b3a:function b3a(d,e){this.c=d
this.a=e},
JW:function JW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amu:function amu(d,e,f,g,h,i,j,k){var _=this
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
cOn:function cOn(d){this.a=d},
cOa:function cOa(d,e){this.a=d
this.b=e},
cO9:function cO9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cOb:function cOb(d){this.a=d},
cOc:function cOc(d){this.a=d},
cOh:function cOh(){},
cOi:function cOi(d){this.a=d},
cOg:function cOg(d,e){this.a=d
this.b=e},
cOj:function cOj(d,e){this.a=d
this.b=e},
cOf:function cOf(d,e){this.a=d
this.b=e},
cOk:function cOk(d,e){this.a=d
this.b=e},
cOe:function cOe(d,e){this.a=d
this.b=e},
cOl:function cOl(d,e){this.a=d
this.b=e},
cOd:function cOd(d,e){this.a=d
this.b=e},
cOm:function cOm(d){this.a=d},
amv:function amv(d){this.a=d},
amw:function amw(){this.c=this.a=this.d=null},
cOr:function cOr(d,e){this.a=d
this.b=e},
cOq:function cOq(d){this.a=d},
cOo:function cOo(d){this.a=d},
cOp:function cOp(d){this.a=d},
cOw:function cOw(d,e){this.a=d
this.b=e},
cOv:function cOv(d,e,f){this.a=d
this.b=e
this.c=f},
cOt:function cOt(d,e,f){this.a=d
this.b=e
this.c=f},
cOs:function cOs(d){this.a=d},
cOu:function cOu(d,e){this.a=d
this.b=e},
Se:function Se(d,e,f){this.c=d
this.d=e
this.a=f},
aXh:function aXh(){this.c=this.a=this.d=null},
d4u:function d4u(d,e){this.a=d
this.b=e},
d4t:function d4t(){},
agU:function agU(d){this.a=d},
agV:function agV(){this.c=this.a=this.d=null},
bUz:function bUz(d,e){this.a=d
this.b=e},
bUD:function bUD(d,e){this.a=d
this.b=e},
bUC:function bUC(){},
bUE:function bUE(d){this.a=d},
bUB:function bUB(d,e){this.a=d
this.b=e},
bUA:function bUA(d,e,f){this.a=d
this.b=e
this.c=f},
JH:function JH(d,e){this.c=d
this.a=e},
agT:function agT(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bUr:function bUr(d){this.a=d},
bUs:function bUs(d){this.a=d},
bUv:function bUv(d){this.a=d},
bUu:function bUu(d,e){this.a=d
this.b=e},
bUw:function bUw(d){this.a=d},
bUt:function bUt(d,e){this.a=d
this.b=e},
bUx:function bUx(d){this.a=d},
ahM:function ahM(d,e,f){this.c=d
this.d=e
this.a=f},
ahN:function ahN(d,e){var _=this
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
c6j:function c6j(d){this.a=d},
c6k:function c6k(d){this.a=d},
c6l:function c6l(d){this.a=d},
c6m:function c6m(d){this.a=d},
c6d:function c6d(d,e,f){this.a=d
this.b=e
this.c=f},
c6g:function c6g(){},
c6e:function c6e(d){this.a=d},
c6f:function c6f(d){this.a=d},
c6h:function c6h(d,e){this.a=d
this.b=e},
c6i:function c6i(d,e){this.a=d
this.b=e},
c6x:function c6x(d){this.a=d},
c6w:function c6w(d,e){this.a=d
this.b=e},
c6y:function c6y(d){this.a=d},
c6v:function c6v(d,e){this.a=d
this.b=e},
c6z:function c6z(d){this.a=d},
c6A:function c6A(d){this.a=d},
c6u:function c6u(d,e){this.a=d
this.b=e},
c6B:function c6B(d){this.a=d},
c6t:function c6t(d,e){this.a=d
this.b=e},
c6C:function c6C(d){this.a=d},
c6s:function c6s(d,e){this.a=d
this.b=e},
c6D:function c6D(d){this.a=d},
c6r:function c6r(d,e){this.a=d
this.b=e},
c6E:function c6E(d,e){this.a=d
this.b=e},
c6o:function c6o(d,e){this.a=d
this.b=e},
c6p:function c6p(d,e){this.a=d
this.b=e},
c6n:function c6n(d,e,f){this.a=d
this.b=e
this.c=f},
c6q:function c6q(d,e){this.a=d
this.b=e},
aqv:function aqv(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqw:function aqw(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dla:function dla(d){this.a=d},
dlb:function dlb(d,e){this.a=d
this.b=e},
dl9:function dl9(){},
dl7:function dl7(d){this.a=d},
dl8:function dl8(d){this.a=d},
dli:function dli(d,e){this.a=d
this.b=e},
dlh:function dlh(d,e,f){this.a=d
this.b=e
this.c=f},
dlj:function dlj(d,e){this.a=d
this.b=e},
dlg:function dlg(d,e,f){this.a=d
this.b=e
this.c=f},
dlk:function dlk(d){this.a=d},
dlf:function dlf(d,e){this.a=d
this.b=e},
dll:function dll(d){this.a=d},
dle:function dle(d,e){this.a=d
this.b=e},
dlm:function dlm(d){this.a=d},
dld:function dld(d,e){this.a=d
this.b=e},
dln:function dln(d){this.a=d},
dlc:function dlc(d,e){this.a=d
this.b=e},
ekI(d,e){return A.Fd(d,!0,null,e)},
lT(d){var x=d.K(y.o)
x=x==null?null:x.f
return x==null?C.awg:x}},D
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
B.Xq.prototype={
aP(){var x=this
return A.k(["width",x.a,"height",x.b,"brightness",A.Tp(C.i.ah(x.c,1)),"contrast",A.Tp(C.i.ah(x.d,1)),"sharpness",A.Tp(C.i.ah(x.e,1))],y.N,y.K)}}
B.z9.prototype={
aP(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.k(["food_id",w,"grams",t,"source","food_db"],v,u):A.k(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
ga9E(){var x,w,v=this,u=v.a
if(u!=null)return u.apE(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.K8.prototype={
P(){return"_Tab."+this.b}}
B.JA.prototype={
B(){return new B.asK(D.KJ)}}
B.asK.prototype={
Y(){var x=this
x.a8()
if(x.e==null&&x.f==null)x.PM()},
PM(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$PM=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.lT(o)
x=3
return A.h(t.aWn(),$async$PM)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dF1(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aWI(),$async$PM)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)B.iC(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.k(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$PM,w)},
p(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.b4p[x]
n.push(A.cU(A.aO(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dF5(v,w),v.d===w,u,u))}q=A.b([new A.bs(K.wQ,q,u,new A.e("wellness-limits",r)),C.v,new A.ww(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bs(C.R,p,u,D.ccY))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.as3(s,v.gajN(),u)
break
case 1:n=new B.amv(u)
break
case 2:n=D.cI9
break
case 3:n=new B.ahM(s,v.gajN(),u)
break
case 4:n=new B.aqv(s,v.gajN(),new B.dF6(v),u)
break
default:n=u}q.push(new A.fa(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.B,D.cke,C.d,C.e,0,C.f)},
a3j(d){return this.bJB(d)},
bJB(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a3j=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lT(r).ata(d),$async$a3j)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pu(t)
if(s!=null){r=u.c
r.toString
B.iC(r,s)
v=!1
x=1
break}u.j(new B.dF2(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a3j,w)}}
B.as3.prototype={
B(){var x=new A.aC(Date.now(),0,!1)
return new B.as4(A.bc(A.ad(x),A.ac(x),A.am(x),0,0,0,0))},
VE(d){return this.d.$1(d)}}
B.as4.prototype={
Y(){this.a8()
if(this.e==null)this.iQ()},
iQ(){var x=this.c
x.toString
this.j(new B.dzA(this,B.lT(x)))},
gaAr(){var x=new A.aC(Date.now(),0,!1),w=this.d,v=new A.aC(Date.now(),0,!1)
if(w.v(0,A.bc(A.ad(v),A.ac(v),A.am(v),0,0,0,0)))w=x
else{w=this.d
w=A.bc(A.ad(w),A.ac(w),A.am(w),12,0,0,0)}return w},
Yq(d){return this.baH(d)},
baH(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$Yq=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lT(r).aMU(d),$async$Yq)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pu(t)
B.iC(r,s==null?""+d+" ml su eklendi.":s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Yq,w)},
Ae(d){return this.bap(d)},
bao(){return this.Ae(null)},
bap(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$Ae=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.lT(t)
t=v.c
t.toString
x=5
return A.h(A.bO(!0,new B.dzt(v,d),t,y.y),$async$Ae)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.iQ()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Uj(d.e),$async$Ae)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$Ae,w)},
pm(){return this.bCl()},
bCl(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$pm=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.cO(null,null,!0,null,new B.dzy(),t,null,!0,!0,y.y),$async$pm)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aPN(!0)
x=6
return A.h(u.a.VE(i),$async$pm)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.auU(t),$async$pm)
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
return A.h(o.aX0(t,p),$async$pm)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Uj(t),$async$pm)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pu(m)
B.iC(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.cO(null,null,!0,null,new B.dzz(j,k),t,null,!0,!0,y.y),$async$pm)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.Ae(k),$async$pm)
case 17:x=14
break
case 15:x=18
return A.h(o.Uj(k.e),$async$pm)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
B.iC(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$pm,w)},
Yn(){var x=0,w=A.q(y.H),v=this,u
var $async$Yn=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bO(!0,new B.dzs(v),u,y.y),$async$Yn)
case 2:if(e===!0&&v.c!=null)v.iQ()
return A.o(null,w)}})
return A.p($async$Yn,w)},
p(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.b_(q,q,q,L.rv,q,q,D.caY,new B.dzG(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aC(Date.now(),0,!1)
w=x.v(0,A.bc(A.ad(w),A.ac(w),A.am(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.k(["x",B.a23(x)],y.N,y.X)):B.a23(x)
x=A.c(x,D.cfc,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aC(Date.now(),0,!1)
t=y.p
w=A.aj(A.b([o,new A.f5(1,C.bm,x,q),A.b_(q,q,q,C.cG,q,q,D.cFJ,v.v(0,A.bc(A.ad(u),A.ac(u),A.am(u),0,0,0,0))?q:new B.dzH(r),q,q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.ct(F.b2,D.cmA,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gban(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c7(C.Fy,D.co5,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbCk(),q)
s=A.j(d).e
s===$&&A.d()
return A.y(A.b([w,C.p,A.a4(C.x,A.b([x,o,A.c7(D.aLo,D.c3J,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gb9Z(),q)],t),C.z,q,8,8),C.G,new A.eD(r.e,new B.dzI(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gCl(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aQP.prototype={
p(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cok(A.b8(d,C.bl,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b6g(m.c,m.d)
n=o.$5("energy",D.aHR,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.k(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.ac(m.e)
x=C.i.ac(m.f)
w=C.i.ac(m.r)
v=C.i.ac(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aJK,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.m_(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.k(["x",B.m_(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aSE[u]
s=""+t
x.push(A.kV(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.col(this,t),r,r))}l=o.$6$action("water",D.aKw,"Su",v+" ml",l,new A.H(C.al,A.a4(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b6g(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.k(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.k(["x",B.m_(v)],y.N,y.X)):""],y.N,y.X))}return A.a4(C.x,A.b([n,k,l,o.$5("activity",D.Fb,"Hareket",x,w),o.$5("variety",C.QA,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.k(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b3a.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a2(x).i("cR<1>"),x=new A.cR(x,w),x=new A.aG(x,x.gG(0),w.i("aG<ai.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ai.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a23(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.k(["meals",p,"x",C.i.ac(o)===C.i.ac(n)?B.m_(o)+" kcal":B.m_(o)+"\u2013"+B.m_(n)+" kcal"],v,u))}k.push(A.aM(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.H(A.b([p,A.a("{x} ml su",A.k(["x",B.m_(r.z)],v,u)),A.a("{activityMin} dk hareket",A.k(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.ckf,C.A,m)}}
B.JW.prototype={
B(){var x=$.F()
return new B.amu(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b8x)}}
B.amu.prototype={
galX(){var x,w,v=this.y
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
n.e.sbY(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.z9(m,r,o<=0?C.zd:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.z9(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aP.id$.push(new B.cOn(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.F$=$.F()
u.E$=0}t.R()},
T3(d){return this.bmx(d)},
bmx(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$T3=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.lT(s).aSi(d),$async$T3)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cOa(u,t))
case 1:return A.o(v,w)}})
return A.p($async$T3,w)},
bam(){var x,w,v,u=this,t=u.r.a.a,s=A.cy(A.aq(t,",","."))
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
return}u.j(new B.cO9(u,s,x,w))},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
B.iC(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cOb(u))
t=u.c
t.toString
t=B.lT(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.galX()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.at4(n?null:o.a,s,p,j,r,q,m),$async$nC)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cOc(u))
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
p(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.dP(d,C.zd,new B.cOh()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.H(C.bC,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.galX()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.el6(),u=new A.an(u,A.J(u).i("an<1,2>")).gM(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bF(w,x,!0,v,D.c9t,new B.cOi(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aO(C.fh,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cvP,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbQa(),f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.H(C.al,new A.bs(C.R,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.nE(g.Q,12),t=v.$ti,v=new A.aG(v,v.gG(0),t.i("aG<ai.E>")),r=y.O,t=t.i("ai.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.ac(q.e)+" g"
m=q.e
l=C.i.ac(m)
k=q.apE(m).a
m=q.apE(m).b
m=C.i.ac(k)===C.i.ac(m)?B.m_(k)+" kcal":B.m_(k)+"\u2013"+B.m_(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dSR(),A.a2(k).i("a9<1,l>")).H(0,", ")
w.push(A.aM(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cOj(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,N.RC,f))}x.push(new A.aD(f,180,A.bC(w,f,f,f,f,f,!1),f))
x.push(C.bU)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.H(new A.aB(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dP(d,0,y.G),v=J.Q(w.a),w=w.b,t=new A.dD(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gA()):A.aF(A.c9())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.ga9E().a
m=i.ga9E().b
n=C.i.ac(n)===C.i.ac(m)?B.m_(n)+" kcal":B.m_(n)+"\u2013"+B.m_(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eZ(f,!1,f,D.aOi,f,!1,f,C.h.n(C.i.ac(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cOk(p,g),f,f,f,f,f,C.o,C.r,f,f)
l=p.b
k=a4.K(q)
k=k==null?f:k.f
k=(k==null?$.cC():k).e
k===$&&A.d()
x.push(new A.H(C.al,A.aj(A.b([new A.ed(1,C.aN,n,f),new A.aD(90,f,m,f),A.b_(f,f,f,C.cE,f,f,new A.e("meal-item-remove-"+l,r),new B.cOl(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aD(200,f,A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cCl,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f)],a3)
for(q=[new A.bi("grams",g.r,"gram"),new A.bi("min",g.w,"en az kcal"),new A.bi("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aD(110,f,A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),o.b,f,f,f,f,f,2,new A.bQ(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a0(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.ce5,f,f,g.gbal(),f,f))
x.push(A.hR(A.b([v,A.a4(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.cfD,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cdR,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f))
a1.push(A.aw(A.bC(x,f,f,f,f,f,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.k(["x",B.b6g(a0.a,a0.b)],u,y.X)),D.cwC,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a0(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cOm(a4),f,f)
d=g.at
x=d?f:g.gT4()
a1.push(A.aj(A.b([a2,C.af,A.ap(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.crN,f,f,f,x,f,f)],a3),C.w,f,C.dB,C.e,0,f))
return A.wh(f,f,new A.bP(D.ast,new A.H(C.t,A.y(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.chV,C.ha,f,f,f)}}
B.amv.prototype={
B(){return new B.amw()}}
B.amw.prototype={
Y(){this.a8()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.cOr(this,new A.aC(Date.now(),0,!1)))},
qG(d){return this.bjl(d)},
bjl(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qG=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cO(null,null,!0,null,new B.cOq(d),r,null,!0,!0,y.y),$async$qG)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lT(r).aQP(d),$async$qG)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.pu(t)
B.iC(r,s==null?A.a("\xd6\u011f\xfcn silindi.",null):s)
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qG,w)},
p(d){var x=A.x(d)
return new A.eD(this.d,new B.cOw(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gCl(),null,y.P)}}
B.Se.prototype={
B(){return new B.aXh()}}
B.aXh.prototype={
Y(){var x,w=this
w.a8()
if(w.d==null){x=w.c
x.toString
w.d=B.lT(x).aWb(w.a.c)}},
p(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.pQ(w,new A.aD(v,v*1.25,A.bV(new B.d4u(this,x.ax),this.d,y.v),null),C.aM)}}
B.agU.prototype={
B(){return new B.agV()}}
B.agV.prototype={
Y(){this.a8()
if(this.d==null)this.iQ()},
iQ(){this.j(new B.bUz(this,new A.aC(Date.now(),0,!1)))},
p(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.ct(F.b2,D.c3z,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bUD(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a4(C.x,A.b([r,A.le(A.cA(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,x,t,t)],v),C.ab,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.eD(u.d,new B.bUE(u),t,u.gCl(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.JH.prototype={
B(){var x=$.F()
return new B.agT(new A.L(new A.ah("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.agT.prototype={
q(){var x=this,w=x.f,v=w.F$=$.F()
w.E$=0
w=x.r
w.F$=v
w.E$=0
w=x.w
w.F$=v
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
break}u.j(new B.bUr(u))
t=u.c
t.toString
t=B.lT(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.asW(A.cy(A.aq(p,",",".")),m,q,r,s,l),$async$nC)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bUs(u))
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
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.eiY(),t=new A.an(t,A.J(t).i("an<1,2>")).gM(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bF(w,x,!0,u,D.cvf,new B.bUv(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.eiX(),q=new A.an(q,A.J(q).i("an<1,2>")).gM(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bF(w,x,!0,v,D.c1K,new B.bUw(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.k,!1,o,!0,C.j,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cdT,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.k,!1,o,!0,C.j,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cAf,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.Z(o,C.k,!1,o,!0,C.j,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.m,!0,o,o,!0,o,!1,o,C.u,o,o,o,D.cg7,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.t,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.r,o,o,o,o)],s),C.w,o,C.d,C.I,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a0(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bUx(d),o,o)
x=p.x?o:p.gT4()
w=A.j(d).e
w===$&&A.d()
return A.bb(A.b([v,A.ap(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.q,o,o,D.cln,o,o,o,x,o,o)],s),new A.aD(420,o,t,o),o,D.c15,!0,n)}}
B.ahM.prototype={
B(){return new B.ahN(A.aL(y.N),D.b8w)},
VE(d){return this.d.$1(d)}}
B.ahN.prototype={
gaMh(){var x=this.a.c
return x.e&&x.r},
Y(){var x=this
x.a8()
if(x.d==null&&x.gaMh())x.iQ()},
iQ(){return this.j(new B.c6j(this))},
Cm(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Cm=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.auU(j),$async$Cm)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c6k(u))
j=u.c
j.toString
p=B.lT(j)
x=4
return A.h(p.oV("body",s,r),$async$Cm)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c6l(u))
j=u.c
j.toString
n=B.pu(o)
B.iC(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aMH(u.x,u.y,u.z,j,m,q,new A.aC(n,0,!1)),$async$Cm)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Uj(j),$async$Cm)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c6m(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b3(k)
B.iC(j,n.gaf(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.k(["x",n.H(k," ")],y.N,y.X)))}else{j.toString
n=B.pu(l)
B.iC(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$Cm,w)},
a51(d){return this.bgO(d)},
bgO(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a51=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.Q(d),s=u.e;t.k();){r=t.gA()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.lT(t).aPh(p[1].a,p[0].a),$async$a51)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c6d(s,u,p))}else{p=B.pu(q)
B.iC(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a51,w)},
qG(d){return this.bji(d)},
bji(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$qG=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(A.cO(null,null,!0,null,new B.c6g(),r,null,!0,!0,y.y),$async$qG)
case 3:if(f!==!0||u.c==null){x=1
break}r=u.c
r.toString
x=4
return A.h(B.lT(r).aQN(d),$async$qG)
case 4:t=f
r=u.c
if(r==null){x=1
break}s=B.pu(t)
B.iC(r,s==null?A.a("Foto\u011fraf silindi.",null):s)
u.j(new B.c6h(u,d))
u.iQ()
case 1:return A.o(v,w)}})
return A.p($async$qG,w)},
a52(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.an(f,A.J(f).i("an<1,2>")).gM(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aD(190,u,A.bF(t,g,!0,s,new A.e(d,y.O),new B.c6i(h,g),y.N),u)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaMh()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fz(C.A,m,m,D.cze,new B.c6x(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c6y(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fz(C.A,m,m,D.cdX,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.k(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c6z(n):m
t=A.j(d).e
t===$&&A.d()
return A.y(A.b([new A.bs(C.ri,x,m,m),C.v,w,v,A.ap(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.q,m,m,D.c7I,m,m,m,u,m,m)],y.p),C.n,D.cxk,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a52("body-pose","Poz",B.eNV(),n.w,new B.c6A(n))
t=n.a52("body-distance","Kamera mesafesi",B.eOd(),n.x,new B.c6B(n))
s=n.a52("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eOe(),n.y,new B.c6C(n))
r=n.a52("body-lighting",A.a("I\u015f\u0131k",m),B.eRa(),n.z,new B.c6D(n))
q=n.at
p=q?m:n.gbQb()
o=y.p
return A.y(A.b([new A.bs(C.ri,x,m,new A.e("body-limits",y.O)),C.v,w,C.J,v,C.p,A.a4(C.x,A.b([u,t,s,r,A.ct(D.aMd,D.cam,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.af1,m,8,12),C.G,new A.eD(n.d,new B.c6E(n,k),m,n.gCl(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.aqv.prototype={
B(){return new B.aqw()},
VE(d){return this.d.$1(d)},
c1d(){return this.e.$0()}}
B.aqw.prototype={
gks(){var x=this.d
return x===$?this.d=this.a.c:x},
galV(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.n(x)
if(x==null)x=""
w=this.e=new A.L(new A.ah(x,C.D,C.C),$.F())}return w},
galW(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ah(x,1)
if(x==null)x=""
w=$.F()
v.f!==$&&A.aA()
u=v.f=new A.L(new A.ah(x,C.D,C.C),w)}return u},
q(){var x=this.galV(),w=$.F()
x.F$=w
x.E$=0
x=this.galW()
x.F$=w
x.E$=0
this.R()},
nC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$nC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.galV()
r=A.b4(C.b.t(s.a.a),null)
q=C.b.t(u.galW().a.a)
p=A.cy(A.aq(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
B.iC(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gks().bVq(new B.dla(r),new B.dlb(u,p))
x=3
return A.h(u.a.VE(t),$async$nC)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
B.iC(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$nC,w)},
Oa(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$Oa=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:q=u.c
q.toString
x=3
return A.h(A.cO(null,null,!0,null,new B.dl9(),q,null,!0,!0,y.y),$async$Oa)
case 3:if(e!==!0||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.h(B.lT(q).aQL(),$async$Oa)
case 4:t=e
if(u.c==null){x=1
break}s=B.pu(t)
q=u.c
q.toString
r=s==null
B.iC(q,r?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):s)
if(r)u.a.c1d()
case 1:return A.o(v,w)}})
return A.p($async$Oa,w)},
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
t.push(A.er(f,new A.e("pref-allergen-"+p,r),o,new B.dli(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f))}t=A.a4(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.beu[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.er(f,new A.e("pref-diet-"+m,r),l,new B.dlj(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f))}r=A.a4(C.x,o,C.z,f,6,6)
o=g.galV()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.cAS,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f)
o=g.gks()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aD(320,f,l,f),C.G,A.fz(C.A,f,f,D.cDr,new B.dlk(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gks().e){d=g.galW()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.H(C.aC,new A.aD(320,f,A.Z(f,C.k,!1,f,!0,C.j,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.m,!0,f,f,!0,f,!1,f,C.u,f,f,f,D.ccl,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.t,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.r,f,f,f,f),f),f))}d=g.gks()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cV(C.A,f,D.cyq,new B.dll(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gks()
v=g.gks().e?new B.dlm(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cV(C.A,f,D.cqc,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gks()
v=A.b([],y.t)
for(s=y.S,r=A.bR([30,90,180,365,g.gks().w],s),r=A.e6(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.k(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.aj(A.b([d,I.fl(f,!1,!1,v,D.cf4,new B.dln(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.ap(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.q,f,f,D.cBK,f,f,f,g.gT4(),f,f))
o.push(C.bw)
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
o.push(A.c7(D.aLh,D.cef,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbjq(),x))
return A.y(o,C.n,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","JW(v)","JH(v)","A<C>(Aj)","A<~>(D)","A<~>({photo:Hh?})","A<~>(l)"])
B.dF1.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pu(x)},
$S:0}
B.dF5.prototype={
$1(d){var x=this.a
return x.j(new B.dF4(x,this.b))},
$S:2}
B.dF4.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dF6.prototype={
$0(){var x=this.a
x.j(new B.dF3(x))},
$S:0}
B.dF3.prototype={
$0(){var x=this.a
x.e=C.aeY
x.d=D.KJ;++x.w},
$S:0}
B.dF2.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dzA.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.auX(w.d.av(-5184e8),w.d)
x=w.d
w.f=v.aZr(x,x.av(864e8))},
$S:0}
B.dzt.prototype={
$1(d){return new B.JW(this.a.gaAr(),null,this.b,null)},
$S:z+2}
B.dzy.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dzw(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.cAn,u,u,u,new B.dzx(d),u,u)],y.p),new A.aD(520,u,x,u),u,u,!0,t)},
$S:12}
B.dzw.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dzx.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dzz.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.pQ(A.bh(12),A.e05(x.b,r,C.dN,!1,180,r,r),C.aM),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.H(C.bV,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.ac(w.c)
w=C.i.ah(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.k(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cw(A.y(u,C.n,r,C.d,C.I,0,C.f),r,C.m,r,r,r,r,r,C.a3)
x=A.j(d).e
x===$&&A.d()
x=A.a0(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dzu(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.bb(A.b([x,A.ap(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.q,r,r,D.c5X,r,r,r,new B.dzv(d),r,r)],v),u,r,D.cy5,!1,q)},
$S:12}
B.dzu.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dzv.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dzs.prototype={
$1(d){return new B.JH(this.a.gaAr(),null)},
$S:z+3}
B.dzG.prototype={
$0(){var x=this.a
x.d=x.d.av(-864e8)
x.iQ()},
$S:0}
B.dzH.prototype={
$0(){var x=this.a
x.d=x.d.av(864e8)
x.iQ()},
$S:0}
B.dzI.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a6t(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaR(u),s=this.a,r=y.p,q=A.b([new B.aQP(t,s.a.c.c,s.gbaG(),v)],r),p=e.b
if(C.c.ab(p,new B.dzC(s))){x=A.a2(p)
w=x.i("eS<1,l>")
C.c.u(q,A.b([C.v,new A.bs(M.jk,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.k(["x",A.e9(new A.eS(new A.a6(p,new B.dzD(s),x.i("a6<1>")),new B.dzE(),w),w.i("ab.E")).H(0,", ")],y.N,y.X)),v,D.cj6)],r))}q.push(C.v)
q.push(new A.eD(s.f,new B.dzF(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.k(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b3a(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.B,v,C.d,C.e,0,C.f)},
$S:1902}
B.dzC.prototype={
$1(d){return d.c.v(0,this.a.d)},
$S:601}
B.dzD.prototype={
$1(d){return d.c.v(0,this.a.d)},
$S:601}
B.dzE.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1904}
B.dzF.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b3(e)
if(q.gaf(e))q=C.a2
else{x=A.b([],y.p)
for(q=q.gM(e),w=y.O,v=this.a;q.k();){u=q.gA()
t=u.a
s=u.b
x.push(G.aCV(r,r,new A.e("water-"+t,w),A.c(C.b.U(C.h.n(A.c_(s)),2,"0")+":"+C.b.U(C.h.n(A.cD(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dzB(v,d,u),r,!1))}q=A.a4(C.x,x,C.z,r,6,6)}return q},
$S:1905}
B.dzB.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lT(s).aQV(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pu(r)
B.iC(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cok.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.aj(A.b([A.aO(e,w.ax.b,x,x,18),C.af,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aD(this.a,x,A.aS(new A.H(C.L,A.y(u,C.n,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1906}
B.col.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cOn.prototype={
$1(d){return this.a.T3("")},
$S:7}
B.cOa.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pu(x)},
$S:0}
B.cO9.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.eyx(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].cX(C.aJ)},
$S:0}
B.cOb.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cOc.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cOh.prototype={
$2(d,e){return new A.B(d.a+e.ga9E().a,d.b+e.ga9E().b)},
$S:1907}
B.cOi.prototype={
$1(d){var x=this.a
return x.j(new B.cOg(x,d))},
$S:4}
B.cOg.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.galX():w},
$S:0}
B.cOj.prototype={
$0(){var x=this.a
return x.j(new B.cOf(x,this.b))},
$S:0}
B.cOf.prototype={
$0(){var x=this.b
return this.a.z.push(new B.z9(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cOk.prototype={
$1(d){var x=A.cy(d)
if(x==null||x<=0)return
this.b.j(new B.cOe(this.a,x))},
$S:3}
B.cOe.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cOl.prototype={
$0(){var x=this.b
return x.j(new B.cOd(this.a,x))},
$S:0}
B.cOd.prototype={
$0(){return C.c.hK(this.b.z,this.a.b)},
$S:0}
B.cOm.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.cOr.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lT(v).aUY(A.bc(A.ad(x),A.ac(x),A.am(x),0,0,0,0).av(-5184e8),A.bc(A.ad(x),A.ac(x),A.am(x),0,0,0,0).av(864e8))},
$S:0}
B.cOq.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunuSil",u),u,u,u,u,u,u,u,u,u)
x=A.c(this.a.e==null?A.a("\xd6\u011f\xfcn ve kalemleri silinir.",u):A.a("\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.cOo(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.c2y,u,u,u,new B.cOp(d),u,u)],y.p),x,u,u,!0,t)},
$S:12}
B.cOo.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.cOp.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.cOw.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bs(C.R,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bd(e,new B.cOv(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1908}
B.cOv.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.H(D.aC7,new B.Se(l,72,q),q))
l=d.c
x=B.el6().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a23(x)+" "+B.eht(x)+" \xb7 "+B.b6g(d.gc_C(),d.gc_B()),q,q,q,q,q,w.x,q,q,q),C.J],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.ac(u.c)
s=u.d
r=u.e
s=C.i.ac(s)===C.i.ac(r)?B.m_(s)+" kcal":B.m_(s)+"\u2013"+B.m_(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.aw(A.y(n,C.n,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.b_(q,q,q,H.eO,q,q,new A.e("meal-edit-"+p,o),new B.cOt(x,n,d),q,q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.b_(q,q,q,E.dT,q,q,new A.e("meal-delete-"+p,o),new B.cOu(x,d),q,q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.H(C.ag,A.aj(m,C.n,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aC,q)},
$S:1909}
B.cOt.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bO(!0,new B.cOs(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOs.prototype={
$1(d){var x=this.a
return new B.JW(x.b,x,null,null)},
$S:z+2}
B.cOu.prototype={
$0(){return this.a.qG(this.b)},
$S:0}
B.d4u.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.rN(u.a,v,C.i.ac(this.a.a.d*A.b8(d,C.dK,y.w).w.b),new B.d4t(),C.dN,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.BF(v,w==null?x.k2:w,!0)
break A}x=C.jl
break A}return x},
$S:1910}
B.d4t.prototype={
$3(d,e,f){return C.jl},
$S:121}
B.bUz.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lT(v).aME(A.bc(A.ad(x),A.ac(x),A.am(x),0,0,0,0).av(-11232e8),A.bc(A.ad(x),A.ac(x),A.am(x),0,0,0,0).av(864e8))},
$S:0}
B.bUD.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bO(!0,new B.bUC(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bUC.prototype={
$1(d){return new B.JH(new A.aC(Date.now(),0,!1),null)},
$S:z+3}
B.bUE.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bs(C.R,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bd(e,new B.bUB(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:1911}
B.bUB.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.eiY().h(0,r)
r=q==null?r:q
q=d.d
x=B.eiX().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.k(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a23(r)+" "+B.eht(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ah(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.k(["x",B.m_(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.k(["x",B.b6g(d.w,d.x)],x,w)))
r=A.c(C.c.H(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aS(A.aM(!1,u,u,u,!0,u,u,u,!0,u,u,D.aLF,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.b_(u,u,u,E.dT,u,u,new A.e("activity-delete-"+t,s),new B.bUA(this.a,x,d),u,u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aC,u)},
$S:1912}
B.bUA.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lT(s).aQK(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pu(r)
B.iC(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.iQ()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bUr.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bUs.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bUv.prototype={
$1(d){var x=this.a
return x.j(new B.bUu(x,d))},
$S:4}
B.bUu.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bUw.prototype={
$1(d){var x=this.a
return x.j(new B.bUt(x,d))},
$S:4}
B.bUt.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bUx.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.c6j.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.lT(w).aO2()},
$S:0}
B.c6k.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c6l.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c6m.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c6d.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a2(x).i("cR<1>")
x=A.a1(new A.cR(x,w),w.i("ai.E"))
v.r=x},
$S:0}
B.c6g.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.fotografiSil",u),u,u,u,u,u,u,u,u,u)
x=A.j(d).e
x===$&&A.d()
x=A.c(A.i(x,"wellness.fotografVeBilgileriKalici",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.c6e(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(v,"wellness.sil",u),u,u,u,u,u,u,u,u,u),C.q,u,u,D.coX,u,u,u,new B.c6f(d),u,u)],y.p),x,u,u,!0,t)},
$S:12}
B.c6e.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.c6f.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.c6h.prototype={
$0(){var x=this.a
x.e.S(0,this.b.a)
x.f=null},
$S:0}
B.c6i.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c6x.prototype={
$1(d){var x=this.a
return x.j(new B.c6w(x,d))},
$S:19}
B.c6w.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c6y.prototype={
$1(d){var x=this.a
return x.j(new B.c6v(x,d))},
$S:19}
B.c6v.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c6z.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.VE(t.c.aPS(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.iQ()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c6A.prototype={
$1(d){var x=this.a
return x.j(new B.c6u(x,d))},
$S:3}
B.c6u.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c6B.prototype={
$1(d){var x=this.a
return x.j(new B.c6t(x,d))},
$S:3}
B.c6t.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c6C.prototype={
$1(d){var x=this.a
return x.j(new B.c6s(x,d))},
$S:3}
B.c6s.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c6D.prototype={
$1(d){var x=this.a
return x.j(new B.c6r(x,d))},
$S:3}
B.c6r.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c6E.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b3(a3)
if(a1.gaf(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bs(C.R,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.aw(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.k(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c6o(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.aj(A.b([t,A.eq(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cB_,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gM(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gA()
n=o.a
m=A.b([new B.Se(o.c,184,e),C.a1,A.c(B.a23(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.k(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.k(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.k(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.k(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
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
m.push(A.aj(A.b([new A.M_(l,new B.c6p(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.af6,new A.e("body-select-"+n,t)),k,C.hM,A.b_(e,e,e,E.dT,e,e,new A.e("body-delete-"+n,t),new B.c6q(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aD(200,e,new A.bB(e,e,e,e,C.A,new A.H(C.eM,A.y(m,C.n,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.u(a0,A.b([s,C.p,A.a4(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.gjy(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.k(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.H(C.bC,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.H(C.bC,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.Se(g.c,160,e),A.c(B.a23(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a4(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Yapay zek\xe2 ile g\xf6rsel ko\u015ful de\u011ferlendirmesi ba\u011fl\u0131 de\u011fil; sonu\xe7 kural tabanl\u0131d\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.u(a0,A.b([C.G,A.aS(new A.H(C.L,A.y(x,C.n,e,C.d,C.e,0,C.f),e),e,e,e,D.cf8,C.A,e)],d))}return A.y(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1913}
B.c6o.prototype={
$0(){return this.a.a51(this.b)},
$S:0}
B.c6p.prototype={
$1(d){var x=this.a
return x.j(new B.c6n(x,d,this.b))},
$S:19}
B.c6n.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.S(0,w.c.a)},
$S:0}
B.c6q.prototype={
$0(){return this.a.qG(this.b)},
$S:0}
B.dla.prototype={
$0(){return this.a},
$S:1914}
B.dlb.prototype={
$0(){return this.a.gks().e?this.b:null},
$S:584}
B.dl9.prototype={
$1(d){var x,w,v,u,t=null,s=A.j(d).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.tumBeslenmeVerileriniSil",t),t,t,t,t,t,t,t,t,t)
x=A.c(A.a("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",t),t,t,t,t,t,t,t,t,t)
w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.dl7(d),t,t)
v=A.q1(A.x(d).ax.fy,t,t,t,t,t,t)
u=A.j(d).e
u===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(u,"wellness.kaliciOlarakSil",t),t,t,t,t,t,t,t,t,t),C.q,t,t,D.ccf,t,t,t,new B.dl8(d),t,v)],y.p),x,t,t,!0,s)},
$S:12}
B.dl7.prototype={
$0(){return A.S(this.a,!1).T(!1)},
$S:0}
B.dl8.prototype={
$0(){return A.S(this.a,!1).T(!0)},
$S:0}
B.dli.prototype={
$1(d){var x=this.a
return x.j(new B.dlh(x,d,this.b))},
$S:2}
B.dlh.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gks()
if(r.b){x=A.a1(q.gks().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gks().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bU7(x)},
$S:0}
B.dlj.prototype={
$1(d){var x=this.a
return x.j(new B.dlg(x,d,this.b))},
$S:2}
B.dlg.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gks()
if(r.b){x=A.a1(q.gks().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gks().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bUd(x)},
$S:0}
B.dlk.prototype={
$1(d){var x=this.a
return x.j(new B.dlf(x,d))},
$S:19}
B.dlf.prototype={
$0(){var x=this.a,w=x.gks(),v=this.b===!0
return x.d=w.aPS(v,v&&null)},
$S:0}
B.dll.prototype={
$1(d){var x=this.a
return x.j(new B.dle(x,d))},
$S:2}
B.dle.prototype={
$0(){var x=this.a
return x.d=x.gks().aPN(this.b)},
$S:0}
B.dlm.prototype={
$1(d){var x=this.a
return x.j(new B.dld(x,d))},
$S:2}
B.dld.prototype={
$0(){var x=this.a
return x.d=x.gks().bU9(this.b)},
$S:0}
B.dln.prototype={
$1(d){var x=this.a
return x.j(new B.dlc(x,d))},
$S:48}
B.dlc.prototype={
$0(){var x=this.a
return x.d=x.gks().bUT(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.asK.prototype,"gajN","a3j",4)
var u
w(u=B.as4.prototype,"gCl","iQ",1)
x(u,"gbaG","Yq",5)
v(u,"gban",0,0,null,["$1$photo","$0"],["Ae","bao"],6,0,0)
w(u,"gbCk","pm",0)
w(u,"gb9Z","Yn",0)
x(u=B.amu.prototype,"gbQa","T3",7)
w(u,"gbal","bam",1)
w(u,"gT4","nC",0)
w(B.amw.prototype,"gCl","iQ",1)
w(B.agV.prototype,"gCl","iQ",1)
w(B.agT.prototype,"gT4","nC",0)
w(u=B.ahN.prototype,"gCl","iQ",1)
w(u,"gbQb","Cm",0)
w(u=B.aqw.prototype,"gT4","nC",0)
w(u,"gbjq","Oa",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Xq,B.z9])
w(B.K8,A.iS)
x(A.E,[B.JA,B.as3,B.JW,B.amv,B.Se,B.agU,B.JH,B.ahM,B.aqv])
x(A.G,[B.asK,B.as4,B.amu,B.amw,B.aXh,B.agV,B.agT,B.ahN,B.aqw])
x(A.dH,[B.dF1,B.dF4,B.dF6,B.dF3,B.dF2,B.dzA,B.dzw,B.dzx,B.dzu,B.dzv,B.dzG,B.dzH,B.dzB,B.col,B.cOa,B.cO9,B.cOb,B.cOc,B.cOg,B.cOj,B.cOf,B.cOe,B.cOl,B.cOd,B.cOm,B.cOr,B.cOo,B.cOp,B.cOt,B.cOu,B.bUz,B.bUD,B.bUA,B.bUr,B.bUs,B.bUu,B.bUt,B.bUx,B.c6j,B.c6k,B.c6l,B.c6m,B.c6d,B.c6e,B.c6f,B.c6h,B.c6w,B.c6v,B.c6z,B.c6u,B.c6t,B.c6s,B.c6r,B.c6o,B.c6n,B.c6q,B.dla,B.dlb,B.dl7,B.dl8,B.dlh,B.dlg,B.dlf,B.dle,B.dld,B.dlc])
x(A.dd,[B.dF5,B.dzt,B.dzy,B.dzz,B.dzs,B.dzC,B.dzD,B.dzE,B.cok,B.cOn,B.cOi,B.cOk,B.cOq,B.cOv,B.cOs,B.d4t,B.bUC,B.bUB,B.bUv,B.bUw,B.c6g,B.c6i,B.c6x,B.c6y,B.c6A,B.c6B,B.c6C,B.c6D,B.c6p,B.dl9,B.dli,B.dlj,B.dlk,B.dll,B.dlm,B.dln])
x(A.ex,[B.dzI,B.dzF,B.cOh,B.cOw,B.d4u,B.bUE,B.c6E])
x(A.N,[B.aQP,B.b3a])})()
A.db(b.typeUniverse,JSON.parse('{"as3":{"E":[],"r":[]},"JW":{"E":[],"r":[]},"amv":{"E":[],"r":[]},"Se":{"E":[],"r":[]},"agU":{"E":[],"r":[]},"JH":{"E":[],"r":[]},"ahM":{"E":[],"r":[]},"aqv":{"E":[],"r":[]},"JA":{"E":[],"r":[]},"asK":{"G":["JA"]},"as4":{"G":["as3"]},"aQP":{"N":[],"r":[]},"b3a":{"N":[],"r":[]},"amu":{"G":["JW"]},"amw":{"G":["amv"]},"aXh":{"G":["Se"]},"agV":{"G":["agU"]},"agT":{"G":["JH"]},"ahN":{"G":["ahM"]},"aqw":{"G":["aqv"]}}'))
var y=(function rtii(){var x=A.V
return{T:x("pE"),f:x("jB"),r:x("ay<l>"),c:x("ay<D>"),W:x("z<w5>"),I:x("z<ay<l>>"),t:x("z<ay<D>>"),n:x("z<z9>"),s:x("z<l>"),p:x("z<r>"),G:x("z9"),z:x("rY"),w:x("hy"),K:x("R"),k:x("eD<u<pE>>"),V:x("eD<u<w5>>"),P:x("eD<u<rY>>"),l:x("eD<u<Ai>>"),m:x("eD<Ek>"),v:x("U<l>"),N:x("l"),O:x("e<l>"),o:x("agv"),y:x("C"),A:x("@"),S:x("D"),X:x("R?"),E:x("Xq?"),U:x("+(lS,l,Xq)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ast=new A.aU(0,1/0,0,820)
D.aC7=new A.aB(0,0,12,0)
D.aHR=new A.X(61818,"MaterialIcons",!1)
D.Fb=new A.X(63165,"MaterialIcons",!1)
D.aJK=new A.X(983193,"MaterialIcons",!1)
D.aKw=new A.X(984725,"MaterialIcons",!1)
D.aHr=new A.X(61352,"MaterialIcons",!1)
D.aLh=new A.aH(D.aHr,null,null,null,null)
D.aJc=new A.X(63160,"MaterialIcons",!1)
D.aLo=new A.aH(D.aJc,null,null,null,null)
D.aLF=new A.aH(D.Fb,null,null,null,null)
D.aKb=new A.X(983659,"MaterialIcons",!1)
D.aMd=new A.aH(D.aKb,null,null,null,null)
D.aOi=new A.bQ(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aSE=x([200,500],A.V("z<D>"))
D.aIA=new A.X(62541,"MaterialIcons",!1)
D.KJ=new B.K8("Bug\xfcn",D.aIA,0,"today")
D.cLw=new B.K8("\xd6\u011f\xfcnler",C.ii,1,"meals")
D.cLu=new B.K8("Hareket",D.Fb,2,"activity")
D.cLt=new B.K8("V\xfccut foto\u011fraflar\u0131",C.EX,3,"body")
D.cLv=new B.K8("Ayarlar",C.x6,4,"settings")
D.b4p=x([D.KJ,D.cLw,D.cLu,D.cLt,D.cLv],A.V("z<K8>"))
D.b8w=x([],y.W)
D.b8x=x([],A.V("z<GH>"))
D.beu=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.c15=new A.e("activity-editor",y.O)
D.c1K=new A.e("act-intensity",y.O)
D.c2y=new A.e("meal-delete-confirm",y.O)
D.c3z=new A.e("activity-add",y.O)
D.c3J=new A.e("wellness-add-activity",y.O)
D.c5X=new A.e("meal-photo-continue",y.O)
D.c7I=new A.e("body-consent-save",y.O)
D.c9t=new A.e("meal-type",y.O)
D.cam=new A.e("body-upload",y.O)
D.caY=new A.e("wellness-prev-day",y.O)
D.ccf=new A.e("wellness-delete-all-confirm",y.O)
D.ccl=new A.e("pref-weight",y.O)
D.ccY=new A.e("wellness-error",y.O)
D.cdR=new A.e("meal-note",y.O)
D.cdT=new A.e("act-duration",y.O)
D.cdX=new A.e("body-consent",y.O)
D.ce5=new A.e("meal-manual-add",y.O)
D.cef=new A.e("wellness-delete-all",y.O)
D.cf4=new A.e("pref-retention",y.O)
D.cf8=new A.e("body-compare-result",y.O)
D.cfc=new A.e("wellness-day",y.O)
D.cfD=new A.e("meal-manual",y.O)
D.cg7=new A.e("act-steps",y.O)
D.chV=new A.e("meal-editor",y.O)
D.cj6=new A.e("wellness-allergen-warnings",y.O)
D.cke=new A.e("wellness-view",y.O)
D.ckf=new A.e("wellness-week",y.O)
D.cln=new A.e("act-save",y.O)
D.cmA=new A.e("wellness-add-meal",y.O)
D.co5=new A.e("wellness-photo-meal",y.O)
D.coX=new A.e("body-delete-confirm",y.O)
D.cqc=new A.e("pref-body-consent",y.O)
D.crN=new A.e("meal-save",y.O)
D.cvf=new A.e("act-kind",y.O)
D.cvP=new A.e("meal-food-search",y.O)
D.cwC=new A.e("meal-preview",y.O)
D.cxk=new A.e("body-gate",y.O)
D.cy5=new A.e("meal-photo-result",y.O)
D.cyq=new A.e("pref-photo-consent",y.O)
D.cze=new A.e("body-adult",y.O)
D.cAf=new A.e("act-distance",y.O)
D.cAn=new A.e("photo-consent-grant",y.O)
D.cAS=new A.e("pref-water",y.O)
D.cB_=new A.e("body-compare",y.O)
D.cBK=new A.e("pref-save",y.O)
D.cCl=new A.e("meal-manual-name",y.O)
D.cDr=new A.e("pref-adult",y.O)
D.cFJ=new A.e("wellness-next-day",y.O)
D.cI9=new B.agU(null)})()};
(a=>{a["UYsOeEEXmA6+o9SOnjC1AU/Rj2Q="]=a.current})($__dart_deferred_initializers__);