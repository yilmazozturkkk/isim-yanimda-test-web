((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
exf(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.XY(a2,a1,0,0,0)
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
return new B.XY(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
OP(d){return B.exg(d)},
exg(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$OP=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.eib(d,null),$async$OP)
case 8:x=7
return A.h(f.iK(),$async$OP)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pK(r))
x=10
return A.h(B.eib(d,p),$async$OP)
case 10:x=9
return A.h(f.iK(),$async$OP)
case 9:o=f
x=11
return A.h(o.b.qn(C.EM),$async$OP)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.exf(J.ud(C.cI.gcZ(n)),m,l,q,r)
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
return A.p($async$OP,w)},
XY:function XY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eiB(){var x=null,w=y.N
return A.l(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
ego(){var x=null,w=y.N
return A.l(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
egn(){var x=y.N
return A.l(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
eLw(){var x=y.N
return A.l(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
eLQ(){var x=y.N
return A.l(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
eLR(){var x=y.N
return A.l(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eOR(){var x=y.N
return A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
m3(d){var x,w,v,u=C.h.p(C.i.a9(d)),t=new A.dY("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b1M(d,e){return C.i.a9(d)===C.i.a9(e)?B.m3(d)+" kcal":B.m3(d)+"\u2013"+B.m3(e)+" kcal"},
ew4(d,e,f,g){return new B.zp(null,null,null,g,d,f,e)},
zp:function zp(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pD(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.ar){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b1){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a2){w=d.a
x=w
break A}}return x},
a2E(d){var x=null
return""+A.al(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.aa(d)-1]},
eeT(d){return C.b.S(C.h.p(A.c0(d)),2,"0")+":"+C.b.S(C.h.p(A.cC(d)),2,"0")},
avl(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$avl=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.L0("image/png,image/jpeg,image/webp"),$async$avl)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.HZ.l(0,u)){u=A.j(d).e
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
return A.h(B.OP(t),$async$avl)
case 4:s=f
if(d.e==null){v=null
x=1
break}if(s==null){u=A.j(d).e
u===$&&A.d()
A.ae(d,A.i(u,"wellness.gorselAcilamadiDosyaBozuk",null))
v=null
x=1
break}v=new A.b8(t,u,s)
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$avl,w)},
eCd(){return new B.JN(null)},
Kn:function Kn(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
JN:function JN(d){this.a=d},
at8:function at8(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dBt:function dBt(d,e){this.a=d
this.b=e},
dBx:function dBx(d,e){this.a=d
this.b=e},
dBw:function dBw(d,e){this.a=d
this.b=e},
dBy:function dBy(d){this.a=d},
dBv:function dBv(d){this.a=d},
dBu:function dBu(d,e){this.a=d
this.b=e},
ast:function ast(d,e,f){this.c=d
this.d=e
this.a=f},
asu:function asu(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dwd:function dwd(d,e){this.a=d
this.b=e},
dw6:function dw6(d,e){this.a=d
this.b=e},
dwb:function dwb(){},
dw9:function dw9(d){this.a=d},
dwa:function dwa(d){this.a=d},
dwc:function dwc(d,e){this.a=d
this.b=e},
dw7:function dw7(d){this.a=d},
dw8:function dw8(d){this.a=d},
dw5:function dw5(d){this.a=d},
dwj:function dwj(d){this.a=d},
dwk:function dwk(d){this.a=d},
dwl:function dwl(d,e){this.a=d
this.b=e},
dwf:function dwf(d){this.a=d},
dwg:function dwg(d){this.a=d},
dwh:function dwh(){},
dwi:function dwi(d){this.a=d},
dwe:function dwe(d,e,f){this.a=d
this.b=e
this.c=f},
aMg:function aMg(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ckj:function ckj(d,e){this.a=d
this.b=e},
ckk:function ckk(d,e){this.a=d
this.b=e},
aZK:function aZK(d,e){this.c=d
this.a=e},
Ka:function Ka(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amK:function amK(d,e,f,g,h,i,j,k){var _=this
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
cKX:function cKX(d){this.a=d},
cKK:function cKK(d,e){this.a=d
this.b=e},
cKJ:function cKJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cKL:function cKL(d){this.a=d},
cKM:function cKM(d){this.a=d},
cKR:function cKR(){},
cKS:function cKS(d){this.a=d},
cKQ:function cKQ(d,e){this.a=d
this.b=e},
cKT:function cKT(d,e){this.a=d
this.b=e},
cKP:function cKP(d,e){this.a=d
this.b=e},
cKU:function cKU(d,e){this.a=d
this.b=e},
cKO:function cKO(d,e){this.a=d
this.b=e},
cKV:function cKV(d,e){this.a=d
this.b=e},
cKN:function cKN(d,e){this.a=d
this.b=e},
cKW:function cKW(d){this.a=d},
amL:function amL(d){this.a=d},
amM:function amM(){this.c=this.a=this.d=null},
cKY:function cKY(d,e){this.a=d
this.b=e},
cL2:function cL2(d,e){this.a=d
this.b=e},
cL1:function cL1(d,e,f){this.a=d
this.b=e
this.c=f},
cL_:function cL_(d,e,f){this.a=d
this.b=e
this.c=f},
cKZ:function cKZ(d){this.a=d},
cL0:function cL0(d,e){this.a=d
this.b=e},
Sv:function Sv(d,e,f){this.c=d
this.d=e
this.a=f},
aSL:function aSL(){this.c=this.a=this.d=null},
d12:function d12(d,e){this.a=d
this.b=e},
d11:function d11(){},
ah5:function ah5(d){this.a=d},
ah6:function ah6(){this.c=this.a=this.d=null},
bQI:function bQI(d,e){this.a=d
this.b=e},
bQM:function bQM(d,e){this.a=d
this.b=e},
bQL:function bQL(){},
bQN:function bQN(d){this.a=d},
bQK:function bQK(d,e){this.a=d
this.b=e},
bQJ:function bQJ(d,e,f){this.a=d
this.b=e
this.c=f},
JU:function JU(d,e){this.c=d
this.a=e},
ah4:function ah4(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bQA:function bQA(d){this.a=d},
bQB:function bQB(d){this.a=d},
bQE:function bQE(d){this.a=d},
bQD:function bQD(d,e){this.a=d
this.b=e},
bQF:function bQF(d){this.a=d},
bQC:function bQC(d,e){this.a=d
this.b=e},
bQG:function bQG(d){this.a=d},
ahY:function ahY(d,e,f){this.c=d
this.d=e
this.a=f},
ahZ:function ahZ(d,e){var _=this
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
c2k:function c2k(d){this.a=d},
c2l:function c2l(d){this.a=d},
c2m:function c2m(d){this.a=d},
c2n:function c2n(d){this.a=d},
c2h:function c2h(d,e,f){this.a=d
this.b=e
this.c=f},
c2i:function c2i(d,e){this.a=d
this.b=e},
c2j:function c2j(d,e){this.a=d
this.b=e},
c2y:function c2y(d){this.a=d},
c2x:function c2x(d,e){this.a=d
this.b=e},
c2z:function c2z(d){this.a=d},
c2w:function c2w(d,e){this.a=d
this.b=e},
c2A:function c2A(d){this.a=d},
c2B:function c2B(d){this.a=d},
c2v:function c2v(d,e){this.a=d
this.b=e},
c2C:function c2C(d){this.a=d},
c2u:function c2u(d,e){this.a=d
this.b=e},
c2D:function c2D(d){this.a=d},
c2t:function c2t(d,e){this.a=d
this.b=e},
c2E:function c2E(d){this.a=d},
c2s:function c2s(d,e){this.a=d
this.b=e},
c2F:function c2F(d,e){this.a=d
this.b=e},
c2p:function c2p(d,e){this.a=d
this.b=e},
c2q:function c2q(d,e){this.a=d
this.b=e},
c2o:function c2o(d,e,f){this.a=d
this.b=e
this.c=f},
c2r:function c2r(d,e){this.a=d
this.b=e},
aqT:function aqT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqU:function aqU(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
di0:function di0(d){this.a=d},
di1:function di1(d,e){this.a=d
this.b=e},
di8:function di8(d,e){this.a=d
this.b=e},
di7:function di7(d,e,f){this.a=d
this.b=e
this.c=f},
di9:function di9(d,e){this.a=d
this.b=e},
di6:function di6(d,e,f){this.a=d
this.b=e
this.c=f},
dia:function dia(d){this.a=d},
di5:function di5(d,e){this.a=d
this.b=e},
dib:function dib(d){this.a=d},
di4:function di4(d,e){this.a=d
this.b=e},
dic:function dic(d){this.a=d},
di3:function di3(d,e){this.a=d
this.b=e},
did:function did(d){this.a=d},
di2:function di2(d,e){this.a=d
this.b=e},
eib(d,e){return A.Fv(d,!0,null,e)},
lZ(d){var x=d.V(y.o)
x=x==null?null:x.f
return x==null?C.aqf:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[114]
F=c[160]
E=c[142]
H=c[181]
I=c[122]
K=c[191]
L=c[167]
M=c[281]
N=c[151]
O=c[214]
B=a.updateHolder(c[14],B)
D=c[280]
B.XY.prototype={
aK(){var x=this
return A.l(["width",x.a,"height",x.b,"brightness",A.TL(C.i.ah(x.c,1)),"contrast",A.TL(C.i.ah(x.d,1)),"sharpness",A.TL(C.i.ah(x.e,1))],y.N,y.K)}}
B.zp.prototype={
aK(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.l(["food_id",w,"grams",t,"source","food_db"],v,u):A.l(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gaax(){var x,w,v=this,u=v.a
if(u!=null)return u.aqA(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.Kn.prototype={
P(){return"_Tab."+this.b}}
B.JN.prototype={
B(){return new B.at8(D.JU)}}
B.at8.prototype={
T(){var x=this
x.a5()
if(x.e==null&&x.f==null)x.Qq()},
Qq(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Qq=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.lZ(o)
x=3
return A.h(t.aXj(),$async$Qq)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dBt(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aXE(),$async$Qq)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ae(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.l(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Qq,w)},
n(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aWy[x]
n.push(A.cN(A.aK(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dBx(v,w),v.d===w,!1,u))}q=A.b([new A.bt(K.wk,q,u,new A.e("wellness-limits",r)),C.w,new A.uF(n,p.a,C.A,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.bt(C.P,p,u,D.c0n))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.ast(s,v.gakI(),u)
break
case 1:n=new B.amL(u)
break
case 2:n=D.ctR
break
case 3:n=new B.ahY(s,v.gakI(),u)
break
case 4:n=new B.aqT(s,v.gakI(),new B.dBy(v),u)
break
default:n=u}q.push(new A.f4(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.z(q,C.B,D.c7J,C.d,C.e,0,C.f)},
a48(d){return this.bLF(d)},
bLF(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a48=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lZ(r).au9(d),$async$a48)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pD(t)
if(s!=null){r=u.c
r.toString
A.ae(r,s)
v=!1
x=1
break}u.j(new B.dBu(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a48,w)}}
B.ast.prototype={
B(){var x=new A.aB(Date.now(),0,!1)
return new B.asu(A.bb(A.ad(x),A.aa(x),A.al(x),0,0,0,0))},
Wu(d){return this.d.$1(d)}}
B.asu.prototype={
T(){this.a5()
if(this.e==null)this.hE()},
hE(){var x=this.c
x.toString
this.j(new B.dwd(this,B.lZ(x)))},
gaBr(){var x=new A.aB(Date.now(),0,!1),w=this.d,v=new A.aB(Date.now(),0,!1)
if(w.A(0,A.bb(A.ad(v),A.aa(v),A.al(v),0,0,0,0)))w=x
else{w=this.d
w=A.bb(A.ad(w),A.aa(w),A.al(w),12,0,0,0)}return w},
Ze(d){return this.bbS(d)},
bbS(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$Ze=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.lZ(r).aNW(d),$async$Ze)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pD(t)
A.ae(r,s==null?""+d+" ml su eklendi.":s)
u.hE()
case 1:return A.o(v,w)}})
return A.p($async$Ze,w)},
zC(d){return this.bbA(d)},
bbz(){return this.zC(null)},
bbA(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$zC=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.lZ(t)
t=v.c
t.toString
x=5
return A.h(A.bM(!0,new B.dw6(v,d),t,y.y),$async$zC)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hE()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.Va(d.e),$async$zC)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$zC,w)},
oj(){return this.bE9()},
bE9(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$oj=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eG(null,null,!0,null,new B.dwb(),t,null,!0,!0,y.y),$async$oj)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aQO(!0)
x=6
return A.h(u.a.Wu(i),$async$oj)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.avl(t),$async$oj)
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
o=B.lZ(t)
x=8
return A.h(o.nX("meal",r,q),$async$oj)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pD(n)
A.ae(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aXW(t,p),$async$oj)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.Va(t),$async$oj)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pD(m)
A.ae(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eG(null,null,!0,null,new B.dwc(j,k),t,null,!0,!0,y.y),$async$oj)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.zC(k),$async$oj)
case 17:x=14
break
case 15:x=18
return A.h(o.Va(k.e),$async$oj)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$oj,w)},
Zb(){var x=0,w=A.q(y.H),v=this,u
var $async$Zb=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bM(!0,new B.dw5(v),u,y.y),$async$Zb)
case 2:if(e===!0&&v.c!=null)v.hE()
return A.o(null,w)}})
return A.p($async$Zb,w)},
n(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.aZ(q,q,q,L.r0,q,q,D.bZp,new B.dwj(r),q,q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aB(Date.now(),0,!1)
w=x.A(0,A.bb(A.ad(w),A.aa(w),A.al(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.l(["x",B.a2E(x)],y.N,y.X)):B.a2E(x)
x=A.c(x,D.c2F,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aB(Date.now(),0,!1)
t=y.p
w=A.ah(A.b([o,new A.eR(1,C.b8,x,q),A.aZ(q,q,q,C.cs,q,q,D.cte,v.A(0,A.bb(A.ad(u),A.aa(u),A.al(u),0,0,0,0))?q:new B.dwk(r),q,q,q,q,w,q)],t),C.v,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.cu(F.aY,D.ca2,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbby(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c7(C.Ev,D.cby,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbE8(),q)
s=A.j(d).e
s===$&&A.d()
return A.z(A.b([w,C.p,A.a4(C.x,A.b([x,o,A.c7(D.aFB,D.bS7,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbb9(),q)],t),C.z,q,8,8),C.G,new A.er(r.e,new B.dwl(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gBN(),q,y.m)],t),C.B,q,C.d,C.e,0,C.f)}}
B.aMg.prototype={
n(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.ckj(A.b9(d,C.bc,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b1M(m.c,m.d)
n=o.$5("energy",D.aC4,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.l(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.a9(m.e)
x=C.i.a9(m.f)
w=C.i.a9(m.r)
v=C.i.a9(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aDV,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.m3(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.l(["x",B.m3(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aMN[u]
s=""+t
x.push(A.jZ(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.ckk(this,t),r,r))}l=o.$6$action("water",D.aEI,"Su",v+" ml",l,new A.G(C.ag,A.a4(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b1M(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.l(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.l(["x",B.m3(v)],y.N,y.X)):""],y.N,y.X))}return A.a4(C.x,A.b([n,k,l,o.$5("activity",D.E7,"Hareket",x,w),o.$5("variety",C.PQ,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.l(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.aZK.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a1(x).i("cL<1>"),x=new A.cL(x,w),x=new A.aI(x,x.gG(0),w.i("aI<ai.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ai.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a2E(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.l(["meals",p,"x",C.i.a9(o)===C.i.a9(n)?B.m3(o)+" kcal":B.m3(o)+"\u2013"+B.m3(n)+" kcal"],v,u))}k.push(A.aL(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.E(A.b([p,A.a("{x} ml su",A.l(["x",B.m3(r.z)],v,u)),A.a("{activityMin} dk hareket",A.l(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.z(k,C.v,m,C.d,C.e,0,C.f),m,m,m,D.c7K,C.A,m)}}
B.Ka.prototype={
B(){var x=$.H()
return new B.amK(new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),new A.M(C.y,x),A.b([],y.n),D.aZY)}}
B.amK.prototype={
gamQ(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.c0(x)<11)v="breakfast"
else{if(A.c0(x)<16)x="lunch"
else x=A.c0(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
af(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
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
if(q)r=new B.zp(m,r,o<=0?C.y7:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zp(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cKX(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.H$=$.H()
u.F$=0}t.O()},
TR(d){return this.bo4(d)},
bo4(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$TR=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.lZ(s).aTi(d),$async$TR)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cKK(u,t))
case 1:return A.o(v,w)}})
return A.p($async$TR,w)},
bbx(){var x,w,v,u=this,t=u.r.a.a,s=A.cx(A.ap(t,",","."))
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
return}u.j(new B.cKJ(u,s,x,w))},
mx(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mx=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cKL(u))
t=u.c
t.toString
t=B.lZ(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.gamQ()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.au3(n?null:o.a,s,p,j,r,q,m),$async$mx)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cKM(u))
k=B.pD(l)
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
A.Y(t,!1).a0(!0)
case 1:return A.o(v,w)}})
return A.p($async$mx,w)},
n(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cG(d,C.y7,new B.cKR()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.by,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.w)
x=g.gamQ()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.eiB(),u=new A.an(u,A.J(u).i("an<1,2>")).gL(0),t=y.r;u.k();){s=u.d
v.push(new A.ay(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bH(w,x,!0,v,D.bXS,new B.cKS(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.w,A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aK(C.f2,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cjm,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbSg(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.ag,new A.bt(C.P,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.oT(g.Q,12),t=v.$ti,v=new A.aI(v,v.gG(0),t.i("aI<ai.E>")),r=y.O,t=t.i("ai.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.a9(q.e)+" g"
m=q.e
l=C.i.a9(m)
k=q.aqA(m).a
m=q.aqA(m).b
m=C.i.a9(k)===C.i.a9(m)?B.m3(k)+" kcal":B.m3(k)+"\u2013"+B.m3(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dPn(),A.a1(k).i("a9<1,k>")).E(0,", ")
w.push(A.aL(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cKT(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,M.QU,f))}x.push(new A.aD(f,180,A.by(w,f,f,f,f,f,!1,!1),f))
x.push(C.bN)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.G(new A.aA(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dJ(d,0,y.G),v=J.Q(w.a),w=w.b,t=new A.dz(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aG(A.c5())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gaax().a
m=i.gaax().b
n=C.i.a9(n)===C.i.a9(m)?B.m3(n)+" kcal":B.m3(n)+"\u2013"+B.m3(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eX(f,!1,f,D.aIA,f,!1,f,C.h.p(C.i.a9(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cKU(p,g),f,f,f,f,f,C.o,C.q,f,f)
l=p.b
k=a4.V(q)
k=k==null?f:k.f
k=(k==null?$.cD():k).e
k===$&&A.d()
x.push(new A.G(C.ag,A.ah(A.b([new A.e6(1,C.aI,n,f),new A.aD(90,f,m,f),A.aZ(f,f,f,C.cr,f,f,new A.e("meal-item-remove-"+l,r),new B.cKV(p,g),f,f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.v,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.w)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aD(200,f,A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cpU,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.b8("grams",g.r,"gram"),new A.b8("min",g.w,"en az kcal"),new A.b8("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aD(110,f,A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),o.b,f,f,f,f,f,2,new A.bR(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a5(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c1x,f,f,g.gbbw(),f,f))
x.push(A.hU(A.b([v,A.a4(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.c36,f,!1,f,f,f,C.A,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c1h,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f))
a1.push(A.at(A.by(x,f,f,f,f,f,!1,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.l(["x",B.b1M(a0.a,a0.b)],u,y.X)),D.ck9,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a5(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cKW(a4),f,f)
d=g.at
x=d?f:g.gTS()
a1.push(A.ah(A.b([a2,C.ab,A.aC(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cff,f,f,f,x,f,f)],a3),C.v,f,C.dn,C.e,0,f))
return A.wo(f,f,new A.bO(D.amv,new A.G(C.r,A.z(a1,C.B,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.c5r,C.fO,f,f,f)}}
B.amL.prototype={
B(){return new B.amM()}}
B.amM.prototype={
T(){this.a5()
if(this.d==null)this.hE()},
hE(){this.j(new B.cKY(this,new A.aB(Date.now(),0,!1)))},
pK(d){return this.bkC(d)},
bkC(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pK=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.dc(p,null,"meal-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pK)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.lZ(p).aRQ(d),$async$pK)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pD(q)
A.ae(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hE()
case 1:return A.o(v,w)}})
return A.p($async$pK,w)},
n(d){var x=A.x(d)
return new A.er(this.d,new B.cL2(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gBN(),null,y.P)}}
B.Sv.prototype={
B(){return new B.aSL()}}
B.aSL.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=B.lZ(x).aX7(w.a.c)}},
n(d){var x=A.x(d),w=A.bh(10),v=this.a.d
return A.q_(w,new A.aD(v,v*1.25,A.bV(new B.d12(this,x.ax),this.d,y.v),null),C.aD)}}
B.ah5.prototype={
B(){return new B.ah6()}}
B.ah6.prototype={
T(){this.a5()
if(this.d==null)this.hE()},
hE(){this.j(new B.bQI(this,new A.aB(Date.now(),0,!1)))},
n(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.cu(F.aY,D.bRY,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bQM(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.z(A.b([A.a4(C.x,A.b([r,A.lm(A.cA(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,x,t,t)],v),C.a9,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.w,new A.er(u.d,new B.bQN(u),t,u.gBN(),t,y.k)],v),C.B,t,C.d,C.e,0,C.f)}}
B.JU.prototype={
B(){var x=$.H()
return new B.ah4(new A.M(new A.aj("30",C.D,C.C),x),new A.M(C.y,x),new A.M(C.y,x))}}
B.ah4.prototype={
q(){var x=this,w=x.f,v=w.H$=$.H()
w.F$=0
w=x.r
w.H$=v
w.F$=0
w=x.w
w.H$=v
w.F$=0
x.O()},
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
break}u.j(new B.bQA(u))
t=u.c
t.toString
t=B.lZ(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.atV(A.cx(A.ap(p,",",".")),m,q,r,s,l),$async$mx)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bQB(u))
n=B.pD(o)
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
A.Y(s,!1).a0(!0)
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
for(t=B.ego(),t=new A.an(t,A.J(t).i("an<1,2>")).gL(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bH(w,x,!0,u,D.ciN,new B.bQE(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.egn(),q=new A.an(q,A.J(q).i("an<1,2>")).gL(0);q.k();){r=q.d
v.push(new A.ay(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bH(w,x,!0,v,D.bQf,new B.bQF(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.k,!1,o,!0,C.n,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c1j,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.k,!1,o,!0,C.n,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.cnN,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.z(A.b([u,x,w,v,A.Z(o,C.k,!1,o,!0,C.n,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c3E,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)],s),C.v,o,C.d,C.H,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a5(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bQG(d),o,o)
x=p.x?o:p.gTS()
w=A.j(d).e
w===$&&A.d()
return A.bG(A.b([v,A.aC(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.u,o,o,D.c8R,o,o,o,x,o,o)],s),new A.aD(420,o,t,o),o,D.bPB,!0,n)}}
B.ahY.prototype={
B(){return new B.ahZ(A.aM(y.N),D.aZX)},
Wu(d){return this.d.$1(d)}}
B.ahZ.prototype={
gaNk(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a5()
if(x.d==null&&x.gaNk())x.hE()},
hE(){return this.j(new B.c2k(this))},
BO(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$BO=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.avl(j),$async$BO)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c2l(u))
j=u.c
j.toString
p=B.lZ(j)
x=4
return A.h(p.nX("body",s,r),$async$BO)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c2m(u))
j=u.c
j.toString
n=B.pD(o)
A.ae(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aNK(u.x,u.y,u.z,j,m,q,new A.aB(n,0,!1)),$async$BO)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.Va(j),$async$BO)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c2n(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b5(k)
A.ae(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.l(["x",n.E(k," ")],y.N,y.X)))}else{j.toString
n=B.pD(l)
A.ae(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hE()
case 1:return A.o(v,w)}})
return A.p($async$BO,w)},
a5S(d){return this.bi5(d)},
bi5(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a5S=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.Q(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.lZ(t).aQi(p[1].a,p[0].a),$async$a5S)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c2h(s,u,p))}else{p=B.pD(q)
A.ae(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a5S,w)},
pK(d){return this.bkz(d)},
bkz(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pK=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.dc(p,null,"body-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pK)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.lZ(p).aRO(d),$async$pK)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pD(q)
A.ae(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c2i(u,d))
u.hE()
case 1:return A.o(v,w)}})
return A.p($async$pK,w)},
a5T(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.an(f,A.J(f).i("an<1,2>")).gL(0),w=y.r;x.k();){v=x.d
s.push(new A.ay(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aD(190,u,A.bH(t,g,!0,s,new A.e(d,y.O),new B.c2j(h,g),y.N),u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaNk()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fr(C.A,m,m,D.cmM,new B.c2y(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c2z(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fr(C.A,m,m,D.c1n,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.l(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c2A(n):m
t=A.j(d).e
t===$&&A.d()
return A.z(A.b([new A.bt(C.qQ,x,m,m),C.w,w,v,A.aC(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.u,m,m,D.bW6,m,m,m,u,m,m)],y.p),C.m,D.ckQ,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a5T("body-pose","Poz",B.eLw(),n.w,new B.c2B(n))
t=n.a5T("body-distance","Kamera mesafesi",B.eLQ(),n.x,new B.c2C(n))
s=n.a5T("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.eLR(),n.y,new B.c2D(n))
r=n.a5T("body-lighting",A.a("I\u015f\u0131k",m),B.eOR(),n.z,new B.c2E(n))
q=n.at
p=q?m:n.gbSh()
o=y.p
return A.z(A.b([new A.bt(C.qQ,x,m,new A.e("body-limits",y.O)),C.w,w,C.J,v,C.p,A.a4(C.x,A.b([u,t,s,r,A.cu(D.aGq,D.bYL,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a9_,m,8,12),C.G,new A.er(n.d,new B.c2F(n,k),m,n.gBN(),m,y.V)],o),C.B,m,C.d,C.e,0,C.f)}}
B.aqT.prototype={
B(){return new B.aqU()},
Wu(d){return this.d.$1(d)},
c3n(){return this.e.$0()}}
B.aqU.prototype={
gji(){var x=this.d
return x===$?this.d=this.a.c:x},
gamO(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.M(new A.aj(x,C.D,C.C),$.H())}return w},
gamP(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ah(x,1)
if(x==null)x=""
w=$.H()
v.f!==$&&A.az()
u=v.f=new A.M(new A.aj(x,C.D,C.C),w)}return u},
q(){var x=this.gamO(),w=$.H()
x.H$=w
x.F$=0
x=this.gamP()
x.H$=w
x.F$=0
this.O()},
mx(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mx=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gamO()
r=A.b4(C.b.t(s.a.a),null)
q=C.b.t(u.gamP().a.a)
p=A.cx(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ae(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gji().bXv(new B.di0(r),new B.di1(u,p))
x=3
return A.h(u.a.Wu(t),$async$mx)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
A.ae(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mx,w)},
OM(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$OM=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.dc(o,null,"wellness-delete-all-confirm",A.i(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$OM)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.lZ(o).aRM(),$async$OM)
case 4:q=e
if(u.c==null){x=1
break}p=B.pD(q)
o=u.c
o.toString
t=p==null
A.ae(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.c3n()
case 1:return A.o(v,w)}})
return A.p($async$OM,w)},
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
t.push(A.eu(f,new A.e("pref-allergen-"+p,r),o,new B.di8(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a4(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b4_[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.eu(f,new A.e("pref-diet-"+m,r),l,new B.di9(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a4(C.x,o,C.z,f,6,6)
o=g.gamO()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cop,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)
o=g.gji()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aD(320,f,l,f),C.G,A.fr(C.A,f,f,D.cqZ,new B.dia(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gji().e){d=g.gamP()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.aw,new A.aD(320,f,A.Z(f,C.k,!1,f,!0,C.n,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c_L,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f),f))}d=g.gji()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cS(C.A,f,D.clW,new B.dib(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gji()
v=g.gji().e?new B.dic(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cS(C.A,f,D.cdG,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gji()
v=A.b([],y.t)
for(s=y.S,r=A.bQ([30,90,180,365,g.gji().w],s),r=A.e4(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.ay(h,!0,A.c(A.a("{d} g\xfcn",A.l(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.ah(A.b([d,I.fj(f,!1,!1,v,D.c2x,new B.did(g),t.w,s)],u),C.v,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.aC(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cpi,f,f,f,g.gTS(),f,f))
o.push(C.bs)
o.push(C.bN)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.J)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.wV(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c7(D.aFt,D.c1H,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gbkH(),x))
return A.z(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","Ka(v)","JU(v)","A<C>(Ay)","A<~>(E)","A<~>({photo:Hv?})","A<~>(k)"])
B.dBt.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pD(x)},
$S:0}
B.dBx.prototype={
$1(d){var x=this.a
return x.j(new B.dBw(x,this.b))},
$S:2}
B.dBw.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dBy.prototype={
$0(){var x=this.a
x.j(new B.dBv(x))},
$S:0}
B.dBv.prototype={
$0(){var x=this.a
x.e=C.a8Y
x.d=D.JU;++x.w},
$S:0}
B.dBu.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dwd.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.avX(w.d.ar(-5184e8),w.d)
x=w.d
w.f=v.b_l(x,x.ar(864e8))},
$S:0}
B.dw6.prototype={
$1(d){return new B.Ka(this.a.gaBr(),null,this.b,null)},
$S:z+2}
B.dwb.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a5(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dw9(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bG(A.b([w,A.aC(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.u,u,u,D.cnV,u,u,u,new B.dwa(d),u,u)],y.p),new A.aD(520,u,x,u),u,u,!0,t)},
$S:40}
B.dw9.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dwa.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dwc.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.q_(A.bh(12),A.dXW(x.b,r,C.dA,!1,180,r,r),C.aD),C.w,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.G(C.bO,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.a9(w.c)
w=C.i.ah(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.l(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cq(A.z(u,C.m,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.Z)
x=A.j(d).e
x===$&&A.d()
x=A.a5(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dw7(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.bG(A.b([x,A.aC(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.u,r,r,D.bUn,r,r,r,new B.dw8(d),r,r)],v),u,r,D.clB,!1,q)},
$S:40}
B.dw7.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dw8.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dw5.prototype={
$1(d){return new B.JU(this.a.gaBr(),null)},
$S:z+3}
B.dwj.prototype={
$0(){var x=this.a
x.d=x.d.ar(-864e8)
x.hE()},
$S:0}
B.dwk.prototype={
$0(){var x=this.a
x.d=x.d.ar(864e8)
x.hE()},
$S:0}
B.dwl.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a6U(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaJ(u),s=this.a,r=y.p,q=A.b([new B.aMg(t,s.a.c.c,s.gbbR(),v)],r),p=e.b
if(C.c.a7(p,new B.dwf(s))){x=A.a1(p)
w=x.i("eS<1,k>")
C.c.v(q,A.b([C.w,new A.bt(N.iZ,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.l(["x",A.eb(new A.eS(new A.a6(p,new B.dwg(s),x.i("a6<1>")),new B.dwh(),w),w.i("ab.E")).E(0,", ")],y.N,y.X)),v,D.c6C)],r))}q.push(C.w)
q.push(new A.er(s.f,new B.dwi(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.J)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.l(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.aZK(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.z(q,C.B,v,C.d,C.e,0,C.f)},
$S:1930}
B.dwf.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:600}
B.dwg.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:600}
B.dwh.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1932}
B.dwi.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b5(e)
if(q.gab(e))q=C.a1
else{x=A.b([],y.p)
for(q=q.gL(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.aBD(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.c0(s)),2,"0")+":"+C.b.S(C.h.p(A.cC(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dwe(v,d,u),r,!1))}q=A.a4(C.x,x,C.z,r,6,6)}return q},
$S:1933}
B.dwe.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lZ(s).aRW(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pD(r)
A.ae(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hE()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.ckj.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.ah(A.b([A.aK(e,w.ax.b,x,x,18),C.ab,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.v,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.J,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aD(this.a,x,A.aS(new A.G(C.K,A.z(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.A,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1934}
B.ckk.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cKX.prototype={
$1(d){return this.a.TR("")},
$S:7}
B.cKK.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pD(x)},
$S:0}
B.cKJ.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.ew4(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bI(C.aG)},
$S:0}
B.cKL.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cKM.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cKR.prototype={
$2(d,e){return new A.B(d.a+e.gaax().a,d.b+e.gaax().b)},
$S:1935}
B.cKS.prototype={
$1(d){var x=this.a
return x.j(new B.cKQ(x,d))},
$S:4}
B.cKQ.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.gamQ():w},
$S:0}
B.cKT.prototype={
$0(){var x=this.a
return x.j(new B.cKP(x,this.b))},
$S:0}
B.cKP.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zp(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cKU.prototype={
$1(d){var x=A.cx(d)
if(x==null||x<=0)return
this.b.j(new B.cKO(this.a,x))},
$S:3}
B.cKO.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cKV.prototype={
$0(){var x=this.b
return x.j(new B.cKN(this.a,x))},
$S:0}
B.cKN.prototype={
$0(){return C.c.fe(this.b.z,this.a.b)},
$S:0}
B.cKW.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.cKY.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lZ(v).aVW(A.bb(A.ad(x),A.aa(x),A.al(x),0,0,0,0).ar(-5184e8),A.bb(A.ad(x),A.aa(x),A.al(x),0,0,0,0).ar(864e8))},
$S:0}
B.cL2.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bt(C.P,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.z(A.b([A.bd(e,new B.cL1(this.a,this.b,d),y.z)],y.p),C.B,null,C.d,C.e,0,C.f)
return x},
$S:1936}
B.cL1.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.awg,new B.Sv(l,72,q),q))
l=d.c
x=B.eiB().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a2E(x)+" "+B.eeT(x)+" \xb7 "+B.b1M(d.gc1L(),d.gc1K()),q,q,q,q,q,w.x,q,q,q),C.J],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.a9(u.c)
s=u.d
r=u.e
s=C.i.a9(s)===C.i.a9(r)?B.m3(s)+" kcal":B.m3(s)+"\u2013"+B.m3(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.at(A.z(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.aZ(q,q,q,H.ex,q,q,new A.e("meal-edit-"+p,o),new B.cL_(x,n,d),q,q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.aZ(q,q,q,E.dH,q,q,new A.e("meal-delete-"+p,o),new B.cL0(x,d),q,q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.G(C.ac,A.ah(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aw,q)},
$S:1937}
B.cL_.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bM(!0,new B.cKZ(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hE()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cKZ.prototype={
$1(d){var x=this.a
return new B.Ka(x.b,x,null,null)},
$S:z+2}
B.cL0.prototype={
$0(){return this.a.pK(this.b)},
$S:0}
B.d12.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.t_(u.a,v,C.i.a9(this.a.a.d*A.b9(d,C.dx,y.w).w.b),new B.d11(),C.dA,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.BW(v,w==null?x.k2:w,!0)
break A}x=C.j1
break A}return x},
$S:1938}
B.d11.prototype={
$3(d,e,f){return C.j1},
$S:121}
B.bQI.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.lZ(v).aNH(A.bb(A.ad(x),A.aa(x),A.al(x),0,0,0,0).ar(-11232e8),A.bb(A.ad(x),A.aa(x),A.al(x),0,0,0,0).ar(864e8))},
$S:0}
B.bQM.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bM(!0,new B.bQL(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hE()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bQL.prototype={
$1(d){return new B.JU(new A.aB(Date.now(),0,!1),null)},
$S:z+3}
B.bQN.prototype={
$2(d,e){var x
if(J.bm(e)){x=A.j(d).e
x===$&&A.d()
x=new A.bt(C.P,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.z(A.b([A.bd(e,new B.bQK(this.a,d),y.T)],y.p),C.v,null,C.d,C.e,0,C.f)
return x},
$S:1939}
B.bQK.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.ego().h(0,r)
r=q==null?r:q
q=d.d
x=B.egn().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.l(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a2E(r)+" "+B.eeT(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ah(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.l(["x",B.m3(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.l(["x",B.b1M(d.w,d.x)],x,w)))
r=A.c(C.c.E(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aS(A.aL(!1,u,u,u,!0,u,u,u,!0,u,u,D.aFS,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.aZ(u,u,u,E.dH,u,u,new A.e("activity-delete-"+t,s),new B.bQJ(this.a,x,d),u,u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aw,u)},
$S:1940}
B.bQJ.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.lZ(s).aRL(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pD(r)
A.ae(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hE()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bQA.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bQB.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bQE.prototype={
$1(d){var x=this.a
return x.j(new B.bQD(x,d))},
$S:4}
B.bQD.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bQF.prototype={
$1(d){var x=this.a
return x.j(new B.bQC(x,d))},
$S:4}
B.bQC.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bQG.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.c2k.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.lZ(w).aP3()},
$S:0}
B.c2l.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c2m.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c2n.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c2h.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a1(x).i("cL<1>")
x=A.a0(new A.cL(x,w),w.i("ai.E"))
v.r=x},
$S:0}
B.c2i.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c2j.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c2y.prototype={
$1(d){var x=this.a
return x.j(new B.c2x(x,d))},
$S:17}
B.c2x.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c2z.prototype={
$1(d){var x=this.a
return x.j(new B.c2w(x,d))},
$S:17}
B.c2w.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c2A.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.Wu(t.c.aQT(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hE()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c2B.prototype={
$1(d){var x=this.a
return x.j(new B.c2v(x,d))},
$S:3}
B.c2v.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c2C.prototype={
$1(d){var x=this.a
return x.j(new B.c2u(x,d))},
$S:3}
B.c2u.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c2D.prototype={
$1(d){var x=this.a
return x.j(new B.c2t(x,d))},
$S:3}
B.c2t.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c2E.prototype={
$1(d){var x=this.a
return x.j(new B.c2s(x,d))},
$S:3}
B.c2s.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c2F.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b5(a3)
if(a1.gab(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.bt(C.P,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.at(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.l(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c2p(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.ah(A.b([t,A.ej(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cox,s)],d),C.v,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gL(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.Sv(o.c,184,e),C.a0,A.c(B.a2E(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.l(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.l(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.l(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(l=o.w,k=l.length,j=0;j<l.length;l.length===k||(0,A.w)(l),++j)m.push(A.c("\u2022 "+l[j],e,e,e,e,e,p,e,e,e))
l=w.l(0,n)
k=a2.V(q)
k=k==null?e:k.f
k=(k==null?$.cD():k).e
k===$&&A.d()
k=A.c(A.i(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.V(q)
i=i==null?e:i.f
i=(i==null?$.cD():i).e
i===$&&A.d()
m.push(A.ah(A.b([new A.M9(l,new B.c2q(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a93,new A.e("body-select-"+n,t)),k,C.ht,A.aZ(e,e,e,E.dH,e,e,new A.e("body-delete-"+n,t),new B.c2r(x,o),e,e,e,e,A.i(i,"wellness.sil",e),e)],d),C.v,e,C.d,C.e,0,e))
r.push(new A.aD(200,e,new A.bC(e,e,e,e,C.A,new A.G(C.eu,A.z(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a4(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghc(),e,e,e,e,e,x.w,e,e,e),C.J,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.l(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.G(C.by,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.by,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.w)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.z(A.b([new B.Sv(g.c,160,e),A.c(B.a2E(g.b),e,e,e,e,e,e,e,e,e)],d),C.v,e,C.d,C.e,0,C.f))}x.push(A.a4(C.x,v,C.z,e,0,12))
x.push(C.w)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.aS(new A.G(C.K,A.z(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c2B,C.A,e)],d))}return A.z(a0,C.B,e,C.d,C.e,0,C.f)},
$S:1941}
B.c2p.prototype={
$0(){return this.a.a5S(this.b)},
$S:0}
B.c2q.prototype={
$1(d){var x=this.a
return x.j(new B.c2o(x,d,this.b))},
$S:17}
B.c2o.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c2r.prototype={
$0(){return this.a.pK(this.b)},
$S:0}
B.di0.prototype={
$0(){return this.a},
$S:1942}
B.di1.prototype={
$0(){return this.a.gji().e?this.b:null},
$S:524}
B.di8.prototype={
$1(d){var x=this.a
return x.j(new B.di7(x,d,this.b))},
$S:2}
B.di7.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gji()
if(r.b){x=A.a0(q.gji().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gji().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bWg(x)},
$S:0}
B.di9.prototype={
$1(d){var x=this.a
return x.j(new B.di6(x,d,this.b))},
$S:2}
B.di6.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gji()
if(r.b){x=A.a0(q.gji().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gji().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bWm(x)},
$S:0}
B.dia.prototype={
$1(d){var x=this.a
return x.j(new B.di5(x,d))},
$S:17}
B.di5.prototype={
$0(){var x=this.a,w=x.gji(),v=this.b===!0
return x.d=w.aQT(v,v&&null)},
$S:0}
B.dib.prototype={
$1(d){var x=this.a
return x.j(new B.di4(x,d))},
$S:2}
B.di4.prototype={
$0(){var x=this.a
return x.d=x.gji().aQO(this.b)},
$S:0}
B.dic.prototype={
$1(d){var x=this.a
return x.j(new B.di3(x,d))},
$S:2}
B.di3.prototype={
$0(){var x=this.a
return x.d=x.gji().bWi(this.b)},
$S:0}
B.did.prototype={
$1(d){var x=this.a
return x.j(new B.di2(x,d))},
$S:51}
B.di2.prototype={
$0(){var x=this.a
return x.d=x.gji().bWY(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.at8.prototype,"gakI","a48",4)
var u
w(u=B.asu.prototype,"gBN","hE",1)
x(u,"gbbR","Ze",5)
v(u,"gbby",0,0,null,["$1$photo","$0"],["zC","bbz"],6,0,0)
w(u,"gbE8","oj",0)
w(u,"gbb9","Zb",0)
x(u=B.amK.prototype,"gbSg","TR",7)
w(u,"gbbw","bbx",1)
w(u,"gTS","mx",0)
w(B.amM.prototype,"gBN","hE",1)
w(B.ah6.prototype,"gBN","hE",1)
w(B.ah4.prototype,"gTS","mx",0)
w(u=B.ahZ.prototype,"gBN","hE",1)
w(u,"gbSh","BO",0)
w(u=B.aqU.prototype,"gTS","mx",0)
w(u,"gbkH","OM",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.XY,B.zp])
w(B.Kn,A.iT)
x(A.D,[B.JN,B.ast,B.Ka,B.amL,B.Sv,B.ah5,B.JU,B.ahY,B.aqT])
x(A.F,[B.at8,B.asu,B.amK,B.amM,B.aSL,B.ah6,B.ah4,B.ahZ,B.aqU])
x(A.dn,[B.dBt,B.dBw,B.dBy,B.dBv,B.dBu,B.dwd,B.dw9,B.dwa,B.dw7,B.dw8,B.dwj,B.dwk,B.dwe,B.ckk,B.cKK,B.cKJ,B.cKL,B.cKM,B.cKQ,B.cKT,B.cKP,B.cKO,B.cKV,B.cKN,B.cKW,B.cKY,B.cL_,B.cL0,B.bQI,B.bQM,B.bQJ,B.bQA,B.bQB,B.bQD,B.bQC,B.bQG,B.c2k,B.c2l,B.c2m,B.c2n,B.c2h,B.c2i,B.c2x,B.c2w,B.c2A,B.c2v,B.c2u,B.c2t,B.c2s,B.c2p,B.c2o,B.c2r,B.di0,B.di1,B.di7,B.di6,B.di5,B.di4,B.di3,B.di2])
x(A.d2,[B.dBx,B.dw6,B.dwb,B.dwc,B.dw5,B.dwf,B.dwg,B.dwh,B.ckj,B.cKX,B.cKS,B.cKU,B.cL1,B.cKZ,B.d11,B.bQL,B.bQK,B.bQE,B.bQF,B.c2j,B.c2y,B.c2z,B.c2B,B.c2C,B.c2D,B.c2E,B.c2q,B.di8,B.di9,B.dia,B.dib,B.dic,B.did])
x(A.ei,[B.dwl,B.dwi,B.cKR,B.cL2,B.d12,B.bQN,B.c2F])
x(A.N,[B.aMg,B.aZK])})()
A.cV(b.typeUniverse,JSON.parse('{"ast":{"D":[],"r":[]},"Ka":{"D":[],"r":[]},"amL":{"D":[],"r":[]},"Sv":{"D":[],"r":[]},"ah5":{"D":[],"r":[]},"JU":{"D":[],"r":[]},"ahY":{"D":[],"r":[]},"aqT":{"D":[],"r":[]},"JN":{"D":[],"r":[]},"at8":{"F":["JN"]},"asu":{"F":["ast"]},"aMg":{"N":[],"r":[]},"aZK":{"N":[],"r":[]},"amK":{"F":["Ka"]},"amM":{"F":["amL"]},"aSL":{"F":["Sv"]},"ah6":{"F":["ah5"]},"ah4":{"F":["JU"]},"ahZ":{"F":["ahY"]},"aqU":{"F":["aqT"]}}'))
var y=(function rtii(){var x=A.T
return{T:x("pO"),f:x("jH"),r:x("ay<k>"),c:x("ay<E>"),W:x("y<wb>"),I:x("y<ay<k>>"),t:x("y<ay<E>>"),n:x("y<zp>"),s:x("y<k>"),p:x("y<r>"),G:x("zp"),z:x("t9"),w:x("hp"),K:x("R"),k:x("er<u<pO>>"),V:x("er<u<wb>>"),P:x("er<u<t9>>"),l:x("er<u<Ax>>"),m:x("er<ED>"),v:x("V<k>"),N:x("k"),O:x("e<k>"),o:x("agO"),y:x("C"),A:x("@"),S:x("E"),X:x("R?"),E:x("XY?"),U:x("+(lY,k,XY)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.amv=new A.aT(0,1/0,0,820)
D.awg=new A.aA(0,0,12,0)
D.aC4=new A.U(61818,"MaterialIcons",!1)
D.E7=new A.U(63165,"MaterialIcons",!1)
D.aDV=new A.U(983193,"MaterialIcons",!1)
D.aEI=new A.U(984725,"MaterialIcons",!1)
D.aBG=new A.U(61352,"MaterialIcons",!1)
D.aFt=new A.aH(D.aBG,null,null,null,null)
D.aDm=new A.U(63160,"MaterialIcons",!1)
D.aFB=new A.aH(D.aDm,null,null,null,null)
D.aFS=new A.aH(D.E7,null,null,null,null)
D.aEo=new A.U(983659,"MaterialIcons",!1)
D.aGq=new A.aH(D.aEo,null,null,null,null)
D.aIA=new A.bR(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aMN=x([200,500],A.T("y<E>"))
D.aCN=new A.U(62541,"MaterialIcons",!1)
D.JU=new B.Kn("Bug\xfcn",D.aCN,0,"today")
D.cxd=new B.Kn("\xd6\u011f\xfcnler",C.hX,1,"meals")
D.cxb=new B.Kn("Hareket",D.E7,2,"activity")
D.cxa=new B.Kn("V\xfccut foto\u011fraflar\u0131",C.DT,3,"body")
D.cxc=new B.Kn("Ayarlar",C.wE,4,"settings")
D.aWy=x([D.JU,D.cxd,D.cxb,D.cxa,D.cxc],A.T("y<Kn>"))
D.aZX=x([],y.W)
D.aZY=x([],A.T("y<GT>"))
D.b4_=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bPB=new A.e("activity-editor",y.O)
D.bQf=new A.e("act-intensity",y.O)
D.bRY=new A.e("activity-add",y.O)
D.bS7=new A.e("wellness-add-activity",y.O)
D.bUn=new A.e("meal-photo-continue",y.O)
D.bW6=new A.e("body-consent-save",y.O)
D.bXS=new A.e("meal-type",y.O)
D.bYL=new A.e("body-upload",y.O)
D.bZp=new A.e("wellness-prev-day",y.O)
D.c_L=new A.e("pref-weight",y.O)
D.c0n=new A.e("wellness-error",y.O)
D.c1h=new A.e("meal-note",y.O)
D.c1j=new A.e("act-duration",y.O)
D.c1n=new A.e("body-consent",y.O)
D.c1x=new A.e("meal-manual-add",y.O)
D.c1H=new A.e("wellness-delete-all",y.O)
D.c2x=new A.e("pref-retention",y.O)
D.c2B=new A.e("body-compare-result",y.O)
D.c2F=new A.e("wellness-day",y.O)
D.c36=new A.e("meal-manual",y.O)
D.c3E=new A.e("act-steps",y.O)
D.c5r=new A.e("meal-editor",y.O)
D.c6C=new A.e("wellness-allergen-warnings",y.O)
D.c7J=new A.e("wellness-view",y.O)
D.c7K=new A.e("wellness-week",y.O)
D.c8R=new A.e("act-save",y.O)
D.ca2=new A.e("wellness-add-meal",y.O)
D.cby=new A.e("wellness-photo-meal",y.O)
D.cdG=new A.e("pref-body-consent",y.O)
D.cff=new A.e("meal-save",y.O)
D.ciN=new A.e("act-kind",y.O)
D.cjm=new A.e("meal-food-search",y.O)
D.ck9=new A.e("meal-preview",y.O)
D.ckQ=new A.e("body-gate",y.O)
D.clB=new A.e("meal-photo-result",y.O)
D.clW=new A.e("pref-photo-consent",y.O)
D.cmM=new A.e("body-adult",y.O)
D.cnN=new A.e("act-distance",y.O)
D.cnV=new A.e("photo-consent-grant",y.O)
D.cop=new A.e("pref-water",y.O)
D.cox=new A.e("body-compare",y.O)
D.cpi=new A.e("pref-save",y.O)
D.cpU=new A.e("meal-manual-name",y.O)
D.cqZ=new A.e("pref-adult",y.O)
D.cte=new A.e("wellness-next-day",y.O)
D.ctR=new B.ah5(null)})()};
(a=>{a["kE7aOxlQcxmJYCm2K6n8gSzL/XI="]=a.current})($__dart_deferred_initializers__);