((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,I,K,L,M,N,B={
a3Q(d){var x
if(d==null)return"\u2014"
x=new B.dPR()
return A.f(x.$1(A.ag(d)))+"."+A.f(x.$1(A.ab(d)))+"."+A.ac(d)+" "+A.f(x.$1(A.bY(d)))+":"+A.f(x.$1(A.cy(d)))},
eOj(d){var x
if(d==null)return""
x=C.h.aJ(new A.av(Date.now(),0,!1).bZ(d).a,1e6)
if(x<60)return A.a("{s} sn \xf6nce",A.l(["s",x],y.N,y.X))
if(x<3600)return A.a("{x} dk \xf6nce",A.l(["x",C.h.aJ(x,60)],y.N,y.X))
return A.a("{x} sa \xf6nce",A.l(["x",C.h.aJ(x,3600)],y.N,y.X))},
e8w(d,e){var x
if(d==null)x="\u2014"
else if(e!=="TRY")x=C.i.ah(d,2)+" "+e
else if(d===C.i.er(d))x=A.yy(d)
else{x=C.i.ah(d,2)
x=A.aq(x,".",",")+" \u20ba"}return x},
eqU(d){var x,w,v=null,u="weight_kg",t=d.ax,s=new B.dXk(t),r=new B.dXj(s,t),q=y.s,p=A.b([],q)
if(d.b==="courier"){x=B.erJ().h(0,t.h(0,"package_type"))
if(x!=null)p.push(x)}else{x=B.erk().h(0,t.h(0,"move_type"))
if(x!=null)p.push(x)}x=d.as
w=d.at
if(x!=null){q=A.b([B.a3Q(x)],q)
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
FR(d){var x,w
A:{if(d instanceof A.Z){x=d.a
w=x
break A}if(d instanceof A.aV){w=A.a("Bu i\u015flem i\xe7in giri\u015f yap\u0131n.",null)
break A}if(d instanceof A.ap){w=A.a("Bu b\xf6l\xfcm hen\xfcz etkin de\u011fil. A\xe7\u0131ld\u0131\u011f\u0131nda kay\u0131tlar\u0131n\u0131z burada g\xf6r\xfcnecek.",null)
break A}w=null
break A}return w},
eKf(d){return new B.Kc(d,null)},
eKg(d,e){return A.Y(d,!1).aV(A.ca(new B.bRo(e),!1,new A.dL("/nakliye-kurye/"+e.c,null),y.H))},
eKd(){return new B.Kb(null)},
eKe(d){return A.Y(d,!1).aV(A.ca(new B.bRm(),!1,D.bya,y.H))},
a3H(d,e){var x=0,w=A.q(y.u),v,u,t,s,r,q
var $async$a3H=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:x=3
return A.h(d,$async$a3H)
case 3:q=g
A:{if(q instanceof A.H){u=q.a
t=e!=null}else{u=null
t=!1}if(t){t=A.b([],y.w)
for(s=J.P(u);s.k();){r=s.gu()
if(r.b===e)t.push(r)}t=new A.H(t,y.W)
break A}t=q
break A}v=t
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a3H,w)},
e8h(d,e,f,g,h){var x,w=null,v=A.x(d),u=e.a,t=y.O,s=e.b==="courier",r=A.aL(s?C.wz:C.r0,w,w,w,w),q=A.c(e.f+" \u2192 "+e.r,w,w,w,w,w,w,w,w,w),p=e.c,o=E.axV().h(0,p)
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
r=A.b([A.aJ(!1,w,w,w,!0,w,w,w,!0,w,w,r,w,w,w,w,h,!1,w,w,w,w,w,o,w,q,w,p?C.c4:w,w)],y.p)
if(g)r.push(new A.F(C.OD,A.c(C.c.D(B.eqU(e),"\n"),new A.e("job-facts-"+u,t),w,w,w,w,s.z,w,w,w),w))
if(!p)r.push(new A.b3(C.dY,w,w,new A.F(D.az6,f,w),w))
return A.aT(A.y(r,C.A,w,C.d,C.e,0,C.f),w,w,w,new A.e("job-"+u,t),C.aB,w)},
bln(d,e,f){var x=y.H
return A.ui(d,A.ca(new B.blp(e,f),!1,null,x),x)},
dKd:function dKd(d){this.a=d},
dKj:function dKj(d){this.a=d},
dKt:function dKt(d){this.a=d},
dKz:function dKz(d){this.a=d},
dKI:function dKI(d){this.a=d},
dKc:function dKc(d){this.a=d},
dKi:function dKi(d){this.a=d},
dKs:function dKs(d){this.a=d},
dKy:function dKy(d){this.a=d},
dKH:function dKH(d){this.a=d},
dPR:function dPR(){},
dXk:function dXk(d){this.a=d},
dXj:function dXj(d,e){this.a=d
this.b=e},
Kc:function Kc(d,e){this.c=d
this.a=e},
bRo:function bRo(d){this.a=d},
Kb:function Kb(d){this.a=d},
bRm:function bRm(){},
FA:function FA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.$ti=i},
ddR:function ddR(d){this.a=d},
ddQ:function ddQ(d,e){this.a=d
this.b=e},
aOt:function aOt(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Sa:function Sa(d,e){this.c=d
this.a=e},
aNY:function aNY(d,e,f){var _=this
_.d=null
_.aE$=d
_.aW$=e
_.aF$=f
_.c=_.a=null},
cob:function cob(d){this.a=d},
coe:function coe(d,e){this.a=d
this.b=e},
cod:function cod(d){this.a=d},
cof:function cof(d){this.a=d},
coc:function coc(d,e,f){this.a=d
this.b=e
this.c=f},
HT:function HT(d,e,f){this.c=d
this.d=e
this.a=f},
anF:function anF(d){var _=this
_.d=d
_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.at=null
_.ax=!1
_.ay=null
_.ch=$
_.c=_.a=null},
cL9:function cL9(d){this.a=d},
cKS:function cKS(d,e){this.a=d
this.b=e},
cKL:function cKL(d){this.a=d},
cKM:function cKM(d){this.a=d},
cKN:function cKN(d){this.a=d},
cKO:function cKO(d,e){this.a=d
this.b=e},
cKR:function cKR(d,e,f){this.a=d
this.b=e
this.c=f},
cKQ:function cKQ(d,e){this.a=d
this.b=e},
cKP:function cKP(d,e,f){this.a=d
this.b=e
this.c=f},
cKI:function cKI(d,e,f){this.a=d
this.b=e
this.c=f},
cL6:function cL6(d){this.a=d},
cL3:function cL3(d){this.a=d},
cKW:function cKW(d,e){this.a=d
this.b=e},
cL4:function cL4(d){this.a=d},
cKV:function cKV(d,e){this.a=d
this.b=e},
cL5:function cL5(d,e){this.a=d
this.b=e},
cKU:function cKU(d,e){this.a=d
this.b=e},
O7:function O7(d,e,f){this.c=d
this.d=e
this.a=f},
blp:function blp(d,e){this.a=d
this.b=e},
anE:function anE(d,e,f){var _=this
_.w=_.r=_.f=_.e=_.d=null
_.x=!1
_.aE$=d
_.aW$=e
_.aF$=f
_.c=_.a=null},
cKo:function cKo(d,e,f){this.a=d
this.b=e
this.c=f},
cKs:function cKs(d){this.a=d},
cKt:function cKt(d,e){this.a=d
this.b=e},
cKu:function cKu(d,e){this.a=d
this.b=e},
cJJ:function cJJ(d){this.a=d},
cJK:function cJK(d){this.a=d},
cKm:function cKm(d){this.a=d},
cKn:function cKn(d){this.a=d},
cKv:function cKv(d,e){this.a=d
this.b=e},
cJW:function cJW(d,e,f){this.a=d
this.b=e
this.c=f},
cJV:function cJV(d,e,f){this.a=d
this.b=e
this.c=f},
cJR:function cJR(d,e){this.a=d
this.b=e},
cJQ:function cJQ(d,e){this.a=d
this.b=e},
cJS:function cJS(d,e){this.a=d
this.b=e},
cJP:function cJP(d,e){this.a=d
this.b=e},
cJT:function cJT(d){this.a=d},
cJU:function cJU(d){this.a=d},
cJX:function cJX(d,e,f){this.a=d
this.b=e
this.c=f},
cK9:function cK9(d,e){this.a=d
this.b=e},
cK8:function cK8(d,e){this.a=d
this.b=e},
cKa:function cKa(d,e){this.a=d
this.b=e},
cK7:function cK7(d,e,f){this.a=d
this.b=e
this.c=f},
cKb:function cKb(d,e){this.a=d
this.b=e},
cKe:function cKe(d,e){this.a=d
this.b=e},
cK6:function cK6(d,e){this.a=d
this.b=e},
cKf:function cKf(d,e){this.a=d
this.b=e},
cKg:function cKg(d,e,f){this.a=d
this.b=e
this.c=f},
cK5:function cK5(d,e,f){this.a=d
this.b=e
this.c=f},
cKh:function cKh(d,e){this.a=d
this.b=e},
cKi:function cKi(d,e){this.a=d
this.b=e},
cK4:function cK4(d,e,f){this.a=d
this.b=e
this.c=f},
cKj:function cKj(d,e){this.a=d
this.b=e},
cK3:function cK3(d,e,f){this.a=d
this.b=e
this.c=f},
cKk:function cKk(d,e,f){this.a=d
this.b=e
this.c=f},
cK2:function cK2(d){this.a=d},
cKl:function cKl(d,e){this.a=d
this.b=e},
cK1:function cK1(d,e,f){this.a=d
this.b=e
this.c=f},
cKc:function cKc(){},
cKd:function cKd(d,e,f){this.a=d
this.b=e
this.c=f},
cK_:function cK_(d,e){this.a=d
this.b=e},
cJZ:function cJZ(d,e){this.a=d
this.b=e},
cK0:function cK0(d,e){this.a=d
this.b=e},
cJY:function cJY(d,e){this.a=d
this.b=e},
aDV:function aDV(d,e){this.c=d
this.a=e},
aug:function aug(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dDU:function dDU(d){this.a=d},
akf:function akf(d){this.a=d},
akg:function akg(d,e,f,g,h){var _=this
_.f=_.e=_.d=null
_.r=d
_.w=e
_.x=null
_.aE$=f
_.aW$=g
_.aF$=h
_.c=_.a=null},
cdW:function cdW(d){this.a=d},
cdO:function cdO(d){this.a=d},
cdP:function cdP(d,e){this.a=d
this.b=e},
cdU:function cdU(d){this.a=d},
cdT:function cdT(d){this.a=d},
cdR:function cdR(d,e){this.a=d
this.b=e},
cdV:function cdV(d){this.a=d},
cdS:function cdS(d,e,f){this.a=d
this.b=e
this.c=f},
cdQ:function cdQ(d,e){this.a=d
this.b=e},
a0P:function a0P(d,e){this.c=d
this.a=e},
ajO:function ajO(d,e,f){var _=this
_.e=_.d=null
_.f=$
_.r=null
_.aE$=d
_.aW$=e
_.aF$=f
_.c=_.a=null},
caq:function caq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cao:function cao(d){this.a=d},
cap:function cap(d){this.a=d},
caz:function caz(d){this.a=d},
cav:function cav(){},
caw:function caw(d){this.a=d},
cau:function cau(d,e){this.a=d
this.b=e},
cax:function cax(d){this.a=d},
cat:function cat(d,e){this.a=d
this.b=e},
cay:function cay(d){this.a=d},
cas:function cas(d,e,f){this.a=d
this.b=e
this.c=f},
car:function car(d,e){this.a=d
this.b=e},
aTd:function aTd(d,e){this.c=d
this.a=e},
cZC:function cZC(){},
cZA:function cZA(){},
cZB:function cZB(){},
a19:function a19(d,e){this.c=d
this.a=e},
aP0:function aP0(d,e,f){var _=this
_.d=!0
_.e=null
_.aE$=d
_.aW$=e
_.aF$=f
_.c=_.a=null},
ct0:function ct0(d){this.a=d},
ct3:function ct3(d){this.a=d},
ct2:function ct2(d){this.a=d},
ct1:function ct1(d,e,f){this.a=d
this.b=e
this.c=f},
avh:function avh(){},
avm:function avm(){},
avB:function avB(){},
avK:function avK(){},
avZ:function avZ(){},
erk(){var x=null,w=y.N
return A.l(["evden_eve",A.a("Evden eve",x),"ofis",A.a("Ofis ta\u015f\u0131ma",x),"parca_esya",A.a("Par\xe7a e\u015fya",x),"tek_parca",A.a("Tek par\xe7a ta\u015f\u0131ma",x),"depolama",A.a("Depolama",x)],w,w)},
erJ(){var x=null,w=y.N
return A.l(["evrak",A.a("Evrak",x),"kucuk_paket",A.a("K\xfc\xe7\xfck paket",x),"orta_paket",A.a("Orta paket",x),"buyuk_paket",A.a("B\xfcy\xfck paket",x),"yiyecek",A.a("Yiyecek",x),"diger",A.a("Di\u011fer",x)],w,w)},
epu(){var x=null,w=y.N
return A.l(["created",A.a("G\xf6nderi olu\u015fturuldu",x),"accepted",A.a("Kargoya verildi",x),"in_transit",A.a("Yolda",x),"at_branch",A.a("\u015eubede",x),"out_for_delivery",A.a("Da\u011f\u0131t\u0131mda",x),"delivered",A.a("Teslim edildi",x),"delivery_failed",A.a("Teslim edilemedi",x),"returned",A.a("\u0130ade",x),"other",A.a("Di\u011fer",x)],w,w)},
eUE(d){var x,w=d.c
if(w==="issue"){w=A.b([],y.s)
x=d.e
if(x!=null)w.push(x)
return w}if(d.b==="moving"){switch(w){case"agreed":w=D.b5W
break
case"unloaded":w=F.FJ
break
default:w=C.k
break}return w}A:{if("at_dropoff"===w||"delivering"===w){w=D.b1U
break A}w=C.k
break A}return w},
f0K(d,e,f){var x,w=null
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
break A}x=E.axV().h(0,f)
if(x==null)x=f
break A}return x},
ia(d){var x=d.U(y.V)
x=x==null?null:x.f
return x==null?C.ar7:x}},D,E,O,P,F,Q
J=c[1]
A=c[0]
C=c[2]
G=c[134]
H=c[140]
I=c[141]
K=c[272]
L=c[184]
M=c[236]
N=c[233]
B=a.updateHolder(c[35],B)
D=c[279]
E=c[70]
O=c[280]
P=c[79]
F=c[237]
Q=c[74]
B.Kc.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.d
A:{x=C.a8I===t
if(x){w="tracking.nakliyem"
break A}if(C.JC===t){w="tracking.kuryeNerede"
break A}if(C.JB===t){w="tracking.kargomNerede"
break A}if(C.JD===t||C.JF===t){w="tracking.isletmeOperasyonu"
break A}if(C.JA===t||C.JE===t){w="tracking.gorevlerim"
break A}w=u}v=A.k(d).e
v===$&&A.d()
w=A.cM(u,C.ab,u,u,u,u,!1,u,A.c(A.j(v,w,u),u,u,u,u,u,u,u,u,u),56,1200)
B:{if(x||C.JC===t){s.toString
x=new B.Sa(s,u)
break B}if(C.JB===t){x=D.a9I
break B}if(C.JD===t||C.JF===t){x=new B.a0P(s,u)
break B}if(C.JA===t||C.JE===t){x=new B.a19(s,u)
break B}x=u}return new A.c7(w,new A.d_(x,1200,!0,u),u,new A.e("tracking-"+t.c,y.O))}}
B.Kb.prototype={
n(d){var x,w,v,u,t,s,r=null,q=C.h.bV(0,0,4),p=A.k(d).e
p===$&&A.d()
p=A.c(A.j(p,"tracking.nakliyeKuryeVeKargo",r),r,r,r,r,r,r,r,r,r)
x=y.O
w=A.k(d).e
w===$&&A.d()
w=A.eb(r,r,new A.e("tab-moving",x),A.j(w,"tracking.nakliyem",r))
v=A.k(d).e
v===$&&A.d()
v=A.eb(r,r,new A.e("tab-courier",x),A.j(v,"tracking.kuryeNerede",r))
u=A.k(d).e
u===$&&A.d()
u=A.eb(r,r,new A.e("tab-cargo",x),A.j(u,"tracking.kargomNerede",r))
t=A.k(d).e
t===$&&A.d()
t=A.eb(r,r,new A.e("tab-business",x),A.j(t,"tracking.isletmeOperasyonu",r))
s=A.k(d).e
s===$&&A.d()
return H.o7(new A.c7(A.cM(r,C.ab,r,r,r,new A.jj(A.b([w,v,u,t,A.eb(r,r,new A.e("tab-driver",x),A.j(s,"tracking.gorevlerim",r))],y.p),r,r,r),!1,r,p,56,1200),new A.d_(D.bGo,1200,!0,r),r,D.csn),q,5)}}
B.FA.prototype={
n(d){return A.bT(new B.ddR(this),this.c,this.$ti.i("U<u<1>>"))}}
B.aOt.prototype={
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
t.push(A.aC(!1,A.c(A.a("Teslimi onayla",u),u,u,u,u,u,u,u,u,u),C.t,u,u,D.ct4,u,u,u,r,u,u))}r=v.d?u:v.f
t.push(A.cv(!1,A.c(A.a("Hasar bildir",u),u,u,u,u,u,u,u,u,u),u,u,u,D.bXg,u,u,u,r,u,u))
x.push(A.a4(C.x,t,C.y,u,8,8))}return A.aT(new A.F(C.K,A.y(x,C.m,u,C.d,C.e,8,C.f),u),u,u,u,D.bZY,C.B,u)}}
B.Sa.prototype={
B(){return new B.aNY(null,null,null)}}
B.aNY.prototype={
T(){var x,w=this
w.baM()
if(w.d==null){x=w.c
x.toString
w.d=B.ia(x).at5(w.a.c)}},
C4(){return this.j(new B.cob(this))},
n(d){var x,w=this,v=null,u=w.a.c==="courier",t=u&&A.axF(A.iH(d),"courier",!1),s=w.d,r=u?A.a("Hen\xfcz kurye talebiniz yok.",v):A.a("Hen\xfcz nakliye talebiniz yok.",v)
if(t){x=A.k(d).e
x===$&&A.d()
x=A.c(A.j(x,"tracking.kuryemHazirlaniyor",v),D.ccq,v,v,v,v,v,v,v,v)}else{x=w.a.c
x=new G.Ia(A.cw(C.aU,new A.e("new-"+x,y.O),A.c(u?A.a("Yeni kurye talebi",v):A.a("Yeni nakliye / ta\u015f\u0131nma talebi",v),v,v,v,v,v,v,v,v,v),new B.coe(w,d),v),v)}return new B.FA(s,r,new B.cof(w),new A.F(C.as,x,v),v,y.T)}}
B.HT.prototype={
B(){return new B.anF(new A.c5(null,y.o))}}
B.anF.prototype={
ga4f(){var x,w=this.e
if(w===$){x=this.a.d
x=x==null?null:x.f
x=x==null?C.z:new A.ak(x,C.D,C.C)
w=this.e=new A.L(x,$.I())}return w},
ga4e(){var x,w=this.f
if(w===$){x=this.a.d
x=x==null?null:x.w
x=x==null?C.z:new A.ak(x,C.D,C.C)
w=this.f=new A.L(x,$.I())}return w},
ga1m(){var x,w=this.r
if(w===$){x=this.a.d
x=x==null?null:x.r
x=x==null?C.z:new A.ak(x,C.D,C.C)
w=this.r=new A.L(x,$.I())}return w},
ga1l(){var x,w=this.w
if(w===$){x=this.a.d
x=x==null?null:x.x
x=x==null?C.z:new A.ak(x,C.D,C.C)
w=this.w=new A.L(x,$.I())}return w},
ga76(){var x,w=this.x
if(w===$){x=this.a.d
x=x==null?null:x.ay
x=x==null?C.z:new A.ak(x,C.D,C.C)
w=this.x=new A.L(x,$.I())}return w},
ga4o(){var x,w=this.y
if(w===$){x=this.a.d
x=x==null?null:x.Q
x=x==null?C.z:new A.ak(x,C.D,C.C)
w=this.y=new A.L(x,$.I())}return w},
ga7B(){var x,w=this.z
if(w===$){x=this.a.d
x=x==null?null:x.at
x=x==null?C.z:new A.ak(x,C.D,C.C)
w=this.z=new A.L(x,$.I())}return w},
grr(){var x,w,v=this,u=v.Q
if(u===$){x=A.K(y.N,y.z)
w=v.a.d
w=w==null?null:w.ax
if(w!=null)x.v(0,w)
v.Q!==$&&A.aB()
v.Q=x
u=x}return u},
gJF(){var x,w=this.as
if(w===$){x=this.a.d
w=this.as=x==null?null:x.as}return w},
aO6(){var x,w,v,u,t,s=this,r=[]
for(x=[s.ga4f(),s.ga4e(),s.ga1m(),s.ga1l(),s.ga76(),s.ga4o(),s.ga7B()],w=x.length,v=0;v<w;++v)r.push(x[v].a.a)
for(x=s.grr(),x=new A.am(x,A.J(x).i("am<1,2>")).gK(0);x.k();){u=x.d
w=u.b
if(w!=null){t=J.nb(w)
t=!t.A(w,"")&&!t.A(w,!1)}else t=!1
if(t)r.push(u.a+"="+A.f(w))}r.push(s.gJF())
x=s.at
r.push(x==null?null:x.a)
x=s.at
r.push(x==null?null:x.b)
return C.c.D(r,"\x00")},
ac(){var x,w,v=this
v.an()
x=v.a.d
v.at=x==null?null:x.y
x=v.grr()
w=v.a.c==="courier"?"package_type":"move_type"
x.bS(w,new B.cL9(v))
w=v.aO6()
v.ch!==$&&A.co()
v.ch=w},
q(){var x,w,v,u,t=this
for(x=[t.ga4f(),t.ga4e(),t.ga1m(),t.ga1l(),t.ga76(),t.ga4o(),t.ga7B()],w=x.length,v=0;v<w;++v){u=x[v]
u.G$=$.I()
u.F$=0}t.N()},
a7h(){var x=0,w=A.q(y.H),v,u=this,t
var $async$a7h=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.eaS(),$async$a7h)
case 3:t=e
if(u.c==null){x=1
break}u.j(new B.cKS(u,t))
case 1:return A.o(v,w)}})
return A.p($async$a7h,w)},
UA(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$UA=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(!u.d.gaj().ei()){x=1
break}if(u.a.c!=="courier"&&u.gJF()==null){u.j(new B.cKL(u))
x=1
break}u.j(new B.cKM(u))
t=C.b.t(u.ga4f().a.a)
s=C.b.t(u.ga4e().a.a)
r=u.at
q=r==null
p=q?null:r.a
r=q?null:r.b
q=C.b.t(u.ga1m().a.a)
o=C.b.t(u.ga1l().a.a)
n=u.gJF()
n=n==null?null:n.aY().bg()
m=C.b.t(u.ga7B().a.a)
l=C.b.t(u.ga76().a.a)
k=C.b.t(u.ga4o().a.a)
if(k.length===0)k=null
j=A.l(["pickup_area",t,"pickup_address",s,"pickup_lat",p,"pickup_lng",r,"dropoff_area",q,"dropoff_address",o,"scheduled_at",n,"time_window",m,"note",l,"contact_phone",k,"details",u.grr()],y.N,y.z)
k=u.c
k.toString
i=B.ia(k)
t=u.a
s=t.d
x=s==null?3:5
break
case 3:x=6
return A.h(i.aTK(t.c,j),$async$UA)
case 6:x=4
break
case 5:x=7
return A.h(i.b1F(s.a,j),$async$UA)
case 7:case 4:h=e
if(u.c==null){x=1
break}u.j(new B.cKN(u))
if(h instanceof A.H){t=u.c
t.toString
A.Y(t,!1).a0(!0)}else u.j(new B.cKO(u,h))
case 1:return A.o(v,w)}})
return A.p($async$UA,w)},
UB(d,e,f,g,h,i,j){var x=null
return new A.F(C.aB,A.eX(x,!1,d,A.W(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,e,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),x,!1,x,x,x,new A.e(f,y.O),g,x,h,x,!1,x,x,x,x,x,x,C.p,C.q,x,new B.cKR(j,i,e)),x)},
aO7(d,e,f){return this.UB(d,e,f,null,1,2,!0)},
aO8(d,e,f,g,h){return this.UB(d,e,f,null,g,h,!0)},
bTR(d,e,f,g){return this.UB(d,e,f,null,1,2,g)},
bTS(d,e,f,g,h){return this.UB(d,e,f,g,1,2,h)},
bTT(d,e,f,g,h){return this.UB(d,e,f,null,g,2,h)},
a77(d,e){var x=null
return A.cR(C.B,x,new A.e("job-"+d,y.O),new B.cKQ(this,d),x,A.c(e,x,x,x,x,x,x,x,x,x),J.t(this.grr().h(0,d),!0))},
a1u(d,e,f){var x,w=null,v=this.grr().h(0,d)
v=v==null?w:J.ai(v)
x=f?C.a7:w
return new A.F(C.aB,A.eX(w,!1,w,A.W(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,v,w,new A.e("job-"+d,y.O),x,w,1,w,!1,new B.cKI(this,d,f),w,w,w,w,w,C.p,C.q,w,w),w)},
GX(d,e){return this.a1u(d,e,!1)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n="\u0130l / il\xe7e",m="A\xe7\u0131k adres",l=p.grr(),k=A.a6(l.h(0,"move_type")),j=p.a
if(j.d!=null)j=A.a("Talebi d\xfczenle",o)
else j=j.c==="courier"?A.a("Kurye talebi",o):A.a("Nakliye / ta\u015f\u0131nma talebi",o)
x=Math.max(16,(A.bb(d,C.b2,y.q).w.a.a-720)/2)
w=y.p
v=A.b([],w)
u=y.I
if(p.a.c==="courier"){l=A.a6(l.h(0,"package_type"))
t=A.k(d).e
t===$&&A.d()
t=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.j(t,"tracking.paketTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(s=B.erJ(),s=new A.am(s,A.J(s).i("am<1,2>")).gK(0),r=y.r;s.k();){q=s.d
u.push(new A.aw(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.F,o,r))}v.push(A.bE(t,l,!0,u,D.bTi,new B.cL3(p),y.N))}else{l=A.k(d).e
l===$&&A.d()
l=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.j(l,"tracking.tasimaTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(t=B.erk(),t=new A.am(t,A.J(t).i("am<1,2>")).gK(0),s=y.r;t.k();){q=t.d
u.push(new A.aw(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.F,o,s))}v.push(A.bE(l,k,!0,u,D.bY2,new B.cL4(p),y.N))}v.push(C.v)
v.push(A.c(A.a("Al\u0131nacak adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aO7(p.ga4f(),A.a(n,o),"job-pickup-area"))
v.push(p.aO8(p.ga4e(),A.a(m,o),"job-pickup-address",2,5))
v.push(new A.b3(C.F,o,o,A.cE(C.F5,D.cs0,A.c(p.at==null?A.a("Al\u0131m noktas\u0131 i\xe7in konumumu kullan (iste\u011fe ba\u011fl\u0131)",o):A.a("Al\u0131m konumu eklendi",o),o,o,o,o,o,o,o,o,o),p.gbVr(),o),o))
v.push(A.c(A.a("Teslim edilecek adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aO7(p.ga1m(),A.a(n,o),"job-dropoff-area"))
v.push(p.aO8(p.ga1l(),A.a(m,o),"job-dropoff-address",2,5))
if(p.a.c==="courier")C.c.v(v,A.b([p.a1u("weight_kg",A.a("Yakla\u015f\u0131k a\u011f\u0131rl\u0131k (kg)",o),!0),p.GX("size",A.a("Boyut (\xf6r. ayakkab\u0131 kutusu)",o))],w))
else{l=A.b([],w)
if(k==="evden_eve"||k==="ofis")l.push(p.GX("rooms",A.a("Oda say\u0131s\u0131 / yakla\u015f\u0131k e\u015fya miktar\u0131",o)))
if(k==="tek_parca"||k==="parca_esya")l.push(p.GX("item",A.a("Ta\u015f\u0131nacak e\u015fya",o)))
if(k==="depolama")l.push(p.GX("storage_duration",A.a("Depolama s\xfcresi",o)))
l.push(p.a1u("floor_from",A.a("Al\u0131m kat\u0131",o),!0))
l.push(p.a77("elevator_from",A.a("Al\u0131m adresinde asans\xf6r var",o)))
l.push(p.a1u("floor_to",A.a("Teslim kat\u0131",o),!0))
l.push(p.a77("elevator_to",A.a("Teslim adresinde asans\xf6r var",o)))
l.push(p.GX("access",A.a("Bina / ara\xe7 eri\u015fim notu",o)))
l.push(p.a77("packing",A.a("Paketleme gerekli",o)))
l.push(p.a77("assembly",A.a("Montaj / demontaj gerekli",o)))
l.push(p.GX("fragile",A.a("\xd6zel veya hassas e\u015fya",o)))
C.c.v(v,l)}if(p.gJF()==null)l=p.a.c==="courier"?A.a("Al\u0131m zaman\u0131 (iste\u011fe ba\u011fl\u0131)",o):A.a("Ta\u015f\u0131nma tarihi se\xe7in",o)
else l=B.a3Q(p.gJF())
v.push(A.aJ(!1,C.B,o,o,!0,o,o,o,!0,o,D.ckI,L.du,o,o,o,o,new B.cL5(p,d),!1,o,o,o,o,o,o,o,A.c(l,o,o,o,o,o,o,o,o,o),o,o,o))
v.push(p.bTR(p.ga7B(),A.a("Tercih edilen saat aral\u0131\u011f\u0131 (\xf6r. 09:00-12:00)",o),"job-window",!1))
v.push(p.bTS(p.ga4o(),A.a("\u0130leti\u015fim telefonu (+90\u2026; i\u015fletme yaln\u0131zca anla\u015fmadan sonra g\xf6r\xfcr)",o),"job-phone",C.dE,!1))
v.push(p.bTT(p.ga76(),A.a("A\xe7\u0131klama",o),"job-note",3,!1))
l=p.ay
if(l!=null)v.push(new A.F(C.aB,A.c(l,D.c1S,o,o,o,o,A.ci(o,o,A.x(d).ax.fy,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o))
l=p.ax?o:p.gbTQ()
v.push(A.aC(!1,A.c(p.a.d==null?A.a("Talebi olu\u015ftur",o):A.a("Kaydet",o),o,o,o,o,o,o,o,o,o),C.t,o,o,D.cfm,o,o,o,l,o,o))
return Q.efF(o,A.pa(o,A.bx(v,o,o,new A.az(x,16,x,16),o,o,!1,!1),p.d),new B.cL6(p),o,1/0,!1,j)}}
B.O7.prototype={
B(){return new B.anE(null,null,null)}}
B.anE.prototype={
T(){this.bbc()
if(this.d==null)this.lQ()},
q(){var x=this.f
if(x!=null)x.a1()
x=this.r
if(x!=null)x.a1()
this.bbd()},
lQ(){return this.bBb()},
bBb(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$lQ=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
x=3
return A.h(B.ia(q).b1l(u.a.c),$async$lQ)
case 3:t=e
if(u.c==null){x=1
break}r.a=null
q=!1
if(t instanceof A.H){s=t.a
if(s.d==="customer")if(s.b==="courier")q=s.c==="searching"&&s.ch==null
else q=D.bDb.l(0,s.c)}x=q?4:5
break
case 4:q=u.c
q.toString
p=r
x=6
return A.h(B.ia(q).qw(u.a.c),$async$lQ)
case 6:p.a=e
case 5:if(u.c==null){x=1
break}u.j(new B.cKo(r,u,t))
u.bTP()
case 1:return A.o(v,w)}})
return A.p($async$lQ,w)},
bTP(){var x,w,v,u,t=this,s=t.d
A:{if(s instanceof A.H){x=s.a
w=x
break A}w=null
break A}v=t.f
if(v!=null)v.a1()
v=w!=null
if(v){u=w.c
u=!(u==="delivered"||u==="failed"||u==="completed"||u==="cancelled")}else u=!1
if(u)t.f=A.cx(C.k6,t.gUy())
u=!1
if(v)if(w.d==="driver")if(w.p1){w=w.c
w=!(w==="delivered"||w==="failed"||w==="completed"||w==="cancelled")}else w=u
else w=u
else w=u
if(w){if(t.r==null){t.J_()
t.r=A.EW(C.an,new B.cKs(t))}}else{w=t.r
if(w!=null)w.a1()
t.r=null}},
J_(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$J_=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.eaS(),$async$J_)
case 3:p=e
o=u.c
if(o==null){x=1
break}x=p instanceof A.rY?4:6
break
case 4:t=p.a
s=p.b
r=p.c
x=7
return A.h(B.ia(o).b_j(u.a.c,t,s,r),$async$J_)
case 7:q=e
if(u.c==null){x=1
break}u.j(new B.cKt(u,q))
x=5
break
case 6:u.j(new B.cKu(u,p))
case 5:case 1:return A.o(v,w)}})
return A.p($async$J_,w)},
lP(d,e){return this.bdw(d,e)},
bdw(d,e){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$lP=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:u.j(new B.cJJ(u))
x=3
return A.h(d.$0(),$async$lP)
case 3:t=g
if(u.c==null){x=1
break}u.j(new B.cJK(u))
s=u.c
s.toString
if(t instanceof A.H)r=e
else{r=B.FR(t)
if(r==null)r=""}A.ae(s,r)
r=u.r
if(r!=null)r.a1()
u.r=null
x=4
return A.h(u.lQ(),$async$lP)
case 4:case 1:return A.o(v,w)}})
return A.p($async$lP,w)},
ao5(d,e,f){var x,w=null,v=this.c
v.toString
x=A.k(v).e
x===$&&A.d()
return A.hq(v,!1,A.j(x,"tracking.onayla",w),!1,D.c4W,w,w,"",e,!1,500,3,w,f,O.a9d,d)},
ao4(d,e){return this.ao5(d,e,5)},
GW(d){return this.bnO(d)},
bnO(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n
var $async$GW=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(u.ao5(A.a("Teslim kodu",null),A.a("Al\u0131c\u0131n\u0131n s\xf6yledi\u011fi 6 haneli kod",null),6),$async$GW)
case 3:n=f
if(n==null||u.c==null){x=1
break}u.j(new B.cKm(u))
t=u.c
t.toString
x=4
return A.h(B.ia(t).aUx(d.a,n),$async$GW)
case 4:s=f
if(u.c==null){x=1
break}u.j(new B.cKn(u))
t=u.c
t.toString
A:{r=s instanceof A.H
q=null
if(r){q=s.a
p=q
p=p==null}else p=!1
if(p){p=A.a("Paket teslim edildi.",null)
break A}o=null
p=!1
if(r)if(q!=null){o=q==null?A.cr(q):q
p=o>0}if(p){p=A.a("Kod yanl\u0131\u015f. Kalan deneme: {n}",A.l(["n",o],y.N,y.X))
break A}if(r){p=A.a("\xc7ok fazla yanl\u0131\u015f deneme yap\u0131ld\u0131. 15 dakika sonra yeniden deneyin.",null)
break A}p=B.FR(s)
if(p==null)p=""
break A}A.ae(t,p)
x=5
return A.h(u.lQ(),$async$GW)
case 5:case 1:return A.o(v,w)}})
return A.p($async$GW,w)},
U3(d){return this.bRh(d)},
bRh(d){var x=0,w=A.q(y.H),v=this,u,t,s,r
var $async$U3=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r=v.c
r.toString
u=A.k(r).e
u===$&&A.d()
u=A.j(u,"tracking.konumPaylasimi",null)
t=A.a("Konumunuz yaln\u0131zca bu g\xf6revin m\xfc\u015fterisi ve i\u015fletmeniz taraf\u0131ndan, g\xf6rev s\xfcresince g\xf6r\xfcl\xfcr. G\xf6rev tamamlan\u0131nca ya da iptal edilince payla\u015f\u0131m otomatik durur. Bu ekran a\xe7\u0131kken konum g\xf6nderilir (arka planda g\xf6nderim bu s\xfcr\xfcmde yoktur).",null)
s=v.c
s.toString
s=A.k(s).e
s===$&&A.d()
x=4
return A.h(A.d1(r,null,"share-consent",A.j(s,"tracking.paylasimiBaslat",null),!1,t,u),$async$U3)
case 4:x=f?2:3
break
case 2:x=5
return A.h(v.lP(new B.cKv(v,d),A.a("Konum payla\u015f\u0131m\u0131 ba\u015flad\u0131.",null)),$async$U3)
case 5:case 3:return A.o(null,w)}})
return A.p($async$U3,w)},
Gj(d){return this.bhs(d)},
bhs(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$Gj=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
q=B.ia(q)
t=u.a.d
if(t==null){t=d.ch
t.toString}x=3
return A.h(q.b0r(t),$async$Gj)
case 3:s=f
q=u.c
if(q==null){x=1
break}if(!(s instanceof A.H)){r=B.FR(s)
A.ae(q,r==null?"":r)
x=1
break}q=A.dD(s.a.a)
r.a=q==null?null:q.a
r.b=null
q=u.c
q.toString
x=6
return A.h(A.bL(!0,new B.cJW(r,u,s),q,y.y),$async$Gj)
case 6:x=f===!0&&r.a!=null?4:5
break
case 4:x=7
return A.h(u.lP(new B.cJX(r,u,d),A.a("Atama yap\u0131ld\u0131.",null)),$async$Gj)
case 7:case 5:case 1:return A.o(v,w)}})
return A.p($async$Gj,w)},
n(d){var x,w=null,v=this.d,u=this.a.c,t=A.k(d).e
t===$&&A.d()
t=A.cM(w,C.ab,w,w,w,w,!1,w,A.c(A.j(t,"tracking.isAyrintisi",w),w,w,w,w,w,w,w,w,w),56,1200)
A:{if(v==null){x=C.aK
break A}if(v instanceof A.H){x=this.bTO(d,v.a)
break A}x=B.FR(v)
x=A.bx(A.b([new A.eN(x==null?"":x,C.P,w,w,w)],y.p),w,w,C.K,w,w,!1,!1)
break A}return new A.c7(t,new A.d_(x,1200,!1,w),w,new A.e("job-detail-"+u,y.O))},
bTO(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.x(d),f=a0.d,e=f==="driver"
if(e){x=a0.b==="courier"?D.bbQ:D.bcY
x=x.h(0,a0.c)
w=x==null?C.k:x}else w=f==="business"?B.eUE(a0):C.k
x=a0.c
v=E.axV().h(0,x)
if(v==null)v=x
u=g.ok
t=y.p
v=A.b([A.c(v,D.bVa,h,h,h,h,u.f,h,h,h)],t)
s=a0.b
r=s==="courier"
if(r)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q)v.push(new A.F(C.bA,A.c(a0.fx?A.a("Paket teslim al\u0131nd\u0131",h):A.a("Paket hen\xfcz teslim al\u0131nmad\u0131",h),D.c2z,h,h,h,h,h,h,h,h),h))
v.push(C.o)
v.push(A.c(a0.f+" \u2192 "+a0.r,h,h,h,h,h,h,h,h,h))
q=a0.w
if(q!=null)v.push(A.c(A.a("Al\u0131m: {pickupAddress}",A.l(["pickupAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.x
if(q!=null)v.push(A.c(A.a("Teslim: {dropoffAddress}",A.l(["dropoffAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
for(q=B.eqU(a0),p=q.length,o=0;o<q.length;q.length===p||(0,A.w)(q),++o)v.push(A.c(q[o],h,h,h,h,h,h,h,h,h))
q=a0.CW
if(q!=null)v.push(A.c(A.a("\u0130\u015fletme: {businessName}",A.l(["businessName",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dx
if(q!=null||a0.db!=null)v.push(A.c(A.a("Ara\xe7: {x}",A.l(["x",new A.d7(A.b([a0.db,q],y.m),y.v).D(0," \xb7 ")],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dy
if(q!=null)v.push(A.c(A.a("Anla\u015f\u0131lan \xfccret: {x}",A.l(["x",B.e8w(q,a0.fr)],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.id
if(q!=null)v.push(A.c(A.a("\u0130ptal gerek\xe7esi: {cancelReason}",A.l(["cancelReason",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.k4
if(q!=null){q=A.c(A.a("Teslim kodu: {x}",A.l(["x",q],y.N,y.X)),h,h,h,h,h,u.w,h,h,h)
v.push(A.aT(A.aJ(!1,h,h,h,!0,h,h,h,!0,h,h,N.Rk,h,h,h,h,h,!1,h,h,h,h,h,A.c(A.a("Bu kodu yaln\u0131zca paketi teslim alacak ki\u015fiye verin. Kurye bu kodu girmeden paketi teslim edilmi\u015f g\xf6steremez.",h),h,h,h,h,h,h,h,h,h),h,q,h,h,h),h,h,h,D.cj2,h,h))}if(!r&&x==="completed")C.c.v(v,A.b([C.G,new B.aOt(a0,i.x,new B.cK9(i,a0),new B.cKa(i,a0),h)],t))
v.push(C.G)
v.push(new B.aDV(a0,h))
if(e)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q){q=A.b([C.o],t)
p=a0.p1
if(!p&&!D.bDg.l(0,x)){n=A.k(d).e
n===$&&A.d()
n=A.c(A.j(n,"tracking.konumPaylasiminiBaslat",h),h,h,h,h,h,h,h,h,h)
q.push(A.cw(D.aGj,D.cqL,n,i.x?h:new B.cKb(i,a0),h))}if(p){p=A.k(d).e
p===$&&A.d()
p=A.c(A.j(p,"tracking.konumPaylasiminiDurdur",h),h,h,h,h,h,h,h,h,h)
q.push(A.c6(D.aHc,D.c3m,p,i.x?h:new B.cKe(i,a0),h))}p=i.w
if(p!=null)q.push(new A.F(C.bA,A.c(p,K.a9b,h,h,h,h,h,h,h,h),h))
C.c.v(v,q)}if(w.length!==0){q=A.b([],t)
for(p=w.length,n=y.O,o=0;o<w.length;w.length===p||(0,A.w)(w),++o){m=w[o]
if(i.x)l=h
else l=r&&m==="delivered"?new B.cKf(i,a0):new B.cKg(i,a0,m)
q.push(A.e3(A.c(B.f0K(s,x,m),h,h,h,h,h,h,h,h,h),new A.e("step-"+m,n),l))}C.c.v(v,A.b([C.v,A.a4(C.x,q,C.y,h,8,8)],t))}v.push(C.v)
s=A.b([],t)
q=f==="business"
if(q&&D.bBA.l(0,x)){p=i.x?h:new B.cKh(i,a0)
s.push(A.cv(!1,A.c(a0.cx?A.a("Atamay\u0131 de\u011fi\u015ftir",h):A.a("S\xfcr\xfcc\xfc / kurye ata",h),h,h,h,h,h,h,h,h,h),h,h,h,D.bWR,h,h,h,p,h,h))}if(e||q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")&&x!=="issue"
else e=!1
if(e){e=i.x?h:new B.cKi(i,a0)
p=A.k(d).e
p===$&&A.d()
s.push(A.cv(!1,A.c(A.j(p,"tracking.sorunGecikmeBildir",h),h,h,h,h,h,h,h,h,h),h,h,h,D.cmZ,h,h,h,e,h,h))}e=f==="customer"
if(e&&a0.ok){p=i.x?h:new B.cKj(i,a0)
n=A.k(d).e
n===$&&A.d()
s.push(A.cv(!1,A.c(A.j(n,"tracking.talebiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.cpw,h,h,h,p,h,h))}if(e&&a0.ch==null&&D.bBg.l(0,x)){e=A.k(d).e
e===$&&A.d()
s.push(A.cv(!1,A.c(A.j(e,"tracking.talebiDuzenle",h),h,h,h,h,h,h,h,h,h),h,h,h,D.c_7,h,h,h,new B.cKk(i,d,a0),h,h))}if(q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else e=!1
if(e){e=i.x?h:new B.cKl(i,a0)
x=A.k(d).e
x===$&&A.d()
s.push(A.cv(!1,A.c(A.j(x,"tracking.isiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.cgm,h,h,h,e,h,h))}v.push(A.a4(C.x,s,C.y,h,8,8))
k=i.e
if(k instanceof A.H){j=k.a
e=A.k(d).e
e===$&&A.d()
t=A.b([C.G,A.c(A.j(e,"tracking.teklifler",h),h,h,h,h,h,u.w,h,h,h)],t)
e=J.b6(j)
if(e.gab(j)){x=A.k(d).e
x===$&&A.d()
t.push(A.c(A.j(x,"tracking.henuzTeklifYok",h),h,h,h,h,h,h,h,h,h))}if(r&&e.a7(j,new B.cKc()))t.push(A.c(A.a("\xdccreti kurye i\u015fletmesi belirler; \xf6demeyi do\u011frudan i\u015fletmeye yapars\u0131n\u0131z. Talebi d\xfczenlerseniz bekleyen teklifler ge\xe7ersiz olur.",h),D.bXj,h,h,h,h,h,h,h,h))
t.push(A.bg(j,new B.cKd(i,a0,d),y.t))
C.c.v(v,t)}v.push(C.G)
e=A.k(d).e
e===$&&A.d()
v.push(A.c(A.j(e,"tracking.durumGecmisi",h),h,h,h,h,h,u.w,h,h,h))
for(e=a0.RG,x=A.a3(e).i("cP<1>"),e=new A.cP(e,x),e=new A.aD(e,e.gH(0),x.i("aD<aj.E>")),x=x.i("aj.E");e.k();){u=e.d
if(u==null)u=x.a(u)
t=u.d
if(t==null){t=u.b
s=E.axV().h(0,t)
t=s==null?t:s}t=A.c(t,h,h,h,h,h,h,h,h,h)
s=B.a3Q(u.e)
switch(u.c){case"customer":u=A.a("M\xfc\u015fteri",h)
break
case"business":u=A.a("\u0130\u015fletme",h)
break
case"driver":u=A.a("S\xfcr\xfcc\xfc/kurye",h)
break
default:u=A.a("Sistem",h)
break}v.push(A.aJ(!1,C.B,!0,h,!0,h,h,h,!0,h,h,D.aHA,h,h,h,h,h,!1,h,h,h,h,h,A.c(s+" \xb7 "+u,h,h,h,h,h,h,h,h,h),h,t,h,h,h))}return A.bx(v,h,h,C.K,h,h,!1,!1)}}
B.aDV.prototype={
n(d){var x,w,v,u,t=null,s=A.x(d),r=this.c,q=r.R8,p=r.c
if(p==="delivered"||p==="failed"||p==="completed"||p==="cancelled")return A.c(A.a("\u0130\u015f kapand\u0131; konum payla\u015f\u0131m\u0131 sona erdi.",t),D.c6j,t,t,t,t,t,t,t,t)
if(q==null||!q.a)return A.c(r.b==="courier"?A.a("Kurye g\xf6revi kabul edip konum payla\u015f\u0131m\u0131n\u0131 ba\u015flatt\u0131\u011f\u0131nda kuryenin size do\u011fru geli\u015fini burada g\xf6receksiniz.",t):A.a("S\xfcr\xfcc\xfc g\xf6reve ba\u015flay\u0131p konum payla\u015f\u0131m\u0131n\u0131 a\xe7t\u0131\u011f\u0131nda arac\u0131n konumunu burada g\xf6receksiniz.",t),D.c1O,t,t,t,t,t,t,t,t)
x=q.b
if(x==null)return A.c(A.a("Konum payla\u015f\u0131m\u0131 a\xe7\u0131k; hen\xfcz konum al\u0131nmad\u0131.",t),D.ccz,t,t,t,t,t,t,t,t)
p=q.e==="pickup"
w=p?r.y:r.z
r=q.c
v=y.N
u=y.X
r=A.b([new A.aE(t,260,new B.aug(x,w,D.b1t,t),t),C.o,A.c(A.a("Son konum: {x} ({x2})",A.l(["x",B.a3Q(r),"x2",B.eOj(r)],v,u)),D.c74,t,t,t,t,t,t,t,t)],y.p)
if(q.d)r.push(A.c(A.a("Konum g\xfcncel de\u011fil: son g\xfcncellemeden bu yana yeni konum gelmedi.",t),D.cr9,t,t,t,t,A.ci(t,t,s.ax.fy,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
r.push(A.c(p?A.a("Hedef: al\u0131m adresi",t):A.a("Hedef: teslimat adresi",t),t,t,t,t,t,t,t,t,t))
p=q.f
if(p!=null)r.push(A.c(A.a("Kalan ku\u015f u\xe7u\u015fu mesafe: {distanceKm} km",A.l(["distanceKm",p],v,u)),t,t,t,t,t,t,t,t,t))
p=q.r
if(p!=null)r.push(A.c(A.a("Tahmini var\u0131\u015f: yakla\u015f\u0131k {etaMinutes} dk (kesin de\u011fildir)",A.l(["etaMinutes",p],v,u)),D.ch1,t,t,t,t,t,t,t,t))
p=q.w
if(p!=null)r.push(A.c(p,t,t,t,t,t,s.ok.Q,t,t,t))
return A.y(r,C.m,D.cuo,C.d,C.e,0,C.f)}}
B.aug.prototype={
n(d){return A.bT(new B.dDU(this),A.bS(d).abb(),y.A)}}
B.akf.prototype={
B(){var x=$.I()
return new B.akg(new A.L(C.z,x),new A.L(C.z,x),null,null,null)}}
B.akg.prototype={
jz(){this.j(new B.cdW(this))},
T(){var x,w=this
w.bat()
if(w.d==null){x=w.c
x.toString
w.d=B.ia(x).Xz()}if(w.e==null){x=w.c
x.toString
w.e=B.ia(x).aSq()}},
q(){var x=this.r,w=$.I()
x.G$=w
x.F$=0
x=this.w
x.G$=w
x.F$=0
this.bau()},
a75(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a75=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(u.f==null||C.b.t(u.r.a.a).length===0){u.j(new B.cdO(u))
x=1
break}t=u.c
t.toString
t=B.ia(t)
s=u.f
s.toString
x=3
return A.h(t.aQc(s,C.b.t(u.r.a.a),C.b.t(u.w.a.a)),$async$a75)
case 3:r=e
if(u.c==null){x=1
break}u.j(new B.cdP(u,r))
case 1:return A.o(v,w)}})
return A.p($async$a75,w)},
n(d){var x,w=this,v=null,u=A.x(d),t=w.d,s=A.a("\u0130zledi\u011finiz g\xf6nderi yok.",v),r=A.c(A.a("Kargo firmalar\u0131 canl\u0131 ara\xe7 konumu vermez: burada yaln\u0131zca firman\u0131n tarama olaylar\u0131 (son nokta ve zaman) g\xf6sterilir.",v),D.cmy,v,v,v,v,v,v,v,v),q=A.bT(new B.cdU(w),w.e,y.U),p=A.k(d).e
p===$&&A.d()
p=A.a_(v,C.k,!1,v,!0,C.n,v,A.a0(),w.r,v,v,v,v,v,2,A.W(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.j(p,"tracking.takipNumarasi",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.l,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.cwN,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.r,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)
x=A.k(d).e
x===$&&A.d()
x=A.b([r,C.v,q,C.v,p,C.v,A.a_(v,C.k,!1,v,!0,C.n,v,A.a0(),w.w,v,v,v,v,v,2,A.W(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.j(x,"tracking.adIstegeBagli",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.l,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.clX,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.r,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)],y.p)
r=w.x
if(r!=null)x.push(A.c(r,D.chr,v,v,v,v,A.ci(v,v,u.ax.fy,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
x.push(C.o)
r=A.k(d).e
r===$&&A.d()
x.push(A.aC(!1,A.c(A.j(r,"tracking.gonderiyiIzle",v),v,v,v,v,v,v,v,v,v),C.t,v,v,D.cnC,v,v,v,w.gbTN(),v,v))
return new B.FA(t,s,new B.cdV(w),A.aT(new A.F(C.ac,A.y(x,C.m,v,C.d,C.e,0,C.f),v),v,v,v,v,v,v),v,y.R)}}
B.a0P.prototype={
B(){return new B.ajO(null,null,null)}}
B.ajO.prototype={
gxC(){var x,w=this.f
if(w===$){x=this.a.c
w=this.f="open_"+(x==null?"moving":x)}return w},
T(){var x,w=this
w.bao()
if(w.d==null){x=w.c
x.toString
w.d=P.mJ(x).Lt()}},
lQ(){var x,w,v=this,u=v.e
if(u==null)return
x=v.c
x.toString
w=B.ia(x)
switch(v.gxC()){case"open_moving":x=w.atu(u,"moving")
break
case"open_courier":x=w.atu(u,"courier")
break
case"active":x=B.a3H(w.apH(u,!0),v.a.c)
break
default:x=B.a3H(w.apH(u,!1),v.a.c)
break}v.r=x},
Uz(d){return this.bDM(d)},
bDM(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Uz=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=$.I()
o=new A.L(C.z,p)
n=new A.L(C.z,p)
p=u.c
p.toString
x=3
return A.h(A.bL(!0,new B.caq(u,o,n,d),p,y.y),$async$Uz)
case 3:t=f
p=o.a.a
s=A.rw(A.aq(p,",","."))
if(t!==!0||s==null||u.c==null){x=1
break}p=u.c
p.toString
p=B.ia(p)
r=u.e
r.toString
x=4
return A.h(p.ay_(d.a,r,s,C.b.t(n.a.a)),$async$Uz)
case 4:q=f
p=u.c
if(p==null){x=1
break}if(q instanceof A.H)r=A.a("Teklif g\xf6nderildi.",null)
else{r=B.FR(q)
if(r==null)r=""}A.ae(p,r)
u.j(u.gUy())
case 1:return A.o(v,w)}})
return A.p($async$Uz,w)},
n(d){return A.bT(new B.caz(this),this.d,y.x)}}
B.aTd.prototype={
n(d){return A.bT(new B.cZC(),this.c,y.u)}}
B.a19.prototype={
B(){return new B.aP0(null,null,null)}}
B.aP0.prototype={
T(){var x,w=this
w.baV()
if(w.e==null){x=w.c
x.toString
w.e=B.a3H(B.ia(x).arf(!0),w.a.c)}},
C4(){return this.j(new B.ct0(this))},
n(d){var x,w,v,u=this,t=null,s=u.d,r=u.e,q=s?A.a("Size atanm\u0131\u015f aktif g\xf6rev yok.",t):A.a("Tamamlanm\u0131\u015f g\xf6rev yok.",t),p=A.k(d).e
p===$&&A.d()
p=A.c(A.j(p,"tracking.aktifGorevler",t),t,t,t,t,t,t,t,t,t)
x=y.Q
w=A.k(d).e
w===$&&A.d()
v=y.y
return new B.FA(r,q,new B.ct2(u),A.kn(!1,D.ck5,new B.ct3(u),A.b([new A.dc(!0,t,p,x),new A.dc(!1,t,A.c(A.j(w,"tracking.gorevGecmisi",t),t,t,t,t,t,t,t,t,t),x)],y.Y),A.bU([u.d],v),!0,v),new A.e("driver-list-"+s,y.O),y.T)}}
B.avh.prototype={
T(){var x,w,v=this
v.a5()
x=v.c
x.toString
w=A.fN(x)
if(w!==v.aW$){v.aW$=w
x=v.aE$
if(x!=null)x.a1()
v.aE$=w.gdz().cF(new B.dKd(v))}},
q(){var x=this.aF$
if(x!=null)x.a1()
x=this.aE$
if(x!=null)x.a1()
this.N()}}
B.avm.prototype={
T(){var x,w,v=this
v.a5()
x=v.c
x.toString
w=A.fN(x)
if(w!==v.aW$){v.aW$=w
x=v.aE$
if(x!=null)x.a1()
v.aE$=w.gdz().cF(new B.dKj(v))}},
q(){var x=this.aF$
if(x!=null)x.a1()
x=this.aE$
if(x!=null)x.a1()
this.N()}}
B.avB.prototype={
T(){var x,w,v=this
v.a5()
x=v.c
x.toString
w=A.fN(x)
if(w!==v.aW$){v.aW$=w
x=v.aE$
if(x!=null)x.a1()
v.aE$=w.gdz().cF(new B.dKt(v))}},
q(){var x=this.aF$
if(x!=null)x.a1()
x=this.aE$
if(x!=null)x.a1()
this.N()}}
B.avK.prototype={
T(){var x,w,v=this
v.a5()
x=v.c
x.toString
w=A.fN(x)
if(w!==v.aW$){v.aW$=w
x=v.aE$
if(x!=null)x.a1()
v.aE$=w.gdz().cF(new B.dKz(v))}},
q(){var x=this.aF$
if(x!=null)x.a1()
x=this.aE$
if(x!=null)x.a1()
this.N()}}
B.avZ.prototype={
T(){var x,w,v=this
v.a5()
x=v.c
x.toString
w=A.fN(x)
if(w!==v.aW$){v.aW$=w
x=v.aE$
if(x!=null)x.a1()
v.aE$=w.gdz().cF(new B.dKI(v))}},
q(){var x=this.aF$
if(x!=null)x.a1()
x=this.aE$
if(x!=null)x.a1()
this.N()}}
var z=a.updateTypes(["A<~>()","HT(v)","O7(v)","~()"])
B.dKd.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bD5.l(0,w)))return
w=this.a
x=w.aF$
if(x!=null)x.a1()
w.aF$=A.cx(C.b9,new B.dKc(w))},
$S:24}
B.dKj.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bBJ.l(0,w)))return
w=this.a
x=w.aF$
if(x!=null)x.a1()
w.aF$=A.cx(C.b9,new B.dKi(w))},
$S:24}
B.dKt.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bBx.l(0,w)))return
w=this.a
x=w.aF$
if(x!=null)x.a1()
w.aF$=A.cx(C.b9,new B.dKs(w))},
$S:24}
B.dKz.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bD8.l(0,w)))return
w=this.a
x=w.aF$
if(x!=null)x.a1()
w.aF$=A.cx(C.b9,new B.dKy(w))},
$S:24}
B.dKI.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bAU.l(0,w)))return
w=this.a
x=w.aF$
if(x!=null)x.a1()
w.aF$=A.cx(C.b9,new B.dKH(w))},
$S:24}
B.dKc.prototype={
$0(){var x=this.a
if(x.c!=null)x.j(x.gUy())},
$S:0}
B.dKi.prototype={
$0(){var x=this.a
if(x.c!=null)x.jz()},
$S:0}
B.dKs.prototype={
$0(){var x=this.a
if(x.c!=null)x.C4()},
$S:0}
B.dKy.prototype={
$0(){var x=this.a
if(x.c!=null)x.C4()},
$S:0}
B.dKH.prototype={
$0(){var x=this.a
if(x.c!=null)x.lQ()},
$S:0}
B.dPR.prototype={
$1(d){return C.b.S(C.h.p(d),2,"0")},
$S:18}
B.dXk.prototype={
$1(d){var x,w=this.a.h(0,d)
A:{if(w==null||""===w||!1===w){x=null
break A}x=A.f(w)
break A}return x},
$S:62}
B.dXj.prototype={
$3(d,e,f){var x,w=this.a
if(w.$1(e)==null)w=null
else{w=A.f(w.$1(e))
x=J.t(this.b.h(0,f),!0)?A.a("asans\xf6r var",null):A.a("asans\xf6r yok",null)
x=d+": "+w+" \xb7 "+x
w=x}return w},
$S:1981}
B.bRo.prototype={
$1(d){return new B.Kc(this.a,null)},
$S:591}
B.bRm.prototype={
$1(d){return D.bRc},
$S:592}
B.ddR.prototype={
$2(d,e){var x,w,v,u=null,t=e.b,s=A.b([],y.p)
if(!(t instanceof A.ap)){x=this.a.f
if(x!=null)s.push(x)}if(t==null)s.push(C.aK)
else if(t instanceof A.H){w=t.a
x=J.b6(w)
v=this.a
if(x.gab(w))s.push(new A.F(C.K,A.c(v.d,D.cmI,u,u,u,u,u,u,u,u),u))
else C.c.v(s,x.dv(w,new B.ddQ(v,d),y.l))}else{x=s.length===0?0:12
v=B.FR(t)
if(v==null)v=""
s.push(new A.F(new A.az(0,x,0,0),new A.eN(v,C.P,u,u,D.crf),u))}return A.bx(s,u,u,C.K,u,u,!1,!1)},
$S(){return this.a.$ti.i("i6(v,aU<U<u<1>>>)")}}
B.ddQ.prototype={
$1(d){return this.a.e.$2(this.b,d)},
$S(){return this.a.$ti.i("r(1)")}}
B.cob.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ia(w).at5(x.a.c)},
$S:0}
B.coe.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(A.Y(v.b,!1).aV(A.ca(new B.cod(u),!1,null,y.y)),$async$$0)
case 2:if(e===!0)u.C4()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cod.prototype={
$1(d){return new B.HT(this.a.a.c,null,null)},
$S:z+1}
B.cof.prototype={
$2(d,e){return B.e8h(d,e,null,!1,new B.coc(this.a,d,e))},
$S:323}
B.coc.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bln(v.b,v.c.a,null),$async$$0)
case 2:v.a.C4()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cL9.prototype={
$0(){return this.a.a.c==="courier"?"kucuk_paket":"evden_eve"},
$S:48}
B.cKS.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.rY){w.at=new A.aCn(x.a,x.b)
w.ay=null}else w.ay=A.a("Konum al\u0131namad\u0131; adresi elle yaz\u0131n (konum zorunlu de\u011fil).",null)},
$S:0}
B.cKL.prototype={
$0(){return this.a.ay=A.a("Ta\u015f\u0131nma tarihi se\xe7in.",null)},
$S:0}
B.cKM.prototype={
$0(){var x=this.a
x.ax=!0
x.ay=null},
$S:0}
B.cKN.prototype={
$0(){return this.a.ax=!1},
$S:0}
B.cKO.prototype={
$0(){return this.a.ay=B.FR(this.b)},
$S:0}
B.cKR.prototype={
$1(d){var x
if(!this.a)x=null
else{x=this.b
x=C.b.t(d==null?"":d).length<x?A.a("{label} zorunludur (en az {minLength} karakter).",A.l(["label",this.c,"minLength",x],y.N,y.X)):null}return x},
$S:37}
B.cKQ.prototype={
$1(d){var x=this.a
return x.j(new B.cKP(x,this.b,d))},
$S:2}
B.cKP.prototype={
$0(){var x=this.c
this.a.grr().m(0,this.b,x)
return x},
$S:0}
B.cKI.prototype={
$1(d){var x=this.a.grr(),w=this.c?A.rw(d):C.b.t(d)
x.m(0,this.b,w)
return w},
$S:3}
B.cL6.prototype={
$0(){var x=this.a,w=x.aO6()
x=x.ch
x===$&&A.d()
return w!==x},
$S:52}
B.cL3.prototype={
$1(d){var x=this.a
return x.j(new B.cKW(x,d))},
$S:4}
B.cKW.prototype={
$0(){var x=this.b
this.a.grr().m(0,"package_type",x)
return x},
$S:0}
B.cL4.prototype={
$1(d){var x=this.a
return x.j(new B.cKV(x,d))},
$S:4}
B.cKV.prototype={
$0(){var x=this.b
this.a.grr().m(0,"move_type",x)
return x},
$S:0}
B.cL5.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=new A.av(Date.now(),0,!1)
s=t.ao(31536e9)
r=v.a
q=r.gJF()
if(q==null)q=t.ao(864e8)
x=2
return A.h(A.i3(v.b,t,null,q,s),$async$$0)
case 2:u=e
if(u!=null)r.j(new B.cKU(r,u))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cKU.prototype={
$0(){return this.a.as=this.b.ao(324e8)},
$S:0}
B.blp.prototype={
$1(d){return new B.O7(this.a,this.b,null)},
$S:z+2}
B.cKo.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a},
$S:0}
B.cKs.prototype={
$1(d){return this.a.J_()},
$S:103}
B.cKt.prototype={
$0(){var x=this.b
x=x instanceof A.H?A.a("Konum g\xf6nderildi: {x}",A.l(["x",B.a3Q(new A.av(Date.now(),0,!1))],y.N,y.X)):B.FR(x)
return this.a.w=x},
$S:0}
B.cKu.prototype={
$0(){var x,w=this.b
A:{if(w instanceof A.CE){x=A.a("Konum izni verilmedi; m\xfc\u015fteri konumunuzu G\xd6REMEZ. \u0130zni taray\u0131c\u0131/cihaz ayarlar\u0131ndan verin.",null)
break A}if(w instanceof A.H5){x=A.a("Bu cihazda konum okunam\u0131yor; m\xfc\u015fteri konumunuzu g\xf6remez.",null)
break A}x=A.a('Konum al\u0131namad\u0131; son g\xf6nderilen konum eskidik\xe7e "g\xfcncel de\u011fil" g\xf6r\xfcn\xfcr.',null)
break A}return this.a.w=x},
$S:0}
B.cJJ.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cJK.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cKm.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cKn.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cKv.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).axM(this.b.a)},
$S:14}
B.cJW.prototype={
$1(d){return new A.tM(new B.cJV(this.a,this.b,this.c),null)},
$S:163}
B.cJV.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=this.b,i=j.c
i.toString
i=A.k(i).e
i===$&&A.d()
i=A.c(A.j(i,"tracking.surucuKuryeVeArac",k),k,k,k,k,k,k,k,k,k)
x=this.a
w=x.a
v=j.c
v.toString
v=A.k(v).e
v===$&&A.d()
v=A.W(k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.j(v,"tracking.surucuKurye",k),k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k)
u=A.b([],y.I)
for(t=this.c.a,s=t.a,r=s.length,q=y.N,p=y.X,o=y.r,n=0;n<s.length;s.length===r||(0,A.w)(s),++n){m=s[n]
u.push(new A.aw(m.a,!0,A.c(A.a("{name} ({activeJobs} aktif i\u015f)",A.l(["name",m.b,"activeJobs",m.c],q,p)),k,k,k,k,k,k,k,k,k),C.F,k,o))}w=A.bE(v,w,!0,u,D.c_1,new B.cJR(x,e),q)
v=x.b
u=j.c
u.toString
u=A.k(u).e
u===$&&A.d()
u=A.W(k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.j(u,"tracking.arac",k),k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k)
s=j.c
s.toString
s=A.k(s).e
s===$&&A.d()
r=y.B
s=A.b([A.dp(A.c(A.j(s,"tracking.aracYok",k),k,k,k,k,k,k,k,k,k),!0,k,r)],y.b)
for(t=t.b,q=t.length,p=y.d,n=0;n<t.length;t.length===q||(0,A.w)(t),++n){l=t[n]
s.push(new A.aw(l.a,!0,A.c(l.c+" \xb7 "+l.b,k,k,k,k,k,k,k,k,k),C.F,k,p))}t=y.p
r=A.y(A.b([w,A.bE(u,v,!0,s,D.bY8,new B.cJS(x,e),r)],t),C.w,k,C.d,C.H,12,C.f)
s=j.c
s.toString
s=A.k(s).e
s===$&&A.d()
s=A.a5(A.c(A.j(s,"tracking.vazgec",k),k,k,k,k,k,k,k,k,k),k,k,k,new B.cJT(d),k,k)
x=x.a==null?k:new B.cJU(d)
j=j.c
j.toString
j=A.k(j).e
j===$&&A.d()
return A.bH(A.b([s,A.aC(!1,A.c(A.j(j,"tracking.ata",k),k,k,k,k,k,k,k,k,k),C.t,k,k,D.cpM,k,k,k,x,k,k)],t),r,k,k,!0,i)},
$S:152}
B.cJR.prototype={
$1(d){return this.b.$1(new B.cJQ(this.a,d))},
$S:4}
B.cJQ.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.cJS.prototype={
$1(d){return this.b.$1(new B.cJP(this.a,d))},
$S:4}
B.cJP.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.cJT.prototype={
$0(){A.Y(this.a,!1).a0(!1)
return null},
$S:0}
B.cJU.prototype={
$0(){A.Y(this.a,!1).a0(!0)
return null},
$S:0}
B.cJX.prototype={
$0(){var x,w,v=this.b.c
v.toString
v=B.ia(v)
x=this.a
w=x.a
w.toString
return v.aRk(this.c.a,w,x.b)},
$S:14}
B.cK9.prototype={
$0(){var x=this.a
return x.lP(new B.cK8(x,this.b),A.a("Teslimi onaylad\u0131n\u0131z.",null))},
$S:0}
B.cK8.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).aT1(this.b.a)},
$S:14}
B.cKa.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.h(t.ao4(A.a("Hasar bildir",null),A.a("Hangi e\u015fya, nas\u0131l zarar g\xf6rd\xfc?",null)),$async$$0)
case 3:s=e
if(s==null){x=1
break}x=4
return A.h(t.lP(new B.cK7(t,u.b,s),A.a("Hasar kayd\u0131 i\u015fletmeye iletildi.",null)),$async$$0)
case 4:case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cK7.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).Kh(this.b.a,this.c)},
$S:14}
B.cKb.prototype={
$0(){return this.a.U3(this.b)},
$S:0}
B.cKe.prototype={
$0(){var x=this.a
return x.lP(new B.cK6(x,this.b),A.a("Konum payla\u015f\u0131m\u0131 durduruldu.",null))},
$S:0}
B.cK6.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).axP(this.b.a)},
$S:14}
B.cKf.prototype={
$0(){return this.a.GW(this.b)},
$S:0}
B.cKg.prototype={
$0(){var x=this.a
return x.lP(new B.cK5(x,this.b,this.c),A.a("Durum g\xfcncellendi.",null))},
$S:0}
B.cK5.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).b1o(this.b.a,this.c)},
$S:14}
B.cKh.prototype={
$0(){return this.a.Gj(this.b)},
$S:0}
B.cKi.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.ao4("Sorun bildir",A.a("A\xe7\u0131klama",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cK4(u,v.b,t),"Sorun bildirildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cK4.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).b05(this.b.a,this.c)},
$S:14}
B.cKj.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.ao5("Talebi iptal et",A.a("Neden (iste\u011fe ba\u011fl\u0131)",null),0),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cK3(u,v.b,t),"Talep iptal edildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cK3.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).apR(this.b.a,this.c)},
$S:14}
B.cKk.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=4
return A.h(A.Y(v.b,!1).aV(A.ca(new B.cK2(v.c),!1,null,y.y)),$async$$0)
case 4:x=e===!0?2:3
break
case 2:x=5
return A.h(v.a.lQ(),$async$$0)
case 5:case 3:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cK2.prototype={
$1(d){var x=this.a
return new B.HT(x.b,x,null)},
$S:z+1}
B.cKl.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.ao4(A.a("\u0130\u015fi iptal et",null),A.a("Gerek\xe7e (zorunlu)",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cK1(u,v.b,t),A.a("\u0130\u015f iptal edildi.",null)),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cK1.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).apR(this.b.a,this.c)},
$S:14}
B.cKc.prototype={
$1(d){return d.e==="pending"},
$S:1983}
B.cKd.prototype={
$1(d){var x,w,v=null,u=d.a,t=y.O,s=A.c(d.b+" \xb7 "+B.e8w(d.c,d.d),v,v,v,v,v,v,v,v,v),r=A.b([],y.s),q=d.f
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
w=A.k(x).e
w===$&&A.d()
w=A.a5(A.c(A.j(w,"tracking.reddet",v),v,v,v,v,v,v,v,v,v),new A.e("offer-reject-"+u,t),v,v,new B.cK_(q,d),v,v)
x=A.k(x).e
x===$&&A.d()
q=A.a4(C.x,A.b([w,A.e3(A.c(A.j(x,"tracking.kabulEt",v),v,v,v,v,v,v,v,v,v),new A.e("offer-accept-"+u,t),new B.cK0(q,d))],y.p),C.y,v,0,4)}else q=v
return A.aT(A.aJ(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,r,v,s,v,q,v),v,v,v,new A.e("offer-"+u,t),v,v)},
$S:1984}
B.cK_.prototype={
$0(){var x=this.a
return x.lP(new B.cJZ(x,this.b),"Teklif reddedildi.")},
$S:0}
B.cJZ.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).aup(this.b.a,!1)},
$S:14}
B.cK0.prototype={
$0(){var x=this.a
return x.lP(new B.cJY(x,this.b),"Teklif kabul edildi.")},
$S:0}
B.cJY.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).aup(this.b.a,!0)},
$S:14}
B.dDU.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
A:{if(o instanceof A.H){x=o.a
w=x
break A}w=p
break A}if(w==null){w=A.x(d).ax
v=w.p3
w=v==null?w.k2:v
v=this.a.c
return A.bB(C.ai,A.c(A.a("S\xfcr\xfcc\xfc konumu: {x}, {x2}",A.l(["x",C.i.ah(v.a,5),"x2",C.i.ah(v.b,5)],y.N,y.X)),p,p,p,p,p,p,p,p,p),C.t,w,p,p,p,p,D.ci8,p,p,p,p,p)}v=A.x(d)
u=this.a
t=u.c
s=t.a
t=t.b
r=A.b([new A.i7("driver",A.a("S\xfcr\xfcc\xfc / kurye",p),s,t,!1,p,p,C.k,C.k)],y.e)
q=u.d
if(q!=null)r.push(new A.i7("target",A.a("Hedef adres",p),q.a,q.b,!1,p,p,C.k,C.k))
C.c.v(r,u.e)
return new A.Py(w,r,v.ax.a===C.aS,"driver",p,new A.I2(s,t),p,D.c2v)},
$S:540}
B.cdW.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ia(w).Xz()},
$S:0}
B.cdO.prototype={
$0(){return this.a.x=A.a("Firma ve takip numaras\u0131 zorunludur.",null)},
$S:0}
B.cdP.prototype={
$0(){var x=this.a,w=this.b,v=w instanceof A.H
x.x=v?null:B.FR(w)
if(v){x.r.bF(C.aE)
x.w.bF(C.aE)
w=x.c
w.toString
x.d=B.ia(w).Xz()}},
$S:0}
B.cdU.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b
A:{if(k instanceof A.H){x=k.a
w=x
break A}w=D.b0z
break A}v=this.a
u=v.f
t=A.k(d).e
t===$&&A.d()
t=A.W(l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,A.j(t,"tracking.kargoFirmasi",l),l,!0,!0,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
s=A.b([],y.I)
for(w=J.P(w),r=y.r,q=y.N,p=y.X;w.k();){o=w.gu()
n=o.a
m=o.c
o=o.b
s.push(new A.aw(n,!0,A.c(m?o:A.a("{name} (ba\u011flant\u0131 yok)",A.l(["name",o],q,p)),l,l,l,l,l,l,l,l,l),C.F,l,r))}return A.bE(t,u,!0,s,D.bY5,new B.cdT(v),q)},
$S:1985}
B.cdT.prototype={
$1(d){var x=this.a
return x.j(new B.cdR(x,d))},
$S:4}
B.cdR.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cdV.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.a,l=y.O,k=e.e
k=A.c((k==null?e.b:k)+" \xb7 "+e.c,n,n,n,n,n,n,n,n,n)
x=A.b([],y.s)
w=e.f
if(w!=null){v=B.epu().h(0,w)
x.push(v==null?w:v)}else x.push(A.a("Hen\xfcz olay yok",n))
w=e.r
if(w!=null)x.push(A.a("Son olay: {x}",A.l(["x",B.a3Q(w)],y.N,y.X)))
if(!e.d)x.push(A.a("Firma API ba\u011flant\u0131s\u0131 yap\u0131land\u0131r\u0131lmad\u0131; durum otomatik g\xfcncellenmez",n))
w=e.x
if(w!=null)x.push(A.a("Son sorgu hatas\u0131: {lastError}",A.l(["lastError",w],y.N,y.X)))
x=A.c(C.c.D(x," \xb7 "),n,n,n,n,n,n,n,n,n)
w=A.b([],y.p)
for(v=e.y,u=v.length,t=y.m,s=y.v,r=0;r<v.length;v.length===u||(0,A.w)(v),++r){q=v[r]
p=q.a
o=B.epu().h(0,p)
p=A.c(o==null?p:o,n,n,n,n,n,n,n,n,n)
w.push(A.aJ(!1,n,!0,n,!0,n,n,n,!0,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,A.c(new A.d7(A.b([q.c,B.a3Q(q.d)],t),s).D(0," \xb7 "),n,n,n,n,n,n,n,n,n),n,p,n,n,n))}v=A.k(d).e
v===$&&A.d()
w.push(A.a5(A.c(A.j(v,"tracking.izlemeyiBirak",n),n,n,n,n,n,n,n,n,n),new A.e("cargo-remove-"+m,l),n,n,new B.cdS(this.a,d,e),n,n))
return A.aT(A.hM(w,n,n,n,!1,n,n,!1,n,n,x,n,k),n,n,n,new A.e("cargo-"+m,l),n,n)},
$S:1986}
B.cdS.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.ia(s).b_M(u.c.a),$async$$0)
case 3:r=e
q=u.a
if(q.c==null){x=1
break}t=B.FR(r)
if(t!=null){s=q.c
s.toString
A.ae(s,t)
x=1
break}q.j(new B.cdQ(q,s))
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cdQ.prototype={
$0(){this.a.d=B.ia(this.b).Xz()},
$S:0}
B.caq.prototype={
$1(d){var x,w,v,u=this,t=null,s=u.a,r=s.c
r.toString
r=A.k(r).e
r===$&&A.d()
r=A.c(A.j(r,"tracking.teklifVer",t),t,t,t,t,t,t,t,t,t)
x=s.c
x.toString
x=A.k(x).e
x===$&&A.d()
x=A.a_(t,C.k,!1,t,!0,C.n,t,A.a0(),u.b,t,t,t,t,t,2,A.W(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.j(x,"tracking.tutarTry",t),t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.l,!0,t,t,!0,t,!1,t,C.u,t,t,t,M.JO,t,C.b7,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.r,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)
if(u.d.b==="courier")w=A.a("Ko\u015fullar (iste\u011fe ba\u011fl\u0131)",t)
else{w=s.c
w.toString
w=A.k(w).e
w===$&&A.d()
w=A.j(w,"tracking.kosullarPaketlemeMontaj",t)}v=y.p
w=A.y(A.b([x,A.a_(t,C.k,!1,t,!0,C.n,t,A.a0(),u.c,t,t,t,t,t,2,A.W(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,w,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.l,!0,t,t,!0,t,!1,t,C.u,t,t,t,D.cwO,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.r,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)],v),C.w,t,C.d,C.H,12,C.f)
x=s.c
x.toString
x=A.k(x).e
x===$&&A.d()
x=A.a5(A.c(A.j(x,"tracking.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.cao(d),t,t)
s=s.c
s.toString
s=A.k(s).e
s===$&&A.d()
return A.bH(A.b([x,A.aC(!1,A.c(A.j(s,"tracking.gonder",t),t,t,t,t,t,t,t,t,t),C.t,t,t,F.a9q,t,t,t,new B.cap(d),t,t)],v),w,t,t,!0,r)},
$S:40}
B.cao.prototype={
$0(){A.Y(this.a,!1).a0(!1)
return null},
$S:0}
B.cap.prototype={
$0(){A.Y(this.a,!1).a0(!0)
return null},
$S:0}
B.caz.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.b
A:{if(m instanceof A.H){x=J.eD(m.a,new B.cav())
x=A.a1(x,x.$ti.i("ad.E"))
break A}x=D.b0x
break A}if(m==null)return C.aK
if(x.length===0)return new A.F(C.K,A.c(A.a('Lojistik yetkisi olan bir i\u015fletmeniz yok. \u0130\u015fletme sahibi ya da "Lojistik i\u015flemleri" yetkili \xe7al\u0131\u015fan bu b\xf6l\xfcm\xfc kullan\u0131r.',n),D.c0B,n,n,n,n,n,n,n,n),n)
w=this.a
if(w.e==null){w.e=C.c.gV(x).a
w.lQ()}v=w.e
u=A.k(d).e
u===$&&A.d()
u=A.W(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.j(u,"tracking.isletme",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
t=A.b([],y.I)
for(s=x.length,r=y.r,q=0;q<x.length;x.length===s||(0,A.w)(x),++q){p=x[q]
t.push(new A.aw(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.F,n,r))}x=y.N
t=A.bE(u,v,!0,t,D.cs8,new B.caw(w),x)
v=A.b([],y.i)
if(w.a.c!=="courier"){u=A.k(d).e
u===$&&A.d()
v.push(new A.dc("open_moving",n,A.c(A.j(u,"tracking.nakliyeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}if(w.a.c!=="moving"&&!A.axF(A.iH(d),"courier",!1)){u=A.k(d).e
u===$&&A.d()
v.push(new A.dc("open_courier",n,A.c(A.j(u,"tracking.kuryeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}u=A.k(d).e
u===$&&A.d()
s=y.n
v.push(new A.dc("active",n,A.c(A.j(u,"tracking.aktifIsler",n),n,n,n,n,n,n,n,n,n),s))
u=A.k(d).e
u===$&&A.d()
v.push(new A.dc("history",n,A.c(A.j(u,"tracking.gecmis",n),n,n,n,n,n,n,n,n,n),s))
x=A.kn(!1,D.cvF,new B.cax(w),v,A.bU([w.gxC()],x),!0,x)
v=w.gxC()
s=w.e
u=w.r
switch(w.gxC()){case"active":r=A.a("Aktif i\u015f yok.",n)
break
case"history":r=A.a("Ge\xe7mi\u015f i\u015f yok.",n)
break
default:r=A.a("A\xe7\u0131k talep yok.",n)
break}o=w.gxC()==="active"?new B.aTd(w.r,n):n
return A.y(A.b([new A.F(D.axR,t,n),new A.F(C.ac,x,n),A.as(new B.FA(u,r,new B.cay(w),o,new A.e("business-list-"+v+"-"+A.f(s),y.O),y.T),1)],y.p),C.w,n,C.d,C.e,0,C.f)},
$S:1987}
B.cav.prototype={
$1(d){return d.a!=null},
$S:1988}
B.caw.prototype={
$1(d){var x=this.a
return x.j(new B.cau(x,d))},
$S:4}
B.cau.prototype={
$0(){var x=this.a
x.e=this.b
x.lQ()},
$S:0}
B.cax.prototype={
$1(d){var x=this.a
return x.j(new B.cat(x,d))},
$S:76}
B.cat.prototype={
$0(){var x=this.a,w=this.b
x.f=w.gV(w)
x.lQ()},
$S:0}
B.cay.prototype={
$2(d,e){var x,w=null,v=this.a,u=C.b.ak(v.gxC(),"open"),t=v.gxC()
A:{if("open_moving"===t||"open_courier"===t){x=e.p2
x=A.a5(A.c(x==null?A.a("Teklif ver",w):A.a("Teklifi g\xfcncelle ({x})",A.l(["x",B.e8w(x,e.fr)],y.N,y.X)),w,w,w,w,w,w,w,w,w),new A.e("offer-"+e.a,y.O),w,w,new B.car(v,e),w,w)
break A}x=w
break A}return B.e8h(d,e,x,u,new B.cas(v,d,e))},
$S:323}
B.cas.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
if(C.b.ak(t.gxC(),"open")){x=1
break}x=3
return A.h(B.bln(u.b,u.c.a,t.e),$async$$0)
case 3:if(t.c!=null)t.j(t.gUy())
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.car.prototype={
$0(){return this.a.Uz(this.b)},
$S:0}
B.cZC.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b
A:{if(j instanceof A.H){x=j.a
w=x
break A}w=D.b0y
break A}v=A.b([],y.w)
for(u=J.cX(w),t=u.gK(w);t.k();){s=t.gu()
r=s.R8
if((r==null?k:r.b)!=null)v.push(s)}q=new A.a7(v,new B.cZA(),y.Z).gH(0)
p=u.dw(w,new B.cZB()).gH(0)
w=A.b([A.c(A.a("Aktif i\u015f: {length} \xb7 Canl\u0131 konum: {length2} \xb7 G\xfcncel olmayan konum: {stale} \xb7 Sorun bildirilen: {issues}",A.l(["length",u.gH(w),"length2",v.length,"stale",q,"issues",p],y.N,y.X)),k,k,k,k,k,k,k,k,k)],y.p)
if(v.length!==0){u=C.c.gV(v).R8.b
u.toString
t=A.b([],y.e)
for(v=A.cA(v,1,k,y._),s=v.$ti,v=new A.aD(v,v.gH(0),s.i("aD<aj.E>")),s=s.i("aj.E");v.k();){r=v.d
if(r==null)r=s.a(r)
o=r.a
n=r.cy
if(n==null)n=A.a("S\xfcr\xfcc\xfc",k)
m=r.c
l=E.axV().h(0,m)
m=l==null?m:l
r=r.R8.b
t.push(new A.i7(o,n+" \xb7 "+m,r.a,r.b,!1,k,k,C.k,C.k))}w.push(new A.aE(k,240,new B.aug(u,k,t,k),k))}w.push(C.o)
return A.y(w,C.m,D.bVr,C.d,C.e,0,C.f)},
$S:1989}
B.cZA.prototype={
$1(d){return d.R8.d},
$S:579}
B.cZB.prototype={
$1(d){return d.c==="issue"},
$S:579}
B.ct0.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.e=B.a3H(B.ia(w).arf(x.d),x.a.c)},
$S:0}
B.ct3.prototype={
$1(d){var x=this.a
x.d=d.gV(d)
x.C4()},
$S:214}
B.ct2.prototype={
$2(d,e){return B.e8h(d,e,null,!1,new B.ct1(this.a,d,e))},
$S:323}
B.ct1.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bln(v.b,v.c.a,null),$async$$0)
case 2:v.a.C4()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1};(function aliases(){var x=B.avh.prototype
x.bao=x.T
x=B.avm.prototype
x.bat=x.T
x.bau=x.q
x=B.avB.prototype
x.baM=x.T
x=B.avK.prototype
x.baV=x.T
x=B.avZ.prototype
x.bbc=x.T
x.bbd=x.q})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.anF.prototype,"gbVr","a7h",0)
x(w,"gbTQ","UA",0)
x(B.anE.prototype,"gUy","lQ",0)
x(B.akg.prototype,"gbTN","a75",0)
x(B.ajO.prototype,"gUy","lQ",3)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.cY,[B.dKd,B.dKj,B.dKt,B.dKz,B.dKI,B.dPR,B.dXk,B.dXj,B.bRo,B.bRm,B.ddQ,B.cod,B.cKR,B.cKQ,B.cKI,B.cL3,B.cL4,B.blp,B.cKs,B.cJW,B.cJR,B.cJS,B.cK2,B.cKc,B.cKd,B.cdT,B.caq,B.cav,B.caw,B.cax,B.cZA,B.cZB,B.ct3])
w(A.dn,[B.dKc,B.dKi,B.dKs,B.dKy,B.dKH,B.cob,B.coe,B.coc,B.cL9,B.cKS,B.cKL,B.cKM,B.cKN,B.cKO,B.cKP,B.cL6,B.cKW,B.cKV,B.cL5,B.cKU,B.cKo,B.cKt,B.cKu,B.cJJ,B.cJK,B.cKm,B.cKn,B.cKv,B.cJQ,B.cJP,B.cJT,B.cJU,B.cJX,B.cK9,B.cK8,B.cKa,B.cK7,B.cKb,B.cKe,B.cK6,B.cKf,B.cKg,B.cK5,B.cKh,B.cKi,B.cK4,B.cKj,B.cK3,B.cKk,B.cKl,B.cK1,B.cK_,B.cJZ,B.cK0,B.cJY,B.cdW,B.cdO,B.cdP,B.cdR,B.cdS,B.cdQ,B.cao,B.cap,B.cau,B.cat,B.cas,B.car,B.ct0,B.ct1])
w(A.N,[B.Kc,B.Kb,B.FA,B.aOt,B.aDV,B.aug,B.aTd])
w(A.ed,[B.ddR,B.cof,B.cJV,B.dDU,B.cdU,B.cdV,B.caz,B.cay,B.cZC,B.ct2])
w(A.D,[B.Sa,B.HT,B.O7,B.akf,B.a0P,B.a19])
w(A.E,[B.avB,B.anF,B.avZ,B.avm,B.avh,B.avK])
v(B.aNY,B.avB)
v(B.anE,B.avZ)
v(B.akg,B.avm)
v(B.ajO,B.avh)
v(B.aP0,B.avK)
x(B.avh,A.fg)
x(B.avm,A.fg)
x(B.avB,A.fg)
x(B.avK,A.fg)
x(B.avZ,A.fg)})()
A.cV(b.typeUniverse,JSON.parse('{"Sa":{"D":[],"r":[]},"HT":{"D":[],"r":[]},"O7":{"D":[],"r":[]},"akf":{"D":[],"r":[]},"a0P":{"D":[],"r":[]},"a19":{"D":[],"r":[]},"Kc":{"N":[],"r":[]},"Kb":{"N":[],"r":[]},"FA":{"N":[],"r":[]},"aOt":{"N":[],"r":[]},"aNY":{"E":["Sa"]},"anF":{"E":["HT"]},"anE":{"E":["O7"]},"aDV":{"N":[],"r":[]},"aug":{"N":[],"r":[]},"akg":{"E":["akf"]},"ajO":{"E":["a0P"]},"aTd":{"N":[],"r":[]},"aP0":{"E":["a19"]}}'))
var y=(function rtii(){var x=A.T
return{n:x("dc<i>"),Q:x("dc<C>"),P:x("aF<i,u<i>>"),M:x("b8<i>"),r:x("aw<i>"),d:x("aw<i?>"),i:x("z<dc<i>>"),Y:x("z<dc<C>>"),I:x("z<aw<i>>"),b:x("z<aw<i?>>"),e:x("z<i7>"),s:x("z<i>"),w:x("z<kt>"),p:x("z<r>"),m:x("z<i?>"),o:x("c5<wZ>"),q:x("hl"),W:x("H<u<kt>>"),U:x("U<u<wD>>"),x:x("U<u<mI>>"),u:x("U<u<kt>>"),A:x("U<oh?>"),N:x("i"),_:x("kt"),t:x("vP"),V:x("ahD"),O:x("e<i>"),Z:x("a7<kt>"),v:x("d7<i>"),l:x("r"),R:x("FA<z3>"),T:x("FA<kt>"),y:x("C"),z:x("@"),X:x("R?"),B:x("i?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.axR=new A.az(12,12,12,0)
D.az6=new A.az(8,0,8,8)
D.aFk=new A.V(983401,"MaterialIcons",!1)
D.aGj=new A.aH(D.aFk,null,null,null,null)
D.aDk=new A.V(61842,"MaterialIcons",!1)
D.aHc=new A.aH(D.aDk,null,null,null,null)
D.aHA=new A.aH(C.lY,18,null,null,null)
D.b0z=x([],A.T("z<wD>"))
D.b0x=x([],A.T("z<mI>"))
D.b1t=x([],y.e)
D.b0y=x([],y.w)
D.b1U=x(["failed"],y.s)
D.b5W=x(["planning"],y.s)
D.biN={assigned:0,accepted:1,en_route_pickup:2,near_pickup:3,at_pickup:4,picked_up:5,en_route_dropoff:6,at_dropoff:7,delivering:8}
D.aZn=x(["accepted","searching"],y.s)
D.U9=x(["en_route_pickup"],y.s)
D.FH=x(["at_pickup"],y.s)
D.b1x=x(["en_route_dropoff"],y.s)
D.TE=x(["at_dropoff"],y.s)
D.b_G=x(["delivering","delivered","failed"],y.s)
D.b_F=x(["delivered","failed"],y.s)
D.bbQ=new A.aF(D.biN,[D.aZn,D.U9,D.FH,D.FH,F.Uq,D.b1x,D.TE,D.b_G,D.b_F],y.P)
D.biJ={assigned:0,driver_started:1,en_route_pickup:2,at_pickup:3,loading:4,loaded:5,in_transit:6,at_dropoff:7,unloading:8,unloaded:9}
D.b_Q=x(["driver_started","planning"],y.s)
D.b4r=x(["loaded"],y.s)
D.b30=x(["in_transit"],y.s)
D.b7X=x(["unloading"],y.s)
D.b7W=x(["unloaded"],y.s)
D.bcY=new A.aF(D.biJ,[D.b_Q,D.U9,D.FH,F.Uh,D.b4r,D.b30,D.TE,D.b7X,D.b7W,F.FJ],y.P)
D.bya=new A.dL("/nakliye-kurye",null)
D.bhF={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2,tracking_events:3}
D.bAU=new A.b8(D.bhF,4,y.M)
D.bgE={awaiting_offers:0,offered:1,customer_reviewing:2,searching:3}
D.bBg=new A.b8(D.bgE,4,y.M)
D.bjo={tracking_jobs:0,tracking_job_offers:1}
D.bBx=new A.b8(D.bjo,2,y.M)
D.bhU={searching:0,assigned:1,agreed:2,planning:3}
D.bBA=new A.b8(D.bhU,4,y.M)
D.bio={cargo_shipments:0}
D.bBJ=new A.b8(D.bio,1,y.M)
D.bgk={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2}
D.bD5=new A.b8(D.bgk,3,y.M)
D.bkm={tracking_jobs:0}
D.bD8=new A.b8(D.bkm,1,y.M)
D.bhk={offered:0,customer_reviewing:1,agreed:2}
D.bDb=new A.b8(D.bhk,3,y.M)
D.bi5={assigned:0}
D.bDg=new A.b8(D.bi5,1,y.M)
D.cyq=new B.Sa("moving",null)
D.cyp=new B.Sa("courier",null)
D.a9I=new B.akf(null)
D.cy7=new B.a0P(null,null)
D.cyy=new B.a19(null,null)
D.b2c=x([D.cyq,D.cyp,D.a9I,D.cy7,D.cyy],y.p)
D.bGo=new I.xV(null,D.b2c,null)
D.bRc=new B.Kb(null)
D.bTi=new A.e("job-package-type",y.O)
D.bVa=new A.e("job-status",y.O)
D.bVr=new A.e("ops-summary",y.O)
D.bWR=new A.e("job-assign",y.O)
D.bXg=new A.e("delivery-damage",y.O)
D.bXj=new A.e("courier-offer-note",y.O)
D.bY2=new A.e("job-move-type",y.O)
D.bY5=new A.e("cargo-carrier",y.O)
D.bY8=new A.e("assign-vehicle",y.O)
D.bZY=new A.e("delivery-result",y.O)
D.c_1=new A.e("assign-driver",y.O)
D.c_7=new A.e("job-edit",y.O)
D.c0B=new A.e("business-none",y.O)
D.c1O=new A.e("live-not-sharing",y.O)
D.c1S=new A.e("job-form-error",y.O)
D.c2v=new A.e("tracking-map",y.O)
D.c2z=new A.e("package-state",y.O)
D.c3m=new A.e("share-stop",y.O)
D.c4W=new A.e("ask-field",y.O)
D.c6j=new A.e("live-ended",y.O)
D.c74=new A.e("live-last",y.O)
D.ccq=new A.e("courier-preparing",y.O)
D.ccz=new A.e("live-waiting",y.O)
D.cfm=new A.e("job-submit",y.O)
D.cgm=new A.e("job-business-cancel",y.O)
D.ch1=new A.e("live-eta",y.O)
D.chr=new A.e("cargo-error",y.O)
D.ci8=new A.e("tracking-map-text",y.O)
D.cj2=new A.e("delivery-code",y.O)
D.ck5=new A.e("driver-view",y.O)
D.ckI=new A.e("job-date",y.O)
D.clX=new A.e("cargo-label",y.O)
D.cmy=new A.e("cargo-no-gps",y.O)
D.cmI=new A.e("tracking-empty",y.O)
D.cmZ=new A.e("job-issue",y.O)
D.cnC=new A.e("cargo-add",y.O)
D.cpw=new A.e("job-cancel",y.O)
D.cpM=new A.e("assign-ok",y.O)
D.cqL=new A.e("share-start",y.O)
D.cr9=new A.e("live-stale",y.O)
D.crf=new A.e("tracking-error",y.O)
D.cs0=new A.e("job-use-location",y.O)
D.cs8=new A.e("business-pick",y.O)
D.csn=new A.e("tracking-hub",y.O)
D.ct4=new A.e("delivery-confirm",y.O)
D.cuo=new A.e("live-panel",y.O)
D.cvF=new A.e("business-view",y.O)
D.cwN=new A.e("cargo-no",y.O)
D.cwO=new A.e("offer-note",y.O)})()};
(a=>{a["W3j9JDbheF38qYr+Lpyjb9vF9Do="]=a.current})($__dart_deferred_initializers__);