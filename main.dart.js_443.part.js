((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,F,K,G,L,B={
eOS(d){var x=d==null?"":d,w=x.toLowerCase()
if(w.length===0)return null
x=A.a4("d\xf6n\xfc\u015f y\xfck|arac\u0131m|ara\xe7(\u0131m)? i\xe7in|y\xfck (bul|ar\u0131yorum)|ta\u015f\u0131y\u0131c\u0131y\u0131m|nakliyeciyim|bo\u015f (ara\xe7|d\xf6n\xfcyorum)",!0,!1)
if(x.b.test(w))return D.a40
return D.yw},
evG(d,e,f){return new B.Ce(e,d,f,null)},
e8Q(d,e){return A.S(d,!1).b5(A.ch(new B.bnQ(e,null),!1,D.bHf,y.H))},
K9(d){return C.b.N(C.h.m(A.af(d)),2,"0")+"."+C.b.N(C.h.m(A.aa(d)),2,"0")+"."+A.ab(d)},
dHW(d,e){var x,w,v,u,t=(C.i.ac(d)===d?C.i.ah(d,0):C.i.ah(d,2)).split("."),s=new A.dZ(""),r=t[0]
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&C.h.a7(x-w,3)===0)v=s.a=v+"."
v+=r[w]
s.a=v}u=t.length>1?","+t[1]:""
return s.m(0)+u+" "+e},
efg(d){var x
if(d>=1000){x=C.h.a7(d,1000)===0?0:1
x=A.a("{x} ton",A.k(["x",C.i.ah(d/1000,x)],y.N,y.X))}else x=""+d+" kg"
return x},
Ko(d,e){var x=null,w=A.dn(d)
return w==null?x:w.ab(A.aR(x,x,x,x,x,C.j,x,A.c(e,x,x,x,x,x,x,x,x,x),x,C.H,x,x,x,x,x,x,x,x,x,x))},
Ap(d){var x,w
A:{x=null
if(d instanceof A.I)break A
if(d instanceof A.as){x=A.a("Ak\u0131ll\u0131 Ta\u015f\u0131ma sunucu bile\u015fenleri bu ortamda kurulu de\u011fil.",null)
break A}if(d instanceof A.b0){x=A.a("Oturumunuz sona erdi. L\xfctfen yeniden giri\u015f yap\u0131n.",null)
break A}if(d instanceof A.a3){w=d.a
x=w
break A}}return x},
ekj(d,e){return A.eX(d,null,new B.dUO(e),"Kapat",!0,A.a("Teklif ver: {route}",A.k(["route",e.gKZ()],y.N,y.X)),y.y)},
aum(d,e,f){var x=0,w=A.q(y.y),v,u
var $async$aum=A.m(function(g,h){if(g===1)return A.n(h,w)
for(;;)switch(x){case 0:x=3
return A.h(A.cN(null,null,!0,null,new B.dFW(e,f,d),d,null,!0,!0,y.y),$async$aum)
case 3:u=h
v=u==null?!1:u
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$aum,w)},
eIL(d,e){var x=E.mY(d),w=A.j(d).e
w===$&&A.d()
return A.eX(d,null,new B.dI3(x,e),"Kapat",!1,A.i(w,"logistics.uygunTasiyicilar",null),y.H)},
eIM(d,e,f){var x=E.mY(d),w=A.j(d).e
w===$&&A.d()
return A.eX(d,null,new B.dI8(x,e,d,f),"Kapat",!1,A.i(w,"logistics.gelenTeklifler",null),y.H)},
eK4(){var x=null,w=y.N
return A.k(["available",A.a("M\xfcsait",x),"busy",A.a("Me\u015fgul",x),"maintenance",A.a("Bak\u0131mda",x),"inactive",A.a("Pasif",x)],w,w)},
e1r(d,e,f,g){var x=E.mY(d),w=f?A.a("D\xf6n\xfc\u015f y\xfckleri",null):A.a("Bana uygun y\xfckler",null)
return A.eX(d,null,new B.dJA(x,f,e,g),"Kapat",!1,w,y.H)},
egw(d,e){var x=E.mY(d),w=e==null?A.a("Ara\xe7 ekle",null):A.a("Arac\u0131 d\xfczenle",null)
return A.eX(d,null,new B.dJB(x,e),"Kapat",!0,w,y.y)},
egj(){var x=null,w=y.N
return A.k(["vehicle_assigned",A.a("Ara\xe7 ve s\xfcr\xfcc\xfc ata",x),"loading",A.a("Y\xfckleme ba\u015flad\u0131",x),"picked_up",A.a("Y\xfck\xfc teslim ald\u0131m",x),"in_transit",A.a("Yola \xe7\u0131kt\u0131",x),"delayed",A.a("Gecikme bildir",x),"delivered",A.a("Teslim ettim",x),"confirmed",A.a("Teslimat\u0131 do\u011frula",x),"completed",A.a("\u0130\u015flemi tamamla",x),"cancelled",A.a("Ta\u015f\u0131may\u0131 iptal et",x),"disputed",A.a("\u0130tiraz a\xe7",x),"failed",A.a("Teslimat ba\u015far\u0131s\u0131z",x)],w,w)},
eHt(d,e){var x=E.mY(d),w=A.j(d).e
w===$&&A.d()
return A.eX(d,null,new B.dGZ(x,e,d),"Kapat",!1,A.i(w,"logistics.tasimaGecmisi",null),y.H)},
dEG:function dEG(d){this.a=d},
dEF:function dEF(d){this.a=d},
nP:function nP(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
pX:function pX(d,e,f){this.c=d
this.a=e
this.b=f},
Ce:function Ce(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bnQ:function bnQ(d,e){this.a=d
this.b=e},
alZ:function alZ(){var _=this
_.e=_.d=$
_.f=0
_.c=_.a=null},
cLt:function cLt(d){this.a=d},
cLs:function cLs(d,e,f){this.a=d
this.b=e
this.c=f},
cLr:function cLr(d,e){this.a=d
this.b=e},
cLz:function cLz(d){this.a=d},
cLu:function cLu(d,e){this.a=d
this.b=e},
cLv:function cLv(d){this.a=d},
cLw:function cLw(d){this.a=d},
cLx:function cLx(d){this.a=d},
cLy:function cLy(d){this.a=d},
lO:function lO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.$ti=i},
a0Y:function a0Y(d,e,f,g){var _=this
_.d=$
_.aQ$=d
_.bk$=e
_.aT$=f
_.c=_.a=null
_.$ti=g},
d8X:function d8X(d){this.a=d},
d8Y:function d8Y(d){this.a=d},
uZ:function uZ(d,e,f){this.c=d
this.d=e
this.a=f},
p9:function p9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
iR:function iR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
RV:function RV(d,e){this.c=d
this.a=e},
aW2:function aW2(){var _=this
_.c=_.a=_.e=_.d=null},
cY4:function cY4(d){this.a=d},
cY3:function cY3(d,e){this.a=d
this.b=e},
cY2:function cY2(d){this.a=d},
cY1:function cY1(d,e){this.a=d
this.b=e},
Ef:function Ef(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
a0g:function a0g(d,e,f){this.c=d
this.d=e
this.a=f},
b_X:function b_X(d,e){this.c=d
this.a=e},
dkV:function dkV(d){this.a=d},
Ed:function Ed(d,e){this.c=d
this.a=e},
aZJ:function aZJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dde:function dde(d){this.a=d},
ddf:function ddf(d,e){this.a=d
this.b=e},
aVP:function aVP(d,e,f){this.c=d
this.d=e
this.a=f},
cXn:function cXn(d,e){this.a=d
this.b=e},
cXi:function cXi(d,e){this.a=d
this.b=e},
apO:function apO(d,e){this.c=d
this.a=e},
b_7:function b_7(d,e,f,g){var _=this
_.r=_.f=_.e=_.d=null
_.w=d
_.x=e
_.y=f
_.z=null
_.Q=g
_.ax=_.at=_.as=!1
_.c=_.a=_.ay=null},
dgx:function dgx(d){this.a=d},
dgy:function dgy(d,e,f){this.a=d
this.b=e
this.c=f},
dgP:function dgP(d){this.a=d},
dgO:function dgO(d){this.a=d},
dgF:function dgF(d){this.a=d},
dgE:function dgE(d,e){this.a=d
this.b=e},
dgG:function dgG(d){this.a=d},
dgD:function dgD(d,e){this.a=d
this.b=e},
dgH:function dgH(d){this.a=d},
dgC:function dgC(d,e){this.a=d
this.b=e},
dgI:function dgI(d){this.a=d},
dgB:function dgB(d,e){this.a=d
this.b=e},
dgJ:function dgJ(d,e){this.a=d
this.b=e},
dgA:function dgA(d,e){this.a=d
this.b=e},
dgK:function dgK(d){this.a=d},
dgL:function dgL(d){this.a=d},
dgz:function dgz(d){this.a=d},
dgM:function dgM(d,e,f){this.a=d
this.b=e
this.c=f},
dgN:function dgN(d){this.a=d},
dUO:function dUO(d){this.a=d},
RQ:function RQ(d,e){this.c=d
this.a=e},
aVx:function aVx(d,e,f,g,h,i,j){var _=this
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
cUi:function cUi(d){this.a=d},
cUh:function cUh(d,e){this.a=d
this.b=e},
cU_:function cU_(d){this.a=d},
cU0:function cU0(d,e){this.a=d
this.b=e},
cUa:function cUa(d){this.a=d},
cU4:function cU4(d,e){this.a=d
this.b=e},
cU7:function cU7(){},
cU8:function cU8(d){this.a=d},
cU6:function cU6(d,e){this.a=d
this.b=e},
cU9:function cU9(d,e){this.a=d
this.b=e},
cU5:function cU5(d,e){this.a=d
this.b=e},
cUb:function cUb(){},
cUc:function cUc(d){this.a=d},
cU3:function cU3(d,e){this.a=d
this.b=e},
cUd:function cUd(d,e){this.a=d
this.b=e},
cU2:function cU2(d,e,f){this.a=d
this.b=e
this.c=f},
cUe:function cUe(d){this.a=d},
cU1:function cU1(d,e){this.a=d
this.b=e},
cUf:function cUf(d){this.a=d},
cUg:function cUg(d){this.a=d},
anI:function anI(d,e){this.c=d
this.a=e},
anJ:function anJ(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
d1A:function d1A(d){this.a=d},
d1C:function d1C(){},
d1B:function d1B(d,e){this.a=d
this.b=e},
d1Z:function d1Z(d){this.a=d},
d2_:function d2_(d){this.a=d},
d21:function d21(d){this.a=d},
d20:function d20(d){this.a=d},
d1P:function d1P(d){this.a=d},
d1L:function d1L(d,e){this.a=d
this.b=e},
d1Q:function d1Q(d){this.a=d},
d1K:function d1K(d,e){this.a=d
this.b=e},
d23:function d23(d){this.a=d},
d22:function d22(d,e){this.a=d
this.b=e},
d1U:function d1U(d){this.a=d},
d1J:function d1J(d,e){this.a=d
this.b=e},
d1V:function d1V(){},
d1W:function d1W(){},
d1X:function d1X(d){this.a=d},
d1I:function d1I(d,e){this.a=d
this.b=e},
d1Y:function d1Y(d){this.a=d},
d25:function d25(d){this.a=d},
d24:function d24(d){this.a=d},
d1M:function d1M(d){this.a=d},
d1H:function d1H(d,e){this.a=d
this.b=e},
d1N:function d1N(d){this.a=d},
d1G:function d1G(d,e){this.a=d
this.b=e},
d1O:function d1O(d){this.a=d},
d1F:function d1F(d,e){this.a=d
this.b=e},
d1R:function d1R(d){this.a=d},
d1E:function d1E(d,e){this.a=d
this.b=e},
d1S:function d1S(){},
d1T:function d1T(d){this.a=d},
d1D:function d1D(d,e){this.a=d
this.b=e},
aV8:function aV8(d,e,f){this.c=d
this.d=e
this.a=f},
cQF:function cQF(d){this.a=d},
cQE:function cQE(d,e){this.a=d
this.b=e},
cQA:function cQA(d,e,f){this.a=d
this.b=e
this.c=f},
cQB:function cQB(d,e){this.a=d
this.b=e},
cQC:function cQC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQD:function cQD(d){this.a=d},
dFW:function dFW(d,e,f){this.a=d
this.b=e
this.c=f},
dFT:function dFT(d){this.a=d},
dFU:function dFU(d){this.a=d},
dI3:function dI3(d,e){this.a=d
this.b=e},
dI1:function dI1(d,e){this.a=d
this.b=e},
dI2:function dI2(){},
dI8:function dI8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dI6:function dI6(d,e){this.a=d
this.b=e},
dI7:function dI7(d,e){this.a=d
this.b=e},
dI4:function dI4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dI5:function dI5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aV9:function aV9(d,e){this.c=d
this.a=e},
cQJ:function cQJ(d,e){this.a=d
this.b=e},
cQG:function cQG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQH:function cQH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQI:function cQI(d){this.a=d},
asf:function asf(d,e){this.c=d
this.a=e},
b2W:function b2W(){this.d=0
this.c=this.a=null},
dAl:function dAl(d,e){this.a=d
this.b=e},
dAk:function dAk(d){this.a=d},
dAm:function dAm(d){this.a=d},
dAh:function dAh(d,e,f){this.a=d
this.b=e
this.c=f},
dAi:function dAi(d,e,f){this.a=d
this.b=e
this.c=f},
dAj:function dAj(d,e,f){this.a=d
this.b=e
this.c=f},
b2V:function b2V(d,e,f){this.d=d
this.e=e
this.a=f},
dAg:function dAg(d){this.a=d},
dAf:function dAf(d){this.a=d},
dAd:function dAd(d){this.a=d},
dAe:function dAe(d,e,f){this.a=d
this.b=e
this.c=f},
dJA:function dJA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dJy:function dJy(d,e,f){this.a=d
this.b=e
this.c=f},
dJz:function dJz(d){this.a=d},
dJx:function dJx(d,e,f){this.a=d
this.b=e
this.c=f},
dJB:function dJB(d,e){this.a=d
this.b=e},
asd:function asd(d,e){this.c=d
this.a=e},
ase:function ase(d){var _=this
_.d=d
_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.db=null
_.dx=!1
_.c=_.a=_.dy=null},
dzS:function dzS(d){this.a=d},
dzT:function dzT(d,e){this.a=d
this.b=e},
dA1:function dA1(d){this.a=d},
dA2:function dA2(d){this.a=d},
dA0:function dA0(d,e){this.a=d
this.b=e},
dA3:function dA3(d){this.a=d},
dA_:function dA_(d,e){this.a=d
this.b=e},
dA5:function dA5(){},
dA6:function dA6(){},
dA7:function dA7(d){this.a=d},
dzZ:function dzZ(d,e){this.a=d
this.b=e},
dA8:function dA8(d){this.a=d},
dzY:function dzY(d,e){this.a=d
this.b=e},
dA9:function dA9(){},
dAa:function dAa(d,e){this.a=d
this.b=e},
dzX:function dzX(d,e){this.a=d
this.b=e},
dAb:function dAb(d){this.a=d},
dzW:function dzW(d,e){this.a=d
this.b=e},
dAc:function dAc(d,e){this.a=d
this.b=e},
dzV:function dzV(d,e,f){this.a=d
this.b=e
this.c=f},
dA4:function dA4(d,e){this.a=d
this.b=e},
dzU:function dzU(d,e,f){this.a=d
this.b=e
this.c=f},
b_Q:function b_Q(d){this.a=d},
dkr:function dkr(){},
b_P:function b_P(d,e,f){this.c=d
this.d=e
this.a=f},
dkn:function dkn(d){this.a=d},
dko:function dko(d,e,f){this.a=d
this.b=e
this.c=f},
dkp:function dkp(d,e,f){this.a=d
this.b=e
this.c=f},
dkq:function dkq(d,e){this.a=d
this.b=e},
dGZ:function dGZ(d,e,f){this.a=d
this.b=e
this.c=f},
dGX:function dGX(d,e){this.a=d
this.b=e},
dGY:function dGY(){},
QH:function QH(d,e){this.c=d
this.a=e},
aOb:function aOb(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
c2O:function c2O(d){this.a=d},
c2N:function c2N(d,e){this.a=d
this.b=e},
c2P:function c2P(d){this.a=d},
c2Q:function c2Q(d,e){this.a=d
this.b=e},
atO:function atO(){},
eiy(){var x=null,w=y.N
return A.k(["tenteli",A.a("Tenteli",x),"kapali_kasa",A.a("Kapal\u0131 kasa",x),"acik_kasa",A.a("A\xe7\u0131k kasa",x),"frigorifik",A.a("Frigorifik",x),"lowbed",A.a("Lowbed",x),"konteyner",A.a("Konteyner",x),"tanker",A.a("Tanker",x),"mega",A.a("Mega",x)],w,w)},
dQZ(){var x=null,w=y.N
return A.k(["genel",A.a("Genel kargo",x),"paletli",A.a("Paletli",x),"dokme",A.a("D\xf6kme",x),"soguk_zincir",A.a("So\u011fuk zincir",x),"tehlikeli",A.a("Tehlikeli madde (ADR)",x),"agir_proje",A.a("A\u011f\u0131r / proje y\xfck\xfc",x),"konteyner",A.a("Konteyner",x),"canli_hayvan",A.a("Canl\u0131 hayvan",x),"diger",A.a("Di\u011fer",x)],w,w)},
e2A(){var x=null,w=y.N
return A.k(["TR",A.a("T\xfcrkiye",x),"DE",A.a("Almanya",x),"NL",A.a("Hollanda",x),"FR",A.a("Fransa",x),"IT",A.a("\u0130talya",x),"AT",A.a("Avusturya",x),"BG",A.a("Bulgaristan",x),"RO",A.a("Romanya",x),"GR",A.a("Yunanistan",x),"PL",A.a("Polonya",x),"GB",A.a("Birle\u015fik Krall\u0131k",x),"ES",A.a("\u0130spanya",x),"BE",A.a("Bel\xe7ika",x),"GE",A.a("G\xfcrcistan",x),"AZ",A.a("Azerbaycan",x),"IQ",A.a("Irak",x),"IR",A.a("\u0130ran",x)],w,w)},
eix(){var x=null,w=y.N
return A.k(["draft",A.a("Taslak",x),"sent",A.a("G\xf6nderildi",x),"viewed",A.a("G\xf6r\xfcnt\xfclendi",x),"accepted",A.a("Kabul edildi",x),"rejected",A.a("Reddedildi",x),"withdrawn",A.a("Geri \xe7ekildi",x),"expired",A.a("S\xfcresi doldu",x)],w,w)},
av6(){var x=null,w=y.N
return A.k(["planned",A.a("Planland\u0131",x),"vehicle_assigned",A.a("Ara\xe7 ve s\xfcr\xfcc\xfc belirlendi",x),"loading",A.a("Y\xfckleme ba\u015flad\u0131",x),"picked_up",A.a("Y\xfck teslim al\u0131nd\u0131",x),"in_transit",A.a("Yolda",x),"delayed",A.a("Gecikme bildirildi",x),"delivered",A.a("Teslim edildi",x),"confirmed",A.a("Teslimat do\u011fruland\u0131",x),"completed",A.a("Tamamland\u0131",x),"cancelled",A.a("\u0130ptal edildi",x),"disputed",A.a("\u0130tiraz a\xe7\u0131ld\u0131",x),"failed",A.a("Teslimat ba\u015far\u0131s\u0131z",x)],w,w)},
bnv:function bnv(d,e,f,g,h,i,j,k){var _=this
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
B.nP.prototype={
R(){return"LogisticsTab."+this.b}}
B.pX.prototype={
R(){return"LogisticsRole."+this.b},
gaaf(){switch(this.a){case 0:var x=D.b17
break
case 1:x=D.aU1
break
default:x=null}return x}}
B.Ce.prototype={
B(){return new B.alZ()}}
B.alZ.prototype={
ga2X(){var x,w=this.d
if(w===$){x=this.a
A:{x=x.c
if(x==null)x=D.yw
break A}w=this.d=x}return w},
gSl(){var x=this.e
if(x===$){this.a.toString
x=this.e=D.yx}return x},
aBY(d){var x=this
x.j(new B.cLs(x,C.c.l(x.ga2X().gaaf(),d)?x.ga2X():C.c.hH(D.Zc,new B.cLt(d)),d))},
H7(d){this.j(new B.cLr(this,d))},
bwC(){return this.H7(null)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.D(y.m).f.c,k=y.l,j=A.b9(d,C.bl,k).w.a.a>=900,i=A.j(d).e
i===$&&A.d()
i=A.cP(m,C.ac,m,m,m,m,!0,m,A.c(A.i(i,"logistics.akilliTasima",m),m,m,m,m,m,m,m,m,m),56,1200)
if(l==null)k=new B.b_X(n.a.d,m)
else{x=n.ga2X()
w=n.gSl()
v=n.gboj()
u=n.gSl()
t=y.O
s=j?40:16
r=j?40:16
k=A.b9(d,C.Ky,k).w
q=n.f
p=n.gSl()
switch(n.gSl().a){case 0:o=new B.aVP(n.ga2X(),v,m)
break
case 1:o=new B.apO(new B.cLv(n),m)
break
case 2:o=new B.b2V(v,new B.cLw(n),m)
break
case 3:o=new B.anI(new B.cLx(n),m)
break
case 4:o=new B.aV8(v,n.gaE8(),m)
break
case 5:o=new B.aV9(n.gaE8(),m)
break
case 6:o=new B.asf(new B.cLy(n),m)
break
case 7:o=D.cKo
break
default:o=m}k=A.y(A.b([new B.aZJ(x,w,new B.cLz(n),v,m),C.qN,D.bxr,A.az(A.cx(A.cF(new A.bQ(C.C4,new A.fa(o,new A.e(""+q+"-"+p.b,t)),m),m,m),m,C.m,new A.e("logistics-body-"+u.b,t),m,new A.aB(s,20,r,32+k.w.d),m,m,C.a3),1)],y.p),C.B,m,C.d,C.e,0,C.f)}return A.ce(i,m,A.fL(!0,k,!0,C.A,!0,!1),m,D.cAG)}}
B.lO.prototype={
B(){return new B.a0Y(null,null,null,this.$ti.i("a0Y<1>"))},
fE(){return this.c.$0()}}
B.a0Y.prototype={
aEa(){return this.j(new B.d8X(this))},
p(d){var x=this,w=x.d
if(w===$)w=x.d=x.a.fE()
return A.bV(new B.d8Y(x),w,x.$ti.i("U<u<1>>"))}}
B.uZ.prototype={
p(d){var x,w,v=null,u=A.x(d).ax,t=u.p2
if(t==null)t=u.k2
x=A.bh(16)
w=u.to
if(w==null){w=u.E
if(w==null)w=u.k3}return A.by(v,this.c,C.q,v,v,new A.bx(t,v,A.f_(w,1),x,v,v,C.X),v,v,this.d,C.aG,C.L,v,v,1/0)}}
B.p9.prototype={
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
C.c.v(r,s)}return new A.H(C.er,A.y(r,C.n,u,C.d,C.e,0,C.f),u)}}
B.iR.prototype={
p(d){var x,w,v,u,t,s,r=null,q=A.x(d).ax,p=this.e
if(p){x=q.Q
if(x==null)x=q.y}else{x=q.R8
if(x==null)x=q.k2}w=A.bh(999)
v=y.p
u=A.b([],v)
t=this.d
if(t!=null){s=q.rx
C.c.v(u,A.b([A.aO(t,s==null?q.k3:s,r,r,14),C.eZ],v))}v=A.x(d).ok.at
if(v==null)p=r
else{if(p){p=q.as
if(p==null)p=q.z}else p=r
p=v.a1(p)}u.push(new A.f5(1,C.bm,A.c(this.c,r,r,r,r,r,p,r,r,r),r))
return A.by(r,A.ak(u,C.w,r,C.d,C.I,0,r),C.q,r,r,new A.bx(x,r,r,w,r,r,C.X),r,r,r,r,C.qX,r,r,r)}}
B.RV.prototype={
B(){return new B.aW2()},
l3(d){return this.c.$1(d)}}
B.aW2.prototype={
Y(){var x,w=this
w.a8()
if(w.d!=null)return
x=w.c
x.toString
E.mY(x).Kp().bl(new B.cY4(w),y.P)},
p(d){var x,w,v,u,t,s,r=null,q=this.d
if(q==null||J.bE(q)<2)return C.a2
x=this.e
w=A.j(d).e
w===$&&A.d()
w=A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(w,"logistics.kiminAdina",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
v=A.b([],y.u)
for(u=J.O(q),t=y.d;u.k();){s=u.gu()
v.push(new A.ay(s.a,!0,A.c(s.b,r,r,r,r,r,r,r,r,r),C.F,r,t))}return new A.H(C.aG,A.bD(w,x,!0,v,D.cBf,new B.cY2(this),y.T),r)}}
B.Ef.prototype={
p(d){var x,w,v,u,t=this,s=null,r=A.X(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.c,s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),q=A.b([],y.u)
if(t.f){x=A.j(d).e
x===$&&A.d()
q.push(A.du(A.c(A.i(x,"logistics.tumu",s),s,s,s,s,s,s,s,s,s),!0,s,y.T))}for(x=B.e2A(),x=new A.an(x,A.J(x).i("an<1,2>")).gL(0),w=y.d;x.k();){v=x.d
u=v.a
q.push(new A.ay(u,!0,A.c(v.b+" ("+u+")",s,s,s,s,s,s,s,s,s),C.F,s,w))}return A.bD(r,t.d,!0,q,t.r,t.e,y.T)}}
B.a0g.prototype={
p(d){var x,w,v,u,t,s,r,q=null,p=A.x(d),o=p.ok,n=o.Q
if(n==null)x=q
else{w=p.ax
v=w.rx
x=n.a1(v==null?w.k3:v)}n=this.c
o=A.c(n.gKZ(),q,q,q,q,q,o.w,q,q,q)
w=y.p
v=A.b([new B.iR(B.K9(n.w)+" \u2013 "+B.K9(n.x),C.kn,!1,q),new B.iR(B.efg(n.as),D.Rx,!1,q)],w)
u=n.at
if(u!=null)v.push(new B.iR(C.i.ah(u,1)+" m\xb3",q,!1,q))
u=n.ax
if(u!=null&&u>0)v.push(new B.iR(A.f(u)+" palet",q,!1,q))
u=n.z
t=B.dQZ().h(0,u)
v.push(new B.iR(t==null?u:t,q,!1,q))
u=n.ay
if(u!=null){t=A.AF().h(0,u)
v.push(new B.iR(t==null?u:t,C.re,!1,q))}if(n.b!==n.d)v.push(new B.iR(A.a("Uluslararas\u0131",q),C.x3,!1,q))
u=n.CW==="fixed"&&n.cx!=null
t=y.N
s=y.X
r=n.cy
if(u){u=n.cx
u.toString
r=A.a("Sabit fiyat: {x}",A.k(["x",B.dHW(u,r)],t,s))
u=r}else u=A.a("Teklif usul\xfc ({currency})",A.k(["currency",r],t,s))
v.push(new B.iR(u,q,!0,q))
v=A.b([o,C.p,A.a7(C.x,v,C.z,q,6,6)],w)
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
B.b_X.prototype={
p(d){var x=null,w=A.x(d),v=y.p,u=A.b([A.c(A.a("Y\xfck sahipleri ile ta\u015f\u0131y\u0131c\u0131lar\u0131 bulu\u015fturan komple y\xfck pazaryeri",x),x,x,x,x,x,w.ok.f,x,x,x),C.v],v),t=this.c
if(t!=null&&C.b.t(t).length!==0)C.c.v(u,A.b([new A.br(C.wY,A.a("\u0130htiyac\u0131n\u0131z: \u201c{x}\u201d. Devam etmek i\xe7in giri\u015f yap\u0131n; y\xfck ilanlar\u0131, teklifler ve ta\u015f\u0131ma kay\u0131tlar\u0131 hesab\u0131n\u0131za ba\u011fl\u0131 tutulur.",A.k(["x",C.b.t(t)],y.N,y.X)),x,x),C.v],v))
u.push(new B.Ed(A.a("Yurti\xe7i ve uluslararas\u0131 komple (tam) y\xfck ilan\u0131",x),x))
u.push(new B.Ed(A.a("Ara\xe7 ve filo kayd\u0131, arac\u0131n\u0131za uygun y\xfckler",x),x))
u.push(new B.Ed(A.a("D\xf6n\xfc\u015f y\xfck\xfc arama",x),x))
u.push(new B.Ed(A.a("Gerek\xe7esi a\xe7\u0131klanan kural tabanl\u0131 e\u015fle\u015ftirme",x),x))
u.push(new B.Ed(A.a("Teklif kar\u015f\u0131la\u015ft\u0131rma ve tek ta\u015f\u0131y\u0131c\u0131ya atama",x),x))
u.push(new B.Ed(A.a("Y\xfcklemeden teslimata kay\u0131tl\u0131 ta\u015f\u0131ma ad\u0131mlar\u0131",x),x))
u.push(C.c5)
v=A.j(d).e
v===$&&A.d()
u.push(A.ct(D.aLj,D.cuZ,A.c(A.i(v,"logistics.girisYapVeyaHesap",x),x,x,x,x,x,x,x,x,x),new B.dkV(d),x))
return A.cx(A.cF(new A.bQ(C.i0,A.y(u,C.n,x,C.d,C.e,0,C.f),x),x,x),x,C.m,x,x,C.cO,x,x,C.a3)}}
B.Ed.prototype={
p(d){var x=null
return new A.H(C.es,A.ak(A.b([A.aO(C.il,A.x(d).ax.b,x,x,18),C.af,A.az(A.c(this.c,x,x,x,x,x,x,x,x,x),1)],y.p),C.n,x,C.d,C.e,0,x),x)}}
B.aZJ.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.b([],y.c)
for(x=y.W,w=0;w<2;++w){v=D.Zc[w]
m.push(new A.cZ(v,n,A.c(A.a(v.c,n),n,n,n,n,n,n,n,n,n),x))}x=o.c
u=y.E
u=A.jP(!1,D.chI,new B.dde(o),m,A.bR([x],u),!0,u)
m=y.p
t=A.b([],m)
for(x=x.gaaf(),s=x.length,r=y.O,q=o.d,w=0;w<s;++w){p=x[w]
t.push(new A.H(C.qV,A.cT(A.aO(p.d,n,n,n,18),new A.e("logistics-tab-"+p.b,r),A.c(A.a(p.c,n),n,n,n,n,n,n,n,n,n),n,new B.ddf(o,p),p===q,n,n),n))}return new A.H(C.P0,A.y(A.b([u,C.an,A.cx(A.ak(t,C.w,n,C.d,C.e,0,n),n,C.m,n,n,n,n,n,C.bG)],m),C.n,n,C.d,C.e,0,C.f),n)}}
B.aVP.prototype={
p(d){var x,w=null,v="Ta\u015f\u0131malar\u0131m",u=this.c
switch(u.a){case 0:x=A.b([new A.bi(D.GY,A.a("Y\xfck yay\u0131nla",w),A.a("G\xfczerg\xe2h, y\xfck ve tarih bilgisini ad\u0131m ad\u0131m girin.",w)),new A.bi(D.GZ,A.a("Y\xfcklerim ve gelen teklifler",w),A.a("Uygun ta\u015f\u0131y\u0131c\u0131lar\u0131 gerek\xe7eleriyle g\xf6r\xfcn, teklifleri kar\u015f\u0131la\u015ft\u0131r\u0131n.",w)),new A.bi(D.my,A.a(v,w),A.a("Y\xfckleme, yol ve teslimat ad\u0131mlar\u0131n\u0131 izleyin; teslimat\u0131 do\u011frulay\u0131n.",w))],y.b)
break
case 1:x=A.b([new A.bi(D.yy,A.a("Ara\xe7lar\u0131m ve filom",w),A.a("Ara\xe7 ekleyin, arac\u0131n\u0131za uygun y\xfckleri g\xf6r\xfcn.",w)),new A.bi(D.a42,A.a("Y\xfck ara",w),A.a("\xdclke, \u015fehir, tarih, ara\xe7 ve y\xfck t\xfcr\xfcne g\xf6re filtreleyin.",w)),new A.bi(D.a41,A.a("D\xf6n\xfc\u015f y\xfckleri",w),A.a("Arac\u0131n bo\u015falaca\u011f\u0131 yerden d\xf6nmek istedi\u011finiz yere giden y\xfckler.",w)),new A.bi(D.t9,A.a("G\xf6nderdi\u011fim teklifler",w),A.a("Taslak, g\xf6nderilen, kabul edilen ve s\xfcresi dolan teklifler.",w)),new A.bi(D.my,A.a(v,w),A.a("Ara\xe7/s\xfcr\xfcc\xfc atay\u0131n, y\xfckleme ve teslimat ad\u0131mlar\u0131n\u0131 kaydedin.",w))],y.b)
break
default:x=w}u=u===D.yw?A.a("Y\xfck\xfcn\xfcz i\xe7in do\u011fru ta\u015f\u0131y\u0131c\u0131",w):A.a("Arac\u0131n\u0131z i\xe7in do\u011fru y\xfck",w)
return A.y(A.b([new B.p9(u,A.a("\u0130lk s\xfcr\xfcm: yurti\xe7i ve uluslararas\u0131 komple (tam) y\xfck. E\u015fle\u015ftirme kural tabanl\u0131d\u0131r ve her \xf6neri gerek\xe7esiyle g\xf6sterilir.",w),!0,w),A.fu(new B.cXn(this,x)),C.c5,new A.br(C.ik,A.a('Bu s\xfcr\xfcmde ta\u015f\u0131y\u0131c\u0131 ve i\u015fletme belgeleri (ruhsat, yetki belgesi, sigorta) do\u011frulanmaz; hi\xe7bir ta\u015f\u0131y\u0131c\u0131 "do\u011frulanm\u0131\u015f" olarak g\xf6sterilmez. G\xfcmr\xfck ve s\u0131n\u0131r \xf6tesi mevzuat kontrol\xfc yap\u0131lmaz. \xd6deme platform \xfczerinden al\u0131nmaz.',w),w,w)],y.p),C.B,w,C.d,C.e,0,C.f)}}
B.apO.prototype={
B(){var x=$.F()
return new B.b_7(new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),D.b8U)},
c1s(){return this.c.$0()}}
B.b_7.prototype={
q(){var x=this,w=x.w,v=w.G$=$.F()
w.F$=0
w=x.x
w.G$=v
w.F$=0
w=x.y
w.G$=v
w.F$=0
x.S()},
Rs(d){return this.bI2(d)},
ajs(){return this.Rs(!1)},
bI2(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Rs=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:u.j(new B.dgx(u))
t=u.c
t.toString
t=E.mY(t)
s=u.d
r=C.b.t(u.w.a.a)
if(r.length===0)r=null
q=u.e
p=C.b.t(u.x.a.a)
if(p.length===0)p=null
o=u.z
n=u.f
m=u.r
l=A.b3(C.b.t(u.y.a.a),null)
k=d&&J.dB(u.Q)?J.xG(u.Q):null
x=3
return A.h(t.ats(new B.bnv(s,r,q,p,o,n,m,l),k,20),$async$Rs)
case 3:j=f
if(u.c==null){x=1
break}u.j(new B.dgy(u,j,d))
case 1:return A.o(v,w)}})
return A.p($async$Rs,w)},
al(){this.aq()
$.aP.id$.push(new B.dgP(this))},
p(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m="logistics.tumu",l=new B.dgO(A.b9(d,C.bl,y.l).w.a.a>=700),k=A.a("Y\xfck ara",n),j=A.a("Yaln\u0131zca teklife a\xe7\u0131k y\xfckler. A\xe7\u0131k adres ve ileti\u015fim bilgisi, teklifiniz kabul edilene kadar g\xf6sterilmez.",n),i=A.j(d).e
i===$&&A.d()
i=A.i(i,"logistics.yuklemeUlkesi",n)
x=o.d
w=A.j(d).e
w===$&&A.d()
w=l.$2(new B.Ef(i,x,new B.dgF(o),!0,n,n),A.Z(n,C.l,!1,n,!0,C.j,n,A.a_(),o.w,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(w,"logistics.yuklemeSehri",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.r,n,n,n,n))
x=A.j(d).e
x===$&&A.d()
x=A.i(x,"logistics.bosaltmaUlkesi",n)
i=o.e
v=A.j(d).e
v===$&&A.d()
v=l.$2(new B.Ef(x,i,new B.dgG(o),!0,n,n),A.Z(n,C.l,!1,n,!0,C.j,n,A.a_(),o.x,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(v,"logistics.bosaltmaSehri",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.r,n,n,n,n))
i=o.f
x=A.j(d).e
x===$&&A.d()
x=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(x,"logistics.aracTipi",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.j(d).e
u===$&&A.d()
t=y.T
s=y.u
u=A.b([A.du(A.c(A.i(u,m,n),n,n,n,n,n,n,n,n,n),!0,n,t)],s)
for(r=A.AF(),r=new A.an(r,A.J(r).i("an<1,2>")).gL(0),q=y.d;r.k();){p=r.d
u.push(new A.ay(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.F,n,q))}i=A.bD(x,i,!0,u,n,new B.dgH(o),t)
x=o.r
u=A.j(d).e
u===$&&A.d()
u=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(u,"logistics.yukTuru",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
r=A.j(d).e
r===$&&A.d()
s=A.b([A.du(A.c(A.i(r,m,n),n,n,n,n,n,n,n,n,n),!0,n,t)],s)
for(r=B.dQZ(),r=new A.an(r,A.J(r).i("an<1,2>")).gL(0);r.k();){p=r.d
s.push(new A.ay(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.F,n,q))}i=l.$2(i,A.bD(u,x,!0,s,n,new B.dgI(o),t))
x=A.b([$.avu()],y.V)
u=A.j(d).e
u===$&&A.d()
x=A.Z(n,C.l,!1,n,!0,C.j,n,A.a_(),o.y,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(u,"logistics.araciminKapasitesiKgEn",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,x,n,n,C.a7,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.r,n,n,n,n)
u=o.z
x=l.$2(x,A.c7(G.dy,n,A.c(u==null?A.a("Y\xfckleme tarihi: t\xfcm\xfc",n):A.a("Tarih: {x}",A.k(["x",B.K9(u)],y.N,y.X)),n,n,n,n,n,n,n,n,n),new B.dgJ(o,d),n))
u=o.as?n:new B.dgK(o)
t=A.j(d).e
t===$&&A.d()
u=A.ct(C.cE,D.c8k,A.c(A.i(t,"logistics.ara",n),n,n,n,n,n,n,n,n,n),u,n)
t=o.as?n:new B.dgL(o)
s=A.j(d).e
s===$&&A.d()
r=y.p
t=A.b([new B.p9(k,j,!0,n),w,C.v,v,C.v,i,C.v,x,C.v,A.a7(C.x,A.b([u,A.a0(A.c(A.i(s,"logistics.filtreleriTemizle",n),n,n,n,n,n,n,n,n,n),n,n,n,t,n,n)],r),C.ab,n,4,8),C.G],r)
k=o.ay
if(k!=null)t.push(new A.br(C.b6,k,n,n))
else if(o.as&&J.bJ(o.Q)){k=A.j(d).e
k===$&&A.d()
t.push(new A.hd(A.i(k,"logistics.yuklerAraniyor",n),n))}else if(o.ax&&J.bJ(o.Q)){k=A.j(d).e
k===$&&A.d()
t.push(new A.br(C.R,A.i(k,"logistics.buOlcutlereUyanAcik",n),n,new A.e("logistics-search-empty",y.O)))}else{k=A.b([],r)
for(j=J.O(o.Q),i=y.f,x=y.O;j.k();){w=j.gu()
v=w.a
u=A.b([new B.a0g(w,!1,n),C.an],r)
if(w.dy)u.push(new B.iR(A.a("Sizin ilan\u0131n\u0131z",n),n,!1,n))
else{s=d.D(i)
s=s==null?n:s.f
s=(s==null?$.b8():s).e
s===$&&A.d()
u.push(A.rc(I.ot,n,A.c(A.i(s,"logistics.teklifVer",n),n,n,n,n,n,n,n,n,n),new B.dgM(o,d,w)))}k.push(new B.uZ(A.y(u,C.n,n,C.d,C.e,0,C.f),new A.e("load-"+v,x),n))}if(o.at){j=o.as?n:new B.dgN(o)
i=A.j(d).e
i===$&&A.d()
k.push(A.cF(A.cA(!1,A.c(A.i(i,"logistics.dahaFazlaYukle",n),n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,j,n,n),n,n))}C.c.v(t,k)}return A.y(t,C.B,n,C.d,C.e,0,C.f)}}
B.RQ.prototype={
B(){var x=$.F()
return new B.aVx(new A.c2(null,y.w),new A.L(C.y,x),new A.L(new A.ai("3",C.D,C.C),x),new A.L(C.y,x),new A.L(C.y,x),D.XE,A.aL(y.N))}}
B.aVx.prototype={
gazA(){var x=this.x
return x===$?this.x=this.a.c.cy:x},
gaiw(){var x=this,w=x.y
if(w===$)w=x.y=x.a.c.w.eu(new A.aC(Date.now(),0,!1))?new A.aC(Date.now(),0,!1):x.a.c.w
return w},
Y(){this.a8()
var x=this.c
x.toString
E.mY(x).z2().bl(new B.cUi(this),y.P)},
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
PM(d){return this.bLy(d)},
bLy(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$PM=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:if(!u.d.gam().fj()){x=1
break}u.j(new B.cU_(u))
t=u.c
t.toString
t=E.mY(t)
s=u.a.c
r=u.Q
q=u.as
p=C.b.t(u.e.a.a)
p=A.Ta(A.aq(p,",","."))
o=u.gazA()
n=C.b.a4(u.gaiw().bZ(),0,10)
m=A.cG(C.b.t(u.f.a.a),null,null)
l=C.b.t(u.r.a.a)
k=C.b.t(u.w.a.a)
j=u.ax
j=A.a1(j,A.J(j).c)
x=3
return A.h(t.LZ(s.a,A.k(["business_id",r,"vehicle_id",q,"amount",p,"currency",o,"pickup_date",n,"transit_days",m,"note",l,"extra_terms",k,"included_services",j,"valid_until",new A.aC(Date.now(),0,!1).aw(A.dI(u.z,0,0,0,0,0).a).b3().bZ(),"draft",d],y.N,y.z)),$async$PM)
case 3:i=f
if(u.c==null){x=1
break}h=B.Ap(i)
if(h!=null){u.j(new B.cU0(u,h))
x=1
break}t=u.c
t.toString
B.Ko(t,d?A.a("Teklif taslak olarak kaydedildi.",null):A.a("Teklifiniz g\xf6nderildi.",null))
t=u.c
t.toString
A.S(t,!1).U(!0)
case 1:return A.o(v,w)}})
return A.p($async$PM,w)},
p(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=A.b([],y.B)
for(x=J.O(j.at);x.k();){w=x.gu()
if(w.b==j.Q)h.push(w)}x=A.j(d).e
x===$&&A.d()
x=A.az(A.eZ(i,!1,j.e,A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(x,"logistics.tutar",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,!1,i,i,i,L.Kc,C.bb,i,1,i,!1,i,i,i,i,i,i,C.o,C.r,i,new B.cU7()),2)
w=j.gazA()
v=A.j(d).e
v===$&&A.d()
v=A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(v,"logistics.paraBirimi",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
u=A.b([],y.I)
for(t=y.r,s=0;s<4;++s){r=D.Wt[s]
u.push(new A.ay(r,!0,A.c(r,i,i,i,i,i,i,i,i,i),C.F,i,t))}t=y.N
q=y.p
u=A.ak(A.b([x,C.az,A.az(A.bD(v,w,!0,u,i,new B.cU8(j),t),1)],q),C.w,i,C.d,C.e,0,i)
t=A.az(A.c7(G.dy,i,A.c(A.a("Y\xfckleme: {x}",A.k(["x",B.K9(j.gaiw())],t,y.X)),i,i,i,i,i,i,i,i,i),new B.cU9(j,d),i),1)
w=A.b([$.avu()],y.V)
v=A.j(d).e
v===$&&A.d()
w=A.b([new B.RV(new B.cUa(j),i),u,C.v,A.ak(A.b([t,C.az,A.az(A.eZ(i,!1,j.f,A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(v,"logistics.tahminiTeslimGun",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,!1,i,i,w,D.c3D,C.a7,i,1,i,!1,i,i,i,i,i,i,C.o,C.r,i,new B.cUb()),1)],q),C.w,i,C.d,C.e,0,i),C.v],q)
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
l=A.AF().h(0,m)
u.push(new A.ay(n.a,!0,A.c((l==null?m:l)+" \xb7 "+n.e,i,i,i,i,i,i,i,i,i),C.F,i,o))}w.push(A.bD(v,x,!0,u,i,new B.cUc(j),t))}w.push(C.v)
w.push(A.c(A.a("Dahil hizmetler",i),i,i,i,i,i,A.x(d).ok.as,i,i,i))
h=A.b([],q)
for(x=j.ax,s=0;s<5;++s){k=D.b3f[s]
h.push(A.es(i,i,A.c(A.a(k,i),i,i,i,i,i,i,i,i,i),new B.cUd(j,k),x.l(0,k),i))}w.push(A.a7(C.x,h,C.z,i,0,6))
w.push(C.v)
h=A.j(d).e
h===$&&A.d()
w.push(A.eZ(i,!1,j.r,A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(h,"logistics.tasimaAciklamasi",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,!1,i,i,i,i,i,1000,3,2,!1,i,i,i,i,i,i,C.o,C.r,i,i))
h=A.j(d).e
h===$&&A.d()
w.push(A.eZ(i,!1,j.w,A.X(i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.i(h,"logistics.ekMaliyetKosullariOr",i),i,!0,!0,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,!1,i,i,i,i,i,500,1,i,!1,i,i,i,i,i,i,C.o,C.r,i,i))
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
w.push(A.bD(x,h,!0,A.b([v,t,A.du(A.c(A.i(p,"logistics.7Gun",i),i,i,i,i,i,i,i,i,i),!0,7,u)],y.t),i,new B.cUe(j),u))
h=j.ch
if(h!=null)C.c.v(w,A.b([C.v,new A.br(C.b6,h,i,i)],q))
w.push(C.G)
h=j.ay?i:new B.cUf(j)
x=A.j(d).e
x===$&&A.d()
h=A.cA(!1,A.c(A.i(x,"logistics.taslakKaydet",i),i,i,i,i,i,i,i,i,i),i,i,i,i,i,i,i,h,i,i)
x=j.ay?i:new B.cUg(j)
v=A.j(d).e
v===$&&A.d()
w.push(A.a7(C.n9,A.b([h,A.ap(!1,A.c(A.i(v,"logistics.teklifiGonder",i),i,i,i,i,i,i,i,i,i),C.q,i,i,H.aeH,i,i,i,x,i,i)],q),C.z,i,8,8))
return A.oG(i,A.y(w,C.B,i,C.d,C.e,0,C.f),j.d)}}
B.anI.prototype={
B(){var x,w=y.w
w=A.b([new A.c2(null,w),new A.c2(null,w),new A.c2(null,w)],y.C)
x=$.F()
return new B.anJ(w,new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x),new A.L(C.y,x))},
c1w(){return this.c.$0()}}
B.anJ.prototype={
q(){var x,w,v,u,t=this
for(x=[t.w,t.x,t.y,t.z,t.Q,t.as,t.ay,t.ch,t.CW,t.cx,t.cy,t.fy],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.F()
u.F$=0}t.S()},
bEN(d){return C.b.t(d==null?"":d).length<2?A.a("Zorunlu alan",null):null},
ahr(d,e){var x,w,v,u=this.c
u.toString
x=e==null?new A.aC(Date.now(),0,!1):e
w=new A.aC(Date.now(),0,!1).aw(31536e9)
v=d==null?e:d
return A.hZ(u,x,null,v==null?new A.aC(Date.now(),0,!1):v,w)},
bwD(d){return this.ahr(d,null)},
a3Q(d){var x=null,w=this.d[d].gam()
w=w==null?x:w.fj()
if(w===!1)return A.a("Eksik ya da hatal\u0131 alanlar\u0131 d\xfczeltin.",x)
if(d===2&&this.db==null)return A.a("Y\xfckleme tarihini se\xe7in.",x)
return x},
a18(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$a18=A.m(function(a7,a8){if(a7===1)return A.n(a8,w)
for(;;)switch(x){case 0:if(u.a3Q(2)!=null){x=1
break}u.j(new B.d1A(u))
t=new B.d1C()
s=u.c
s.toString
s=E.mY(s)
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
d=A.cG(C.b.t(u.ay.a.a),null,null)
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
return A.h(s.aWf(A.k(["business_id",r,"origin_country",q,"origin_city",p,"origin_district",o,"origin_address",n,"dest_country",m,"dest_city",l,"dest_district",k,"dest_address",j,"pickup_from",i,"pickup_to",h,"deliver_by",g,"cargo_type",f,"description",e,"weight_kg",d,"volume_m3",a0,"pallets",a1,"vehicle_type",a2,"requirements",t,"price_mode",a3,"price_amount",a4,"currency",u.fx],y.N,y.z)),$async$a18)
case 3:a5=a8
if(u.c==null){x=1
break}a6=B.Ap(a5)
if(a6!=null){u.j(new B.d1B(u,a6))
x=1
break}t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.Ko(t,A.i(s,"logistics.yukIlaninizYayinlandi",null))
u.a.c1w()
case 1:return A.o(v,w)}})
return A.p($async$a18,w)},
p(d){var x,w,v,u=this,t=null,s=A.b([$.avu()],y.V),r=A.a("Y\xfck yay\u0131nla",t),q=A.a("A\xe7\u0131k adresler yaln\u0131zca siz ve kabul etti\u011finiz ta\u015f\u0131y\u0131c\u0131 taraf\u0131ndan g\xf6r\xfcl\xfcr; ilan aramas\u0131nda \u015fehir ve il\xe7e g\xf6r\xfcn\xfcr.",t),p=A.a("Devam",t),o=A.a("Y\xfck\xfc yay\u0131nla",t),n=A.j(d).e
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
v=A.b([new B.p9(r,q,!0,t),new B.RV(new B.d1Z(u),t),F.e6j(n,o,D.cuo,t,"logistics-post-next",p,t,new B.d2_(u),A.b([new F.vL(x,new B.d20(u),new B.d21(u)),new F.vL(w,new B.d22(u,s),new B.d23(u)),new F.vL(A.i(v,"logistics.tarihVeFiyat",t),new B.d24(u),new B.d25(u))],y.A),t)],y.p)
r=u.go
if(r!=null)v.push(new A.br(C.b6,r,t,D.c3N))
return A.y(v,C.B,t,C.d,C.e,0,C.f)}}
B.aV8.prototype={
p(d){var x,w=null,v=E.mY(d),u=A.a("Y\xfcklerim",w),t=v.gaV6(),s=A.a("Y\xfckleriniz y\xfckleniyor\u2026",w),r=A.j(d).e
r===$&&A.d()
r=A.i(r,"logistics.henuzYukIlaninizYok",w)
x=A.j(d).e
x===$&&A.d()
return A.y(A.b([new B.p9(u,w,!0,w),new B.lO(t,new B.cQE(this,v),new A.br(C.R,r,A.a0(A.c(A.i(x,"logistics.yukYayinla",w),w,w,w,w,w,w,w,w,w),w,w,w,new B.cQF(this),w,w),D.c2N),s,w,y.a)],y.p),C.B,w,C.d,C.e,0,C.f)}}
B.aV9.prototype={
p(d){var x=null,w=E.mY(d),v=A.a("G\xf6nderdi\u011fim teklifler",x),u=w.gaV7(),t=A.j(d).e
t===$&&A.d()
return A.y(A.b([new B.p9(v,x,!0,x),new B.lO(u,new B.cQJ(this,w),new A.br(C.R,A.i(t,"logistics.henuzTeklifinizYokYuk",x),x,new A.e("logistics-myoffers-empty",y.O)),x,x,y.R)],y.p),C.B,x,C.d,C.e,0,C.f)}}
B.asf.prototype={
B(){return new B.b2W()}}
B.b2W.prototype={
p(d){var x,w,v,u,t=null,s=E.mY(d),r=A.a("Ara\xe7lar\u0131m ve filom",t),q=A.j(d).e
q===$&&A.d()
q=A.az(new B.p9(r,A.i(q,"logistics.plakaYalnizcaSizeVe",t),!0,t),1)
r=A.j(d).e
r===$&&A.d()
x=y.p
r=A.ak(A.b([q,A.ct(K.b2,D.c5V,A.c(A.i(r,"logistics.aracEkle",t),t,t,t,t,t,t,t,t,t),new B.dAl(this,d),t)],x),C.w,t,C.d,C.e,0,t)
q=this.d
w=y.O
v=s.gaq7()
u=A.j(d).e
u===$&&A.d()
return A.y(A.b([r,new B.lO(v,new B.dAm(this),new A.br(C.R,A.i(u,"logistics.henuzAracinizYokArac",t),t,new A.e("logistics-vehicles-empty",w)),t,new A.e("vehicles-"+q,w),y.L)],x),C.B,t,C.d,C.e,0,C.f)}}
B.b2V.prototype={
p(d){var x,w=null,v=E.mY(d),u=A.a("D\xf6n\xfc\u015f y\xfckleri",w),t=A.a("Arac\u0131n bo\u015falaca\u011f\u0131 yerden (\xfclke) d\xf6nmek istedi\u011finiz yere giden, tarihi ve kapasitesi uygun a\xe7\u0131k y\xfckler.",w),s=v.gaq7(),r=A.j(d).e
r===$&&A.d()
r=A.i(r,"logistics.donusYukuIcinOnce",w)
x=A.j(d).e
x===$&&A.d()
return A.y(A.b([new B.p9(u,t,!0,w),new B.lO(s,new B.dAf(this),new A.br(C.R,r,A.a0(A.c(A.i(x,"logistics.aracEkle",w),w,w,w,w,w,w,w,w,w),w,w,w,new B.dAg(this),w,w),w),w,w,y.L)],y.p),C.B,w,C.d,C.e,0,C.f)}}
B.asd.prototype={
B(){return new B.ase(new A.c2(null,y.w))}}
B.ase.prototype={
glP(){var x=this.e
return x===$?this.e=this.a.c:x},
gaKB(){var x,w=this.f
if(w===$){x=this.glP()
w=x==null?null:x.d
w=this.f=w==null?"tir":w}return w},
gaKv(){var x,w=this.r
if(w===$){x=this.glP()
w=this.r=x==null?null:x.r}return w},
gaix(){var x,w,v=this,u=v.w
if(u===$){x=v.glP()
x=x==null?null:x.e
x=x==null?C.y:new A.ai(x,C.D,C.C)
w=$.F()
v.w!==$&&A.aA()
u=v.w=new A.L(x,w)}return u},
gahp(){var x,w,v=this,u=v.x
if(u===$){x=v.glP()
x=x==null?null:x.w
x=x==null?C.y:new A.ai(x,C.D,C.C)
w=$.F()
v.x!==$&&A.aA()
u=v.x=new A.L(x,w)}return u},
gahq(){var x,w,v=this,u=v.y
if(u===$){x=v.glP()
x=x==null?null:x.x
x=x==null?C.y:new A.ai(x,C.D,C.C)
w=$.F()
v.y!==$&&A.aA()
u=v.y=new A.L(x,w)}return u},
gadL(){var x,w,v=this,u=v.z
if(u===$){x=v.glP()
x=x==null?null:C.h.m(x.y)
x=x==null?C.y:new A.ai(x,C.D,C.C)
w=$.F()
v.z!==$&&A.aA()
u=v.z=new A.L(x,w)}return u},
galO(){var x,w,v=this,u=v.Q
if(u===$){x=v.glP()
if(x==null)x=null
else{x=x.z
x=x==null?null:C.i.ah(x,0)}x=x==null?C.y:new A.ai(x,C.D,C.C)
w=$.F()
v.Q!==$&&A.aA()
u=v.Q=new A.L(x,w)}return u},
gaw4(){var x,w=this.as
if(w===$){x=this.glP()
w=x==null?null:x.at
w=this.as=w==null?"TR":w}return w},
gacg(){var x,w,v=this,u=v.at
if(u===$){x=v.glP()
x=x==null?null:x.ax
x=x==null?C.y:new A.ai(x,C.D,C.C)
w=$.F()
v.at!==$&&A.aA()
u=v.at=new A.L(x,w)}return u},
ga_W(){var x,w=this.ax
if(w===$){x=this.glP()
w=x==null?null:x.ay
w=this.ax=w==null?new A.aC(Date.now(),0,!1):w}return w},
gaD3(){var x,w=this.ay
if(w===$){x=this.glP()
w=this.ay=x==null?null:x.ch}return w},
gagL(){var x,w,v=this,u=v.ch
if(u===$){x=v.glP()
x=x==null?null:x.CW
x=x==null?C.y:new A.ai(x,C.D,C.C)
w=$.F()
v.ch!==$&&A.aA()
u=v.ch=new A.L(x,w)}return u},
ga_4(){var x,w,v=this,u=v.CW
if(u===$){x=A.aL(y.N)
w=v.glP()
w=w==null?null:w.as
if(w!=null)x.v(0,w)
v.CW!==$&&A.aA()
v.CW=x
u=x}return u},
gZH(){var x,w,v=this,u=v.cx
if(u===$){x=A.aL(y.N)
w=v.glP()
w=w==null?null:w.Q
if(w!=null)x.v(0,w)
v.cx!==$&&A.aA()
v.cx=x
u=x}return u},
gaJn(){var x,w=this.cy
if(w===$){x=this.glP()
w=x==null?null:x.f
w=this.cy=w==null?"available":w}return w},
q(){var x,w,v,u,t=this
for(x=[t.gaix(),t.gahp(),t.gahq(),t.gadL(),t.galO(),t.gacg(),t.gagL()],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.F()
u.F$=0}t.S()},
a17(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a17=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(!u.d.gam().fj()){x=1
break}u.j(new B.dzS(u))
t=u.c
t.toString
t=E.mY(t)
s=u.glP()
r=s==null
q=r?null:s.a
s=r?u.db:s.b
r=u.gaKB()
p=u.gaKv()
o=C.b.t(u.gaix().a.a)
n=C.b.t(u.gahp().a.a)
m=C.b.t(u.gahq().a.a)
l=A.cG(C.b.t(u.gadL().a.a),null,null)
k=C.b.t(u.galO().a.a)
if(k.length===0)k=null
j=u.ga_4()
j=A.a1(j,A.J(j).c)
i=u.gZH()
i=A.a1(i,A.J(i).c)
x=3
return A.h(t.ati(A.k(["id",q,"business_id",s,"vehicle_type",r,"trailer_type",p,"plate",o,"brand",n,"model",m,"capacity_kg",l,"volume_m3",k,"countries",j,"cargo_types",i,"status",u.gaJn(),"available_country",u.gaw4(),"available_city",C.b.t(u.gacg().a.a),"available_from",C.b.a4(u.ga_W().bZ(),0,10),"home_country",u.gaD3(),"home_city",C.b.t(u.gagL().a.a)],y.N,y.z)),$async$a17)
case 3:h=e
if(u.c==null){x=1
break}g=B.Ap(h)
if(g!=null){u.j(new B.dzT(u,g))
x=1
break}t=u.c
t.toString
s=A.j(t).e
s===$&&A.d()
B.Ko(t,A.i(s,"logistics.aracKaydedildi",null))
s=u.c
s.toString
A.S(s,!1).U(!0)
case 1:return A.o(v,w)}})
return A.p($async$a17,w)},
p(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="logistics.ulke",k=A.b([$.avu()],y.V),j=y.p,i=A.b([],j)
if(n.glP()==null)i.push(new B.RV(new B.dA1(n),m))
x=n.gaKB()
w=A.j(d).e
w===$&&A.d()
w=A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(w,"logistics.aracTipi",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
v=y.I
u=A.b([],v)
for(t=A.AF(),t=new A.an(t,A.J(t).i("an<1,2>")).gL(0),s=y.r;t.k();){r=t.d
u.push(new A.ay(r.a,!0,A.c(r.b,m,m,m,m,m,m,m,m,m),C.F,m,s))}t=y.N
i.push(A.bD(w,x,!0,u,m,new B.dA2(n),t))
u=n.gaKv()
x=A.j(d).e
x===$&&A.d()
x=A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(x,"logistics.dorseKasaTipi",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
w=A.j(d).e
w===$&&A.d()
q=y.T
w=A.b([A.du(A.c(A.i(w,"logistics.belirtilmedi",m),m,m,m,m,m,m,m,m,m),!0,m,q)],y.u)
for(p=B.eiy(),p=new A.an(p,A.J(p).i("an<1,2>")).gL(0),o=y.d;p.k();){r=p.d
w.push(new A.ay(r.a,!0,A.c(r.b,m,m,m,m,m,m,m,m,m),C.F,m,o))}i.push(A.bD(x,u,!0,w,m,new B.dA3(n),q))
x=n.gaix()
w=A.j(d).e
w===$&&A.d()
i.push(A.eZ(m,!1,x,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(w,"logistics.plaka",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,m,D.cvm,m,m,1,m,!1,m,m,m,m,m,m,C.o,C.mV,m,new B.dA5()))
w=n.gahp()
x=A.j(d).e
x===$&&A.d()
x=A.az(A.eZ(m,!1,w,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(x,"logistics.marka",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,m,m,m,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,m),1)
w=n.gahq()
u=A.j(d).e
u===$&&A.d()
i.push(A.ak(A.b([x,C.az,A.az(A.eZ(m,!1,w,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(u,"logistics.model",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,m,m,m,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,m),1)],j),C.w,m,C.d,C.e,0,m))
u=n.gadL()
w=A.j(d).e
w===$&&A.d()
w=A.az(A.eZ(m,!1,u,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(w,"logistics.kapasiteKg",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,k,D.czs,C.a7,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,new B.dA6()),1)
u=n.galO()
x=A.j(d).e
x===$&&A.d()
i.push(A.ak(A.b([w,C.az,A.az(A.eZ(m,!1,u,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(x,"logistics.hacimM3",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,k,m,C.a7,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,m),1)],j),C.w,m,C.d,C.e,0,m))
x=n.gaJn()
u=A.j(d).e
u===$&&A.d()
u=A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(u,"logistics.musaitlik",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
v=A.b([],v)
for(w=B.eK4(),w=new A.an(w,A.J(w).i("an<1,2>")).gL(0);w.k();){r=w.d
v.push(new A.ay(r.a,!0,A.c(r.b,m,m,m,m,m,m,m,m,m),C.F,m,s))}i.push(A.bD(u,x,!0,v,m,new B.dA7(n),t))
i.push(C.v)
i.push(A.c(A.a("Arac\u0131n bo\u015falaca\u011f\u0131 yer",m),m,m,m,m,m,A.x(d).ok.as,m,m,m))
x=A.j(d).e
x===$&&A.d()
i.push(new B.Ef(A.i(x,l,m),n.gaw4(),new B.dA8(n),!1,m,m))
x=n.gacg()
w=A.j(d).e
w===$&&A.d()
i.push(A.eZ(m,!1,x,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(w,"logistics.sehir",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,m,D.coC,m,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,new B.dA9()))
i.push(A.c7(G.dy,m,A.c(A.a("M\xfcsait: {x}",A.k(["x",B.K9(n.ga_W())],t,y.X)),m,m,m,m,m,m,m,m,m),new B.dAa(n,d),m))
i.push(C.v)
i.push(A.c(A.a("D\xf6nmek istedi\u011fim yer (d\xf6n\xfc\u015f y\xfck\xfc i\xe7in)",m),m,m,m,m,m,A.x(d).ok.as,m,m,m))
t=A.j(d).e
t===$&&A.d()
i.push(new B.Ef(A.i(t,l,m),n.gaD3(),new B.dAb(n),!0,m,m))
t=n.gagL()
w=A.j(d).e
w===$&&A.d()
i.push(A.eZ(m,!1,t,A.X(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.i(w,"logistics.sehirBosUlkeGeneli",m),m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,!1,m,m,m,m,m,m,1,m,!1,m,m,m,m,m,m,C.o,C.r,m,m))
i.push(C.v)
i.push(A.c(A.a("Ta\u015f\u0131yabildi\u011fi \xfclkeler",m),m,m,m,m,m,A.x(d).ok.as,m,m,m))
w=A.b([],j)
for(x=B.e2A(),x=new A.fb(x,x.r,x.e);x.k();){v=x.d
u=A.c(v,m,m,m,m,m,m,m,m,m)
t=B.e2A().h(0,v)
if(t==null)t=v
w.push(A.es(m,m,u,new B.dAc(n,v),n.ga_4().l(0,v),t))}i.push(A.a7(C.x,w,C.z,m,0,6))
i.push(C.p)
i.push(A.c(A.a("Uygun y\xfck t\xfcrleri",m),m,m,m,m,m,A.x(d).ok.as,m,m,m))
x=A.b([],j)
for(w=B.dQZ(),w=new A.an(w,A.J(w).i("an<1,2>")).gL(0);w.k();){r=w.d
x.push(A.es(m,m,A.c(r.b,m,m,m,m,m,m,m,m,m),new B.dA4(n,r),n.gZH().l(0,r.a),m))}i.push(A.a7(C.x,x,C.z,m,0,6))
i.push(C.p)
i.push(new A.br(C.r9,A.a('Ruhsat, yetki belgesi ve sigorta y\xfckleme/do\u011frulama bu s\xfcr\xfcmde yok; belge do\u011frulamas\u0131 yap\u0131lmad\u0131\u011f\u0131 i\xe7in ara\xe7 "do\u011frulanm\u0131\u015f" olarak g\xf6sterilmez.',m),m,m))
x=n.dy
if(x!=null)C.c.v(i,A.b([C.v,new A.br(C.b6,x,m,m)],j))
i.push(C.G)
j=n.dx?m:n.gbwE()
x=A.j(d).e
x===$&&A.d()
i.push(A.ap(!1,A.c(A.i(x,"logistics.kaydet",m),m,m,m,m,m,m,m,m,m),C.q,m,m,D.chC,m,m,m,j,m,m))
return A.oG(m,A.y(i,C.B,m,C.d,C.e,0,C.f),n.d)}}
B.b_Q.prototype={
p(d){var x=null,w=E.mY(d),v=A.a("Ta\u015f\u0131malar\u0131m",x),u=A.a("Her ad\u0131m kim taraf\u0131ndan ve ne zaman yap\u0131ld\u0131\u011f\u0131yla kaydedilir.",x),t=w.gaVh(),s=A.j(d).e
s===$&&A.d()
return A.y(A.b([new B.p9(v,u,!0,x),new B.lO(t,new B.dkr(),new A.br(C.R,A.i(s,"logistics.henuzTasimanizYokKabul",x),x,new A.e("logistics-shipments-empty",y.O)),x,x,y.x)],y.p),C.B,x,C.d,C.e,0,C.f)}}
B.b_P.prototype={
vk(d,e){return this.bLc(d,e)},
bLc(d,e){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$vk=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:l=E.mY(d)
k=null
x=e==="vehicle_assigned"?3:5
break
case 3:x=6
return A.h(l.z2(),$async$vk)
case 6:t=g
if(d.e==null){x=1
break}x=7
return A.h(A.cN(null,null,!0,null,new B.dkn(t instanceof A.I?t.a:D.XE),d,null,!0,!0,y.Y),$async$vk)
case 7:s=g
if(s==null){x=1
break}r=s.a
q=s.b
x=4
break
case 5:p=e!=="cancelled"
x=!p||e==="failed"||e==="disputed"||e==="delayed"?8:10
break
case 8:o=B.av6().h(0,e)
if(o==null)o=e
n=!p||e==="failed"||e==="disputed"?A.a("A\xe7\u0131klama (zorunlu)",null):A.a("A\xe7\u0131klama (iste\u011fe ba\u011fl\u0131)",null)
m=A.j(d).e
m===$&&A.d()
m=A.i(m,"logistics.kaydet",null)
x=11
return A.h(A.hz(d,!1,m,!1,D.chH,null,null,"",n,!0,500,3,null,!p||e==="failed"||e==="disputed"?1:0,D.cgl,o),$async$vk)
case 11:k=g
if(k==null){x=1
break}x=9
break
case 10:x=12
return A.h(B.aum(d,A.f(B.av6().h(0,e))+"?",A.a("Bu ad\u0131m kaydedilir ve kar\u015f\u0131 tarafa bildirilir.",null)),$async$vk)
case 12:if(!g){x=1
break}case 9:r=null
q=null
case 4:if(d.e==null){x=1
break}x=13
return A.h(l.aYN(u.c.a,e,q,k,r),$async$vk)
case 13:t=g
if(d.e==null){x=1
break}p=B.Ap(t)
B.Ko(d,p==null?A.a("Durum g\xfcncellendi: {x}",A.k(["x",B.av6().h(0,e)],y.N,y.X)):p)
u.d.$0()
case 1:return A.o(v,w)}})
return A.p($async$vk,w)},
p(d){var x,w,v,u,t,s,r,q,p,o=null,n=this.c,m=n.b,l=n.e,k=m==="planned"||m==="vehicle_assigned"?D.b7e:C.l,j=l?D.blm.h(0,m):D.boq.h(0,m)
if(j==null)j=C.l
x=y.N
j=A.a1(j,x)
C.c.v(j,k)
w=n.a
v=y.O
u=A.x(d).ok
t=A.az(A.c(n.d,o,o,o,o,o,u.w,o,o,o),1)
s=B.av6().h(0,m)
m=s==null?m:s
s=y.p
m=A.ak(A.b([t,new B.iR(m,o,!0,o)],s),C.w,o,C.d,C.e,0,o)
l=l?A.a("Y\xfck sahibi",o):A.a("Ta\u015f\u0131y\u0131c\u0131",o)
t=y.X
l=A.b([m,C.J,A.c(A.a("{x}: {counterpart} \xb7 {x2} \xb7 {x3} \xb7 Y\xfckleme {x4}",A.k(["x",l,"counterpart",n.c,"x2",B.dHW(n.w,n.x),"x3",B.efg(n.r),"x4",B.K9(n.f)],x,t)),o,o,o,o,o,o,o,o,o)],s)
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
if(t){t=B.egj().h(0,p)
t=A.cA(!1,A.c(t==null?p:t,o,o,o,o,o,o,o,o,o),o,o,o,new A.e(s,v),o,o,o,new B.dko(this,d,p),o,o)}else{t=B.egj().h(0,p)
t=A.er(A.c(t==null?p:t,o,o,o,o,o,o,o,o,o),new A.e(s,v),new B.dkp(this,d,p))}m.push(t)}j=A.j(d).e
j===$&&A.d()
m.push(A.a0(A.c(A.i(j,"logistics.gecmis",o),o,o,o,o,o,o,o,o,o),o,o,o,new B.dkq(d,n),o,o))
l.push(A.a7(C.x,m,C.z,o,8,8))
return new B.uZ(A.y(l,C.n,o,C.d,C.e,0,C.f),new A.e("shipment-"+w,v),o)}}
B.QH.prototype={
B(){return new B.aOb(new A.L(C.y,$.F()))}}
B.aOb.prototype={
q(){var x=this.e
x.G$=$.F()
x.F$=0
this.S()},
p(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.j(d).e
m===$&&A.d()
m=A.c(A.i(m,"logistics.aracVeSurucuAta",n),n,n,n,n,n,n,n,n,n)
if(J.bJ(o.a.c))x=A.c(A.a('Kay\u0131tl\u0131 arac\u0131n\u0131z yok. \xd6nce "Ara\xe7lar\u0131m" b\xf6l\xfcm\xfcnden ara\xe7 ekleyin.',n),n,n,n,n,n,n,n,n,n)
else{x=o.d
w=A.j(d).e
w===$&&A.d()
w=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(w,"logistics.arac",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
v=A.b([],y.I)
for(u=J.O(o.a.c),t=y.r;u.k();){s=u.gu()
r=s.a
q=A.AF()
p=s.d
q=q.h(0,p)
if(q==null)q=p
v.push(new A.ay(r,!0,A.c(q+" \xb7 "+s.e+" \xb7 "+s.c,n,n,n,n,n,n,n,n,n),C.F,n,t))}x=A.bD(w,x,!0,v,n,new B.c2O(o),y.N)
w=A.j(d).e
w===$&&A.d()
w=A.y(A.b([x,A.Z(n,C.l,!1,n,!0,C.j,n,A.a_(),o.e,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(w,"logistics.surucuAdi",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.t,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.r,n,n,n,n)],y.p),C.w,n,C.d,C.I,12,C.f)
x=w}w=A.j(d).e
w===$&&A.d()
w=A.a0(A.c(A.i(w,"logistics.vazgec",n),n,n,n,n,n,n,n,n,n),n,n,n,new B.c2P(d),n,n)
v=o.d==null?n:new B.c2Q(o,d)
u=A.j(d).e
u===$&&A.d()
return A.bb(A.b([w,A.ap(!1,A.c(A.i(u,"logistics.ata",n),n,n,n,n,n,n,n,n,n),C.q,n,n,n,n,n,n,v,n,n)],y.p),x,n,n,!1,m)}}
B.atO.prototype={
Y(){var x,w,v=this
v.a8()
x=v.c
x.toString
w=A.hc(x)
if(w!==v.bk$){v.bk$=w
x=v.aQ$
if(x!=null)x.a3()
v.aQ$=w.gff().e1(new B.dEG(v))}},
q(){var x=this.aT$
if(x!=null)x.a3()
x=this.aQ$
if(x!=null)x.a3()
this.S()}}
B.bnv.prototype={
arx(){var x=this,w=x.e
w=w==null?null:C.b.a4(w.bZ(),0,10)
return A.k(["p_origin_country",x.a,"p_origin_city",x.b,"p_dest_country",x.c,"p_dest_city",x.d,"p_date",w,"p_vehicle_type",x.f,"p_cargo_type",x.r,"p_max_weight",x.w,"p_min_price",null,"p_max_price",null],y.N,y.z)}}
var z=a.updateTypes(["~(nP)","~([nP?])","C(pX)","~(pX)","~()","~(co<pX>)","RQ(w)","l?(l?)","A<~>()","QH(w)"])
B.dEG.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bKD.l(0,w)))return
w=this.a
x=w.aT$
if(x!=null)x.a3()
w.aT$=A.cD(C.bs,new B.dEF(w))},
$S:26}
B.dEF.prototype={
$0(){var x=this.a
if(x.c!=null)x.aEa()},
$S:0}
B.bnQ.prototype={
$1(d){var x=this.a
return new B.Ce(B.eOS(x),x,this.b,null)},
$S:403}
B.cLt.prototype={
$1(d){return C.c.l(d.gaaf(),this.a)},
$S:z+2}
B.cLs.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c},
$S:0}
B.cLr.prototype={
$0(){var x,w=this.a;++w.f
x=this.b
if(x!=null)w.aBY(x)},
$S:0}
B.cLz.prototype={
$1(d){var x=this.a
return x.j(new B.cLu(x,d))},
$S:z+3}
B.cLu.prototype={
$0(){var x=this.a,w=this.b
x.d=w
if(!C.c.l(w.gaaf(),x.gSl()))x.e=D.yx},
$S:0}
B.cLv.prototype={
$0(){return this.a.H7(D.t9)},
$S:0}
B.cLw.prototype={
$0(){return this.a.H7(D.t9)},
$S:0}
B.cLx.prototype={
$0(){return this.a.H7(D.GZ)},
$S:0}
B.cLy.prototype={
$0(){return this.a.H7(D.t9)},
$S:0}
B.d8X.prototype={
$0(){var x=this.a
x.d=x.a.fE()},
$S:0}
B.d8Y.prototype={
$2(d,e){var x,w,v,u,t=null,s=e.b
if(s==null){x=this.a.a.f
return new A.hd(x==null?A.a("Y\xfckleniyor\u2026",t):x,t)}if(s instanceof A.I){w=s.a
x=J.bJ(w)
v=this.a
u=v.a
return x?u.e:u.d.$3(d,w,v.gaE9())}x=B.Ap(s)
x.toString
v=A.j(d).e
v===$&&A.d()
return new A.br(C.b6,x,A.a0(A.c(A.i(v,"logistics.tekrarDene",t),t,t,t,t,t,t,t,t,t),t,t,t,this.a.gaE9(),t,t),D.cej)},
$S(){return this.a.$ti.i("r(w,aT<U<u<1>>>)")}}
B.cY4.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.j(new B.cY3(x,d))},
$S:1760}
B.cY3.prototype={
$0(){var x=this.a,w=this.b
if(w instanceof A.I)w=w.a
else{w=x.c
w.toString
w=A.j(w).e
w===$&&A.d()
w=A.b([new A.me(null,A.i(w,"logistics.kendiAdima",null))],y.D)}return x.d=w},
$S:0}
B.cY2.prototype={
$1(d){var x=this.a
x.j(new B.cY1(x,d))
x.a.l3(d)},
$S:4}
B.cY1.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dkV.prototype={
$0(){return A.jg(this.a,C.bB)},
$S:0}
B.dde.prototype={
$1(d){return this.a.e.$1(d.gV(d))},
$S:z+5}
B.ddf.prototype={
$1(d){return this.a.f.$1(this.b)},
$S:2}
B.cXn.prototype={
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
n=new A.cd(16,16)
m=new A.cd(16,16)
x.push(new A.aD(i,l,new A.Wj(A.e2(!1,new A.e8(m,m,m,m),!0,new A.H(C.L,A.ak(A.b([A.aO(p.d,l,l,l,28),C.u1,new A.e_(1,C.aH,A.y(A.b([A.c(q.b,l,l,l,l,l,A.x(d).ok.w,l,l,l),C.J,A.c(q.c,l,l,l,l,l,l,l,l,l)],k),C.n,l,C.d,C.e,0,C.f),l),C.cF],k),C.w,l,C.d,C.e,0,l),l),l,!0,l,l,l,l,new A.e("logistics-overview-"+p.b,u),l,l,l,l,l,l,new B.cXi(r,t),l,l,l,l,l,l,l),C.bp,!1,0,o,l,l,l,l,!0,C.q,C.a8,new A.e8(n,n,n,n),l),l))}return A.a7(C.x,x,C.z,l,12,12)},
$S:107}
B.cXi.prototype={
$0(){return this.b.d.$1(this.a.a)},
$S:0}
B.dgx.prototype={
$0(){var x=this.a
x.as=!0
x.ay=null},
$S:0}
B.dgy.prototype={
$0(){var x,w,v,u=this.a
u.as=!1
u.ax=!0
x=this.b
if(x instanceof A.I){w=x.a
if(this.c){v=A.a1(u.Q,y.K)
C.c.v(v,w)}else v=w
u.Q=v
u.at=J.bE(w)===20}else u.ay=B.Ap(x)},
$S:0}
B.dgP.prototype={
$1(d){var x=this.a
if(x.c!=null)x.ajs()},
$S:7}
B.dgO.prototype={
$2(d,e){var x=y.p
return this.a?A.ak(A.b([A.az(d,1),C.az,A.az(e,1)],x),C.n,null,C.d,C.e,0,null):A.y(A.b([d,C.v,e],x),C.w,null,C.d,C.e,0,C.f)},
$S:554}
B.dgF.prototype={
$1(d){var x=this.a
return x.j(new B.dgE(x,d))},
$S:4}
B.dgE.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dgG.prototype={
$1(d){var x=this.a
return x.j(new B.dgD(x,d))},
$S:4}
B.dgD.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.dgH.prototype={
$1(d){var x=this.a
return x.j(new B.dgC(x,d))},
$S:4}
B.dgC.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.dgI.prototype={
$1(d){var x=this.a
return x.j(new B.dgB(x,d))},
$S:4}
B.dgB.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dgJ.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=Date.now()
s=new A.aC(Date.now(),0,!1).aw(31536e9)
r=v.a
q=r.z
if(q==null)q=new A.aC(Date.now(),0,!1)
x=2
return A.h(A.hZ(v.b,new A.aC(t,0,!1),null,q,s),$async$$0)
case 2:u=e
if(u!=null)r.j(new B.dgA(r,u))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dgA.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.dgK.prototype={
$0(){return this.a.ajs()},
$S:0}
B.dgL.prototype={
$0(){var x=this.a
x.j(new B.dgz(x))
x.ajs()},
$S:0}
B.dgz.prototype={
$0(){var x=this.a
x.z=x.d=x.e=x.f=x.r=null
x.w.cY(C.aK)
x.x.cY(C.aK)
x.y.cY(C.aK)},
$S:0}
B.dgM.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.ekj(v.b,v.c),$async$$0)
case 2:if(e===!0)v.a.a.c1s()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dgN.prototype={
$0(){return this.a.Rs(!0)},
$S:0}
B.dUO.prototype={
$1(d){return new B.RQ(this.a,null)},
$S:z+6}
B.cUi.prototype={
$1(d){var x=this.a
if(x.c!=null&&d instanceof A.I)x.j(new B.cUh(x,d))},
$S:1761}
B.cUh.prototype={
$0(){return this.a.at=this.b.a},
$S:0}
B.cU_.prototype={
$0(){var x=this.a
x.ay=!0
x.ch=null},
$S:0}
B.cU0.prototype={
$0(){var x=this.a
x.ay=!1
x.ch=this.b},
$S:0}
B.cUa.prototype={
$1(d){var x=this.a
return x.j(new B.cU4(x,d))},
$S:4}
B.cU4.prototype={
$0(){var x=this.a
x.Q=this.b
x.as=null},
$S:0}
B.cU7.prototype={
$1(d){var x=C.b.t(d==null?"":d),w=A.cy(A.aq(x,",","."))
return w==null||w<=0?A.a("Ge\xe7erli bir tutar girin",null):null},
$S:38}
B.cU8.prototype={
$1(d){var x=this.a
return x.j(new B.cU6(x,d))},
$S:4}
B.cU6.prototype={
$0(){var x=this.b
x.toString
return this.a.x=x},
$S:0}
B.cU9.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a.c.w.eu(new A.aC(Date.now(),0,!1))?new A.aC(Date.now(),0,!1):u.a.c.w
s=u.a.c
x=2
return A.h(A.hZ(v.b,t,null,u.gaiw(),s.x),$async$$0)
case 2:r=e
if(r!=null)u.j(new B.cU5(u,r))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cU5.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.cUb.prototype={
$1(d){var x=A.b3(C.b.t(d==null?"":d),null)
return x==null||x>60?A.a("0\u201360 g\xfcn",null):null},
$S:38}
B.cUc.prototype={
$1(d){var x=this.a
return x.j(new B.cU3(x,d))},
$S:4}
B.cU3.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.cUd.prototype={
$1(d){var x=this.a
return x.j(new B.cU2(x,d,this.b))},
$S:2}
B.cU2.prototype={
$0(){var x=this.c,w=this.a.ax
return this.b?w.K(0,x):w.T(0,x)},
$S:0}
B.cUe.prototype={
$1(d){var x=this.a
return x.j(new B.cU1(x,d))},
$S:48}
B.cU1.prototype={
$0(){var x=this.b
x.toString
return this.a.z=x},
$S:0}
B.cUf.prototype={
$0(){return this.a.PM(!0)},
$S:0}
B.cUg.prototype={
$0(){return this.a.PM(!1)},
$S:0}
B.d1A.prototype={
$0(){return this.a.go=null},
$S:0}
B.d1C.prototype={
$1(d){var x=C.b.t(d.a.a)
return x.length===0?null:x},
$S:564}
B.d1B.prototype={
$0(){return this.a.go=this.b},
$S:0}
B.d1Z.prototype={
$1(d){return this.a.e=d},
$S:4}
B.d2_.prototype={
$0(){var x=0,w=A.q(y.P),v,u=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(u.a.a18(),$async$$0)
case 3:v=null
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:174}
B.d21.prototype={
$0(){return this.a.a3Q(0)},
$S:92}
B.d20.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n=this.a,m=n.d[0],l=A.j(d).e
l===$&&A.d()
l=A.i(l,"logistics.yuklemeUlkesi",o)
x=n.f
w=A.j(d).e
w===$&&A.d()
v=n.gbEM()
w=A.eZ(o,!1,n.w,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(w,"logistics.yuklemeSehri",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,D.cAr,o,o,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,v)
u=A.j(d).e
u===$&&A.d()
u=A.eZ(o,!1,n.x,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(u,"logistics.yuklemeIlcesiIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,o,o,o,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,o)
t=A.j(d).e
t===$&&A.d()
t=A.eZ(o,!1,n.y,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(t,"logistics.yuklemeAdresiGizli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,o,o,300,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,o)
s=A.j(d).e
s===$&&A.d()
s=A.i(s,"logistics.bosaltmaUlkesi",o)
r=n.r
q=A.j(d).e
q===$&&A.d()
v=A.eZ(o,!1,n.z,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(q,"logistics.bosaltmaSehri",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,D.cju,o,o,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,v)
q=A.j(d).e
q===$&&A.d()
q=A.eZ(o,!1,n.Q,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(q,"logistics.bosaltmaIlcesiIstegeBagli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,o,o,o,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,o)
p=A.j(d).e
p===$&&A.d()
return A.oG(o,A.y(A.b([new B.Ef(l,x,new B.d1P(n),!1,o,o),w,u,t,C.p,new B.Ef(s,r,new B.d1Q(n),!1,D.chb,o),v,q,A.eZ(o,!1,n.as,A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.i(p,"logistics.bosaltmaAdresiGizli",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,!1,o,o,o,o,o,300,1,o,!1,o,o,o,o,o,o,C.o,C.r,o,o)],y.p),C.w,o,C.d,C.e,0,C.f),m)},
$S:250}
B.d1P.prototype={
$1(d){var x=this.a
return x.j(new B.d1L(x,d))},
$S:4}
B.d1L.prototype={
$0(){var x=this.b
if(x==null)x="TR"
return this.a.f=x},
$S:0}
B.d1Q.prototype={
$1(d){var x=this.a
return x.j(new B.d1K(x,d))},
$S:4}
B.d1K.prototype={
$0(){var x=this.b
if(x==null)x="TR"
return this.a.r=x},
$S:0}
B.d23.prototype={
$0(){return this.a.a3Q(1)},
$S:92}
B.d22.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=this.a,p=q.d[1],o=q.at,n=A.j(d).e
n===$&&A.d()
n=A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(n,"logistics.yukTuru",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
x=A.b([],y.I)
for(w=B.dQZ(),w=new A.an(w,A.J(w).i("an<1,2>")).gL(0),v=y.r;w.k();){u=w.d
x.push(new A.ay(u.a,!0,A.c(u.b,r,r,r,r,r,r,r,r,r),C.F,r,v))}o=A.bD(n,o,!0,x,r,new B.d1U(q),y.N)
n=this.b
x=A.j(d).e
x===$&&A.d()
x=A.eZ(r,!1,q.ay,A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(x,"logistics.agirlikKg",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,!1,r,r,n,D.cDM,C.a7,r,1,r,!1,r,r,r,r,r,r,C.o,C.r,r,new B.d1V())
w=A.j(d).e
w===$&&A.d()
w=A.b([o,x,A.eZ(r,!1,q.ch,A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(w,"logistics.hacimM3IstegeBagli",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,!1,r,r,r,r,C.bb,r,1,r,!1,r,r,r,r,r,r,C.o,C.r,r,r)],y.p)
if(q.at==="paletli"){o=A.j(d).e
o===$&&A.d()
w.push(A.eZ(r,!1,q.CW,A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(o,"logistics.paletSayisi",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,!1,r,r,n,r,C.a7,r,1,r,!1,r,r,r,r,r,r,C.o,C.r,r,new B.d1W()))}o=q.ax
n=A.j(d).e
n===$&&A.d()
n=A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(n,"logistics.aracTipi",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
x=A.j(d).e
x===$&&A.d()
v=y.T
x=A.b([A.du(A.c(A.i(x,"logistics.farkEtmez",r),r,r,r,r,r,r,r,r,r),!0,r,v)],y.u)
for(t=A.AF(),t=new A.an(t,A.J(t).i("an<1,2>")).gL(0),s=y.d;t.k();){u=t.d
x.push(new A.ay(u.a,!0,A.c(u.b,r,r,r,r,r,r,r,r,r),C.F,r,s))}w.push(A.bD(n,o,!0,x,r,new B.d1X(q),v))
o=A.j(d).e
o===$&&A.d()
w.push(A.eZ(r,!1,q.cx,A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.i(o,"logistics.yukAciklamasi",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,!1,r,r,r,r,r,1000,3,1,!1,r,r,r,r,r,r,C.o,C.r,r,r))
o=q.at
w.push(A.eZ(r,!1,q.cy,A.X(r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,o==="tehlikeli"||o==="soguk_zincir"?A.a("\xd6zel gereksinim (ADR s\u0131n\u0131f\u0131 / s\u0131cakl\u0131k aral\u0131\u011f\u0131)",r):A.a("\xd6zel gereksinim, y\xfckleme/bo\u015faltma ko\u015fullar\u0131",r),r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,!1,r,r,r,r,r,500,1,r,!1,r,r,r,r,r,r,C.o,C.r,r,new B.d1Y(q)))
return A.oG(r,A.y(w,C.w,r,C.d,C.e,12,C.f),p)},
$S:250}
B.d1U.prototype={
$1(d){var x=this.a
return x.j(new B.d1J(x,d))},
$S:4}
B.d1J.prototype={
$0(){var x=this.b
x.toString
return this.a.at=x},
$S:0}
B.d1V.prototype={
$1(d){var x=A.b3(C.b.t(d==null?"":d),null)
return x==null||x<1||x>6e4?A.a("1\u201360.000 kg aras\u0131nda girin",null):null},
$S:38}
B.d1W.prototype={
$1(d){return C.b.t(d==null?"":d).length===0?A.a("Paletli y\xfckte palet say\u0131s\u0131 zorunlu",null):null},
$S:38}
B.d1X.prototype={
$1(d){var x=this.a
return x.j(new B.d1I(x,d))},
$S:4}
B.d1I.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.d1Y.prototype={
$1(d){var x=this.a.at
if(x==="tehlikeli"||x==="soguk_zincir")x=C.b.t(d==null?"":d).length===0
else x=!1
return x?A.a("Bu y\xfck t\xfcr\xfcnde zorunlu",null):null},
$S:38}
B.d25.prototype={
$0(){return this.a.a3Q(2)},
$S:92}
B.d24.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=m.d[2],k=m.db
k=A.c7(G.dy,D.ceZ,A.c(k==null?A.a("Y\xfckleme tarihi",n):A.a("Y\xfckleme: {x}",A.k(["x",B.K9(k)],y.N,y.X)),n,n,n,n,n,n,n,n,n),new B.d1M(m),n)
x=m.db==null?n:new B.d1N(m)
w=m.dx
x=A.c7(D.aKw,n,A.c(w==null?A.a("Son y\xfckleme g\xfcn\xfc (ops.)",n):A.a("En ge\xe7: {x}",A.k(["x",B.K9(w)],y.N,y.X)),n,n,n,n,n,n,n,n,n),x,n)
w=m.db==null?n:new B.d1O(m)
v=m.dy
u=y.p
w=A.a7(C.x,A.b([k,x,A.c7(N.S4,n,A.c(v==null?A.a("Teslim tarihi (ops.)",n):A.a("Teslim: {x}",A.k(["x",B.K9(v)],y.N,y.X)),n,n,n,n,n,n,n,n,n),w,n)],u),C.z,n,8,8)
v=A.j(d).e
v===$&&A.d()
v=A.c(A.i(v,"logistics.teklifAlayim",n),n,n,n,n,n,n,n,n,n)
x=y.n
k=A.j(d).e
k===$&&A.d()
t=y.N
x=A.jP(!1,n,new B.d1R(m),A.b([new A.cZ("offer",n,v,x),new A.cZ("fixed",n,A.c(A.i(k,"logistics.sabitFiyat",n),n,n,n,n,n,n,n,n,n),x)],y.i),A.bR([m.fr],t),!0,t)
k=A.b([],u)
if(m.fr==="fixed"){v=A.j(d).e
v===$&&A.d()
C.c.v(k,A.b([A.az(A.eZ(n,!1,m.fy,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(v,"logistics.fiyat",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,!1,n,n,n,n,C.bb,n,1,n,!1,n,n,n,n,n,n,C.o,C.r,n,new B.d1S()),2),C.az],u))}v=m.fx
s=A.j(d).e
s===$&&A.d()
s=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.i(s,"logistics.paraBirimi",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
r=A.b([],y.I)
for(q=y.r,p=0;p<4;++p){o=D.Wt[p]
r.push(new A.ay(o,!0,A.c(o,n,n,n,n,n,n,n,n,n),C.F,n,q))}k.push(A.az(A.bD(s,v,!0,r,n,new B.d1T(m),t),1))
return A.oG(n,A.y(A.b([w,C.v,x,C.p,A.ak(k,C.w,n,C.d,C.e,0,n)],u),C.B,n,C.d,C.e,0,C.f),l)},
$S:250}
B.d1M.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.bwD(u.db),$async$$0)
case 2:t=e
if(t!=null)u.j(new B.d1H(u,t))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.d1H.prototype={
$0(){var x=this.a,w=x.db=this.b,v=x.dx
if(v!=null&&v.eu(w))x.dx=w},
$S:0}
B.d1N.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.ahr(u.dx,u.db),$async$$0)
case 2:t=e
if(t!=null)u.j(new B.d1G(u,t))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.d1G.prototype={
$0(){return this.a.dx=this.b},
$S:0}
B.d1O.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.ahr(u.dy,u.db),$async$$0)
case 2:t=e
if(t!=null)u.j(new B.d1F(u,t))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.d1F.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.d1R.prototype={
$1(d){var x=this.a
return x.j(new B.d1E(x,d))},
$S:70}
B.d1E.prototype={
$0(){var x=this.b
return this.a.fr=x.gV(x)},
$S:0}
B.d1S.prototype={
$1(d){var x=C.b.t(d==null?"":d)
x=A.cy(A.aq(x,",","."))
return(x==null?0:x)<=0?A.a("Fiyat girin",null):null},
$S:38}
B.d1T.prototype={
$1(d){var x=this.a
return x.j(new B.d1D(x,d))},
$S:4}
B.d1D.prototype={
$0(){var x=this.b
x.toString
return this.a.fx=x},
$S:0}
B.cQF.prototype={
$0(){return this.a.c.$1(D.GY)},
$S:0}
B.cQE.prototype={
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
if(n){l=A.er(A.c(A.a("Teklifler ({offerCount})",A.k(["offerCount",q.dx],v,r)),i,i,i,i,i,i,i,i,i),new A.e("load-offers-"+p,w),new B.cQA(s,d,q))
k=d.D(t)
k=k==null?i:k.f
k=(k==null?$.b8():k).e
k===$&&A.d()
k=A.cA(!1,A.c(A.i(k,"logistics.uygunTasiyicilar",i),i,i,i,i,i,i,i,i,i),i,i,i,new A.e("load-match-"+p,w),i,i,i,new B.cQB(d,q),i,i)
j=d.D(t)
j=j==null?i:j.f
j=(j==null?$.b8():j).e
j===$&&A.d()
C.c.v(m,A.b([l,k,A.a0(A.c(A.i(j,"logistics.iptalEt",i),i,i,i,i,i,i,i,i,i),i,i,i,new B.cQC(d,u,q,f),i,i)],h))}if(q.k1!=null){l=B.av6()
k=q.k2
l=l.h(0,k)
m.push(A.c7(D.aLY,i,A.c(A.a("Ta\u015f\u0131ma: {x}",A.k(["x",l==null?k:l],v,r)),i,i,i,i,i,i,i,i,i),new B.cQD(s),i))}g.push(new B.uZ(A.y(A.b([new B.iR(o,i,n,i),C.p,new B.a0g(q,!0,i),C.an,new A.dp(C.x,8,8,C.z,m,i)],h),C.n,i,C.d,C.e,0,C.f),new A.e("myload-"+p,w),i))}return A.y(g,C.w,i,C.d,C.e,0,C.f)},
$S:578}
B.cQA.prototype={
$0(){return B.eIM(this.b,this.c,this.a.d)},
$S:0}
B.cQB.prototype={
$0(){return B.eIL(this.a,this.b)},
$S:0}
B.cQC.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:r=u.a
x=3
return A.h(B.aum(r,A.a("Y\xfck ilan\u0131 iptal edilsin mi?",null),A.a("Etkin teklifler kapan\u0131r ve teklif verenlere bildirilir.",null)),$async$$0)
case 3:if(!e||r.e==null){x=1
break}x=4
return A.h(u.b.aOB(u.c.a),$async$$0)
case 4:t=e
if(r.e==null){x=1
break}s=B.Ap(t)
B.Ko(r,s==null?A.a("Y\xfck ilan\u0131 iptal edildi.",null):s)
u.d.$0()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cQD.prototype={
$0(){return this.a.c.$1(D.my)},
$S:0}
B.dFW.prototype={
$1(d){var x=null,w=A.c(this.a,x,x,x,x,x,x,x,x,x),v=A.c(this.b,x,x,x,x,x,x,x,x,x),u=this.c,t=A.j(u).e
t===$&&A.d()
t=A.a0(A.c(A.i(t,"logistics.vazgec",x),x,x,x,x,x,x,x,x,x),x,x,x,new B.dFT(d),x,x)
u=A.j(u).e
u===$&&A.d()
return A.bb(A.b([t,A.ap(!1,A.c(A.i(u,"logistics.onayla",x),x,x,x,x,x,x,x,x,x),C.q,x,x,D.cpJ,x,x,x,new B.dFU(d),x,x)],y.p),v,x,x,!0,w)},
$S:12}
B.dFT.prototype={
$0(){A.S(this.a,!1).U(!1)
return null},
$S:0}
B.dFU.prototype={
$0(){A.S(this.a,!1).U(!0)
return null},
$S:0}
B.dI3.prototype={
$1(d){var x=null,w=this.a,v=A.a("Uygun ta\u015f\u0131y\u0131c\u0131lar",x),u=this.b,t=A.a("{route}. S\u0131ralama, sa\u011flanan \xf6l\xe7\xfct say\u0131s\u0131na g\xf6redir; puan ya da g\xfcven skoru \xfcretilmez. Ta\u015f\u0131y\u0131c\u0131lar kendi ara\xe7lar\u0131yla bu y\xfck\xfc g\xf6r\xfcp teklif verebilir.",A.k(["route",u.gKZ()],y.N,y.X)),s=A.a("Ta\u015f\u0131y\u0131c\u0131lar e\u015fle\u015ftiriliyor\u2026",x)
return A.a9b(A.bA(A.b([new B.p9(v,t,!1,x),new B.lO(new B.dI1(w,u),new B.dI2(),new A.br(C.R,A.a("\u015eu anda bu y\xfck\xfcn zorunlu \xf6l\xe7\xfctlerini (ara\xe7 tipi, kapasite, \xfclke, tarih) kar\u015f\u0131layan m\xfcsait ara\xe7 yok. \u0130lan\u0131n\u0131z yay\u0131nda kal\u0131r; ta\u015f\u0131y\u0131c\u0131lar aramada g\xf6rebilir.",x),x,x),s,x,y.U)],y.p),x,x,x,x,x,!0),w)},
$S:166}
B.dI1.prototype={
$0(){return this.a.aUO(this.b.a)},
$S:1765}
B.dI2.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=y.p,j=A.b([],k)
for(x=J.O(e),w=y.N,v=y.X,u=y.O;x.k();){t=x.gu()
s=t.a
r=t.b
q=A.AF()
p=t.c
q=q.h(0,p)
if(q==null)q=p
q=A.c(r+" \xb7 "+q,l,l,l,l,l,A.x(d).ok.w,l,l,l)
r=t.e
if(r>=1000){p=C.h.a7(r,1000)===0?0:1
p=A.a("{x} ton",A.k(["x",C.i.ah(r/1000,p)],w,v))
r=p}else r=""+r+" kg"
p=t.r
o=t.f
n=t.w
n=A.c(A.a("{x} kapasite \xb7 {availableCity} ({availableCountry}) \xb7 {x2} itibar\u0131yla",A.k(["x",r,"availableCity",p,"availableCountry",o,"x2",C.b.N(C.h.m(A.af(n)),2,"0")+"."+C.b.N(C.h.m(A.aa(n)),2,"0")+"."+A.ab(n)],w,v)),l,l,l,l,l,l,l,l,l)
o=A.b([],k)
for(r=t.x,p=r.length,m=0;m<r.length;r.length===p||(0,A.v)(r),++m)o.push(new B.iR(r[m],C.eb,!1,l))
t=t.y
t=t===0?A.a("Platformda tamamlanm\u0131\u015f ta\u015f\u0131mas\u0131 hen\xfcz yok.",l):A.a("Platformda {completedShipments} tamamlanm\u0131\u015f ta\u015f\u0131ma.",A.k(["completedShipments",t],w,v))
j.push(new B.uZ(A.y(A.b([q,C.J,n,C.p,new A.dp(C.x,6,6,C.z,o,l),C.a1,A.c(t,l,l,l,l,l,A.x(d).ok.Q,l,l,l)],k),C.n,l,C.d,C.e,0,C.f),new A.e("match-"+s,u),l))}return A.y(j,C.w,l,C.d,C.e,0,C.f)},
$S:1766}
B.dI8.prototype={
$1(d){var x=this,w=null,v=x.a,u=x.b,t=u.gKZ(),s=A.a("Teklifler y\xfckleniyor\u2026",w),r=A.j(x.c).e
r===$&&A.d()
return A.a9b(A.bA(A.b([new B.p9("Gelen teklifler",t,!1,w),new B.lO(new B.dI6(v,u),new B.dI7(v,x.d),new A.br(C.R,A.i(r,"logistics.henuzTeklifGelmediYeni",w),w,new A.e("logistics-offers-empty",y.O)),s,w,y.R)],y.p),w,w,w,w,w,!0),v)},
$S:166}
B.dI6.prototype={
$0(){return this.a.aUp(this.b.a)},
$S:272}
B.dI7.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=y.p,g=A.b([],h)
for(x=J.O(e),w=y.N,v=y.X,u=y.O,t=this.a,s=y.f,r=this.b;x.k();){q=x.gu()
p=q.a
o=A.c(B.dHW(q.r,q.w),i,i,i,i,i,A.x(d).ok.r,i,i,i)
n=B.eix()
m=q.ax
n=n.h(0,m)
if(n==null)n=m
n=A.ak(A.b([new A.e_(1,C.aH,o,i),new B.iR(n,i,!1,i)],h),C.w,i,C.d,C.e,0,i)
o=q.c
l=q.e
if(l==null)l=""
else{k=A.AF().h(0,l)
l=" \xb7 "+(k==null?l:k)}k=q.x
k=A.b([n,C.J,A.c(A.a("{carrierLabel}{x} \xb7 Y\xfckleme {x2} \xb7 {transitDays} g\xfcn",A.k(["carrierLabel",o,"x",l,"x2",C.b.N(C.h.m(A.af(k)),2,"0")+"."+C.b.N(C.h.m(A.aa(k)),2,"0")+"."+A.ab(k),"transitDays",q.y],w,v)),i,i,i,i,i,i,i,i,i)],h)
o=q.Q
if(o.length!==0)k.push(A.c(A.a("Dahil: {x}",A.k(["x",new A.a9(o,A.dQu(),A.a2(o).i("a9<1,l>")).I(0,", ")],w,v)),i,i,i,i,i,i,i,i,i))
o=q.as
if(o!=null)k.push(A.c(A.a("Ek ko\u015fullar: {extraTerms}",A.k(["extraTerms",o],w,v)),i,i,i,i,i,i,i,i,i))
o=q.z
if(o!=null)k.push(A.c(o,i,i,i,i,i,i,i,i,i))
o=q.at.ar()
n=C.b.N(C.h.m(A.af(o)),2,"0")
l=C.b.N(C.h.m(A.aa(o)),2,"0")
j=q.ay
j=j===0?A.a("Platformda tamamlanm\u0131\u015f ta\u015f\u0131mas\u0131 yok",i):A.a("{completedShipments} tamamlanm\u0131\u015f ta\u015f\u0131ma",A.k(["completedShipments",j],w,v))
k.push(A.c(A.a("Ge\xe7erlilik: {x} \xb7 {x2}",A.k(["x",n+"."+l+"."+A.ab(o),"x2",j],w,v)),i,i,i,i,i,A.x(d).ok.Q,i,i,i))
if(m==="sent"||m==="viewed"){o=d.D(s)
o=o==null?i:o.f
o=(o==null?$.b8():o).e
o===$&&A.d()
o=A.ap(!1,A.c(A.i(o,"logistics.kabulEt",i),i,i,i,i,i,i,i,i,i),C.q,i,i,new A.e("accept-"+p,u),i,i,i,new B.dI4(d,t,q,r,f),i,i)
n=d.D(s)
n=n==null?i:n.f
n=(n==null?$.b8():n).e
n===$&&A.d()
C.c.v(k,A.b([C.p,new A.dp(C.x,8,0,C.z,A.b([o,A.cA(!1,A.c(A.i(n,"logistics.reddet",i),i,i,i,i,i,i,i,i,i),i,i,i,i,i,i,i,new B.dI5(t,q,d,f),i,i)],h),i)],h))}g.push(new B.uZ(A.y(k,C.n,i,C.d,C.e,0,C.f),new A.e("offer-"+p,u),i))}return A.y(g,C.w,i,C.d,C.e,0,C.f)},
$S:580}
B.dI4.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:q=u.a
x=3
return A.h(B.aum(q,"Teklif kabul edilsin mi?",A.a("Y\xfck bu ta\u015f\u0131y\u0131c\u0131ya atan\u0131r, ta\u015f\u0131ma kayd\u0131 olu\u015fur ve di\u011fer teklifler reddedilir.",null)),$async$$0)
case 3:if(!e){x=1
break}x=4
return A.h(u.b.aMr(u.c.a),$async$$0)
case 4:t=e
if(q.e==null){x=1
break}s=B.Ap(t)
r=s==null
B.Ko(q,r?A.a("Teklif kabul edildi; ta\u015f\u0131ma planland\u0131.",null):s)
if(r){A.S(q,!1).d2()
u.d.$1(D.my)}else u.e.$0()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.dI5.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(u.a.a8T(u.b.a,"reject"),$async$$0)
case 3:s=e
r=u.c
if(r.e==null){x=1
break}t=B.Ap(s)
B.Ko(r,t==null?A.a("Teklif reddedildi.",null):t)
u.d.$0()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cQJ.prototype={
$3(d,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=y.p,e=A.b([],f)
for(x=J.O(a0),w=y.N,v=y.X,u=y.O,t=this.b,s=y.f,r=this.a;x.k();){q=x.gu()
p=q.a
o=q.ch
if(o==null)o=""
o=A.c(o,g,g,g,g,g,A.x(d).ok.w,g,g,g)
n=B.eix()
m=q.ax
n=n.h(0,m)
if(n==null)n=m
n=A.ak(A.b([new A.e_(1,C.aH,o,g),new B.iR(n,g,m==="accepted",g)],f),C.w,g,C.d,C.e,0,g)
o=B.dHW(q.r,q.w)
l=q.c
k=q.x
j=C.b.N(C.h.m(A.af(k)),2,"0")
i=C.b.N(C.h.m(A.aa(k)),2,"0")
h=q.at.ar()
h=A.c(A.a("{x} \xb7 {carrierLabel} \xb7 Y\xfckleme {x2} \xb7 ge\xe7erlilik {x3}",A.k(["x",o,"carrierLabel",l,"x2",j+"."+i+"."+A.ab(k),"x3",C.b.N(C.h.m(A.af(h)),2,"0")+"."+C.b.N(C.h.m(A.aa(h)),2,"0")+"."+A.ab(h)],w,v)),g,g,g,g,g,g,g,g,g)
k=A.b([],f)
o=m==="draft"
if(o){l=d.D(s)
l=l==null?g:l.f
l=(l==null?$.b8():l).e
l===$&&A.d()
k.push(A.a0(A.c(A.i(l,"logistics.gonder",g),g,g,g,g,g,g,g,g,g),g,g,g,new B.cQG(t,q,d,a1),g,g))}if(o||m==="sent"||m==="viewed"){o=d.D(s)
o=o==null?g:o.f
o=(o==null?$.b8():o).e
o===$&&A.d()
k.push(A.a0(A.c(A.i(o,"logistics.geriCek",g),g,g,g,g,g,g,g,g,g),g,g,g,new B.cQH(t,q,d,a1),g,g))}if(q.CW!=null){q=d.D(s)
q=q==null?g:q.f
q=(q==null?$.b8():q).e
q===$&&A.d()
k.push(A.a0(A.c(A.i(q,"logistics.tasimayaGit",g),g,g,g,g,g,g,g,g,g),g,g,g,new B.cQI(r),g,g))}e.push(new B.uZ(A.y(A.b([n,C.J,h,new A.dp(C.x,8,0,C.z,k,g)],f),C.n,g,C.d,C.e,0,C.f),new A.e("myoffer-"+p,u),g))}return A.y(e,C.w,g,C.d,C.e,0,C.f)},
$S:580}
B.cQG.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(u.a.a8T(u.b.a,"send"),$async$$0)
case 3:s=e
r=u.c
if(r.e==null){x=1
break}t=B.Ap(s)
B.Ko(r,t==null?A.a("Teklif g\xf6nderildi.",null):t)
u.d.$0()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cQH.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(u.a.a8T(u.b.a,"withdraw"),$async$$0)
case 3:s=e
r=u.c
if(r.e==null){x=1
break}t=B.Ap(s)
B.Ko(r,t==null?A.a("Teklif geri \xe7ekildi.",null):t)
u.d.$0()
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cQI.prototype={
$0(){return this.a.c.$1(D.my)},
$S:0}
B.dAl.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.egw(v.b,null),$async$$0)
case 2:if(e===!0){u=v.a
u.j(new B.dAk(u))}return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dAk.prototype={
$0(){return this.a.d++},
$S:0}
B.dAm.prototype={
$3(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=y.N,f=A.M(g,y.e)
for(x=J.O(e),w=y.B;x.k();){v=x.gu()
u=v.c
t=f.h(0,u)
if(t==null){t=A.b([],w)
f.n(0,u,t)
u=t}else u=t
J.d3(u,v)}x=y.p
w=A.b([],x)
for(v=new A.an(f,f.$ti.i("an<1,2>")).gL(0),u=y.f,t=y.O,s=this.a,r=y.X;v.k();){q=v.d
q.toString
p=A.b([],x)
if(f.a>1)p.push(new A.H(D.aCm,A.c(A.a("{key} \xb7 {length} ara\xe7",A.k(["key",q.a,"length",J.bE(q.b)],g,r)),h,h,h,h,h,A.x(d).ok.x,h,h,h),h))
for(q=J.O(q.b);q.k();){o=q.gu()
n=o.a
m=A.AF()
l=o.d
m=m.h(0,l)
if(m==null)m=l
m=A.c(m+" \xb7 "+o.e,h,h,h,h,h,A.x(d).ok.w,h,h,h)
l=A.k(["available",A.a("M\xfcsait",h),"busy",A.a("Me\u015fgul",h),"maintenance",A.a("Bak\u0131mda",h),"inactive",A.a("Pasif",h)],g,g)
k=o.f
l=l.h(0,k)
if(l==null)l=k
j=o.y
if(j>=1000){i=C.h.a7(j,1000)===0?0:1
i=A.a("{x} ton",A.k(["x",C.i.ah(j/1000,i)],g,r))
j=i}else j=""+j+" kg"
j=A.b([new B.iR(l,h,k==="available",h),new B.iR(j,D.Rx,!1,h)],x)
l=o.z
if(l!=null)j.push(new B.iR(C.i.ah(l,0)+" m\xb3",h,!1,h))
l=o.r
if(l!=null){k=B.eiy().h(0,l)
j.push(new B.iR(k==null?l:k,h,!1,h))}l=o.ax
k=o.at
i=o.ay
j.push(new B.iR(A.a("Bo\u015falaca\u011f\u0131 yer: {availableCity} ({availableCountry}), {x}",A.k(["availableCity",l,"availableCountry",k,"x",C.b.N(C.h.m(A.af(i)),2,"0")+"."+C.b.N(C.h.m(A.aa(i)),2,"0")+"."+A.ab(i)],g,r)),C.fg,!1,h))
l=o.ch
k=l!=null
if(k){i=o.CW
j.push(new B.iR(A.a("D\xf6n\xfc\u015f: {x} ({homeCountry})",A.k(["x",i==null?"":i,"homeCountry",l],g,r)),C.Fo,!1,h))}l=o.as
if(l.length!==0)j.push(new B.iR(A.a("\xdclkeler: {x}",A.k(["x",C.c.I(l,", ")],g,r)),h,!1,h))
l=o.cx
if(l>0)j.push(new B.iR(A.a("{activeShipments} etkin ta\u015f\u0131ma",A.k(["activeShipments",l],g,r)),h,!1,h))
l=d.D(u)
l=l==null?h:l.f
l=(l==null?$.b8():l).e
l===$&&A.d()
l=A.b([A.er(A.c(A.i(l,"logistics.banaUygunYukler",h),h,h,h,h,h,h,h,h,h),new A.e("vehicle-loads-"+n,t),new B.dAh(s,d,o))],x)
if(k){k=d.D(u)
k=k==null?h:k.f
k=(k==null?$.b8():k).e
k===$&&A.d()
l.push(A.cA(!1,A.c(A.i(k,"logistics.donusYukleri",h),h,h,h,h,h,h,h,h,h),h,h,h,h,h,h,h,new B.dAi(s,d,o),h,h))}k=d.D(u)
k=k==null?h:k.f
k=(k==null?$.b8():k).e
k===$&&A.d()
l.push(A.a0(A.c(A.i(k,"logistics.duzenle",h),h,h,h,h,h,h,h,h,h),h,h,h,new B.dAj(d,o,a0),h,h))
p.push(new B.uZ(A.y(A.b([m,C.a1,new A.dp(C.x,6,6,C.z,j,h),C.p,new A.dp(C.x,8,8,C.z,l,h)],x),C.n,h,C.d,C.e,0,C.f),new A.e("vehicle-"+n,t),h))}C.c.v(w,p)}return A.y(w,C.B,h,C.d,C.e,0,C.f)},
$S:1768}
B.dAh.prototype={
$0(){return B.e1r(this.b,this.c,!1,this.a.a.c)},
$S:0}
B.dAi.prototype={
$0(){return B.e1r(this.b,this.c,!0,this.a.a.c)},
$S:0}
B.dAj.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.egw(v.a,v.b),$async$$0)
case 2:if(e===!0)v.c.$0()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dAg.prototype={
$0(){return this.a.d.$1(D.yy)},
$S:0}
B.dAf.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.b([],y.B)
for(x=J.O(e);x.k();){w=x.gu()
if(w.ch!=null)j.push(w)}if(j.length===0){j=A.j(d).e
j===$&&A.d()
j=A.i(j,"logistics.araclarinizdaDonmekIstedigimYer",k)
x=A.j(d).e
x===$&&A.d()
return new A.br(C.R,j,A.a0(A.c(A.i(x,"logistics.araclarim",k),k,k,k,k,k,k,k,k,k),k,k,k,new B.dAd(this.a),k,k),k)}x=y.p
w=A.b([],x)
for(v=j.length,u=y.N,t=y.X,s=y.O,r=this.a,q=y.f,p=0;p<j.length;j.length===v||(0,A.v)(j),++p){o=j[p]
n=o.d
m=A.AF().h(0,n)
n=m==null?n:m
n=A.c(n+" \xb7 "+o.e,k,k,k,k,k,A.x(d).ok.w,k,k,k)
m=o.CW
if(m==null)m=""
l=o.ay
l=A.c(A.a("{availableCity} ({availableCountry}) \u2192 {x} ({homeCountry}), {x2} itibar\u0131yla",A.k(["availableCity",o.ax,"availableCountry",o.at,"x",m,"homeCountry",o.ch,"x2",C.b.N(C.h.m(A.af(l)),2,"0")+"."+C.b.N(C.h.m(A.aa(l)),2,"0")+"."+A.ab(l)],u,t)),k,k,k,k,k,k,k,k,k)
m=d.D(q)
m=m==null?k:m.f
m=(m==null?$.b8():m).e
m===$&&A.d()
w.push(new B.uZ(A.y(A.b([n,l,C.p,A.er(A.c(A.i(m,"logistics.donusYukleriniGoster",k),k,k,k,k,k,k,k,k,k),new A.e("return-loads-"+o.a,s),new B.dAe(r,d,o))],x),C.n,k,C.d,C.e,0,C.f),k,k))}return A.y(w,C.w,k,C.d,C.e,0,C.f)},
$S:1769}
B.dAd.prototype={
$0(){return this.a.d.$1(D.yy)},
$S:0}
B.dAe.prototype={
$0(){return B.e1r(this.b,this.c,!0,this.a.e)},
$S:0}
B.dJA.prototype={
$1(d){var x=this,w=null,v=x.a,u=x.b,t=u?A.a("D\xf6n\xfc\u015f y\xfckleri",w):A.a("Bana uygun y\xfckler",w),s=x.c,r=A.a("{title}. Her y\xfckte sa\u011flanan \xf6l\xe7\xfctler g\xf6sterilir.",A.k(["title",s.giJ()],y.N,y.X)),q=u?A.a("\u015eu anda d\xf6n\xfc\u015f rotan\u0131zda uygun a\xe7\u0131k y\xfck yok.",w):A.a("\u015eu anda bu araca uygun a\xe7\u0131k y\xfck yok.",w)
return A.a9b(A.bA(A.b([new B.p9(t,r,!1,w),new B.lO(new B.dJy(v,s,u),new B.dJz(x.d),new A.br(C.R,q,w,w),w,w,y.a)],y.p),w,w,w,w,w,!0),v)},
$S:166}
B.dJy.prototype={
$0(){return this.a.aUs(this.b.a,this.c)},
$S:270}
B.dJz.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=null,m=y.p,l=A.b([],m)
for(x=J.O(e),w=this.a,v=y.f,u=y.O;x.k();){t=x.gu()
s=t.a
r=A.b([],m)
for(q=t.fx,p=q.length,o=0;o<q.length;q.length===p||(0,A.v)(q),++o)r.push(new B.iR(q[o],C.eb,!1,n))
q=d.D(v)
q=q==null?n:q.f
q=(q==null?$.b8():q).e
q===$&&A.d()
l.push(new B.uZ(A.y(A.b([new B.a0g(t,!1,n),C.p,new A.dp(C.x,6,6,C.z,r,n),C.p,A.rc(I.ot,n,A.c(A.i(q,"logistics.teklifVer",n),n,n,n,n,n,n,n,n,n),new B.dJx(d,t,w))],m),C.n,n,C.d,C.e,0,C.f),new A.e("vload-"+s,u),n))}return A.y(l,C.w,n,C.d,C.e,0,C.f)},
$S:578}
B.dJx.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(B.ekj(u,v.b),$async$$0)
case 2:if(e===!0&&u.e!=null){A.S(u,!1).d2()
v.c.$0()}return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dJB.prototype={
$1(d){return A.a9b(new B.asd(this.b,null),this.a)},
$S:166}
B.dzS.prototype={
$0(){var x=this.a
x.dx=!0
x.dy=null},
$S:0}
B.dzT.prototype={
$0(){var x=this.a
x.dx=!1
x.dy=this.b},
$S:0}
B.dA1.prototype={
$1(d){return this.a.db=d},
$S:4}
B.dA2.prototype={
$1(d){var x=this.a
return x.j(new B.dA0(x,d))},
$S:4}
B.dA0.prototype={
$0(){var x=this.b
x.toString
return this.a.f=x},
$S:0}
B.dA3.prototype={
$1(d){var x=this.a
return x.j(new B.dA_(x,d))},
$S:4}
B.dA_.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dA5.prototype={
$1(d){return C.b.t(d==null?"":d).length<2?A.a("Plaka girin",null):null},
$S:38}
B.dA6.prototype={
$1(d){var x=A.b3(C.b.t(d==null?"":d),null)
return x==null||x<100||x>6e4?"100\u201360.000":null},
$S:38}
B.dA7.prototype={
$1(d){var x=this.a
return x.j(new B.dzZ(x,d))},
$S:4}
B.dzZ.prototype={
$0(){var x=this.b
x.toString
return this.a.cy=x},
$S:0}
B.dA8.prototype={
$1(d){var x=this.a
return x.j(new B.dzY(x,d))},
$S:4}
B.dzY.prototype={
$0(){var x=this.b
if(x==null)x="TR"
return this.a.as=x},
$S:0}
B.dA9.prototype={
$1(d){return C.b.t(d==null?"":d).length<2?A.a("\u015eehir girin",null):null},
$S:38}
B.dAa.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=new A.aC(Date.now(),0,!1).aw(-864e8)
t=new A.aC(Date.now(),0,!1).aw(31536e9)
s=v.a
r=s.ga_W().eu(new A.aC(Date.now(),0,!1))?new A.aC(Date.now(),0,!1):s.ga_W()
x=2
return A.h(A.hZ(v.b,u,null,r,t),$async$$0)
case 2:q=e
if(q!=null)s.j(new B.dzX(s,q))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.dzX.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.dAb.prototype={
$1(d){var x=this.a
return x.j(new B.dzW(x,d))},
$S:4}
B.dzW.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.dAc.prototype={
$1(d){var x=this.a
return x.j(new B.dzV(x,d,this.b))},
$S:2}
B.dzV.prototype={
$0(){var x=this.a,w=this.c
return this.b?x.ga_4().K(0,w):x.ga_4().T(0,w)},
$S:0}
B.dA4.prototype={
$1(d){var x=this.a
return x.j(new B.dzU(x,d,this.b))},
$S:2}
B.dzU.prototype={
$0(){var x=this.a,w=this.c.a
return this.b?x.gZH().K(0,w):x.gZH().T(0,w)},
$S:0}
B.dkr.prototype={
$3(d,e,f){var x,w=A.b([],y.p)
for(x=J.O(e);x.k();)w.push(new B.b_P(x.gu(),f,null))
return A.y(w,C.w,null,C.d,C.e,0,C.f)},
$S:1770}
B.dkn.prototype={
$1(d){return new B.QH(this.a,null)},
$S:z+9}
B.dko.prototype={
$0(){return this.a.vk(this.b,this.c)},
$S:0}
B.dkp.prototype={
$0(){return this.a.vk(this.b,this.c)},
$S:0}
B.dkq.prototype={
$0(){return B.eHt(this.a,this.b)},
$S:0}
B.dGZ.prototype={
$1(d){var x=null,w=this.a,v=A.a("Ta\u015f\u0131ma ge\xe7mi\u015fi",x),u=this.b,t=A.j(this.c).e
t===$&&A.d()
return A.a9b(A.bA(A.b([new B.p9(v,u.d,!1,x),new B.lO(new B.dGX(w,u),new B.dGY(),new A.br(C.R,A.i(t,"logistics.kayitYok",x),x,x),x,x,y.o)],y.p),x,x,x,x,x,!0),w)},
$S:166}
B.dGX.prototype={
$0(){return this.a.auc(this.b.a)},
$S:1771}
B.dGY.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=A.b([],y.p)
for(x=J.O(e);x.k();){w=x.gu()
v=B.av6()
u=w.b
v=v.h(0,u)
v=A.c(v==null?u:v,o,o,o,o,o,o,o,o,o)
u=w.e
t=u.ar()
s=C.b.N(C.h.m(A.af(t)),2,"0")
r=C.b.N(C.h.m(A.aa(t)),2,"0")
q=C.b.N(C.h.m(A.bO(u.ar())),2,"0")
u=C.b.N(C.h.m(A.cu(u.ar())),2,"0")
p=w.d?" \xb7 siz":A.a(" \xb7 kar\u015f\u0131 taraf",o)
w=w.c
w=w==null?"":"\n"+w
n.push(A.aM(!1,C.A,o,o,!0,o,o,o,!0,o,o,C.rs,o,o,o,o,o,!1,o,o,o,o,o,A.c(s+"."+r+"."+A.ab(t)+" "+q+":"+u+p+w,o,o,o,o,o,o,o,o,o),o,v,o,o,o))}return A.y(n,C.w,o,C.d,C.e,0,C.f)},
$S:1772}
B.c2O.prototype={
$1(d){var x=this.a
return x.j(new B.c2N(x,d))},
$S:4}
B.c2N.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.c2P.prototype={
$0(){A.S(this.a,!1).U(null)
return null},
$S:0}
B.c2Q.prototype={
$0(){var x=this.a,w=x.d
w.toString
x=C.b.t(x.e.a.a)
A.S(this.b,!1).U(new A.B(w,x))
return null},
$S:0};(function installTearOffs(){var x=a._instance_1u,w=a.installInstanceTearOff,v=a._instance_0u
var u
x(u=B.alZ.prototype,"gboj","aBY",0)
w(u,"gaE8",0,0,null,["$1","$0"],["H7","bwC"],1,0,0)
v(B.a0Y.prototype,"gaE9","aEa",4)
x(B.anJ.prototype,"gbEM","bEN",7)
v(B.ase.prototype,"gbwE","a17",8)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.dc,[B.dEG,B.bnQ,B.cLt,B.cLz,B.cY4,B.cY2,B.dde,B.ddf,B.dgP,B.dgF,B.dgG,B.dgH,B.dgI,B.dUO,B.cUi,B.cUa,B.cU7,B.cU8,B.cUb,B.cUc,B.cUd,B.cUe,B.d1C,B.d1Z,B.d20,B.d1P,B.d1Q,B.d22,B.d1U,B.d1V,B.d1W,B.d1X,B.d1Y,B.d24,B.d1R,B.d1S,B.d1T,B.cQE,B.dFW,B.dI3,B.dI2,B.dI8,B.dI7,B.cQJ,B.dAm,B.dAf,B.dJA,B.dJz,B.dJB,B.dA1,B.dA2,B.dA3,B.dA5,B.dA6,B.dA7,B.dA8,B.dA9,B.dAb,B.dAc,B.dA4,B.dkr,B.dkn,B.dGZ,B.dGY,B.c2O])
w(A.dF,[B.dEF,B.cLs,B.cLr,B.cLu,B.cLv,B.cLw,B.cLx,B.cLy,B.d8X,B.cY3,B.cY1,B.dkV,B.cXi,B.dgx,B.dgy,B.dgE,B.dgD,B.dgC,B.dgB,B.dgJ,B.dgA,B.dgK,B.dgL,B.dgz,B.dgM,B.dgN,B.cUh,B.cU_,B.cU0,B.cU4,B.cU6,B.cU9,B.cU5,B.cU3,B.cU2,B.cU1,B.cUf,B.cUg,B.d1A,B.d1B,B.d2_,B.d21,B.d1L,B.d1K,B.d23,B.d1J,B.d1I,B.d25,B.d1M,B.d1H,B.d1N,B.d1G,B.d1O,B.d1F,B.d1E,B.d1D,B.cQF,B.cQA,B.cQB,B.cQC,B.cQD,B.dFT,B.dFU,B.dI1,B.dI6,B.dI4,B.dI5,B.cQG,B.cQH,B.cQI,B.dAl,B.dAk,B.dAh,B.dAi,B.dAj,B.dAg,B.dAd,B.dAe,B.dJy,B.dJx,B.dzS,B.dzT,B.dA0,B.dA_,B.dzZ,B.dzY,B.dAa,B.dzX,B.dzW,B.dzV,B.dzU,B.dko,B.dkp,B.dkq,B.dGX,B.c2N,B.c2P,B.c2Q])
w(A.iP,[B.nP,B.pX])
w(A.E,[B.Ce,B.lO,B.RV,B.apO,B.RQ,B.anI,B.asf,B.asd,B.QH])
w(A.G,[B.alZ,B.atO,B.aW2,B.b_7,B.aVx,B.anJ,B.b2W,B.ase,B.aOb])
v(B.a0Y,B.atO)
w(A.ex,[B.d8Y,B.cXn,B.dgO])
w(A.N,[B.uZ,B.p9,B.iR,B.Ef,B.a0g,B.b_X,B.Ed,B.aZJ,B.aVP,B.aV8,B.aV9,B.b2V,B.b_Q,B.b_P])
v(B.bnv,A.R)
x(B.atO,A.fI)})()
A.da(b.typeUniverse,JSON.parse('{"lO":{"E":[],"r":[]},"RV":{"E":[],"r":[]},"apO":{"E":[],"r":[]},"RQ":{"E":[],"r":[]},"anI":{"E":[],"r":[]},"asf":{"E":[],"r":[]},"asd":{"E":[],"r":[]},"QH":{"E":[],"r":[]},"Ce":{"E":[],"r":[]},"alZ":{"G":["Ce"]},"a0Y":{"G":["lO<1>"]},"uZ":{"N":[],"r":[]},"p9":{"N":[],"r":[]},"iR":{"N":[],"r":[]},"aW2":{"G":["RV"]},"Ef":{"N":[],"r":[]},"a0g":{"N":[],"r":[]},"b_X":{"N":[],"r":[]},"Ed":{"N":[],"r":[]},"aZJ":{"N":[],"r":[]},"aVP":{"N":[],"r":[]},"b_7":{"G":["apO"]},"aVx":{"G":["RQ"]},"anJ":{"G":["anI"]},"aV8":{"N":[],"r":[]},"aV9":{"N":[],"r":[]},"b2W":{"G":["asf"]},"b2V":{"N":[],"r":[]},"ase":{"G":["asd"]},"b_Q":{"N":[],"r":[]},"b_P":{"N":[],"r":[]},"aOb":{"G":["QH"]}}'))
A.a1w(b.typeUniverse,JSON.parse('{"atO":1}'))
var y=(function rtii(){var x=A.V
return{f:x("iD"),m:x("vC"),W:x("cZ<pX>"),n:x("cZ<l>"),M:x("ah<l,u<l>>"),r:x("ay<l>"),d:x("ay<l?>"),c:x("z<cZ<pX>>"),i:x("z<cZ<l>>"),A:x("z<vL>"),I:x("z<ay<l>>"),t:x("z<ay<D>>"),u:x("z<ay<l?>>"),C:x("z<lr<w3>>"),D:x("z<me>"),v:x("z<nP>"),b:x("z<+(nP,l,l)>"),s:x("z<l>"),V:x("z<x_>"),B:x("z<mx>"),p:x("z<r>"),w:x("c2<w3>"),e:x("u<mx>"),K:x("pV"),E:x("pX"),l:x("hw"),P:x("bS"),Y:x("+(l,l)"),N:x("l"),O:x("e<l>"),U:x("lO<tK>"),R:x("lO<u0>"),a:x("lO<pV>"),x:x("lO<uA>"),o:x("lO<uB>"),L:x("lO<mx>"),y:x("C"),z:x("@"),S:x("D"),X:x("R?"),T:x("l?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aCm=new A.aB(0,4,0,8)
D.Rx=new A.W(984667,"MaterialIcons",!1)
D.aHl=new A.W(61349,"MaterialIcons",!1)
D.aKw=new A.aI(D.aHl,null,null,null,null)
D.aLj=new A.aI(M.R9,null,null,null,null)
D.aLY=new A.aI(C.xa,null,null,null,null)
D.yx=new B.nP("Genel bak\u0131\u015f",C.r8,0,"overview")
D.a42=new B.nP("Y\xfck ara",C.fS,1,"search")
D.a41=new B.nP("D\xf6n\xfc\u015f y\xfckleri",C.Fo,2,"returnLoads")
D.yy=new B.nP("Ara\xe7lar\u0131m ve filom",C.re,6,"vehicles")
D.t9=new B.nP("G\xf6nderdi\u011fim teklifler",C.fP,5,"myOffers")
D.my=new B.nP("Ta\u015f\u0131malar\u0131m",C.xa,7,"shipments")
D.aU1=x([D.yx,D.a42,D.a41,D.yy,D.t9,D.my],y.v)
D.GY=new B.nP("Y\xfck yay\u0131nla",C.Qr,3,"post")
D.GZ=new B.nP("Y\xfcklerim",C.EX,4,"myLoads")
D.b17=x([D.yx,D.GY,D.GZ,D.my],y.v)
D.Wt=x(["TRY","EUR","USD","GBP"],y.s)
D.b3f=x(["Nakliye sigortas\u0131","Y\xfckleme","Bo\u015faltma","G\xfcmr\xfck i\u015flemleri takibi","Spanzet/ba\u011flama"],y.s)
D.b7e=x(["cancelled"],y.s)
D.b8U=x([],A.V("z<pV>"))
D.XE=x([],y.B)
D.yw=new B.pX("Y\xfck sahibiyim",0,"shipper")
D.a40=new B.pX("Ta\u015f\u0131y\u0131c\u0131y\u0131m",1,"carrier")
D.Zc=x([D.yw,D.a40],A.V("z<pX>"))
D.bs4={planned:0,vehicle_assigned:1,loading:2,picked_up:3,in_transit:4,delayed:5}
D.bhE=x(["vehicle_assigned"],y.s)
D.bbp=x(["in_transit","delayed","failed"],y.s)
D.b7I=x(["delivered","delayed","failed"],y.s)
D.bbq=x(["in_transit","delivered","failed"],y.s)
D.blm=new A.ah(D.bs4,[D.bhE,H.YM,H.Zd,D.bbp,D.b7I,D.bbq],y.M)
D.br8={delivered:0,disputed:1,confirmed:2}
D.b7k=x(["confirmed","disputed"],y.s)
D.b7j=x(["confirmed"],y.s)
D.boq=new A.ah(D.br8,[D.b7k,D.b7j,H.Gj],y.M)
D.bdd=x(["logistics"],y.s)
D.ax5=new A.UC(D.bdd,null)
D.bxr=new A.H(C.e9,D.ax5,null)
D.bHf=new A.dS("/lojistik",null)
D.buT={logistics_loads:0,logistics_offers:1,logistics_shipments:2}
D.bKD=new A.bo(D.buT,3,A.V("bo<l>"))
D.c2N=new A.e("logistics-myloads-empty",y.O)
D.c3D=new A.e("offer-days",y.O)
D.c3N=new A.e("logistics-post-error",y.O)
D.c5V=new A.e("vehicle-add",y.O)
D.c8k=new A.e("logistics-search",y.O)
D.cej=new A.e("logistics-error",y.O)
D.ceZ=new A.e("post-pickup-from",y.O)
D.cgl=new A.e("logistics-note-save",y.O)
D.chb=new A.e("post-dest-country",y.O)
D.chC=new A.e("vehicle-save",y.O)
D.chH=new A.e("logistics-note",y.O)
D.chI=new A.e("logistics-role",y.O)
D.cju=new A.e("post-dest-city",y.O)
D.coC=new A.e("vehicle-city",y.O)
D.cpJ=new A.e("logistics-confirm",y.O)
D.cuo=new A.e("logistics-post-stepper",y.O)
D.cuZ=new A.e("logistics-sign-in",y.O)
D.cvm=new A.e("vehicle-plate",y.O)
D.czs=new A.e("vehicle-capacity",y.O)
D.cAr=new A.e("post-origin-city",y.O)
D.cAG=new A.e("logistics-page",y.O)
D.cBf=new A.e("logistics-party",y.O)
D.cDM=new A.e("post-weight",y.O)
D.cKo=new B.b_Q(null)})()};
(a=>{a["bwrbfbTb0A8XzTJziliW4MAJbC8="]=a.current})($__dart_deferred_initializers__);