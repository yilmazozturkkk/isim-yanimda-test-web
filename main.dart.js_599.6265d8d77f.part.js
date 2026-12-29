((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,F,E,H,I,K,L,M,N,O,B={
eAR(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=e*a0
if(f===0||d.length<f*4)return new B.Yn(a2,a1,0,0,0)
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
return new B.Yn(a2,a1,s,Math.sqrt(r/f),Math.sqrt(Math.max(0,g)))},
Pa(d){return B.eAS(d)},
eAS(d){var x=0,w=A.q(y.E),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Pa=A.m(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=8
return A.h(B.elF(d,null),$async$Pa)
case 8:x=7
return A.h(f.iR(),$async$Pa)
case 7:s=f
r=s.b.c
q=s.b.d
s.b.q()
p=Math.min(256,A.pQ(r))
x=10
return A.h(B.elF(d,p),$async$Pa)
case 10:x=9
return A.h(f.iR(),$async$Pa)
case 9:o=f
x=11
return A.h(o.b.qB(C.F2),$async$Pa)
case 11:n=f
m=o.b.c
l=o.b.d
o.b.q()
if(n==null){v=null
x=1
break}k=B.eAR(J.uj(C.cK.gcZ(n)),m,l,q,r)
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
return A.p($async$Pa,w)},
Yn:function Yn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
em5(){var x=null,w=y.N
return A.l(["breakfast",A.a("Kahvalt\u0131",x),"lunch",A.a("\xd6\u011fle",x),"dinner",A.a("Ak\u015fam",x),"snack",A.a("Ara \xf6\u011f\xfcn",x)],w,w)},
ejV(){var x=null,w=y.N
return A.l(["walk",A.a("Y\xfcr\xfcy\xfc\u015f",x),"run",A.a("Ko\u015fu",x),"bike",A.a("Bisiklet",x),"swim",A.a("Y\xfczme",x),"daily",A.a("G\xfcnl\xfck hareket",x),"other",A.a("Di\u011fer",x)],w,w)},
ejU(){var x=y.N
return A.l(["light",A.a("Hafif",null),"moderate",A.a("Orta",null),"vigorous",A.a("Yo\u011fun",null)],x,x)},
ePb(){var x=y.N
return A.l(["front",A.a("\xd6nden",null),"side",A.a("Yandan",null),"back",A.a("Arkadan",null)],x,x)},
ePv(){var x=y.N
return A.l(["near",A.a("Yak\u0131n",null),"medium",A.a("Orta",null),"far",A.a("Uzak",null)],x,x)},
ePw(){var x=y.N
return A.l(["head",A.a("Ba\u015f hizas\u0131",null),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",null),"waist",A.a("Bel hizas\u0131",null)],x,x)},
eSA(){var x=y.N
return A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",null),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",null),"mixed",A.a("Kar\u0131\u015f\u0131k",null)],x,x)},
ma(d){var x,w,v,u=C.h.p(C.i.aa(d)),t=new A.dY("")
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&C.h.a6(x-w,3)===0&&u[w-1]!=="-")v=t.a=v+"."
v+=u[w]
t.a=v}return t.p(0)},
b2M(d,e){return C.i.aa(d)===C.i.aa(e)?B.ma(d)+" kcal":B.ma(d)+"\u2013"+B.ma(e)+" kcal"},
ezE(d,e,f,g){return new B.zy(null,null,null,g,d,f,e)},
zy:function zy(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
pJ(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.ar){x=A.a("Beslenme b\xf6l\xfcm\xfc hen\xfcz etkin de\u011fil.",null)
break A}if(d instanceof A.b_){x=A.a("Giri\u015f yapman\u0131z gerekiyor.",null)
break A}if(d instanceof A.a2){w=d.a
x=w
break A}}return x},
a34(d){var x=null
return""+A.ak(d)+" "+[A.a("Oca",x),A.a("\u015eub",x),A.a("Mar",x),A.a("Nis",x),A.a("May",x),A.a("Haz",x),A.a("Tem",x),A.a("A\u011fu",x),A.a("Eyl",x),A.a("Eki",x),A.a("Kas",x),A.a("Ara",x)][A.ab(d)-1]},
eip(d){return C.b.S(C.h.p(A.c_(d)),2,"0")+":"+C.b.S(C.h.p(A.cD(d)),2,"0")},
awa(d){var x=0,w=A.q(y.U),v,u,t,s,r
var $async$awa=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(A.FO("image/png,image/jpeg,image/webp"),$async$awa)
case 3:r=f
if(r==null||d.e==null){v=null
x=1
break}u=r.b
if(!O.Ih.l(0,u)){u=A.j(d).e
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
return A.h(B.Pa(t),$async$awa)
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
return A.p($async$awa,w)},
eFR(){return new B.K6(null)},
KG:function KG(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
K6:function K6(d){this.a=d},
atX:function atX(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
dEG:function dEG(d,e){this.a=d
this.b=e},
dEK:function dEK(d,e){this.a=d
this.b=e},
dEJ:function dEJ(d,e){this.a=d
this.b=e},
dEL:function dEL(d){this.a=d},
dEI:function dEI(d){this.a=d},
dEH:function dEH(d,e){this.a=d
this.b=e},
atg:function atg(d,e,f){this.c=d
this.d=e
this.a=f},
ath:function ath(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
dzo:function dzo(d,e){this.a=d
this.b=e},
dzh:function dzh(d,e){this.a=d
this.b=e},
dzm:function dzm(){},
dzk:function dzk(d){this.a=d},
dzl:function dzl(d){this.a=d},
dzn:function dzn(d,e){this.a=d
this.b=e},
dzi:function dzi(d){this.a=d},
dzj:function dzj(d){this.a=d},
dzg:function dzg(d){this.a=d},
dzu:function dzu(d){this.a=d},
dzv:function dzv(d){this.a=d},
dzw:function dzw(d,e){this.a=d
this.b=e},
dzq:function dzq(d){this.a=d},
dzr:function dzr(d){this.a=d},
dzs:function dzs(){},
dzt:function dzt(d){this.a=d},
dzp:function dzp(d,e,f){this.a=d
this.b=e
this.c=f},
aN7:function aN7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cmJ:function cmJ(d,e){this.a=d
this.b=e},
cmK:function cmK(d,e){this.a=d
this.b=e},
b_L:function b_L(d,e){this.c=d
this.a=e},
Kt:function Kt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
anw:function anw(d,e,f,g,h,i,j,k){var _=this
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
cNs:function cNs(d){this.a=d},
cNf:function cNf(d,e){this.a=d
this.b=e},
cNe:function cNe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cNg:function cNg(d){this.a=d},
cNh:function cNh(d){this.a=d},
cNm:function cNm(){},
cNn:function cNn(d){this.a=d},
cNl:function cNl(d,e){this.a=d
this.b=e},
cNo:function cNo(d,e){this.a=d
this.b=e},
cNk:function cNk(d,e){this.a=d
this.b=e},
cNp:function cNp(d,e){this.a=d
this.b=e},
cNj:function cNj(d,e){this.a=d
this.b=e},
cNq:function cNq(d,e){this.a=d
this.b=e},
cNi:function cNi(d,e){this.a=d
this.b=e},
cNr:function cNr(d){this.a=d},
anx:function anx(d){this.a=d},
any:function any(){this.c=this.a=this.d=null},
cNt:function cNt(d,e){this.a=d
this.b=e},
cNy:function cNy(d,e){this.a=d
this.b=e},
cNx:function cNx(d,e,f){this.a=d
this.b=e
this.c=f},
cNv:function cNv(d,e,f){this.a=d
this.b=e
this.c=f},
cNu:function cNu(d){this.a=d},
cNw:function cNw(d,e){this.a=d
this.b=e},
SV:function SV(d,e,f){this.c=d
this.d=e
this.a=f},
aTG:function aTG(){this.c=this.a=this.d=null},
d3R:function d3R(d,e){this.a=d
this.b=e},
d3Q:function d3Q(){},
ahM:function ahM(d){this.a=d},
ahN:function ahN(){this.c=this.a=this.d=null},
bSs:function bSs(d,e){this.a=d
this.b=e},
bSw:function bSw(d,e){this.a=d
this.b=e},
bSv:function bSv(){},
bSx:function bSx(d){this.a=d},
bSu:function bSu(d,e){this.a=d
this.b=e},
bSt:function bSt(d,e,f){this.a=d
this.b=e
this.c=f},
Kd:function Kd(d,e){this.c=d
this.a=e},
ahL:function ahL(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bSk:function bSk(d){this.a=d},
bSl:function bSl(d){this.a=d},
bSo:function bSo(d){this.a=d},
bSn:function bSn(d,e){this.a=d
this.b=e},
bSp:function bSp(d){this.a=d},
bSm:function bSm(d,e){this.a=d
this.b=e},
bSq:function bSq(d){this.a=d},
aiE:function aiE(d,e,f){this.c=d
this.d=e
this.a=f},
aiF:function aiF(d,e){var _=this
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
c4d:function c4d(d){this.a=d},
c4e:function c4e(d){this.a=d},
c4f:function c4f(d){this.a=d},
c4g:function c4g(d){this.a=d},
c4a:function c4a(d,e,f){this.a=d
this.b=e
this.c=f},
c4b:function c4b(d,e){this.a=d
this.b=e},
c4c:function c4c(d,e){this.a=d
this.b=e},
c4r:function c4r(d){this.a=d},
c4q:function c4q(d,e){this.a=d
this.b=e},
c4s:function c4s(d){this.a=d},
c4p:function c4p(d,e){this.a=d
this.b=e},
c4t:function c4t(d){this.a=d},
c4u:function c4u(d){this.a=d},
c4o:function c4o(d,e){this.a=d
this.b=e},
c4v:function c4v(d){this.a=d},
c4n:function c4n(d,e){this.a=d
this.b=e},
c4w:function c4w(d){this.a=d},
c4m:function c4m(d,e){this.a=d
this.b=e},
c4x:function c4x(d){this.a=d},
c4l:function c4l(d,e){this.a=d
this.b=e},
c4y:function c4y(d,e){this.a=d
this.b=e},
c4i:function c4i(d,e){this.a=d
this.b=e},
c4j:function c4j(d,e){this.a=d
this.b=e},
c4h:function c4h(d,e,f){this.a=d
this.b=e
this.c=f},
c4k:function c4k(d,e){this.a=d
this.b=e},
arF:function arF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
arG:function arG(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
dl3:function dl3(d){this.a=d},
dl4:function dl4(d,e){this.a=d
this.b=e},
dlb:function dlb(d,e){this.a=d
this.b=e},
dla:function dla(d,e,f){this.a=d
this.b=e
this.c=f},
dlc:function dlc(d,e){this.a=d
this.b=e},
dl9:function dl9(d,e,f){this.a=d
this.b=e
this.c=f},
dld:function dld(d){this.a=d},
dl8:function dl8(d,e){this.a=d
this.b=e},
dle:function dle(d){this.a=d},
dl7:function dl7(d,e){this.a=d
this.b=e},
dlf:function dlf(d){this.a=d},
dl6:function dl6(d,e){this.a=d
this.b=e},
dlg:function dlg(d){this.a=d},
dl5:function dl5(d,e){this.a=d
this.b=e},
elF(d,e){return A.FL(d,!0,null,e)},
m4(d){var x=d.U(y.o)
x=x==null?null:x.f
return x==null?C.aqO:x}},D
J=c[1]
A=c[0]
C=c[2]
G=c[116]
F=c[162]
E=c[145]
H=c[183]
I=c[125]
K=c[193]
L=c[169]
M=c[285]
N=c[153]
O=c[217]
B=a.updateHolder(c[14],B)
D=c[284]
B.Yn.prototype={
aM(){var x=this
return A.l(["width",x.a,"height",x.b,"brightness",A.FK(C.i.ag(x.c,1)),"contrast",A.FK(C.i.ag(x.d,1)),"sharpness",A.FK(C.i.ag(x.e,1))],y.N,y.K)}}
B.zy.prototype={
aM(){var x=this,w=x.b,v=y.N,u=y.A,t=x.e
return w!=null?A.l(["food_id",w,"grams",t,"source","food_db"],v,u):A.l(["name",x.d,"grams",t,"kcal_min",x.f,"kcal_max",x.r,"source","manual"],v,u)},
gaba(){var x,w,v=this,u=v.a
if(u!=null)return u.ark(v.e)
x=v.c
if(x!=null){u=x.a
w=v.e
return new A.B(u*w,x.b*w)}u=v.f
if(u==null)u=0
w=v.r
return new A.B(u,w==null?0:w)}}
B.KG.prototype={
N(){return"_Tab."+this.b}}
B.K6.prototype={
B(){return new B.atX(D.K7)}}
B.atX.prototype={
T(){var x=this
x.a5()
if(x.e==null&&x.f==null)x.QK()},
QK(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$QK=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=B.m4(o)
x=3
return A.h(t.aYe(),$async$QK)
case 3:s=e
if(u.c==null){x=1
break}u.j(new B.dEG(u,s))
x=!u.r&&s instanceof A.I?4:5
break
case 4:u.r=!0
x=6
return A.h(t.aYz(),$async$QK)
case 6:r=e
o=u.c
if(o==null){x=1
break}if(r instanceof A.I){q=r.a
p=q>0}else{q=null
p=!1}if(p)A.ae(o,A.a("Saklama s\xfcresi dolan {value} foto\u011fraf silindi.",A.l(["value",q],y.N,y.X)))
case 5:case 1:return A.o(v,w)}})
return A.p($async$QK,w)},
m(d){var x,w,v=this,u=null,t=A.x(d),s=v.e,r=y.O,q=A.a("De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",u),p=v.d,o=y.p,n=A.b([],o)
for(x=0;x<5;++x){w=D.aXo[x]
n.push(A.cO(A.aK(w.d,u,u,u,18),new A.e("wellness-tab-"+w.b,r),A.c(A.a(w.c,u),u,u,u,u,u,u,u,u,u),u,new B.dEK(v,w),v.d===w,!1,u))}q=A.b([new A.br(K.wq,q,u,new A.e("wellness-limits",r)),C.v,new A.uN(n,p.a,C.B,8,u),C.G],o)
p=v.f
if(p!=null)q.push(new A.br(C.P,p,u,D.c1G))
else if(s==null){r=A.j(d).e
r===$&&A.d()
q.push(A.c(A.i(r,"wellness.yukleniyor",u),u,u,u,u,u,t.ok.z,u,u,u))}else{p=v.d
o=v.w
switch(p.a){case 0:n=new B.atg(s,v.galu(),u)
break
case 1:n=new B.anx(u)
break
case 2:n=D.cvA
break
case 3:n=new B.aiE(s,v.galu(),u)
break
case 4:n=new B.arF(s,v.galu(),new B.dEL(v),u)
break
default:n=u}q.push(new A.eM(n,new A.e("wellness-"+p.b+"-"+o,r)))}return A.y(q,C.A,D.c99,C.d,C.e,0,C.f)},
a4K(d){return this.bN9(d)},
bN9(d){var x=0,w=A.q(y.y),v,u=this,t,s,r
var $async$a4K=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m4(r).auT(d),$async$a4K)
case 3:t=f
if(u.c==null){v=!1
x=1
break}s=B.pJ(t)
if(s!=null){r=u.c
r.toString
A.ae(r,s)
v=!1
x=1
break}u.j(new B.dEH(u,d))
v=!0
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a4K,w)}}
B.atg.prototype={
B(){var x=new A.aA(Date.now(),0,!1)
return new B.ath(A.ba(A.ad(x),A.ab(x),A.ak(x),0,0,0,0))},
WV(d){return this.d.$1(d)}}
B.ath.prototype={
T(){this.a5()
if(this.e==null)this.hH()},
hH(){var x=this.c
x.toString
this.j(new B.dzo(this,B.m4(x)))},
gaCg(){var x=new A.aA(Date.now(),0,!1),w=this.d,v=new A.aA(Date.now(),0,!1)
if(w.A(0,A.ba(A.ad(v),A.ab(v),A.ak(v),0,0,0,0)))w=x
else{w=this.d
w=A.ba(A.ad(w),A.ab(w),A.ak(w),12,0,0,0)}return w},
ZG(d){return this.bcO(d)},
bcO(d){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$ZG=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.h(B.m4(r).aOP(d),$async$ZG)
case 3:t=f
r=u.c
if(r==null){x=1
break}s=B.pJ(t)
A.ae(r,s==null?""+d+" ml su eklendi.":s)
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$ZG,w)},
zN(d){return this.bcw(d)},
bcv(){return this.zN(null)},
bcw(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$zN=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=B.m4(t)
t=v.c
t.toString
x=5
return A.h(A.bK(!0,new B.dzh(v,d),t,y.y),$async$zN)
case 5:x=f===!0?2:4
break
case 2:if(v.c!=null)v.hH()
x=3
break
case 4:x=d!=null?6:7
break
case 6:x=8
return A.h(u.VA(d.e),$async$zN)
case 8:case 7:case 3:return A.o(null,w)}})
return A.p($async$zN,w)},
os(){return this.bFz()},
bFz(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$os=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j={}
i=u.a.c
x=!i.f?3:4
break
case 3:t=u.c
t.toString
x=5
return A.h(A.eG(null,null,!0,null,new B.dzm(),t,null,!0,!0,y.y),$async$os)
case 5:if(e!==!0||u.c==null){x=1
break}i=i.aRH(!0)
x=6
return A.h(u.a.WV(i),$async$os)
case 6:if(!e||u.c==null){x=1
break}case 4:t=u.c
t.toString
x=7
return A.h(B.awa(t),$async$os)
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
o=B.m4(t)
x=8
return A.h(o.o4("meal",r,q),$async$os)
case 8:n=e
t=u.c
if(t==null){x=1
break}if(!(n instanceof A.I)){j=B.pJ(n)
A.ae(t,j==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):j)
x=1
break}t=n.a
x=9
return A.h(o.aYR(t,p),$async$os)
case 9:m=e
l=!(m instanceof A.I)
x=l?10:11
break
case 10:x=12
return A.h(o.VA(t),$async$os)
case 12:case 11:t=u.c
if(t==null){x=1
break}if(l){j=B.pJ(m)
A.ae(t,j==null?A.a("Foto\u011fraf kaydedilemedi.",null):j)
x=1
break}k=m.a
x=16
return A.h(A.eG(null,null,!0,null,new B.dzn(j,k),t,null,!0,!0,y.y),$async$os)
case 16:x=e===!0&&u.c!=null?13:15
break
case 13:x=17
return A.h(u.zN(k),$async$os)
case 17:x=14
break
case 15:x=18
return A.h(o.VA(k.e),$async$os)
case 18:j=u.c
if(j!=null){t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.o(v,w)}})
return A.p($async$os,w)},
ZE(){var x=0,w=A.q(y.H),v=this,u
var $async$ZE=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.h(A.bK(!0,new B.dzg(v),u,y.y),$async$ZE)
case 2:if(e===!0&&v.c!=null)v.hH()
return A.o(null,w)}})
return A.p($async$ZE,w)},
m(d){var x,w,v,u,t,s,r=this,q=null,p=A.x(d),o=A.j(d).e
o===$&&A.d()
o=A.aZ(q,q,L.r7,q,q,D.c_G,new B.dzu(r),q,q,q,A.i(o,"wellness.oncekiGun",q),q)
x=r.d
w=new A.aA(Date.now(),0,!1)
w=x.A(0,A.ba(A.ad(w),A.ab(w),A.ak(w),0,0,0,0))
x=r.d
x=w?A.a("Bug\xfcn \xb7 {x}",A.l(["x",B.a34(x)],y.N,y.X)):B.a34(x)
x=A.c(x,D.c40,q,q,q,q,p.ok.w,q,q,q)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"wellness.sonrakiGun",q)
v=r.d
u=new A.aA(Date.now(),0,!1)
t=y.p
w=A.af(A.b([o,new A.eL(1,C.b5,x,q),A.aZ(q,q,C.cu,q,q,D.cuY,v.A(0,A.ba(A.ad(u),A.ab(u),A.ak(u),0,0,0,0))?q:new B.dzv(r),q,q,q,w,q)],t),C.w,q,C.d,C.e,0,q)
x=A.j(d).e
x===$&&A.d()
x=A.cu(F.aY,D.cbv,A.c(A.i(x,"wellness.ogunEkle",q),q,q,q,q,q,q,q,q,q),r.gbcu(),q)
o=A.j(d).e
o===$&&A.d()
o=A.c9(C.wT,D.cd1,A.c(A.i(o,"wellness.fotograflaOgun",q),q,q,q,q,q,q,q,q,q),r.gbFy(),q)
s=A.j(d).e
s===$&&A.d()
return A.y(A.b([w,C.p,A.a4(C.x,A.b([x,o,A.c9(D.aGo,D.bTn,A.c(A.i(s,"wellness.hareketEkle",q),q,q,q,q,q,q,q,q,q),r.gbc4(),q)],t),C.z,q,8,8),C.G,new A.ex(r.e,new B.dzw(r,p),A.a("\xd6zet haz\u0131rlan\u0131yor\u2026",q),r.gBX(),q,y.m)],t),C.A,q,C.d,C.e,0,C.f)}}
B.aN7.prototype={
m(d){var x,w,v,u,t,s,r=null,q="Kay\u0131t yok",p=A.x(d),o=new B.cmJ(A.b9(d,C.b4,y.w).w.a.a<600?1/0:260,p),n=A.a("Enerji (yakla\u015f\u0131k)",r),m=this.c,l=m.b,k=l===0,j=k?A.a(q,r):B.b2M(m.c,m.d)
n=o.$5("energy",D.aCU,n,j,k?A.a("\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.",r):A.a("{meals} \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir",A.l(["meals",l],y.N,y.X)))
l=A.a("Besin \xf6\u011feleri",r)
j=C.i.aa(m.e)
x=C.i.aa(m.f)
w=C.i.aa(m.r)
v=C.i.aa(m.w)
k=m.x?A.a(" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok",r):""
k=o.$5("macros",D.aEK,l,"P "+j+" g \xb7 K "+x+" g \xb7 Y "+w+" g","Lif "+v+" g"+k)
v=B.ma(m.z)
l=this.d
l=l==null?A.a("Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.",r):A.a("Kendi belirledi\u011finiz: {x} ml",A.l(["x",B.ma(l)],y.N,y.X))
j=y.p
x=A.b([],j)
for(w=y.O,u=0;u<2;++u){t=D.aNC[u]
s=""+t
x.push(A.jJ(r,new A.e("water-"+s,w),A.c("+"+s+" ml",r,r,r,r,r,r,r,r,r),new B.cmK(this,t),r,r))}l=o.$6$action("water",D.aFw,"Su",v+" ml",l,new A.G(C.ae,A.a4(C.x,x,C.z,r,0,6),r))
x=m.Q
w=x===0
x=w?A.a(q,r):""+x+" dk"
if(w)w=A.a("Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket.",r)
else{w=B.b2M(m.as,m.at)
v=m.ax
w=A.a("{x} yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir){x2}",A.l(["x",w,"x2",v>0?A.a(" \xb7 {x} ad\u0131m",A.l(["x",B.ma(v)],y.N,y.X)):""],y.N,y.X))}return A.a4(C.x,A.b([n,k,l,o.$5("activity",D.Es,"Hareket",x,w),o.$5("variety",C.Q2,A.a("\xc7e\u015fitlilik",r),A.a("{variety} farkl\u0131 besin",A.l(["variety",m.y],y.N,y.X)),A.a("Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.",r))],j),C.z,r,12,12)}}
B.b_L.prototype={
m(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=A.b([],y.p)
for(x=this.c,w=A.a1(x).i("cN<1>"),x=new A.cN(x,w),x=new A.aG(x,x.gH(0),w.i("aG<ai.E>")),v=y.N,u=y.X,t=y.s,s=l.ok.Q,w=w.i("ai.E");x.k();){r=x.d
if(r==null)r=w.a(r)
q=A.c(B.a34(r.a),m,m,m,m,m,m,m,m,m)
p=r.b
if(p===0)p=A.a("\xf6\u011f\xfcn yok",m)
else{o=r.c
n=r.d
p=A.a("{meals} \xf6\u011f\xfcn \xb7 {x}",A.l(["meals",p,"x",C.i.aa(o)===C.i.aa(n)?B.ma(o)+" kcal":B.ma(o)+"\u2013"+B.ma(n)+" kcal"],v,u))}k.push(A.aL(!1,m,!0,m,!0,m,m,m,!0,m,m,m,m,m,m,m,m,!1,m,m,m,m,m,A.c(C.c.E(A.b([p,A.a("{x} ml su",A.l(["x",B.ma(r.z)],v,u)),A.a("{activityMin} dk hareket",A.l(["activityMin",r.Q],v,u))],t)," \xb7 "),m,m,m,m,m,s,m,m,m),m,q,m,m,m))}return A.aS(A.y(k,C.w,m,C.d,C.e,0,C.f),m,m,m,D.c9a,C.B,m)}}
B.Kt.prototype={
B(){var x=$.H()
return new B.anw(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),A.b([],y.n),D.b_P)}}
B.anw.prototype={
ganA(){var x,w,v=this.y
if(v===$){x=this.a
w=x.d
v=w==null?null:w.c
if(v==null){x=x.c
if(A.c_(x)<11)v="breakfast"
else{if(A.c_(x)<16)x="lunch"
else x=A.c_(x)<22?"dinner":"snack"
v=x}}v=this.y=v}return v},
ac(){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
n.am()
x=n.a.d
if(x!=null){w=x.d
if(w==null)w=""
n.e.sbl(w)
for(w=x.f,v=w.length,u=n.z,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
r=s.a
q=r!=null&&s.z!=="manual"
p=s.b
o=s.c
if(q)r=new B.zy(m,r,o<=0?C.yk:new A.B(s.d/o,s.e/o),p,o,m,m)
else r=new B.zy(m,m,m,p,o,s.d,s.e)
u.push(r)}}$.aQ.id$.push(new B.cNs(n))},
q(){var x,w,v,u,t=this
for(x=[t.d,t.e,t.f,t.r,t.w,t.x],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.H()
u.F$=0}t.P()},
Ud(d){return this.bpa(d)},
bpa(d){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$Ud=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.h(B.m4(s).aUc(d),$async$Ud)
case 3:t=f
if(u.c==null){x=1
break}u.j(new B.cNf(u,t))
case 1:return A.o(v,w)}})
return A.p($async$Ud,w)},
bct(){var x,w,v,u=this,t=u.r.a.a,s=A.cA(A.ap(t,",","."))
t=u.w.a.a
x=A.cA(A.ap(t,",","."))
t=u.x.a.a
w=A.cA(A.ap(t,",","."))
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
return}u.j(new B.cNe(u,s,x,w))},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.z
if(j.length===0){j=u.c
j.toString
t=A.j(j).e
t===$&&A.d()
A.ae(j,A.i(t,"wellness.oguneEnAzBir",null))
x=1
break}u.j(new B.cNg(u))
t=u.c
t.toString
t=B.m4(t)
s=u.a
r=s.d
q=r==null
p=q?null:r.a
r=q?null:r.b
s=r==null?s.c:r
r=u.ganA()
q=C.b.t(u.e.a.a)
if(q.length===0)q=null
o=u.a.e
n=o==null
m=n?null:o.e
x=3
return A.h(t.auN(n?null:o.a,s,p,j,r,q,m),$async$mC)
case 3:l=e
if(u.c==null){x=1
break}u.j(new B.cNh(u))
k=B.pJ(l)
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
return A.p($async$mC,w)},
m(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a4),d=g.z,a0=C.c.cG(d,C.yk,new B.cNm()),a1=g.a.d==null?A.a("\xd6\u011f\xfcn ekle",f):A.a("\xd6\u011f\xfcn\xfc d\xfczenle",f),a2=e.ok,a3=y.p
a1=A.b([A.c(a1,f,f,f,f,f,a2.r,f,f,f)],a3)
if(g.a.e!=null)a1.push(new A.G(C.bB,A.c(A.a("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",f),f,f,f,f,f,a2.Q,f,f,f),f))
a1.push(C.v)
x=g.ganA()
w=A.j(a4).e
w===$&&A.d()
w=A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.ogun",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
v=A.b([],y.I)
for(u=B.em5(),u=new A.am(u,A.J(u).i("am<1,2>")).gK(0),t=y.r;u.k();){s=u.d
v.push(new A.az(s.a,!0,A.c(s.b,f,f,f,f,f,f,f,f,f),C.F,f,t))}u=y.N
v=A.bF(w,x,!0,v,D.bZ7,new B.cNn(g),u)
x=A.j(a4).e
x===$&&A.d()
x=A.b([v,C.v,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(x,"wellness.besinAraOrMercimek",f),f,!0,!0,!1,f,A.aK(C.fK,f,f,f,f),f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cl0,f,f,f,f,f,1,f,f,!1,"\u2022",f,g.gbTP(),f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)],a3)
w=g.as
if(w!=null)x.push(new A.G(C.ae,new A.br(C.P,w,f,f),f))
x.push(C.p)
w=A.b([],a3)
for(v=J.oX(g.Q,12),t=v.$ti,v=new A.aG(v,v.gH(0),t.i("aG<ai.E>")),r=y.O,t=t.i("ai.E");v.k();){q=v.d
if(q==null)q=t.a(q)
p=q.a
o=A.c(q.b,f,f,f,f,f,f,f,f,f)
n=q.d
if(n==null)n=""+C.i.aa(q.e)+" g"
m=q.e
l=C.i.aa(m)
k=q.ark(m).a
m=q.ark(m).b
m=C.i.aa(k)===C.i.aa(m)?B.ma(k)+" kcal":B.ma(k)+"\u2013"+B.ma(m)+" kcal"
k=q.z
k=k.length===0?"":" \xb7 "+new A.a9(k,A.dSI(),A.a1(k).i("a9<1,k>")).E(0,", ")
w.push(A.aL(!1,f,!0,f,!0,f,f,f,!0,f,new A.e("meal-food-"+p,r),f,f,f,f,f,new B.cNo(g,q),!1,f,f,f,f,f,A.c(n+" ("+l+" g) \xb7 "+m+k,f,f,f,f,f,f,f,f,f),f,o,f,M.R8,f))}x.push(new A.aC(f,180,A.bz(w,f,f,f,f,f,!1,!1),f))
x.push(C.bN)
w=A.j(a4).e
w===$&&A.d()
x.push(A.c(A.i(w,"wellness.kalemler",f),f,f,f,f,f,a2.x,f,f,f))
if(d.length===0){w=A.j(a4).e
w===$&&A.d()
x.push(new A.G(new A.ay(0,8,0,8),A.c(A.i(w,"wellness.henuzKalemYok",f),f,f,f,f,f,f,f,f,f),f))}for(w=A.dI(d,0,y.G),v=J.P(w.a),w=w.b,t=new A.dy(v,w),q=y.f;t.k();){p={}
o=t.c
o=o>=0?new A.B(w+o,v.gu()):A.aH(A.c7())
p.a=p.b=null
j=o.a
p.b=j
i=p.a=o.b
o=""+j
n=i.gaba().a
m=i.gaba().b
n=C.i.aa(n)===C.i.aa(m)?B.ma(n)+" kcal":B.ma(n)+"\u2013"+B.ma(m)+" kcal"
n=A.c(i.d+"\n"+n,f,f,f,f,f,f,f,f,f)
m=A.eV(f,!1,f,D.aJm,f,!1,f,C.h.p(C.i.aa(i.e)),f,new A.e("meal-item-grams-"+o,r),C.a7,f,1,f,!1,new B.cNp(p,g),f,f,f,f,f,C.o,C.q,f,f)
l=p.b
k=a4.U(q)
k=k==null?f:k.f
k=(k==null?$.cC():k).e
k===$&&A.d()
x.push(new A.G(C.ae,A.af(A.b([new A.e_(1,C.aI,n,f),new A.aC(90,f,m,f),A.aZ(f,f,C.cl,f,f,new A.e("meal-item-remove-"+l,r),new B.cNq(p,g),f,f,f,A.i(k,"wellness.kaldir",f),f)],a3),C.w,f,C.d,C.e,0,f),new A.e("meal-item-"+o,r)))}x.push(C.v)
w=A.j(a4).e
w===$&&A.d()
w=A.c(A.i(w,"wellness.listedeYokMuElle",f),f,f,f,f,f,f,f,f,f)
a2=a2.Q
v=A.c(A.a('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',f),f,f,f,f,f,a2,f,f,f)
t=A.j(a4).e
t===$&&A.d()
t=A.b([new A.aC(200,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.f,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(t,"wellness.ad",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.crA,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f)],a3)
for(q=[new A.b8("grams",g.r,"gram"),new A.b8("min",g.w,"en az kcal"),new A.b8("max",g.x,A.a("en \xe7ok kcal",f))],p=q.length,h=0;h<p;++h){o=q[h]
t.push(new A.aC(110,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),o.b,f,f,f,f,f,2,new A.bS(f,f,f,o.c,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,new A.e("meal-manual-"+o.a,r),f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f))}r=A.j(a4).e
r===$&&A.d()
t.push(A.a5(A.c(A.i(r,"wellness.ekle",f),f,f,f,f,f,f,f,f,f),D.c2Q,f,f,g.gbcs(),f,f))
x.push(A.i_(A.b([v,A.a4(C.x,t,C.z,f,8,8)],a3),f,f,f,!1,D.c4s,f,!1,f,f,f,C.B,w))
w=A.j(a4).e
w===$&&A.d()
x.push(A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),g.e,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(w,"wellness.notIstegeBagli",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c2A,f,f,f,500,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f))
a1.push(A.aq(A.bz(x,f,f,f,f,f,!1,!1),1))
a1.push(C.p)
a1.push(A.c(d.length===0?"":A.a("\xd6nizleme (yakla\u015f\u0131k): {x}. Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",A.l(["x",B.b2M(a0.a,a0.b)],u,y.X)),D.clO,f,f,f,f,a2,f,f,f))
a1.push(C.p)
a2=A.j(a4).e
a2===$&&A.d()
a2=A.a5(A.c(A.i(a2,"wellness.vazgec",f),f,f,f,f,f,f,f,f,f),f,f,f,new B.cNr(a4),f,f)
d=g.at
x=d?f:g.gUe()
a1.push(A.af(A.b([a2,C.aa,A.aD(!1,A.c(d?A.a("Kaydediliyor\u2026",f):A.a("Kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cgM,f,f,f,x,f,f)],a3),C.w,f,C.du,C.e,0,f))
return A.wx(f,f,new A.bO(D.an1,new A.G(C.r,A.y(a1,C.A,f,C.d,C.e,0,C.f),f),f),f,f,f,f,D.c6P,C.fV,f,f,f)}}
B.anx.prototype={
B(){return new B.any()}}
B.any.prototype={
T(){this.a5()
if(this.d==null)this.hH()},
hH(){this.j(new B.cNt(this,new A.aA(Date.now(),0,!1)))},
pZ(d){return this.blH(d)},
blH(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pZ=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.dc(p,null,"meal-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pZ)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.m4(p).aSK(d),$async$pZ)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pJ(q)
A.ae(p,t==null?A.a("\xd6\u011f\xfcn silindi.",null):t)
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$pZ,w)},
m(d){var x=A.x(d)
return new A.ex(this.d,new B.cNy(this,x),A.a("\xd6\u011f\xfcnler y\xfckleniyor\u2026",null),this.gBX(),null,y.P)}}
B.SV.prototype={
B(){return new B.aTG()}}
B.aTG.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=B.m4(x).aY2(w.a.c)}},
m(d){var x=A.x(d),w=A.bd(10),v=this.a.d
return A.nX(w,new A.aC(v,v*1.25,A.bU(new B.d3R(this,x.ax),this.d,y.v),null),C.aG)}}
B.ahM.prototype={
B(){return new B.ahN()}}
B.ahN.prototype={
T(){this.a5()
if(this.d==null)this.hH()},
hH(){this.j(new B.bSs(this,new A.aA(Date.now(),0,!1)))},
m(d){var x,w,v,u=this,t=null,s=A.x(d),r=A.j(d).e
r===$&&A.d()
r=A.cu(F.aY,D.bTd,A.c(A.i(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bSw(u,d),t)
x=A.a("Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t)
w=A.j(d).e
w===$&&A.d()
v=y.p
return A.y(A.b([A.a4(C.x,A.b([r,A.kn(A.cx(!1,A.c(A.i(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.e("activity-device",y.O),t,t,t,t,t,t),t,t,x,t,t)],v),C.a9,t,8,8),C.p,A.c(A.a("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t),t,t,t,t,t,s.ok.Q,t,t,t),C.v,new A.ex(u.d,new B.bSx(u),t,u.gBX(),t,y.k)],v),C.A,t,C.d,C.e,0,C.f)}}
B.Kd.prototype={
B(){var x=$.H()
return new B.ahL(new A.L(new A.aj("30",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x))}}
B.ahL.prototype={
q(){var x=this,w=x.f,v=w.G$=$.H()
w.F$=0
w=x.r
w.G$=v
w.F$=0
w=x.w
w.G$=v
w.F$=0
x.P()},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:m=A.b3(u.f.a.a,null)
l=A.b3(u.w.a.a,null)
if(m==null||m<1||m>600){if(u.d==="daily")t=(l==null?0:l)>0
else t=!1
t=!t}else t=!1
if(t){t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
A.ae(t,A.i(s,"wellness.sureyi1600DakikaArasinda",null))
x=1
break}u.j(new B.bSk(u))
t=u.c
t.toString
t=B.m4(t)
s=u.a.c
r=u.d
q=u.e
p=u.r.a.a
x=3
return A.h(t.auE(A.cA(A.ap(p,",",".")),m,q,r,s,l),$async$mC)
case 3:o=e
if(u.c==null){x=1
break}u.j(new B.bSl(u))
n=B.pJ(o)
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
return A.p($async$mC,w)},
m(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.j(d).e
n===$&&A.d()
n=A.c(A.i(n,"wellness.hareketEkle",o),o,o,o,o,o,o,o,o,o)
x=p.d
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tur",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=y.I
u=A.b([],v)
for(t=B.ejV(),t=new A.am(t,A.J(t).i("am<1,2>")).gK(0),s=y.r;t.k();){r=t.d
u.push(new A.az(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}t=y.N
u=A.bF(w,x,!0,u,D.ckq,new B.bSo(p),t)
x=p.e
w=A.j(d).e
w===$&&A.d()
w=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.tempo",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.b([],v)
for(q=B.ejU(),q=new A.am(q,A.J(q).i("am<1,2>")).gK(0);q.k();){r=q.d
v.push(new A.az(r.a,!0,A.c(r.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}x=A.bF(w,x,!0,v,D.bRu,new B.bSp(p),t)
w=A.j(d).e
w===$&&A.d()
w=A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.f,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"wellness.sureDakika",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c2C,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
v=A.j(d).e
v===$&&A.d()
v=A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.r,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(v,"wellness.mesafeKmIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.cps,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)
t=A.j(d).e
t===$&&A.d()
s=y.p
t=A.y(A.b([u,x,w,v,A.Z(o,C.j,!1,o,!0,C.n,o,A.a_(),p.w,o,o,o,o,o,2,A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"wellness.adimIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),C.l,!0,o,o,!0,o,!1,o,C.t,o,o,o,D.c5_,o,C.a7,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.r,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.o,o,C.q,o,o,o,o)],s),C.w,o,C.d,C.H,12,C.f)
v=A.j(d).e
v===$&&A.d()
v=A.a5(A.c(A.i(v,"wellness.vazgec",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.bSq(d),o,o)
x=p.x?o:p.gUe()
w=A.j(d).e
w===$&&A.d()
return A.bG(A.b([v,A.aD(!1,A.c(A.i(w,"wellness.kaydet",o),o,o,o,o,o,o,o,o,o),C.u,o,o,D.cai,o,o,o,x,o,o)],s),new A.aC(420,o,t,o),o,D.bQP,!0,n)}}
B.aiE.prototype={
B(){return new B.aiF(A.aM(y.N),D.b_O)},
WV(d){return this.d.$1(d)}}
B.aiF.prototype={
gaOd(){var x=this.a.c
return x.e&&x.r},
T(){var x=this
x.a5()
if(x.d==null&&x.gaOd())x.hH()},
hH(){return this.j(new B.c4d(this))},
BY(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$BY=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:j=u.c
j.toString
x=3
return A.h(B.awa(j),$async$BY)
case 3:t=e
if(t==null||u.c==null){x=1
break}s=t.a
r=t.b
q=t.c
u.j(new B.c4e(u))
j=u.c
j.toString
p=B.m4(j)
x=4
return A.h(p.o4("body",s,r),$async$BY)
case 4:o=e
if(u.c==null){x=1
break}if(!(o instanceof A.I)){u.j(new B.c4f(u))
j=u.c
j.toString
n=B.pJ(o)
A.ae(j,n==null?A.a("Foto\u011fraf y\xfcklenemedi.",null):n)
x=1
break}j=o.a
n=Date.now()
m=u.w
x=5
return A.h(p.aOD(u.x,u.y,u.z,j,m,q,new A.aA(n,0,!1)),$async$BY)
case 5:l=e
n=l instanceof A.I
x=!n?6:7
break
case 6:x=8
return A.h(p.VA(j),$async$BY)
case 8:case 7:if(u.c==null){x=1
break}u.j(new B.c4g(u))
j=u.c
if(n){k=l.a
j.toString
n=J.b5(k)
A.ae(j,n.gab(k)?A.a("Foto\u011fraf kaydedildi.",null):A.a("Foto\u011fraf kaydedildi; kalite notu: {x}",A.l(["x",n.E(k," ")],y.N,y.X)))}else{j.toString
n=B.pJ(l)
A.ae(j,n==null?A.a("Foto\u011fraf kaydedilemedi.",null):n)}u.hH()
case 1:return A.o(v,w)}})
return A.p($async$BY,w)},
a6w(d){return this.bj6(d)},
bj6(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$a6w=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=A.b([],y.W)
for(t=J.P(d),s=u.e;t.k();){r=t.gu()
if(s.l(0,r.a))p.push(r)}if(p.length!==2){x=1
break}t=u.c
t.toString
x=3
return A.h(B.m4(t).aRc(p[1].a,p[0].a),$async$a6w)
case 3:q=f
t=u.c
if(t==null){x=1
break}s={}
s.a=null
if(q instanceof A.I){s.a=q.a
u.j(new B.c4a(s,u,p))}else{p=B.pJ(q)
A.ae(t,p==null?A.a("Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.",null):p)}case 1:return A.o(v,w)}})
return A.p($async$a6w,w)},
pZ(d){return this.blE(d)},
blE(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$pZ=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.dc(p,null,"body-delete-confirm",A.i(r,"wellness.sil",null),!1,s,t),$async$pZ)
case 3:if(!f||u.c==null){x=1
break}p=u.c
p.toString
x=4
return A.h(B.m4(p).aSI(d),$async$pZ)
case 4:q=f
p=u.c
if(p==null){x=1
break}t=B.pJ(q)
A.ae(p,t==null?A.a("Foto\u011fraf silindi.",null):t)
u.j(new B.c4b(u,d))
u.hH()
case 1:return A.o(v,w)}})
return A.p($async$pZ,w)},
a6x(d,e,f,g,h){var x,w,v,u=null,t=A.W(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),s=A.b([],y.I)
for(x=new A.am(f,A.J(f).i("am<1,2>")).gK(0),w=y.r;x.k();){v=x.d
s.push(new A.az(v.a,!0,A.c(v.b,u,u,u,u,u,u,u,u,u),C.F,u,w))}return new A.aC(190,u,A.bF(t,g,!0,s,new A.e(d,y.O),new B.c4c(h,g),y.N),u)},
m(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz.",k=A.x(d)
if(!n.gaOd()){x=A.a(l,m)
w=n.Q
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m)
w=A.fl(C.B,m,m,D.coq,new B.c4r(n),A.c(A.a("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",m),m,m,m,m,m,m,m,m,m),v,w)
v=n.as
u=n.Q?new B.c4s(n):m
t=A.c(A.a("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",m),m,m,m,m,m,m,m,m,m)
v=A.fl(C.B,m,m,D.c2G,u,A.c(A.a("Saklama s\xfcresi: {retentionDays} g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",A.l(["retentionDays",n.a.c.w],y.N,y.X)),m,m,m,m,m,m,m,m,m),t,v)
u=n.Q&&n.as?new B.c4t(n):m
t=A.j(d).e
t===$&&A.d()
return A.y(A.b([new A.br(C.qX,x,m,m),C.v,w,v,A.aD(!1,A.c(A.i(t,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.u,m,m,D.bXl,m,m,m,u,m,m)],y.p),C.m,D.cmt,C.d,C.e,0,C.f)}x=A.a(l,m)
w=A.j(d).e
w===$&&A.d()
v=k.ok
w=A.c(A.i(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m),m,m,m,m,m,v.Q,m,m,m)
u=n.a6x("body-pose","Poz",B.ePb(),n.w,new B.c4u(n))
t=n.a6x("body-distance","Kamera mesafesi",B.ePv(),n.x,new B.c4v(n))
s=n.a6x("body-height",A.a("Kamera y\xfcksekli\u011fi",m),B.ePw(),n.y,new B.c4w(n))
r=n.a6x("body-lighting",A.a("I\u015f\u0131k",m),B.eSA(),n.z,new B.c4x(n))
q=n.at
p=q?m:n.gbTQ()
o=y.p
return A.y(A.b([new A.br(C.qX,x,m,new A.e("body-limits",y.O)),C.v,w,C.I,v,C.p,A.a4(C.x,A.b([u,t,s,r,A.cu(D.aHe,D.c_1,A.c(q?A.a("Y\xfckleniyor\u2026",m):A.a("Foto\u011fraf y\xfckle",m),m,m,m,m,m,m,m,m,m),p,m)],o),C.a9o,m,8,12),C.G,new A.ex(n.d,new B.c4y(n,k),m,n.gBX(),m,y.V)],o),C.A,m,C.d,C.e,0,C.f)}}
B.arF.prototype={
B(){return new B.arG()},
WV(d){return this.d.$1(d)},
c53(){return this.e.$0()}}
B.arG.prototype={
gjm(){var x=this.d
return x===$?this.d=this.a.c:x},
gany(){var x,w=this.e
if(w===$){x=this.a.c.c
x=x==null?null:C.h.p(x)
if(x==null)x=""
w=this.e=new A.L(new A.aj(x,C.D,C.C),$.H())}return w},
ganz(){var x,w,v=this,u=v.f
if(u===$){x=v.a.c.d
x=x==null?null:C.i.ag(x,1)
if(x==null)x=""
w=$.H()
v.f!==$&&A.aB()
u=v.f=new A.L(new A.aj(x,C.D,C.C),w)}return u},
q(){var x=this.gany(),w=$.H()
x.G$=w
x.F$=0
x=this.ganz()
x.G$=w
x.F$=0
this.P()},
mC(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$mC=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.gany()
r=A.b3(C.b.t(s.a.a),null)
q=C.b.t(u.ganz().a.a)
p=A.cA(A.ap(q,",","."))
if(C.b.t(s.a.a).length!==0)s=r==null||r<500||r>5000
else s=!1
if(s){s=u.c
s.toString
A.ae(s,A.a("Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.",null))
x=1
break}t=u.gjm().bZ7(new B.dl3(r),new B.dl4(u,p))
x=3
return A.h(u.a.WV(t),$async$mC)
case 3:if(e&&u.c!=null){s=u.c
s.toString
q=A.j(s).e
q===$&&A.d()
A.ae(s,A.i(q,"wellness.ayarlarKaydedildi",null))}case 1:return A.o(v,w)}})
return A.p($async$mC,w)},
P5(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$P5=A.m(function(d,e){if(d===1)return A.n(e,w)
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
return A.h(A.dc(o,null,"wellness-delete-all-confirm",A.i(r,"wellness.kaliciOlarakSil",null),!0,s,t),$async$P5)
case 3:if(!e||u.c==null){x=1
break}o=u.c
o.toString
x=4
return A.h(B.m4(o).aSG(),$async$P5)
case 4:q=e
if(u.c==null){x=1
break}p=B.pJ(q)
o=u.c
o.toString
t=p==null
A.ae(o,t?A.a("B\xfct\xfcn beslenme verileriniz silindi.",null):p)
if(t)u.a.c53()
case 1:return A.o(v,w)}})
return A.p($async$P5,w)},
m(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.x(a0),d=A.j(a0).e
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
t.push(A.ey(f,new A.e("pref-allergen-"+p,r),o,new B.dlb(g,p),C.c.l((n===$?g.d=g.a.c:n).a,p),f,f))}t=A.a4(C.x,t,C.z,f,6,6)
s=A.j(a0).e
s===$&&A.d()
s=A.c(A.i(s,"wellness.beslenmeTercihleri",f),f,f,f,f,f,w,f,f,f)
o=A.b([],u)
for(q=0;q<5;++q){m=D.b4S[q]
l=A.c(m,f,f,f,f,f,f,f,f,f)
n=g.d
o.push(A.ey(f,new A.e("pref-diet-"+m,r),l,new B.dlc(g,m),C.c.l((n===$?g.d=g.a.c:n).b,m),f,f))}r=A.a4(C.x,o,C.z,f,6,6)
o=g.gany()
l=A.j(a0).e
l===$&&A.d()
l=A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),o,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,A.i(l,"wellness.gunlukSuHatirlatmaMiktari",f),f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.cq4,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f)
o=g.gjm()
k=A.j(a0).e
k===$&&A.d()
o=A.b([d,v,C.p,t,C.G,s,C.p,r,C.G,new A.aC(320,f,l,f),C.G,A.fl(C.B,f,f,D.csG,new B.dld(g),f,A.c(A.i(k,"wellness.18YasindanBuyugum",f),f,f,f,f,f,f,f,f,f),o.e)],u)
if(g.gjm().e){d=g.ganz()
v=A.j(a0).e
v===$&&A.d()
v=A.i(v,"wellness.kiloKgIstegeBagli",f)
o.push(new A.G(C.aw,new A.aC(320,f,A.Z(f,C.j,!1,f,!0,C.n,f,A.a_(),d,f,f,f,f,f,2,A.W(f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,3,f,A.a("Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",f),f,f,f,f,f,f,f,f,f,f,f,f,f,v,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.l,!0,f,f,!0,f,!1,f,C.t,f,f,f,D.c13,f,C.a7,f,f,f,1,f,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.r,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.o,f,C.q,f,f,f,f),f),f))}d=g.gjm()
v=A.j(a0).e
v===$&&A.d()
v=A.c(A.i(v,"wellness.ogunFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
t=A.j(a0).e
t===$&&A.d()
o.push(A.cT(C.B,f,D.cnA,new B.dle(g),A.c(A.i(t,"wellness.yalnizcaSizinErisebildiginizOzel",f),f,f,f,f,f,f,f,f,f),v,d.f))
d=g.gjm()
v=g.gjm().e?new B.dlf(g):f
t=A.j(a0).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.vucutFotograflarimiSaklamaIzni",f),f,f,f,f,f,f,f,f,f)
o.push(A.cT(C.B,f,D.cfb,v,A.c(A.a("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",f),f,f,f,f,f,f,f,f,f),t,d.r))
o.push(C.p)
d=A.j(a0).e
d===$&&A.d()
d=A.c(A.i(d,"wellness.fotografSaklamaSuresi",f),f,f,f,f,f,f,f,f,f)
t=g.gjm()
v=A.b([],y.t)
for(s=y.S,r=A.bT([30,90,180,365,g.gjm().w],s),r=A.e4(r,r.r,r.$ti.c),l=y.N,k=y.X,j=y.c,i=r.$ti.c;r.k();){h=r.d
if(h==null)h=i.a(h)
v.push(new A.az(h,!0,A.c(A.a("{d} g\xfcn",A.l(["d",h],l,k)),f,f,f,f,f,f,f,f,f),C.F,f,j))}o.push(A.af(A.b([d,I.fm(f,!1,!1,v,D.c3T,new B.dlg(g),t.w,s)],u),C.w,f,C.d,C.e,0,f))
o.push(C.G)
d=A.j(a0).e
d===$&&A.d()
o.push(A.aD(!1,A.c(A.i(d,"wellness.kaydet",f),f,f,f,f,f,f,f,f,f),C.u,f,f,D.cqZ,f,f,f,g.gUe(),f,f))
o.push(C.bw)
o.push(C.bN)
d=A.j(a0).e
d===$&&A.d()
o.push(A.c(A.i(d,"wellness.verilerim",f),f,f,f,f,f,w,f,f,f))
o.push(C.I)
o.push(A.c(A.a("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",f),f,f,f,f,f,x,f,f,f))
o.push(C.p)
x=A.v5(f,f,f,f,f,f,f,f,f,e.ax.fy,f,f,f,f,f,f,f,f,f,f)
w=A.j(a0).e
w===$&&A.d()
o.push(A.c9(D.aGg,D.c30,A.c(A.i(w,"wellness.tumBeslenmeVerilerimiSil",f),f,f,f,f,f,f,f,f,f),g.gblM(),x))
return A.y(o,C.m,f,C.d,C.e,0,C.f)}}
var z=a.updateTypes(["A<~>()","~()","Kt(v)","Kd(v)","A<C>(AI)","A<~>(E)","A<~>({photo:HP?})","A<~>(k)"])
B.dEG.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.e=x.a
w.f=null}else w.f=B.pJ(x)},
$S:0}
B.dEK.prototype={
$1(d){var x=this.a
return x.j(new B.dEJ(x,this.b))},
$S:2}
B.dEJ.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dEL.prototype={
$0(){var x=this.a
x.j(new B.dEI(x))},
$S:0}
B.dEI.prototype={
$0(){var x=this.a
x.e=C.a9m
x.d=D.K7;++x.w},
$S:0}
B.dEH.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dzo.prototype={
$0(){var x,w=this.a,v=this.b
w.e=v.awI(w.d.ap(-5184e8),w.d)
x=w.d
w.f=v.b0h(x,x.ap(864e8))},
$S:0}
B.dzh.prototype={
$1(d){return new B.Kt(this.a.gaCg(),null,this.b,null)},
$S:z+2}
B.dzm.prototype={
$1(d){var x,w,v,u=null,t=A.j(d).e
t===$&&A.d()
t=A.c(A.i(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
x=A.c(A.a("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",u),u,u,u,u,u,u,u,u,u)
w=A.j(d).e
w===$&&A.d()
w=A.a5(A.c(A.i(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.dzk(d),u,u)
v=A.j(d).e
v===$&&A.d()
return A.bG(A.b([w,A.aD(!1,A.c(A.i(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.u,u,u,D.cpA,u,u,u,new B.dzl(d),u,u)],y.p),new A.aC(520,u,x,u),u,u,!0,t)},
$S:40}
B.dzk.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dzl.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dzn.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.j(d).e
q===$&&A.d()
q=A.c(A.i(q,"wellness.ogunFotografi",r),r,r,r,r,r,r,r,r,r)
x=this.a
w=this.b
v=y.p
u=A.b([A.nX(A.bd(12),A.bjb(x.b,r,C.d7,!1,180,r,r),C.aG),C.v,A.c(w.c,r,r,r,r,r,r,r,r,r)],v)
for(w=w.d,t=w.length,s=0;s<w.length;w.length===t||(0,A.w)(w),++s)u.push(new A.G(C.bO,A.c("\u2022 "+w[s],r,r,r,r,r,r,r,r,r),r))
u.push(C.p)
w=x.a
t=C.i.aa(w.c)
w=C.i.ag(w.e,1)
x=x.a
u.push(A.c(A.a("\xd6l\xe7\xfcm: parlakl\u0131k {x}/255, netlik {x2}, {width}\xd7{height} piksel.",A.l(["x",t,"x2",w,"width",x.a,"height",x.b],y.N,y.X)),r,r,r,r,r,A.x(d).ok.Q,r,r,r))
u=A.cr(A.y(u,C.m,r,C.d,C.H,0,C.f),r,C.l,r,r,r,r,r,C.a_)
x=A.j(d).e
x===$&&A.d()
x=A.a5(A.c(A.i(x,"wellness.kapat",r),r,r,r,r,r,r,r,r,r),r,r,r,new B.dzi(d),r,r)
w=A.j(d).e
w===$&&A.d()
return A.bG(A.b([x,A.aD(!1,A.c(A.i(w,"wellness.kalemleriSec",r),r,r,r,r,r,r,r,r,r),C.u,r,r,D.bVC,r,r,r,new B.dzj(d),r,r)],v),u,r,D.cne,!1,q)},
$S:40}
B.dzi.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.dzj.prototype={
$0(){return A.Y(this.a,!1).a0(!0)},
$S:0}
B.dzg.prototype={
$1(d){return new B.Kd(this.a.gaCg(),null)},
$S:z+3}
B.dzu.prototype={
$0(){var x=this.a
x.d=x.d.ap(-864e8)
x.hH()},
$S:0}
B.dzv.prototype={
$0(){var x=this.a
x.d=x.d.ap(864e8)
x.hH()},
$S:0}
B.dzw.prototype={
$2(d,e){var x,w,v=null,u=e.a,t=u.length===0?new A.a7n(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaK(u),s=this.a,r=y.p,q=A.b([new B.aN7(t,s.a.c.c,s.gbcN(),v)],r),p=e.b
if(C.c.a8(p,new B.dzq(s))){x=A.a1(p)
w=x.i("eT<1,k>")
C.c.v(q,A.b([C.v,new A.br(N.i9,A.a("Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): {x}. Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",A.l(["x",A.el(new A.eT(new A.a6(p,new B.dzr(s),x.i("a6<1>")),new B.dzs(),w),w.i("ac.E")).E(0,", ")],y.N,y.X)),v,D.c8_)],r))}q.push(C.v)
q.push(new A.ex(s.f,new B.dzt(s),v,v,v,y.l))
q.push(C.G)
s=A.j(d).e
s===$&&A.d()
r=this.b.ok
q.push(A.c(A.i(s,"wellness.son7Gun",v),v,v,v,v,v,r.w,v,v,v))
q.push(C.I)
r=r.Q
q.push(A.c(A.a("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde {distinctFoods} farkl\u0131 besin.",A.l(["distinctFoods",e.c],y.N,y.X)),v,v,v,v,v,r,v,v,v))
q.push(C.p)
q.push(new B.b_L(u,v))
q.push(C.p)
q.push(A.c(e.d,v,v,v,v,v,r,v,v,v))
return A.y(q,C.A,v,C.d,C.e,0,C.f)},
$S:1955}
B.dzq.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:434}
B.dzr.prototype={
$1(d){return d.c.A(0,this.a.d)},
$S:434}
B.dzs.prototype={
$1(d){return d.a+" \u2192 "+A.a(d.b,null)},
$S:1957}
B.dzt.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=J.b5(e)
if(q.gab(e))q=C.a1
else{x=A.b([],y.p)
for(q=q.gK(e),w=y.O,v=this.a;q.k();){u=q.gu()
t=u.a
s=u.b
x.push(G.a9z(r,r,new A.e("water-"+t,w),A.c(C.b.S(C.h.p(A.c_(s)),2,"0")+":"+C.b.S(C.h.p(A.cD(s)),2,"0")+" \xb7 "+u.c+" ml",r,r,r,r,r,r,r,r,r),new B.dzp(v,d,u),r,!1))}q=A.a4(C.x,x,C.z,r,6,6)}return q},
$S:1958}
B.dzp.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m4(s).aSQ(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pJ(r)
A.ae(s,t==null?A.a("Su kayd\u0131 silindi.",null):t)
u.a.hH()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cmJ.prototype={
$6$action(d,e,f,g,h,i){var x=null,w=this.b,v=w.ok,u=y.p
u=A.b([A.af(A.b([A.aK(e,w.ax.b,x,x,18),C.aa,A.c(f,x,x,x,x,x,v.as,x,x,x)],u),C.w,x,C.d,C.e,0,x),C.p,A.c(g,x,x,x,x,x,v.r,x,x,x),C.I,A.c(h,x,x,x,x,x,v.Q,x,x,x)],u)
if(i!=null)u.push(i)
return new A.aC(this.a,x,A.aS(new A.G(C.K,A.y(u,C.m,x,C.d,C.e,0,C.f),x),x,x,x,new A.e("wellness-card-"+d,y.O),C.B,x),x)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1959}
B.cmK.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cNs.prototype={
$1(d){return this.a.Ud("")},
$S:7}
B.cNf.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.I){w.Q=x.a
w.as=null}else w.as=B.pJ(x)},
$S:0}
B.cNe.prototype={
$0(){var x,w=this,v=w.a,u=v.f
v.z.push(B.ezE(w.b,w.d,w.c,C.b.t(u.a.a)))
for(v=[u,v.r,v.w,v.x],u=v.length,x=0;x<u;++x)v[x].bE(C.aC)},
$S:0}
B.cNg.prototype={
$0(){return this.a.at=!0},
$S:0}
B.cNh.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cNm.prototype={
$2(d,e){return new A.B(d.a+e.gaba().a,d.b+e.gaba().b)},
$S:1960}
B.cNn.prototype={
$1(d){var x=this.a
return x.j(new B.cNl(x,d))},
$S:4}
B.cNl.prototype={
$0(){var x=this.a,w=this.b
return x.y=w==null?x.ganA():w},
$S:0}
B.cNo.prototype={
$0(){var x=this.a
return x.j(new B.cNk(x,this.b))},
$S:0}
B.cNk.prototype={
$0(){var x=this.b
return this.a.z.push(new B.zy(x,x.a,null,x.b,x.e,null,null))},
$S:0}
B.cNp.prototype={
$1(d){var x=A.cA(d)
if(x==null||x<=0)return
this.b.j(new B.cNj(this.a,x))},
$S:3}
B.cNj.prototype={
$0(){var x,w,v=this.a.a
if(v.b==null&&v.f!=null){x=this.b/v.e
w=v.f
w.toString
v.f=w*x
w=v.r
w.toString
v.r=w*x}v.e=this.b},
$S:0}
B.cNq.prototype={
$0(){var x=this.b
return x.j(new B.cNi(this.a,x))},
$S:0}
B.cNi.prototype={
$0(){return C.c.fk(this.b.z,this.a.b)},
$S:0}
B.cNr.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.cNt.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m4(v).aWR(A.ba(A.ad(x),A.ab(x),A.ak(x),0,0,0,0).ap(-5184e8),A.ba(A.ad(x),A.ab(x),A.ak(x),0,0,0,0).ap(864e8))},
$S:0}
B.cNy.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.j(d).e
x===$&&A.d()
x=new A.br(C.P,A.i(x,"wellness.son7GundeOgun",null),null,new A.e("meals-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.cNx(this.a,this.b,d),y.z)],y.p),C.A,null,C.d,C.e,0,C.f)
return x},
$S:1961}
B.cNx.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=d.a,o=y.O,n=y.p,m=A.b([],n),l=d.e
if(l!=null)m.push(new A.G(D.ax1,new B.SV(l,72,q),q))
l=d.c
x=B.em5().h(0,l)
l=x==null?l:x
x=d.b
w=this.b.ok
n=A.b([A.c(l+" \xb7 "+B.a34(x)+" "+B.eip(x)+" \xb7 "+B.b2M(d.gc3p(),d.gc3o()),q,q,q,q,q,w.x,q,q,q),C.I],n)
for(l=d.f,x=l.length,w=w.Q,v=0;v<l.length;l.length===x||(0,A.w)(l),++v){u=l[v]
t=C.i.aa(u.c)
s=u.d
r=u.e
s=C.i.aa(s)===C.i.aa(r)?B.ma(s)+" kcal":B.ma(s)+"\u2013"+B.ma(r)+" kcal"
r=u.z==="manual"?A.a(" (elle, do\u011frulanmad\u0131)",q):""
n.push(A.c("\u2022 "+u.b+" "+t+" g \xb7 "+s+r,q,q,q,q,q,w,q,q,q))}l=d.d
if(l!=null)n.push(A.c(l,q,q,q,q,q,w,q,q,q))
m.push(A.aq(A.y(n,C.m,q,C.d,C.e,0,C.f),1))
n=this.c
l=A.j(n).e
l===$&&A.d()
x=this.a
m.push(A.aZ(q,q,H.eE,q,q,new A.e("meal-edit-"+p,o),new B.cNv(x,n,d),q,q,q,A.i(l,"wellness.duzenle",q),q))
n=A.j(n).e
n===$&&A.d()
m.push(A.aZ(q,q,E.dO,q,q,new A.e("meal-delete-"+p,o),new B.cNw(x,d),q,q,q,A.i(n,"wellness.sil",q),q))
return A.aS(new A.G(C.ac,A.af(m,C.m,q,C.d,C.e,0,q),q),q,q,q,new A.e("meal-"+p,o),C.aw,q)},
$S:1962}
B.cNv.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bK(!0,new B.cNu(v.c),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNu.prototype={
$1(d){var x=this.a
return new B.Kt(x.b,x,null,null)},
$S:z+2}
B.cNw.prototype={
$0(){return this.a.pZ(this.b)},
$S:0}
B.d3R.prototype={
$2(d,e){var x,w,v=null,u=e.b
A:{if(u instanceof A.I){x=A.ql(u.a,v,C.i.aa(this.a.a.d*A.b9(d,C.dE,y.w).w.b),new B.d3Q(),C.d7,v,v,v,v)
break A}if(u==null){x=this.b
w=x.R8
x=A.wr(v,w==null?x.k2:w,!0)
break A}x=C.j5
break A}return x},
$S:1963}
B.d3Q.prototype={
$3(d,e,f){return C.j5},
$S:117}
B.bSs.prototype={
$0(){var x,w=this.a,v=w.c
v.toString
x=this.b
w.d=B.m4(v).aOA(A.ba(A.ad(x),A.ab(x),A.ak(x),0,0,0,0).ap(-11232e8),A.ba(A.ad(x),A.ab(x),A.ak(x),0,0,0,0).ap(864e8))},
$S:0}
B.bSw.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(A.bK(!0,new B.bSv(),v.b,y.y),$async$$0)
case 2:if(e===!0&&v.a.c!=null)v.a.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.bSv.prototype={
$1(d){return new B.Kd(new A.aA(Date.now(),0,!1),null)},
$S:z+3}
B.bSx.prototype={
$2(d,e){var x
if(J.bn(e)){x=A.j(d).e
x===$&&A.d()
x=new A.br(C.P,A.i(x,"wellness.son14GundeHareket",null),null,new A.e("activity-empty",y.O))}else x=A.y(A.b([A.bf(e,new B.bSu(this.a,d),y.T)],y.p),C.w,null,C.d,C.e,0,C.f)
return x},
$S:1964}
B.bSu.prototype={
$1(d){var x,w,v,u=null,t=d.a,s=y.O,r=d.c,q=B.ejV().h(0,r)
r=q==null?r:q
q=d.d
x=B.ejU().h(0,q)
q=x==null?q:x
x=y.N
w=y.X
q=A.c(A.a("{x} \xb7 {x2} \xb7 {durationMin} dk",A.l(["x",r,"x2",q,"durationMin",d.e],x,w)),u,u,u,u,u,u,u,u,u)
r=d.b
r=A.b([B.a34(r)+" "+B.eip(r)],y.s)
v=d.f
if(v!=null)r.push(C.i.ag(v,1)+" km")
v=d.r
if(v!=null)r.push(A.a("{x} ad\u0131m",A.l(["x",B.ma(v)],x,w)))
r.push(A.a("{x} (yakla\u015f\u0131k)",A.l(["x",B.b2M(d.w,d.x)],x,w)))
r=A.c(C.c.E(r," \xb7 "),u,u,u,u,u,u,u,u,u)
x=this.b
w=A.j(x).e
w===$&&A.d()
return A.aS(A.aL(!1,u,u,u,!0,u,u,u,!0,u,u,D.aGF,u,u,u,u,u,!1,u,u,u,u,u,r,u,q,u,A.aZ(u,u,E.dO,u,u,new A.e("activity-delete-"+t,s),new B.bSt(this.a,x,d),u,u,u,A.i(w,"wellness.sil",u),u),u),u,u,u,new A.e("activity-"+t,s),C.aw,u)},
$S:1965}
B.bSt.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.m4(s).aSF(u.c.a),$async$$0)
case 3:r=e
if(s.e==null){x=1
break}t=B.pJ(r)
A.ae(s,t==null?A.a("Kay\u0131t silindi.",null):t)
u.a.hH()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.bSk.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bSl.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bSo.prototype={
$1(d){var x=this.a
return x.j(new B.bSn(x,d))},
$S:4}
B.bSn.prototype={
$0(){var x=this.a,w=this.b
return x.d=w==null?x.d:w},
$S:0}
B.bSp.prototype={
$1(d){var x=this.a
return x.j(new B.bSm(x,d))},
$S:4}
B.bSm.prototype={
$0(){var x=this.a,w=this.b
return x.e=w==null?x.e:w},
$S:0}
B.bSq.prototype={
$0(){return A.Y(this.a,!1).a0(!1)},
$S:0}
B.c4d.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.m4(w).aPY()},
$S:0}
B.c4e.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c4f.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c4g.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c4a.prototype={
$0(){var x,w,v=this.b
v.f=this.a.a
x=this.c
w=A.a1(x).i("cN<1>")
x=A.a0(new A.cN(x,w),w.i("ai.E"))
v.r=x},
$S:0}
B.c4b.prototype={
$0(){var x=this.a
x.e.R(0,this.b.a)
x.f=null},
$S:0}
B.c4c.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:4}
B.c4r.prototype={
$1(d){var x=this.a
return x.j(new B.c4q(x,d))},
$S:17}
B.c4q.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.c4s.prototype={
$1(d){var x=this.a
return x.j(new B.c4p(x,d))},
$S:17}
B.c4p.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.c4t.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a
x=2
return A.h(t.WV(t.c.aRM(!0,!0)),$async$$0)
case 2:if(e&&u.c!=null)u.hH()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.c4u.prototype={
$1(d){var x=this.a
return x.j(new B.c4o(x,d))},
$S:3}
B.c4o.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c4v.prototype={
$1(d){var x=this.a
return x.j(new B.c4n(x,d))},
$S:3}
B.c4n.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.c4w.prototype={
$1(d){var x=this.a
return x.j(new B.c4m(x,d))},
$S:3}
B.c4m.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c4x.prototype={
$1(d){var x=this.a
return x.j(new B.c4l(x,d))},
$S:3}
B.c4l.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c4y.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=y.p,a0=A.b([],d),a1=J.b5(a3)
if(a1.gab(a3)){a1=A.j(a2).e
a1===$&&A.d()
a0.push(new A.br(C.P,A.i(a1,"wellness.henuzFotografYok",e),e,new A.e("body-empty",y.O)))}else{x=f.a
w=x.e
v=y.N
u=f.b.ok
t=A.aq(A.c(A.a("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ({length}/2).",A.l(["length",w.a],v,y.X)),e,e,e,e,e,u.z,e,e,e),1)
s=w.a===2?new B.c4i(x,a3):e
r=A.j(a2).e
r===$&&A.d()
s=A.af(A.b([t,A.e6(A.c(A.i(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cqc,s)],d),C.w,e,C.d,C.e,0,e)
r=A.b([],d)
for(a1=a1.gK(a3),t=y.O,q=y.f,p=u.Q,u=u.x;a1.k();){o=a1.gu()
n=o.a
m=A.b([new B.SV(o.c,184,e),C.Z,A.c(B.a34(o.b),e,e,e,e,e,u,e,e,e),A.c(A.f(A.l(["front",A.a("\xd6nden",e),"side",A.a("Yandan",e),"back",A.a("Arkadan",e)],v,v).h(0,o.d))+" \xb7 "+A.f(A.l(["near",A.a("Yak\u0131n",e),"medium",A.a("Orta",e),"far",A.a("Uzak",e)],v,v).h(0,o.e))+" \xb7 "+A.f(A.l(["head",A.a("Ba\u015f hizas\u0131",e),"chest",A.a("G\xf6\u011f\xfcs hizas\u0131",e),"waist",A.a("Bel hizas\u0131",e)],v,v).h(0,o.f))+" \xb7 "+A.f(A.l(["daylight",A.a("G\xfcn \u0131\u015f\u0131\u011f\u0131",e),"indoor",A.a("\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131",e),"mixed",A.a("Kar\u0131\u015f\u0131k",e)],v,v).h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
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
m.push(A.af(A.b([new A.Mx(l,new B.c4j(x,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.a9s,new A.e("body-select-"+n,t)),k,C.hz,A.aZ(e,e,E.dO,e,e,new A.e("body-delete-"+n,t),new B.c4k(x,o),e,e,e,A.i(i,"wellness.sil",e),e)],d),C.w,e,C.d,C.e,0,e))
r.push(new A.aC(200,e,new A.bC(e,e,e,e,C.B,new A.G(C.fD,A.y(m,C.m,e,C.d,C.e,0,C.f),e),new A.e("body-photo-"+n,t)),e))}C.c.v(a0,A.b([s,C.p,A.a4(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){x=f.b.ok
w=x.Q
x=A.b([A.c(h.ghg(),e,e,e,e,e,x.w,e,e,e),C.I,A.c(A.a("Foto\u011fraflar aras\u0131nda {daysBetween} g\xfcn var.",A.l(["daysBetween",h.c],y.N,y.X)),e,e,e,e,e,w,e,e,e)],d)
for(v=h.b,u=v.length,j=0;t=v.length,j<t;v.length===u||(0,A.w)(v),++j)x.push(new A.G(C.bB,A.c("\u2022 "+v[j],e,e,e,e,e,e,e,e,e),e))
if(t===0)x.push(new A.G(C.bB,A.c(A.a("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",e),e,e,e,e,e,e,e,e,e),e))
x.push(C.v)
v=A.b([],d)
for(a1=a1.r,u=a1.length,j=0;j<a1.length;a1.length===u||(0,A.w)(a1),++j){g=a1[j]
v.push(A.y(A.b([new B.SV(g.c,160,e),A.c(B.a34(g.b),e,e,e,e,e,e,e,e,e)],d),C.w,e,C.d,C.e,0,C.f))}x.push(A.a4(C.x,v,C.z,e,0,12))
x.push(C.v)
x.push(A.c(h.d,e,e,e,e,e,w,e,e,e))
if(!h.e)x.push(A.c(A.a("Foto\u011fraftan ko\u015ful de\u011ferlendirmesi hen\xfcz yok; sonu\xe7 poz ve tarih gibi \xe7ekim bilgilerine dayan\u0131r.",e),e,e,e,e,e,w,e,e,e))
C.c.v(a0,A.b([C.G,A.aS(new A.G(C.K,A.y(x,C.m,e,C.d,C.e,0,C.f),e),e,e,e,D.c3X,C.B,e)],d))}return A.y(a0,C.A,e,C.d,C.e,0,C.f)},
$S:1966}
B.c4i.prototype={
$0(){return this.a.a6w(this.b)},
$S:0}
B.c4j.prototype={
$1(d){var x=this.a
return x.j(new B.c4h(x,d,this.b))},
$S:17}
B.c4h.prototype={
$0(){var x,w=this
if(w.b===!0){x=w.a.e
if(x.a<2)x.J(0,w.c.a)}else w.a.e.R(0,w.c.a)},
$S:0}
B.c4k.prototype={
$0(){return this.a.pZ(this.b)},
$S:0}
B.dl3.prototype={
$0(){return this.a},
$S:1967}
B.dl4.prototype={
$0(){return this.a.gjm().e?this.b:null},
$S:550}
B.dlb.prototype={
$1(d){var x=this.a
return x.j(new B.dla(x,d,this.b))},
$S:2}
B.dla.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjm()
if(r.b){x=A.a0(q.gjm().a,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjm().a,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bXR(x)},
$S:0}
B.dlc.prototype={
$1(d){var x=this.a
return x.j(new B.dl9(x,d,this.b))},
$S:2}
B.dl9.prototype={
$0(){var x,w,v,u,t,s,r=this,q=r.a,p=q.gjm()
if(r.b){x=A.a0(q.gjm().b,y.N)
x.push(r.c)}else{x=A.b([],y.s)
for(w=q.gjm().b,v=w.length,u=r.c,t=0;t<w.length;w.length===v||(0,A.w)(w),++t){s=w[t]
if(s!==u)x.push(s)}}return q.d=p.bXY(x)},
$S:0}
B.dld.prototype={
$1(d){var x=this.a
return x.j(new B.dl8(x,d))},
$S:17}
B.dl8.prototype={
$0(){var x=this.a,w=x.gjm(),v=this.b===!0
return x.d=w.aRM(v,v&&null)},
$S:0}
B.dle.prototype={
$1(d){var x=this.a
return x.j(new B.dl7(x,d))},
$S:2}
B.dl7.prototype={
$0(){var x=this.a
return x.d=x.gjm().aRH(this.b)},
$S:0}
B.dlf.prototype={
$1(d){var x=this.a
return x.j(new B.dl6(x,d))},
$S:2}
B.dl6.prototype={
$0(){var x=this.a
return x.d=x.gjm().bXU(this.b)},
$S:0}
B.dlg.prototype={
$1(d){var x=this.a
return x.j(new B.dl5(x,d))},
$S:52}
B.dl5.prototype={
$0(){var x=this.a
return x.d=x.gjm().bYz(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a.installInstanceTearOff
x(B.atX.prototype,"galu","a4K",4)
var u
w(u=B.ath.prototype,"gBX","hH",1)
x(u,"gbcN","ZG",5)
v(u,"gbcu",0,0,null,["$1$photo","$0"],["zN","bcv"],6,0,0)
w(u,"gbFy","os",0)
w(u,"gbc4","ZE",0)
x(u=B.anw.prototype,"gbTP","Ud",7)
w(u,"gbcs","bct",1)
w(u,"gUe","mC",0)
w(B.any.prototype,"gBX","hH",1)
w(B.ahN.prototype,"gBX","hH",1)
w(B.ahL.prototype,"gUe","mC",0)
w(u=B.aiF.prototype,"gBX","hH",1)
w(u,"gbTQ","BY",0)
w(u=B.arG.prototype,"gUe","mC",0)
w(u,"gblM","P5",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Yn,B.zy])
w(B.KG,A.iI)
x(A.D,[B.K6,B.atg,B.Kt,B.anx,B.SV,B.ahM,B.Kd,B.aiE,B.arF])
x(A.F,[B.atX,B.ath,B.anw,B.any,B.aTG,B.ahN,B.ahL,B.aiF,B.arG])
x(A.dq,[B.dEG,B.dEJ,B.dEL,B.dEI,B.dEH,B.dzo,B.dzk,B.dzl,B.dzi,B.dzj,B.dzu,B.dzv,B.dzp,B.cmK,B.cNf,B.cNe,B.cNg,B.cNh,B.cNl,B.cNo,B.cNk,B.cNj,B.cNq,B.cNi,B.cNr,B.cNt,B.cNv,B.cNw,B.bSs,B.bSw,B.bSt,B.bSk,B.bSl,B.bSn,B.bSm,B.bSq,B.c4d,B.c4e,B.c4f,B.c4g,B.c4a,B.c4b,B.c4q,B.c4p,B.c4t,B.c4o,B.c4n,B.c4m,B.c4l,B.c4i,B.c4h,B.c4k,B.dl3,B.dl4,B.dla,B.dl9,B.dl8,B.dl7,B.dl6,B.dl5])
x(A.d1,[B.dEK,B.dzh,B.dzm,B.dzn,B.dzg,B.dzq,B.dzr,B.dzs,B.cmJ,B.cNs,B.cNn,B.cNp,B.cNx,B.cNu,B.d3Q,B.bSv,B.bSu,B.bSo,B.bSp,B.c4c,B.c4r,B.c4s,B.c4u,B.c4v,B.c4w,B.c4x,B.c4j,B.dlb,B.dlc,B.dld,B.dle,B.dlf,B.dlg])
x(A.ej,[B.dzw,B.dzt,B.cNm,B.cNy,B.d3R,B.bSx,B.c4y])
x(A.N,[B.aN7,B.b_L])})()
A.cV(b.typeUniverse,JSON.parse('{"atg":{"D":[],"r":[]},"Kt":{"D":[],"r":[]},"anx":{"D":[],"r":[]},"SV":{"D":[],"r":[]},"ahM":{"D":[],"r":[]},"Kd":{"D":[],"r":[]},"aiE":{"D":[],"r":[]},"arF":{"D":[],"r":[]},"K6":{"D":[],"r":[]},"atX":{"F":["K6"]},"ath":{"F":["atg"]},"aN7":{"N":[],"r":[]},"b_L":{"N":[],"r":[]},"anw":{"F":["Kt"]},"any":{"F":["anx"]},"aTG":{"F":["SV"]},"ahN":{"F":["ahM"]},"ahL":{"F":["Kd"]},"aiF":{"F":["aiE"]},"arG":{"F":["arF"]}}'))
var y=(function rtii(){var x=A.T
return{T:x("pU"),f:x("jK"),r:x("az<k>"),c:x("az<E>"),W:x("z<wi>"),I:x("z<az<k>>"),t:x("z<az<E>>"),n:x("z<zy>"),s:x("z<k>"),p:x("z<r>"),G:x("zy"),z:x("tc"),w:x("hu"),K:x("R"),k:x("ex<u<pU>>"),V:x("ex<u<wi>>"),P:x("ex<u<tc>>"),l:x("ex<u<AH>>"),m:x("ex<ES>"),v:x("V<k>"),N:x("k"),O:x("e<k>"),o:x("ahu"),y:x("C"),A:x("@"),S:x("E"),X:x("R?"),E:x("Yn?"),U:x("+(m3,k,Yn)?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.an1=new A.aU(0,1/0,0,820)
D.ax1=new A.ay(0,0,12,0)
D.aCU=new A.U(61818,"MaterialIcons",!1)
D.Es=new A.U(63165,"MaterialIcons",!1)
D.aEK=new A.U(983193,"MaterialIcons",!1)
D.aFw=new A.U(984725,"MaterialIcons",!1)
D.aCv=new A.U(61352,"MaterialIcons",!1)
D.aGg=new A.aI(D.aCv,null,null,null,null)
D.aEb=new A.U(63160,"MaterialIcons",!1)
D.aGo=new A.aI(D.aEb,null,null,null,null)
D.aGF=new A.aI(D.Es,null,null,null,null)
D.aFc=new A.U(983659,"MaterialIcons",!1)
D.aHe=new A.aI(D.aFc,null,null,null,null)
D.aJm=new A.bS(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aNC=x([200,500],A.T("z<E>"))
D.aDC=new A.U(62541,"MaterialIcons",!1)
D.K7=new B.KG("Bug\xfcn",D.aDC,0,"today")
D.cyY=new B.KG("\xd6\u011f\xfcnler",C.i3,1,"meals")
D.cyW=new B.KG("Hareket",D.Es,2,"activity")
D.cyV=new B.KG("V\xfccut foto\u011fraflar\u0131",C.Ed,3,"body")
D.cyX=new B.KG("Ayarlar",C.wL,4,"settings")
D.aXo=x([D.K7,D.cyY,D.cyW,D.cyV,D.cyX],A.T("z<KG>"))
D.b_O=x([],y.W)
D.b_P=x([],A.T("z<H9>"))
D.b4S=x(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],y.s)
D.bQP=new A.e("activity-editor",y.O)
D.bRu=new A.e("act-intensity",y.O)
D.bTd=new A.e("activity-add",y.O)
D.bTn=new A.e("wellness-add-activity",y.O)
D.bVC=new A.e("meal-photo-continue",y.O)
D.bXl=new A.e("body-consent-save",y.O)
D.bZ7=new A.e("meal-type",y.O)
D.c_1=new A.e("body-upload",y.O)
D.c_G=new A.e("wellness-prev-day",y.O)
D.c13=new A.e("pref-weight",y.O)
D.c1G=new A.e("wellness-error",y.O)
D.c2A=new A.e("meal-note",y.O)
D.c2C=new A.e("act-duration",y.O)
D.c2G=new A.e("body-consent",y.O)
D.c2Q=new A.e("meal-manual-add",y.O)
D.c30=new A.e("wellness-delete-all",y.O)
D.c3T=new A.e("pref-retention",y.O)
D.c3X=new A.e("body-compare-result",y.O)
D.c40=new A.e("wellness-day",y.O)
D.c4s=new A.e("meal-manual",y.O)
D.c5_=new A.e("act-steps",y.O)
D.c6P=new A.e("meal-editor",y.O)
D.c8_=new A.e("wellness-allergen-warnings",y.O)
D.c99=new A.e("wellness-view",y.O)
D.c9a=new A.e("wellness-week",y.O)
D.cai=new A.e("act-save",y.O)
D.cbv=new A.e("wellness-add-meal",y.O)
D.cd1=new A.e("wellness-photo-meal",y.O)
D.cfb=new A.e("pref-body-consent",y.O)
D.cgM=new A.e("meal-save",y.O)
D.ckq=new A.e("act-kind",y.O)
D.cl0=new A.e("meal-food-search",y.O)
D.clO=new A.e("meal-preview",y.O)
D.cmt=new A.e("body-gate",y.O)
D.cne=new A.e("meal-photo-result",y.O)
D.cnA=new A.e("pref-photo-consent",y.O)
D.coq=new A.e("body-adult",y.O)
D.cps=new A.e("act-distance",y.O)
D.cpA=new A.e("photo-consent-grant",y.O)
D.cq4=new A.e("pref-water",y.O)
D.cqc=new A.e("body-compare",y.O)
D.cqZ=new A.e("pref-save",y.O)
D.crA=new A.e("meal-manual-name",y.O)
D.csG=new A.e("pref-adult",y.O)
D.cuY=new A.e("wellness-next-day",y.O)
D.cvA=new B.ahM(null)})()};
(a=>{a["FrHMDrJYvcs8WO97PEPTyLj/I7I="]=a.current})($__dart_deferred_initializers__);