((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,I,K,L,M,N,B={
a4u(d){var x
if(d==null)return"\u2014"
x=new B.dW2()
return A.f(x.$1(A.ah(d)))+"."+A.f(x.$1(A.ab(d)))+"."+A.ae(d)+" "+A.f(x.$1(A.bY(d)))+":"+A.f(x.$1(A.cx(d)))},
eVf(d){var x
if(d==null)return""
x=C.h.aE(new A.aw(Date.now(),0,!1).c_(d).a,1e6)
if(x<60)return A.a("{s} sn \xf6nce",A.j(["s",x],y.N,y.X))
if(x<3600)return A.a("{x} dk \xf6nce",A.j(["x",C.h.aE(x,60)],y.N,y.X))
return A.a("{x} sa \xf6nce",A.j(["x",C.h.aE(x,3600)],y.N,y.X))},
eeQ(d,e){var x
if(d==null)x="\u2014"
else if(e!=="TRY")x=C.i.ah(d,2)+" "+e
else if(d===C.i.dL(d))x=A.hB(d)
else{x=C.i.ah(d,2)
x=A.at(x,".",",")+" \u20ba"}return x},
exw(d){var x,w,v=null,u="weight_kg",t=d.ax,s=new B.e2C(t),r=new B.e2B(s,t),q=y.s,p=A.b([],q)
if(d.b==="courier"){x=B.eym().h(0,t.h(0,"package_type"))
if(x!=null)p.push(x)}else{x=B.exX().h(0,t.h(0,"move_type"))
if(x!=null)p.push(x)}x=d.as
w=d.at
if(x!=null){q=A.b([B.a4u(x)],q)
if(w!=null)q.push(w)
p.push(C.c.D(q," \xb7 "))}else if(w!=null)p.push(w)
q=s.$1("rooms")
if(q!=null)p.push(q)
q=s.$1("item")
if(q!=null)p.push(q)
q=s.$1("storage_duration")
if(q!=null)p.push(q)
q=s.$1("size")
if(q!=null)p.push(q)
if(s.$1(u)!=null)p.push(A.f(s.$1(u))+" kg")
q=r.$3(A.a("Al\u0131m kat\u0131",v),"floor_from","elevator_from")
if(q!=null)p.push(q)
r=r.$3(A.a("Teslim kat\u0131",v),"floor_to","elevator_to")
if(r!=null)p.push(r)
r=s.$1("access")
if(r!=null)p.push(r)
if(J.t(t.h(0,"packing"),!0))p.push(A.a("Paketleme gerekli",v))
if(J.t(t.h(0,"assembly"),!0))p.push(A.a("Montaj / demontaj gerekli",v))
if(s.$1("fragile")!=null)p.push(A.a("\xd6zel veya hassas e\u015fya",v)+": "+A.f(s.$1("fragile")))
s=d.ay
if(s!=null)p.push(s)
return p},
G1(d){var x,w
A:{if(d instanceof A.X){x=d.a
w=x
break A}if(d instanceof A.aX){w=A.a("Bu i\u015flem i\xe7in giri\u015f yap\u0131n.",null)
break A}if(d instanceof A.ar){w=A.a("Bu b\xf6l\xfcm hen\xfcz etkin de\u011fil. A\xe7\u0131ld\u0131\u011f\u0131nda kay\u0131tlar\u0131n\u0131z burada g\xf6r\xfcnecek.",null)
break A}w=null
break A}return w},
eR6(d){return new B.Ku(d,null)},
eR7(d,e){return A.Y(d,!1).aQ(A.c1(new B.bTc(e),!1,new A.dK("/nakliye-kurye/"+e.c,null),y.H))},
eR4(){return new B.Kt(null)},
eR5(d){return A.Y(d,!1).aQ(A.c1(new B.bTa(),!1,D.bzR,y.H))},
a4k(d,e){var x=0,w=A.q(y.u),v,u,t,s,r,q
var $async$a4k=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:x=3
return A.h(d,$async$a4k)
case 3:q=g
A:{if(q instanceof A.G){u=q.a
t=e!=null}else{u=null
t=!1}if(t){t=A.b([],y.w)
for(s=J.N(u);s.k();){r=s.gu()
if(r.b===e)t.push(r)}t=new A.G(t,y.W)
break A}t=q
break A}v=t
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a4k,w)},
eeC(d,e,f,g,h){var x,w=null,v=A.x(d),u=e.a,t=y.O,s=e.b==="courier",r=A.aK(s?C.wK:C.r4,w,w,w,w),q=A.c(e.f+" \u2192 "+e.r,w,w,w,w,w,w,w,w,w),p=e.c,o=E.az0().h(0,p)
o=A.b([o==null?p:o],y.s)
x=!1
if(s)if(!e.fx)s=!(p==="delivered"||p==="failed"||p==="completed"||p==="cancelled")
else s=x
else s=x
if(s)o.push(A.a("Paket hen\xfcz teslim al\u0131nmad\u0131",w))
if(e.p1)o.push(A.a("Canl\u0131 konum a\xe7\u0131k",w))
s=e.CW
if(s!=null)o.push(s)
s=v.ok
o=A.c(C.c.D(o," \xb7 "),w,w,w,w,w,s.Q,w,w,w)
p=f==null
r=A.b([A.aJ(!1,w,w,w,!0,w,w,w,!0,w,w,r,w,w,w,w,h,!1,w,w,w,w,w,o,w,q,w,p?C.bZ:w,w)],y.p)
if(g)r.push(new A.H(C.P4,A.c(C.c.D(B.exw(e),"\n"),new A.e("job-facts-"+u,t),w,w,w,w,s.z,w,w,w),w))
if(!p)r.push(new A.aZ(C.dK,w,w,new A.H(D.azU,f,w),w))
return A.aR(A.y(r,C.z,w,C.d,C.e,0,C.f),w,w,w,new A.e("job-"+u,t),C.aE,w)},
bmW(d,e,f){var x=y.H
return A.uq(d,A.c1(new B.bmY(e,f),!1,null,x),x)},
dQc:function dQc(d){this.a=d},
dQi:function dQi(d){this.a=d},
dQs:function dQs(d){this.a=d},
dQy:function dQy(d){this.a=d},
dQH:function dQH(d){this.a=d},
dQb:function dQb(d){this.a=d},
dQh:function dQh(d){this.a=d},
dQr:function dQr(d){this.a=d},
dQx:function dQx(d){this.a=d},
dQG:function dQG(d){this.a=d},
dW2:function dW2(){},
e2C:function e2C(d){this.a=d},
e2B:function e2B(d,e){this.a=d
this.b=e},
Ku:function Ku(d,e){this.c=d
this.a=e},
bTc:function bTc(d){this.a=d},
Kt:function Kt(d){this.a=d},
bTa:function bTa(){},
FL:function FL(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.$ti=i},
dip:function dip(d){this.a=d},
dio:function dio(d,e){this.a=d
this.b=e},
aPC:function aPC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
SF:function SF(d,e){this.c=d
this.a=e},
aP6:function aP6(d,e,f){var _=this
_.d=null
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cqr:function cqr(d){this.a=d},
cqu:function cqu(d,e){this.a=d
this.b=e},
cqt:function cqt(d){this.a=d},
cqv:function cqv(d){this.a=d},
cqs:function cqs(d,e,f){this.a=d
this.b=e
this.c=f},
I9:function I9(d,e,f){this.c=d
this.d=e
this.a=f},
aoz:function aoz(d){var _=this
_.d=d
_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.at=null
_.ax=!1
_.ay=null
_.ch=$
_.c=_.a=null},
cOG:function cOG(d){this.a=d},
cOo:function cOo(d,e){this.a=d
this.b=e},
cOh:function cOh(d){this.a=d},
cOi:function cOi(d){this.a=d},
cOj:function cOj(d){this.a=d},
cOk:function cOk(d,e){this.a=d
this.b=e},
cOn:function cOn(d,e,f){this.a=d
this.b=e
this.c=f},
cOm:function cOm(d,e){this.a=d
this.b=e},
cOl:function cOl(d,e,f){this.a=d
this.b=e
this.c=f},
cOe:function cOe(d,e,f){this.a=d
this.b=e
this.c=f},
cOD:function cOD(d){this.a=d},
cOA:function cOA(d){this.a=d},
cOs:function cOs(d,e){this.a=d
this.b=e},
cOB:function cOB(d){this.a=d},
cOr:function cOr(d,e){this.a=d
this.b=e},
cOC:function cOC(d,e){this.a=d
this.b=e},
cOq:function cOq(d,e){this.a=d
this.b=e},
Ou:function Ou(d,e,f){this.c=d
this.d=e
this.a=f},
bmY:function bmY(d,e){this.a=d
this.b=e},
aoy:function aoy(d,e,f){var _=this
_.w=_.r=_.f=_.e=_.d=null
_.x=!1
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cNV:function cNV(d,e,f){this.a=d
this.b=e
this.c=f},
cNZ:function cNZ(d){this.a=d},
cO_:function cO_(d,e){this.a=d
this.b=e},
cO0:function cO0(d,e){this.a=d
this.b=e},
cNf:function cNf(d){this.a=d},
cNg:function cNg(d){this.a=d},
cNT:function cNT(d){this.a=d},
cNU:function cNU(d){this.a=d},
cO1:function cO1(d,e){this.a=d
this.b=e},
cNs:function cNs(d,e,f){this.a=d
this.b=e
this.c=f},
cNr:function cNr(d,e,f){this.a=d
this.b=e
this.c=f},
cNn:function cNn(d,e){this.a=d
this.b=e},
cNm:function cNm(d,e){this.a=d
this.b=e},
cNo:function cNo(d,e){this.a=d
this.b=e},
cNl:function cNl(d,e){this.a=d
this.b=e},
cNp:function cNp(d){this.a=d},
cNq:function cNq(d){this.a=d},
cNt:function cNt(d,e,f){this.a=d
this.b=e
this.c=f},
cNG:function cNG(d,e){this.a=d
this.b=e},
cNF:function cNF(d,e){this.a=d
this.b=e},
cNH:function cNH(d,e){this.a=d
this.b=e},
cNE:function cNE(d,e,f){this.a=d
this.b=e
this.c=f},
cNI:function cNI(d,e){this.a=d
this.b=e},
cNL:function cNL(d,e){this.a=d
this.b=e},
cND:function cND(d,e){this.a=d
this.b=e},
cNM:function cNM(d,e){this.a=d
this.b=e},
cNN:function cNN(d,e,f){this.a=d
this.b=e
this.c=f},
cNC:function cNC(d,e,f){this.a=d
this.b=e
this.c=f},
cNO:function cNO(d,e){this.a=d
this.b=e},
cNP:function cNP(d,e){this.a=d
this.b=e},
cNB:function cNB(d,e,f){this.a=d
this.b=e
this.c=f},
cNQ:function cNQ(d,e){this.a=d
this.b=e},
cNA:function cNA(d,e,f){this.a=d
this.b=e
this.c=f},
cNR:function cNR(d,e,f){this.a=d
this.b=e
this.c=f},
cNz:function cNz(d){this.a=d},
cNS:function cNS(d,e){this.a=d
this.b=e},
cNy:function cNy(d,e,f){this.a=d
this.b=e
this.c=f},
cNJ:function cNJ(){},
cNK:function cNK(d,e,f){this.a=d
this.b=e
this.c=f},
cNw:function cNw(d,e){this.a=d
this.b=e},
cNv:function cNv(d,e){this.a=d
this.b=e},
cNx:function cNx(d,e){this.a=d
this.b=e},
cNu:function cNu(d,e){this.a=d
this.b=e},
aF3:function aF3(d,e){this.c=d
this.a=e},
avh:function avh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dJm:function dJm(d){this.a=d},
al0:function al0(d){this.a=d},
al1:function al1(d,e,f,g,h){var _=this
_.f=_.e=_.d=null
_.r=d
_.w=e
_.x=null
_.aF$=f
_.aX$=g
_.aH$=h
_.c=_.a=null},
cfP:function cfP(d){this.a=d},
cfH:function cfH(d){this.a=d},
cfI:function cfI(d,e){this.a=d
this.b=e},
cfN:function cfN(d){this.a=d},
cfM:function cfM(d){this.a=d},
cfK:function cfK(d,e){this.a=d
this.b=e},
cfO:function cfO(d){this.a=d},
cfL:function cfL(d,e,f){this.a=d
this.b=e
this.c=f},
cfJ:function cfJ(d,e){this.a=d
this.b=e},
a1r:function a1r(d,e){this.c=d
this.a=e},
akz:function akz(d,e,f){var _=this
_.e=_.d=null
_.f=$
_.r=null
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cch:function cch(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ccf:function ccf(d){this.a=d},
ccg:function ccg(d){this.a=d},
ccq:function ccq(d){this.a=d},
ccm:function ccm(){},
ccn:function ccn(d){this.a=d},
ccl:function ccl(d,e){this.a=d
this.b=e},
cco:function cco(d){this.a=d},
cck:function cck(d,e){this.a=d
this.b=e},
ccp:function ccp(d){this.a=d},
ccj:function ccj(d,e,f){this.a=d
this.b=e
this.c=f},
cci:function cci(d,e){this.a=d
this.b=e},
aUu:function aUu(d,e){this.c=d
this.a=e},
d2X:function d2X(){},
d2V:function d2V(){},
d2W:function d2W(){},
a1N:function a1N(d,e){this.c=d
this.a=e},
aQ9:function aQ9(d,e,f){var _=this
_.d=!0
_.e=null
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cvj:function cvj(d){this.a=d},
cvm:function cvm(d){this.a=d},
cvl:function cvl(d){this.a=d},
cvk:function cvk(d,e,f){this.a=d
this.b=e
this.c=f},
awl:function awl(){},
awq:function awq(){},
awF:function awF(){},
awO:function awO(){},
ax2:function ax2(){},
exX(){var x=null,w=y.N
return A.j(["evden_eve",A.a("Evden eve",x),"ofis",A.a("Ofis ta\u015f\u0131ma",x),"parca_esya",A.a("Par\xe7a e\u015fya",x),"tek_parca",A.a("Tek par\xe7a ta\u015f\u0131ma",x),"depolama",A.a("Depolama",x)],w,w)},
eym(){var x=null,w=y.N
return A.j(["evrak",A.a("Evrak",x),"kucuk_paket",A.a("K\xfc\xe7\xfck paket",x),"orta_paket",A.a("Orta paket",x),"buyuk_paket",A.a("B\xfcy\xfck paket",x),"yiyecek",A.a("Yiyecek",x),"diger",A.a("Di\u011fer",x)],w,w)},
ew5(){var x=null,w=y.N
return A.j(["created",A.a("G\xf6nderi olu\u015fturuldu",x),"accepted",A.a("Kargoya verildi",x),"in_transit",A.a("Yolda",x),"at_branch",A.a("\u015eubede",x),"out_for_delivery",A.a("Da\u011f\u0131t\u0131mda",x),"delivered",A.a("Teslim edildi",x),"delivery_failed",A.a("Teslim edilemedi",x),"returned",A.a("\u0130ade",x),"other",A.a("Di\u011fer",x)],w,w)},
f0K(d){var x,w=d.c
if(w==="issue"){w=A.b([],y.s)
x=d.e
if(x!=null)w.push(x)
return w}if(d.b==="moving"){switch(w){case"agreed":w=D.b6X
break
case"unloaded":w=F.G2
break
default:w=C.k
break}return w}A:{if("at_dropoff"===w||"delivering"===w){w=D.b2U
break A}w=C.k
break A}return w},
f81(d,e,f){var x,w=null
if(f!=="searching")x=f==="planning"&&e==="assigned"
else x=!0
if(x)return A.a("G\xf6revi reddet",w)
A:{if("accepted"===f||"driver_started"===f){x=A.a("G\xf6revi kabul et",w)
break A}if("en_route_pickup"===f){x=A.a("Yola \xe7\u0131kt\u0131m",w)
break A}if("at_pickup"===f){x=A.a("Al\u0131m adresine ula\u015ft\u0131m",w)
break A}if("picked_up"===f){x=A.a("Paketi teslim ald\u0131m",w)
break A}if("en_route_dropoff"===f){x=A.a("Teslimata \xe7\u0131kt\u0131m",w)
break A}if("at_dropoff"===f){x=A.a("Var\u0131\u015f adresine ula\u015ft\u0131m",w)
break A}if("delivering"===f){x=A.a("Teslim ediyorum",w)
break A}if("delivered"===f){x=A.a("Teslim edildi",w)
break A}if("failed"===f){x=A.a("Teslim edilemedi",w)
break A}if("loading"===f){x=A.a("Y\xfcklemeye ba\u015fla",w)
break A}if("loaded"===f){x=A.a("Y\xfckleme tamamland\u0131",w)
break A}if("in_transit"===f){x=A.a("Ta\u015f\u0131maya ba\u015fla",w)
break A}if("unloading"===f){x=A.a("Bo\u015faltmaya ba\u015fla",w)
break A}if("unloaded"===f){x=A.a("Bo\u015faltma tamamland\u0131",w)
break A}if("completed"===f){x=A.a("\u0130\u015fi tamamla",w)
break A}if("planning"===f){x=A.a("Planlamaya al",w)
break A}x=E.az0().h(0,f)
if(x==null)x=f
break A}return x},
ie(d){var x=d.V(y.V)
x=x==null?null:x.f
return x==null?C.arR:x}},D,E,O,P,F,Q
J=c[1]
A=c[0]
C=c[2]
G=c[139]
H=c[146]
I=c[147]
K=c[281]
L=c[191]
M=c[244]
N=c[241]
B=a.updateHolder(c[35],B)
D=c[288]
E=c[74]
O=c[289]
P=c[84]
F=c[245]
Q=c[78]
B.Ku.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.d
A:{x=C.a9h===t
if(x){w="tracking.nakliyem"
break A}if(C.JY===t){w="tracking.kuryeNerede"
break A}if(C.JX===t){w="tracking.kargomNerede"
break A}if(C.JZ===t||C.K0===t){w="tracking.isletmeOperasyonu"
break A}if(C.JW===t||C.K_===t){w="tracking.gorevlerim"
break A}w=u}v=A.l(d).e
v===$&&A.d()
w=A.cD(u,C.ab,u,u,u,u,!1,u,A.c(A.k(v,w,u),u,u,u,u,u,u,u,u,u),56,1200)
B:{if(x||C.JY===t){s.toString
x=new B.SF(s,u)
break B}if(C.JX===t){x=D.aai
break B}if(C.JZ===t||C.K0===t){x=new B.a1r(s,u)
break B}if(C.JW===t||C.K_===t){x=new B.a1N(s,u)
break B}x=u}return new A.c_(w,new A.cR(x,1200,!0,u),u,new A.e("tracking-"+t.c,y.O))}}
B.Kt.prototype={
n(d){var x,w,v,u,t,s,r=null,q=C.h.bU(0,0,4),p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.nakliyeKuryeVeKargo",r),r,r,r,r,r,r,r,r,r)
x=y.O
w=A.l(d).e
w===$&&A.d()
w=A.e7(r,r,new A.e("tab-moving",x),A.k(w,"tracking.nakliyem",r))
v=A.l(d).e
v===$&&A.d()
v=A.e7(r,r,new A.e("tab-courier",x),A.k(v,"tracking.kuryeNerede",r))
u=A.l(d).e
u===$&&A.d()
u=A.e7(r,r,new A.e("tab-cargo",x),A.k(u,"tracking.kargomNerede",r))
t=A.l(d).e
t===$&&A.d()
t=A.e7(r,r,new A.e("tab-business",x),A.k(t,"tracking.isletmeOperasyonu",r))
s=A.l(d).e
s===$&&A.d()
return new H.kp(5,q,new A.c_(A.cD(r,C.ab,r,r,r,new A.j2(A.b([w,v,u,t,A.e7(r,r,new A.e("tab-driver",x),A.k(s,"tracking.gorevlerim",r))],y.p),r,r,r),!1,r,p,56,1200),new A.cR(D.bIk,1200,!0,r),r,D.cvI),r)}}
B.FL.prototype={
n(d){return A.bR(new B.dip(this),this.c,this.$ti.i("U<u<1>>"))}}
B.aPC.prototype={
n(d){var x,w,v=this,u=null,t=v.c,s=t.d==="customer",r=t.k1==null,q=t.k2==null
if(!q)x=A.a("Hasar bildirildi",u)
else if(!r)x=A.a("Teslim iki taraf\xe7a onayland\u0131",u)
else x=s?A.a("E\u015fyan\u0131z eksiksiz ve sa\u011flam geldi mi?",u):A.a("M\xfc\u015fterinin teslim onay\u0131 bekleniyor",u)
w=y.p
x=A.b([A.c(x,u,u,u,u,u,A.x(d).ok.w,u,u,u)],w)
t=t.k3
if(t!=null)x.push(A.c(t,u,u,u,u,u,u,u,u,u))
if(s&&q){t=A.b([],w)
if(r){r=v.d?u:v.e
t.push(A.ax(!1,A.c(A.a("Teslimi onayla",u),u,u,u,u,u,u,u,u,u),C.r,u,u,D.cwq,u,u,u,r,u,u))}r=v.d?u:v.f
t.push(A.cv(!1,A.c(A.a("Hasar bildir",u),u,u,u,u,u,u,u,u,u),u,u,u,D.bZl,u,u,u,r,u,u))
x.push(A.a5(C.x,t,C.y,u,8,8))}return A.aR(new A.H(C.L,A.y(x,C.l,u,C.d,C.e,8,C.f),u),u,u,u,D.c1e,C.B,u)}}
B.SF.prototype={
B(){return new B.aP6(null,null,null)}}
B.aP6.prototype={
T(){var x,w=this
w.bcJ()
if(w.d==null){x=w.c
x.toString
w.d=B.ie(x).auD(w.a.c)}},
Cp(){return this.j(new B.cqr(this))},
n(d){var x,w=this,v=null,u=w.a.c==="courier",t=u&&A.ayK(A.iO(d),"courier",!1),s=w.d,r=u?A.a("Hen\xfcz kurye talebiniz yok.",v):A.a("Hen\xfcz nakliye talebiniz yok.",v)
if(t){x=A.l(d).e
x===$&&A.d()
x=A.c(A.k(x,"tracking.kuryemHazirlaniyor",v),D.cfc,v,v,v,v,v,v,v,v)}else{x=w.a.c
x=new G.Is(A.cu(C.aG,new A.e("new-"+x,y.O),A.c(u?A.a("Yeni kurye talebi",v):A.a("Yeni nakliye / ta\u015f\u0131nma talebi",v),v,v,v,v,v,v,v,v,v),new B.cqu(w,d),v),v)}return new B.FL(s,r,new B.cqv(w),new A.H(C.al,x,v),v,y.T)}}
B.I9.prototype={
B(){return new B.aoz(new A.c6(null,y.o))}}
B.aoz.prototype={
ga5z(){var x,w=this.e
if(w===$){x=this.a.d
x=x==null?null:x.f
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.e=new A.M(x,$.I())}return w},
ga5y(){var x,w=this.f
if(w===$){x=this.a.d
x=x==null?null:x.w
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.f=new A.M(x,$.I())}return w},
ga2u(){var x,w=this.r
if(w===$){x=this.a.d
x=x==null?null:x.r
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.r=new A.M(x,$.I())}return w},
ga2t(){var x,w=this.w
if(w===$){x=this.a.d
x=x==null?null:x.x
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.w=new A.M(x,$.I())}return w},
ga8s(){var x,w=this.x
if(w===$){x=this.a.d
x=x==null?null:x.ay
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.x=new A.M(x,$.I())}return w},
ga5J(){var x,w=this.y
if(w===$){x=this.a.d
x=x==null?null:x.Q
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.y=new A.M(x,$.I())}return w},
ga8Y(){var x,w=this.z
if(w===$){x=this.a.d
x=x==null?null:x.at
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.z=new A.M(x,$.I())}return w},
grC(){var x,w,v=this,u=v.Q
if(u===$){x=A.J(y.N,y.z)
w=v.a.d
w=w==null?null:w.ax
if(w!=null)x.v(0,w)
v.Q!==$&&A.aC()
v.Q=x
u=x}return u},
gKa(){var x,w=this.as
if(w===$){x=this.a.d
w=this.as=x==null?null:x.as}return w},
aPU(){var x,w,v,u,t,s=this,r=[]
for(x=[s.ga5z(),s.ga5y(),s.ga2u(),s.ga2t(),s.ga8s(),s.ga5J(),s.ga8Y()],w=x.length,v=0;v<w;++v)r.push(x[v].a.a)
for(x=s.grC(),x=new A.al(x,A.K(x).i("al<1,2>")).gK(0);x.k();){u=x.d
w=u.b
if(w!=null){t=J.nk(w)
t=!t.A(w,"")&&!t.A(w,!1)}else t=!1
if(t)r.push(u.a+"="+A.f(w))}r.push(s.gKa())
x=s.at
r.push(x==null?null:x.a)
x=s.at
r.push(x==null?null:x.b)
return C.c.D(r,"\x00")},
ac(){var x,w,v=this
v.an()
x=v.a.d
v.at=x==null?null:x.y
x=v.grC()
w=v.a.c==="courier"?"package_type":"move_type"
x.bS(w,new B.cOG(v))
w=v.aPU()
v.ch!==$&&A.cp()
v.ch=w},
q(){var x,w,v,u,t=this
for(x=[t.ga5z(),t.ga5y(),t.ga2u(),t.ga2t(),t.ga8s(),t.ga5J(),t.ga8Y()],w=x.length,v=0;v<w;++v){u=x[v]
u.H$=$.I()
u.E$=0}t.N()},
a8E(){var x=0,w=A.q(y.H),v,u=this,t
var $async$a8E=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.ehf(),$async$a8E)
case 3:t=e
if(u.c==null){x=1
break}u.j(new B.cOo(u,t))
case 1:return A.o(v,w)}})
return A.p($async$a8E,w)},
VB(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$VB=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(!u.d.gak().el()){x=1
break}if(u.a.c!=="courier"&&u.gKa()==null){u.j(new B.cOh(u))
x=1
break}u.j(new B.cOi(u))
t=C.b.t(u.ga5z().a.a)
s=C.b.t(u.ga5y().a.a)
r=u.at
q=r==null
p=q?null:r.a
r=q?null:r.b
q=C.b.t(u.ga2u().a.a)
o=C.b.t(u.ga2t().a.a)
n=u.gKa()
n=n==null?null:n.aW().bd()
m=C.b.t(u.ga8Y().a.a)
l=C.b.t(u.ga8s().a.a)
k=C.b.t(u.ga5J().a.a)
if(k.length===0)k=null
j=A.j(["pickup_area",t,"pickup_address",s,"pickup_lat",p,"pickup_lng",r,"dropoff_area",q,"dropoff_address",o,"scheduled_at",n,"time_window",m,"note",l,"contact_phone",k,"details",u.grC()],y.N,y.z)
k=u.c
k.toString
i=B.ie(k)
t=u.a
s=t.d
x=s==null?3:5
break
case 3:x=6
return A.h(i.aVA(t.c,j),$async$VB)
case 6:x=4
break
case 5:x=7
return A.h(i.b3A(s.a,j),$async$VB)
case 7:case 4:h=e
if(u.c==null){x=1
break}u.j(new B.cOj(u))
if(h instanceof A.G){t=u.c
t.toString
A.Y(t,!1).a1(!0)}else u.j(new B.cOk(u,h))
case 1:return A.o(v,w)}})
return A.p($async$VB,w)},
VC(d,e,f,g,h,i,j){var x=null
return new A.H(C.aE,A.eV(x,!1,d,A.W(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,e,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),x,!1,x,x,x,new A.e(f,y.O),g,x,h,x,!1,x,x,x,x,x,x,C.p,C.q,x,new B.cOn(j,i,e)),x)},
aPV(d,e,f){return this.VC(d,e,f,null,1,2,!0)},
aPW(d,e,f,g,h){return this.VC(d,e,f,null,g,h,!0)},
bXf(d,e,f,g){return this.VC(d,e,f,null,1,2,g)},
bXg(d,e,f,g,h){return this.VC(d,e,f,g,1,2,h)},
bXh(d,e,f,g,h){return this.VC(d,e,f,null,g,2,h)},
a8t(d,e){var x=null
return A.cP(C.B,x,new A.e("job-"+d,y.O),new B.cOm(this,d),x,A.c(e,x,x,x,x,x,x,x,x,x),J.t(this.grC().h(0,d),!0))},
a2A(d,e,f){var x,w=null,v=this.grC().h(0,d)
v=v==null?w:J.ag(v)
x=f?C.a7:w
return new A.H(C.aE,A.eV(w,!1,w,A.W(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,v,w,new A.e("job-"+d,y.O),x,w,1,w,!1,new B.cOe(this,d,f),w,w,w,w,w,C.p,C.q,w,w),w)},
Hg(d,e){return this.a2A(d,e,!1)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n="\u0130l / il\xe7e",m="A\xe7\u0131k adres",l=p.grC(),k=A.a7(l.h(0,"move_type")),j=p.a
if(j.d!=null)j=A.a("Talebi d\xfczenle",o)
else j=j.c==="courier"?A.a("Kurye talebi",o):A.a("Nakliye / ta\u015f\u0131nma talebi",o)
x=Math.max(16,(A.bf(d,C.b6,y.q).w.a.a-720)/2)
w=y.p
v=A.b([],w)
u=y.I
if(p.a.c==="courier"){l=A.a7(l.h(0,"package_type"))
t=A.l(d).e
t===$&&A.d()
t=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(t,"tracking.paketTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(s=B.eym(),s=new A.al(s,A.K(s).i("al<1,2>")).gK(0),r=y.r;s.k();){q=s.d
u.push(new A.au(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.E,o,r))}v.push(A.bH(t,l,!0,u,D.bVg,new B.cOA(p),y.N))}else{l=A.l(d).e
l===$&&A.d()
l=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(l,"tracking.tasimaTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(t=B.exX(),t=new A.al(t,A.K(t).i("al<1,2>")).gK(0),s=y.r;t.k();){q=t.d
u.push(new A.au(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}v.push(A.bH(l,k,!0,u,D.c_8,new B.cOB(p),y.N))}v.push(C.v)
v.push(A.c(A.a("Al\u0131nacak adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aPV(p.ga5z(),A.a(n,o),"job-pickup-area"))
v.push(p.aPW(p.ga5y(),A.a(m,o),"job-pickup-address",2,5))
v.push(new A.aZ(C.E,o,o,A.cB(C.Fq,D.cvl,A.c(p.at==null?A.a("Al\u0131m noktas\u0131 i\xe7in konumumu kullan (iste\u011fe ba\u011fl\u0131)",o):A.a("Al\u0131m konumu eklendi",o),o,o,o,o,o,o,o,o,o),p.gbYQ(),o),o))
v.push(A.c(A.a("Teslim edilecek adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aPV(p.ga2u(),A.a(n,o),"job-dropoff-area"))
v.push(p.aPW(p.ga2t(),A.a(m,o),"job-dropoff-address",2,5))
if(p.a.c==="courier")C.c.v(v,A.b([p.a2A("weight_kg",A.a("Yakla\u015f\u0131k a\u011f\u0131rl\u0131k (kg)",o),!0),p.Hg("size",A.a("Boyut (\xf6r. ayakkab\u0131 kutusu)",o))],w))
else{l=A.b([],w)
if(k==="evden_eve"||k==="ofis")l.push(p.Hg("rooms",A.a("Oda say\u0131s\u0131 / yakla\u015f\u0131k e\u015fya miktar\u0131",o)))
if(k==="tek_parca"||k==="parca_esya")l.push(p.Hg("item",A.a("Ta\u015f\u0131nacak e\u015fya",o)))
if(k==="depolama")l.push(p.Hg("storage_duration",A.a("Depolama s\xfcresi",o)))
l.push(p.a2A("floor_from",A.a("Al\u0131m kat\u0131",o),!0))
l.push(p.a8t("elevator_from",A.a("Al\u0131m adresinde asans\xf6r var",o)))
l.push(p.a2A("floor_to",A.a("Teslim kat\u0131",o),!0))
l.push(p.a8t("elevator_to",A.a("Teslim adresinde asans\xf6r var",o)))
l.push(p.Hg("access",A.a("Bina / ara\xe7 eri\u015fim notu",o)))
l.push(p.a8t("packing",A.a("Paketleme gerekli",o)))
l.push(p.a8t("assembly",A.a("Montaj / demontaj gerekli",o)))
l.push(p.Hg("fragile",A.a("\xd6zel veya hassas e\u015fya",o)))
C.c.v(v,l)}if(p.gKa()==null)l=p.a.c==="courier"?A.a("Al\u0131m zaman\u0131 (iste\u011fe ba\u011fl\u0131)",o):A.a("Ta\u015f\u0131nma tarihi se\xe7in",o)
else l=B.a4u(p.gKa())
v.push(A.aJ(!1,C.B,o,o,!0,o,o,o,!0,o,D.cnO,L.dd,o,o,o,o,new B.cOC(p,d),!1,o,o,o,o,o,o,o,A.c(l,o,o,o,o,o,o,o,o,o),o,o,o))
v.push(p.bXf(p.ga8Y(),A.a("Tercih edilen saat aral\u0131\u011f\u0131 (\xf6r. 09:00-12:00)",o),"job-window",!1))
v.push(p.bXg(p.ga5J(),A.a("\u0130leti\u015fim telefonu (+90\u2026; i\u015fletme yaln\u0131zca anla\u015fmadan sonra g\xf6r\xfcr)",o),"job-phone",C.dG,!1))
v.push(p.bXh(p.ga8s(),A.a("A\xe7\u0131klama",o),"job-note",3,!1))
l=p.ay
if(l!=null)v.push(new A.H(C.aE,A.c(l,D.c4g,o,o,o,o,A.cl(o,o,A.x(d).ax.fy,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o))
l=p.ax?o:p.gbXe()
v.push(A.ax(!1,A.c(p.a.d==null?A.a("Talebi olu\u015ftur",o):A.a("Kaydet",o),o,o,o,o,o,o,o,o,o),C.r,o,o,D.cie,o,o,o,l,o,o))
return Q.em7(o,A.pf(o,A.bt(v,o,o,new A.az(x,16,x,16),o,o,!1,!1),p.d),new B.cOD(p),o,1/0,!1,j)}}
B.Ou.prototype={
B(){return new B.aoy(null,null,null)}}
B.aoy.prototype={
T(){this.bd9()
if(this.d==null)this.lQ()},
q(){var x=this.f
if(x!=null)x.a0()
x=this.r
if(x!=null)x.a0()
this.bda()},
lQ(){return this.bE3()},
bE3(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$lQ=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
x=3
return A.h(B.ie(q).b3g(u.a.c),$async$lQ)
case 3:t=e
if(u.c==null){x=1
break}r.a=null
q=!1
if(t instanceof A.G){s=t.a
if(s.d==="customer")if(s.b==="courier")q=s.c==="searching"&&s.ch==null
else q=D.bF4.l(0,s.c)}x=q?4:5
break
case 4:q=u.c
q.toString
p=r
x=6
return A.h(B.ie(q).qB(u.a.c),$async$lQ)
case 6:p.a=e
case 5:if(u.c==null){x=1
break}u.j(new B.cNV(r,u,t))
u.bXd()
case 1:return A.o(v,w)}})
return A.p($async$lQ,w)},
bXd(){var x,w,v,u,t=this,s=t.d
A:{if(s instanceof A.G){x=s.a
w=x
break A}w=null
break A}v=t.f
if(v!=null)v.a0()
v=w!=null
if(v){u=w.c
u=!(u==="delivered"||u==="failed"||u==="completed"||u==="cancelled")}else u=!1
if(u)t.f=A.cz(C.jc,t.gVz())
u=!1
if(v)if(w.d==="driver")if(w.p1){w=w.c
w=!(w==="delivered"||w==="failed"||w==="completed"||w==="cancelled")}else w=u
else w=u
else w=u
if(w){if(t.r==null){t.Js()
t.r=A.y8(C.ap,new B.cNZ(t))}}else{w=t.r
if(w!=null)w.a0()
t.r=null}},
Js(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Js=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.ehf(),$async$Js)
case 3:p=e
o=u.c
if(o==null){x=1
break}x=p instanceof A.t5?4:6
break
case 4:t=p.a
s=p.b
r=p.c
x=7
return A.h(B.ie(o).b1d(u.a.c,t,s,r),$async$Js)
case 7:q=e
if(u.c==null){x=1
break}u.j(new B.cO_(u,q))
x=5
break
case 6:u.j(new B.cO0(u,p))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Js,w)},
lP(d,e){return this.bft(d,e)},
bft(d,e){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$lP=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:u.j(new B.cNf(u))
x=3
return A.h(d.$0(),$async$lP)
case 3:t=g
if(u.c==null){x=1
break}u.j(new B.cNg(u))
s=u.c
s.toString
if(t instanceof A.G)r=e
else{r=B.G1(t)
if(r==null)r=""}A.ac(s,r)
r=u.r
if(r!=null)r.a0()
u.r=null
x=4
return A.h(u.lQ(),$async$lP)
case 4:case 1:return A.o(v,w)}})
return A.p($async$lP,w)},
apF(d,e,f){var x,w=null,v=this.c
v.toString
x=A.l(v).e
x===$&&A.d()
return A.h9(v,!1,A.k(x,"tracking.onayla",w),!1,D.c7v,w,w,"",e,!1,500,3,w,f,O.a9N,d)},
apE(d,e){return this.apF(d,e,5)},
Kb(d){return this.bq8(d)},
bq8(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Kb=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(u.apF(A.a("Teslim kodu",null),A.a("Al\u0131c\u0131n\u0131n s\xf6yledi\u011fi 6 haneli kod",null),6),$async$Kb)
case 3:n=f
if(n==null||u.c==null){x=1
break}u.j(new B.cNT(u))
t=u.c
t.toString
x=4
return A.h(B.ie(t).aWo(d.a,n),$async$Kb)
case 4:s=f
if(u.c==null){x=1
break}u.j(new B.cNU(u))
t=u.c
t.toString
A:{r=s instanceof A.G
q=null
if(r){q=s.a
p=q
p=p==null}else p=!1
if(p){p=A.a("Paket teslim edildi.",null)
break A}o=null
p=!1
if(r)if(q!=null){o=q==null?A.cg(q):q
p=o>0}if(p){p=A.a("Kod yanl\u0131\u015f. Kalan deneme: {n}",A.j(["n",o],y.N,y.X))
break A}if(r){p=A.a("\xc7ok fazla yanl\u0131\u015f deneme yap\u0131ld\u0131. 15 dakika sonra yeniden deneyin.",null)
break A}p=B.G1(s)
if(p==null)p=""
break A}A.ac(t,p)
x=5
return A.h(u.lQ(),$async$Kb)
case 5:case 1:return A.o(v,w)}})
return A.p($async$Kb,w)},
V2(d){return this.bUv(d)},
bUv(d){var x=0,w=A.q(y.H),v=this,u,t,s,r
var $async$V2=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=v.c
r.toString
u=A.l(r).e
u===$&&A.d()
u=A.k(u,"tracking.konumPaylasimi",null)
t=A.a("Konumunuz yaln\u0131zca bu g\xf6revin m\xfc\u015fterisi ve i\u015fletmeniz taraf\u0131ndan, g\xf6rev s\xfcresince g\xf6r\xfcl\xfcr. G\xf6rev tamamlan\u0131nca ya da iptal edilince payla\u015f\u0131m otomatik durur. Bu ekran a\xe7\u0131kken konum g\xf6nderilir (arka planda g\xf6nderim bu s\xfcr\xfcmde yoktur).",null)
s=v.c
s.toString
s=A.l(s).e
s===$&&A.d()
x=4
return A.h(A.cS(r,null,"share-consent",A.k(s,"tracking.paylasimiBaslat",null),!1,t,u),$async$V2)
case 4:x=f?2:3
break
case 2:x=5
return A.h(v.lP(new B.cO1(v,d),A.a("Konum payla\u015f\u0131m\u0131 ba\u015flad\u0131.",null)),$async$V2)
case 5:case 3:return A.o(null,w)}})
return A.p($async$V2,w)},
GE(d){return this.bjE(d)},
bjE(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$GE=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
q=B.ie(q)
t=u.a.d
if(t==null){t=d.ch
t.toString}x=3
return A.h(q.b2m(t),$async$GE)
case 3:s=f
q=u.c
if(q==null){x=1
break}if(!(s instanceof A.G)){r=B.G1(s)
A.ac(q,r==null?"":r)
x=1
break}q=A.dx(s.a.a)
r.a=q==null?null:q.a
r.b=null
q=u.c
q.toString
x=6
return A.h(A.bA(!0,new B.cNs(r,u,s),q,y.y),$async$GE)
case 6:x=f===!0&&r.a!=null?4:5
break
case 4:x=7
return A.h(u.lP(new B.cNt(r,u,d),A.a("Atama yap\u0131ld\u0131.",null)),$async$GE)
case 7:case 5:case 1:return A.o(v,w)}})
return A.p($async$GE,w)},
n(d){var x,w=null,v=this.d,u=this.a.c,t=A.l(d).e
t===$&&A.d()
t=A.cD(w,C.ab,w,w,w,w,!1,w,A.c(A.k(t,"tracking.isAyrintisi",w),w,w,w,w,w,w,w,w,w),56,1200)
A:{if(v==null){x=C.aL
break A}if(v instanceof A.G){x=this.bXc(d,v.a)
break A}x=B.G1(v)
x=A.bt(A.b([new A.ex(x==null?"":x,C.N,w,w,w)],y.p),w,w,C.L,w,w,!1,!1)
break A}return new A.c_(t,new A.cR(x,1200,!1,w),w,new A.e("job-detail-"+u,y.O))},
bXc(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.x(d),f=a0.d,e=f==="driver"
if(e){x=a0.b==="courier"?D.bcW:D.be4
x=x.h(0,a0.c)
w=x==null?C.k:x}else w=f==="business"?B.f0K(a0):C.k
x=a0.c
v=E.az0().h(0,x)
if(v==null)v=x
u=g.ok
t=y.p
v=A.b([A.c(v,D.bXb,h,h,h,h,u.f,h,h,h)],t)
s=a0.b
r=s==="courier"
if(r)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q)v.push(new A.H(C.bB,A.c(a0.fx?A.a("Paket teslim al\u0131nd\u0131",h):A.a("Paket hen\xfcz teslim al\u0131nmad\u0131",h),D.c51,h,h,h,h,h,h,h,h),h))
v.push(C.o)
v.push(A.c(a0.f+" \u2192 "+a0.r,h,h,h,h,h,h,h,h,h))
q=a0.w
if(q!=null)v.push(A.c(A.a("Al\u0131m: {pickupAddress}",A.j(["pickupAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.x
if(q!=null)v.push(A.c(A.a("Teslim: {dropoffAddress}",A.j(["dropoffAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
for(q=B.exw(a0),p=q.length,o=0;o<q.length;q.length===p||(0,A.v)(q),++o)v.push(A.c(q[o],h,h,h,h,h,h,h,h,h))
q=a0.CW
if(q!=null)v.push(A.c(A.a("\u0130\u015fletme: {businessName}",A.j(["businessName",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dx
if(q!=null||a0.db!=null)v.push(A.c(A.a("Ara\xe7: {x}",A.j(["x",new A.d7(A.b([a0.db,q],y.m),y.v).D(0," \xb7 ")],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dy
if(q!=null)v.push(A.c(A.a("Anla\u015f\u0131lan \xfccret: {x}",A.j(["x",B.eeQ(q,a0.fr)],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.id
if(q!=null)v.push(A.c(A.a("\u0130ptal gerek\xe7esi: {cancelReason}",A.j(["cancelReason",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.k4
if(q!=null){q=A.c(A.a("Teslim kodu: {x}",A.j(["x",q],y.N,y.X)),h,h,h,h,h,u.w,h,h,h)
v.push(A.aR(A.aJ(!1,h,h,h,!0,h,h,h,!0,h,h,N.RO,h,h,h,h,h,!1,h,h,h,h,h,A.c(A.a("Bu kodu yaln\u0131zca paketi teslim alacak ki\u015fiye verin. Kurye bu kodu girmeden paketi teslim edilmi\u015f g\xf6steremez.",h),h,h,h,h,h,h,h,h,h),h,q,h,h,h),h,h,h,D.cm5,h,h))}if(!r&&x==="completed")C.c.v(v,A.b([C.F,new B.aPC(a0,i.x,new B.cNG(i,a0),new B.cNH(i,a0),h)],t))
v.push(C.F)
v.push(new B.aF3(a0,h))
if(e)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q){q=A.b([C.o],t)
p=a0.p1
if(!p&&!D.bFa.l(0,x)){n=A.l(d).e
n===$&&A.d()
n=A.c(A.k(n,"tracking.konumPaylasiminiBaslat",h),h,h,h,h,h,h,h,h,h)
q.push(A.cu(D.aH8,D.cu2,n,i.x?h:new B.cNI(i,a0),h))}if(p){p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.konumPaylasiminiDurdur",h),h,h,h,h,h,h,h,h,h)
q.push(A.bV(D.aI5,D.c5R,p,i.x?h:new B.cNL(i,a0),h))}p=i.w
if(p!=null)q.push(new A.H(C.bB,A.c(p,K.a9L,h,h,h,h,h,h,h,h),h))
C.c.v(v,q)}if(w.length!==0){q=A.b([],t)
for(p=w.length,n=y.O,o=0;o<w.length;w.length===p||(0,A.v)(w),++o){m=w[o]
if(i.x)l=h
else l=r&&m==="delivered"?new B.cNM(i,a0):new B.cNN(i,a0,m)
q.push(A.e0(A.c(B.f81(s,x,m),h,h,h,h,h,h,h,h,h),new A.e("step-"+m,n),l))}C.c.v(v,A.b([C.v,A.a5(C.x,q,C.y,h,8,8)],t))}v.push(C.v)
s=A.b([],t)
q=f==="business"
if(q&&D.bDj.l(0,x)){p=i.x?h:new B.cNO(i,a0)
s.push(A.cv(!1,A.c(a0.cx?A.a("Atamay\u0131 de\u011fi\u015ftir",h):A.a("S\xfcr\xfcc\xfc / kurye ata",h),h,h,h,h,h,h,h,h,h),h,h,h,D.bYW,h,h,h,p,h,h))}if(e||q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")&&x!=="issue"
else e=!1
if(e){e=i.x?h:new B.cNP(i,a0)
p=A.l(d).e
p===$&&A.d()
s.push(A.cv(!1,A.c(A.k(p,"tracking.sorunGecikmeBildir",h),h,h,h,h,h,h,h,h,h),h,h,h,D.cq8,h,h,h,e,h,h))}e=f==="customer"
if(e&&a0.ok){p=i.x?h:new B.cNQ(i,a0)
n=A.l(d).e
n===$&&A.d()
s.push(A.cv(!1,A.c(A.k(n,"tracking.talebiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.csM,h,h,h,p,h,h))}if(e&&a0.ch==null&&D.bCY.l(0,x)){e=A.l(d).e
e===$&&A.d()
s.push(A.cv(!1,A.c(A.k(e,"tracking.talebiDuzenle",h),h,h,h,h,h,h,h,h,h),h,h,h,D.c1o,h,h,h,new B.cNR(i,d,a0),h,h))}if(q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else e=!1
if(e){e=i.x?h:new B.cNS(i,a0)
x=A.l(d).e
x===$&&A.d()
s.push(A.cv(!1,A.c(A.k(x,"tracking.isiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.cjh,h,h,h,e,h,h))}v.push(A.a5(C.x,s,C.y,h,8,8))
k=i.e
if(k instanceof A.G){j=k.a
e=A.l(d).e
e===$&&A.d()
t=A.b([C.F,A.c(A.k(e,"tracking.teklifler",h),h,h,h,h,h,u.w,h,h,h)],t)
e=J.b1(j)
if(e.gab(j)){x=A.l(d).e
x===$&&A.d()
t.push(A.c(A.k(x,"tracking.henuzTeklifYok",h),h,h,h,h,h,h,h,h,h))}if(r&&e.a7(j,new B.cNJ()))t.push(A.c(A.a("\xdccreti kurye i\u015fletmesi belirler; \xf6demeyi do\u011frudan i\u015fletmeye yapars\u0131n\u0131z. Talebi d\xfczenlerseniz bekleyen teklifler ge\xe7ersiz olur.",h),D.bZo,h,h,h,h,h,h,h,h))
t.push(A.bg(j,new B.cNK(i,a0,d),y.t))
C.c.v(v,t)}v.push(C.F)
e=A.l(d).e
e===$&&A.d()
v.push(A.c(A.k(e,"tracking.durumGecmisi",h),h,h,h,h,h,u.w,h,h,h))
for(e=a0.RG,x=A.a3(e).i("cO<1>"),e=new A.cO(e,x),e=new A.aD(e,e.gG(0),x.i("aD<ak.E>")),x=x.i("ak.E");e.k();){u=e.d
if(u==null)u=x.a(u)
t=u.d
if(t==null){t=u.b
s=E.az0().h(0,t)
t=s==null?t:s}t=A.c(t,h,h,h,h,h,h,h,h,h)
s=B.a4u(u.e)
switch(u.c){case"customer":u=A.a("M\xfc\u015fteri",h)
break
case"business":u=A.a("\u0130\u015fletme",h)
break
case"driver":u=A.a("S\xfcr\xfcc\xfc/kurye",h)
break
default:u=A.a("Sistem",h)
break}v.push(A.aJ(!1,C.B,!0,h,!0,h,h,h,!0,h,h,D.aIt,h,h,h,h,h,!1,h,h,h,h,h,A.c(s+" \xb7 "+u,h,h,h,h,h,h,h,h,h),h,t,h,h,h))}return A.bt(v,h,h,C.L,h,h,!1,!1)}}
B.aF3.prototype={
n(d){var x,w,v,u,t=null,s=A.x(d),r=this.c,q=r.R8,p=r.c
if(p==="delivered"||p==="failed"||p==="completed"||p==="cancelled")return A.c(A.a("\u0130\u015f kapand\u0131; konum payla\u015f\u0131m\u0131 sona erdi.",t),D.c8U,t,t,t,t,t,t,t,t)
if(q==null||!q.a)return A.c(r.b==="courier"?A.a("Kurye g\xf6revi kabul edip konum payla\u015f\u0131m\u0131n\u0131 ba\u015flatt\u0131\u011f\u0131nda kuryenin size do\u011fru geli\u015fini burada g\xf6receksiniz.",t):A.a("S\xfcr\xfcc\xfc g\xf6reve ba\u015flay\u0131p konum payla\u015f\u0131m\u0131n\u0131 a\xe7t\u0131\u011f\u0131nda arac\u0131n konumunu burada g\xf6receksiniz.",t),D.c4c,t,t,t,t,t,t,t,t)
x=q.b
if(x==null)return A.c(A.a("Konum payla\u015f\u0131m\u0131 a\xe7\u0131k; hen\xfcz konum al\u0131nmad\u0131.",t),D.cfm,t,t,t,t,t,t,t,t)
p=q.e==="pickup"
w=p?r.y:r.z
r=q.c
v=y.N
u=y.X
r=A.b([new A.aF(t,260,new B.avh(x,w,D.b2u,t),t),C.o,A.c(A.a("Son konum: {x} ({x2})",A.j(["x",B.a4u(r),"x2",B.eVf(r)],v,u)),D.c9F,t,t,t,t,t,t,t,t)],y.p)
if(q.d)r.push(A.c(A.a("Konum g\xfcncel de\u011fil: son g\xfcncellemeden bu yana yeni konum gelmedi.",t),D.cuu,t,t,t,t,A.cl(t,t,s.ax.fy,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
r.push(A.c(p?A.a("Hedef: al\u0131m adresi",t):A.a("Hedef: teslimat adresi",t),t,t,t,t,t,t,t,t,t))
p=q.f
if(p!=null)r.push(A.c(A.a("Kalan ku\u015f u\xe7u\u015fu mesafe: {distanceKm} km",A.j(["distanceKm",p],v,u)),t,t,t,t,t,t,t,t,t))
p=q.r
if(p!=null)r.push(A.c(A.a("Tahmini var\u0131\u015f: yakla\u015f\u0131k {etaMinutes} dk (kesin de\u011fildir)",A.j(["etaMinutes",p],v,u)),D.cjX,t,t,t,t,t,t,t,t))
p=q.w
if(p!=null)r.push(A.c(p,t,t,t,t,t,s.ok.Q,t,t,t))
return A.y(r,C.l,D.cxN,C.d,C.e,0,C.f)}}
B.avh.prototype={
n(d){return A.bR(new B.dJm(this),A.bl(d).acz(),y.A)}}
B.al0.prototype={
B(){var x=$.I()
return new B.al1(new A.M(C.A,x),new A.M(C.A,x),null,null,null)}}
B.al1.prototype={
jA(){this.j(new B.cfP(this))},
T(){var x,w=this
w.bcq()
if(w.d==null){x=w.c
x.toString
w.d=B.ie(x).YG()}if(w.e==null){x=w.c
x.toString
w.e=B.ie(x).aUf()}},
q(){var x=this.r,w=$.I()
x.H$=w
x.E$=0
x=this.w
x.H$=w
x.E$=0
this.bcr()},
a8r(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a8r=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(u.f==null||C.b.t(u.r.a.a).length===0){u.j(new B.cfH(u))
x=1
break}t=u.c
t.toString
t=B.ie(t)
s=u.f
s.toString
x=3
return A.h(t.aS1(s,C.b.t(u.r.a.a),C.b.t(u.w.a.a)),$async$a8r)
case 3:r=e
if(u.c==null){x=1
break}u.j(new B.cfI(u,r))
case 1:return A.o(v,w)}})
return A.p($async$a8r,w)},
n(d){var x,w=this,v=null,u=A.x(d),t=w.d,s=A.a("\u0130zledi\u011finiz g\xf6nderi yok.",v),r=A.c(A.a("Kargo firmalar\u0131 canl\u0131 ara\xe7 konumu vermez: burada yaln\u0131zca firman\u0131n tarama olaylar\u0131 (son nokta ve zaman) g\xf6sterilir.",v),D.cpH,v,v,v,v,v,v,v,v),q=A.bR(new B.cfN(w),w.e,y.U),p=A.l(d).e
p===$&&A.d()
p=A.a_(v,C.k,!1,v,!0,C.n,v,A.a0(),w.r,v,v,v,v,v,2,A.W(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.k(p,"tracking.takipNumarasi",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.m,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.cAc,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.t,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)
x=A.l(d).e
x===$&&A.d()
x=A.b([r,C.v,q,C.v,p,C.v,A.a_(v,C.k,!1,v,!0,C.n,v,A.a0(),w.w,v,v,v,v,v,2,A.W(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.k(x,"tracking.adIstegeBagli",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.m,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.cp5,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.t,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)],y.p)
r=w.x
if(r!=null)x.push(A.c(r,D.ckm,v,v,v,v,A.cl(v,v,u.ax.fy,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
x.push(C.o)
r=A.l(d).e
r===$&&A.d()
x.push(A.ax(!1,A.c(A.k(r,"tracking.gonderiyiIzle",v),v,v,v,v,v,v,v,v,v),C.r,v,v,D.cqN,v,v,v,w.gbXb(),v,v))
return new B.FL(t,s,new B.cfO(w),A.aR(new A.H(C.aa,A.y(x,C.l,v,C.d,C.e,0,C.f),v),v,v,v,v,v,v),v,y.R)}}
B.a1r.prototype={
B(){return new B.akz(null,null,null)}}
B.akz.prototype={
gxR(){var x,w=this.f
if(w===$){x=this.a.c
w=this.f="open_"+(x==null?"moving":x)}return w},
T(){var x,w=this
w.bcl()
if(w.d==null){x=w.c
x.toString
w.d=P.mS(x).M2()}},
lQ(){var x,w,v=this,u=v.e
if(u==null)return
x=v.c
x.toString
w=B.ie(x)
switch(v.gxR()){case"open_moving":x=w.av1(u,"moving")
break
case"open_courier":x=w.av1(u,"courier")
break
case"active":x=B.a4k(w.ari(u,!0),v.a.c)
break
default:x=B.a4k(w.ari(u,!1),v.a.c)
break}v.r=x},
VA(d){return this.bGF(d)},
bGF(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$VA=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:q=$.I()
p=new A.M(C.A,q)
o=new A.M(C.A,q)
q=u.c
q.toString
x=3
return A.h(A.bA(!0,new B.cch(u,p,o,d),q,y.y),$async$VA)
case 3:if(f!==!0||u.c==null){x=1
break}t=A.iA(p.a.a)
if(t==null||t<=0){q=u.c
q.toString
A.ac(q,A.a("Ge\xe7erli bir tutar yaz\u0131n. \xd6rnek: 1.250,50",null))
x=1
break}q=u.c
q.toString
q=B.ie(q)
s=u.e
s.toString
x=4
return A.h(q.azx(d.a,s,t/100,C.b.t(o.a.a)),$async$VA)
case 4:r=f
q=u.c
if(q==null){x=1
break}if(r instanceof A.G)s=A.a("Teklif g\xf6nderildi.",null)
else{s=B.G1(r)
if(s==null)s=""}A.ac(q,s)
u.j(u.gVz())
case 1:return A.o(v,w)}})
return A.p($async$VA,w)},
n(d){return A.bR(new B.ccq(this),this.d,y.x)}}
B.aUu.prototype={
n(d){return A.bR(new B.d2X(),this.c,y.u)}}
B.a1N.prototype={
B(){return new B.aQ9(null,null,null)}}
B.aQ9.prototype={
T(){var x,w=this
w.bcS()
if(w.e==null){x=w.c
x.toString
w.e=B.a4k(B.ie(x).asO(!0),w.a.c)}},
Cp(){return this.j(new B.cvj(this))},
n(d){var x,w,v,u=this,t=null,s=u.d,r=u.e,q=s?A.a("Size atanm\u0131\u015f aktif g\xf6rev yok.",t):A.a("Tamamlanm\u0131\u015f g\xf6rev yok.",t),p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.aktifGorevler",t),t,t,t,t,t,t,t,t,t)
x=y.Q
w=A.l(d).e
w===$&&A.d()
v=y.y
return new B.FL(r,q,new B.cvl(u),A.kA(!1,D.cnb,new B.cvm(u),A.b([new A.de(!0,t,p,x),new A.de(!1,t,A.c(A.k(w,"tracking.gorevGecmisi",t),t,t,t,t,t,t,t,t,t),x)],y.Y),A.bU([u.d],v),!0,v),new A.e("driver-list-"+s,y.O),y.T)}}
B.awl.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fS(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a0()
v.aF$=w.gdA().cH(new B.dQc(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aF$
if(x!=null)x.a0()
this.N()}}
B.awq.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fS(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a0()
v.aF$=w.gdA().cH(new B.dQi(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aF$
if(x!=null)x.a0()
this.N()}}
B.awF.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fS(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a0()
v.aF$=w.gdA().cH(new B.dQs(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aF$
if(x!=null)x.a0()
this.N()}}
B.awO.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fS(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a0()
v.aF$=w.gdA().cH(new B.dQy(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aF$
if(x!=null)x.a0()
this.N()}}
B.ax2.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fS(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a0()
v.aF$=w.gdA().cH(new B.dQH(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aF$
if(x!=null)x.a0()
this.N()}}
var z=a.updateTypes(["A<~>()","I9(w)","Ou(w)","~()"])
B.dQc.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bEZ.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.b9,new B.dQb(w))},
$S:24}
B.dQi.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bDs.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.b9,new B.dQh(w))},
$S:24}
B.dQs.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bDg.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.b9,new B.dQr(w))},
$S:24}
B.dQy.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bF1.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.b9,new B.dQx(w))},
$S:24}
B.dQH.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bCA.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.b9,new B.dQG(w))},
$S:24}
B.dQb.prototype={
$0(){var x=this.a
if(x.c!=null)x.j(x.gVz())},
$S:0}
B.dQh.prototype={
$0(){var x=this.a
if(x.c!=null)x.jA()},
$S:0}
B.dQr.prototype={
$0(){var x=this.a
if(x.c!=null)x.Cp()},
$S:0}
B.dQx.prototype={
$0(){var x=this.a
if(x.c!=null)x.Cp()},
$S:0}
B.dQG.prototype={
$0(){var x=this.a
if(x.c!=null)x.lQ()},
$S:0}
B.dW2.prototype={
$1(d){return C.b.R(C.h.p(d),2,"0")},
$S:18}
B.e2C.prototype={
$1(d){var x,w=this.a.h(0,d)
A:{if(w==null||""===w||!1===w){x=null
break A}x=A.f(w)
break A}return x},
$S:71}
B.e2B.prototype={
$3(d,e,f){var x,w=this.a
if(w.$1(e)==null)w=null
else{w=A.f(w.$1(e))
x=J.t(this.b.h(0,f),!0)?A.a("asans\xf6r var",null):A.a("asans\xf6r yok",null)
x=d+": "+w+" \xb7 "+x
w=x}return w},
$S:2010}
B.bTc.prototype={
$1(d){return new B.Ku(this.a,null)},
$S:440}
B.bTa.prototype={
$1(d){return D.bT8},
$S:445}
B.dip.prototype={
$2(d,e){var x,w,v,u=null,t=e.b,s=A.b([],y.p)
if(!(t instanceof A.ar)){x=this.a.f
if(x!=null)s.push(x)}if(t==null)s.push(C.aL)
else if(t instanceof A.G){w=t.a
x=J.b1(w)
v=this.a
if(x.gab(w))s.push(new A.H(C.L,A.c(v.d,D.cpR,u,u,u,u,u,u,u,u),u))
else C.c.v(s,x.dt(w,new B.dio(v,d),y.l))}else{x=s.length===0?0:12
v=B.G1(t)
if(v==null)v=""
s.push(new A.H(new A.az(0,x,0,0),new A.ex(v,C.N,u,u,D.cuA),u))}return A.bt(s,u,u,C.L,u,u,!1,!1)},
$S(){return this.a.$ti.i("ia(w,aU<U<u<1>>>)")}}
B.dio.prototype={
$1(d){return this.a.e.$2(this.b,d)},
$S(){return this.a.$ti.i("r(1)")}}
B.cqr.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ie(w).auD(x.a.c)},
$S:0}
B.cqu.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(A.Y(v.b,!1).aQ(A.c1(new B.cqt(u),!1,null,y.y)),$async$$0)
case 2:if(e===!0)u.Cp()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cqt.prototype={
$1(d){return new B.I9(this.a.a.c,null,null)},
$S:z+1}
B.cqv.prototype={
$2(d,e){return B.eeC(d,e,null,!1,new B.cqs(this.a,d,e))},
$S:343}
B.cqs.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bmW(v.b,v.c.a,null),$async$$0)
case 2:v.a.Cp()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOG.prototype={
$0(){return this.a.a.c==="courier"?"kucuk_paket":"evden_eve"},
$S:49}
B.cOo.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.t5){w.at=new A.aDv(x.a,x.b)
w.ay=null}else w.ay=A.a("Konum al\u0131namad\u0131; adresi elle yaz\u0131n (konum zorunlu de\u011fil).",null)},
$S:0}
B.cOh.prototype={
$0(){return this.a.ay=A.a("Ta\u015f\u0131nma tarihi se\xe7in.",null)},
$S:0}
B.cOi.prototype={
$0(){var x=this.a
x.ax=!0
x.ay=null},
$S:0}
B.cOj.prototype={
$0(){return this.a.ax=!1},
$S:0}
B.cOk.prototype={
$0(){return this.a.ay=B.G1(this.b)},
$S:0}
B.cOn.prototype={
$1(d){var x
if(!this.a)x=null
else{x=this.b
x=C.b.t(d==null?"":d).length<x?A.a("{label} zorunludur (en az {minLength} karakter).",A.j(["label",this.c,"minLength",x],y.N,y.X)):null}return x},
$S:38}
B.cOm.prototype={
$1(d){var x=this.a
return x.j(new B.cOl(x,this.b,d))},
$S:2}
B.cOl.prototype={
$0(){var x=this.c
this.a.grC().m(0,this.b,x)
return x},
$S:0}
B.cOe.prototype={
$1(d){var x=this.a.grC(),w=this.c?A.wn(d):C.b.t(d)
x.m(0,this.b,w)
return w},
$S:3}
B.cOD.prototype={
$0(){var x=this.a,w=x.aPU()
x=x.ch
x===$&&A.d()
return w!==x},
$S:51}
B.cOA.prototype={
$1(d){var x=this.a
return x.j(new B.cOs(x,d))},
$S:4}
B.cOs.prototype={
$0(){var x=this.b
this.a.grC().m(0,"package_type",x)
return x},
$S:0}
B.cOB.prototype={
$1(d){var x=this.a
return x.j(new B.cOr(x,d))},
$S:4}
B.cOr.prototype={
$0(){var x=this.b
this.a.grC().m(0,"move_type",x)
return x},
$S:0}
B.cOC.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=new A.aw(Date.now(),0,!1)
s=t.ao(31536e9)
r=v.a
q=r.gKa()
if(q==null)q=t.ao(864e8)
x=2
return A.h(A.i6(v.b,t,null,q,s),$async$$0)
case 2:u=e
if(u!=null)r.j(new B.cOq(r,u))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOq.prototype={
$0(){return this.a.as=this.b.ao(324e8)},
$S:0}
B.bmY.prototype={
$1(d){return new B.Ou(this.a,this.b,null)},
$S:z+2}
B.cNV.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a},
$S:0}
B.cNZ.prototype={
$1(d){return this.a.Js()},
$S:90}
B.cO_.prototype={
$0(){var x=this.b
x=x instanceof A.G?A.a("Konum g\xf6nderildi: {x}",A.j(["x",B.a4u(new A.aw(Date.now(),0,!1))],y.N,y.X)):B.G1(x)
return this.a.w=x},
$S:0}
B.cO0.prototype={
$0(){var x,w=this.b
A:{if(w instanceof A.CO){x=A.a("Konum izni verilmedi; m\xfc\u015fteri konumunuzu G\xd6REMEZ. \u0130zni taray\u0131c\u0131/cihaz ayarlar\u0131ndan verin.",null)
break A}if(w instanceof A.Hm){x=A.a("Bu cihazda konum okunam\u0131yor; m\xfc\u015fteri konumunuzu g\xf6remez.",null)
break A}x=A.a('Konum al\u0131namad\u0131; son g\xf6nderilen konum eskidik\xe7e "g\xfcncel de\u011fil" g\xf6r\xfcn\xfcr.',null)
break A}return this.a.w=x},
$S:0}
B.cNf.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cNg.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cNT.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cNU.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cO1.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).azj(this.b.a)},
$S:14}
B.cNs.prototype={
$1(d){return new A.tW(new B.cNr(this.a,this.b,this.c),null)},
$S:180}
B.cNr.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=this.b,i=j.c
i.toString
i=A.l(i).e
i===$&&A.d()
i=A.c(A.k(i,"tracking.surucuKuryeVeArac",k),k,k,k,k,k,k,k,k,k)
x=this.a
w=x.a
v=j.c
v.toString
v=A.l(v).e
v===$&&A.d()
v=A.W(k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.k(v,"tracking.surucuKurye",k),k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k)
u=A.b([],y.I)
for(t=this.c.a,s=t.a,r=s.length,q=y.N,p=y.X,o=y.r,n=0;n<s.length;s.length===r||(0,A.v)(s),++n){m=s[n]
u.push(new A.au(m.a,!0,A.c(A.a("{name} ({activeJobs} aktif i\u015f)",A.j(["name",m.b,"activeJobs",m.c],q,p)),k,k,k,k,k,k,k,k,k),C.E,k,o))}w=A.bH(v,w,!0,u,D.c1i,new B.cNn(x,e),q)
v=x.b
u=j.c
u.toString
u=A.l(u).e
u===$&&A.d()
u=A.W(k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.k(u,"tracking.arac",k),k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k)
s=j.c
s.toString
s=A.l(s).e
s===$&&A.d()
r=y.B
s=A.b([A.dq(A.c(A.k(s,"tracking.aracYok",k),k,k,k,k,k,k,k,k,k),!0,k,r)],y.b)
for(t=t.b,q=t.length,p=y.d,n=0;n<t.length;t.length===q||(0,A.v)(t),++n){l=t[n]
s.push(new A.au(l.a,!0,A.c(l.c+" \xb7 "+l.b,k,k,k,k,k,k,k,k,k),C.E,k,p))}t=y.p
r=A.y(A.b([w,A.bH(u,v,!0,s,D.c_e,new B.cNo(x,e),r)],t),C.w,k,C.d,C.I,12,C.f)
s=j.c
s.toString
s=A.l(s).e
s===$&&A.d()
s=A.a4(A.c(A.k(s,"tracking.vazgec",k),k,k,k,k,k,k,k,k,k),k,k,k,new B.cNp(d),k,k)
x=x.a==null?k:new B.cNq(d)
j=j.c
j.toString
j=A.l(j).e
j===$&&A.d()
return A.bL(A.b([s,A.ax(!1,A.c(A.k(j,"tracking.ata",k),k,k,k,k,k,k,k,k,k),C.r,k,k,D.ct1,k,k,k,x,k,k)],t),r,k,k,!0,i)},
$S:163}
B.cNn.prototype={
$1(d){return this.b.$1(new B.cNm(this.a,d))},
$S:4}
B.cNm.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.cNo.prototype={
$1(d){return this.b.$1(new B.cNl(this.a,d))},
$S:4}
B.cNl.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.cNp.prototype={
$0(){A.Y(this.a,!1).a1(!1)
return null},
$S:0}
B.cNq.prototype={
$0(){A.Y(this.a,!1).a1(!0)
return null},
$S:0}
B.cNt.prototype={
$0(){var x,w,v=this.b.c
v.toString
v=B.ie(v)
x=this.a
w=x.a
w.toString
return v.aT9(this.c.a,w,x.b)},
$S:14}
B.cNG.prototype={
$0(){var x=this.a
return x.lP(new B.cNF(x,this.b),A.a("Teslimi onaylad\u0131n\u0131z.",null))},
$S:0}
B.cNF.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).aUR(this.b.a)},
$S:14}
B.cNH.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.h(t.apE(A.a("Hasar bildir",null),A.a("Hangi e\u015fya, nas\u0131l zarar g\xf6rd\xfc?",null)),$async$$0)
case 3:s=e
if(s==null){x=1
break}x=4
return A.h(t.lP(new B.cNE(t,u.b,s),A.a("Hasar kayd\u0131 i\u015fletmeye iletildi.",null)),$async$$0)
case 4:case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNE.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).KQ(this.b.a,this.c)},
$S:14}
B.cNI.prototype={
$0(){return this.a.V2(this.b)},
$S:0}
B.cNL.prototype={
$0(){var x=this.a
return x.lP(new B.cND(x,this.b),A.a("Konum payla\u015f\u0131m\u0131 durduruldu.",null))},
$S:0}
B.cND.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).azm(this.b.a)},
$S:14}
B.cNM.prototype={
$0(){return this.a.Kb(this.b)},
$S:0}
B.cNN.prototype={
$0(){var x=this.a
return x.lP(new B.cNC(x,this.b,this.c),A.a("Durum g\xfcncellendi.",null))},
$S:0}
B.cNC.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).b3j(this.b.a,this.c)},
$S:14}
B.cNO.prototype={
$0(){return this.a.GE(this.b)},
$S:0}
B.cNP.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apE("Sorun bildir",A.a("A\xe7\u0131klama",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cNB(u,v.b,t),"Sorun bildirildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNB.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).b20(this.b.a,this.c)},
$S:14}
B.cNQ.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apF("Talebi iptal et",A.a("Neden (iste\u011fe ba\u011fl\u0131)",null),0),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cNA(u,v.b,t),"Talep iptal edildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNA.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).ars(this.b.a,this.c)},
$S:14}
B.cNR.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=4
return A.h(A.Y(v.b,!1).aQ(A.c1(new B.cNz(v.c),!1,null,y.y)),$async$$0)
case 4:x=e===!0?2:3
break
case 2:x=5
return A.h(v.a.lQ(),$async$$0)
case 5:case 3:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNz.prototype={
$1(d){var x=this.a
return new B.I9(x.b,x,null)},
$S:z+1}
B.cNS.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apE(A.a("\u0130\u015fi iptal et",null),A.a("Gerek\xe7e (zorunlu)",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cNy(u,v.b,t),A.a("\u0130\u015f iptal edildi.",null)),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNy.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).ars(this.b.a,this.c)},
$S:14}
B.cNJ.prototype={
$1(d){return d.e==="pending"},
$S:2012}
B.cNK.prototype={
$1(d){var x,w,v=null,u=d.a,t=y.O,s=A.c(d.b+" \xb7 "+B.eeQ(d.c,d.d),v,v,v,v,v,v,v,v,v),r=A.b([],y.s),q=d.f
if(q!=null)r.push(q)
q=d.e
switch(q){case"accepted":x=A.a("Kabul edildi",v)
break
case"rejected":x=A.a("Reddedildi",v)
break
default:x=A.a("Bekliyor",v)
break}r.push(x)
r=A.c(C.c.D(r," \xb7 "),v,v,v,v,v,v,v,v,v)
if(q==="pending"&&this.b.c!=="agreed"){q=this.a
x=this.c
w=A.l(x).e
w===$&&A.d()
w=A.a4(A.c(A.k(w,"tracking.reddet",v),v,v,v,v,v,v,v,v,v),new A.e("offer-reject-"+u,t),v,v,new B.cNw(q,d),v,v)
x=A.l(x).e
x===$&&A.d()
q=A.a5(C.x,A.b([w,A.e0(A.c(A.k(x,"tracking.kabulEt",v),v,v,v,v,v,v,v,v,v),new A.e("offer-accept-"+u,t),new B.cNx(q,d))],y.p),C.y,v,0,4)}else q=v
return A.aR(A.aJ(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,r,v,s,v,q,v),v,v,v,new A.e("offer-"+u,t),v,v)},
$S:2013}
B.cNw.prototype={
$0(){var x=this.a
return x.lP(new B.cNv(x,this.b),"Teklif reddedildi.")},
$S:0}
B.cNv.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).avY(this.b.a,!1)},
$S:14}
B.cNx.prototype={
$0(){var x=this.a
return x.lP(new B.cNu(x,this.b),"Teklif kabul edildi.")},
$S:0}
B.cNu.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).avY(this.b.a,!0)},
$S:14}
B.dJm.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
A:{if(o instanceof A.G){x=o.a
w=x
break A}w=p
break A}if(w==null){w=A.x(d).ax
v=w.p3
w=v==null?w.k2:v
v=this.a.c
return A.bB(C.ai,A.c(A.a("S\xfcr\xfcc\xfc konumu: {x}, {x2}",A.j(["x",C.i.ah(v.a,5),"x2",C.i.ah(v.b,5)],y.N,y.X)),p,p,p,p,p,p,p,p,p),C.r,w,p,p,p,p,D.cl8,p,p,p,p,p)}v=A.x(d)
u=this.a
t=u.c
s=t.a
t=t.b
r=A.b([new A.ib("driver",A.a("S\xfcr\xfcc\xfc / kurye",p),s,t,!1,p,p,C.k,C.k)],y.e)
q=u.d
if(q!=null)r.push(new A.ib("target",A.a("Hedef adres",p),q.a,q.b,!1,p,p,C.k,C.k))
C.c.v(r,u.e)
return new A.Q_(w,r,v.ax.a===C.aT,"driver",p,new A.Ij(s,t),p,D.c4Y)},
$S:629}
B.cfP.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ie(w).YG()},
$S:0}
B.cfH.prototype={
$0(){return this.a.x=A.a("Firma ve takip numaras\u0131 zorunludur.",null)},
$S:0}
B.cfI.prototype={
$0(){var x=this.a,w=this.b,v=w instanceof A.G
x.x=v?null:B.G1(w)
if(v){x.r.bJ(C.aI)
x.w.bJ(C.aI)
w=x.c
w.toString
x.d=B.ie(w).YG()}},
$S:0}
B.cfN.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b
A:{if(k instanceof A.G){x=k.a
w=x
break A}w=D.b1z
break A}v=this.a
u=v.f
t=A.l(d).e
t===$&&A.d()
t=A.W(l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,A.k(t,"tracking.kargoFirmasi",l),l,!0,!0,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
s=A.b([],y.I)
for(w=J.N(w),r=y.r,q=y.N,p=y.X;w.k();){o=w.gu()
n=o.a
m=o.c
o=o.b
s.push(new A.au(n,!0,A.c(m?o:A.a("{name} (ba\u011flant\u0131 yok)",A.j(["name",o],q,p)),l,l,l,l,l,l,l,l,l),C.E,l,r))}return A.bH(t,u,!0,s,D.c_b,new B.cfM(v),q)},
$S:2014}
B.cfM.prototype={
$1(d){var x=this.a
return x.j(new B.cfK(x,d))},
$S:4}
B.cfK.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cfO.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.a,l=y.O,k=e.e
k=A.c((k==null?e.b:k)+" \xb7 "+e.c,n,n,n,n,n,n,n,n,n)
x=A.b([],y.s)
w=e.f
if(w!=null){v=B.ew5().h(0,w)
x.push(v==null?w:v)}else x.push(A.a("Hen\xfcz olay yok",n))
w=e.r
if(w!=null)x.push(A.a("Son olay: {x}",A.j(["x",B.a4u(w)],y.N,y.X)))
if(!e.d)x.push(A.a("Firma API ba\u011flant\u0131s\u0131 yap\u0131land\u0131r\u0131lmad\u0131; durum otomatik g\xfcncellenmez",n))
w=e.x
if(w!=null)x.push(A.a("Son sorgu hatas\u0131: {lastError}",A.j(["lastError",w],y.N,y.X)))
x=A.c(C.c.D(x," \xb7 "),n,n,n,n,n,n,n,n,n)
w=A.b([],y.p)
for(v=e.y,u=v.length,t=y.m,s=y.v,r=0;r<v.length;v.length===u||(0,A.v)(v),++r){q=v[r]
p=q.a
o=B.ew5().h(0,p)
p=A.c(o==null?p:o,n,n,n,n,n,n,n,n,n)
w.push(A.aJ(!1,n,!0,n,!0,n,n,n,!0,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,A.c(new A.d7(A.b([q.c,B.a4u(q.d)],t),s).D(0," \xb7 "),n,n,n,n,n,n,n,n,n),n,p,n,n,n))}v=A.l(d).e
v===$&&A.d()
w.push(A.a4(A.c(A.k(v,"tracking.izlemeyiBirak",n),n,n,n,n,n,n,n,n,n),new A.e("cargo-remove-"+m,l),n,n,new B.cfL(this.a,d,e),n,n))
return A.aR(A.hF(w,n,n,n,!1,n,n,!1,n,n,x,n,k),n,n,n,new A.e("cargo-"+m,l),n,n)},
$S:2015}
B.cfL.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.ie(s).b1H(u.c.a),$async$$0)
case 3:r=e
q=u.a
if(q.c==null){x=1
break}t=B.G1(r)
if(t!=null){s=q.c
s.toString
A.ac(s,t)
x=1
break}q.j(new B.cfJ(q,s))
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cfJ.prototype={
$0(){this.a.d=B.ie(this.b).YG()},
$S:0}
B.cch.prototype={
$1(d){var x,w,v,u=this,t=null,s=u.a,r=s.c
r.toString
r=A.l(r).e
r===$&&A.d()
r=A.c(A.k(r,"tracking.teklifVer",t),t,t,t,t,t,t,t,t,t)
x=s.c
x.toString
x=A.l(x).e
x===$&&A.d()
x=A.a_(t,C.k,!1,t,!0,C.n,t,A.a0(),u.b,t,t,t,t,t,2,A.W(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.k(x,"tracking.tutarTry",t),t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.m,!0,t,t,!0,t,!1,t,C.u,t,t,t,M.K9,t,C.b8,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.t,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)
if(u.d.b==="courier")w=A.a("Ko\u015fullar (iste\u011fe ba\u011fl\u0131)",t)
else{w=s.c
w.toString
w=A.l(w).e
w===$&&A.d()
w=A.k(w,"tracking.kosullarPaketlemeMontaj",t)}v=y.p
w=A.y(A.b([x,A.a_(t,C.k,!1,t,!0,C.n,t,A.a0(),u.c,t,t,t,t,t,2,A.W(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,w,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.m,!0,t,t,!0,t,!1,t,C.u,t,t,t,D.cAd,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.t,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)],v),C.w,t,C.d,C.I,12,C.f)
x=s.c
x.toString
x=A.l(x).e
x===$&&A.d()
x=A.a4(A.c(A.k(x,"tracking.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.ccf(d),t,t)
s=s.c
s.toString
s=A.l(s).e
s===$&&A.d()
return A.bL(A.b([x,A.ax(!1,A.c(A.k(s,"tracking.gonder",t),t,t,t,t,t,t,t,t,t),C.r,t,t,F.aa_,t,t,t,new B.ccg(d),t,t)],v),w,t,t,!0,r)},
$S:42}
B.ccf.prototype={
$0(){A.Y(this.a,!1).a1(!1)
return null},
$S:0}
B.ccg.prototype={
$0(){A.Y(this.a,!1).a1(!0)
return null},
$S:0}
B.ccq.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.b
A:{if(m instanceof A.G){x=J.eF(m.a,new B.ccm())
x=A.a2(x,x.$ti.i("ad.E"))
break A}x=D.b1x
break A}if(m==null)return C.aL
if(x.length===0)return new A.H(C.L,A.c(A.a('Lojistik yetkisi olan bir i\u015fletmeniz yok. \u0130\u015fletme sahibi ya da "Lojistik i\u015flemleri" yetkili \xe7al\u0131\u015fan bu b\xf6l\xfcm\xfc kullan\u0131r.',n),D.c2U,n,n,n,n,n,n,n,n),n)
w=this.a
if(w.e==null){w.e=C.c.gW(x).a
w.lQ()}v=w.e
u=A.l(d).e
u===$&&A.d()
u=A.W(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.k(u,"tracking.isletme",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
t=A.b([],y.I)
for(s=x.length,r=y.r,q=0;q<x.length;x.length===s||(0,A.v)(x),++q){p=x[q]
t.push(new A.au(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.E,n,r))}x=y.N
t=A.bH(u,v,!0,t,D.cvt,new B.ccn(w),x)
v=A.b([],y.i)
if(w.a.c!=="courier"){u=A.l(d).e
u===$&&A.d()
v.push(new A.de("open_moving",n,A.c(A.k(u,"tracking.nakliyeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}if(w.a.c!=="moving"&&!A.ayK(A.iO(d),"courier",!1)){u=A.l(d).e
u===$&&A.d()
v.push(new A.de("open_courier",n,A.c(A.k(u,"tracking.kuryeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}u=A.l(d).e
u===$&&A.d()
s=y.n
v.push(new A.de("active",n,A.c(A.k(u,"tracking.aktifIsler",n),n,n,n,n,n,n,n,n,n),s))
u=A.l(d).e
u===$&&A.d()
v.push(new A.de("history",n,A.c(A.k(u,"tracking.gecmis",n),n,n,n,n,n,n,n,n,n),s))
x=A.kA(!1,D.cz3,new B.cco(w),v,A.bU([w.gxR()],x),!0,x)
v=w.gxR()
s=w.e
u=w.r
switch(w.gxR()){case"active":r=A.a("Aktif i\u015f yok.",n)
break
case"history":r=A.a("Ge\xe7mi\u015f i\u015f yok.",n)
break
default:r=A.a("A\xe7\u0131k talep yok.",n)
break}o=w.gxR()==="active"?new B.aUu(w.r,n):n
return A.y(A.b([new A.H(D.ayF,t,n),new A.H(C.aa,x,n),A.as(new B.FL(u,r,new B.ccp(w),o,new A.e("business-list-"+v+"-"+A.f(s),y.O),y.T),1)],y.p),C.w,n,C.d,C.e,0,C.f)},
$S:2016}
B.ccm.prototype={
$1(d){return d.a!=null},
$S:2017}
B.ccn.prototype={
$1(d){var x=this.a
return x.j(new B.ccl(x,d))},
$S:4}
B.ccl.prototype={
$0(){var x=this.a
x.e=this.b
x.lQ()},
$S:0}
B.cco.prototype={
$1(d){var x=this.a
return x.j(new B.cck(x,d))},
$S:75}
B.cck.prototype={
$0(){var x=this.a,w=this.b
x.f=w.gW(w)
x.lQ()},
$S:0}
B.ccp.prototype={
$2(d,e){var x,w=null,v=this.a,u=C.b.aj(v.gxR(),"open"),t=v.gxR()
A:{if("open_moving"===t||"open_courier"===t){x=e.p2
x=A.a4(A.c(x==null?A.a("Teklif ver",w):A.a("Teklifi g\xfcncelle ({x})",A.j(["x",B.eeQ(x,e.fr)],y.N,y.X)),w,w,w,w,w,w,w,w,w),new A.e("offer-"+e.a,y.O),w,w,new B.cci(v,e),w,w)
break A}x=w
break A}return B.eeC(d,e,x,u,new B.ccj(v,d,e))},
$S:343}
B.ccj.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
if(C.b.aj(t.gxR(),"open")){x=1
break}x=3
return A.h(B.bmW(u.b,u.c.a,t.e),$async$$0)
case 3:if(t.c!=null)t.j(t.gVz())
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cci.prototype={
$0(){return this.a.VA(this.b)},
$S:0}
B.d2X.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b
A:{if(j instanceof A.G){x=j.a
w=x
break A}w=D.b1y
break A}v=A.b([],y.w)
for(u=J.cZ(w),t=u.gK(w);t.k();){s=t.gu()
r=s.R8
if((r==null?k:r.b)!=null)v.push(s)}q=new A.a6(v,new B.d2V(),y.Z).gG(0)
p=u.dz(w,new B.d2W()).gG(0)
w=A.b([A.c(A.a("Aktif i\u015f: {length} \xb7 Canl\u0131 konum: {length2} \xb7 G\xfcncel olmayan konum: {stale} \xb7 Sorun bildirilen: {issues}",A.j(["length",u.gG(w),"length2",v.length,"stale",q,"issues",p],y.N,y.X)),k,k,k,k,k,k,k,k,k)],y.p)
if(v.length!==0){u=C.c.gW(v).R8.b
u.toString
t=A.b([],y.e)
for(v=A.cw(v,1,k,y._),s=v.$ti,v=new A.aD(v,v.gG(0),s.i("aD<ak.E>")),s=s.i("ak.E");v.k();){r=v.d
if(r==null)r=s.a(r)
o=r.a
n=r.cy
if(n==null)n=A.a("S\xfcr\xfcc\xfc",k)
m=r.c
l=E.az0().h(0,m)
m=l==null?m:l
r=r.R8.b
t.push(new A.ib(o,n+" \xb7 "+m,r.a,r.b,!1,k,k,C.k,C.k))}w.push(new A.aF(k,240,new B.avh(u,k,t,k),k))}w.push(C.o)
return A.y(w,C.l,D.bXt,C.d,C.e,0,C.f)},
$S:2018}
B.d2V.prototype={
$1(d){return d.R8.d},
$S:643}
B.d2W.prototype={
$1(d){return d.c==="issue"},
$S:643}
B.cvj.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.e=B.a4k(B.ie(w).asO(x.d),x.a.c)},
$S:0}
B.cvm.prototype={
$1(d){var x=this.a
x.d=d.gW(d)
x.Cp()},
$S:221}
B.cvl.prototype={
$2(d,e){return B.eeC(d,e,null,!1,new B.cvk(this.a,d,e))},
$S:343}
B.cvk.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bmW(v.b,v.c.a,null),$async$$0)
case 2:v.a.Cp()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1};(function aliases(){var x=B.awl.prototype
x.bcl=x.T
x=B.awq.prototype
x.bcq=x.T
x.bcr=x.q
x=B.awF.prototype
x.bcJ=x.T
x=B.awO.prototype
x.bcS=x.T
x=B.ax2.prototype
x.bd9=x.T
x.bda=x.q})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.aoz.prototype,"gbYQ","a8E",0)
x(w,"gbXe","VB",0)
x(B.aoy.prototype,"gVz","lQ",0)
x(B.al1.prototype,"gbXb","a8r",0)
x(B.akz.prototype,"gVz","lQ",3)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.cX,[B.dQc,B.dQi,B.dQs,B.dQy,B.dQH,B.dW2,B.e2C,B.e2B,B.bTc,B.bTa,B.dio,B.cqt,B.cOn,B.cOm,B.cOe,B.cOA,B.cOB,B.bmY,B.cNZ,B.cNs,B.cNn,B.cNo,B.cNz,B.cNJ,B.cNK,B.cfM,B.cch,B.ccm,B.ccn,B.cco,B.d2V,B.d2W,B.cvm])
w(A.db,[B.dQb,B.dQh,B.dQr,B.dQx,B.dQG,B.cqr,B.cqu,B.cqs,B.cOG,B.cOo,B.cOh,B.cOi,B.cOj,B.cOk,B.cOl,B.cOD,B.cOs,B.cOr,B.cOC,B.cOq,B.cNV,B.cO_,B.cO0,B.cNf,B.cNg,B.cNT,B.cNU,B.cO1,B.cNm,B.cNl,B.cNp,B.cNq,B.cNt,B.cNG,B.cNF,B.cNH,B.cNE,B.cNI,B.cNL,B.cND,B.cNM,B.cNN,B.cNC,B.cNO,B.cNP,B.cNB,B.cNQ,B.cNA,B.cNR,B.cNS,B.cNy,B.cNw,B.cNv,B.cNx,B.cNu,B.cfP,B.cfH,B.cfI,B.cfK,B.cfL,B.cfJ,B.ccf,B.ccg,B.ccl,B.cck,B.ccj,B.cci,B.cvj,B.cvk])
w(A.O,[B.Ku,B.Kt,B.FL,B.aPC,B.aF3,B.avh,B.aUu])
w(A.e5,[B.dip,B.cqv,B.cNr,B.dJm,B.cfN,B.cfO,B.ccq,B.ccp,B.d2X,B.cvl])
w(A.C,[B.SF,B.I9,B.Ou,B.al0,B.a1r,B.a1N])
w(A.E,[B.awF,B.aoz,B.ax2,B.awq,B.awl,B.awO])
v(B.aP6,B.awF)
v(B.aoy,B.ax2)
v(B.al1,B.awq)
v(B.akz,B.awl)
v(B.aQ9,B.awO)
x(B.awl,A.fl)
x(B.awq,A.fl)
x(B.awF,A.fl)
x(B.awO,A.fl)
x(B.ax2,A.fl)})()
A.cQ(b.typeUniverse,JSON.parse('{"SF":{"C":[],"r":[]},"I9":{"C":[],"r":[]},"Ou":{"C":[],"r":[]},"al0":{"C":[],"r":[]},"a1r":{"C":[],"r":[]},"a1N":{"C":[],"r":[]},"Ku":{"O":[],"r":[]},"Kt":{"O":[],"r":[]},"FL":{"O":[],"r":[]},"aPC":{"O":[],"r":[]},"aP6":{"E":["SF"]},"aoz":{"E":["I9"]},"aoy":{"E":["Ou"]},"aF3":{"O":[],"r":[]},"avh":{"O":[],"r":[]},"al1":{"E":["al0"]},"akz":{"E":["a1r"]},"aUu":{"O":[],"r":[]},"aQ9":{"E":["a1N"]}}'))
var y=(function rtii(){var x=A.S
return{n:x("de<i>"),Q:x("de<D>"),P:x("aE<i,u<i>>"),M:x("b4<i>"),r:x("au<i>"),d:x("au<i?>"),i:x("z<de<i>>"),Y:x("z<de<D>>"),I:x("z<au<i>>"),b:x("z<au<i?>>"),e:x("z<ib>"),s:x("z<i>"),w:x("z<kF>"),p:x("z<r>"),m:x("z<i?>"),o:x("c6<x4>"),q:x("ho"),W:x("G<u<kF>>"),U:x("U<u<wK>>"),x:x("U<u<mR>>"),u:x("U<u<kF>>"),A:x("U<ol?>"),N:x("i"),_:x("kF"),t:x("vV"),V:x("aio"),O:x("e<i>"),Z:x("a6<kF>"),v:x("d7<i>"),l:x("r"),R:x("FL<zc>"),T:x("FL<kF>"),y:x("D"),z:x("@"),X:x("R?"),B:x("i?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ayF=new A.az(12,12,12,0)
D.azU=new A.az(8,0,8,8)
D.aGa=new A.V(983401,"MaterialIcons",!1)
D.aH8=new A.aI(D.aGa,null,null,null,null)
D.aE9=new A.V(61842,"MaterialIcons",!1)
D.aI5=new A.aI(D.aE9,null,null,null,null)
D.aIt=new A.aI(C.m6,18,null,null,null)
D.b1z=x([],A.S("z<wK>"))
D.b1x=x([],A.S("z<mR>"))
D.b2u=x([],y.e)
D.b1y=x([],y.w)
D.b2U=x(["failed"],y.s)
D.b6X=x(["planning"],y.s)
D.bk5={assigned:0,accepted:1,en_route_pickup:2,near_pickup:3,at_pickup:4,picked_up:5,en_route_dropoff:6,at_dropoff:7,delivering:8}
D.b_m=x(["accepted","searching"],y.s)
D.UA=x(["en_route_pickup"],y.s)
D.G0=x(["at_pickup"],y.s)
D.b2x=x(["en_route_dropoff"],y.s)
D.U6=x(["at_dropoff"],y.s)
D.b0F=x(["delivering","delivered","failed"],y.s)
D.b0E=x(["delivered","failed"],y.s)
D.bcW=new A.aE(D.bk5,[D.b_m,D.UA,D.G0,D.G0,F.UR,D.b2x,D.U6,D.b0F,D.b0E],y.P)
D.bk1={assigned:0,driver_started:1,en_route_pickup:2,at_pickup:3,loading:4,loaded:5,in_transit:6,at_dropoff:7,unloading:8,unloaded:9}
D.b0P=x(["driver_started","planning"],y.s)
D.b5s=x(["loaded"],y.s)
D.b41=x(["in_transit"],y.s)
D.b8Y=x(["unloading"],y.s)
D.b8X=x(["unloaded"],y.s)
D.be4=new A.aE(D.bk1,[D.b0P,D.UA,D.G0,F.UI,D.b5s,D.b41,D.U6,D.b8Y,D.b8X,F.G2],y.P)
D.bzR=new A.dK("/nakliye-kurye",null)
D.biR={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2,tracking_events:3}
D.bCA=new A.b4(D.biR,4,y.M)
D.bhO={awaiting_offers:0,offered:1,customer_reviewing:2,searching:3}
D.bCY=new A.b4(D.bhO,4,y.M)
D.bkN={tracking_jobs:0,tracking_job_offers:1}
D.bDg=new A.b4(D.bkN,2,y.M)
D.bj5={searching:0,assigned:1,agreed:2,planning:3}
D.bDj=new A.b4(D.bj5,4,y.M)
D.bjD={cargo_shipments:0}
D.bDs=new A.b4(D.bjD,1,y.M)
D.bhu={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2}
D.bEZ=new A.b4(D.bhu,3,y.M)
D.blV={tracking_jobs:0}
D.bF1=new A.b4(D.blV,1,y.M)
D.biv={offered:0,customer_reviewing:1,agreed:2}
D.bF4=new A.b4(D.biv,3,y.M)
D.bjh={assigned:0}
D.bFa=new A.b4(D.bjh,1,y.M)
D.cBQ=new B.SF("moving",null)
D.cBP=new B.SF("courier",null)
D.aai=new B.al0(null)
D.cBx=new B.a1r(null,null)
D.cBY=new B.a1N(null,null)
D.b3c=x([D.cBQ,D.cBP,D.aai,D.cBx,D.cBY],y.p)
D.bIk=new I.y1(null,D.b3c,null)
D.bT8=new B.Kt(null)
D.bVg=new A.e("job-package-type",y.O)
D.bXb=new A.e("job-status",y.O)
D.bXt=new A.e("ops-summary",y.O)
D.bYW=new A.e("job-assign",y.O)
D.bZl=new A.e("delivery-damage",y.O)
D.bZo=new A.e("courier-offer-note",y.O)
D.c_8=new A.e("job-move-type",y.O)
D.c_b=new A.e("cargo-carrier",y.O)
D.c_e=new A.e("assign-vehicle",y.O)
D.c1e=new A.e("delivery-result",y.O)
D.c1i=new A.e("assign-driver",y.O)
D.c1o=new A.e("job-edit",y.O)
D.c2U=new A.e("business-none",y.O)
D.c4c=new A.e("live-not-sharing",y.O)
D.c4g=new A.e("job-form-error",y.O)
D.c4Y=new A.e("tracking-map",y.O)
D.c51=new A.e("package-state",y.O)
D.c5R=new A.e("share-stop",y.O)
D.c7v=new A.e("ask-field",y.O)
D.c8U=new A.e("live-ended",y.O)
D.c9F=new A.e("live-last",y.O)
D.cfc=new A.e("courier-preparing",y.O)
D.cfm=new A.e("live-waiting",y.O)
D.cie=new A.e("job-submit",y.O)
D.cjh=new A.e("job-business-cancel",y.O)
D.cjX=new A.e("live-eta",y.O)
D.ckm=new A.e("cargo-error",y.O)
D.cl8=new A.e("tracking-map-text",y.O)
D.cm5=new A.e("delivery-code",y.O)
D.cnb=new A.e("driver-view",y.O)
D.cnO=new A.e("job-date",y.O)
D.cp5=new A.e("cargo-label",y.O)
D.cpH=new A.e("cargo-no-gps",y.O)
D.cpR=new A.e("tracking-empty",y.O)
D.cq8=new A.e("job-issue",y.O)
D.cqN=new A.e("cargo-add",y.O)
D.csM=new A.e("job-cancel",y.O)
D.ct1=new A.e("assign-ok",y.O)
D.cu2=new A.e("share-start",y.O)
D.cuu=new A.e("live-stale",y.O)
D.cuA=new A.e("tracking-error",y.O)
D.cvl=new A.e("job-use-location",y.O)
D.cvt=new A.e("business-pick",y.O)
D.cvI=new A.e("tracking-hub",y.O)
D.cwq=new A.e("delivery-confirm",y.O)
D.cxN=new A.e("live-panel",y.O)
D.cz3=new A.e("business-view",y.O)
D.cAc=new A.e("cargo-no",y.O)
D.cAd=new A.e("offer-note",y.O)})()};
(a=>{a["pmy4D7+P5W7LTVnM5KmvRYCiq5s="]=a.current})($__dart_deferred_initializers__);