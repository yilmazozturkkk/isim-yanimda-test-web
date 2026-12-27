((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,F,K,G,L,B={
eNd(d){var x=d==null?"":d,w=x.toLowerCase()
if(w.length===0)return null
x=A.a4("d\xf6n\xfc\u015f y\xfck|arac\u0131m|ara\xe7(\u0131m)? i\xe7in|y\xfck (bul|ar\u0131yorum)|ta\u015f\u0131y\u0131c\u0131y\u0131m|nakliyeciyim|bo\u015f (ara\xe7|d\xf6n\xfcyorum)",!0,!1)
if(x.b.test(w))return D.a4_
return D.ys},
eu0(d,e,f){return new B.BP(e,d,f,null)},
e7c(d,e){return A.S(d,!1).b5(A.ch(new B.bnC(e,null),!1,D.bHm,y.H))},
JW(d){return C.b.N(C.h.m(A.ae(d)),2,"0")+"."+C.b.N(C.h.m(A.a7(d)),2,"0")+"."+A.ab(d)},
dGt(d,e){var x,w,v,u,t=(C.i.ac(d)===d?C.i.ag(d,0):C.i.ag(d,2)).split("."),s=new A.dZ(""),r=t[0]
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&C.h.a8(x-w,3)===0)v=s.a=v+"."
v+=r[w]
s.a=v}u=t.length>1?","+t[1]:""
return s.m(0)+u+" "+e},
edC(d){var x
if(d>=1000){x=C.h.a8(d,1000)===0?0:1
x=A.a("{x} ton",A.k(["x",C.i.ag(d/1000,x)],y.N,y.X))}else x=""+d+" kg"
return x},
K9(d,e){var x=null,w=A.dp(d)
return w==null?x:w.ab(A.aS(x,x,x,x,x,C.j,x,A.c(e,x,x,x,x,x,x,x,x,x),x,C.H,x,x,x,x,x,x,x,x,x,x))},
A1(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.as){x=A.a("Ak\u0131ll\u0131 Ta\u015f\u0131ma sunucu bile\u015fenleri bu ortamda kurulu de\u011fil.",null)
break A}if(d instanceof A.b1){x=A.a("Oturumunuz sona erdi. L\xfctfen yeniden giri\u015f yap\u0131n.",null)
break A}if(d instanceof A.a3){w=d.a
x=w
break A}}return x},
eiD(d,e){return A.eV(d,null,new B.dTb(e),"Kapat",!0,A.a("Teklif ver: {route}",A.k(["route",e.gKV()],y.N,y.X)),y.y)},
au7(d,e,f){var x=0,w=A.q(y.y),v,u
var $async$au7=A.m(function(g,h){if(g===1)return A.n(h,w)
for(;;)switch(x){case 0:x=3
return A.h(A.cN(null,null,!0,null,new B.dEt(e,f,d),d,null,!0,!0,y.y),$async$au7)
case 3:u=h
v=u==null?!1:u
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$au7,w)},
eH5(d,e){var x=E.mP(d),w=A.j(d).e
w===$&&A.d()
return A.eV(d,null,new B.dGB(x,e),"Kapat",!1,A.i(w,"logistics.uygunTasiyicilar",null),y.H)},
eH6(d,e,f){var x=E.mP(d),w=A.j(d).e
w===$&&A.d()
return A.eV(d,null,new B.dGG(x,e,d,f),"Kapat",!1,A.i(w,"logistics.gelenTeklifler",null),y.H)},
eIp(){var x=null,w=y.N
return A.k(["available",A.a("M\xfcsait",x),"busy",A.a("Me\u015fgul",x),"maintenance",A.a("Bak\u0131mda",x),"inactive",A.a("Pasif",x)],w,w)},
e_S(d,e,f,g){var x=E.mP(d),w=f?A.a("D\xf6n\xfc\u015f y\xfckleri",null):A.a("Bana uygun y\xfckler",null)
return A.eV(d,null,new B.dI7(x,f,e,g),"Kapat",!1,w,y.H)},
eeS(d,e){var x=E.mP(d),w=e==null?A.a("Ara\xe7 ekle",null):A.a("Arac\u0131 d\xfczenle",null)
return A.eV(d,null,new B.dI8(x,e),"Kapat",!0,w,y.y)},
eeE(){var x=null,w=y.N
return A.k(["vehicle_assigned",A.a("Ara\xe7 ve s\xfcr\xfcc\xfc ata",x),"loading",A.a("Y\xfckleme ba\u015flad\u0131",x),"picked_up",A.a("Y\xfck\xfc teslim ald\u0131m",x),"in_transit",A.a("Yola \xe7\u0131kt\u0131",x),"delayed",A.a("Gecikme bildir",x),"delivered",A.a("Teslim ettim",x),"confirmed",A.a("Teslimat\u0131 do\u011frula",x),"completed",A.a("\u0130\u015flemi tamamla",x),"cancelled",A.a("Ta\u015f\u0131may\u0131 iptal et",x),"disputed",A.a("\u0130tiraz a\xe7",x),"failed",A.a("Teslimat ba\u015far\u0131s\u0131z",x)],w,w)},
eFO(d,e){var x=E.mP(d),w=A.j(d).e
w===$&&A.d()
return A.eV(d,null,new B.dFw(x,e,d),"Kapat",!1,A.i(w,"logistics.tasimaGecmisi",null),y.H)},
dDd:function dDd(d){this.a=d},
dDc:function dDc(d){this.a=d},
nD:function nD(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
pE:function pE(d,e,f){this.c=d
this.a=e
this.b=f},
BP:function BP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bnC:function bnC(d,e){this.a=d
this.b=e},
alN:function alN(){var _=this
_.e=_.d=$
_.f=0
_.c=_.a=null},
cKu:function cKu(d){this.a=d},
cKt:function cKt(d,e,f){this.a=d
this.b=e
this.c=f},
cKs:function cKs(d,e){this.a=d
this.b=e},
cKA:function cKA(d){this.a=d},
cKv:function cKv(d,e){this.a=d
this.b=e},
cKw:function cKw(d){this.a=d},
cKx:function cKx(d){this.a=d},
cKy:function cKy(d){this.a=d},
cKz:function cKz(d){this.a=d},
lI:function lI(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.$ti=i},
a0I:function a0I(d,e,f,g){var _=this
_.d=$
_.aQ$=d
_.bk$=e
_.aS$=f
_.c=_.a=null
_.$ti=g},
d7R:function d7R(d){this.a=d},
d7S:function d7S(d){this.a=d},
uF:function uF(d,e,f){this.c=d
this.d=e
this.a=f},
oT:function oT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
iP:function iP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
RH:function RH(d,e){this.c=d
this.a=e},
aVQ:function aVQ(){var _=this
_.c=_.a=_.e=_.d=null},
cX1:function cX1(d){this.a=d},
cX0:function cX0(d,e){this.a=d
this.b=e},
cX_:function cX_(d){this.a=d},
cWZ:function cWZ(d,e){this.a=d
this.b=e},
DT:function DT(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
a02:function a02(d,e,f){this.c=d
this.d=e
this.a=f},
b_K:function b_K(d,e){this.c=d
this.a=e},
djG:function djG(d){this.a=d},
DR:function DR(d,e){this.c=d
this.a=e},
aZv:function aZv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dc5:function dc5(d){this.a=d},
dc6:function dc6(d,e){this.a=d
this.b=e},
aVB:function aVB(d,e,f){this.c=d
this.d=e
this.a=f},
cWk:function cWk(d,e){this.a=d
this.b=e},
cWf:function cWf(d,e){this.a=d
this.b=e},
apA:function apA(d,e){this.c=d
this.a=e},
aZU:function aZU(d,e,f,g){var _=this
_.r=_.f=_.e=_.d=null
_.w=d
_.x=e
_.y=f
_.z=null
_.Q=g
_.ax=_.at=_.as=!1
_.c=_.a=_.ay=null},
dfk:function dfk(d){this.a=d},
dfl:function dfl(d,e,f){this.a=d
this.b=e
this.c=f},
dfC:function dfC(d){this.a=d},
dfB:function dfB(d){this.a=d},
dfs:function dfs(d){this.a=d},
dfr:function dfr(d,e){this.a=d
this.b=e},
dft:function dft(d){this.a=d},
dfq:function dfq(d,e){this.a=d
this.b=e},
dfu:function dfu(d){this.a=d},
dfp:function dfp(d,e){this.a=d
this.b=e},
dfv:function dfv(d){this.a=d},
dfo:function dfo(d,e){this.a=d
this.b=e},
dfw:function dfw(d,e){this.a=d
this.b=e},
dfn:function dfn(d,e){this.a=d
this.b=e},
dfx:function dfx(d){this.a=d},
dfy:function dfy(d){this.a=d},
dfm:function dfm(d){this.a=d},
dfz:function dfz(d,e,f){this.a=d
this.b=e
this.c=f},
dfA:function dfA(d){this.a=d},
dTb:function dTb(d){this.a=d},
RC:function RC(d,e){this.c=d
this.a=e},
aVj:function aVj(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.y=_.x=$
_.z=3
_.as=_.Q=null
_.at=i
_.ax=j
_.ay=!1
_.c=_.a=_.ch=null},
cTf:function cTf(d){this.a=d},
cTe:function cTe(d,e){this.a=d
this.b=e},
cSX:function cSX(d){this.a=d},
cSY:function cSY(d,e){this.a=d
this.b=e},
cT7:function cT7(d){this.a=d},
cT1:function cT1(d,e){this.a=d
this.b=e},
cT4:function cT4(){},
cT5:function cT5(d){this.a=d},
cT3:function cT3(d,e){this.a=d
this.b=e},
cT6:function cT6(d,e){this.a=d
this.b=e},
cT2:function cT2(d,e){this.a=d
this.b=e},
cT8:function cT8(){},
cT9:function cT9(d){this.a=d},
cT0:function cT0(d,e){this.a=d
this.b=e},
cTa:function cTa(d,e){this.a=d
this.b=e},
cT_:function cT_(d,e,f){this.a=d
this.b=e
this.c=f},
cTb:function cTb(d){this.a=d},
cSZ:function cSZ(d,e){this.a=d
this.b=e},
cTc:function cTc(d){this.a=d},
cTd:function cTd(d){this.a=d},
anu:function anu(d,e){this.c=d
this.a=e},
anv:function anv(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.d=d
_.e=null
_.r=_.f="TR"
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i
_.as=j
_.at="genel"
_.ax=null
_.ay=k
_.ch=l
_.CW=m
_.cx=n
_.cy=o
_.dy=_.dx=_.db=null
_.fr="offer"
_.fx="TRY"
_.fy=p
_.c=_.a=_.go=null},
d0v:function d0v(d){this.a=d},
d0x:function d0x(){},
d0w:function d0w(d,e){this.a=d
this.b=e},
d0U:function d0U(d){this.a=d},
d0V:function d0V(d){this.a=d},
d0X:function d0X(d){this.a=d},
d0W:function d0W(d){this.a=d},
d0K:function d0K(d){this.a=d},
d0G:function d0G(d,e){this.a=d
this.b=e},
d0L:function d0L(d){this.a=d},
d0F:function d0F(d,e){this.a=d
this.b=e},
d0Z:function d0Z(d){this.a=d},
d0Y:function d0Y(d,e){this.a=d
this.b=e},
d0P:function d0P(d){this.a=d},
d0E:function d0E(d,e){this.a=d
this.b=e},
d0Q:function d0Q(){},
d0R:function d0R(){},
d0S:function d0S(d){this.a=d},
d0D:function d0D(d,e){this.a=d
this.b=e},
d0T:function d0T(d){this.a=d},
d10:function d10(d){this.a=d},
d1_:function d1_(d){this.a=d},
d0H:function d0H(d){this.a=d},
d0C:function d0C(d,e){this.a=d
this.b=e},
d0I:function d0I(d){this.a=d},
d0B:function d0B(d,e){this.a=d
this.b=e},
d0J:function d0J(d){this.a=d},
d0A:function d0A(d,e){this.a=d
this.b=e},
d0M:function d0M(d){this.a=d},
d0z:function d0z(d,e){this.a=d
this.b=e},
d0N:function d0N(){},
d0O:function d0O(d){this.a=d},
d0y:function d0y(d,e){this.a=d
this.b=e},
aUV:function aUV(d,e,f){this.c=d
this.d=e
this.a=f},
cPD:function cPD(d){this.a=d},
cPC:function cPC(d,e){this.a=d
this.b=e},
cPy:function cPy(d,e,f){this.a=d
this.b=e
this.c=f},
cPz:function cPz(d,e){this.a=d
this.b=e},
cPA:function cPA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPB:function cPB(d){this.a=d},
dEt:function dEt(d,e,f){this.a=d
this.b=e
this.c=f},
dEq:function dEq(d){this.a=d},
dEr:function dEr(d){this.a=d},
dGB:function dGB(d,e){this.a=d
this.b=e},
dGz:function dGz(d,e){this.a=d
this.b=e},
dGA:function dGA(){},
dGG:function dGG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dGE:function dGE(d,e){this.a=d
this.b=e},
dGF:function dGF(d,e){this.a=d
this.b=e},
dGC:function dGC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dGD:function dGD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aUW:function aUW(d,e){this.c=d
this.a=e},
cPH:function cPH(d,e){this.a=d
this.b=e},
cPE:function cPE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPF:function cPF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPG:function cPG(d){this.a=d},
as0:function as0(d,e){this.c=d
this.a=e},
b2J:function b2J(){this.d=0
this.c=this.a=null},
dyX:function dyX(d,e){this.a=d
this.b=e},
dyW:function dyW(d){this.a=d},
dyY:function dyY(d){this.a=d},
dyT:function dyT(d,e,f){this.a=d
this.b=e
this.c=f},
dyU:function dyU(d,e,f){this.a=d
this.b=e
this.c=f},
dyV:function dyV(d,e,f){this.a=d
this.b=e
this.c=f},
b2I:function b2I(d,e,f){this.d=d
this.e=e
this.a=f},
dyS:function dyS(d){this.a=d},
dyR:function dyR(d){this.a=d},
dyP:function dyP(d){this.a=d},
dyQ:function dyQ(d,e,f){this.a=d
this.b=e
this.c=f},
dI7:function dI7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dI5:function dI5(d,e,f){this.a=d
this.b=e
this.c=f},
dI6:function dI6(d){this.a=d},
dI4:function dI4(d,e,f){this.a=d
this.b=e
this.c=f},
dI8:function dI8(d,e){this.a=d
this.b=e},
arZ:function arZ(d,e){this.c=d
this.a=e},
as_:function as_(d){var _=this
_.d=d
_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.db=null
_.dx=!1
_.c=_.a=_.dy=null},
dyt:function dyt(d){this.a=d},
dyu:function dyu(d,e){this.a=d
this.b=e},
dyD:function dyD(d){this.a=d},
dyE:function dyE(d){this.a=d},
dyC:function dyC(d,e){this.a=d
this.b=e},
dyF:function dyF(d){this.a=d},
dyB:function dyB(d,e){this.a=d
this.b=e},
dyH:function dyH(){},
dyI:function dyI(){},
dyJ:function dyJ(d){this.a=d},
dyA:function dyA(d,e){this.a=d
this.b=e},
dyK:function dyK(d){this.a=d},
dyz:function dyz(d,e){this.a=d
this.b=e},
dyL:function dyL(){},
dyM:function dyM(d,e){this.a=d
this.b=e},
dyy:function dyy(d,e){this.a=d
this.b=e},
dyN:function dyN(d){this.a=d},
dyx:function dyx(d,e){this.a=d
this.b=e},
dyO:function dyO(d,e){this.a=d
this.b=e},
dyw:function dyw(d,e,f){this.a=d
this.b=e
this.c=f},
dyG:function dyG(d,e){this.a=d
this.b=e},
dyv:function dyv(d,e,f){this.a=d
this.b=e
this.c=f},
b_D:function b_D(d){this.a=d},
dje:function dje(){},
b_C:function b_C(d,e,f){this.c=d
this.d=e
this.a=f},
dja:function dja(d){this.a=d},
djb:function djb(d,e,f){this.a=d
this.b=e
this.c=f},
djc:function djc(d,e,f){this.a=d
this.b=e
this.c=f},
djd:function djd(d,e){this.a=d
this.b=e},
dFw:function dFw(d,e,f){this.a=d
this.b=e
this.c=f},
dFu:function dFu(d,e){this.a=d
this.b=e},
dFv:function dFv(){},
Qw:function Qw(d,e){this.c=d
this.a=e},
aNV:function aNV(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
c2v:function c2v(d){this.a=d},
c2u:function c2u(d,e){this.a=d
this.b=e},
c2w:function c2w(d){this.a=d},
c2x:function c2x(d,e){this.a=d
this.b=e},
atz:function atz(){},
egU(){var x=null,w=y.N
return A.k(["tenteli",A.a("Tenteli",x),"kapali_kasa",A.a("Kapal\u0131 kasa",x),"acik_kasa",A.a("A\xe7\u0131k kasa",x),"frigorifik",A.a("Frigorifik",x),"lowbed",A.a("Lowbed",x),"konteyner",A.a("Konteyner",x),"tanker",A.a("Tanker",x),"mega",A.a("Mega",x)],w,w)},
dPv(){var x=null,w=y.N
return A.k(["genel",A.a("Genel kargo",x),"paletli",A.a("Paletli",x),"dokme",A.a("D\xf6kme",x),"soguk_zincir",A.a("So\u011fuk zincir",x),"tehlikeli",A.a("Tehlikeli madde (ADR)",x),"agir_proje",A.a("A\u011f\u0131r / proje y\xfck\xfc",x),"konteyner",A.a("Konteyner",x),"canli_hayvan",A.a("Canl\u0131 hayvan",x),"diger",A.a("Di\u011fer",x)],w,w)},
e10(){var x=null,w=y.N
return A.k(["TR",A.a("T\xfcrkiye",x),"DE",A.a("Almanya",x),"NL",A.a("Hollanda",x),"FR",A.a("Fransa",x),"IT",A.a("\u0130talya",x),"AT",A.a("Avusturya",x),"BG",A.a("Bulgaristan",x),"RO",A.a("Romanya",x),"GR",A.a("Yunanistan",x),"PL",A.a("Polonya",x),"GB",A.a("Birle\u015fik Krall\u0131k",x),"ES",A.a("\u0130spanya",x),"BE",A.a("Bel\xe7ika",x),"GE",A.a("G\xfcrcistan",x),"AZ",A.a("Azerbaycan",x),"IQ",A.a("Irak",x),"IR",A.a("\u0130ran",x)],w,w)},
egT(){var x=null,w=y.N
return A.k(["draft",A.a("Taslak",x),"sent",A.a("G\xf6nderildi",x),"viewed",A.a("G\xf6r\xfcnt\xfclendi",x),"accepted",A.a("Kabul edildi",x),"rejected",A.a("Reddedildi",x),"withdrawn",A.a("Geri \xe7ekildi",x),"expired",A.a("S\xfcresi doldu",x)],w,w)},
auS(){var x=null,w=y.N
return A.k(["planned",A.a("Planland\u0131",x),"vehicle_assigned",A.a("Ara\xe7 ve s\xfcr\xfcc\xfc belirlendi",x),"loading",A.a("Y\xfckleme ba\u015flad\u0131",x),"picked_up",A.a("Y\xfck teslim al\u0131nd\u0131",x),"in_transit",A.a("Yolda",x),"delayed",A.a("Gecikme bildirildi",x),"delivered",A.a("Teslim edildi",x),"confirmed",A.a("Teslimat do\u011fruland\u0131",x),"completed",A.a("Tamamland\u0131",x),"cancelled",A.a("\u0130ptal edildi",x),"disputed",A.a("\u0130tiraz a\xe7\u0131ld\u0131",x),"failed",A.a("Teslimat ba\u015far\u0131s\u0131z",x)],w,w)},
bnh:function bnh(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k}},D,M,E,H,N
J=c[1]
A=c[0]
C=c[2]
I=c[222]
F=c[78]
K=c[153]
G=c[174]
L=c[223]
B=a.updateHolder(c[30],B)
D=c[221]
M=c[185]
E=c[71]
H=c[224]
N=c[225]
B.nD.prototype={
R(){return"LogisticsTab."+this.b}}
B.pE.prototype={
R(){return"LogisticsRole."+this.b},
gaaa(){switch(this.a){case 0:var x=D.b1i
break
case 1:x=D.aUb
break
default:x=null}return x}}
B.BP.prototype={
B(){return new B.alN()}}
B.alN.prototype={
ga2U(){var x,w=this.d
if(w===$){x=this.a
A:{x=x.c
if(x==null)x=D.ys
break A}w=this.d=x}return w},
gSi(){var x=this.e
if(x===$){this.a.toString
x=this.e=D.yt}return x},
aBR(d){var x=this
x.j(new B.cKt(x,C.c.l(x.ga2U().gaaa(),d)?x.ga2U():C.c.hG(D.Zb,new B.cKu(d)),d))},
H4(d){this.j(new B.cKs(this,d))},
bwq(){return this.H4(null)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.D(y.m).f.c,k=y.l,j=A.b8(d,C.bm,k).w.a.a>=900,i=A.j(d).e
i===$&&A.d()
i=A.cP(m,C.ac,m,m,m,m,!0,m,A.c(A.i(i,"logistics.akilliTasima",m),m,m,m,m,m,m,m,m,m),56,1200)
if(l==null)k=new B.b_K(n.a.d,m)
else{x=n.ga2U()
w=n.gSi()
v=n.gbo9()
u=n.gSi()
t=y.O
s=j?40:16
r=j?40:16
k=A.b8(d,C.Ku,k).w
q=n.f
p=n.gSi()
switch(n.gSi().a){case 0:o=new B.aVB(n.ga2U(),v,m)
break
case 1:o=new B.apA(new B.cKw(n),m)
break
case 2:o=new B.b2I(v,new B.cKx(n),m)
break
case 3:o=new B.anu(new B.cKy(n),m)
break
case 4:o=new B.aUV(v,n.gaE1(),m)
break
case 5:o=new B.aUW(n.gaE1(),m)
break
case 6:o=new B.as0(new B.cKz(n),m)
break
case 7:o=D.cKs
break
default:o=m}k=A.y(A.b([new B.aZv(x,w,new B.cKA(n),v,m),C.qN,D.bxz,A.aA(A.cu(A.cC(new A.bM(D.aso,new A.f9(o,new A.e(""+q+"-"+p.b,t)),m),m,m),m,C.m,new A.e("logistics-body-"+u.b,t),m,new A.aB(s,20,r,32+k.w.d),m,m,C.a2),1)],y.p),C.B,m,C.d,C.e,0,C.f)}return A.ca(i,m,A.fL(!0,k,!0,C.A,!0,!1),m,D.cAK)}}
B.lI.prototype={
B(){return new B.a0I(null,null,null,this.$ti.i("a0I<1>"))},
fE(){return this.c.$0()}}
B.a0I.prototype={
aE3(){return this.j(new B.d7R(this))},
p(d){var x=this,w=x.d
if(w===$)w=x.d=x.a.fE()
return A.bU(new B.d7S(x),w,x.$ti.i("V<u<1>>"))}}
B.uF.prototype={
p(d){var x,w,v=null,u=A.x(d).ax,t=u.p2
if(t==null)t=u.k2
x=A.bg(16)
w=u.to
if(w==null){w=u.E
if(w==null)w=u.k3}return A.by(v,this.c,C.q,v,v,new A.bx(t,v,A.eZ(w,1),x,v,v,C.X),v,v,this.d,C.aJ,C.L,v,v,1/0)}}
B.oT.prototype={
p(d){var x,w,v,u=null,t=A.x(d),s=y.p,r=A.b([],s),q=this.e
if(q)r.push(A.c(this.c,u,u,u,u,u,t.ok.r,u,u,u))
x=this.d
if(x!=null){s=A.b([],s)
if(q)s.push(C.J)
q=t.ok.z
if(q==null)q=u
else{w=t.ax
v=w.rx
q=q.a1(v==null?w.k3:v)}s.push(A.c(x,u,u,u,u,u,q,u,u,u))
C.c.v(r,s)}return new A.H(C.ea,A.y(r,C.n,u,C.d,C.e,0,C.f),u)}}
B.iP.prototype={
p(d){var x,w,v,u,t,s,r=null,q=A.x(d).ax,p=this.e
if(p){x=q.Q
if(x==null)x=q.y}else{x=q.R8
if(x==null)x=q.k2}w=A.bg(999)
v=y.p
u=A.b([],v)
t=this.d
if(t!=null){s=q.rx
C.c.v(u,A.b([A.aM(t,s==null?q.k3:s,r,r,14),C.eY],v))}v=A.x(d).ok.at
if(v==null)p=r
else{if(p){p=q.as
if(p==null)p=q.z}else p=r
p=v.a1(p)}u.push(new A.f1(1,C.bi,A.c(this.c,r,r,r,r,r,p,r,r,r),r))
return A.by(r,A.al(u,C.w,r,C.d,C.I,0,r),C.q,r,r,new A.bx(x,r,r,w,r,r,C.X),r,r,r,r,C.qX,r,r,r)}}
B.RH.prototype={
B(){return new B.aVQ()},
l3(d){return this.c.$1(d)}}
B.aVQ.prototype={
Y(){var x,w=this
w.a9()
if(w.d!=null)return
x=w.c
x.toString
E.mP(x).Kl().bl(new B.cX1(w),y.P)},
p(d){var x,w,v,u,t,s,r=null,q=this.d
if(q==null||J.bI(q)<2)return C.a4
x=this.e
w=A.j(d).e
w===$&&A.d()
w=A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(w,"logistics.kiminAdina",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
v=A.b([],y.u)
for(u=J.O(q),t=y.d;u.k();){s=u.gu()
v.push(new A.ay(s.a,!0,A.c(s.b,r,r,r,r,r,r,r,r,r),C.F,r,t))}return new A.H(C.aJ,A.bD(w,x,!0,v,D.cBj,new B.cX_(this),y.T),r)}}
B.DT.prototype={
p(d){var x,w,v,u,t=this,s=null,r=A.X(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.c,s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),q=A.b([],y.u)
if(t.f){x=A.j(d).e
x===$&&A.d()
q.push(A.du(A.c(A.i(x,"logistics.tumu",s),s,s,s,s,s,s,s,s,s),!0,s,y.T))}for(x=B.e10(),x=new A.an(x,A.J(x).i("an<1,2>")).gJ(0),w=y.d;x.k();){v=x.d
u=v.a
q.push(new A.ay(u,!0,A.c(v.b+" ("+u+")",s,s,s,s,s,s,s,s,s),C.F,s,w))}return A.bD(r,t.d,!0,q,t.r,t.e,y.T)}}
B.a02.prototype={
p(d){var x,w,v,u,t,s,r,q=null,p=A.x(d),o=p.ok,n=o.Q
if(n==null)x=q
else{w=p.ax
v=w.rx
x=n.a1(v==null?w.k3:v)}n=this.c
o=A.c(n.gKV(),q,q,q,q,q,o.w,q,q,q)
w=y.p
v=A.b([new B.iP(B.JW(n.w)+" \u2013 "+B.JW(n.x),C.kn,!1,q),new B.iP(B.edC(n.as),D.Ru,!1,q)],w)
u=n.at
if(u!=null)v.push(new B.iP(C.i.ag(u,1)+" m\xb3",q,!1,q))
u=n.ax
if(u!=null&&u>0)v.push(new B.iP(A.f(u)+" palet",q,!1,q))
u=n.z
t=B.dPv().h(0,u)
v.push(new B.iP(t==null?u:t,q,!1,q))
u=n.ay
if(u!=null){t=A.Ai().h(0,u)
v.push(new B.iP(t==null?u:t,C.re,!1,q))}if(n.b!==n.d)v.push(new B.iP(A.a("Uluslararas\u0131",q),C.x_,!1,q))
u=n.CW==="fixed"&&n.cx!=null
t=y.N
s=y.X
r=n.cy
if(u){u=n.cx
u.toString
r=A.a("Sabit fiyat: {x}",A.k(["x",B.dGt(u,r)],t,s))
u=r}else u=A.a("Teklif usul\xfc ({currency})",A.k(["currency",r],t,s))
v.push(new B.iP(u,q,!0,q))
v=A.b([o,C.p,A.a8(C.x,v,C.z,q,6,6)],w)
o=n.Q
if(o!=null)C.c.v(v,A.b([C.p,A.c(o,q,q,q,q,q,q,q,q,q)],w))
o=n.ch
if(o!=null)C.c.v(v,A.b([C.J,A.c(A.a("\xd6zel gereksinim: {requirements}",A.k(["requirements",o],t,s)),q,q,q,q,q,x,q,q,q)],w))
if(this.d)o=n.go!=null||n.id!=null
else o=!1
if(o){o=n.go
if(o==null)o="-"
u=n.id
C.c.v(v,A.b([C.J,A.c(A.a("Adresler (yaln\u0131zca siz ve atanan ta\u015f\u0131y\u0131c\u0131 g\xf6r\xfcr): {x} \u2192 {x2}",A.k(["x",o,"x2",u==null?"-":u],t,s)),q,q,q,q,q,x,q,q,q)],w))}v.push(C.a1)
v.push(A.c(A.a("{shipperLabel} \xb7 {offerCount} etkin teklif",A.k(["shipperLabel",n.db,"offerCount",n.dx],t,s)),q,q,q,q,q,x,q,q,q))
return A.y(v,C.n,q,C.d,C.e,0,C.f)}}
B.b_K.prototype={
p(d){var x=null,w=A.x(d),v=y.p,u=A.b([A.c(A.a("Y\xfck sahipleri ile ta\u015f\u0131y\u0131c\u0131lar\u0131 bulu\u015fturan komple y\xfck pazaryeri",x),x,x,x,x,x,w.ok.f,x,x,x),C.v],v),t=this.c
if(t!=null&&C.b.t(t).length!==0)C.c.v(u,A.b([new A.bs(C.F6,A.a("\u0130htiyac\u0131n\u0131z: \u201c{x}\u201d. Devam etmek i\xe7in giri\u015f yap\u0131n; y\xfck ilanlar\u0131, teklifler ve ta\u015f\u0131ma kay\u0131tlar\u0131 hesab\u0131n\u0131za ba\u011fl\u0131 tutulur.",A.k(["x",C.b.t(t)],y.N,y.X)),x,x),C.v],v))
u.push(new B.DR(A.a("Yurti\xe7i ve uluslararas\u0131 komple (tam) y\xfck ilan\u0131",x),x))
u.push(new B.DR(A.a("Ara\xe7 ve filo kayd\u0131, arac\u0131n\u0131za uygun y\xfckler",x),x))
u.push(new B.DR(A.a("D\xf6n\xfc\u015f y\xfck\xfc arama",x),x))
u.push(new B.DR(A.a("Gerek\xe7esi a\xe7\u0131klanan kural tabanl\u0131 e\u015fle\u015ftirme",x),x))
u.push(new B.DR(A.a("Teklif kar\u015f\u0131la\u015ft\u0131rma ve tek ta\u015f\u0131y\u0131c\u0131ya atama",x),x))
u.push(new B.DR(A.a("Y\xfcklemeden teslimata kay\u0131tl\u0131 ta\u015f\u0131ma ad\u0131mlar\u0131",x),x))
u.push(C.c6)
v=A.j(d).e
v===$&&A.d()
u.push(A.ct(D.aLu,D.cv3,A.c(A.i(v,"logistics.girisYapVeyaHesap",x),x,x,x,x,x,x,x,x,x),new B.djG(d),x))
return A.cu(A.cC(new A.bM(C.hZ,A.y(u,C.n,x,C.d,C.e,0,C.f),x),x,x),x,C.m,x,x,C.cN,x,x,C.a2)}}
B.DR.prototype={
p(d){var x=null
return new A.H(C.et,A.al(A.b([A.aM(C.ik,A.x(d).ax.b,x,x,18),C.ae,A.aA(A.c(this.c,x,x,x,x,x,x,x,x,x),1)],y.p),C.n,x,C.d,C.e,0,x),x)}}
B.aZv.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.b([],y.c)
for(x=y.W,w=0;w<2;++w){v=D.Zb[w]
m.push(new A.cZ(v,n,A.c(A.a(v.c,n),n,n,n,n,n,n,n,n,n),x))}x=o.c
u=y.E
u=A.jJ(!1,D.chN,new B.dc5(o),m,A.bQ([x],u),!0,u)
m=y.p
t=A.b([],m)
for(x=x.gaaa(),s=x.length,r=y.O,q=o.d,w=0;w<s;++w){p=x[w]
t.push(new A.H(C.qV,A.cU(A.aM(p.d,n,n,n,18),new A.e("logistics-tab-"+p.b,r),A.c(A.a(p.c,n),n,n,n,n,n,n,n,n,n),n,new B.dc6(o,p),p===q,n,n),n))}return new A.H(C.OY,A.y(A.b([u,C.ao,A.cu(A.al(t,C.w,n,C.d,C.e,0,n),n,C.m,n,n,n,n,n,C.bB)],m),C.n,n,C.d,C.e,0,C.f),n)}}
B.aVB.prototype={
p(d){var x,w=null,v="Ta\u015f\u0131malar\u0131m",u=this.c
switch(u.a){case 0:x=A.b([new A.bh(D.GU,A.a("Y\xfck yay\u0131nla",w),A.a("G\xfczerg\xe2h, y\xfck ve tarih bilgisini ad\u0131m ad\u0131m girin.",w)),new A.bh(D.GV,A.a("Y\xfcklerim ve gelen teklifler",w),A.a("Uygun ta\u015f\u0131y\u0131c\u0131lar\u0131 gerek\xe7eleriyle g\xf6r\xfcn, teklifleri kar\u015f\u0131la\u015ft\u0131r\u0131n.",w)),new A.bh(D.mz,A.a(v,w),A.a("Y\xfckleme, yol ve teslimat ad\u0131mlar\u0131n\u0131 izleyin; teslimat\u0131 do\u011frulay\u0131n.",w))],y.b)
break
case 1:x=A.b([new A.bh(D.yu,A.a("Ara\xe7lar\u0131m ve filom",w),A.a("Ara\xe7 ekleyin, arac\u0131n\u0131za uygun y\xfckleri g\xf6r\xfcn.",w)),new A.bh(D.a41,A.a("Y\xfck ara",w),A.a("\xdclke, \u015fehir, tarih, ara\xe7 ve y\xfck t\xfcr\xfcne g\xf6re filtreleyin.",w)),new A.bh(D.a40,A.a("D\xf6n\xfc\u015f y\xfckleri",w),A.a("Arac\u0131n bo\u015falaca\u011f\u0131 yerden d\xf6nmek istedi\u011finiz yere giden y\xfckler.",w)),new A.bh(D.t9,A.a("G\xf6nderdi\u011fim teklifler",w),A.a("Taslak, g\xf6nderilen, kabul edilen ve s\xfcresi dolan teklifler.",w)),new A.bh(D.mz,A.a(v,w),A.a("Ara\xe7/s\xfcr\xfcc\xfc atay\u0131n, y\xfckleme ve teslimat ad\u0131mlar\u0131n\u0131 kaydedin.",w))],y.b)
break
default:x=w}u=u===D.ys?A.a("Y\xfck\xfcn\xfcz i\xe7in do\u011fru ta\u015f\u0131y\u0131c\u0131",w):A.a("Arac\u0131n\u0131z i\xe7in do\u011fru y\xfck",w)
return A.y(A.b([new B.oT(u,A.a("\u0130lk s\xfcr\xfcm: yurti\xe7i ve uluslararas\u0131 komple (tam) y\xfck. E\u015fle\u015ftirme kural tabanl\u0131d\u0131r ve her \xf6neri gerek\xe7esiyle g\xf6sterilir.",w),!0,w),A.fH(new B.cWk(this,x)),C.c6,new A.bs(C.ij,A.a('Bu s\xfcr\xfcmde ta\u015f\u0131y\u0131c\u0131 ve i\u015fletme belgeleri (ruhsat, yetki belgesi, sigorta) do\u011frulanmaz; hi\xe7bir ta\u015f\u0131y\u0131c\u0131 "do\u011frulanm\u0131\u015f" olarak g\xf6sterilmez. G\xfcmr\xfck ve s\u0131n\u0131r \xf6tesi mevzuat kontrol\xfc yap\u0131lmaz. \xd6deme platform \xfczerinden al\u0131nmaz.',w),w,w)],y.p),C.B,w,C.d,C.e,0,C.f)}}
B.apA.prototype={
B(){var x=$.F()
return new B.aZU(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),D.b94)},
c1f(){return this.c.$0()}}
B.aZU.prototype={
q(){var x=this,w=x.w,v=w.G$=$.F()
w.F$=0
w=x.x
w.G$=v
w.F$=0
w=x.y
w.G$=v
w.F$=0
x.S()},
Rp(d){return this.bHS(d)},
ajn(){return this.Rp(!1)},
bHS(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Rp=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:u.j(new B.dfk(u))
t=u.c
t.toString
t=E.mP(t)
s=u.d
r=C.b.t(u.w.a.a)
if(r.length===0)r=null
q=u.e
p=C.b.t(u.x.a.a)
if(p.length===0)p=null
o=u.z
n=u.f
m=u.r
l=A.b4(C.b.t(u.y.a.a),null)
k=d&&J.dB(u.Q)?J.xi(u.Q):null
x=3
return A.h(t.atn(new B.bnh(s,r,q,p,o,n,m,l),k,20),$async$Rp)
case 3:j=f
if(u.c==null){x=1
break}u.j(new B.dfl(u,j,d))
case 1:return A.o(v,w)}})
return A.p($async$Rp,w)},
al(){this.aq()
$.aR.id$.push(new B.dfC(this))},
p(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m="logistics.tumu",l=new B.dfB(A.b8(d,C.bm,y.l).w.a.a>=700),k=A.a("Y\xfck ara",n),j=A.a("Yaln\u0131zca teklife a\xe7\u0131k y\xfckler. A\xe7\u0131k adres ve ileti\u015fim bilgisi, teklifiniz kabul edilene kadar g\xf6sterilmez.",n),i=A.j(d).e
i===$&&A.d()
i=A.i(i,"logistics.yuklemeUlkesi",n)
x=o.d
w=A.j(d).e
w===$&&A.d()
w=l.$2(new B.DT(i,x,new B.dfs(o),!0,n,n),A.Z(n,C.l,!1,n,!0,C.j,n,A.a_(),o.w,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(w,"logistics.yuklemeSehri",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.r,n,n,n,n))
x=A.j(d).e
x===$&&A.d()
x=A.i(x,"logistics.bosaltmaUlkesi",n)
i=o.e
v=A.j(d).e
v===$&&A.d()
v=l.$2(new B.DT(x,i,new B.dft(o),!0,n,n),A.Z(n,C.l,!1,n,!0,C.j,n,A.a_(),o.x,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(v,"logistics.bosaltmaSehri",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.r,n,n,n,n))
i=o.f
x=A.j(d).e
x===$&&A.d()
x=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(x,"logistics.aracTipi",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.j(d).e
u===$&&A.d()
t=y.T
s=y.u
u=A.b([A.du(A.c(A.i(u,m,n),n,n,n,n,n,n,n,n,n),!0,n,t)],s)
for(r=A.Ai(),r=new A.an(r,A.J(r).i("an<1,2>")).gJ(0),q=y.d;r.k();){p=r.d
u.push(new A.ay(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.F,n,q))}i=A.bD(x,i,!0,u,n,new B.dfu(o),t)
x=o.r
u=A.j(d).e
u===$&&A.d()
u=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(u,"logistics.yukTuru",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
r=A.j(d).e
r===$&&A.d()
s=A.b([A.du(A.c(A.i(r,m,n),n,n,n,n,n,n,n,n,n),!0,n,t)],s)
for(r=B.dPv(),r=new A.an(r,A.J(r).i("an<1,2>")).gJ(0);r.k();){p=r.d
s.push(new A.ay(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.F,n,q))}i=l.$2(i,A.bD(u,x,!0,s,n,new B.dfv(o),t))
x=A.b([$.ave()],y.V)
u=A.j(d).e
u===$&&A.d()
x=A.Z(n,C.l,!1,n,!0,C.j,n,A.a_(),o.y,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(u,"logistics.araciminKapasitesiKgEn",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,x,n,n,C.a7,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.r,n,n,n,n)
u=o.z
x=l.$2(x,A.c5(G.dy,n,A.c(u==null?A.a("Y\xfckleme tarihi: t\xfcm\xfc",n):A.a("Tarih: {x}",A.k(["x",B.JW(u)],y.N,y.X)),n,n,n,n,n,n,n,n,n),new B.dfw(o,d),n))
u=o.as?n:new B.dfx(o)
t=A.j(d).e
t===$&&A.d()
u=A.ct(C.cE,D.c8q,A.c(A.i(t,"logistics.ara",n),n,n,n,n,n,n,n,n,n),u,n)
t=o.as?n:new B.dfy(o)
s=A.j(d).e
s===$&&A.d()
r=y.p
t=A.b([new B.oT(k,j,!0,n),w,C.v,v,C.v,i,C.v,x,C.v,A.a8(C.x,A.b([u,A.a0(A.c(A.i(s,"logistics.filtreleriTemizle",n),n,n,n,n,n,n,n,n,n),n,n,n,t,n,n)],r),C.ab,n,4,8),C.G],r)
k=o.ay
if(k!=null)t.push(new A.bs(C.b6,k,n,n))
else if(o.as&&J.ck(o.Q)){k=A.j(d).e
k===$&&A.d()
t.push(new A.hd(A.i(k,"logistics.yuklerAraniyor",n),n))}else if(o.ax&&J.ck(o.Q)){k=A.j(d).e
k===$&&A.d()
t.push(new A.bs(C.R,A.i(k,"logistics.buOlcutlereUyanAcik",n),n,new A.e("logistics-search-empty",y.O)))}else{k=A.b([],r)
for(j=J.O(o.Q),i=y.f,x=y.O;j.k();){w=j.gu()
v=w.a
u=A.b([new B.a02(w,!1,n),C.ao],r)
if(w.dy)u.push(new B.iP(A.a("Sizin ilan\u0131n\u0131z",n),n,!1,n))
else{s=d.D(i)
s=s==null?n:s.f
s=(s==null?$.aV():s).e
s===$&&A.d()
u.push(A.qV(I.ot,n,A.c(A.i(s,"logistics.teklifVer",n),n,n,n,n,n,n,n,n,n),new B.dfz(o,d,w)))}k.push(new B.uF(A.y(u,C.n,n,C.d,C.e,0,C.f),new A.e("load-"+v,x),n))}if(o.at){j=o.as?n:new B.dfA(o)
i=A.j(d).e
i===$&&A.d()
k.push(A.cC(A.cA(!1,A.c(A.i(i,"logistics.dahaFazlaYukle",n),n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,j,n,n),n,n))}C.c.v(t,k)}return A.y(t,C.B,n,C.d,C.e,0,C.f)}}
B.RC.prototype={
B(){var x=$.F()
return new B.aVj(new A.c2(null,y.w),new A.L(C.y,x),new A.L(new A.aj("3",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x),D.XC,A.aN(y.N))}}
B.aVj.prototype={
gazt(){var x=this.x
return x===$?this.x=this.a.c.cy:x},
gair(){var x=this,w=x.y
if(w===$)w=x.y=x.a.c.w.eu(new A.aD(Date.now(),0,!1))?new A.aD(Date.now(),0,!1):x.a.c.w
return w},
Y(){this.a9()
var x=this.c
x.toString
E.mP(x).z0().bl(new B.cTf(this),y.P)},
q(){var x=this,w=x.e,v=w.G$=$.F()
w.F$=0
w=x.f
w.G$=v
w.F$=0
w=x.r
w.G$=v
w.F$=0
w=x.w
w.G$=v
w.F$=0
x.S()},
PI(d){return this.bLn(d)},
bLn(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$PI=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:if(!u.d.gam().fj()){x=1
break}u.j(new B.cSX(u))
t=u.c
t.toString
t=E.mP(t)
s=u.a.c
r=u.Q
q=u.as
p=C.b.t(u.e.a.a)
p=A.SU(A.aq(p,",","."))
o=u.gazt()
n=C.b.a4(u.gair().bZ(),0,10)
m=A.cF(C.b.t(u.f.a.a),null,null)
l=C.b.t(u.r.a.a)
k=C.b.t(u.w.a.a)
j=u.ax
j=A.a1(j,A.J(j).c)
x=3
return A.h(t.LV(s.a,A.k(["business_id",r,"vehicle_id",q,"amount",p,"currency",o,"pickup_date",n,"transit_days",m,"note",l,"extra_terms",k,"included_services",j,"valid_until",new A.aD(Date.now(),0,!1).aw(A.dH(u.z,0,0,0,0,0).a).b3().bZ(),"draft",d],y.N,y.z)),$async$PI)
case 3:i=f
if(u.c==null){x=1
break}h=B.A1(i)
if(h!=null){u.j(new B.cSY(u,h))
x=1
break}t=u.c
t.toString
B.K9(t,d?A.a("Teklif taslak olarak kaydedildi.",null):A.a("Teklifiniz g\xf6nderildi.",null))
t=u.c
t.toString
A.S(t,!1).U(!0)
case 1:return A.o(v,w)}})
return A.p($async$PI,w)},
p(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=A.b([],y.B)
for(x=J.O(j.at);x.k();){w=x.gu()
if(w.b==j.Q)h.push(w)}x=A.j(d).e
x===$&&A.d()
x=A.aA(A.eX(i,!1,j.e,A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(x,"logistics.tutar",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,!1,i,i,i,L.K8,C.ba,i,1,i,!1,i,i,i,i,i,i,C.o,C.r,i,new B.cT4()),2)
w=j.gazt()
v=A.j(d).e
v===$&&A.d()
v=A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(v,"logistics.paraBirimi",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
u=A.b([],y.I)
for(t=y.r,s=0;s<4;++s){r=D.Ws[s]
u.push(new A.ay(r,!0,A.c(r,i,i,i,i,i,i,i,i,i),C.F,i,t))}t=y.N
q=y.p
u=A.al(A.b([x,C.aC,A.aA(A.bD(v,w,!0,u,i,new B.cT5(j),t),1)],q),C.w,i,C.d,C.e,0,i)
t=A.aA(A.c5(G.dy,i,A.c(A.a("Y\xfckleme: {x}",A.k(["x",B.JW(j.gair())],t,y.X)),i,i,i,i,i,i,i,i,i),new B.cT6(j,d),i),1)
w=A.b([$.ave()],y.V)
v=A.j(d).e
v===$&&A.d()
w=A.b([new B.RH(new B.cT7(j),i),u,C.v,A.al(A.b([t,C.aC,A.aA(A.eX(i,!1,j.f,A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(v,"logistics.tahminiTeslimGun",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,!1,i,i,w,D.c3I,C.a7,i,1,i,!1,i,i,i,i,i,i,C.o,C.r,i,new B.cT8()),1)],q),C.w,i,C.d,C.e,0,i),C.v],q)
if(h.length!==0){x=j.as
v=A.j(d).e
v===$&&A.d()
v=A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(v,"logistics.aracIstegeBagli",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
u=A.j(d).e
u===$&&A.d()
t=y.T
u=A.b([A.du(A.c(A.i(u,"logistics.sonraBelirlenecek",i),i,i,i,i,i,i,i,i,i),!0,i,t)],y.u)
for(p=h.length,o=y.d,s=0;s<h.length;h.length===p||(0,A.v)(h),++s){n=h[s]
m=n.d
l=A.Ai().h(0,m)
u.push(new A.ay(n.a,!0,A.c((l==null?m:l)+" \xb7 "+n.e,i,i,i,i,i,i,i,i,i),C.F,i,o))}w.push(A.bD(v,x,!0,u,i,new B.cT9(j),t))}w.push(C.v)
w.push(A.c(A.a("Dahil hizmetler",i),i,i,i,i,i,A.x(d).ok.as,i,i,i))
h=A.b([],q)
for(x=j.ax,s=0;s<5;++s){k=D.b3q[s]
h.push(A.er(i,i,A.c(A.a(k,i),i,i,i,i,i,i,i,i,i),new B.cTa(j,k),x.l(0,k),i))}w.push(A.a8(C.x,h,C.z,i,0,6))
w.push(C.v)
h=A.j(d).e
h===$&&A.d()
w.push(A.eX(i,!1,j.r,A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(h,"logistics.tasimaAciklamasi",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,!1,i,i,i,i,i,1000,3,2,!1,i,i,i,i,i,i,C.o,C.r,i,i))
h=A.j(d).e
h===$&&A.d()
w.push(A.eX(i,!1,j.w,A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(h,"logistics.ekMaliyetKosullariOr",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,!1,i,i,i,i,i,500,1,i,!1,i,i,i,i,i,i,C.o,C.r,i,i))
h=j.z
x=A.j(d).e
x===$&&A.d()
x=A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(x,"logistics.teklifGecerliligi",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
v=A.j(d).e
v===$&&A.d()
u=y.S
v=A.du(A.c(A.i(v,"logistics.1Gun",i),i,i,i,i,i,i,i,i,i),!0,1,u)
t=A.j(d).e
t===$&&A.d()
t=A.du(A.c(A.i(t,"logistics.3Gun",i),i,i,i,i,i,i,i,i,i),!0,3,u)
p=A.j(d).e
p===$&&A.d()
w.push(A.bD(x,h,!0,A.b([v,t,A.du(A.c(A.i(p,"logistics.7Gun",i),i,i,i,i,i,i,i,i,i),!0,7,u)],y.t),i,new B.cTb(j),u))
h=j.ch
if(h!=null)C.c.v(w,A.b([C.v,new A.bs(C.b6,h,i,i)],q))
w.push(C.G)
h=j.ay?i:new B.cTc(j)
x=A.j(d).e
x===$&&A.d()
h=A.cA(!1,A.c(A.i(x,"logistics.taslakKaydet",i),i,i,i,i,i,i,i,i,i),i,i,i,i,i,i,i,h,i,i)
x=j.ay?i:new B.cTd(j)
v=A.j(d).e
v===$&&A.d()
w.push(A.a8(C.nb,A.b([h,A.ap(!1,A.c(A.i(v,"logistics.teklifiGonder",i),i,i,i,i,i,i,i,i,i),C.q,i,i,H.aeF,i,i,i,x,i,i)],q),C.z,i,8,8))
return A.ot(i,A.y(w,C.B,i,C.d,C.e,0,C.f),j.d)}}
B.anu.prototype={
B(){var x,w=y.w
w=A.b([new A.c2(null,w),new A.c2(null,w),new A.c2(null,w)],y.C)
x=$.F()
return new B.anv(w,new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x))},
c1j(){return this.c.$0()}}
B.anv.prototype={
q(){var x,w,v,u,t=this
for(x=[t.w,t.x,t.y,t.z,t.Q,t.as,t.ay,t.ch,t.CW,t.cx,t.cy,t.fy],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.F()
u.F$=0}t.S()},
bEC(d){return C.b.t(d==null?"":d).length<2?A.a("Zorunlu alan",null):null},
ahn(d,e){var x,w,v,u=this.c
u.toString
x=e==null?new A.aD(Date.now(),0,!1):e
w=new A.aD(Date.now(),0,!1).aw(31536e9)
v=d==null?e:d
return A.hY(u,x,null,v==null?new A.aD(Date.now(),0,!1):v,w)},
bwr(d){return this.ahn(d,null)},
a3N(d){var x=null,w=this.d[d].gam()
w=w==null?x:w.fj()
if(w===!1)return A.a("Eksik ya da hatal\u0131 alanlar\u0131 d\xfczeltin.",x)
if(d===2&&this.db==null)return A.a("Y\xfckleme tarihini se\xe7in.",x)
return x},
a14(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$a14=A.m(function(a7,a8){if(a7===1)return A.n(a8,w)
for(;;)switch(x){case 0:if(u.a3N(2)!=null){x=1
break}u.j(new B.d0v(u))
t=new B.d0x()
s=u.c
s.toString
s=E.mP(s)
r=u.e
q=u.f
p=C.b.t(u.w.a.a)
o=t.$1(u.x)
n=t.$1(u.y)
m=u.r
l=C.b.t(u.z.a.a)
k=t.$1(u.Q)
j=t.$1(u.as)
i=C.b.a4(u.db.bZ(),0,10)
h=u.dx
if(h==null){h=u.db
h.toString}h=C.b.a4(h.bZ(),0,10)
g=u.dy
g=g==null?null:C.b.a4(g.bZ(),0,10)
f=u.at
e=t.$1(u.cx)
d=A.cF(C.b.t(u.ay.a.a),null,null)
a0=t.$1(u.ch)
if(a0==null)a0=null
else a0=A.aq(a0,",",".")
a1=t.$1(u.CW)
a2=u.ax
t=t.$1(u.cy)
a3=u.fr
if(a3==="fixed"){a4=C.b.t(u.fy.a.a)
a4=A.aq(a4,",",".")}else a4=null
x=3
return A.h(s.aW3(A.k(["business_id",r,"origin_country",q,"origin_city",p,"origin_district",o,"origin_address",n,"dest_country",m,"dest_city",l,"dest_district",k,"dest_address",j,"pickup_from",i,"pickup_to",h,"deliver_by",g,"cargo_type",f,"description",e,"weight_kg",d,"volume_m3",a0,"pallets",a1,"vehicle_type",a2,"requirements",t,"price_mode",a3,"price_amount",a4,"currency",u.fx],y.N,y.z)),$async$a14)
case 3:a5=a8
if(u.c==null){x=1
break}a6=B.A1(a5)
if(a6!=null){u.j(new B.d0w(u,a6))
x=1
break}t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.K9(t,A.i(s,"logistics.yukIlaninizYayinlandi",null))
u.a.c1j()
case 1:return A.o(v,w)}})
return A.p($async$a14,w)},
p(d){var x,w,v,u=this,t=null,s=A.b([$.ave()],y.V),r=A.a("Y\xfck yay\u0131nla",t),q=A.a("A\xe7\u0131k adresler yaln\u0131zca siz ve kabul etti\u011finiz ta\u015f\u0131y\u0131c\u0131 taraf\u0131ndan g\xf6r\xfcl\xfcr; ilan aramas\u0131nda \u015fehir ve il\xe7e g\xf6r\xfcn\xfcr.",t),p=A.a("Devam",t),o=A.a("Y\xfck\xfc yay\u0131nla",t),n=A.j(d).e
n===$&&A.d()
n=A.i(n,"logistics.geri",t)
x=A.j(d).e
x===$&&A.d()
x=A.i(x,"logistics.guzergah",t)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"logistics.yukVeArac",t)
v=A.j(d).e
v===$&&A.d()
v=A.b([new B.oT(r,q,!0,t),new B.RH(new B.d0U(u),t),F.e4L(n,o,D.cut,t,"logistics-post-next",p,t,new B.d0V(u),A.b([new F.vr(x,new B.d0W(u),new B.d0X(u)),new F.vr(w,new B.d0Y(u,s),new B.d0Z(u)),new F.vr(A.i(v,"logistics.tarihVeFiyat",t),new B.d1_(u),new B.d10(u))],y.A),t)],y.p)
r=u.go
if(r!=null)v.push(new A.bs(C.b6,r,t,D.c3S))
return A.y(v,C.B,t,C.d,C.e,0,C.f)}}
B.aUV.prototype={
p(d){var x,w=null,v=E.mP(d),u=A.a("Y\xfcklerim",w),t=v.gaUV(),s=A.a("Y\xfckleriniz y\xfckleniyor\u2026",w),r=A.j(d).e
r===$&&A.d()
r=A.i(r,"logistics.henuzYukIlaninizYok",w)
x=A.j(d).e
x===$&&A.d()
return A.y(A.b([new B.oT(u,w,!0,w),new B.lI(t,new B.cPC(this,v),new A.bs(C.R,r,A.a0(A.c(A.i(x,"logistics.yukYayinla",w),w,w,w,w,w,w,w,w,w),w,w,w,new B.cPD(this),w,w),D.c2S),s,w,y.a)],y.p),C.B,w,C.d,C.e,0,C.f)}}
B.aUW.prototype={
p(d){var x=null,w=E.mP(d),v=A.a("G\xf6nderdi\u011fim teklifler",x),u=w.gaUW(),t=A.j(d).e
t===$&&A.d()
return A.y(A.b([new B.oT(v,x,!0,x),new B.lI(u,new B.cPH(this,w),new A.bs(C.R,A.i(t,"logistics.henuzTeklifinizYokYuk",x),x,new A.e("logistics-myoffers-empty",y.O)),x,x,y.R)],y.p),C.B,x,C.d,C.e,0,C.f)}}
B.as0.prototype={
B(){return new B.b2J()}}
B.b2J.prototype={
p(d){var x,w,v,u,t=null,s=E.mP(d),r=A.a("Ara\xe7lar\u0131m ve filom",t),q=A.j(d).e
q===$&&A.d()
q=A.aA(new B.oT(r,A.i(q,"logistics.plakaYalnizcaSizeVe",t),!0,t),1)
r=A.j(d).e
r===$&&A.d()
x=y.p
r=A.al(A.b([q,A.ct(K.b2,D.c60,A.c(A.i(r,"logistics.aracEkle",t),t,t,t,t,t,t,t,t,t),new B.dyX(this,d),t)],x),C.w,t,C.d,C.e,0,t)
q=this.d
w=y.O
v=s.gaq3()
u=A.j(d).e
u===$&&A.d()
return A.y(A.b([r,new B.lI(v,new B.dyY(this),new A.bs(C.R,A.i(u,"logistics.henuzAracinizYokArac",t),t,new A.e("logistics-vehicles-empty",w)),t,new A.e("vehicles-"+q,w),y.L)],x),C.B,t,C.d,C.e,0,C.f)}}
B.b2I.prototype={
p(d){var x,w=null,v=E.mP(d),u=A.a("D\xf6n\xfc\u015f y\xfckleri",w),t=A.a("Arac\u0131n bo\u015falaca\u011f\u0131 yerden (\xfclke) d\xf6nmek istedi\u011finiz yere giden, tarihi ve kapasitesi uygun a\xe7\u0131k y\xfckler.",w),s=v.gaq3(),r=A.j(d).e
r===$&&A.d()
r=A.i(r,"logistics.donusYukuIcinOnce",w)
x=A.j(d).e
x===$&&A.d()
return A.y(A.b([new B.oT(u,t,!0,w),new B.lI(s,new B.dyR(this),new A.bs(C.R,r,A.a0(A.c(A.i(x,"logistics.aracEkle",w),w,w,w,w,w,w,w,w,w),w,w,w,new B.dyS(this),w,w),w),w,w,y.L)],y.p),C.B,w,C.d,C.e,0,C.f)}}
B.arZ.prototype={
B(){return new B.as_(new A.c2(null,y.w))}}
B.as_.prototype={
glO(){var x=this.e
return x===$?this.e=this.a.c:x},
gaKs(){var x,w=this.f
if(w===$){x=this.glO()
w=x==null?null:x.d
w=this.f=w==null?"tir":w}return w},
gaKn(){var x,w=this.r
if(w===$){x=this.glO()
w=this.r=x==null?null:x.r}return w},
gais(){var x,w,v=this,u=v.w
if(u===$){x=v.glO()
x=x==null?null:x.e
x=x==null?C.y:new A.aj(x,C.D,C.C)
w=$.F()
v.w!==$&&A.az()
u=v.w=new A.L(x,w)}return u},
gahl(){var x,w,v=this,u=v.x
if(u===$){x=v.glO()
x=x==null?null:x.w
x=x==null?C.y:new A.aj(x,C.D,C.C)
w=$.F()
v.x!==$&&A.az()
u=v.x=new A.L(x,w)}return u},
gahm(){var x,w,v=this,u=v.y
if(u===$){x=v.glO()
x=x==null?null:x.x
x=x==null?C.y:new A.aj(x,C.D,C.C)
w=$.F()
v.y!==$&&A.az()
u=v.y=new A.L(x,w)}return u},
gadG(){var x,w,v=this,u=v.z
if(u===$){x=v.glO()
x=x==null?null:C.h.m(x.y)
x=x==null?C.y:new A.aj(x,C.D,C.C)
w=$.F()
v.z!==$&&A.az()
u=v.z=new A.L(x,w)}return u},
galJ(){var x,w,v=this,u=v.Q
if(u===$){x=v.glO()
if(x==null)x=null
else{x=x.z
x=x==null?null:C.i.ag(x,0)}x=x==null?C.y:new A.aj(x,C.D,C.C)
w=$.F()
v.Q!==$&&A.az()
u=v.Q=new A.L(x,w)}return u},
gavZ(){var x,w=this.as
if(w===$){x=this.glO()
w=x==null?null:x.at
w=this.as=w==null?"TR":w}return w},
gacb(){var x,w,v=this,u=v.at
if(u===$){x=v.glO()
x=x==null?null:x.ax
x=x==null?C.y:new A.aj(x,C.D,C.C)
w=$.F()
v.at!==$&&A.az()
u=v.at=new A.L(x,w)}return u},
ga_T(){var x,w=this.ax
if(w===$){x=this.glO()
w=x==null?null:x.ay
w=this.ax=w==null?new A.aD(Date.now(),0,!1):w}return w},
gaCX(){var x,w=this.ay
if(w===$){x=this.glO()
w=this.ay=x==null?null:x.ch}return w},
gagG(){var x,w,v=this,u=v.ch
if(u===$){x=v.glO()
x=x==null?null:x.CW
x=x==null?C.y:new A.aj(x,C.D,C.C)
w=$.F()
v.ch!==$&&A.az()
u=v.ch=new A.L(x,w)}return u},
ga_1(){var x,w,v=this,u=v.CW
if(u===$){x=A.aN(y.N)
w=v.glO()
w=w==null?null:w.as
if(w!=null)x.v(0,w)
v.CW!==$&&A.az()
v.CW=x
u=x}return u},
gZF(){var x,w,v=this,u=v.cx
if(u===$){x=A.aN(y.N)
w=v.glO()
w=w==null?null:w.Q
if(w!=null)x.v(0,w)
v.cx!==$&&A.az()
v.cx=x
u=x}return u},
gaJf(){var x,w=this.cy
if(w===$){x=this.glO()
w=x==null?null:x.f
w=this.cy=w==null?"available":w}return w},
q(){var x,w,v,u,t=this
for(x=[t.gais(),t.gahl(),t.gahm(),t.gadG(),t.galJ(),t.gacb(),t.gagG()],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.F()
u.F$=0}t.S()},
a13(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a13=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(!u.d.gam().fj()){x=1
break}u.j(new B.dyt(u))
t=u.c
t.toString
t=E.mP(t)
s=u.glO()
r=s==null
q=r?null:s.a
s=r?u.db:s.b
r=u.gaKs()
p=u.gaKn()
o=C.b.t(u.gais().a.a)
n=C.b.t(u.gahl().a.a)
m=C.b.t(u.gahm().a.a)
l=A.cF(C.b.t(u.gadG().a.a),null,null)
k=C.b.t(u.galJ().a.a)
if(k.length===0)k=null
j=u.ga_1()
j=A.a1(j,A.J(j).c)
i=u.gZF()
i=A.a1(i,A.J(i).c)
x=3
return A.h(t.atd(A.k(["id",q,"business_id",s,"vehicle_type",r,"trailer_type",p,"plate",o,"brand",n,"model",m,"capacity_kg",l,"volume_m3",k,"countries",j,"cargo_types",i,"status",u.gaJf(),"available_country",u.gavZ(),"available_city",C.b.t(u.gacb().a.a),"available_from",C.b.a4(u.ga_T().bZ(),0,10),"home_country",u.gaCX(),"home_city",C.b.t(u.gagG().a.a)],y.N,y.z)),$async$a13)
case 3:h=e
if(u.c==null){x=1
break}g=B.A1(h)
if(g!=null){u.j(new B.dyu(u,g))
x=1
break}t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.K9(t,A.i(s,"logistics.aracKaydedildi",null))
s=u.c
s.toString
A.S(s,!1).U(!0)
case 1:return A.o(v,w)}})
return A.p($async$a13,w)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="logistics.ulke",k=A.b([$.ave()],y.V),j=y.p,i=A.b([],j)
if(n.glO()==null)i.push(new B.RH(new B.dyD(n),m))
x=n.gaKs()
w=A.j(d).e
w===$&&A.d()
w=A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(w,"logistics.aracTipi",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
v=y.I
u=A.b([],v)
for(t=A.Ai(),t=new A.an(t,A.J(t).i("an<1,2>")).gJ(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,m,m,m,m,m,m,m,m,m),C.F,m,s))}t=y.N
i.push(A.bD(w,x,!0,u,m,new B.dyE(n),t))
u=n.gaKn()
x=A.j(d).e
x===$&&A.d()
x=A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(x,"logistics.dorseKasaTipi",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
w=A.j(d).e
w===$&&A.d()
q=y.T
w=A.b([A.du(A.c(A.i(w,"logistics.belirtilmedi",m),m,m,m,m,m,m,m,m,m),!0,m,q)],y.u)
for(p=B.egU(),p=new A.an(p,A.J(p).i("an<1,2>")).gJ(0),o=y.d;p.k();){r=p.d
w.push(new A.ay(r.a,!0,A.c(r.b,m,m,m,m,m,m,m,m,m),C.F,m,o))}i.push(A.bD(x,u,!0,w,m,new B.dyF(n),q))
x=n.gais()
w=A.j(d).e
w===$&&A.d()
i.push(A.eX(m,!1,x,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(w,"logistics.plaka",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,m,D.cvr,m,m,1,m,!1,m,m,m,m,m,m,C.o,C.mW,m,new B.dyH()))
w=n.gahl()
x=A.j(d).e
x===$&&A.d()
x=A.aA(A.eX(m,!1,w,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(x,"logistics.marka",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,m,m,m,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,m),1)
w=n.gahm()
u=A.j(d).e
u===$&&A.d()
i.push(A.al(A.b([x,C.aC,A.aA(A.eX(m,!1,w,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(u,"logistics.model",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,m,m,m,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,m),1)],j),C.w,m,C.d,C.e,0,m))
u=n.gadG()
w=A.j(d).e
w===$&&A.d()
w=A.aA(A.eX(m,!1,u,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(w,"logistics.kapasiteKg",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,k,D.czw,C.a7,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,new B.dyI()),1)
u=n.galJ()
x=A.j(d).e
x===$&&A.d()
i.push(A.al(A.b([w,C.aC,A.aA(A.eX(m,!1,u,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(x,"logistics.hacimM3",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,k,m,C.a7,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,m),1)],j),C.w,m,C.d,C.e,0,m))
x=n.gaJf()
u=A.j(d).e
u===$&&A.d()
u=A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(u,"logistics.musaitlik",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
v=A.b([],v)
for(w=B.eIp(),w=new A.an(w,A.J(w).i("an<1,2>")).gJ(0);w.k();){r=w.d
v.push(new A.ay(r.a,!0,A.c(r.b,m,m,m,m,m,m,m,m,m),C.F,m,s))}i.push(A.bD(u,x,!0,v,m,new B.dyJ(n),t))
i.push(C.v)
i.push(A.c(A.a("Arac\u0131n bo\u015falaca\u011f\u0131 yer",m),m,m,m,m,m,A.x(d).ok.as,m,m,m))
x=A.j(d).e
x===$&&A.d()
i.push(new B.DT(A.i(x,l,m),n.gavZ(),new B.dyK(n),!1,m,m))
x=n.gacb()
w=A.j(d).e
w===$&&A.d()
i.push(A.eX(m,!1,x,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(w,"logistics.sehir",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,m,D.coH,m,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,new B.dyL()))
i.push(A.c5(G.dy,m,A.c(A.a("M\xfcsait: {x}",A.k(["x",B.JW(n.ga_T())],t,y.X)),m,m,m,m,m,m,m,m,m),new B.dyM(n,d),m))
i.push(C.v)
i.push(A.c(A.a("D\xf6nmek istedi\u011fim yer (d\xf6n\xfc\u015f y\xfck\xfc i\xe7in)",m),m,m,m,m,m,A.x(d).ok.as,m,m,m))
t=A.j(d).e
t===$&&A.d()
i.push(new B.DT(A.i(t,l,m),n.gaCX(),new B.dyN(n),!0,m,m))
t=n.gagG()
w=A.j(d).e
w===$&&A.d()
i.push(A.eX(m,!1,t,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(w,"logistics.sehirBosUlkeGeneli",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,m,m,m,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,m))
i.push(C.v)
i.push(A.c(A.a("Ta\u015f\u0131yabildi\u011fi \xfclkeler",m),m,m,m,m,m,A.x(d).ok.as,m,m,m))
w=A.b([],j)
for(x=B.e10(),x=new A.fa(x,x.r,x.e);x.k();){v=x.d
u=A.c(v,m,m,m,m,m,m,m,m,m)
t=B.e10().h(0,v)
if(t==null)t=v
w.push(A.er(m,m,u,new B.dyO(n,v),n.ga_1().l(0,v),t))}i.push(A.a8(C.x,w,C.z,m,0,6))
i.push(C.p)
i.push(A.c(A.a("Uygun y\xfck t\xfcrleri",m),m,m,m,m,m,A.x(d).ok.as,m,m,m))
x=A.b([],j)
for(w=B.dPv(),w=new A.an(w,A.J(w).i("an<1,2>")).gJ(0);w.k();){r=w.d
x.push(A.er(m,m,A.c(r.b,m,m,m,m,m,m,m,m,m),new B.dyG(n,r),n.gZF().l(0,r.a),m))}i.push(A.a8(C.x,x,C.z,m,0,6))
i.push(C.p)
i.push(new A.bs(C.r9,A.a('Ruhsat, yetki belgesi ve sigorta y\xfckleme/do\u011frulama bu s\xfcr\xfcmde yok; belge do\u011frulamas\u0131 yap\u0131lmad\u0131\u011f\u0131 i\xe7in ara\xe7 "do\u011frulanm\u0131\u015f" olarak g\xf6sterilmez.',m),m,m))
x=n.dy
if(x!=null)C.c.v(i,A.b([C.v,new A.bs(C.b6,x,m,m)],j))
i.push(C.G)
j=n.dx?m:n.gbws()
x=A.j(d).e
x===$&&A.d()
i.push(A.ap(!1,A.c(A.i(x,"logistics.kaydet",m),m,m,m,m,m,m,m,m,m),C.q,m,m,D.chH,m,m,m,j,m,m))
return A.ot(m,A.y(i,C.B,m,C.d,C.e,0,C.f),n.d)}}
B.b_D.prototype={
p(d){var x=null,w=E.mP(d),v=A.a("Ta\u015f\u0131malar\u0131m",x),u=A.a("Her ad\u0131m kim taraf\u0131ndan ve ne zaman yap\u0131ld\u0131\u011f\u0131yla kaydedilir.",x),t=w.gaV5(),s=A.j(d).e
s===$&&A.d()
return A.y(A.b([new B.oT(v,u,!0,x),new B.lI(t,new B.dje(),new A.bs(C.R,A.i(s,"logistics.henuzTasimanizYokKabul",x),x,new A.e("logistics-shipments-empty",y.O)),x,x,y.x)],y.p),C.B,x,C.d,C.e,0,C.f)}}
B.b_C.prototype={
vl(d,e){return this.bL1(d,e)},
bL1(d,e){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$vl=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:l=E.mP(d)
k=null
x=e==="vehicle_assigned"?3:5
break
case 3:x=6
return A.h(l.z0(),$async$vl)
case 6:t=g
if(d.e==null){x=1
break}x=7
return A.h(A.cN(null,null,!0,null,new B.dja(t instanceof A.I?t.a:D.XC),d,null,!0,!0,y.Y),$async$vl)
case 7:s=g
if(s==null){x=1
break}r=s.a
q=s.b
x=4
break
case 5:p=e!=="cancelled"
x=!p||e==="failed"||e==="disputed"||e==="delayed"?8:10
break
case 8:o=B.auS().h(0,e)
if(o==null)o=e
n=!p||e==="failed"||e==="disputed"?A.a("A\xe7\u0131klama (zorunlu)",null):A.a("A\xe7\u0131klama (iste\u011fe ba\u011fl\u0131)",null)
m=A.j(d).e
m===$&&A.d()
m=A.i(m,"logistics.kaydet",null)
x=11
return A.h(A.hz(d,!1,m,!1,D.chM,null,null,"",n,!0,500,3,null,!p||e==="failed"||e==="disputed"?1:0,D.cgq,o),$async$vl)
case 11:k=g
if(k==null){x=1
break}x=9
break
case 10:x=12
return A.h(B.au7(d,A.f(B.auS().h(0,e))+"?",A.a("Bu ad\u0131m kaydedilir ve kar\u015f\u0131 tarafa bildirilir.",null)),$async$vl)
case 12:if(!g){x=1
break}case 9:r=null
q=null
case 4:if(d.e==null){x=1
break}x=13
return A.h(l.aYB(u.c.a,e,q,k,r),$async$vl)
case 13:t=g
if(d.e==null){x=1
break}p=B.A1(t)
B.K9(d,p==null?A.a("Durum g\xfcncellendi: {x}",A.k(["x",B.auS().h(0,e)],y.N,y.X)):p)
u.d.$0()
case 1:return A.o(v,w)}})
return A.p($async$vl,w)},
p(d){var x,w,v,u,t,s,r,q,p,o=null,n=this.c,m=n.b,l=n.e,k=m==="planned"||m==="vehicle_assigned"?D.b7p:C.l,j=l?D.bly.h(0,m):D.boz.h(0,m)
if(j==null)j=C.l
x=y.N
j=A.a1(j,x)
C.c.v(j,k)
w=n.a
v=y.O
u=A.x(d).ok
t=A.aA(A.c(n.d,o,o,o,o,o,u.w,o,o,o),1)
s=B.auS().h(0,m)
m=s==null?m:s
s=y.p
m=A.al(A.b([t,new B.iP(m,o,!0,o)],s),C.w,o,C.d,C.e,0,o)
l=l?A.a("Y\xfck sahibi",o):A.a("Ta\u015f\u0131y\u0131c\u0131",o)
t=y.X
l=A.b([m,C.J,A.c(A.a("{x}: {counterpart} \xb7 {x2} \xb7 {x3} \xb7 Y\xfckleme {x4}",A.k(["x",l,"counterpart",n.c,"x2",B.dGt(n.w,n.x),"x3",B.edC(n.r),"x4",B.JW(n.f)],x,t)),o,o,o,o,o,o,o,o,o)],s)
m=n.Q
if(m!=null){r=n.as
l.push(A.c(A.a("Ara\xe7: {vehiclePlate}{x}",A.k(["vehiclePlate",m,"x",r==null?"":A.a(" \xb7 S\xfcr\xfcc\xfc: {driverName}",A.k(["driverName",r],x,t))],x,t)),o,o,o,o,o,o,o,o,o))}m=n.y
r=m==null
if(!r||n.z!=null){if(r)m="-"
r=n.z
l.push(A.c(A.a("Adresler: {x} \u2192 {x2}",A.k(["x",m,"x2",r==null?"-":r],x,t)),o,o,o,o,o,u.Q,o,o,o))}l.push(C.p)
m=A.b([],s)
for(x=j.length,u="ship-"+w+"-",q=0;q<j.length;j.length===x||(0,A.v)(j),++q){p=j[q]
t=p==="cancelled"||p==="failed"||p==="disputed"
s=u+p
if(t){t=B.eeE().h(0,p)
t=A.cA(!1,A.c(t==null?p:t,o,o,o,o,o,o,o,o,o),o,o,o,new A.e(s,v),o,o,o,new B.djb(this,d,p),o,o)}else{t=B.eeE().h(0,p)
t=A.eq(A.c(t==null?p:t,o,o,o,o,o,o,o,o,o),new A.e(s,v),new B.djc(this,d,p))}m.push(t)}j=A.j(d).e
j===$&&A.d()
m.push(A.a0(A.c(A.i(j,"logistics.gecmis",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.djd(d,n),o,o))
l.push(A.a8(C.x,m,C.z,o,8,8))
return new B.uF(A.y(l,C.n,o,C.d,C.e,0,C.f),new A.e("shipment-"+w,v),o)}}
B.Qw.prototype={
B(){return new B.aNV(new A.L(C.y,$.F()))}}
B.aNV.prototype={
q(){var x=this.e
x.G$=$.F()
x.F$=0
this.S()},
p(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.j(d).e
m===$&&A.d()
m=A.c(A.i(m,"logistics.aracVeSurucuAta",n),n,n,n,n,n,n,n,n,n)
if(J.ck(o.a.c))x=A.c(A.a('Kay\u0131tl\u0131 arac\u0131n\u0131z yok. \xd6nce "Ara\xe7lar\u0131m" b\xf6l\xfcm\xfcnden ara\xe7 ekleyin.',n),n,n,n,n,n,n,n,n,n)
else{x=o.d
w=A.j(d).e
w===$&&A.d()
w=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(w,"logistics.arac",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
v=A.b([],y.I)
for(u=J.O(o.a.c),t=y.r;u.k();){s=u.gu()
r=s.a
q=A.Ai()
p=s.d
q=q.h(0,p)
if(q==null)q=p
v.push(new A.ay(r,!0,A.c(q+" \xb7 "+s.e+" \xb7 "+s.c,n,n,n,n,n,n,n,n,n),C.F,n,t))}x=A.bD(w,x,!0,v,n,new B.c2v(o),y.N)
w=A.j(d).e
w===$&&A.d()
w=A.y(A.b([x,A.Z(n,C.l,!1,n,!0,C.j,n,A.a_(),o.e,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(w,"logistics.surucuAdi",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.r,n,n,n,n)],y.p),C.w,n,C.d,C.I,12,C.f)
x=w}w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"logistics.vazgec",n),n,n,n,n,n,n,n,n,n),n,n,n,new B.c2w(d),n,n)
v=o.d==null?n:new B.c2x(o,d)
u=A.j(d).e
u===$&&A.d()
return A.ba(A.b([w,A.ap(!1,A.c(A.i(u,"logistics.ata",n),n,n,n,n,n,n,n,n,n),C.q,n,n,n,n,n,n,v,n,n)],y.p),x,n,n,!1,m)}}
B.atz.prototype={
Y(){var x,w,v=this
v.a9()
x=v.c
x.toString
w=A.hc(x)
if(w!==v.bk$){v.bk$=w
x=v.aQ$
if(x!=null)x.a3()
v.aQ$=w.gff().e1(new B.dDd(v))}},
q(){var x=this.aS$
if(x!=null)x.a3()
x=this.aQ$
if(x!=null)x.a3()
this.S()}}
B.bnh.prototype={
ars(){var x=this,w=x.e
w=w==null?null:C.b.a4(w.bZ(),0,10)
return A.k(["p_origin_country",x.a,"p_origin_city",x.b,"p_dest_country",x.c,"p_dest_city",x.d,"p_date",w,"p_vehicle_type",x.f,"p_cargo_type",x.r,"p_max_weight",x.w,"p_min_price",null,"p_max_price",null],y.N,y.z)}}
var z=a.updateTypes(["~(nD)","~([nD?])","C(pE)","~(pE)","~()","~(co<pE>)","RC(w)","l?(l?)","A<~>()","Qw(w)"])
B.dDd.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bKJ.l(0,w)))return
w=this.a
x=w.aS$
if(x!=null)x.a3()
w.aS$=A.cD(C.bs,new B.dDc(w))},
$S:27}
B.dDc.prototype={
$0(){var x=this.a
if(x.c!=null)x.aE3()},
$S:0}
B.bnC.prototype={
$1(d){var x=this.a
return new B.BP(B.eNd(x),x,this.b,null)},
$S:397}
B.cKu.prototype={
$1(d){return C.c.l(d.gaaa(),this.a)},
$S:z+2}
B.cKt.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c},
$S:0}
B.cKs.prototype={
$0(){var x,w=this.a;++w.f
x=this.b
if(x!=null)w.aBR(x)},
$S:0}
B.cKA.prototype={
$1(d){var x=this.a
return x.j(new B.cKv(x,d))},
$S:z+3}
B.cKv.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!C.c.l(w.gaaa(),x.gSi()))x.e=D.yt},
$S:0}
B.cKw.prototype={
$0(){return this.a.H4(D.t9)},
$S:0}
B.cKx.prototype={
$0(){return this.a.H4(D.t9)},
$S:0}
B.cKy.prototype={
$0(){return this.a.H4(D.GV)},
$S:0}
B.cKz.prototype={
$0(){return this.a.H4(D.t9)},
$S:0}
B.d7R.prototype={
$0(){var x=this.a
x.d=x.a.fE()},
$S:0}
B.d7S.prototype={
$2(d,e){var x,w,v,u,t=null,s=e.b
if(s==null){x=this.a.a.f
return new A.hd(x==null?A.a("Y\xfckleniyor\u2026",t):x,t)}if(s instanceof A.I){w=s.a
x=J.ck(w)
v=this.a
u=v.a
return x?u.e:u.d.$3(d,w,v.gaE2())}x=B.A1(s)
x.toString
v=A.j(d).e
v===$&&A.d()
return new A.bs(C.b6,x,A.a0(A.c(A.i(v,"logistics.tekrarDene",t),t,t,t,t,t,t,t,t,t),t,t,t,this.a.gaE2(),t,t),D.ceo)},
$S(){return this.a.$ti.i("r(w,aT<V<u<1>>>)")}}
B.cX1.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.j(new B.cX0(x,d))},
$S:1735}
B.cX0.prototype={
$0(){var x=this.a,w=this.b
if(w instanceof A.I)w=w.a
else{w=x.c
w.toString
w=A.j(w).e
w===$&&A.d()
w=A.b([new A.m7(null,A.i(w,"logistics.kendiAdima",null))],y.D)}return x.d=w},
$S:0}
B.cX_.prototype={
$1(d){var x=this.a
x.j(new B.cWZ(x,d))
x.a.l3(d)},
$S:4}
B.cWZ.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.djG.prototype={
$0(){return A.js(this.a,C.bM)},
$S:0}
B.dc5.prototype={
$1(d){return this.a.e.$1(d.gW(d))},
$S:z+5}
B.dc6.prototype={
$1(d){return this.a.f.$1(this.b)},
$S:2}
B.cWk.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b,j=k>=720?2:1,i=(k-(j-1)*12)/j
k=y.p
x=A.b([],k)
for(w=this.b,v=w.length,u=y.O,t=this.a,s=0;s<w.length;w.length===v||(0,A.v)(w),++s){r={}
q=w[s]
r.a=null
p=r.a=q.a
o=A.x(d).ax
n=o.p3
o=n==null?o.k2:n
n=new A.c9(16,16)
m=new A.c9(16,16)
x.push(new A.aC(i,l,new A.W4(A.e2(!1,new A.e5(m,m,m,m),!0,new A.H(C.L,A.al(A.b([A.aM(p.d,l,l,l,28),C.u0,new A.dR(1,C.aD,A.y(A.b([A.c(q.b,l,l,l,l,l,A.x(d).ok.w,l,l,l),C.J,A.c(q.c,l,l,l,l,l,l,l,l,l)],k),C.n,l,C.d,C.e,0,C.f),l),C.cF],k),C.w,l,C.d,C.e,0,l),l),l,!0,l,l,l,l,new A.e("logistics-overview-"+p.b,u),l,l,l,l,l,l,new B.cWf(r,t),l,l,l,l,l,l,l),C.bp,!1,0,o,l,l,l,l,!0,C.q,C.a8,new A.e5(n,n,n,n),l),l))}return A.a8(C.x,x,C.z,l,12,12)},
$S:106}
B.cWf.prototype={
$0(){return this.b.d.$1(this.a.a)},
$S:0}
B.dfk.prototype={
$0(){var x=this.a
x.as=!0
x.ay=null},
$S:0}
B.dfl.prototype={
$0(){var x,w,v,u=this.a
u.as=!1
u.ax=!0
x=this.b
if(x instanceof A.I){w=x.a
if(this.c){v=A.a1(u.Q,y.K)
C.c.v(v,w)}else v=w
u.Q=v
u.at=J.bI(w)===20}else u.ay=B.A1(x)},
$S:0}
B.dfC.prototype={
$1(d){var x=this.a
if(x.c!=null)x.ajn()},
$S:7}
B.dfB.prototype={
$2(d,e){var x=y.p
return this.a?A.al(A.b([A.aA(d,1),C.aC,A.aA(e,1)],x),C.n,null,C.d,C.e,0,null):A.y(A.b([d,C.v,e],x),C.w,null,C.d,C.e,0,C.f)},
$S:553}
B.dfs.prototype={
$1(d){var x=this.a
return x.j(new B.dfr(x,d))},
$S:4}
B.dfr.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dft.prototype={
$1(d){var x=this.a
return x.j(new B.dfq(x,d))},
$S:4}
B.dfq.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dfu.prototype={
$1(d){var x=this.a
return x.j(new B.dfp(x,d))},
$S:4}
B.dfp.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.dfv.prototype={
$1(d){var x=this.a
return x.j(new B.dfo(x,d))},
$S:4}
B.dfo.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dfw.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=Date.now()
s=new A.aD(Date.now(),0,!1).aw(31536e9)
r=v.a
q=r.z
if(q==null)q=new A.aD(Date.now(),0,!1)
x=2
return A.h(A.hY(v.b,new A.aD(t,0,!1),null,q,s),$async$$0)
case 2:u=e
if(u!=null)r.j(new B.dfn(r,u))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dfn.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.dfx.prototype={
$0(){return this.a.ajn()},
$S:0}
B.dfy.prototype={
$0(){var x=this.a
x.j(new B.dfm(x))
x.ajn()},
$S:0}
B.dfm.prototype={
$0(){var x=this.a
x.z=x.d=x.e=x.f=x.r=null
x.w.cX(C.aK)
x.x.cX(C.aK)
x.y.cX(C.aK)},
$S:0}
B.dfz.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.eiD(v.b,v.c),$async$$0)
case 2:if(e===!0)v.a.a.c1f()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dfA.prototype={
$0(){return this.a.Rp(!0)},
$S:0}
B.dTb.prototype={
$1(d){return new B.RC(this.a,null)},
$S:z+6}
B.cTf.prototype={
$1(d){var x=this.a
if(x.c!=null&&d instanceof A.I)x.j(new B.cTe(x,d))},
$S:1736}
B.cTe.prototype={
$0(){return this.a.at=this.b.a},
$S:0}
B.cSX.prototype={
$0(){var x=this.a
x.ay=!0
x.ch=null},
$S:0}
B.cSY.prototype={
$0(){var x=this.a
x.ay=!1
x.ch=this.b},
$S:0}
B.cT7.prototype={
$1(d){var x=this.a
return x.j(new B.cT1(x,d))},
$S:4}
B.cT1.prototype={
$0(){var x=this.a
x.Q=this.b
x.as=null},
$S:0}
B.cT4.prototype={
$1(d){var x=C.b.t(d==null?"":d),w=A.cy(A.aq(x,",","."))
return w==null||w<=0?A.a("Ge\xe7erli bir tutar girin",null):null},
$S:37}
B.cT5.prototype={
$1(d){var x=this.a
return x.j(new B.cT3(x,d))},
$S:4}
B.cT3.prototype={
$0(){var x=this.b
x.toString
return this.a.x=x},
$S:0}
B.cT6.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a.c.w.eu(new A.aD(Date.now(),0,!1))?new A.aD(Date.now(),0,!1):u.a.c.w
s=u.a.c
x=2
return A.h(A.hY(v.b,t,null,u.gair(),s.x),$async$$0)
case 2:r=e
if(r!=null)u.j(new B.cT2(u,r))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cT2.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.cT8.prototype={
$1(d){var x=A.b4(C.b.t(d==null?"":d),null)
return x==null||x>60?A.a("0\u201360 g\xfcn",null):null},
$S:37}
B.cT9.prototype={
$1(d){var x=this.a
return x.j(new B.cT0(x,d))},
$S:4}
B.cT0.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.cTa.prototype={
$1(d){var x=this.a
return x.j(new B.cT_(x,d,this.b))},
$S:2}
B.cT_.prototype={
$0(){var x=this.c,w=this.a.ax
return this.b?w.L(0,x):w.T(0,x)},
$S:0}
B.cTb.prototype={
$1(d){var x=this.a
return x.j(new B.cSZ(x,d))},
$S:50}
B.cSZ.prototype={
$0(){var x=this.b
x.toString
return this.a.z=x},
$S:0}
B.cTc.prototype={
$0(){return this.a.PI(!0)},
$S:0}
B.cTd.prototype={
$0(){return this.a.PI(!1)},
$S:0}
B.d0v.prototype={
$0(){return this.a.go=null},
$S:0}
B.d0x.prototype={
$1(d){var x=C.b.t(d.a.a)
return x.length===0?null:x},
$S:562}
B.d0w.prototype={
$0(){return this.a.go=this.b},
$S:0}
B.d0U.prototype={
$1(d){return this.a.e=d},
$S:4}
B.d0V.prototype={
$0(){var x=0,w=A.q(y.P),v,u=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(u.a.a14(),$async$$0)
case 3:v=null
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:165}
B.d0X.prototype={
$0(){return this.a.a3N(0)},
$S:90}
B.d0W.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n=this.a,m=n.d[0],l=A.j(d).e
l===$&&A.d()
l=A.i(l,"logistics.yuklemeUlkesi",o)
x=n.f
w=A.j(d).e
w===$&&A.d()
v=n.gbEB()
w=A.eX(o,!1,n.w,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"logistics.yuklemeSehri",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,D.cAv,o,o,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,v)
u=A.j(d).e
u===$&&A.d()
u=A.eX(o,!1,n.x,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(u,"logistics.yuklemeIlcesiIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,o,o,o,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,o)
t=A.j(d).e
t===$&&A.d()
t=A.eX(o,!1,n.y,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"logistics.yuklemeAdresiGizli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,o,o,300,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,o)
s=A.j(d).e
s===$&&A.d()
s=A.i(s,"logistics.bosaltmaUlkesi",o)
r=n.r
q=A.j(d).e
q===$&&A.d()
v=A.eX(o,!1,n.z,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(q,"logistics.bosaltmaSehri",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,D.cjz,o,o,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,v)
q=A.j(d).e
q===$&&A.d()
q=A.eX(o,!1,n.Q,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(q,"logistics.bosaltmaIlcesiIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,o,o,o,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,o)
p=A.j(d).e
p===$&&A.d()
return A.ot(o,A.y(A.b([new B.DT(l,x,new B.d0K(n),!1,o,o),w,u,t,C.p,new B.DT(s,r,new B.d0L(n),!1,D.chg,o),v,q,A.eX(o,!1,n.as,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(p,"logistics.bosaltmaAdresiGizli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,o,o,300,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,o)],y.p),C.w,o,C.d,C.e,0,C.f),m)},
$S:291}
B.d0K.prototype={
$1(d){var x=this.a
return x.j(new B.d0G(x,d))},
$S:4}
B.d0G.prototype={
$0(){var x=this.b
if(x==null)x="TR"
return this.a.f=x},
$S:0}
B.d0L.prototype={
$1(d){var x=this.a
return x.j(new B.d0F(x,d))},
$S:4}
B.d0F.prototype={
$0(){var x=this.b
if(x==null)x="TR"
return this.a.r=x},
$S:0}
B.d0Z.prototype={
$0(){return this.a.a3N(1)},
$S:90}
B.d0Y.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=this.a,p=q.d[1],o=q.at,n=A.j(d).e
n===$&&A.d()
n=A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(n,"logistics.yukTuru",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
x=A.b([],y.I)
for(w=B.dPv(),w=new A.an(w,A.J(w).i("an<1,2>")).gJ(0),v=y.r;w.k();){u=w.d
x.push(new A.ay(u.a,!0,A.c(u.b,r,r,r,r,r,r,r,r,r),C.F,r,v))}o=A.bD(n,o,!0,x,r,new B.d0P(q),y.N)
n=this.b
x=A.j(d).e
x===$&&A.d()
x=A.eX(r,!1,q.ay,A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(x,"logistics.agirlikKg",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,!1,r,r,n,D.cDQ,C.a7,r,1,r,!1,r,r,r,r,r,r,C.o,C.r,r,new B.d0Q())
w=A.j(d).e
w===$&&A.d()
w=A.b([o,x,A.eX(r,!1,q.ch,A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(w,"logistics.hacimM3IstegeBagli",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,!1,r,r,r,r,C.ba,r,1,r,!1,r,r,r,r,r,r,C.o,C.r,r,r)],y.p)
if(q.at==="paletli"){o=A.j(d).e
o===$&&A.d()
w.push(A.eX(r,!1,q.CW,A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(o,"logistics.paletSayisi",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,!1,r,r,n,r,C.a7,r,1,r,!1,r,r,r,r,r,r,C.o,C.r,r,new B.d0R()))}o=q.ax
n=A.j(d).e
n===$&&A.d()
n=A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(n,"logistics.aracTipi",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
x=A.j(d).e
x===$&&A.d()
v=y.T
x=A.b([A.du(A.c(A.i(x,"logistics.farkEtmez",r),r,r,r,r,r,r,r,r,r),!0,r,v)],y.u)
for(t=A.Ai(),t=new A.an(t,A.J(t).i("an<1,2>")).gJ(0),s=y.d;t.k();){u=t.d
x.push(new A.ay(u.a,!0,A.c(u.b,r,r,r,r,r,r,r,r,r),C.F,r,s))}w.push(A.bD(n,o,!0,x,r,new B.d0S(q),v))
o=A.j(d).e
o===$&&A.d()
w.push(A.eX(r,!1,q.cx,A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(o,"logistics.yukAciklamasi",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,!1,r,r,r,r,r,1000,3,1,!1,r,r,r,r,r,r,C.o,C.r,r,r))
o=q.at
w.push(A.eX(r,!1,q.cy,A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,o==="tehlikeli"||o==="soguk_zincir"?A.a("\xd6zel gereksinim (ADR s\u0131n\u0131f\u0131 / s\u0131cakl\u0131k aral\u0131\u011f\u0131)",r):A.a("\xd6zel gereksinim, y\xfckleme/bo\u015faltma ko\u015fullar\u0131",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,!1,r,r,r,r,r,500,1,r,!1,r,r,r,r,r,r,C.o,C.r,r,new B.d0T(q)))
return A.ot(r,A.y(w,C.w,r,C.d,C.e,12,C.f),p)},
$S:291}
B.d0P.prototype={
$1(d){var x=this.a
return x.j(new B.d0E(x,d))},
$S:4}
B.d0E.prototype={
$0(){var x=this.b
x.toString
return this.a.at=x},
$S:0}
B.d0Q.prototype={
$1(d){var x=A.b4(C.b.t(d==null?"":d),null)
return x==null||x<1||x>6e4?A.a("1\u201360.000 kg aras\u0131nda girin",null):null},
$S:37}
B.d0R.prototype={
$1(d){return C.b.t(d==null?"":d).length===0?A.a("Paletli y\xfckte palet say\u0131s\u0131 zorunlu",null):null},
$S:37}
B.d0S.prototype={
$1(d){var x=this.a
return x.j(new B.d0D(x,d))},
$S:4}
B.d0D.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.d0T.prototype={
$1(d){var x=this.a.at
if(x==="tehlikeli"||x==="soguk_zincir")x=C.b.t(d==null?"":d).length===0
else x=!1
return x?A.a("Bu y\xfck t\xfcr\xfcnde zorunlu",null):null},
$S:37}
B.d10.prototype={
$0(){return this.a.a3N(2)},
$S:90}
B.d1_.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.d[2],k=m.db
k=A.c5(G.dy,D.cf3,A.c(k==null?A.a("Y\xfckleme tarihi",n):A.a("Y\xfckleme: {x}",A.k(["x",B.JW(k)],y.N,y.X)),n,n,n,n,n,n,n,n,n),new B.d0H(m),n)
x=m.db==null?n:new B.d0I(m)
w=m.dx
x=A.c5(D.aKH,n,A.c(w==null?A.a("Son y\xfckleme g\xfcn\xfc (ops.)",n):A.a("En ge\xe7: {x}",A.k(["x",B.JW(w)],y.N,y.X)),n,n,n,n,n,n,n,n,n),x,n)
w=m.db==null?n:new B.d0J(m)
v=m.dy
u=y.p
w=A.a8(C.x,A.b([k,x,A.c5(N.S2,n,A.c(v==null?A.a("Teslim tarihi (ops.)",n):A.a("Teslim: {x}",A.k(["x",B.JW(v)],y.N,y.X)),n,n,n,n,n,n,n,n,n),w,n)],u),C.z,n,8,8)
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"logistics.teklifAlayim",n),n,n,n,n,n,n,n,n,n)
x=y.n
k=A.j(d).e
k===$&&A.d()
t=y.N
x=A.jJ(!1,n,new B.d0M(m),A.b([new A.cZ("offer",n,v,x),new A.cZ("fixed",n,A.c(A.i(k,"logistics.sabitFiyat",n),n,n,n,n,n,n,n,n,n),x)],y.i),A.bQ([m.fr],t),!0,t)
k=A.b([],u)
if(m.fr==="fixed"){v=A.j(d).e
v===$&&A.d()
C.c.v(k,A.b([A.aA(A.eX(n,!1,m.fy,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(v,"logistics.fiyat",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,n,C.ba,n,1,n,!1,n,n,n,n,n,n,C.o,C.r,n,new B.d0N()),2),C.aC],u))}v=m.fx
s=A.j(d).e
s===$&&A.d()
s=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(s,"logistics.paraBirimi",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
r=A.b([],y.I)
for(q=y.r,p=0;p<4;++p){o=D.Ws[p]
r.push(new A.ay(o,!0,A.c(o,n,n,n,n,n,n,n,n,n),C.F,n,q))}k.push(A.aA(A.bD(s,v,!0,r,n,new B.d0O(m),t),1))
return A.ot(n,A.y(A.b([w,C.v,x,C.p,A.al(k,C.w,n,C.d,C.e,0,n)],u),C.B,n,C.d,C.e,0,C.f),l)},
$S:291}
B.d0H.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.bwr(u.db),$async$$0)
case 2:t=e
if(t!=null)u.j(new B.d0C(u,t))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.d0C.prototype={
$0(){var x=this.a,w=x.db=this.b,v=x.dx
if(v!=null&&v.eu(w))x.dx=w},
$S:0}
B.d0I.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.ahn(u.dx,u.db),$async$$0)
case 2:t=e
if(t!=null)u.j(new B.d0B(u,t))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.d0B.prototype={
$0(){return this.a.dx=this.b},
$S:0}
B.d0J.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.ahn(u.dy,u.db),$async$$0)
case 2:t=e
if(t!=null)u.j(new B.d0A(u,t))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.d0A.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.d0M.prototype={
$1(d){var x=this.a
return x.j(new B.d0z(x,d))},
$S:70}
B.d0z.prototype={
$0(){var x=this.b
return this.a.fr=x.gW(x)},
$S:0}
B.d0N.prototype={
$1(d){var x=C.b.t(d==null?"":d)
x=A.cy(A.aq(x,",","."))
return(x==null?0:x)<=0?A.a("Fiyat girin",null):null},
$S:37}
B.d0O.prototype={
$1(d){var x=this.a
return x.j(new B.d0y(x,d))},
$S:4}
B.d0y.prototype={
$0(){var x=this.b
x.toString
return this.a.fx=x},
$S:0}
B.cPD.prototype={
$0(){return this.a.c.$1(D.GU)},
$S:0}
B.cPC.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=y.p,g=A.b([],h)
for(x=J.O(e),w=y.O,v=y.N,u=this.b,t=y.f,s=this.a,r=y.X;x.k();){q=x.gu()
p=q.a
o=A.k(["open",A.a("Teklife a\xe7\u0131k",i),"assigned",A.a("Ta\u015f\u0131y\u0131c\u0131 atand\u0131",i),"in_progress",A.a("Ta\u015f\u0131n\u0131yor",i),"completed",A.a("Tamamland\u0131",i),"cancelled",A.a("\u0130ptal edildi",i)],v,v)
n=q.fy
o=o.h(0,n)
if(o==null)o=n
if(o==null)o=""
n=n==="open"
m=A.b([],h)
if(n){l=A.eq(A.c(A.a("Teklifler ({offerCount})",A.k(["offerCount",q.dx],v,r)),i,i,i,i,i,i,i,i,i),new A.e("load-offers-"+p,w),new B.cPy(s,d,q))
k=d.D(t)
k=k==null?i:k.f
k=(k==null?$.aV():k).e
k===$&&A.d()
k=A.cA(!1,A.c(A.i(k,"logistics.uygunTasiyicilar",i),i,i,i,i,i,i,i,i,i),i,i,i,new A.e("load-match-"+p,w),i,i,i,new B.cPz(d,q),i,i)
j=d.D(t)
j=j==null?i:j.f
j=(j==null?$.aV():j).e
j===$&&A.d()
C.c.v(m,A.b([l,k,A.a0(A.c(A.i(j,"logistics.iptalEt",i),i,i,i,i,i,i,i,i,i),i,i,i,new B.cPA(d,u,q,f),i,i)],h))}if(q.k1!=null){l=B.auS()
k=q.k2
l=l.h(0,k)
m.push(A.c5(D.aM8,i,A.c(A.a("Ta\u015f\u0131ma: {x}",A.k(["x",l==null?k:l],v,r)),i,i,i,i,i,i,i,i,i),new B.cPB(s),i))}g.push(new B.uF(A.y(A.b([new B.iP(o,i,n,i),C.p,new B.a02(q,!0,i),C.ao,new A.de(C.x,8,8,C.z,m,i)],h),C.n,i,C.d,C.e,0,C.f),new A.e("myload-"+p,w),i))}return A.y(g,C.w,i,C.d,C.e,0,C.f)},
$S:576}
B.cPy.prototype={
$0(){return B.eH6(this.b,this.c,this.a.d)},
$S:0}
B.cPz.prototype={
$0(){return B.eH5(this.a,this.b)},
$S:0}
B.cPA.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:r=u.a
x=3
return A.h(B.au7(r,A.a("Y\xfck ilan\u0131 iptal edilsin mi?",null),A.a("Etkin teklifler kapan\u0131r ve teklif verenlere bildirilir.",null)),$async$$0)
case 3:if(!e||r.e==null){x=1
break}x=4
return A.h(u.b.aOq(u.c.a),$async$$0)
case 4:t=e
if(r.e==null){x=1
break}s=B.A1(t)
B.K9(r,s==null?A.a("Y\xfck ilan\u0131 iptal edildi.",null):s)
u.d.$0()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cPB.prototype={
$0(){return this.a.c.$1(D.mz)},
$S:0}
B.dEt.prototype={
$1(d){var x=null,w=A.c(this.a,x,x,x,x,x,x,x,x,x),v=A.c(this.b,x,x,x,x,x,x,x,x,x),u=this.c,t=A.j(u).e
t===$&&A.d()
t=A.a0(A.c(A.i(t,"logistics.vazgec",x),x,x,x,x,x,x,x,x,x),x,x,x,new B.dEq(d),x,x)
u=A.j(u).e
u===$&&A.d()
return A.ba(A.b([t,A.ap(!1,A.c(A.i(u,"logistics.onayla",x),x,x,x,x,x,x,x,x,x),C.q,x,x,D.cpO,x,x,x,new B.dEr(d),x,x)],y.p),v,x,x,!0,w)},
$S:12}
B.dEq.prototype={
$0(){A.S(this.a,!1).U(!1)
return null},
$S:0}
B.dEr.prototype={
$0(){A.S(this.a,!1).U(!0)
return null},
$S:0}
B.dGB.prototype={
$1(d){var x=null,w=this.a,v=A.a("Uygun ta\u015f\u0131y\u0131c\u0131lar",x),u=this.b,t=A.a("{route}. S\u0131ralama, sa\u011flanan \xf6l\xe7\xfct say\u0131s\u0131na g\xf6redir; puan ya da g\xfcven skoru \xfcretilmez. Ta\u015f\u0131y\u0131c\u0131lar kendi ara\xe7lar\u0131yla bu y\xfck\xfc g\xf6r\xfcp teklif verebilir.",A.k(["route",u.gKV()],y.N,y.X)),s=A.a("Ta\u015f\u0131y\u0131c\u0131lar e\u015fle\u015ftiriliyor\u2026",x)
return A.a8Z(A.bA(A.b([new B.oT(v,t,!1,x),new B.lI(new B.dGz(w,u),new B.dGA(),new A.bs(C.R,A.a("\u015eu anda bu y\xfck\xfcn zorunlu \xf6l\xe7\xfctlerini (ara\xe7 tipi, kapasite, \xfclke, tarih) kar\u015f\u0131layan m\xfcsait ara\xe7 yok. \u0130lan\u0131n\u0131z yay\u0131nda kal\u0131r; ta\u015f\u0131y\u0131c\u0131lar aramada g\xf6rebilir.",x),x,x),s,x,y.U)],y.p),x,x,x,x,x,!0),w)},
$S:156}
B.dGz.prototype={
$0(){return this.a.aUC(this.b.a)},
$S:1740}
B.dGA.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=y.p,j=A.b([],k)
for(x=J.O(e),w=y.N,v=y.X,u=y.O;x.k();){t=x.gu()
s=t.a
r=t.b
q=A.Ai()
p=t.c
q=q.h(0,p)
if(q==null)q=p
q=A.c(r+" \xb7 "+q,l,l,l,l,l,A.x(d).ok.w,l,l,l)
r=t.e
if(r>=1000){p=C.h.a8(r,1000)===0?0:1
p=A.a("{x} ton",A.k(["x",C.i.ag(r/1000,p)],w,v))
r=p}else r=""+r+" kg"
p=t.r
o=t.f
n=t.w
n=A.c(A.a("{x} kapasite \xb7 {availableCity} ({availableCountry}) \xb7 {x2} itibar\u0131yla",A.k(["x",r,"availableCity",p,"availableCountry",o,"x2",C.b.N(C.h.m(A.ae(n)),2,"0")+"."+C.b.N(C.h.m(A.a7(n)),2,"0")+"."+A.ab(n)],w,v)),l,l,l,l,l,l,l,l,l)
o=A.b([],k)
for(r=t.x,p=r.length,m=0;m<r.length;r.length===p||(0,A.v)(r),++m)o.push(new B.iP(r[m],C.ed,!1,l))
t=t.y
t=t===0?A.a("Platformda tamamlanm\u0131\u015f ta\u015f\u0131mas\u0131 hen\xfcz yok.",l):A.a("Platformda {completedShipments} tamamlanm\u0131\u015f ta\u015f\u0131ma.",A.k(["completedShipments",t],w,v))
j.push(new B.uF(A.y(A.b([q,C.J,n,C.p,new A.de(C.x,6,6,C.z,o,l),C.a1,A.c(t,l,l,l,l,l,A.x(d).ok.Q,l,l,l)],k),C.n,l,C.d,C.e,0,C.f),new A.e("match-"+s,u),l))}return A.y(j,C.w,l,C.d,C.e,0,C.f)},
$S:1741}
B.dGG.prototype={
$1(d){var x=this,w=null,v=x.a,u=x.b,t=u.gKV(),s=A.a("Teklifler y\xfckleniyor\u2026",w),r=A.j(x.c).e
r===$&&A.d()
return A.a8Z(A.bA(A.b([new B.oT("Gelen teklifler",t,!1,w),new B.lI(new B.dGE(v,u),new B.dGF(v,x.d),new A.bs(C.R,A.i(r,"logistics.henuzTeklifGelmediYeni",w),w,new A.e("logistics-offers-empty",y.O)),s,w,y.R)],y.p),w,w,w,w,w,!0),v)},
$S:156}
B.dGE.prototype={
$0(){return this.a.aUd(this.b.a)},
$S:261}
B.dGF.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=y.p,g=A.b([],h)
for(x=J.O(e),w=y.N,v=y.X,u=y.O,t=this.a,s=y.f,r=this.b;x.k();){q=x.gu()
p=q.a
o=A.c(B.dGt(q.r,q.w),i,i,i,i,i,A.x(d).ok.r,i,i,i)
n=B.egT()
m=q.ax
n=n.h(0,m)
if(n==null)n=m
n=A.al(A.b([new A.dR(1,C.aD,o,i),new B.iP(n,i,!1,i)],h),C.w,i,C.d,C.e,0,i)
o=q.c
l=q.e
if(l==null)l=""
else{k=A.Ai().h(0,l)
l=" \xb7 "+(k==null?l:k)}k=q.x
k=A.b([n,C.J,A.c(A.a("{carrierLabel}{x} \xb7 Y\xfckleme {x2} \xb7 {transitDays} g\xfcn",A.k(["carrierLabel",o,"x",l,"x2",C.b.N(C.h.m(A.ae(k)),2,"0")+"."+C.b.N(C.h.m(A.a7(k)),2,"0")+"."+A.ab(k),"transitDays",q.y],w,v)),i,i,i,i,i,i,i,i,i)],h)
o=q.Q
if(o.length!==0)k.push(A.c(A.a("Dahil: {x}",A.k(["x",new A.aa(o,A.dP0(),A.a2(o).i("aa<1,l>")).I(0,", ")],w,v)),i,i,i,i,i,i,i,i,i))
o=q.as
if(o!=null)k.push(A.c(A.a("Ek ko\u015fullar: {extraTerms}",A.k(["extraTerms",o],w,v)),i,i,i,i,i,i,i,i,i))
o=q.z
if(o!=null)k.push(A.c(o,i,i,i,i,i,i,i,i,i))
o=q.at.ar()
n=C.b.N(C.h.m(A.ae(o)),2,"0")
l=C.b.N(C.h.m(A.a7(o)),2,"0")
j=q.ay
j=j===0?A.a("Platformda tamamlanm\u0131\u015f ta\u015f\u0131mas\u0131 yok",i):A.a("{completedShipments} tamamlanm\u0131\u015f ta\u015f\u0131ma",A.k(["completedShipments",j],w,v))
k.push(A.c(A.a("Ge\xe7erlilik: {x} \xb7 {x2}",A.k(["x",n+"."+l+"."+A.ab(o),"x2",j],w,v)),i,i,i,i,i,A.x(d).ok.Q,i,i,i))
if(m==="sent"||m==="viewed"){o=d.D(s)
o=o==null?i:o.f
o=(o==null?$.aV():o).e
o===$&&A.d()
o=A.ap(!1,A.c(A.i(o,"logistics.kabulEt",i),i,i,i,i,i,i,i,i,i),C.q,i,i,new A.e("accept-"+p,u),i,i,i,new B.dGC(d,t,q,r,f),i,i)
n=d.D(s)
n=n==null?i:n.f
n=(n==null?$.aV():n).e
n===$&&A.d()
C.c.v(k,A.b([C.p,new A.de(C.x,8,0,C.z,A.b([o,A.cA(!1,A.c(A.i(n,"logistics.reddet",i),i,i,i,i,i,i,i,i,i),i,i,i,i,i,i,i,new B.dGD(t,q,d,f),i,i)],h),i)],h))}g.push(new B.uF(A.y(k,C.n,i,C.d,C.e,0,C.f),new A.e("offer-"+p,u),i))}return A.y(g,C.w,i,C.d,C.e,0,C.f)},
$S:578}
B.dGC.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:q=u.a
x=3
return A.h(B.au7(q,"Teklif kabul edilsin mi?",A.a("Y\xfck bu ta\u015f\u0131y\u0131c\u0131ya atan\u0131r, ta\u015f\u0131ma kayd\u0131 olu\u015fur ve di\u011fer teklifler reddedilir.",null)),$async$$0)
case 3:if(!e){x=1
break}x=4
return A.h(u.b.aMg(u.c.a),$async$$0)
case 4:t=e
if(q.e==null){x=1
break}s=B.A1(t)
r=s==null
B.K9(q,r?A.a("Teklif kabul edildi; ta\u015f\u0131ma planland\u0131.",null):s)
if(r){A.S(q,!1).d3()
u.d.$1(D.mz)}else u.e.$0()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.dGD.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(u.a.a8O(u.b.a,"reject"),$async$$0)
case 3:s=e
r=u.c
if(r.e==null){x=1
break}t=B.A1(s)
B.K9(r,t==null?A.a("Teklif reddedildi.",null):t)
u.d.$0()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cPH.prototype={
$3(d,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=y.p,e=A.b([],f)
for(x=J.O(a0),w=y.N,v=y.X,u=y.O,t=this.b,s=y.f,r=this.a;x.k();){q=x.gu()
p=q.a
o=q.ch
if(o==null)o=""
o=A.c(o,g,g,g,g,g,A.x(d).ok.w,g,g,g)
n=B.egT()
m=q.ax
n=n.h(0,m)
if(n==null)n=m
n=A.al(A.b([new A.dR(1,C.aD,o,g),new B.iP(n,g,m==="accepted",g)],f),C.w,g,C.d,C.e,0,g)
o=B.dGt(q.r,q.w)
l=q.c
k=q.x
j=C.b.N(C.h.m(A.ae(k)),2,"0")
i=C.b.N(C.h.m(A.a7(k)),2,"0")
h=q.at.ar()
h=A.c(A.a("{x} \xb7 {carrierLabel} \xb7 Y\xfckleme {x2} \xb7 ge\xe7erlilik {x3}",A.k(["x",o,"carrierLabel",l,"x2",j+"."+i+"."+A.ab(k),"x3",C.b.N(C.h.m(A.ae(h)),2,"0")+"."+C.b.N(C.h.m(A.a7(h)),2,"0")+"."+A.ab(h)],w,v)),g,g,g,g,g,g,g,g,g)
k=A.b([],f)
o=m==="draft"
if(o){l=d.D(s)
l=l==null?g:l.f
l=(l==null?$.aV():l).e
l===$&&A.d()
k.push(A.a0(A.c(A.i(l,"logistics.gonder",g),g,g,g,g,g,g,g,g,g),g,g,g,new B.cPE(t,q,d,a1),g,g))}if(o||m==="sent"||m==="viewed"){o=d.D(s)
o=o==null?g:o.f
o=(o==null?$.aV():o).e
o===$&&A.d()
k.push(A.a0(A.c(A.i(o,"logistics.geriCek",g),g,g,g,g,g,g,g,g,g),g,g,g,new B.cPF(t,q,d,a1),g,g))}if(q.CW!=null){q=d.D(s)
q=q==null?g:q.f
q=(q==null?$.aV():q).e
q===$&&A.d()
k.push(A.a0(A.c(A.i(q,"logistics.tasimayaGit",g),g,g,g,g,g,g,g,g,g),g,g,g,new B.cPG(r),g,g))}e.push(new B.uF(A.y(A.b([n,C.J,h,new A.de(C.x,8,0,C.z,k,g)],f),C.n,g,C.d,C.e,0,C.f),new A.e("myoffer-"+p,u),g))}return A.y(e,C.w,g,C.d,C.e,0,C.f)},
$S:578}
B.cPE.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(u.a.a8O(u.b.a,"send"),$async$$0)
case 3:s=e
r=u.c
if(r.e==null){x=1
break}t=B.A1(s)
B.K9(r,t==null?A.a("Teklif g\xf6nderildi.",null):t)
u.d.$0()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cPF.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(u.a.a8O(u.b.a,"withdraw"),$async$$0)
case 3:s=e
r=u.c
if(r.e==null){x=1
break}t=B.A1(s)
B.K9(r,t==null?A.a("Teklif geri \xe7ekildi.",null):t)
u.d.$0()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cPG.prototype={
$0(){return this.a.c.$1(D.mz)},
$S:0}
B.dyX.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.eeS(v.b,null),$async$$0)
case 2:if(e===!0){u=v.a
u.j(new B.dyW(u))}return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dyW.prototype={
$0(){return this.a.d++},
$S:0}
B.dyY.prototype={
$3(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=y.N,f=A.M(g,y.e)
for(x=J.O(e),w=y.B;x.k();){v=x.gu()
u=v.c
t=f.h(0,u)
if(t==null){t=A.b([],w)
f.n(0,u,t)
u=t}else u=t
J.d1(u,v)}x=y.p
w=A.b([],x)
for(v=new A.an(f,f.$ti.i("an<1,2>")).gJ(0),u=y.f,t=y.O,s=this.a,r=y.X;v.k();){q=v.d
q.toString
p=A.b([],x)
if(f.a>1)p.push(new A.H(D.aCx,A.c(A.a("{key} \xb7 {length} ara\xe7",A.k(["key",q.a,"length",J.bI(q.b)],g,r)),h,h,h,h,h,A.x(d).ok.x,h,h,h),h))
for(q=J.O(q.b);q.k();){o=q.gu()
n=o.a
m=A.Ai()
l=o.d
m=m.h(0,l)
if(m==null)m=l
m=A.c(m+" \xb7 "+o.e,h,h,h,h,h,A.x(d).ok.w,h,h,h)
l=A.k(["available",A.a("M\xfcsait",h),"busy",A.a("Me\u015fgul",h),"maintenance",A.a("Bak\u0131mda",h),"inactive",A.a("Pasif",h)],g,g)
k=o.f
l=l.h(0,k)
if(l==null)l=k
j=o.y
if(j>=1000){i=C.h.a8(j,1000)===0?0:1
i=A.a("{x} ton",A.k(["x",C.i.ag(j/1000,i)],g,r))
j=i}else j=""+j+" kg"
j=A.b([new B.iP(l,h,k==="available",h),new B.iP(j,D.Ru,!1,h)],x)
l=o.z
if(l!=null)j.push(new B.iP(C.i.ag(l,0)+" m\xb3",h,!1,h))
l=o.r
if(l!=null){k=B.egU().h(0,l)
j.push(new B.iP(k==null?l:k,h,!1,h))}l=o.ax
k=o.at
i=o.ay
j.push(new B.iP(A.a("Bo\u015falaca\u011f\u0131 yer: {availableCity} ({availableCountry}), {x}",A.k(["availableCity",l,"availableCountry",k,"x",C.b.N(C.h.m(A.ae(i)),2,"0")+"."+C.b.N(C.h.m(A.a7(i)),2,"0")+"."+A.ab(i)],g,r)),C.fg,!1,h))
l=o.ch
k=l!=null
if(k){i=o.CW
j.push(new B.iP(A.a("D\xf6n\xfc\u015f: {x} ({homeCountry})",A.k(["x",i==null?"":i,"homeCountry",l],g,r)),C.Fm,!1,h))}l=o.as
if(l.length!==0)j.push(new B.iP(A.a("\xdclkeler: {x}",A.k(["x",C.c.I(l,", ")],g,r)),h,!1,h))
l=o.cx
if(l>0)j.push(new B.iP(A.a("{activeShipments} etkin ta\u015f\u0131ma",A.k(["activeShipments",l],g,r)),h,!1,h))
l=d.D(u)
l=l==null?h:l.f
l=(l==null?$.aV():l).e
l===$&&A.d()
l=A.b([A.eq(A.c(A.i(l,"logistics.banaUygunYukler",h),h,h,h,h,h,h,h,h,h),new A.e("vehicle-loads-"+n,t),new B.dyT(s,d,o))],x)
if(k){k=d.D(u)
k=k==null?h:k.f
k=(k==null?$.aV():k).e
k===$&&A.d()
l.push(A.cA(!1,A.c(A.i(k,"logistics.donusYukleri",h),h,h,h,h,h,h,h,h,h),h,h,h,h,h,h,h,new B.dyU(s,d,o),h,h))}k=d.D(u)
k=k==null?h:k.f
k=(k==null?$.aV():k).e
k===$&&A.d()
l.push(A.a0(A.c(A.i(k,"logistics.duzenle",h),h,h,h,h,h,h,h,h,h),h,h,h,new B.dyV(d,o,a0),h,h))
p.push(new B.uF(A.y(A.b([m,C.a1,new A.de(C.x,6,6,C.z,j,h),C.p,new A.de(C.x,8,8,C.z,l,h)],x),C.n,h,C.d,C.e,0,C.f),new A.e("vehicle-"+n,t),h))}C.c.v(w,p)}return A.y(w,C.B,h,C.d,C.e,0,C.f)},
$S:1743}
B.dyT.prototype={
$0(){return B.e_S(this.b,this.c,!1,this.a.a.c)},
$S:0}
B.dyU.prototype={
$0(){return B.e_S(this.b,this.c,!0,this.a.a.c)},
$S:0}
B.dyV.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.eeS(v.a,v.b),$async$$0)
case 2:if(e===!0)v.c.$0()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dyS.prototype={
$0(){return this.a.d.$1(D.yu)},
$S:0}
B.dyR.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.b([],y.B)
for(x=J.O(e);x.k();){w=x.gu()
if(w.ch!=null)j.push(w)}if(j.length===0){j=A.j(d).e
j===$&&A.d()
j=A.i(j,"logistics.araclarinizdaDonmekIstedigimYer",k)
x=A.j(d).e
x===$&&A.d()
return new A.bs(C.R,j,A.a0(A.c(A.i(x,"logistics.araclarim",k),k,k,k,k,k,k,k,k,k),k,k,k,new B.dyP(this.a),k,k),k)}x=y.p
w=A.b([],x)
for(v=j.length,u=y.N,t=y.X,s=y.O,r=this.a,q=y.f,p=0;p<j.length;j.length===v||(0,A.v)(j),++p){o=j[p]
n=o.d
m=A.Ai().h(0,n)
n=m==null?n:m
n=A.c(n+" \xb7 "+o.e,k,k,k,k,k,A.x(d).ok.w,k,k,k)
m=o.CW
if(m==null)m=""
l=o.ay
l=A.c(A.a("{availableCity} ({availableCountry}) \u2192 {x} ({homeCountry}), {x2} itibar\u0131yla",A.k(["availableCity",o.ax,"availableCountry",o.at,"x",m,"homeCountry",o.ch,"x2",C.b.N(C.h.m(A.ae(l)),2,"0")+"."+C.b.N(C.h.m(A.a7(l)),2,"0")+"."+A.ab(l)],u,t)),k,k,k,k,k,k,k,k,k)
m=d.D(q)
m=m==null?k:m.f
m=(m==null?$.aV():m).e
m===$&&A.d()
w.push(new B.uF(A.y(A.b([n,l,C.p,A.eq(A.c(A.i(m,"logistics.donusYukleriniGoster",k),k,k,k,k,k,k,k,k,k),new A.e("return-loads-"+o.a,s),new B.dyQ(r,d,o))],x),C.n,k,C.d,C.e,0,C.f),k,k))}return A.y(w,C.w,k,C.d,C.e,0,C.f)},
$S:1744}
B.dyP.prototype={
$0(){return this.a.d.$1(D.yu)},
$S:0}
B.dyQ.prototype={
$0(){return B.e_S(this.b,this.c,!0,this.a.e)},
$S:0}
B.dI7.prototype={
$1(d){var x=this,w=null,v=x.a,u=x.b,t=u?A.a("D\xf6n\xfc\u015f y\xfckleri",w):A.a("Bana uygun y\xfckler",w),s=x.c,r=A.a("{title}. Her y\xfckte sa\u011flanan \xf6l\xe7\xfctler g\xf6sterilir.",A.k(["title",s.giJ()],y.N,y.X)),q=u?A.a("\u015eu anda d\xf6n\xfc\u015f rotan\u0131zda uygun a\xe7\u0131k y\xfck yok.",w):A.a("\u015eu anda bu araca uygun a\xe7\u0131k y\xfck yok.",w)
return A.a8Z(A.bA(A.b([new B.oT(t,r,!1,w),new B.lI(new B.dI5(v,s,u),new B.dI6(x.d),new A.bs(C.R,q,w,w),w,w,y.a)],y.p),w,w,w,w,w,!0),v)},
$S:156}
B.dI5.prototype={
$0(){return this.a.aUg(this.b.a,this.c)},
$S:264}
B.dI6.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=null,m=y.p,l=A.b([],m)
for(x=J.O(e),w=this.a,v=y.f,u=y.O;x.k();){t=x.gu()
s=t.a
r=A.b([],m)
for(q=t.fx,p=q.length,o=0;o<q.length;q.length===p||(0,A.v)(q),++o)r.push(new B.iP(q[o],C.ed,!1,n))
q=d.D(v)
q=q==null?n:q.f
q=(q==null?$.aV():q).e
q===$&&A.d()
l.push(new B.uF(A.y(A.b([new B.a02(t,!1,n),C.p,new A.de(C.x,6,6,C.z,r,n),C.p,A.qV(I.ot,n,A.c(A.i(q,"logistics.teklifVer",n),n,n,n,n,n,n,n,n,n),new B.dI4(d,t,w))],m),C.n,n,C.d,C.e,0,C.f),new A.e("vload-"+s,u),n))}return A.y(l,C.w,n,C.d,C.e,0,C.f)},
$S:576}
B.dI4.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(B.eiD(u,v.b),$async$$0)
case 2:if(e===!0&&u.e!=null){A.S(u,!1).d3()
v.c.$0()}return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dI8.prototype={
$1(d){return A.a8Z(new B.arZ(this.b,null),this.a)},
$S:156}
B.dyt.prototype={
$0(){var x=this.a
x.dx=!0
x.dy=null},
$S:0}
B.dyu.prototype={
$0(){var x=this.a
x.dx=!1
x.dy=this.b},
$S:0}
B.dyD.prototype={
$1(d){return this.a.db=d},
$S:4}
B.dyE.prototype={
$1(d){var x=this.a
return x.j(new B.dyC(x,d))},
$S:4}
B.dyC.prototype={
$0(){var x=this.b
x.toString
return this.a.f=x},
$S:0}
B.dyF.prototype={
$1(d){var x=this.a
return x.j(new B.dyB(x,d))},
$S:4}
B.dyB.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dyH.prototype={
$1(d){return C.b.t(d==null?"":d).length<2?A.a("Plaka girin",null):null},
$S:37}
B.dyI.prototype={
$1(d){var x=A.b4(C.b.t(d==null?"":d),null)
return x==null||x<100||x>6e4?"100\u201360.000":null},
$S:37}
B.dyJ.prototype={
$1(d){var x=this.a
return x.j(new B.dyA(x,d))},
$S:4}
B.dyA.prototype={
$0(){var x=this.b
x.toString
return this.a.cy=x},
$S:0}
B.dyK.prototype={
$1(d){var x=this.a
return x.j(new B.dyz(x,d))},
$S:4}
B.dyz.prototype={
$0(){var x=this.b
if(x==null)x="TR"
return this.a.as=x},
$S:0}
B.dyL.prototype={
$1(d){return C.b.t(d==null?"":d).length<2?A.a("\u015eehir girin",null):null},
$S:37}
B.dyM.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=new A.aD(Date.now(),0,!1).aw(-864e8)
t=new A.aD(Date.now(),0,!1).aw(31536e9)
s=v.a
r=s.ga_T().eu(new A.aD(Date.now(),0,!1))?new A.aD(Date.now(),0,!1):s.ga_T()
x=2
return A.h(A.hY(v.b,u,null,r,t),$async$$0)
case 2:q=e
if(q!=null)s.j(new B.dyy(s,q))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dyy.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.dyN.prototype={
$1(d){var x=this.a
return x.j(new B.dyx(x,d))},
$S:4}
B.dyx.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.dyO.prototype={
$1(d){var x=this.a
return x.j(new B.dyw(x,d,this.b))},
$S:2}
B.dyw.prototype={
$0(){var x=this.a,w=this.c
return this.b?x.ga_1().L(0,w):x.ga_1().T(0,w)},
$S:0}
B.dyG.prototype={
$1(d){var x=this.a
return x.j(new B.dyv(x,d,this.b))},
$S:2}
B.dyv.prototype={
$0(){var x=this.a,w=this.c.a
return this.b?x.gZF().L(0,w):x.gZF().T(0,w)},
$S:0}
B.dje.prototype={
$3(d,e,f){var x,w=A.b([],y.p)
for(x=J.O(e);x.k();)w.push(new B.b_C(x.gu(),f,null))
return A.y(w,C.w,null,C.d,C.e,0,C.f)},
$S:1745}
B.dja.prototype={
$1(d){return new B.Qw(this.a,null)},
$S:z+9}
B.djb.prototype={
$0(){return this.a.vl(this.b,this.c)},
$S:0}
B.djc.prototype={
$0(){return this.a.vl(this.b,this.c)},
$S:0}
B.djd.prototype={
$0(){return B.eFO(this.a,this.b)},
$S:0}
B.dFw.prototype={
$1(d){var x=null,w=this.a,v=A.a("Ta\u015f\u0131ma ge\xe7mi\u015fi",x),u=this.b,t=A.j(this.c).e
t===$&&A.d()
return A.a8Z(A.bA(A.b([new B.oT(v,u.d,!1,x),new B.lI(new B.dFu(w,u),new B.dFv(),new A.bs(C.R,A.i(t,"logistics.kayitYok",x),x,x),x,x,y.o)],y.p),x,x,x,x,x,!0),w)},
$S:156}
B.dFu.prototype={
$0(){return this.a.au7(this.b.a)},
$S:1746}
B.dFv.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=A.b([],y.p)
for(x=J.O(e);x.k();){w=x.gu()
v=B.auS()
u=w.b
v=v.h(0,u)
v=A.c(v==null?u:v,o,o,o,o,o,o,o,o,o)
u=w.e
t=u.ar()
s=C.b.N(C.h.m(A.ae(t)),2,"0")
r=C.b.N(C.h.m(A.a7(t)),2,"0")
q=C.b.N(C.h.m(A.bJ(u.ar())),2,"0")
u=C.b.N(C.h.m(A.cn(u.ar())),2,"0")
p=w.d?" \xb7 siz":A.a(" \xb7 kar\u015f\u0131 taraf",o)
w=w.c
w=w==null?"":"\n"+w
n.push(A.aO(!1,C.A,o,o,!0,o,o,o,!0,o,o,C.rs,o,o,o,o,o,!1,o,o,o,o,o,A.c(s+"."+r+"."+A.ab(t)+" "+q+":"+u+p+w,o,o,o,o,o,o,o,o,o),o,v,o,o,o))}return A.y(n,C.w,o,C.d,C.e,0,C.f)},
$S:1747}
B.c2v.prototype={
$1(d){var x=this.a
return x.j(new B.c2u(x,d))},
$S:4}
B.c2u.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.c2w.prototype={
$0(){A.S(this.a,!1).U(null)
return null},
$S:0}
B.c2x.prototype={
$0(){var x=this.a,w=x.d
w.toString
x=C.b.t(x.e.a.a)
A.S(this.b,!1).U(new A.B(w,x))
return null},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a.installInstanceTearOff,v=a._instance_0u
var u
x(u=B.alN.prototype,"gbo9","aBR",0)
w(u,"gaE1",0,0,null,["$1","$0"],["H4","bwq"],1,0,0)
v(B.a0I.prototype,"gaE2","aE3",4)
x(B.anv.prototype,"gbEB","bEC",7)
v(B.as_.prototype,"gbws","a13",8)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.dc,[B.dDd,B.bnC,B.cKu,B.cKA,B.cX1,B.cX_,B.dc5,B.dc6,B.dfC,B.dfs,B.dft,B.dfu,B.dfv,B.dTb,B.cTf,B.cT7,B.cT4,B.cT5,B.cT8,B.cT9,B.cTa,B.cTb,B.d0x,B.d0U,B.d0W,B.d0K,B.d0L,B.d0Y,B.d0P,B.d0Q,B.d0R,B.d0S,B.d0T,B.d1_,B.d0M,B.d0N,B.d0O,B.cPC,B.dEt,B.dGB,B.dGA,B.dGG,B.dGF,B.cPH,B.dyY,B.dyR,B.dI7,B.dI6,B.dI8,B.dyD,B.dyE,B.dyF,B.dyH,B.dyI,B.dyJ,B.dyK,B.dyL,B.dyN,B.dyO,B.dyG,B.dje,B.dja,B.dFw,B.dFv,B.c2v])
w(A.dF,[B.dDc,B.cKt,B.cKs,B.cKv,B.cKw,B.cKx,B.cKy,B.cKz,B.d7R,B.cX0,B.cWZ,B.djG,B.cWf,B.dfk,B.dfl,B.dfr,B.dfq,B.dfp,B.dfo,B.dfw,B.dfn,B.dfx,B.dfy,B.dfm,B.dfz,B.dfA,B.cTe,B.cSX,B.cSY,B.cT1,B.cT3,B.cT6,B.cT2,B.cT0,B.cT_,B.cSZ,B.cTc,B.cTd,B.d0v,B.d0w,B.d0V,B.d0X,B.d0G,B.d0F,B.d0Z,B.d0E,B.d0D,B.d10,B.d0H,B.d0C,B.d0I,B.d0B,B.d0J,B.d0A,B.d0z,B.d0y,B.cPD,B.cPy,B.cPz,B.cPA,B.cPB,B.dEq,B.dEr,B.dGz,B.dGE,B.dGC,B.dGD,B.cPE,B.cPF,B.cPG,B.dyX,B.dyW,B.dyT,B.dyU,B.dyV,B.dyS,B.dyP,B.dyQ,B.dI5,B.dI4,B.dyt,B.dyu,B.dyC,B.dyB,B.dyA,B.dyz,B.dyM,B.dyy,B.dyx,B.dyw,B.dyv,B.djb,B.djc,B.djd,B.dFu,B.c2u,B.c2w,B.c2x])
w(A.iN,[B.nD,B.pE])
w(A.E,[B.BP,B.lI,B.RH,B.apA,B.RC,B.anu,B.as0,B.arZ,B.Qw])
w(A.G,[B.alN,B.atz,B.aVQ,B.aZU,B.aVj,B.anv,B.b2J,B.as_,B.aNV])
v(B.a0I,B.atz)
w(A.ew,[B.d7S,B.cWk,B.dfB])
w(A.N,[B.uF,B.oT,B.iP,B.DT,B.a02,B.b_K,B.DR,B.aZv,B.aVB,B.aUV,B.aUW,B.b2I,B.b_D,B.b_C])
v(B.bnh,A.R)
x(B.atz,A.fI)})()
A.d9(b.typeUniverse,JSON.parse('{"lI":{"E":[],"r":[]},"RH":{"E":[],"r":[]},"apA":{"E":[],"r":[]},"RC":{"E":[],"r":[]},"anu":{"E":[],"r":[]},"as0":{"E":[],"r":[]},"arZ":{"E":[],"r":[]},"Qw":{"E":[],"r":[]},"BP":{"E":[],"r":[]},"alN":{"G":["BP"]},"a0I":{"G":["lI<1>"]},"uF":{"N":[],"r":[]},"oT":{"N":[],"r":[]},"iP":{"N":[],"r":[]},"aVQ":{"G":["RH"]},"DT":{"N":[],"r":[]},"a02":{"N":[],"r":[]},"b_K":{"N":[],"r":[]},"DR":{"N":[],"r":[]},"aZv":{"N":[],"r":[]},"aVB":{"N":[],"r":[]},"aZU":{"G":["apA"]},"aVj":{"G":["RC"]},"anv":{"G":["anu"]},"aUV":{"N":[],"r":[]},"aUW":{"N":[],"r":[]},"b2J":{"G":["as0"]},"b2I":{"N":[],"r":[]},"as_":{"G":["arZ"]},"b_D":{"N":[],"r":[]},"b_C":{"N":[],"r":[]},"aNV":{"G":["Qw"]}}'))
A.a1g(b.typeUniverse,JSON.parse('{"atz":1}'))
var y=(function rtii(){var x=A.U
return{f:x("h8"),m:x("vh"),W:x("cZ<pE>"),n:x("cZ<l>"),M:x("ai<l,u<l>>"),r:x("ay<l>"),d:x("ay<l?>"),c:x("z<cZ<pE>>"),i:x("z<cZ<l>>"),A:x("z<vr>"),I:x("z<ay<l>>"),t:x("z<ay<D>>"),u:x("z<ay<l?>>"),C:x("z<ll<vM>>"),D:x("z<m7>"),v:x("z<nD>"),b:x("z<+(nD,l,l)>"),s:x("z<l>"),V:x("z<wD>"),B:x("z<mq>"),p:x("z<r>"),w:x("c2<vM>"),e:x("u<mq>"),K:x("pC"),E:x("pE"),l:x("hw"),P:x("bR"),Y:x("+(l,l)"),N:x("l"),O:x("e<l>"),U:x("lI<tr>"),R:x("lI<tJ>"),a:x("lI<pC>"),x:x("lI<ug>"),o:x("lI<uh>"),L:x("lI<mq>"),y:x("C"),z:x("@"),S:x("D"),X:x("R?"),T:x("l?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aso=new A.aU(0,980,0,1/0)
D.aCx=new A.aB(0,4,0,8)
D.Ru=new A.W(984667,"MaterialIcons",!1)
D.aHx=new A.W(61349,"MaterialIcons",!1)
D.aKH=new A.aI(D.aHx,null,null,null,null)
D.aLu=new A.aI(M.R6,null,null,null,null)
D.aM8=new A.aI(C.x6,null,null,null,null)
D.yt=new B.nD("Genel bak\u0131\u015f",C.r8,0,"overview")
D.a41=new B.nD("Y\xfck ara",C.fS,1,"search")
D.a40=new B.nD("D\xf6n\xfc\u015f y\xfckleri",C.Fm,2,"returnLoads")
D.yu=new B.nD("Ara\xe7lar\u0131m ve filom",C.re,6,"vehicles")
D.t9=new B.nD("G\xf6nderdi\u011fim teklifler",C.fP,5,"myOffers")
D.mz=new B.nD("Ta\u015f\u0131malar\u0131m",C.x6,7,"shipments")
D.aUb=x([D.yt,D.a41,D.a40,D.yu,D.t9,D.mz],y.v)
D.GU=new B.nD("Y\xfck yay\u0131nla",C.Qo,3,"post")
D.GV=new B.nD("Y\xfcklerim",C.EU,4,"myLoads")
D.b1i=x([D.yt,D.GU,D.GV,D.mz],y.v)
D.Ws=x(["TRY","EUR","USD","GBP"],y.s)
D.b3q=x(["Nakliye sigortas\u0131","Y\xfckleme","Bo\u015faltma","G\xfcmr\xfck i\u015flemleri takibi","Spanzet/ba\u011flama"],y.s)
D.b7p=x(["cancelled"],y.s)
D.b94=x([],A.U("z<pC>"))
D.XC=x([],y.B)
D.ys=new B.pE("Y\xfck sahibiyim",0,"shipper")
D.a4_=new B.pE("Ta\u015f\u0131y\u0131c\u0131y\u0131m",1,"carrier")
D.Zb=x([D.ys,D.a4_],A.U("z<pE>"))
D.bse={planned:0,vehicle_assigned:1,loading:2,picked_up:3,in_transit:4,delayed:5}
D.bhP=x(["vehicle_assigned"],y.s)
D.bbA=x(["in_transit","delayed","failed"],y.s)
D.b7T=x(["delivered","delayed","failed"],y.s)
D.bbB=x(["in_transit","delivered","failed"],y.s)
D.bly=new A.ai(D.bse,[D.bhP,H.YL,H.Zc,D.bbA,D.b7T,D.bbB],y.M)
D.brg={delivered:0,disputed:1,confirmed:2}
D.b7v=x(["confirmed","disputed"],y.s)
D.b7u=x(["confirmed"],y.s)
D.boz=new A.ai(D.brg,[D.b7v,D.b7u,H.Gg],y.M)
D.bdo=x(["logistics"],y.s)
D.ax2=new A.Ul(D.bdo,null)
D.bxz=new A.H(C.eb,D.ax2,null)
D.bHm=new A.dS("/lojistik",null)
D.bv2={logistics_loads:0,logistics_offers:1,logistics_shipments:2}
D.bKJ=new A.bp(D.bv2,3,A.U("bp<l>"))
D.c2S=new A.e("logistics-myloads-empty",y.O)
D.c3I=new A.e("offer-days",y.O)
D.c3S=new A.e("logistics-post-error",y.O)
D.c60=new A.e("vehicle-add",y.O)
D.c8q=new A.e("logistics-search",y.O)
D.ceo=new A.e("logistics-error",y.O)
D.cf3=new A.e("post-pickup-from",y.O)
D.cgq=new A.e("logistics-note-save",y.O)
D.chg=new A.e("post-dest-country",y.O)
D.chH=new A.e("vehicle-save",y.O)
D.chM=new A.e("logistics-note",y.O)
D.chN=new A.e("logistics-role",y.O)
D.cjz=new A.e("post-dest-city",y.O)
D.coH=new A.e("vehicle-city",y.O)
D.cpO=new A.e("logistics-confirm",y.O)
D.cut=new A.e("logistics-post-stepper",y.O)
D.cv3=new A.e("logistics-sign-in",y.O)
D.cvr=new A.e("vehicle-plate",y.O)
D.czw=new A.e("vehicle-capacity",y.O)
D.cAv=new A.e("post-origin-city",y.O)
D.cAK=new A.e("logistics-page",y.O)
D.cBj=new A.e("logistics-party",y.O)
D.cDQ=new A.e("post-weight",y.O)
D.cKs=new B.b_D(null)})()};
(a=>{a["0wHgX3qsO2NmAtdyqtAB2IN9f8A="]=a.current})($__dart_deferred_initializers__);