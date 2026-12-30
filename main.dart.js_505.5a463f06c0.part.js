((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,I,K,L,M,N,B={
a4l(d){var x
if(d==null)return"\u2014"
x=new B.dVa()
return A.f(x.$1(A.ag(d)))+"."+A.f(x.$1(A.aa(d)))+"."+A.ad(d)+" "+A.f(x.$1(A.bY(d)))+":"+A.f(x.$1(A.cw(d)))},
eUc(d){var x
if(d==null)return""
x=C.h.aE(new A.aw(Date.now(),0,!1).c_(d).a,1e6)
if(x<60)return A.a("{s} sn \xf6nce",A.i(["s",x],y.N,y.X))
if(x<3600)return A.a("{x} dk \xf6nce",A.i(["x",C.h.aE(x,60)],y.N,y.X))
return A.a("{x} sa \xf6nce",A.i(["x",C.h.aE(x,3600)],y.N,y.X))},
edW(d,e){var x
if(d==null)x="\u2014"
else if(e!=="TRY")x=C.i.ah(d,2)+" "+e
else if(d===C.i.dL(d))x=A.hz(d)
else{x=C.i.ah(d,2)
x=A.at(x,".",",")+" \u20ba"}return x},
ewx(d){var x,w,v=null,u="weight_kg",t=d.ax,s=new B.e1J(t),r=new B.e1I(s,t),q=y.s,p=A.b([],q)
if(d.b==="courier"){x=B.exn().h(0,t.h(0,"package_type"))
if(x!=null)p.push(x)}else{x=B.ewY().h(0,t.h(0,"move_type"))
if(x!=null)p.push(x)}x=d.as
w=d.at
if(x!=null){q=A.b([B.a4l(x)],q)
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
G0(d){var x,w
A:{if(d instanceof A.X){x=d.a
w=x
break A}if(d instanceof A.aX){w=A.a("Bu i\u015flem i\xe7in giri\u015f yap\u0131n.",null)
break A}if(d instanceof A.aq){w=A.a("Bu b\xf6l\xfcm hen\xfcz etkin de\u011fil. A\xe7\u0131ld\u0131\u011f\u0131nda kay\u0131tlar\u0131n\u0131z burada g\xf6r\xfcnecek.",null)
break A}w=null
break A}return w},
eQ3(d){return new B.Kp(d,null)},
eQ4(d,e){return A.Y(d,!1).aQ(A.c1(new B.bSB(e),!1,new A.dJ("/nakliye-kurye/"+e.c,null),y.H))},
eQ1(){return new B.Ko(null)},
eQ2(d){return A.Y(d,!1).aQ(A.c1(new B.bSz(),!1,D.bzc,y.H))},
a4b(d,e){var x=0,w=A.q(y.u),v,u,t,s,r,q
var $async$a4b=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:x=3
return A.h(d,$async$a4b)
case 3:q=g
A:{if(q instanceof A.F){u=q.a
t=e!=null}else{u=null
t=!1}if(t){t=A.b([],y.w)
for(s=J.N(u);s.k();){r=s.gu()
if(r.b===e)t.push(r)}t=new A.F(t,y.W)
break A}t=q
break A}v=t
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a4b,w)},
edI(d,e,f,g,h){var x,w=null,v=A.x(d),u=e.a,t=y.O,s=e.b==="courier",r=A.aL(s?C.wB:C.r1,w,w,w,w),q=A.c(e.f+" \u2192 "+e.r,w,w,w,w,w,w,w,w,w),p=e.c,o=E.ayQ().h(0,p)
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
r=A.b([A.aI(!1,w,w,w,!0,w,w,w,!0,w,w,r,w,w,w,w,h,!1,w,w,w,w,w,o,w,q,w,p?C.bY:w,w)],y.p)
if(g)r.push(new A.H(C.OM,A.c(C.c.D(B.ewx(e),"\n"),new A.e("job-facts-"+u,t),w,w,w,w,s.z,w,w,w),w))
if(!p)r.push(new A.aY(C.dJ,w,w,new A.H(D.azq,f,w),w))
return A.aR(A.y(r,C.z,w,C.d,C.e,0,C.f),w,w,w,new A.e("job-"+u,t),C.aD,w)},
bmq(d,e,f){var x=y.H
return A.up(d,A.c1(new B.bms(e,f),!1,null,x),x)},
dPq:function dPq(d){this.a=d},
dPw:function dPw(d){this.a=d},
dPG:function dPG(d){this.a=d},
dPM:function dPM(d){this.a=d},
dPV:function dPV(d){this.a=d},
dPp:function dPp(d){this.a=d},
dPv:function dPv(d){this.a=d},
dPF:function dPF(d){this.a=d},
dPL:function dPL(d){this.a=d},
dPU:function dPU(d){this.a=d},
dVa:function dVa(){},
e1J:function e1J(d){this.a=d},
e1I:function e1I(d,e){this.a=d
this.b=e},
Kp:function Kp(d,e){this.c=d
this.a=e},
bSB:function bSB(d){this.a=d},
Ko:function Ko(d){this.a=d},
bSz:function bSz(){},
FK:function FK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.$ti=i},
dhH:function dhH(d){this.a=d},
dhG:function dhG(d,e){this.a=d
this.b=e},
aPm:function aPm(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Sz:function Sz(d,e){this.c=d
this.a=e},
aOR:function aOR(d,e,f){var _=this
_.d=null
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cpQ:function cpQ(d){this.a=d},
cpT:function cpT(d,e){this.a=d
this.b=e},
cpS:function cpS(d){this.a=d},
cpU:function cpU(d){this.a=d},
cpR:function cpR(d,e,f){this.a=d
this.b=e
this.c=f},
I4:function I4(d,e,f){this.c=d
this.d=e
this.a=f},
aop:function aop(d){var _=this
_.d=d
_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.at=null
_.ax=!1
_.ay=null
_.ch=$
_.c=_.a=null},
cNZ:function cNZ(d){this.a=d},
cNH:function cNH(d,e){this.a=d
this.b=e},
cNA:function cNA(d){this.a=d},
cNB:function cNB(d){this.a=d},
cNC:function cNC(d){this.a=d},
cND:function cND(d,e){this.a=d
this.b=e},
cNG:function cNG(d,e,f){this.a=d
this.b=e
this.c=f},
cNF:function cNF(d,e){this.a=d
this.b=e},
cNE:function cNE(d,e,f){this.a=d
this.b=e
this.c=f},
cNx:function cNx(d,e,f){this.a=d
this.b=e
this.c=f},
cNW:function cNW(d){this.a=d},
cNT:function cNT(d){this.a=d},
cNL:function cNL(d,e){this.a=d
this.b=e},
cNU:function cNU(d){this.a=d},
cNK:function cNK(d,e){this.a=d
this.b=e},
cNV:function cNV(d,e){this.a=d
this.b=e},
cNJ:function cNJ(d,e){this.a=d
this.b=e},
Oo:function Oo(d,e,f){this.c=d
this.d=e
this.a=f},
bms:function bms(d,e){this.a=d
this.b=e},
aoo:function aoo(d,e,f){var _=this
_.w=_.r=_.f=_.e=_.d=null
_.x=!1
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cNd:function cNd(d,e,f){this.a=d
this.b=e
this.c=f},
cNh:function cNh(d){this.a=d},
cNi:function cNi(d,e){this.a=d
this.b=e},
cNj:function cNj(d,e){this.a=d
this.b=e},
cMy:function cMy(d){this.a=d},
cMz:function cMz(d){this.a=d},
cNb:function cNb(d){this.a=d},
cNc:function cNc(d){this.a=d},
cNk:function cNk(d,e){this.a=d
this.b=e},
cML:function cML(d,e,f){this.a=d
this.b=e
this.c=f},
cMK:function cMK(d,e,f){this.a=d
this.b=e
this.c=f},
cMG:function cMG(d,e){this.a=d
this.b=e},
cMF:function cMF(d,e){this.a=d
this.b=e},
cMH:function cMH(d,e){this.a=d
this.b=e},
cME:function cME(d,e){this.a=d
this.b=e},
cMI:function cMI(d){this.a=d},
cMJ:function cMJ(d){this.a=d},
cMM:function cMM(d,e,f){this.a=d
this.b=e
this.c=f},
cMZ:function cMZ(d,e){this.a=d
this.b=e},
cMY:function cMY(d,e){this.a=d
this.b=e},
cN_:function cN_(d,e){this.a=d
this.b=e},
cMX:function cMX(d,e,f){this.a=d
this.b=e
this.c=f},
cN0:function cN0(d,e){this.a=d
this.b=e},
cN3:function cN3(d,e){this.a=d
this.b=e},
cMW:function cMW(d,e){this.a=d
this.b=e},
cN4:function cN4(d,e){this.a=d
this.b=e},
cN5:function cN5(d,e,f){this.a=d
this.b=e
this.c=f},
cMV:function cMV(d,e,f){this.a=d
this.b=e
this.c=f},
cN6:function cN6(d,e){this.a=d
this.b=e},
cN7:function cN7(d,e){this.a=d
this.b=e},
cMU:function cMU(d,e,f){this.a=d
this.b=e
this.c=f},
cN8:function cN8(d,e){this.a=d
this.b=e},
cMT:function cMT(d,e,f){this.a=d
this.b=e
this.c=f},
cN9:function cN9(d,e,f){this.a=d
this.b=e
this.c=f},
cMS:function cMS(d){this.a=d},
cNa:function cNa(d,e){this.a=d
this.b=e},
cMR:function cMR(d,e,f){this.a=d
this.b=e
this.c=f},
cN1:function cN1(){},
cN2:function cN2(d,e,f){this.a=d
this.b=e
this.c=f},
cMP:function cMP(d,e){this.a=d
this.b=e},
cMO:function cMO(d,e){this.a=d
this.b=e},
cMQ:function cMQ(d,e){this.a=d
this.b=e},
cMN:function cMN(d,e){this.a=d
this.b=e},
aEQ:function aEQ(d,e){this.c=d
this.a=e},
av6:function av6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dIA:function dIA(d){this.a=d},
akS:function akS(d){this.a=d},
akT:function akT(d,e,f,g,h){var _=this
_.f=_.e=_.d=null
_.r=d
_.w=e
_.x=null
_.aF$=f
_.aX$=g
_.aH$=h
_.c=_.a=null},
cfd:function cfd(d){this.a=d},
cf5:function cf5(d){this.a=d},
cf6:function cf6(d,e){this.a=d
this.b=e},
cfb:function cfb(d){this.a=d},
cfa:function cfa(d){this.a=d},
cf8:function cf8(d,e){this.a=d
this.b=e},
cfc:function cfc(d){this.a=d},
cf9:function cf9(d,e,f){this.a=d
this.b=e
this.c=f},
cf7:function cf7(d,e){this.a=d
this.b=e},
a1i:function a1i(d,e){this.c=d
this.a=e},
akq:function akq(d,e,f){var _=this
_.e=_.d=null
_.f=$
_.r=null
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cbG:function cbG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cbE:function cbE(d){this.a=d},
cbF:function cbF(d){this.a=d},
cbP:function cbP(d){this.a=d},
cbL:function cbL(){},
cbM:function cbM(d){this.a=d},
cbK:function cbK(d,e){this.a=d
this.b=e},
cbN:function cbN(d){this.a=d},
cbJ:function cbJ(d,e){this.a=d
this.b=e},
cbO:function cbO(d){this.a=d},
cbI:function cbI(d,e,f){this.a=d
this.b=e
this.c=f},
cbH:function cbH(d,e){this.a=d
this.b=e},
aUb:function aUb(d,e){this.c=d
this.a=e},
d2e:function d2e(){},
d2c:function d2c(){},
d2d:function d2d(){},
a1E:function a1E(d,e){this.c=d
this.a=e},
aPU:function aPU(d,e,f){var _=this
_.d=!0
_.e=null
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cuF:function cuF(d){this.a=d},
cuI:function cuI(d){this.a=d},
cuH:function cuH(d){this.a=d},
cuG:function cuG(d,e,f){this.a=d
this.b=e
this.c=f},
awa:function awa(){},
awf:function awf(){},
awu:function awu(){},
awD:function awD(){},
awS:function awS(){},
ewY(){var x=null,w=y.N
return A.i(["evden_eve",A.a("Evden eve",x),"ofis",A.a("Ofis ta\u015f\u0131ma",x),"parca_esya",A.a("Par\xe7a e\u015fya",x),"tek_parca",A.a("Tek par\xe7a ta\u015f\u0131ma",x),"depolama",A.a("Depolama",x)],w,w)},
exn(){var x=null,w=y.N
return A.i(["evrak",A.a("Evrak",x),"kucuk_paket",A.a("K\xfc\xe7\xfck paket",x),"orta_paket",A.a("Orta paket",x),"buyuk_paket",A.a("B\xfcy\xfck paket",x),"yiyecek",A.a("Yiyecek",x),"diger",A.a("Di\u011fer",x)],w,w)},
ev6(){var x=null,w=y.N
return A.i(["created",A.a("G\xf6nderi olu\u015fturuldu",x),"accepted",A.a("Kargoya verildi",x),"in_transit",A.a("Yolda",x),"at_branch",A.a("\u015eubede",x),"out_for_delivery",A.a("Da\u011f\u0131t\u0131mda",x),"delivered",A.a("Teslim edildi",x),"delivery_failed",A.a("Teslim edilemedi",x),"returned",A.a("\u0130ade",x),"other",A.a("Di\u011fer",x)],w,w)},
f_z(d){var x,w=d.c
if(w==="issue"){w=A.b([],y.s)
x=d.e
if(x!=null)w.push(x)
return w}if(d.b==="moving"){switch(w){case"agreed":w=D.b6m
break
case"unloaded":w=F.FP
break
default:w=C.k
break}return w}A:{if("at_dropoff"===w||"delivering"===w){w=D.b2j
break A}w=C.k
break A}return w},
f6N(d,e,f){var x,w=null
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
break A}x=E.ayQ().h(0,f)
if(x==null)x=f
break A}return x},
id(d){var x=d.V(y.V)
x=x==null?null:x.f
return x==null?C.arr:x}},D,E,O,P,F,Q
J=c[1]
A=c[0]
C=c[2]
G=c[140]
H=c[147]
I=c[148]
K=c[283]
L=c[191]
M=c[246]
N=c[243]
B=a.updateHolder(c[35],B)
D=c[290]
E=c[74]
O=c[291]
P=c[84]
F=c[247]
Q=c[78]
B.Kp.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.d
A:{x=C.a90===t
if(x){w="tracking.nakliyem"
break A}if(C.JL===t){w="tracking.kuryeNerede"
break A}if(C.JK===t){w="tracking.kargomNerede"
break A}if(C.JM===t||C.JO===t){w="tracking.isletmeOperasyonu"
break A}if(C.JJ===t||C.JN===t){w="tracking.gorevlerim"
break A}w=u}v=A.l(d).e
v===$&&A.d()
w=A.cD(u,C.ab,u,u,u,u,!1,u,A.c(A.k(v,w,u),u,u,u,u,u,u,u,u,u),56,1200)
B:{if(x||C.JL===t){s.toString
x=new B.Sz(s,u)
break B}if(C.JK===t){x=D.aa1
break B}if(C.JM===t||C.JO===t){x=new B.a1i(s,u)
break B}if(C.JJ===t||C.JN===t){x=new B.a1E(s,u)
break B}x=u}return new A.c_(w,new A.cR(x,1200,!0,u),u,new A.e("tracking-"+t.c,y.O))}}
B.Ko.prototype={
n(d){var x,w,v,u,t,s,r=null,q=C.h.bW(0,0,4),p=A.l(d).e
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
return new H.ko(5,q,new A.c_(A.cD(r,C.ab,r,r,r,new A.j0(A.b([w,v,u,t,A.e7(r,r,new A.e("tab-driver",x),A.k(s,"tracking.gorevlerim",r))],y.p),r,r,r),!1,r,p,56,1200),new A.cR(D.bHF,1200,!0,r),r,D.cuT),r)}}
B.FK.prototype={
n(d){return A.bR(new B.dhH(this),this.c,this.$ti.i("U<u<1>>"))}}
B.aPm.prototype={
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
t.push(A.ax(!1,A.c(A.a("Teslimi onayla",u),u,u,u,u,u,u,u,u,u),C.t,u,u,D.cvB,u,u,u,r,u,u))}r=v.d?u:v.f
t.push(A.cv(!1,A.c(A.a("Hasar bildir",u),u,u,u,u,u,u,u,u,u),u,u,u,D.bYG,u,u,u,r,u,u))
x.push(A.a5(C.x,t,C.y,u,8,8))}return A.aR(new A.H(C.K,A.y(x,C.m,u,C.d,C.e,8,C.f),u),u,u,u,D.c0w,C.B,u)}}
B.Sz.prototype={
B(){return new B.aOR(null,null,null)}}
B.aOR.prototype={
T(){var x,w=this
w.bcB()
if(w.d==null){x=w.c
x.toString
w.d=B.id(x).auA(w.a.c)}},
Cp(){return this.j(new B.cpQ(this))},
n(d){var x,w=this,v=null,u=w.a.c==="courier",t=u&&A.ayz(A.iO(d),"courier",!1),s=w.d,r=u?A.a("Hen\xfcz kurye talebiniz yok.",v):A.a("Hen\xfcz nakliye talebiniz yok.",v)
if(t){x=A.l(d).e
x===$&&A.d()
x=A.c(A.k(x,"tracking.kuryemHazirlaniyor",v),D.ces,v,v,v,v,v,v,v,v)}else{x=w.a.c
x=new G.In(A.cu(C.aG,new A.e("new-"+x,y.O),A.c(u?A.a("Yeni kurye talebi",v):A.a("Yeni nakliye / ta\u015f\u0131nma talebi",v),v,v,v,v,v,v,v,v,v),new B.cpT(w,d),v),v)}return new B.FK(s,r,new B.cpU(w),new A.H(C.am,x,v),v,y.T)}}
B.I4.prototype={
B(){return new B.aop(new A.c8(null,y.o))}}
B.aop.prototype={
ga5u(){var x,w=this.e
if(w===$){x=this.a.d
x=x==null?null:x.f
x=x==null?C.A:new A.ah(x,C.D,C.C)
w=this.e=new A.M(x,$.I())}return w},
ga5t(){var x,w=this.f
if(w===$){x=this.a.d
x=x==null?null:x.w
x=x==null?C.A:new A.ah(x,C.D,C.C)
w=this.f=new A.M(x,$.I())}return w},
ga2p(){var x,w=this.r
if(w===$){x=this.a.d
x=x==null?null:x.r
x=x==null?C.A:new A.ah(x,C.D,C.C)
w=this.r=new A.M(x,$.I())}return w},
ga2o(){var x,w=this.w
if(w===$){x=this.a.d
x=x==null?null:x.x
x=x==null?C.A:new A.ah(x,C.D,C.C)
w=this.w=new A.M(x,$.I())}return w},
ga8n(){var x,w=this.x
if(w===$){x=this.a.d
x=x==null?null:x.ay
x=x==null?C.A:new A.ah(x,C.D,C.C)
w=this.x=new A.M(x,$.I())}return w},
ga5E(){var x,w=this.y
if(w===$){x=this.a.d
x=x==null?null:x.Q
x=x==null?C.A:new A.ah(x,C.D,C.C)
w=this.y=new A.M(x,$.I())}return w},
ga8T(){var x,w=this.z
if(w===$){x=this.a.d
x=x==null?null:x.at
x=x==null?C.A:new A.ah(x,C.D,C.C)
w=this.z=new A.M(x,$.I())}return w},
grB(){var x,w,v=this,u=v.Q
if(u===$){x=A.J(y.N,y.z)
w=v.a.d
w=w==null?null:w.ax
if(w!=null)x.v(0,w)
v.Q!==$&&A.aC()
v.Q=x
u=x}return u},
gK9(){var x,w=this.as
if(w===$){x=this.a.d
w=this.as=x==null?null:x.as}return w},
aPR(){var x,w,v,u,t,s=this,r=[]
for(x=[s.ga5u(),s.ga5t(),s.ga2p(),s.ga2o(),s.ga8n(),s.ga5E(),s.ga8T()],w=x.length,v=0;v<w;++v)r.push(x[v].a.a)
for(x=s.grB(),x=new A.al(x,A.K(x).i("al<1,2>")).gK(0);x.k();){u=x.d
w=u.b
if(w!=null){t=J.nj(w)
t=!t.A(w,"")&&!t.A(w,!1)}else t=!1
if(t)r.push(u.a+"="+A.f(w))}r.push(s.gK9())
x=s.at
r.push(x==null?null:x.a)
x=s.at
r.push(x==null?null:x.b)
return C.c.D(r,"\x00")},
ac(){var x,w,v=this
v.an()
x=v.a.d
v.at=x==null?null:x.y
x=v.grB()
w=v.a.c==="courier"?"package_type":"move_type"
x.bS(w,new B.cNZ(v))
w=v.aPR()
v.ch!==$&&A.cp()
v.ch=w},
q(){var x,w,v,u,t=this
for(x=[t.ga5u(),t.ga5t(),t.ga2p(),t.ga2o(),t.ga8n(),t.ga5E(),t.ga8T()],w=x.length,v=0;v<w;++v){u=x[v]
u.F$=$.I()
u.E$=0}t.N()},
a8z(){var x=0,w=A.q(y.H),v,u=this,t
var $async$a8z=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.egk(),$async$a8z)
case 3:t=e
if(u.c==null){x=1
break}u.j(new B.cNH(u,t))
case 1:return A.o(v,w)}})
return A.p($async$a8z,w)},
Vy(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Vy=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(!u.d.gak().ek()){x=1
break}if(u.a.c!=="courier"&&u.gK9()==null){u.j(new B.cNA(u))
x=1
break}u.j(new B.cNB(u))
t=C.b.t(u.ga5u().a.a)
s=C.b.t(u.ga5t().a.a)
r=u.at
q=r==null
p=q?null:r.a
r=q?null:r.b
q=C.b.t(u.ga2p().a.a)
o=C.b.t(u.ga2o().a.a)
n=u.gK9()
n=n==null?null:n.aW().bd()
m=C.b.t(u.ga8T().a.a)
l=C.b.t(u.ga8n().a.a)
k=C.b.t(u.ga5E().a.a)
if(k.length===0)k=null
j=A.i(["pickup_area",t,"pickup_address",s,"pickup_lat",p,"pickup_lng",r,"dropoff_area",q,"dropoff_address",o,"scheduled_at",n,"time_window",m,"note",l,"contact_phone",k,"details",u.grB()],y.N,y.z)
k=u.c
k.toString
i=B.id(k)
t=u.a
s=t.d
x=s==null?3:5
break
case 3:x=6
return A.h(i.aVw(t.c,j),$async$Vy)
case 6:x=4
break
case 5:x=7
return A.h(i.b3t(s.a,j),$async$Vy)
case 7:case 4:h=e
if(u.c==null){x=1
break}u.j(new B.cNC(u))
if(h instanceof A.F){t=u.c
t.toString
A.Y(t,!1).a1(!0)}else u.j(new B.cND(u,h))
case 1:return A.o(v,w)}})
return A.p($async$Vy,w)},
Vz(d,e,f,g,h,i,j){var x=null
return new A.H(C.aD,A.eV(x,!1,d,A.W(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,e,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),x,!1,x,x,x,new A.e(f,y.O),g,x,h,x,!1,x,x,x,x,x,x,C.p,C.q,x,new B.cNG(j,i,e)),x)},
aPS(d,e,f){return this.Vz(d,e,f,null,1,2,!0)},
aPT(d,e,f,g,h){return this.Vz(d,e,f,null,g,h,!0)},
bX0(d,e,f,g){return this.Vz(d,e,f,null,1,2,g)},
bX1(d,e,f,g,h){return this.Vz(d,e,f,g,1,2,h)},
bX2(d,e,f,g,h){return this.Vz(d,e,f,null,g,2,h)},
a8o(d,e){var x=null
return A.cQ(C.B,x,new A.e("job-"+d,y.O),new B.cNF(this,d),x,A.c(e,x,x,x,x,x,x,x,x,x),J.t(this.grB().h(0,d),!0))},
a2v(d,e,f){var x,w=null,v=this.grB().h(0,d)
v=v==null?w:J.ak(v)
x=f?C.a6:w
return new A.H(C.aD,A.eV(w,!1,w,A.W(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,v,w,new A.e("job-"+d,y.O),x,w,1,w,!1,new B.cNx(this,d,f),w,w,w,w,w,C.p,C.q,w,w),w)},
Hg(d,e){return this.a2v(d,e,!1)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n="\u0130l / il\xe7e",m="A\xe7\u0131k adres",l=p.grB(),k=A.a6(l.h(0,"move_type")),j=p.a
if(j.d!=null)j=A.a("Talebi d\xfczenle",o)
else j=j.c==="courier"?A.a("Kurye talebi",o):A.a("Nakliye / ta\u015f\u0131nma talebi",o)
x=Math.max(16,(A.be(d,C.b3,y.q).w.a.a-720)/2)
w=y.p
v=A.b([],w)
u=y.I
if(p.a.c==="courier"){l=A.a6(l.h(0,"package_type"))
t=A.l(d).e
t===$&&A.d()
t=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(t,"tracking.paketTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(s=B.exn(),s=new A.al(s,A.K(s).i("al<1,2>")).gK(0),r=y.r;s.k();){q=s.d
u.push(new A.au(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.E,o,r))}v.push(A.bG(t,l,!0,u,D.bUB,new B.cNT(p),y.N))}else{l=A.l(d).e
l===$&&A.d()
l=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(l,"tracking.tasimaTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(t=B.ewY(),t=new A.al(t,A.K(t).i("al<1,2>")).gK(0),s=y.r;t.k();){q=t.d
u.push(new A.au(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}v.push(A.bG(l,k,!0,u,D.bZt,new B.cNU(p),y.N))}v.push(C.w)
v.push(A.c(A.a("Al\u0131nacak adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aPS(p.ga5u(),A.a(n,o),"job-pickup-area"))
v.push(p.aPT(p.ga5t(),A.a(m,o),"job-pickup-address",2,5))
v.push(new A.aY(C.E,o,o,A.cB(C.Fc,D.cuw,A.c(p.at==null?A.a("Al\u0131m noktas\u0131 i\xe7in konumumu kullan (iste\u011fe ba\u011fl\u0131)",o):A.a("Al\u0131m konumu eklendi",o),o,o,o,o,o,o,o,o,o),p.gbYB(),o),o))
v.push(A.c(A.a("Teslim edilecek adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aPS(p.ga2p(),A.a(n,o),"job-dropoff-area"))
v.push(p.aPT(p.ga2o(),A.a(m,o),"job-dropoff-address",2,5))
if(p.a.c==="courier")C.c.v(v,A.b([p.a2v("weight_kg",A.a("Yakla\u015f\u0131k a\u011f\u0131rl\u0131k (kg)",o),!0),p.Hg("size",A.a("Boyut (\xf6r. ayakkab\u0131 kutusu)",o))],w))
else{l=A.b([],w)
if(k==="evden_eve"||k==="ofis")l.push(p.Hg("rooms",A.a("Oda say\u0131s\u0131 / yakla\u015f\u0131k e\u015fya miktar\u0131",o)))
if(k==="tek_parca"||k==="parca_esya")l.push(p.Hg("item",A.a("Ta\u015f\u0131nacak e\u015fya",o)))
if(k==="depolama")l.push(p.Hg("storage_duration",A.a("Depolama s\xfcresi",o)))
l.push(p.a2v("floor_from",A.a("Al\u0131m kat\u0131",o),!0))
l.push(p.a8o("elevator_from",A.a("Al\u0131m adresinde asans\xf6r var",o)))
l.push(p.a2v("floor_to",A.a("Teslim kat\u0131",o),!0))
l.push(p.a8o("elevator_to",A.a("Teslim adresinde asans\xf6r var",o)))
l.push(p.Hg("access",A.a("Bina / ara\xe7 eri\u015fim notu",o)))
l.push(p.a8o("packing",A.a("Paketleme gerekli",o)))
l.push(p.a8o("assembly",A.a("Montaj / demontaj gerekli",o)))
l.push(p.Hg("fragile",A.a("\xd6zel veya hassas e\u015fya",o)))
C.c.v(v,l)}if(p.gK9()==null)l=p.a.c==="courier"?A.a("Al\u0131m zaman\u0131 (iste\u011fe ba\u011fl\u0131)",o):A.a("Ta\u015f\u0131nma tarihi se\xe7in",o)
else l=B.a4l(p.gK9())
v.push(A.aI(!1,C.B,o,o,!0,o,o,o,!0,o,D.cn1,L.dc,o,o,o,o,new B.cNV(p,d),!1,o,o,o,o,o,o,o,A.c(l,o,o,o,o,o,o,o,o,o),o,o,o))
v.push(p.bX0(p.ga8T(),A.a("Tercih edilen saat aral\u0131\u011f\u0131 (\xf6r. 09:00-12:00)",o),"job-window",!1))
v.push(p.bX1(p.ga5E(),A.a("\u0130leti\u015fim telefonu (+90\u2026; i\u015fletme yaln\u0131zca anla\u015fmadan sonra g\xf6r\xfcr)",o),"job-phone",C.dF,!1))
v.push(p.bX2(p.ga8n(),A.a("A\xe7\u0131klama",o),"job-note",3,!1))
l=p.ay
if(l!=null)v.push(new A.H(C.aD,A.c(l,D.c3y,o,o,o,o,A.ck(o,o,A.x(d).ax.fy,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o))
l=p.ax?o:p.gbX_()
v.push(A.ax(!1,A.c(p.a.d==null?A.a("Talebi olu\u015ftur",o):A.a("Kaydet",o),o,o,o,o,o,o,o,o,o),C.t,o,o,D.cht,o,o,o,l,o,o))
return Q.el8(o,A.pd(o,A.bs(v,o,o,new A.aA(x,16,x,16),o,o,!1,!1),p.d),new B.cNW(p),o,1/0,!1,j)}}
B.Oo.prototype={
B(){return new B.aoo(null,null,null)}}
B.aoo.prototype={
T(){this.bd1()
if(this.d==null)this.lQ()},
q(){var x=this.f
if(x!=null)x.a_()
x=this.r
if(x!=null)x.a_()
this.bd2()},
lQ(){return this.bDT()},
bDT(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$lQ=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
x=3
return A.h(B.id(q).b39(u.a.c),$async$lQ)
case 3:t=e
if(u.c==null){x=1
break}r.a=null
q=!1
if(t instanceof A.F){s=t.a
if(s.d==="customer")if(s.b==="courier")q=s.c==="searching"&&s.ch==null
else q=D.bEp.l(0,s.c)}x=q?4:5
break
case 4:q=u.c
q.toString
p=r
x=6
return A.h(B.id(q).qA(u.a.c),$async$lQ)
case 6:p.a=e
case 5:if(u.c==null){x=1
break}u.j(new B.cNd(r,u,t))
u.bWZ()
case 1:return A.o(v,w)}})
return A.p($async$lQ,w)},
bWZ(){var x,w,v,u,t=this,s=t.d
A:{if(s instanceof A.F){x=s.a
w=x
break A}w=null
break A}v=t.f
if(v!=null)v.a_()
v=w!=null
if(v){u=w.c
u=!(u==="delivered"||u==="failed"||u==="completed"||u==="cancelled")}else u=!1
if(u)t.f=A.cz(C.jb,t.gVw())
u=!1
if(v)if(w.d==="driver")if(w.p1){w=w.c
w=!(w==="delivered"||w==="failed"||w==="completed"||w==="cancelled")}else w=u
else w=u
else w=u
if(w){if(t.r==null){t.Jr()
t.r=A.y8(C.ap,new B.cNh(t))}}else{w=t.r
if(w!=null)w.a_()
t.r=null}},
Jr(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Jr=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.egk(),$async$Jr)
case 3:p=e
o=u.c
if(o==null){x=1
break}x=p instanceof A.t3?4:6
break
case 4:t=p.a
s=p.b
r=p.c
x=7
return A.h(B.id(o).b16(u.a.c,t,s,r),$async$Jr)
case 7:q=e
if(u.c==null){x=1
break}u.j(new B.cNi(u,q))
x=5
break
case 6:u.j(new B.cNj(u,p))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Jr,w)},
lP(d,e){return this.bfl(d,e)},
bfl(d,e){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$lP=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:u.j(new B.cMy(u))
x=3
return A.h(d.$0(),$async$lP)
case 3:t=g
if(u.c==null){x=1
break}u.j(new B.cMz(u))
s=u.c
s.toString
if(t instanceof A.F)r=e
else{r=B.G0(t)
if(r==null)r=""}A.ac(s,r)
r=u.r
if(r!=null)r.a_()
u.r=null
x=4
return A.h(u.lQ(),$async$lP)
case 4:case 1:return A.o(v,w)}})
return A.p($async$lP,w)},
apA(d,e,f){var x,w=null,v=this.c
v.toString
x=A.l(v).e
x===$&&A.d()
return A.h9(v,!1,A.k(x,"tracking.onayla",w),!1,D.c6N,w,w,"",e,!1,500,3,w,f,O.a9w,d)},
apz(d,e){return this.apA(d,e,5)},
Ka(d){return this.bq_(d)},
bq_(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Ka=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(u.apA(A.a("Teslim kodu",null),A.a("Al\u0131c\u0131n\u0131n s\xf6yledi\u011fi 6 haneli kod",null),6),$async$Ka)
case 3:n=f
if(n==null||u.c==null){x=1
break}u.j(new B.cNb(u))
t=u.c
t.toString
x=4
return A.h(B.id(t).aWj(d.a,n),$async$Ka)
case 4:s=f
if(u.c==null){x=1
break}u.j(new B.cNc(u))
t=u.c
t.toString
A:{r=s instanceof A.F
q=null
if(r){q=s.a
p=q
p=p==null}else p=!1
if(p){p=A.a("Paket teslim edildi.",null)
break A}o=null
p=!1
if(r)if(q!=null){o=q==null?A.cg(q):q
p=o>0}if(p){p=A.a("Kod yanl\u0131\u015f. Kalan deneme: {n}",A.i(["n",o],y.N,y.X))
break A}if(r){p=A.a("\xc7ok fazla yanl\u0131\u015f deneme yap\u0131ld\u0131. 15 dakika sonra yeniden deneyin.",null)
break A}p=B.G0(s)
if(p==null)p=""
break A}A.ac(t,p)
x=5
return A.h(u.lQ(),$async$Ka)
case 5:case 1:return A.o(v,w)}})
return A.p($async$Ka,w)},
V_(d){return this.bUg(d)},
bUg(d){var x=0,w=A.q(y.H),v=this,u,t,s,r
var $async$V_=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.cS(r,null,"share-consent",A.k(s,"tracking.paylasimiBaslat",null),!1,t,u),$async$V_)
case 4:x=f?2:3
break
case 2:x=5
return A.h(v.lP(new B.cNk(v,d),A.a("Konum payla\u015f\u0131m\u0131 ba\u015flad\u0131.",null)),$async$V_)
case 5:case 3:return A.o(null,w)}})
return A.p($async$V_,w)},
GE(d){return this.bjv(d)},
bjv(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$GE=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
q=B.id(q)
t=u.a.d
if(t==null){t=d.ch
t.toString}x=3
return A.h(q.b2f(t),$async$GE)
case 3:s=f
q=u.c
if(q==null){x=1
break}if(!(s instanceof A.F)){r=B.G0(s)
A.ac(q,r==null?"":r)
x=1
break}q=A.dv(s.a.a)
r.a=q==null?null:q.a
r.b=null
q=u.c
q.toString
x=6
return A.h(A.bA(!0,new B.cML(r,u,s),q,y.y),$async$GE)
case 6:x=f===!0&&r.a!=null?4:5
break
case 4:x=7
return A.h(u.lP(new B.cMM(r,u,d),A.a("Atama yap\u0131ld\u0131.",null)),$async$GE)
case 7:case 5:case 1:return A.o(v,w)}})
return A.p($async$GE,w)},
n(d){var x,w=null,v=this.d,u=this.a.c,t=A.l(d).e
t===$&&A.d()
t=A.cD(w,C.ab,w,w,w,w,!1,w,A.c(A.k(t,"tracking.isAyrintisi",w),w,w,w,w,w,w,w,w,w),56,1200)
A:{if(v==null){x=C.aL
break A}if(v instanceof A.F){x=this.bWY(d,v.a)
break A}x=B.G0(v)
x=A.bs(A.b([new A.ex(x==null?"":x,C.N,w,w,w)],y.p),w,w,C.K,w,w,!1,!1)
break A}return new A.c_(t,new A.cR(x,1200,!1,w),w,new A.e("job-detail-"+u,y.O))},
bWY(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.x(d),f=a0.d,e=f==="driver"
if(e){x=a0.b==="courier"?D.bcg:D.bdp
x=x.h(0,a0.c)
w=x==null?C.k:x}else w=f==="business"?B.f_z(a0):C.k
x=a0.c
v=E.ayQ().h(0,x)
if(v==null)v=x
u=g.ok
t=y.p
v=A.b([A.c(v,D.bWw,h,h,h,h,u.f,h,h,h)],t)
s=a0.b
r=s==="courier"
if(r)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q)v.push(new A.H(C.bA,A.c(a0.fx?A.a("Paket teslim al\u0131nd\u0131",h):A.a("Paket hen\xfcz teslim al\u0131nmad\u0131",h),D.c4j,h,h,h,h,h,h,h,h),h))
v.push(C.o)
v.push(A.c(a0.f+" \u2192 "+a0.r,h,h,h,h,h,h,h,h,h))
q=a0.w
if(q!=null)v.push(A.c(A.a("Al\u0131m: {pickupAddress}",A.i(["pickupAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.x
if(q!=null)v.push(A.c(A.a("Teslim: {dropoffAddress}",A.i(["dropoffAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
for(q=B.ewx(a0),p=q.length,o=0;o<q.length;q.length===p||(0,A.v)(q),++o)v.push(A.c(q[o],h,h,h,h,h,h,h,h,h))
q=a0.CW
if(q!=null)v.push(A.c(A.a("\u0130\u015fletme: {businessName}",A.i(["businessName",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dx
if(q!=null||a0.db!=null)v.push(A.c(A.a("Ara\xe7: {x}",A.i(["x",new A.d7(A.b([a0.db,q],y.m),y.v).D(0," \xb7 ")],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dy
if(q!=null)v.push(A.c(A.a("Anla\u015f\u0131lan \xfccret: {x}",A.i(["x",B.edW(q,a0.fr)],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.id
if(q!=null)v.push(A.c(A.a("\u0130ptal gerek\xe7esi: {cancelReason}",A.i(["cancelReason",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.k4
if(q!=null){q=A.c(A.a("Teslim kodu: {x}",A.i(["x",q],y.N,y.X)),h,h,h,h,h,u.w,h,h,h)
v.push(A.aR(A.aI(!1,h,h,h,!0,h,h,h,!0,h,h,N.Rw,h,h,h,h,h,!1,h,h,h,h,h,A.c(A.a("Bu kodu yaln\u0131zca paketi teslim alacak ki\u015fiye verin. Kurye bu kodu girmeden paketi teslim edilmi\u015f g\xf6steremez.",h),h,h,h,h,h,h,h,h,h),h,q,h,h,h),h,h,h,D.clj,h,h))}if(!r&&x==="completed")C.c.v(v,A.b([C.F,new B.aPm(a0,i.x,new B.cMZ(i,a0),new B.cN_(i,a0),h)],t))
v.push(C.F)
v.push(new B.aEQ(a0,h))
if(e)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q){q=A.b([C.o],t)
p=a0.p1
if(!p&&!D.bEv.l(0,x)){n=A.l(d).e
n===$&&A.d()
n=A.c(A.k(n,"tracking.konumPaylasiminiBaslat",h),h,h,h,h,h,h,h,h,h)
q.push(A.cu(D.aGC,D.cte,n,i.x?h:new B.cN0(i,a0),h))}if(p){p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.konumPaylasiminiDurdur",h),h,h,h,h,h,h,h,h,h)
q.push(A.bX(D.aHz,D.c58,p,i.x?h:new B.cN3(i,a0),h))}p=i.w
if(p!=null)q.push(new A.H(C.bA,A.c(p,K.a9u,h,h,h,h,h,h,h,h),h))
C.c.v(v,q)}if(w.length!==0){q=A.b([],t)
for(p=w.length,n=y.O,o=0;o<w.length;w.length===p||(0,A.v)(w),++o){m=w[o]
if(i.x)l=h
else l=r&&m==="delivered"?new B.cN4(i,a0):new B.cN5(i,a0,m)
q.push(A.dZ(A.c(B.f6N(s,x,m),h,h,h,h,h,h,h,h,h),new A.e("step-"+m,n),l))}C.c.v(v,A.b([C.w,A.a5(C.x,q,C.y,h,8,8)],t))}v.push(C.w)
s=A.b([],t)
q=f==="business"
if(q&&D.bCE.l(0,x)){p=i.x?h:new B.cN6(i,a0)
s.push(A.cv(!1,A.c(a0.cx?A.a("Atamay\u0131 de\u011fi\u015ftir",h):A.a("S\xfcr\xfcc\xfc / kurye ata",h),h,h,h,h,h,h,h,h,h),h,h,h,D.bYg,h,h,h,p,h,h))}if(e||q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")&&x!=="issue"
else e=!1
if(e){e=i.x?h:new B.cN7(i,a0)
p=A.l(d).e
p===$&&A.d()
s.push(A.cv(!1,A.c(A.k(p,"tracking.sorunGecikmeBildir",h),h,h,h,h,h,h,h,h,h),h,h,h,D.cpl,h,h,h,e,h,h))}e=f==="customer"
if(e&&a0.ok){p=i.x?h:new B.cN8(i,a0)
n=A.l(d).e
n===$&&A.d()
s.push(A.cv(!1,A.c(A.k(n,"tracking.talebiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.crY,h,h,h,p,h,h))}if(e&&a0.ch==null&&D.bCj.l(0,x)){e=A.l(d).e
e===$&&A.d()
s.push(A.cv(!1,A.c(A.k(e,"tracking.talebiDuzenle",h),h,h,h,h,h,h,h,h,h),h,h,h,D.c0G,h,h,h,new B.cN9(i,d,a0),h,h))}if(q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else e=!1
if(e){e=i.x?h:new B.cNa(i,a0)
x=A.l(d).e
x===$&&A.d()
s.push(A.cv(!1,A.c(A.k(x,"tracking.isiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.civ,h,h,h,e,h,h))}v.push(A.a5(C.x,s,C.y,h,8,8))
k=i.e
if(k instanceof A.F){j=k.a
e=A.l(d).e
e===$&&A.d()
t=A.b([C.F,A.c(A.k(e,"tracking.teklifler",h),h,h,h,h,h,u.w,h,h,h)],t)
e=J.b2(j)
if(e.gab(j)){x=A.l(d).e
x===$&&A.d()
t.push(A.c(A.k(x,"tracking.henuzTeklifYok",h),h,h,h,h,h,h,h,h,h))}if(r&&e.a7(j,new B.cN1()))t.push(A.c(A.a("\xdccreti kurye i\u015fletmesi belirler; \xf6demeyi do\u011frudan i\u015fletmeye yapars\u0131n\u0131z. Talebi d\xfczenlerseniz bekleyen teklifler ge\xe7ersiz olur.",h),D.bYJ,h,h,h,h,h,h,h,h))
t.push(A.bf(j,new B.cN2(i,a0,d),y.t))
C.c.v(v,t)}v.push(C.F)
e=A.l(d).e
e===$&&A.d()
v.push(A.c(A.k(e,"tracking.durumGecmisi",h),h,h,h,h,h,u.w,h,h,h))
for(e=a0.RG,x=A.a4(e).i("cP<1>"),e=new A.cP(e,x),e=new A.aD(e,e.gH(0),x.i("aD<aj.E>")),x=x.i("aj.E");e.k();){u=e.d
if(u==null)u=x.a(u)
t=u.d
if(t==null){t=u.b
s=E.ayQ().h(0,t)
t=s==null?t:s}t=A.c(t,h,h,h,h,h,h,h,h,h)
s=B.a4l(u.e)
switch(u.c){case"customer":u=A.a("M\xfc\u015fteri",h)
break
case"business":u=A.a("\u0130\u015fletme",h)
break
case"driver":u=A.a("S\xfcr\xfcc\xfc/kurye",h)
break
default:u=A.a("Sistem",h)
break}v.push(A.aI(!1,C.B,!0,h,!0,h,h,h,!0,h,h,D.aHX,h,h,h,h,h,!1,h,h,h,h,h,A.c(s+" \xb7 "+u,h,h,h,h,h,h,h,h,h),h,t,h,h,h))}return A.bs(v,h,h,C.K,h,h,!1,!1)}}
B.aEQ.prototype={
n(d){var x,w,v,u,t=null,s=A.x(d),r=this.c,q=r.R8,p=r.c
if(p==="delivered"||p==="failed"||p==="completed"||p==="cancelled")return A.c(A.a("\u0130\u015f kapand\u0131; konum payla\u015f\u0131m\u0131 sona erdi.",t),D.c8a,t,t,t,t,t,t,t,t)
if(q==null||!q.a)return A.c(r.b==="courier"?A.a("Kurye g\xf6revi kabul edip konum payla\u015f\u0131m\u0131n\u0131 ba\u015flatt\u0131\u011f\u0131nda kuryenin size do\u011fru geli\u015fini burada g\xf6receksiniz.",t):A.a("S\xfcr\xfcc\xfc g\xf6reve ba\u015flay\u0131p konum payla\u015f\u0131m\u0131n\u0131 a\xe7t\u0131\u011f\u0131nda arac\u0131n konumunu burada g\xf6receksiniz.",t),D.c3u,t,t,t,t,t,t,t,t)
x=q.b
if(x==null)return A.c(A.a("Konum payla\u015f\u0131m\u0131 a\xe7\u0131k; hen\xfcz konum al\u0131nmad\u0131.",t),D.ceC,t,t,t,t,t,t,t,t)
p=q.e==="pickup"
w=p?r.y:r.z
r=q.c
v=y.N
u=y.X
r=A.b([new A.aF(t,260,new B.av6(x,w,D.b1T,t),t),C.o,A.c(A.a("Son konum: {x} ({x2})",A.i(["x",B.a4l(r),"x2",B.eUc(r)],v,u)),D.c8W,t,t,t,t,t,t,t,t)],y.p)
if(q.d)r.push(A.c(A.a("Konum g\xfcncel de\u011fil: son g\xfcncellemeden bu yana yeni konum gelmedi.",t),D.ctF,t,t,t,t,A.ck(t,t,s.ax.fy,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
r.push(A.c(p?A.a("Hedef: al\u0131m adresi",t):A.a("Hedef: teslimat adresi",t),t,t,t,t,t,t,t,t,t))
p=q.f
if(p!=null)r.push(A.c(A.a("Kalan ku\u015f u\xe7u\u015fu mesafe: {distanceKm} km",A.i(["distanceKm",p],v,u)),t,t,t,t,t,t,t,t,t))
p=q.r
if(p!=null)r.push(A.c(A.a("Tahmini var\u0131\u015f: yakla\u015f\u0131k {etaMinutes} dk (kesin de\u011fildir)",A.i(["etaMinutes",p],v,u)),D.cja,t,t,t,t,t,t,t,t))
p=q.w
if(p!=null)r.push(A.c(p,t,t,t,t,t,s.ok.Q,t,t,t))
return A.y(r,C.m,D.cwW,C.d,C.e,0,C.f)}}
B.av6.prototype={
n(d){return A.bR(new B.dIA(this),A.bk(d).acv(),y.A)}}
B.akS.prototype={
B(){var x=$.I()
return new B.akT(new A.M(C.A,x),new A.M(C.A,x),null,null,null)}}
B.akT.prototype={
jz(){this.j(new B.cfd(this))},
T(){var x,w=this
w.bci()
if(w.d==null){x=w.c
x.toString
w.d=B.id(x).YB()}if(w.e==null){x=w.c
x.toString
w.e=B.id(x).aUb()}},
q(){var x=this.r,w=$.I()
x.F$=w
x.E$=0
x=this.w
x.F$=w
x.E$=0
this.bcj()},
a8m(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a8m=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(u.f==null||C.b.t(u.r.a.a).length===0){u.j(new B.cf5(u))
x=1
break}t=u.c
t.toString
t=B.id(t)
s=u.f
s.toString
x=3
return A.h(t.aRY(s,C.b.t(u.r.a.a),C.b.t(u.w.a.a)),$async$a8m)
case 3:r=e
if(u.c==null){x=1
break}u.j(new B.cf6(u,r))
case 1:return A.o(v,w)}})
return A.p($async$a8m,w)},
n(d){var x,w=this,v=null,u=A.x(d),t=w.d,s=A.a("\u0130zledi\u011finiz g\xf6nderi yok.",v),r=A.c(A.a("Kargo firmalar\u0131 canl\u0131 ara\xe7 konumu vermez: burada yaln\u0131zca firman\u0131n tarama olaylar\u0131 (son nokta ve zaman) g\xf6sterilir.",v),D.coU,v,v,v,v,v,v,v,v),q=A.bR(new B.cfb(w),w.e,y.U),p=A.l(d).e
p===$&&A.d()
p=A.a_(v,C.k,!1,v,!0,C.n,v,A.a0(),w.r,v,v,v,v,v,2,A.W(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.k(p,"tracking.takipNumarasi",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.l,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.czl,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.r,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)
x=A.l(d).e
x===$&&A.d()
x=A.b([r,C.w,q,C.w,p,C.w,A.a_(v,C.k,!1,v,!0,C.n,v,A.a0(),w.w,v,v,v,v,v,2,A.W(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.k(x,"tracking.adIstegeBagli",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.l,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.coi,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.r,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)],y.p)
r=w.x
if(r!=null)x.push(A.c(r,D.cjA,v,v,v,v,A.ck(v,v,u.ax.fy,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
x.push(C.o)
r=A.l(d).e
r===$&&A.d()
x.push(A.ax(!1,A.c(A.k(r,"tracking.gonderiyiIzle",v),v,v,v,v,v,v,v,v,v),C.t,v,v,D.cq_,v,v,v,w.gbWX(),v,v))
return new B.FK(t,s,new B.cfc(w),A.aR(new A.H(C.a9,A.y(x,C.m,v,C.d,C.e,0,C.f),v),v,v,v,v,v,v),v,y.R)}}
B.a1i.prototype={
B(){return new B.akq(null,null,null)}}
B.akq.prototype={
gxO(){var x,w=this.f
if(w===$){x=this.a.c
w=this.f="open_"+(x==null?"moving":x)}return w},
T(){var x,w=this
w.bcd()
if(w.d==null){x=w.c
x.toString
w.d=P.mR(x).M_()}},
lQ(){var x,w,v=this,u=v.e
if(u==null)return
x=v.c
x.toString
w=B.id(x)
switch(v.gxO()){case"open_moving":x=w.auZ(u,"moving")
break
case"open_courier":x=w.auZ(u,"courier")
break
case"active":x=B.a4b(w.ard(u,!0),v.a.c)
break
default:x=B.a4b(w.ard(u,!1),v.a.c)
break}v.r=x},
Vx(d){return this.bGu(d)},
bGu(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Vx=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:q=$.I()
p=new A.M(C.A,q)
o=new A.M(C.A,q)
q=u.c
q.toString
x=3
return A.h(A.bA(!0,new B.cbG(u,p,o,d),q,y.y),$async$Vx)
case 3:if(f!==!0||u.c==null){x=1
break}t=A.iA(p.a.a)
if(t==null||t<=0){q=u.c
q.toString
A.ac(q,A.a("Ge\xe7erli bir tutar yaz\u0131n. \xd6rnek: 1.250,50",null))
x=1
break}q=u.c
q.toString
q=B.id(q)
s=u.e
s.toString
x=4
return A.h(q.azu(d.a,s,t/100,C.b.t(o.a.a)),$async$Vx)
case 4:r=f
q=u.c
if(q==null){x=1
break}if(r instanceof A.F)s=A.a("Teklif g\xf6nderildi.",null)
else{s=B.G0(r)
if(s==null)s=""}A.ac(q,s)
u.j(u.gVw())
case 1:return A.o(v,w)}})
return A.p($async$Vx,w)},
n(d){return A.bR(new B.cbP(this),this.d,y.x)}}
B.aUb.prototype={
n(d){return A.bR(new B.d2e(),this.c,y.u)}}
B.a1E.prototype={
B(){return new B.aPU(null,null,null)}}
B.aPU.prototype={
T(){var x,w=this
w.bcK()
if(w.e==null){x=w.c
x.toString
w.e=B.a4b(B.id(x).asL(!0),w.a.c)}},
Cp(){return this.j(new B.cuF(this))},
n(d){var x,w,v,u=this,t=null,s=u.d,r=u.e,q=s?A.a("Size atanm\u0131\u015f aktif g\xf6rev yok.",t):A.a("Tamamlanm\u0131\u015f g\xf6rev yok.",t),p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.aktifGorevler",t),t,t,t,t,t,t,t,t,t)
x=y.Q
w=A.l(d).e
w===$&&A.d()
v=y.y
return new B.FK(r,q,new B.cuH(u),A.kz(!1,D.cmp,new B.cuI(u),A.b([new A.de(!0,t,p,x),new A.de(!1,t,A.c(A.k(w,"tracking.gorevGecmisi",t),t,t,t,t,t,t,t,t,t),x)],y.Y),A.bS([u.d],v),!0,v),new A.e("driver-list-"+s,y.O),y.T)}}
B.awa.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fR(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a_()
v.aF$=w.gdz().cH(new B.dPq(v))}},
q(){var x=this.aH$
if(x!=null)x.a_()
x=this.aF$
if(x!=null)x.a_()
this.N()}}
B.awf.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fR(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a_()
v.aF$=w.gdz().cH(new B.dPw(v))}},
q(){var x=this.aH$
if(x!=null)x.a_()
x=this.aF$
if(x!=null)x.a_()
this.N()}}
B.awu.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fR(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a_()
v.aF$=w.gdz().cH(new B.dPG(v))}},
q(){var x=this.aH$
if(x!=null)x.a_()
x=this.aF$
if(x!=null)x.a_()
this.N()}}
B.awD.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fR(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a_()
v.aF$=w.gdz().cH(new B.dPM(v))}},
q(){var x=this.aH$
if(x!=null)x.a_()
x=this.aF$
if(x!=null)x.a_()
this.N()}}
B.awS.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fR(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a_()
v.aF$=w.gdz().cH(new B.dPV(v))}},
q(){var x=this.aH$
if(x!=null)x.a_()
x=this.aF$
if(x!=null)x.a_()
this.N()}}
var z=a.updateTypes(["A<~>()","I4(w)","Oo(w)","~()"])
B.dPq.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bEj.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a_()
w.aH$=A.cz(C.b9,new B.dPp(w))},
$S:24}
B.dPw.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bCN.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a_()
w.aH$=A.cz(C.b9,new B.dPv(w))},
$S:24}
B.dPG.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bCB.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a_()
w.aH$=A.cz(C.b9,new B.dPF(w))},
$S:24}
B.dPM.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bEm.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a_()
w.aH$=A.cz(C.b9,new B.dPL(w))},
$S:24}
B.dPV.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bBW.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a_()
w.aH$=A.cz(C.b9,new B.dPU(w))},
$S:24}
B.dPp.prototype={
$0(){var x=this.a
if(x.c!=null)x.j(x.gVw())},
$S:0}
B.dPv.prototype={
$0(){var x=this.a
if(x.c!=null)x.jz()},
$S:0}
B.dPF.prototype={
$0(){var x=this.a
if(x.c!=null)x.Cp()},
$S:0}
B.dPL.prototype={
$0(){var x=this.a
if(x.c!=null)x.Cp()},
$S:0}
B.dPU.prototype={
$0(){var x=this.a
if(x.c!=null)x.lQ()},
$S:0}
B.dVa.prototype={
$1(d){return C.b.R(C.h.p(d),2,"0")},
$S:18}
B.e1J.prototype={
$1(d){var x,w=this.a.h(0,d)
A:{if(w==null||""===w||!1===w){x=null
break A}x=A.f(w)
break A}return x},
$S:68}
B.e1I.prototype={
$3(d,e,f){var x,w=this.a
if(w.$1(e)==null)w=null
else{w=A.f(w.$1(e))
x=J.t(this.b.h(0,f),!0)?A.a("asans\xf6r var",null):A.a("asans\xf6r yok",null)
x=d+": "+w+" \xb7 "+x
w=x}return w},
$S:2001}
B.bSB.prototype={
$1(d){return new B.Kp(this.a,null)},
$S:610}
B.bSz.prototype={
$1(d){return D.bSt},
$S:611}
B.dhH.prototype={
$2(d,e){var x,w,v,u=null,t=e.b,s=A.b([],y.p)
if(!(t instanceof A.aq)){x=this.a.f
if(x!=null)s.push(x)}if(t==null)s.push(C.aL)
else if(t instanceof A.F){w=t.a
x=J.b2(w)
v=this.a
if(x.gab(w))s.push(new A.H(C.K,A.c(v.d,D.cp3,u,u,u,u,u,u,u,u),u))
else C.c.v(s,x.ds(w,new B.dhG(v,d),y.l))}else{x=s.length===0?0:12
v=B.G0(t)
if(v==null)v=""
s.push(new A.H(new A.aA(0,x,0,0),new A.ex(v,C.N,u,u,D.ctL),u))}return A.bs(s,u,u,C.K,u,u,!1,!1)},
$S(){return this.a.$ti.i("i9(w,aV<U<u<1>>>)")}}
B.dhG.prototype={
$1(d){return this.a.e.$2(this.b,d)},
$S(){return this.a.$ti.i("r(1)")}}
B.cpQ.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.id(w).auA(x.a.c)},
$S:0}
B.cpT.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(A.Y(v.b,!1).aQ(A.c1(new B.cpS(u),!1,null,y.y)),$async$$0)
case 2:if(e===!0)u.Cp()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cpS.prototype={
$1(d){return new B.I4(this.a.a.c,null,null)},
$S:z+1}
B.cpU.prototype={
$2(d,e){return B.edI(d,e,null,!1,new B.cpR(this.a,d,e))},
$S:341}
B.cpR.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bmq(v.b,v.c.a,null),$async$$0)
case 2:v.a.Cp()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNZ.prototype={
$0(){return this.a.a.c==="courier"?"kucuk_paket":"evden_eve"},
$S:49}
B.cNH.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.t3){w.at=new A.aDh(x.a,x.b)
w.ay=null}else w.ay=A.a("Konum al\u0131namad\u0131; adresi elle yaz\u0131n (konum zorunlu de\u011fil).",null)},
$S:0}
B.cNA.prototype={
$0(){return this.a.ay=A.a("Ta\u015f\u0131nma tarihi se\xe7in.",null)},
$S:0}
B.cNB.prototype={
$0(){var x=this.a
x.ax=!0
x.ay=null},
$S:0}
B.cNC.prototype={
$0(){return this.a.ax=!1},
$S:0}
B.cND.prototype={
$0(){return this.a.ay=B.G0(this.b)},
$S:0}
B.cNG.prototype={
$1(d){var x
if(!this.a)x=null
else{x=this.b
x=C.b.t(d==null?"":d).length<x?A.a("{label} zorunludur (en az {minLength} karakter).",A.i(["label",this.c,"minLength",x],y.N,y.X)):null}return x},
$S:38}
B.cNF.prototype={
$1(d){var x=this.a
return x.j(new B.cNE(x,this.b,d))},
$S:2}
B.cNE.prototype={
$0(){var x=this.c
this.a.grB().m(0,this.b,x)
return x},
$S:0}
B.cNx.prototype={
$1(d){var x=this.a.grB(),w=this.c?A.wn(d):C.b.t(d)
x.m(0,this.b,w)
return w},
$S:3}
B.cNW.prototype={
$0(){var x=this.a,w=x.aPR()
x=x.ch
x===$&&A.d()
return w!==x},
$S:53}
B.cNT.prototype={
$1(d){var x=this.a
return x.j(new B.cNL(x,d))},
$S:4}
B.cNL.prototype={
$0(){var x=this.b
this.a.grB().m(0,"package_type",x)
return x},
$S:0}
B.cNU.prototype={
$1(d){var x=this.a
return x.j(new B.cNK(x,d))},
$S:4}
B.cNK.prototype={
$0(){var x=this.b
this.a.grB().m(0,"move_type",x)
return x},
$S:0}
B.cNV.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=new A.aw(Date.now(),0,!1)
s=t.ao(31536e9)
r=v.a
q=r.gK9()
if(q==null)q=t.ao(864e8)
x=2
return A.h(A.i6(v.b,t,null,q,s),$async$$0)
case 2:u=e
if(u!=null)r.j(new B.cNJ(r,u))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNJ.prototype={
$0(){return this.a.as=this.b.ao(324e8)},
$S:0}
B.bms.prototype={
$1(d){return new B.Oo(this.a,this.b,null)},
$S:z+2}
B.cNd.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a},
$S:0}
B.cNh.prototype={
$1(d){return this.a.Jr()},
$S:90}
B.cNi.prototype={
$0(){var x=this.b
x=x instanceof A.F?A.a("Konum g\xf6nderildi: {x}",A.i(["x",B.a4l(new A.aw(Date.now(),0,!1))],y.N,y.X)):B.G0(x)
return this.a.w=x},
$S:0}
B.cNj.prototype={
$0(){var x,w=this.b
A:{if(w instanceof A.CM){x=A.a("Konum izni verilmedi; m\xfc\u015fteri konumunuzu G\xd6REMEZ. \u0130zni taray\u0131c\u0131/cihaz ayarlar\u0131ndan verin.",null)
break A}if(w instanceof A.Hh){x=A.a("Bu cihazda konum okunam\u0131yor; m\xfc\u015fteri konumunuzu g\xf6remez.",null)
break A}x=A.a('Konum al\u0131namad\u0131; son g\xf6nderilen konum eskidik\xe7e "g\xfcncel de\u011fil" g\xf6r\xfcn\xfcr.',null)
break A}return this.a.w=x},
$S:0}
B.cMy.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cMz.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cNb.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cNc.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cNk.prototype={
$0(){var x=this.a.c
x.toString
return B.id(x).azg(this.b.a)},
$S:14}
B.cML.prototype={
$1(d){return new A.tT(new B.cMK(this.a,this.b,this.c),null)},
$S:171}
B.cMK.prototype={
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
u.push(new A.au(m.a,!0,A.c(A.a("{name} ({activeJobs} aktif i\u015f)",A.i(["name",m.b,"activeJobs",m.c],q,p)),k,k,k,k,k,k,k,k,k),C.E,k,o))}w=A.bG(v,w,!0,u,D.c0A,new B.cMG(x,e),q)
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
s=A.b([A.dp(A.c(A.k(s,"tracking.aracYok",k),k,k,k,k,k,k,k,k,k),!0,k,r)],y.b)
for(t=t.b,q=t.length,p=y.d,n=0;n<t.length;t.length===q||(0,A.v)(t),++n){l=t[n]
s.push(new A.au(l.a,!0,A.c(l.c+" \xb7 "+l.b,k,k,k,k,k,k,k,k,k),C.E,k,p))}t=y.p
r=A.y(A.b([w,A.bG(u,v,!0,s,D.bZz,new B.cMH(x,e),r)],t),C.v,k,C.d,C.I,12,C.f)
s=j.c
s.toString
s=A.l(s).e
s===$&&A.d()
s=A.a3(A.c(A.k(s,"tracking.vazgec",k),k,k,k,k,k,k,k,k,k),k,k,k,new B.cMI(d),k,k)
x=x.a==null?k:new B.cMJ(d)
j=j.c
j.toString
j=A.l(j).e
j===$&&A.d()
return A.bK(A.b([s,A.ax(!1,A.c(A.k(j,"tracking.ata",k),k,k,k,k,k,k,k,k,k),C.t,k,k,D.csd,k,k,k,x,k,k)],t),r,k,k,!0,i)},
$S:147}
B.cMG.prototype={
$1(d){return this.b.$1(new B.cMF(this.a,d))},
$S:4}
B.cMF.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.cMH.prototype={
$1(d){return this.b.$1(new B.cME(this.a,d))},
$S:4}
B.cME.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.cMI.prototype={
$0(){A.Y(this.a,!1).a1(!1)
return null},
$S:0}
B.cMJ.prototype={
$0(){A.Y(this.a,!1).a1(!0)
return null},
$S:0}
B.cMM.prototype={
$0(){var x,w,v=this.b.c
v.toString
v=B.id(v)
x=this.a
w=x.a
w.toString
return v.aT5(this.c.a,w,x.b)},
$S:14}
B.cMZ.prototype={
$0(){var x=this.a
return x.lP(new B.cMY(x,this.b),A.a("Teslimi onaylad\u0131n\u0131z.",null))},
$S:0}
B.cMY.prototype={
$0(){var x=this.a.c
x.toString
return B.id(x).aUN(this.b.a)},
$S:14}
B.cN_.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.h(t.apz(A.a("Hasar bildir",null),A.a("Hangi e\u015fya, nas\u0131l zarar g\xf6rd\xfc?",null)),$async$$0)
case 3:s=e
if(s==null){x=1
break}x=4
return A.h(t.lP(new B.cMX(t,u.b,s),A.a("Hasar kayd\u0131 i\u015fletmeye iletildi.",null)),$async$$0)
case 4:case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMX.prototype={
$0(){var x=this.a.c
x.toString
return B.id(x).KO(this.b.a,this.c)},
$S:14}
B.cN0.prototype={
$0(){return this.a.V_(this.b)},
$S:0}
B.cN3.prototype={
$0(){var x=this.a
return x.lP(new B.cMW(x,this.b),A.a("Konum payla\u015f\u0131m\u0131 durduruldu.",null))},
$S:0}
B.cMW.prototype={
$0(){var x=this.a.c
x.toString
return B.id(x).azj(this.b.a)},
$S:14}
B.cN4.prototype={
$0(){return this.a.Ka(this.b)},
$S:0}
B.cN5.prototype={
$0(){var x=this.a
return x.lP(new B.cMV(x,this.b,this.c),A.a("Durum g\xfcncellendi.",null))},
$S:0}
B.cMV.prototype={
$0(){var x=this.a.c
x.toString
return B.id(x).b3c(this.b.a,this.c)},
$S:14}
B.cN6.prototype={
$0(){return this.a.GE(this.b)},
$S:0}
B.cN7.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apz("Sorun bildir",A.a("A\xe7\u0131klama",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cMU(u,v.b,t),"Sorun bildirildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMU.prototype={
$0(){var x=this.a.c
x.toString
return B.id(x).b1U(this.b.a,this.c)},
$S:14}
B.cN8.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apA("Talebi iptal et",A.a("Neden (iste\u011fe ba\u011fl\u0131)",null),0),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cMT(u,v.b,t),"Talep iptal edildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMT.prototype={
$0(){var x=this.a.c
x.toString
return B.id(x).arn(this.b.a,this.c)},
$S:14}
B.cN9.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=4
return A.h(A.Y(v.b,!1).aQ(A.c1(new B.cMS(v.c),!1,null,y.y)),$async$$0)
case 4:x=e===!0?2:3
break
case 2:x=5
return A.h(v.a.lQ(),$async$$0)
case 5:case 3:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMS.prototype={
$1(d){var x=this.a
return new B.I4(x.b,x,null)},
$S:z+1}
B.cNa.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apz(A.a("\u0130\u015fi iptal et",null),A.a("Gerek\xe7e (zorunlu)",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cMR(u,v.b,t),A.a("\u0130\u015f iptal edildi.",null)),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMR.prototype={
$0(){var x=this.a.c
x.toString
return B.id(x).arn(this.b.a,this.c)},
$S:14}
B.cN1.prototype={
$1(d){return d.e==="pending"},
$S:2003}
B.cN2.prototype={
$1(d){var x,w,v=null,u=d.a,t=y.O,s=A.c(d.b+" \xb7 "+B.edW(d.c,d.d),v,v,v,v,v,v,v,v,v),r=A.b([],y.s),q=d.f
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
w=A.a3(A.c(A.k(w,"tracking.reddet",v),v,v,v,v,v,v,v,v,v),new A.e("offer-reject-"+u,t),v,v,new B.cMP(q,d),v,v)
x=A.l(x).e
x===$&&A.d()
q=A.a5(C.x,A.b([w,A.dZ(A.c(A.k(x,"tracking.kabulEt",v),v,v,v,v,v,v,v,v,v),new A.e("offer-accept-"+u,t),new B.cMQ(q,d))],y.p),C.y,v,0,4)}else q=v
return A.aR(A.aI(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,r,v,s,v,q,v),v,v,v,new A.e("offer-"+u,t),v,v)},
$S:2004}
B.cMP.prototype={
$0(){var x=this.a
return x.lP(new B.cMO(x,this.b),"Teklif reddedildi.")},
$S:0}
B.cMO.prototype={
$0(){var x=this.a.c
x.toString
return B.id(x).avV(this.b.a,!1)},
$S:14}
B.cMQ.prototype={
$0(){var x=this.a
return x.lP(new B.cMN(x,this.b),"Teklif kabul edildi.")},
$S:0}
B.cMN.prototype={
$0(){var x=this.a.c
x.toString
return B.id(x).avV(this.b.a,!0)},
$S:14}
B.dIA.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
A:{if(o instanceof A.F){x=o.a
w=x
break A}w=p
break A}if(w==null){w=A.x(d).ax
v=w.p3
w=v==null?w.k2:v
v=this.a.c
return A.bE(C.ai,A.c(A.a("S\xfcr\xfcc\xfc konumu: {x}, {x2}",A.i(["x",C.i.ah(v.a,5),"x2",C.i.ah(v.b,5)],y.N,y.X)),p,p,p,p,p,p,p,p,p),C.t,w,p,p,p,p,D.ckm,p,p,p,p,p)}v=A.x(d)
u=this.a
t=u.c
s=t.a
t=t.b
r=A.b([new A.ia("driver",A.a("S\xfcr\xfcc\xfc / kurye",p),s,t,!1,p,p,C.k,C.k)],y.e)
q=u.d
if(q!=null)r.push(new A.ia("target",A.a("Hedef adres",p),q.a,q.b,!1,p,p,C.k,C.k))
C.c.v(r,u.e)
return new A.PU(w,r,v.ax.a===C.aU,"driver",p,new A.Ie(s,t),p,D.c4f)},
$S:487}
B.cfd.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.id(w).YB()},
$S:0}
B.cf5.prototype={
$0(){return this.a.x=A.a("Firma ve takip numaras\u0131 zorunludur.",null)},
$S:0}
B.cf6.prototype={
$0(){var x=this.a,w=this.b,v=w instanceof A.F
x.x=v?null:B.G0(w)
if(v){x.r.bH(C.aI)
x.w.bH(C.aI)
w=x.c
w.toString
x.d=B.id(w).YB()}},
$S:0}
B.cfb.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b
A:{if(k instanceof A.F){x=k.a
w=x
break A}w=D.b0Y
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
s.push(new A.au(n,!0,A.c(m?o:A.a("{name} (ba\u011flant\u0131 yok)",A.i(["name",o],q,p)),l,l,l,l,l,l,l,l,l),C.E,l,r))}return A.bG(t,u,!0,s,D.bZw,new B.cfa(v),q)},
$S:2005}
B.cfa.prototype={
$1(d){var x=this.a
return x.j(new B.cf8(x,d))},
$S:4}
B.cf8.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cfc.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.a,l=y.O,k=e.e
k=A.c((k==null?e.b:k)+" \xb7 "+e.c,n,n,n,n,n,n,n,n,n)
x=A.b([],y.s)
w=e.f
if(w!=null){v=B.ev6().h(0,w)
x.push(v==null?w:v)}else x.push(A.a("Hen\xfcz olay yok",n))
w=e.r
if(w!=null)x.push(A.a("Son olay: {x}",A.i(["x",B.a4l(w)],y.N,y.X)))
if(!e.d)x.push(A.a("Firma API ba\u011flant\u0131s\u0131 yap\u0131land\u0131r\u0131lmad\u0131; durum otomatik g\xfcncellenmez",n))
w=e.x
if(w!=null)x.push(A.a("Son sorgu hatas\u0131: {lastError}",A.i(["lastError",w],y.N,y.X)))
x=A.c(C.c.D(x," \xb7 "),n,n,n,n,n,n,n,n,n)
w=A.b([],y.p)
for(v=e.y,u=v.length,t=y.m,s=y.v,r=0;r<v.length;v.length===u||(0,A.v)(v),++r){q=v[r]
p=q.a
o=B.ev6().h(0,p)
p=A.c(o==null?p:o,n,n,n,n,n,n,n,n,n)
w.push(A.aI(!1,n,!0,n,!0,n,n,n,!0,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,A.c(new A.d7(A.b([q.c,B.a4l(q.d)],t),s).D(0," \xb7 "),n,n,n,n,n,n,n,n,n),n,p,n,n,n))}v=A.l(d).e
v===$&&A.d()
w.push(A.a3(A.c(A.k(v,"tracking.izlemeyiBirak",n),n,n,n,n,n,n,n,n,n),new A.e("cargo-remove-"+m,l),n,n,new B.cf9(this.a,d,e),n,n))
return A.aR(A.hS(w,n,n,n,!1,n,n,!1,n,n,x,n,k),n,n,n,new A.e("cargo-"+m,l),n,n)},
$S:2006}
B.cf9.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.id(s).b1A(u.c.a),$async$$0)
case 3:r=e
q=u.a
if(q.c==null){x=1
break}t=B.G0(r)
if(t!=null){s=q.c
s.toString
A.ac(s,t)
x=1
break}q.j(new B.cf7(q,s))
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cf7.prototype={
$0(){this.a.d=B.id(this.b).YB()},
$S:0}
B.cbG.prototype={
$1(d){var x,w,v,u=this,t=null,s=u.a,r=s.c
r.toString
r=A.l(r).e
r===$&&A.d()
r=A.c(A.k(r,"tracking.teklifVer",t),t,t,t,t,t,t,t,t,t)
x=s.c
x.toString
x=A.l(x).e
x===$&&A.d()
x=A.a_(t,C.k,!1,t,!0,C.n,t,A.a0(),u.b,t,t,t,t,t,2,A.W(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.k(x,"tracking.tutarTry",t),t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.l,!0,t,t,!0,t,!1,t,C.u,t,t,t,M.JX,t,C.b8,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.r,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)
if(u.d.b==="courier")w=A.a("Ko\u015fullar (iste\u011fe ba\u011fl\u0131)",t)
else{w=s.c
w.toString
w=A.l(w).e
w===$&&A.d()
w=A.k(w,"tracking.kosullarPaketlemeMontaj",t)}v=y.p
w=A.y(A.b([x,A.a_(t,C.k,!1,t,!0,C.n,t,A.a0(),u.c,t,t,t,t,t,2,A.W(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,w,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.l,!0,t,t,!0,t,!1,t,C.u,t,t,t,D.czm,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.r,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)],v),C.v,t,C.d,C.I,12,C.f)
x=s.c
x.toString
x=A.l(x).e
x===$&&A.d()
x=A.a3(A.c(A.k(x,"tracking.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.cbE(d),t,t)
s=s.c
s.toString
s=A.l(s).e
s===$&&A.d()
return A.bK(A.b([x,A.ax(!1,A.c(A.k(s,"tracking.gonder",t),t,t,t,t,t,t,t,t,t),C.t,t,t,F.a9J,t,t,t,new B.cbF(d),t,t)],v),w,t,t,!0,r)},
$S:41}
B.cbE.prototype={
$0(){A.Y(this.a,!1).a1(!1)
return null},
$S:0}
B.cbF.prototype={
$0(){A.Y(this.a,!1).a1(!0)
return null},
$S:0}
B.cbP.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.b
A:{if(m instanceof A.F){x=J.eF(m.a,new B.cbL())
x=A.a1(x,x.$ti.i("ae.E"))
break A}x=D.b0W
break A}if(m==null)return C.aL
if(x.length===0)return new A.H(C.K,A.c(A.a('Lojistik yetkisi olan bir i\u015fletmeniz yok. \u0130\u015fletme sahibi ya da "Lojistik i\u015flemleri" yetkili \xe7al\u0131\u015fan bu b\xf6l\xfcm\xfc kullan\u0131r.',n),D.c2b,n,n,n,n,n,n,n,n),n)
w=this.a
if(w.e==null){w.e=C.c.gW(x).a
w.lQ()}v=w.e
u=A.l(d).e
u===$&&A.d()
u=A.W(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.k(u,"tracking.isletme",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
t=A.b([],y.I)
for(s=x.length,r=y.r,q=0;q<x.length;x.length===s||(0,A.v)(x),++q){p=x[q]
t.push(new A.au(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.E,n,r))}x=y.N
t=A.bG(u,v,!0,t,D.cuE,new B.cbM(w),x)
v=A.b([],y.i)
if(w.a.c!=="courier"){u=A.l(d).e
u===$&&A.d()
v.push(new A.de("open_moving",n,A.c(A.k(u,"tracking.nakliyeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}if(w.a.c!=="moving"&&!A.ayz(A.iO(d),"courier",!1)){u=A.l(d).e
u===$&&A.d()
v.push(new A.de("open_courier",n,A.c(A.k(u,"tracking.kuryeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}u=A.l(d).e
u===$&&A.d()
s=y.n
v.push(new A.de("active",n,A.c(A.k(u,"tracking.aktifIsler",n),n,n,n,n,n,n,n,n,n),s))
u=A.l(d).e
u===$&&A.d()
v.push(new A.de("history",n,A.c(A.k(u,"tracking.gecmis",n),n,n,n,n,n,n,n,n,n),s))
x=A.kz(!1,D.cyc,new B.cbN(w),v,A.bS([w.gxO()],x),!0,x)
v=w.gxO()
s=w.e
u=w.r
switch(w.gxO()){case"active":r=A.a("Aktif i\u015f yok.",n)
break
case"history":r=A.a("Ge\xe7mi\u015f i\u015f yok.",n)
break
default:r=A.a("A\xe7\u0131k talep yok.",n)
break}o=w.gxO()==="active"?new B.aUb(w.r,n):n
return A.y(A.b([new A.H(D.aya,t,n),new A.H(C.a9,x,n),A.as(new B.FK(u,r,new B.cbO(w),o,new A.e("business-list-"+v+"-"+A.f(s),y.O),y.T),1)],y.p),C.v,n,C.d,C.e,0,C.f)},
$S:2007}
B.cbL.prototype={
$1(d){return d.a!=null},
$S:2008}
B.cbM.prototype={
$1(d){var x=this.a
return x.j(new B.cbK(x,d))},
$S:4}
B.cbK.prototype={
$0(){var x=this.a
x.e=this.b
x.lQ()},
$S:0}
B.cbN.prototype={
$1(d){var x=this.a
return x.j(new B.cbJ(x,d))},
$S:79}
B.cbJ.prototype={
$0(){var x=this.a,w=this.b
x.f=w.gW(w)
x.lQ()},
$S:0}
B.cbO.prototype={
$2(d,e){var x,w=null,v=this.a,u=C.b.aj(v.gxO(),"open"),t=v.gxO()
A:{if("open_moving"===t||"open_courier"===t){x=e.p2
x=A.a3(A.c(x==null?A.a("Teklif ver",w):A.a("Teklifi g\xfcncelle ({x})",A.i(["x",B.edW(x,e.fr)],y.N,y.X)),w,w,w,w,w,w,w,w,w),new A.e("offer-"+e.a,y.O),w,w,new B.cbH(v,e),w,w)
break A}x=w
break A}return B.edI(d,e,x,u,new B.cbI(v,d,e))},
$S:341}
B.cbI.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
if(C.b.aj(t.gxO(),"open")){x=1
break}x=3
return A.h(B.bmq(u.b,u.c.a,t.e),$async$$0)
case 3:if(t.c!=null)t.j(t.gVw())
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cbH.prototype={
$0(){return this.a.Vx(this.b)},
$S:0}
B.d2e.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b
A:{if(j instanceof A.F){x=j.a
w=x
break A}w=D.b0X
break A}v=A.b([],y.w)
for(u=J.cZ(w),t=u.gK(w);t.k();){s=t.gu()
r=s.R8
if((r==null?k:r.b)!=null)v.push(s)}q=new A.a7(v,new B.d2c(),y.Z).gH(0)
p=u.dw(w,new B.d2d()).gH(0)
w=A.b([A.c(A.a("Aktif i\u015f: {length} \xb7 Canl\u0131 konum: {length2} \xb7 G\xfcncel olmayan konum: {stale} \xb7 Sorun bildirilen: {issues}",A.i(["length",u.gH(w),"length2",v.length,"stale",q,"issues",p],y.N,y.X)),k,k,k,k,k,k,k,k,k)],y.p)
if(v.length!==0){u=C.c.gW(v).R8.b
u.toString
t=A.b([],y.e)
for(v=A.cy(v,1,k,y._),s=v.$ti,v=new A.aD(v,v.gH(0),s.i("aD<aj.E>")),s=s.i("aj.E");v.k();){r=v.d
if(r==null)r=s.a(r)
o=r.a
n=r.cy
if(n==null)n=A.a("S\xfcr\xfcc\xfc",k)
m=r.c
l=E.ayQ().h(0,m)
m=l==null?m:l
r=r.R8.b
t.push(new A.ia(o,n+" \xb7 "+m,r.a,r.b,!1,k,k,C.k,C.k))}w.push(new A.aF(k,240,new B.av6(u,k,t,k),k))}w.push(C.o)
return A.y(w,C.m,D.bWO,C.d,C.e,0,C.f)},
$S:2009}
B.d2c.prototype={
$1(d){return d.R8.d},
$S:450}
B.d2d.prototype={
$1(d){return d.c==="issue"},
$S:450}
B.cuF.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.e=B.a4b(B.id(w).asL(x.d),x.a.c)},
$S:0}
B.cuI.prototype={
$1(d){var x=this.a
x.d=d.gW(d)
x.Cp()},
$S:198}
B.cuH.prototype={
$2(d,e){return B.edI(d,e,null,!1,new B.cuG(this.a,d,e))},
$S:341}
B.cuG.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bmq(v.b,v.c.a,null),$async$$0)
case 2:v.a.Cp()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1};(function aliases(){var x=B.awa.prototype
x.bcd=x.T
x=B.awf.prototype
x.bci=x.T
x.bcj=x.q
x=B.awu.prototype
x.bcB=x.T
x=B.awD.prototype
x.bcK=x.T
x=B.awS.prototype
x.bd1=x.T
x.bd2=x.q})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.aop.prototype,"gbYB","a8z",0)
x(w,"gbX_","Vy",0)
x(B.aoo.prototype,"gVw","lQ",0)
x(B.akT.prototype,"gbWX","a8m",0)
x(B.akq.prototype,"gVw","lQ",3)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.cX,[B.dPq,B.dPw,B.dPG,B.dPM,B.dPV,B.dVa,B.e1J,B.e1I,B.bSB,B.bSz,B.dhG,B.cpS,B.cNG,B.cNF,B.cNx,B.cNT,B.cNU,B.bms,B.cNh,B.cML,B.cMG,B.cMH,B.cMS,B.cN1,B.cN2,B.cfa,B.cbG,B.cbL,B.cbM,B.cbN,B.d2c,B.d2d,B.cuI])
w(A.db,[B.dPp,B.dPv,B.dPF,B.dPL,B.dPU,B.cpQ,B.cpT,B.cpR,B.cNZ,B.cNH,B.cNA,B.cNB,B.cNC,B.cND,B.cNE,B.cNW,B.cNL,B.cNK,B.cNV,B.cNJ,B.cNd,B.cNi,B.cNj,B.cMy,B.cMz,B.cNb,B.cNc,B.cNk,B.cMF,B.cME,B.cMI,B.cMJ,B.cMM,B.cMZ,B.cMY,B.cN_,B.cMX,B.cN0,B.cN3,B.cMW,B.cN4,B.cN5,B.cMV,B.cN6,B.cN7,B.cMU,B.cN8,B.cMT,B.cN9,B.cNa,B.cMR,B.cMP,B.cMO,B.cMQ,B.cMN,B.cfd,B.cf5,B.cf6,B.cf8,B.cf9,B.cf7,B.cbE,B.cbF,B.cbK,B.cbJ,B.cbI,B.cbH,B.cuF,B.cuG])
w(A.O,[B.Kp,B.Ko,B.FK,B.aPm,B.aEQ,B.av6,B.aUb])
w(A.e5,[B.dhH,B.cpU,B.cMK,B.dIA,B.cfb,B.cfc,B.cbP,B.cbO,B.d2e,B.cuH])
w(A.C,[B.Sz,B.I4,B.Oo,B.akS,B.a1i,B.a1E])
w(A.E,[B.awu,B.aop,B.awS,B.awf,B.awa,B.awD])
v(B.aOR,B.awu)
v(B.aoo,B.awS)
v(B.akT,B.awf)
v(B.akq,B.awa)
v(B.aPU,B.awD)
x(B.awa,A.fk)
x(B.awf,A.fk)
x(B.awu,A.fk)
x(B.awD,A.fk)
x(B.awS,A.fk)})()
A.cM(b.typeUniverse,JSON.parse('{"Sz":{"C":[],"r":[]},"I4":{"C":[],"r":[]},"Oo":{"C":[],"r":[]},"akS":{"C":[],"r":[]},"a1i":{"C":[],"r":[]},"a1E":{"C":[],"r":[]},"Kp":{"O":[],"r":[]},"Ko":{"O":[],"r":[]},"FK":{"O":[],"r":[]},"aPm":{"O":[],"r":[]},"aOR":{"E":["Sz"]},"aop":{"E":["I4"]},"aoo":{"E":["Oo"]},"aEQ":{"O":[],"r":[]},"av6":{"O":[],"r":[]},"akT":{"E":["akS"]},"akq":{"E":["a1i"]},"aUb":{"O":[],"r":[]},"aPU":{"E":["a1E"]}}'))
var y=(function rtii(){var x=A.S
return{n:x("de<j>"),Q:x("de<D>"),P:x("aE<j,u<j>>"),M:x("b4<j>"),r:x("au<j>"),d:x("au<j?>"),i:x("z<de<j>>"),Y:x("z<de<D>>"),I:x("z<au<j>>"),b:x("z<au<j?>>"),e:x("z<ia>"),s:x("z<j>"),w:x("z<kF>"),p:x("z<r>"),m:x("z<j?>"),o:x("c8<x4>"),q:x("ho"),W:x("F<u<kF>>"),U:x("U<u<wK>>"),x:x("U<u<mQ>>"),u:x("U<u<kF>>"),A:x("U<ok?>"),N:x("j"),_:x("kF"),t:x("vV"),V:x("aif"),O:x("e<j>"),Z:x("a7<kF>"),v:x("d7<j>"),l:x("r"),R:x("FK<zc>"),T:x("FK<kF>"),y:x("D"),z:x("@"),X:x("R?"),B:x("j?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aya=new A.aA(12,12,12,0)
D.azq=new A.aA(8,0,8,8)
D.aFE=new A.V(983401,"MaterialIcons",!1)
D.aGC=new A.aH(D.aFE,null,null,null,null)
D.aDD=new A.V(61842,"MaterialIcons",!1)
D.aHz=new A.aH(D.aDD,null,null,null,null)
D.aHX=new A.aH(C.m2,18,null,null,null)
D.b0Y=x([],A.S("z<wK>"))
D.b0W=x([],A.S("z<mQ>"))
D.b1T=x([],y.e)
D.b0X=x([],y.w)
D.b2j=x(["failed"],y.s)
D.b6m=x(["planning"],y.s)
D.bjs={assigned:0,accepted:1,en_route_pickup:2,near_pickup:3,at_pickup:4,picked_up:5,en_route_dropoff:6,at_dropoff:7,delivering:8}
D.aZM=x(["accepted","searching"],y.s)
D.Uk=x(["en_route_pickup"],y.s)
D.FN=x(["at_pickup"],y.s)
D.b1X=x(["en_route_dropoff"],y.s)
D.TP=x(["at_dropoff"],y.s)
D.b04=x(["delivering","delivered","failed"],y.s)
D.b03=x(["delivered","failed"],y.s)
D.bcg=new A.aE(D.bjs,[D.aZM,D.Uk,D.FN,D.FN,F.UB,D.b1X,D.TP,D.b04,D.b03],y.P)
D.bjo={assigned:0,driver_started:1,en_route_pickup:2,at_pickup:3,loading:4,loaded:5,in_transit:6,at_dropoff:7,unloading:8,unloaded:9}
D.b0e=x(["driver_started","planning"],y.s)
D.b4S=x(["loaded"],y.s)
D.b3r=x(["in_transit"],y.s)
D.b8n=x(["unloading"],y.s)
D.b8m=x(["unloaded"],y.s)
D.bdp=new A.aE(D.bjo,[D.b0e,D.Uk,D.FN,F.Us,D.b4S,D.b3r,D.TP,D.b8n,D.b8m,F.FP],y.P)
D.bzc=new A.dJ("/nakliye-kurye",null)
D.big={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2,tracking_events:3}
D.bBW=new A.b4(D.big,4,y.M)
D.bhd={awaiting_offers:0,offered:1,customer_reviewing:2,searching:3}
D.bCj=new A.b4(D.bhd,4,y.M)
D.bk9={tracking_jobs:0,tracking_job_offers:1}
D.bCB=new A.b4(D.bk9,2,y.M)
D.biv={searching:0,assigned:1,agreed:2,planning:3}
D.bCE=new A.b4(D.biv,4,y.M)
D.bj0={cargo_shipments:0}
D.bCN=new A.b4(D.bj0,1,y.M)
D.bgU={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2}
D.bEj=new A.b4(D.bgU,3,y.M)
D.bli={tracking_jobs:0}
D.bEm=new A.b4(D.bli,1,y.M)
D.bhV={offered:0,customer_reviewing:1,agreed:2}
D.bEp=new A.b4(D.bhV,3,y.M)
D.biH={assigned:0}
D.bEv=new A.b4(D.biH,1,y.M)
D.cAZ=new B.Sz("moving",null)
D.cAY=new B.Sz("courier",null)
D.aa1=new B.akS(null)
D.cAG=new B.a1i(null,null)
D.cB6=new B.a1E(null,null)
D.b2C=x([D.cAZ,D.cAY,D.aa1,D.cAG,D.cB6],y.p)
D.bHF=new I.y1(null,D.b2C,null)
D.bSt=new B.Ko(null)
D.bUB=new A.e("job-package-type",y.O)
D.bWw=new A.e("job-status",y.O)
D.bWO=new A.e("ops-summary",y.O)
D.bYg=new A.e("job-assign",y.O)
D.bYG=new A.e("delivery-damage",y.O)
D.bYJ=new A.e("courier-offer-note",y.O)
D.bZt=new A.e("job-move-type",y.O)
D.bZw=new A.e("cargo-carrier",y.O)
D.bZz=new A.e("assign-vehicle",y.O)
D.c0w=new A.e("delivery-result",y.O)
D.c0A=new A.e("assign-driver",y.O)
D.c0G=new A.e("job-edit",y.O)
D.c2b=new A.e("business-none",y.O)
D.c3u=new A.e("live-not-sharing",y.O)
D.c3y=new A.e("job-form-error",y.O)
D.c4f=new A.e("tracking-map",y.O)
D.c4j=new A.e("package-state",y.O)
D.c58=new A.e("share-stop",y.O)
D.c6N=new A.e("ask-field",y.O)
D.c8a=new A.e("live-ended",y.O)
D.c8W=new A.e("live-last",y.O)
D.ces=new A.e("courier-preparing",y.O)
D.ceC=new A.e("live-waiting",y.O)
D.cht=new A.e("job-submit",y.O)
D.civ=new A.e("job-business-cancel",y.O)
D.cja=new A.e("live-eta",y.O)
D.cjA=new A.e("cargo-error",y.O)
D.ckm=new A.e("tracking-map-text",y.O)
D.clj=new A.e("delivery-code",y.O)
D.cmp=new A.e("driver-view",y.O)
D.cn1=new A.e("job-date",y.O)
D.coi=new A.e("cargo-label",y.O)
D.coU=new A.e("cargo-no-gps",y.O)
D.cp3=new A.e("tracking-empty",y.O)
D.cpl=new A.e("job-issue",y.O)
D.cq_=new A.e("cargo-add",y.O)
D.crY=new A.e("job-cancel",y.O)
D.csd=new A.e("assign-ok",y.O)
D.cte=new A.e("share-start",y.O)
D.ctF=new A.e("live-stale",y.O)
D.ctL=new A.e("tracking-error",y.O)
D.cuw=new A.e("job-use-location",y.O)
D.cuE=new A.e("business-pick",y.O)
D.cuT=new A.e("tracking-hub",y.O)
D.cvB=new A.e("delivery-confirm",y.O)
D.cwW=new A.e("live-panel",y.O)
D.cyc=new A.e("business-view",y.O)
D.czl=new A.e("cargo-no",y.O)
D.czm=new A.e("offer-note",y.O)})()};
(a=>{a["azYKR/2J71qJ9qSQ5a1adzAjb9U="]=a.current})($__dart_deferred_initializers__);