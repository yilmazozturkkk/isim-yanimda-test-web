((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,I,K,L,M,N,B={
a4s(d){var x
if(d==null)return"\u2014"
x=new B.dVO()
return A.f(x.$1(A.ah(d)))+"."+A.f(x.$1(A.ab(d)))+"."+A.ad(d)+" "+A.f(x.$1(A.bY(d)))+":"+A.f(x.$1(A.cx(d)))},
eUU(d){var x
if(d==null)return""
x=C.h.aE(new A.aw(Date.now(),0,!1).c_(d).a,1e6)
if(x<60)return A.a("{s} sn \xf6nce",A.j(["s",x],y.N,y.X))
if(x<3600)return A.a("{x} dk \xf6nce",A.j(["x",C.h.aE(x,60)],y.N,y.X))
return A.a("{x} sa \xf6nce",A.j(["x",C.h.aE(x,3600)],y.N,y.X))},
eeB(d,e){var x
if(d==null)x="\u2014"
else if(e!=="TRY")x=C.i.ah(d,2)+" "+e
else if(d===C.i.dL(d))x=A.hB(d)
else{x=C.i.ah(d,2)
x=A.at(x,".",",")+" \u20ba"}return x},
exe(d){var x,w,v=null,u="weight_kg",t=d.ax,s=new B.e2n(t),r=new B.e2m(s,t),q=y.s,p=A.b([],q)
if(d.b==="courier"){x=B.ey4().h(0,t.h(0,"package_type"))
if(x!=null)p.push(x)}else{x=B.exF().h(0,t.h(0,"move_type"))
if(x!=null)p.push(x)}x=d.as
w=d.at
if(x!=null){q=A.b([B.a4s(x)],q)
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
eQL(d){return new B.Ks(d,null)},
eQM(d,e){return A.Y(d,!1).aQ(A.c1(new B.bT2(e),!1,new A.dK("/nakliye-kurye/"+e.c,null),y.H))},
eQJ(){return new B.Kr(null)},
eQK(d){return A.Y(d,!1).aQ(A.c1(new B.bT0(),!1,D.bzz,y.H))},
a4i(d,e){var x=0,w=A.q(y.u),v,u,t,s,r,q
var $async$a4i=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:x=3
return A.h(d,$async$a4i)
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
return A.p($async$a4i,w)},
een(d,e,f,g,h){var x,w=null,v=A.x(d),u=e.a,t=y.O,s=e.b==="courier",r=A.aK(s?C.wG:C.r2,w,w,w,w),q=A.c(e.f+" \u2192 "+e.r,w,w,w,w,w,w,w,w,w),p=e.c,o=E.ayZ().h(0,p)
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
if(g)r.push(new A.H(C.OV,A.c(C.c.D(B.exe(e),"\n"),new A.e("job-facts-"+u,t),w,w,w,w,s.z,w,w,w),w))
if(!p)r.push(new A.aY(C.dK,w,w,new A.H(D.azH,f,w),w))
return A.aR(A.y(r,C.z,w,C.d,C.e,0,C.f),w,w,w,new A.e("job-"+u,t),C.aE,w)},
bmQ(d,e,f){var x=y.H
return A.uq(d,A.c1(new B.bmS(e,f),!1,null,x),x)},
dQ_:function dQ_(d){this.a=d},
dQ5:function dQ5(d){this.a=d},
dQf:function dQf(d){this.a=d},
dQl:function dQl(d){this.a=d},
dQu:function dQu(d){this.a=d},
dPZ:function dPZ(d){this.a=d},
dQ4:function dQ4(d){this.a=d},
dQe:function dQe(d){this.a=d},
dQk:function dQk(d){this.a=d},
dQt:function dQt(d){this.a=d},
dVO:function dVO(){},
e2n:function e2n(d){this.a=d},
e2m:function e2m(d,e){this.a=d
this.b=e},
Ks:function Ks(d,e){this.c=d
this.a=e},
bT2:function bT2(d){this.a=d},
Kr:function Kr(d){this.a=d},
bT0:function bT0(){},
FL:function FL(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.$ti=i},
dic:function dic(d){this.a=d},
dib:function dib(d,e){this.a=d
this.b=e},
aPy:function aPy(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
SD:function SD(d,e){this.c=d
this.a=e},
aP2:function aP2(d,e,f){var _=this
_.d=null
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cqh:function cqh(d){this.a=d},
cqk:function cqk(d,e){this.a=d
this.b=e},
cqj:function cqj(d){this.a=d},
cql:function cql(d){this.a=d},
cqi:function cqi(d,e,f){this.a=d
this.b=e
this.c=f},
I7:function I7(d,e,f){this.c=d
this.d=e
this.a=f},
aox:function aox(d){var _=this
_.d=d
_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.at=null
_.ax=!1
_.ay=null
_.ch=$
_.c=_.a=null},
cOt:function cOt(d){this.a=d},
cOb:function cOb(d,e){this.a=d
this.b=e},
cO4:function cO4(d){this.a=d},
cO5:function cO5(d){this.a=d},
cO6:function cO6(d){this.a=d},
cO7:function cO7(d,e){this.a=d
this.b=e},
cOa:function cOa(d,e,f){this.a=d
this.b=e
this.c=f},
cO9:function cO9(d,e){this.a=d
this.b=e},
cO8:function cO8(d,e,f){this.a=d
this.b=e
this.c=f},
cO1:function cO1(d,e,f){this.a=d
this.b=e
this.c=f},
cOq:function cOq(d){this.a=d},
cOn:function cOn(d){this.a=d},
cOf:function cOf(d,e){this.a=d
this.b=e},
cOo:function cOo(d){this.a=d},
cOe:function cOe(d,e){this.a=d
this.b=e},
cOp:function cOp(d,e){this.a=d
this.b=e},
cOd:function cOd(d,e){this.a=d
this.b=e},
Os:function Os(d,e,f){this.c=d
this.d=e
this.a=f},
bmS:function bmS(d,e){this.a=d
this.b=e},
aow:function aow(d,e,f){var _=this
_.w=_.r=_.f=_.e=_.d=null
_.x=!1
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cNI:function cNI(d,e,f){this.a=d
this.b=e
this.c=f},
cNM:function cNM(d){this.a=d},
cNN:function cNN(d,e){this.a=d
this.b=e},
cNO:function cNO(d,e){this.a=d
this.b=e},
cN2:function cN2(d){this.a=d},
cN3:function cN3(d){this.a=d},
cNG:function cNG(d){this.a=d},
cNH:function cNH(d){this.a=d},
cNP:function cNP(d,e){this.a=d
this.b=e},
cNf:function cNf(d,e,f){this.a=d
this.b=e
this.c=f},
cNe:function cNe(d,e,f){this.a=d
this.b=e
this.c=f},
cNa:function cNa(d,e){this.a=d
this.b=e},
cN9:function cN9(d,e){this.a=d
this.b=e},
cNb:function cNb(d,e){this.a=d
this.b=e},
cN8:function cN8(d,e){this.a=d
this.b=e},
cNc:function cNc(d){this.a=d},
cNd:function cNd(d){this.a=d},
cNg:function cNg(d,e,f){this.a=d
this.b=e
this.c=f},
cNt:function cNt(d,e){this.a=d
this.b=e},
cNs:function cNs(d,e){this.a=d
this.b=e},
cNu:function cNu(d,e){this.a=d
this.b=e},
cNr:function cNr(d,e,f){this.a=d
this.b=e
this.c=f},
cNv:function cNv(d,e){this.a=d
this.b=e},
cNy:function cNy(d,e){this.a=d
this.b=e},
cNq:function cNq(d,e){this.a=d
this.b=e},
cNz:function cNz(d,e){this.a=d
this.b=e},
cNA:function cNA(d,e,f){this.a=d
this.b=e
this.c=f},
cNp:function cNp(d,e,f){this.a=d
this.b=e
this.c=f},
cNB:function cNB(d,e){this.a=d
this.b=e},
cNC:function cNC(d,e){this.a=d
this.b=e},
cNo:function cNo(d,e,f){this.a=d
this.b=e
this.c=f},
cND:function cND(d,e){this.a=d
this.b=e},
cNn:function cNn(d,e,f){this.a=d
this.b=e
this.c=f},
cNE:function cNE(d,e,f){this.a=d
this.b=e
this.c=f},
cNm:function cNm(d){this.a=d},
cNF:function cNF(d,e){this.a=d
this.b=e},
cNl:function cNl(d,e,f){this.a=d
this.b=e
this.c=f},
cNw:function cNw(){},
cNx:function cNx(d,e,f){this.a=d
this.b=e
this.c=f},
cNj:function cNj(d,e){this.a=d
this.b=e},
cNi:function cNi(d,e){this.a=d
this.b=e},
cNk:function cNk(d,e){this.a=d
this.b=e},
cNh:function cNh(d,e){this.a=d
this.b=e},
aF_:function aF_(d,e){this.c=d
this.a=e},
avf:function avf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dJ9:function dJ9(d){this.a=d},
akZ:function akZ(d){this.a=d},
al_:function al_(d,e,f,g,h){var _=this
_.f=_.e=_.d=null
_.r=d
_.w=e
_.x=null
_.aF$=f
_.aX$=g
_.aH$=h
_.c=_.a=null},
cfF:function cfF(d){this.a=d},
cfx:function cfx(d){this.a=d},
cfy:function cfy(d,e){this.a=d
this.b=e},
cfD:function cfD(d){this.a=d},
cfC:function cfC(d){this.a=d},
cfA:function cfA(d,e){this.a=d
this.b=e},
cfE:function cfE(d){this.a=d},
cfB:function cfB(d,e,f){this.a=d
this.b=e
this.c=f},
cfz:function cfz(d,e){this.a=d
this.b=e},
a1p:function a1p(d,e){this.c=d
this.a=e},
akx:function akx(d,e,f){var _=this
_.e=_.d=null
_.f=$
_.r=null
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cc7:function cc7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cc5:function cc5(d){this.a=d},
cc6:function cc6(d){this.a=d},
ccg:function ccg(d){this.a=d},
ccc:function ccc(){},
ccd:function ccd(d){this.a=d},
ccb:function ccb(d,e){this.a=d
this.b=e},
cce:function cce(d){this.a=d},
cca:function cca(d,e){this.a=d
this.b=e},
ccf:function ccf(d){this.a=d},
cc9:function cc9(d,e,f){this.a=d
this.b=e
this.c=f},
cc8:function cc8(d,e){this.a=d
this.b=e},
aUq:function aUq(d,e){this.c=d
this.a=e},
d2K:function d2K(){},
d2I:function d2I(){},
d2J:function d2J(){},
a1L:function a1L(d,e){this.c=d
this.a=e},
aQ5:function aQ5(d,e,f){var _=this
_.d=!0
_.e=null
_.aF$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cv9:function cv9(d){this.a=d},
cvc:function cvc(d){this.a=d},
cvb:function cvb(d){this.a=d},
cva:function cva(d,e,f){this.a=d
this.b=e
this.c=f},
awj:function awj(){},
awo:function awo(){},
awD:function awD(){},
awM:function awM(){},
ax0:function ax0(){},
exF(){var x=null,w=y.N
return A.j(["evden_eve",A.a("Evden eve",x),"ofis",A.a("Ofis ta\u015f\u0131ma",x),"parca_esya",A.a("Par\xe7a e\u015fya",x),"tek_parca",A.a("Tek par\xe7a ta\u015f\u0131ma",x),"depolama",A.a("Depolama",x)],w,w)},
ey4(){var x=null,w=y.N
return A.j(["evrak",A.a("Evrak",x),"kucuk_paket",A.a("K\xfc\xe7\xfck paket",x),"orta_paket",A.a("Orta paket",x),"buyuk_paket",A.a("B\xfcy\xfck paket",x),"yiyecek",A.a("Yiyecek",x),"diger",A.a("Di\u011fer",x)],w,w)},
evO(){var x=null,w=y.N
return A.j(["created",A.a("G\xf6nderi olu\u015fturuldu",x),"accepted",A.a("Kargoya verildi",x),"in_transit",A.a("Yolda",x),"at_branch",A.a("\u015eubede",x),"out_for_delivery",A.a("Da\u011f\u0131t\u0131mda",x),"delivered",A.a("Teslim edildi",x),"delivery_failed",A.a("Teslim edilemedi",x),"returned",A.a("\u0130ade",x),"other",A.a("Di\u011fer",x)],w,w)},
f0k(d){var x,w=d.c
if(w==="issue"){w=A.b([],y.s)
x=d.e
if(x!=null)w.push(x)
return w}if(d.b==="moving"){switch(w){case"agreed":w=D.b6I
break
case"unloaded":w=F.FW
break
default:w=C.k
break}return w}A:{if("at_dropoff"===w||"delivering"===w){w=D.b2F
break A}w=C.k
break A}return w},
f7C(d,e,f){var x,w=null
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
break A}x=E.ayZ().h(0,f)
if(x==null)x=f
break A}return x},
ie(d){var x=d.V(y.V)
x=x==null?null:x.f
return x==null?C.arD:x}},D,E,O,P,F,Q
J=c[1]
A=c[0]
C=c[2]
G=c[140]
H=c[147]
I=c[148]
K=c[282]
L=c[192]
M=c[245]
N=c[242]
B=a.updateHolder(c[35],B)
D=c[289]
E=c[74]
O=c[290]
P=c[84]
F=c[246]
Q=c[78]
B.Ks.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.d
A:{x=C.a96===t
if(x){w="tracking.nakliyem"
break A}if(C.JR===t){w="tracking.kuryeNerede"
break A}if(C.JQ===t){w="tracking.kargomNerede"
break A}if(C.JS===t||C.JU===t){w="tracking.isletmeOperasyonu"
break A}if(C.JP===t||C.JT===t){w="tracking.gorevlerim"
break A}w=u}v=A.l(d).e
v===$&&A.d()
w=A.cD(u,C.ab,u,u,u,u,!1,u,A.c(A.k(v,w,u),u,u,u,u,u,u,u,u,u),56,1200)
B:{if(x||C.JR===t){s.toString
x=new B.SD(s,u)
break B}if(C.JQ===t){x=D.aa7
break B}if(C.JS===t||C.JU===t){x=new B.a1p(s,u)
break B}if(C.JP===t||C.JT===t){x=new B.a1L(s,u)
break B}x=u}return new A.c_(w,new A.cR(x,1200,!0,u),u,new A.e("tracking-"+t.c,y.O))}}
B.Kr.prototype={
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
return new H.kp(5,q,new A.c_(A.cD(r,C.ab,r,r,r,new A.j1(A.b([w,v,u,t,A.e7(r,r,new A.e("tab-driver",x),A.k(s,"tracking.gorevlerim",r))],y.p),r,r,r),!1,r,p,56,1200),new A.cR(D.bI1,1200,!0,r),r,D.cvn),r)}}
B.FL.prototype={
n(d){return A.bR(new B.dic(this),this.c,this.$ti.i("U<u<1>>"))}}
B.aPy.prototype={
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
t.push(A.ax(!1,A.c(A.a("Teslimi onayla",u),u,u,u,u,u,u,u,u,u),C.r,u,u,D.cw5,u,u,u,r,u,u))}r=v.d?u:v.f
t.push(A.cv(!1,A.c(A.a("Hasar bildir",u),u,u,u,u,u,u,u,u,u),u,u,u,D.bZ2,u,u,u,r,u,u))
x.push(A.a5(C.x,t,C.y,u,8,8))}return A.aR(new A.H(C.L,A.y(x,C.l,u,C.d,C.e,8,C.f),u),u,u,u,D.c0V,C.B,u)}}
B.SD.prototype={
B(){return new B.aP2(null,null,null)}}
B.aP2.prototype={
T(){var x,w=this
w.bcF()
if(w.d==null){x=w.c
x.toString
w.d=B.ie(x).auB(w.a.c)}},
Cp(){return this.j(new B.cqh(this))},
n(d){var x,w=this,v=null,u=w.a.c==="courier",t=u&&A.ayI(A.iO(d),"courier",!1),s=w.d,r=u?A.a("Hen\xfcz kurye talebiniz yok.",v):A.a("Hen\xfcz nakliye talebiniz yok.",v)
if(t){x=A.l(d).e
x===$&&A.d()
x=A.c(A.k(x,"tracking.kuryemHazirlaniyor",v),D.ceT,v,v,v,v,v,v,v,v)}else{x=w.a.c
x=new G.Iq(A.cu(C.aG,new A.e("new-"+x,y.O),A.c(u?A.a("Yeni kurye talebi",v):A.a("Yeni nakliye / ta\u015f\u0131nma talebi",v),v,v,v,v,v,v,v,v,v),new B.cqk(w,d),v),v)}return new B.FL(s,r,new B.cql(w),new A.H(C.al,x,v),v,y.T)}}
B.I7.prototype={
B(){return new B.aox(new A.c6(null,y.o))}}
B.aox.prototype={
ga5w(){var x,w=this.e
if(w===$){x=this.a.d
x=x==null?null:x.f
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.e=new A.M(x,$.I())}return w},
ga5v(){var x,w=this.f
if(w===$){x=this.a.d
x=x==null?null:x.w
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.f=new A.M(x,$.I())}return w},
ga2r(){var x,w=this.r
if(w===$){x=this.a.d
x=x==null?null:x.r
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.r=new A.M(x,$.I())}return w},
ga2q(){var x,w=this.w
if(w===$){x=this.a.d
x=x==null?null:x.x
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.w=new A.M(x,$.I())}return w},
ga8p(){var x,w=this.x
if(w===$){x=this.a.d
x=x==null?null:x.ay
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.x=new A.M(x,$.I())}return w},
ga5G(){var x,w=this.y
if(w===$){x=this.a.d
x=x==null?null:x.Q
x=x==null?C.A:new A.aj(x,C.D,C.C)
w=this.y=new A.M(x,$.I())}return w},
ga8V(){var x,w=this.z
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
gK9(){var x,w=this.as
if(w===$){x=this.a.d
w=this.as=x==null?null:x.as}return w},
aPS(){var x,w,v,u,t,s=this,r=[]
for(x=[s.ga5w(),s.ga5v(),s.ga2r(),s.ga2q(),s.ga8p(),s.ga5G(),s.ga8V()],w=x.length,v=0;v<w;++v)r.push(x[v].a.a)
for(x=s.grC(),x=new A.al(x,A.K(x).i("al<1,2>")).gK(0);x.k();){u=x.d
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
x=v.grC()
w=v.a.c==="courier"?"package_type":"move_type"
x.bS(w,new B.cOt(v))
w=v.aPS()
v.ch!==$&&A.cp()
v.ch=w},
q(){var x,w,v,u,t=this
for(x=[t.ga5w(),t.ga5v(),t.ga2r(),t.ga2q(),t.ga8p(),t.ga5G(),t.ga8V()],w=x.length,v=0;v<w;++v){u=x[v]
u.H$=$.I()
u.E$=0}t.N()},
a8B(){var x=0,w=A.q(y.H),v,u=this,t
var $async$a8B=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.eh0(),$async$a8B)
case 3:t=e
if(u.c==null){x=1
break}u.j(new B.cOb(u,t))
case 1:return A.o(v,w)}})
return A.p($async$a8B,w)},
Vz(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Vz=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(!u.d.gak().ek()){x=1
break}if(u.a.c!=="courier"&&u.gK9()==null){u.j(new B.cO4(u))
x=1
break}u.j(new B.cO5(u))
t=C.b.t(u.ga5w().a.a)
s=C.b.t(u.ga5v().a.a)
r=u.at
q=r==null
p=q?null:r.a
r=q?null:r.b
q=C.b.t(u.ga2r().a.a)
o=C.b.t(u.ga2q().a.a)
n=u.gK9()
n=n==null?null:n.aW().bd()
m=C.b.t(u.ga8V().a.a)
l=C.b.t(u.ga8p().a.a)
k=C.b.t(u.ga5G().a.a)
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
return A.h(i.aVx(t.c,j),$async$Vz)
case 6:x=4
break
case 5:x=7
return A.h(i.b3x(s.a,j),$async$Vz)
case 7:case 4:h=e
if(u.c==null){x=1
break}u.j(new B.cO6(u))
if(h instanceof A.G){t=u.c
t.toString
A.Y(t,!1).a1(!0)}else u.j(new B.cO7(u,h))
case 1:return A.o(v,w)}})
return A.p($async$Vz,w)},
VA(d,e,f,g,h,i,j){var x=null
return new A.H(C.aE,A.eV(x,!1,d,A.W(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,e,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),x,!1,x,x,x,new A.e(f,y.O),g,x,h,x,!1,x,x,x,x,x,x,C.p,C.q,x,new B.cOa(j,i,e)),x)},
aPT(d,e,f){return this.VA(d,e,f,null,1,2,!0)},
aPU(d,e,f,g,h){return this.VA(d,e,f,null,g,h,!0)},
bXb(d,e,f,g){return this.VA(d,e,f,null,1,2,g)},
bXc(d,e,f,g,h){return this.VA(d,e,f,g,1,2,h)},
bXd(d,e,f,g,h){return this.VA(d,e,f,null,g,2,h)},
a8q(d,e){var x=null
return A.cQ(C.B,x,new A.e("job-"+d,y.O),new B.cO9(this,d),x,A.c(e,x,x,x,x,x,x,x,x,x),J.t(this.grC().h(0,d),!0))},
a2x(d,e,f){var x,w=null,v=this.grC().h(0,d)
v=v==null?w:J.ag(v)
x=f?C.a7:w
return new A.H(C.aE,A.eV(w,!1,w,A.W(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,v,w,new A.e("job-"+d,y.O),x,w,1,w,!1,new B.cO1(this,d,f),w,w,w,w,w,C.p,C.q,w,w),w)},
Hg(d,e){return this.a2x(d,e,!1)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n="\u0130l / il\xe7e",m="A\xe7\u0131k adres",l=p.grC(),k=A.a6(l.h(0,"move_type")),j=p.a
if(j.d!=null)j=A.a("Talebi d\xfczenle",o)
else j=j.c==="courier"?A.a("Kurye talebi",o):A.a("Nakliye / ta\u015f\u0131nma talebi",o)
x=Math.max(16,(A.bf(d,C.b6,y.q).w.a.a-720)/2)
w=y.p
v=A.b([],w)
u=y.I
if(p.a.c==="courier"){l=A.a6(l.h(0,"package_type"))
t=A.l(d).e
t===$&&A.d()
t=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(t,"tracking.paketTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(s=B.ey4(),s=new A.al(s,A.K(s).i("al<1,2>")).gK(0),r=y.r;s.k();){q=s.d
u.push(new A.au(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.E,o,r))}v.push(A.bH(t,l,!0,u,D.bUY,new B.cOn(p),y.N))}else{l=A.l(d).e
l===$&&A.d()
l=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(l,"tracking.tasimaTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(t=B.exF(),t=new A.al(t,A.K(t).i("al<1,2>")).gK(0),s=y.r;t.k();){q=t.d
u.push(new A.au(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}v.push(A.bH(l,k,!0,u,D.bZQ,new B.cOo(p),y.N))}v.push(C.v)
v.push(A.c(A.a("Al\u0131nacak adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aPT(p.ga5w(),A.a(n,o),"job-pickup-area"))
v.push(p.aPU(p.ga5v(),A.a(m,o),"job-pickup-address",2,5))
v.push(new A.aY(C.E,o,o,A.cB(C.Fj,D.cv0,A.c(p.at==null?A.a("Al\u0131m noktas\u0131 i\xe7in konumumu kullan (iste\u011fe ba\u011fl\u0131)",o):A.a("Al\u0131m konumu eklendi",o),o,o,o,o,o,o,o,o,o),p.gbYM(),o),o))
v.push(A.c(A.a("Teslim edilecek adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aPT(p.ga2r(),A.a(n,o),"job-dropoff-area"))
v.push(p.aPU(p.ga2q(),A.a(m,o),"job-dropoff-address",2,5))
if(p.a.c==="courier")C.c.v(v,A.b([p.a2x("weight_kg",A.a("Yakla\u015f\u0131k a\u011f\u0131rl\u0131k (kg)",o),!0),p.Hg("size",A.a("Boyut (\xf6r. ayakkab\u0131 kutusu)",o))],w))
else{l=A.b([],w)
if(k==="evden_eve"||k==="ofis")l.push(p.Hg("rooms",A.a("Oda say\u0131s\u0131 / yakla\u015f\u0131k e\u015fya miktar\u0131",o)))
if(k==="tek_parca"||k==="parca_esya")l.push(p.Hg("item",A.a("Ta\u015f\u0131nacak e\u015fya",o)))
if(k==="depolama")l.push(p.Hg("storage_duration",A.a("Depolama s\xfcresi",o)))
l.push(p.a2x("floor_from",A.a("Al\u0131m kat\u0131",o),!0))
l.push(p.a8q("elevator_from",A.a("Al\u0131m adresinde asans\xf6r var",o)))
l.push(p.a2x("floor_to",A.a("Teslim kat\u0131",o),!0))
l.push(p.a8q("elevator_to",A.a("Teslim adresinde asans\xf6r var",o)))
l.push(p.Hg("access",A.a("Bina / ara\xe7 eri\u015fim notu",o)))
l.push(p.a8q("packing",A.a("Paketleme gerekli",o)))
l.push(p.a8q("assembly",A.a("Montaj / demontaj gerekli",o)))
l.push(p.Hg("fragile",A.a("\xd6zel veya hassas e\u015fya",o)))
C.c.v(v,l)}if(p.gK9()==null)l=p.a.c==="courier"?A.a("Al\u0131m zaman\u0131 (iste\u011fe ba\u011fl\u0131)",o):A.a("Ta\u015f\u0131nma tarihi se\xe7in",o)
else l=B.a4s(p.gK9())
v.push(A.aJ(!1,C.B,o,o,!0,o,o,o,!0,o,D.cnu,L.dd,o,o,o,o,new B.cOp(p,d),!1,o,o,o,o,o,o,o,A.c(l,o,o,o,o,o,o,o,o,o),o,o,o))
v.push(p.bXb(p.ga8V(),A.a("Tercih edilen saat aral\u0131\u011f\u0131 (\xf6r. 09:00-12:00)",o),"job-window",!1))
v.push(p.bXc(p.ga5G(),A.a("\u0130leti\u015fim telefonu (+90\u2026; i\u015fletme yaln\u0131zca anla\u015fmadan sonra g\xf6r\xfcr)",o),"job-phone",C.dG,!1))
v.push(p.bXd(p.ga8p(),A.a("A\xe7\u0131klama",o),"job-note",3,!1))
l=p.ay
if(l!=null)v.push(new A.H(C.aE,A.c(l,D.c3X,o,o,o,o,A.cl(o,o,A.x(d).ax.fy,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o))
l=p.ax?o:p.gbXa()
v.push(A.ax(!1,A.c(p.a.d==null?A.a("Talebi olu\u015ftur",o):A.a("Kaydet",o),o,o,o,o,o,o,o,o,o),C.r,o,o,D.chV,o,o,o,l,o,o))
return Q.elQ(o,A.pf(o,A.bt(v,o,o,new A.az(x,16,x,16),o,o,!1,!1),p.d),new B.cOq(p),o,1/0,!1,j)}}
B.Os.prototype={
B(){return new B.aow(null,null,null)}}
B.aow.prototype={
T(){this.bd5()
if(this.d==null)this.lQ()},
q(){var x=this.f
if(x!=null)x.a0()
x=this.r
if(x!=null)x.a0()
this.bd6()},
lQ(){return this.bE_()},
bE_(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$lQ=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
x=3
return A.h(B.ie(q).b3d(u.a.c),$async$lQ)
case 3:t=e
if(u.c==null){x=1
break}r.a=null
q=!1
if(t instanceof A.G){s=t.a
if(s.d==="customer")if(s.b==="courier")q=s.c==="searching"&&s.ch==null
else q=D.bEM.l(0,s.c)}x=q?4:5
break
case 4:q=u.c
q.toString
p=r
x=6
return A.h(B.ie(q).qB(u.a.c),$async$lQ)
case 6:p.a=e
case 5:if(u.c==null){x=1
break}u.j(new B.cNI(r,u,t))
u.bX9()
case 1:return A.o(v,w)}})
return A.p($async$lQ,w)},
bX9(){var x,w,v,u,t=this,s=t.d
A:{if(s instanceof A.G){x=s.a
w=x
break A}w=null
break A}v=t.f
if(v!=null)v.a0()
v=w!=null
if(v){u=w.c
u=!(u==="delivered"||u==="failed"||u==="completed"||u==="cancelled")}else u=!1
if(u)t.f=A.cz(C.jc,t.gVx())
u=!1
if(v)if(w.d==="driver")if(w.p1){w=w.c
w=!(w==="delivered"||w==="failed"||w==="completed"||w==="cancelled")}else w=u
else w=u
else w=u
if(w){if(t.r==null){t.Jr()
t.r=A.y8(C.ap,new B.cNM(t))}}else{w=t.r
if(w!=null)w.a0()
t.r=null}},
Jr(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Jr=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.eh0(),$async$Jr)
case 3:p=e
o=u.c
if(o==null){x=1
break}x=p instanceof A.t4?4:6
break
case 4:t=p.a
s=p.b
r=p.c
x=7
return A.h(B.ie(o).b1a(u.a.c,t,s,r),$async$Jr)
case 7:q=e
if(u.c==null){x=1
break}u.j(new B.cNN(u,q))
x=5
break
case 6:u.j(new B.cNO(u,p))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Jr,w)},
lP(d,e){return this.bfp(d,e)},
bfp(d,e){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$lP=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:u.j(new B.cN2(u))
x=3
return A.h(d.$0(),$async$lP)
case 3:t=g
if(u.c==null){x=1
break}u.j(new B.cN3(u))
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
apD(d,e,f){var x,w=null,v=this.c
v.toString
x=A.l(v).e
x===$&&A.d()
return A.h9(v,!1,A.k(x,"tracking.onayla",w),!1,D.c7b,w,w,"",e,!1,500,3,w,f,O.a9C,d)},
apC(d,e){return this.apD(d,e,5)},
Ka(d){return this.bq4(d)},
bq4(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Ka=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(u.apD(A.a("Teslim kodu",null),A.a("Al\u0131c\u0131n\u0131n s\xf6yledi\u011fi 6 haneli kod",null),6),$async$Ka)
case 3:n=f
if(n==null||u.c==null){x=1
break}u.j(new B.cNG(u))
t=u.c
t.toString
x=4
return A.h(B.ie(t).aWl(d.a,n),$async$Ka)
case 4:s=f
if(u.c==null){x=1
break}u.j(new B.cNH(u))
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
return A.h(u.lQ(),$async$Ka)
case 5:case 1:return A.o(v,w)}})
return A.p($async$Ka,w)},
V0(d){return this.bUr(d)},
bUr(d){var x=0,w=A.q(y.H),v=this,u,t,s,r
var $async$V0=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.cS(r,null,"share-consent",A.k(s,"tracking.paylasimiBaslat",null),!1,t,u),$async$V0)
case 4:x=f?2:3
break
case 2:x=5
return A.h(v.lP(new B.cNP(v,d),A.a("Konum payla\u015f\u0131m\u0131 ba\u015flad\u0131.",null)),$async$V0)
case 5:case 3:return A.o(null,w)}})
return A.p($async$V0,w)},
GE(d){return this.bjA(d)},
bjA(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$GE=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
q=B.ie(q)
t=u.a.d
if(t==null){t=d.ch
t.toString}x=3
return A.h(q.b2j(t),$async$GE)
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
return A.h(A.bA(!0,new B.cNf(r,u,s),q,y.y),$async$GE)
case 6:x=f===!0&&r.a!=null?4:5
break
case 4:x=7
return A.h(u.lP(new B.cNg(r,u,d),A.a("Atama yap\u0131ld\u0131.",null)),$async$GE)
case 7:case 5:case 1:return A.o(v,w)}})
return A.p($async$GE,w)},
n(d){var x,w=null,v=this.d,u=this.a.c,t=A.l(d).e
t===$&&A.d()
t=A.cD(w,C.ab,w,w,w,w,!1,w,A.c(A.k(t,"tracking.isAyrintisi",w),w,w,w,w,w,w,w,w,w),56,1200)
A:{if(v==null){x=C.aL
break A}if(v instanceof A.G){x=this.bX8(d,v.a)
break A}x=B.G1(v)
x=A.bt(A.b([new A.ex(x==null?"":x,C.N,w,w,w)],y.p),w,w,C.L,w,w,!1,!1)
break A}return new A.c_(t,new A.cR(x,1200,!1,w),w,new A.e("job-detail-"+u,y.O))},
bX8(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.x(d),f=a0.d,e=f==="driver"
if(e){x=a0.b==="courier"?D.bcD:D.bdQ
x=x.h(0,a0.c)
w=x==null?C.k:x}else w=f==="business"?B.f0k(a0):C.k
x=a0.c
v=E.ayZ().h(0,x)
if(v==null)v=x
u=g.ok
t=y.p
v=A.b([A.c(v,D.bWT,h,h,h,h,u.f,h,h,h)],t)
s=a0.b
r=s==="courier"
if(r)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q)v.push(new A.H(C.bB,A.c(a0.fx?A.a("Paket teslim al\u0131nd\u0131",h):A.a("Paket hen\xfcz teslim al\u0131nmad\u0131",h),D.c4I,h,h,h,h,h,h,h,h),h))
v.push(C.o)
v.push(A.c(a0.f+" \u2192 "+a0.r,h,h,h,h,h,h,h,h,h))
q=a0.w
if(q!=null)v.push(A.c(A.a("Al\u0131m: {pickupAddress}",A.j(["pickupAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.x
if(q!=null)v.push(A.c(A.a("Teslim: {dropoffAddress}",A.j(["dropoffAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
for(q=B.exe(a0),p=q.length,o=0;o<q.length;q.length===p||(0,A.v)(q),++o)v.push(A.c(q[o],h,h,h,h,h,h,h,h,h))
q=a0.CW
if(q!=null)v.push(A.c(A.a("\u0130\u015fletme: {businessName}",A.j(["businessName",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dx
if(q!=null||a0.db!=null)v.push(A.c(A.a("Ara\xe7: {x}",A.j(["x",new A.d7(A.b([a0.db,q],y.m),y.v).D(0," \xb7 ")],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dy
if(q!=null)v.push(A.c(A.a("Anla\u015f\u0131lan \xfccret: {x}",A.j(["x",B.eeB(q,a0.fr)],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.id
if(q!=null)v.push(A.c(A.a("\u0130ptal gerek\xe7esi: {cancelReason}",A.j(["cancelReason",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.k4
if(q!=null){q=A.c(A.a("Teslim kodu: {x}",A.j(["x",q],y.N,y.X)),h,h,h,h,h,u.w,h,h,h)
v.push(A.aR(A.aJ(!1,h,h,h,!0,h,h,h,!0,h,h,N.RE,h,h,h,h,h,!1,h,h,h,h,h,A.c(A.a("Bu kodu yaln\u0131zca paketi teslim alacak ki\u015fiye verin. Kurye bu kodu girmeden paketi teslim edilmi\u015f g\xf6steremez.",h),h,h,h,h,h,h,h,h,h),h,q,h,h,h),h,h,h,D.clM,h,h))}if(!r&&x==="completed")C.c.v(v,A.b([C.F,new B.aPy(a0,i.x,new B.cNt(i,a0),new B.cNu(i,a0),h)],t))
v.push(C.F)
v.push(new B.aF_(a0,h))
if(e)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q){q=A.b([C.o],t)
p=a0.p1
if(!p&&!D.bES.l(0,x)){n=A.l(d).e
n===$&&A.d()
n=A.c(A.k(n,"tracking.konumPaylasiminiBaslat",h),h,h,h,h,h,h,h,h,h)
q.push(A.cu(D.aGW,D.ctI,n,i.x?h:new B.cNv(i,a0),h))}if(p){p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.konumPaylasiminiDurdur",h),h,h,h,h,h,h,h,h,h)
q.push(A.bV(D.aHT,D.c5x,p,i.x?h:new B.cNy(i,a0),h))}p=i.w
if(p!=null)q.push(new A.H(C.bB,A.c(p,K.a9A,h,h,h,h,h,h,h,h),h))
C.c.v(v,q)}if(w.length!==0){q=A.b([],t)
for(p=w.length,n=y.O,o=0;o<w.length;w.length===p||(0,A.v)(w),++o){m=w[o]
if(i.x)l=h
else l=r&&m==="delivered"?new B.cNz(i,a0):new B.cNA(i,a0,m)
q.push(A.e_(A.c(B.f7C(s,x,m),h,h,h,h,h,h,h,h,h),new A.e("step-"+m,n),l))}C.c.v(v,A.b([C.v,A.a5(C.x,q,C.y,h,8,8)],t))}v.push(C.v)
s=A.b([],t)
q=f==="business"
if(q&&D.bD0.l(0,x)){p=i.x?h:new B.cNB(i,a0)
s.push(A.cv(!1,A.c(a0.cx?A.a("Atamay\u0131 de\u011fi\u015ftir",h):A.a("S\xfcr\xfcc\xfc / kurye ata",h),h,h,h,h,h,h,h,h,h),h,h,h,D.bYD,h,h,h,p,h,h))}if(e||q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")&&x!=="issue"
else e=!1
if(e){e=i.x?h:new B.cNC(i,a0)
p=A.l(d).e
p===$&&A.d()
s.push(A.cv(!1,A.c(A.k(p,"tracking.sorunGecikmeBildir",h),h,h,h,h,h,h,h,h,h),h,h,h,D.cpO,h,h,h,e,h,h))}e=f==="customer"
if(e&&a0.ok){p=i.x?h:new B.cND(i,a0)
n=A.l(d).e
n===$&&A.d()
s.push(A.cv(!1,A.c(A.k(n,"tracking.talebiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.csr,h,h,h,p,h,h))}if(e&&a0.ch==null&&D.bCG.l(0,x)){e=A.l(d).e
e===$&&A.d()
s.push(A.cv(!1,A.c(A.k(e,"tracking.talebiDuzenle",h),h,h,h,h,h,h,h,h,h),h,h,h,D.c14,h,h,h,new B.cNE(i,d,a0),h,h))}if(q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else e=!1
if(e){e=i.x?h:new B.cNF(i,a0)
x=A.l(d).e
x===$&&A.d()
s.push(A.cv(!1,A.c(A.k(x,"tracking.isiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.ciY,h,h,h,e,h,h))}v.push(A.a5(C.x,s,C.y,h,8,8))
k=i.e
if(k instanceof A.G){j=k.a
e=A.l(d).e
e===$&&A.d()
t=A.b([C.F,A.c(A.k(e,"tracking.teklifler",h),h,h,h,h,h,u.w,h,h,h)],t)
e=J.b0(j)
if(e.gab(j)){x=A.l(d).e
x===$&&A.d()
t.push(A.c(A.k(x,"tracking.henuzTeklifYok",h),h,h,h,h,h,h,h,h,h))}if(r&&e.a7(j,new B.cNw()))t.push(A.c(A.a("\xdccreti kurye i\u015fletmesi belirler; \xf6demeyi do\u011frudan i\u015fletmeye yapars\u0131n\u0131z. Talebi d\xfczenlerseniz bekleyen teklifler ge\xe7ersiz olur.",h),D.bZ5,h,h,h,h,h,h,h,h))
t.push(A.bg(j,new B.cNx(i,a0,d),y.t))
C.c.v(v,t)}v.push(C.F)
e=A.l(d).e
e===$&&A.d()
v.push(A.c(A.k(e,"tracking.durumGecmisi",h),h,h,h,h,h,u.w,h,h,h))
for(e=a0.RG,x=A.a4(e).i("cP<1>"),e=new A.cP(e,x),e=new A.aD(e,e.gG(0),x.i("aD<ak.E>")),x=x.i("ak.E");e.k();){u=e.d
if(u==null)u=x.a(u)
t=u.d
if(t==null){t=u.b
s=E.ayZ().h(0,t)
t=s==null?t:s}t=A.c(t,h,h,h,h,h,h,h,h,h)
s=B.a4s(u.e)
switch(u.c){case"customer":u=A.a("M\xfc\u015fteri",h)
break
case"business":u=A.a("\u0130\u015fletme",h)
break
case"driver":u=A.a("S\xfcr\xfcc\xfc/kurye",h)
break
default:u=A.a("Sistem",h)
break}v.push(A.aJ(!1,C.B,!0,h,!0,h,h,h,!0,h,h,D.aIg,h,h,h,h,h,!1,h,h,h,h,h,A.c(s+" \xb7 "+u,h,h,h,h,h,h,h,h,h),h,t,h,h,h))}return A.bt(v,h,h,C.L,h,h,!1,!1)}}
B.aF_.prototype={
n(d){var x,w,v,u,t=null,s=A.x(d),r=this.c,q=r.R8,p=r.c
if(p==="delivered"||p==="failed"||p==="completed"||p==="cancelled")return A.c(A.a("\u0130\u015f kapand\u0131; konum payla\u015f\u0131m\u0131 sona erdi.",t),D.c8A,t,t,t,t,t,t,t,t)
if(q==null||!q.a)return A.c(r.b==="courier"?A.a("Kurye g\xf6revi kabul edip konum payla\u015f\u0131m\u0131n\u0131 ba\u015flatt\u0131\u011f\u0131nda kuryenin size do\u011fru geli\u015fini burada g\xf6receksiniz.",t):A.a("S\xfcr\xfcc\xfc g\xf6reve ba\u015flay\u0131p konum payla\u015f\u0131m\u0131n\u0131 a\xe7t\u0131\u011f\u0131nda arac\u0131n konumunu burada g\xf6receksiniz.",t),D.c3T,t,t,t,t,t,t,t,t)
x=q.b
if(x==null)return A.c(A.a("Konum payla\u015f\u0131m\u0131 a\xe7\u0131k; hen\xfcz konum al\u0131nmad\u0131.",t),D.cf2,t,t,t,t,t,t,t,t)
p=q.e==="pickup"
w=p?r.y:r.z
r=q.c
v=y.N
u=y.X
r=A.b([new A.aF(t,260,new B.avf(x,w,D.b2e,t),t),C.o,A.c(A.a("Son konum: {x} ({x2})",A.j(["x",B.a4s(r),"x2",B.eUU(r)],v,u)),D.c9l,t,t,t,t,t,t,t,t)],y.p)
if(q.d)r.push(A.c(A.a("Konum g\xfcncel de\u011fil: son g\xfcncellemeden bu yana yeni konum gelmedi.",t),D.cu9,t,t,t,t,A.cl(t,t,s.ax.fy,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
r.push(A.c(p?A.a("Hedef: al\u0131m adresi",t):A.a("Hedef: teslimat adresi",t),t,t,t,t,t,t,t,t,t))
p=q.f
if(p!=null)r.push(A.c(A.a("Kalan ku\u015f u\xe7u\u015fu mesafe: {distanceKm} km",A.j(["distanceKm",p],v,u)),t,t,t,t,t,t,t,t,t))
p=q.r
if(p!=null)r.push(A.c(A.a("Tahmini var\u0131\u015f: yakla\u015f\u0131k {etaMinutes} dk (kesin de\u011fildir)",A.j(["etaMinutes",p],v,u)),D.cjD,t,t,t,t,t,t,t,t))
p=q.w
if(p!=null)r.push(A.c(p,t,t,t,t,t,s.ok.Q,t,t,t))
return A.y(r,C.l,D.cxs,C.d,C.e,0,C.f)}}
B.avf.prototype={
n(d){return A.bR(new B.dJ9(this),A.bl(d).acx(),y.A)}}
B.akZ.prototype={
B(){var x=$.I()
return new B.al_(new A.M(C.A,x),new A.M(C.A,x),null,null,null)}}
B.al_.prototype={
jz(){this.j(new B.cfF(this))},
T(){var x,w=this
w.bcm()
if(w.d==null){x=w.c
x.toString
w.d=B.ie(x).YD()}if(w.e==null){x=w.c
x.toString
w.e=B.ie(x).aUc()}},
q(){var x=this.r,w=$.I()
x.H$=w
x.E$=0
x=this.w
x.H$=w
x.E$=0
this.bcn()},
a8o(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a8o=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(u.f==null||C.b.t(u.r.a.a).length===0){u.j(new B.cfx(u))
x=1
break}t=u.c
t.toString
t=B.ie(t)
s=u.f
s.toString
x=3
return A.h(t.aRZ(s,C.b.t(u.r.a.a),C.b.t(u.w.a.a)),$async$a8o)
case 3:r=e
if(u.c==null){x=1
break}u.j(new B.cfy(u,r))
case 1:return A.o(v,w)}})
return A.p($async$a8o,w)},
n(d){var x,w=this,v=null,u=A.x(d),t=w.d,s=A.a("\u0130zledi\u011finiz g\xf6nderi yok.",v),r=A.c(A.a("Kargo firmalar\u0131 canl\u0131 ara\xe7 konumu vermez: burada yaln\u0131zca firman\u0131n tarama olaylar\u0131 (son nokta ve zaman) g\xf6sterilir.",v),D.cpm,v,v,v,v,v,v,v,v),q=A.bR(new B.cfD(w),w.e,y.U),p=A.l(d).e
p===$&&A.d()
p=A.a_(v,C.k,!1,v,!0,C.n,v,A.a0(),w.r,v,v,v,v,v,2,A.W(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.k(p,"tracking.takipNumarasi",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.m,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.czS,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.t,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)
x=A.l(d).e
x===$&&A.d()
x=A.b([r,C.v,q,C.v,p,C.v,A.a_(v,C.k,!1,v,!0,C.n,v,A.a0(),w.w,v,v,v,v,v,2,A.W(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.k(x,"tracking.adIstegeBagli",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.m,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.coL,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.t,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)],y.p)
r=w.x
if(r!=null)x.push(A.c(r,D.ck2,v,v,v,v,A.cl(v,v,u.ax.fy,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
x.push(C.o)
r=A.l(d).e
r===$&&A.d()
x.push(A.ax(!1,A.c(A.k(r,"tracking.gonderiyiIzle",v),v,v,v,v,v,v,v,v,v),C.r,v,v,D.cqs,v,v,v,w.gbX7(),v,v))
return new B.FL(t,s,new B.cfE(w),A.aR(new A.H(C.aa,A.y(x,C.l,v,C.d,C.e,0,C.f),v),v,v,v,v,v,v),v,y.R)}}
B.a1p.prototype={
B(){return new B.akx(null,null,null)}}
B.akx.prototype={
gxQ(){var x,w=this.f
if(w===$){x=this.a.c
w=this.f="open_"+(x==null?"moving":x)}return w},
T(){var x,w=this
w.bch()
if(w.d==null){x=w.c
x.toString
w.d=P.mR(x).M0()}},
lQ(){var x,w,v=this,u=v.e
if(u==null)return
x=v.c
x.toString
w=B.ie(x)
switch(v.gxQ()){case"open_moving":x=w.av_(u,"moving")
break
case"open_courier":x=w.av_(u,"courier")
break
case"active":x=B.a4i(w.arg(u,!0),v.a.c)
break
default:x=B.a4i(w.arg(u,!1),v.a.c)
break}v.r=x},
Vy(d){return this.bGB(d)},
bGB(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Vy=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:q=$.I()
p=new A.M(C.A,q)
o=new A.M(C.A,q)
q=u.c
q.toString
x=3
return A.h(A.bA(!0,new B.cc7(u,p,o,d),q,y.y),$async$Vy)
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
return A.h(q.azv(d.a,s,t/100,C.b.t(o.a.a)),$async$Vy)
case 4:r=f
q=u.c
if(q==null){x=1
break}if(r instanceof A.G)s=A.a("Teklif g\xf6nderildi.",null)
else{s=B.G1(r)
if(s==null)s=""}A.ac(q,s)
u.j(u.gVx())
case 1:return A.o(v,w)}})
return A.p($async$Vy,w)},
n(d){return A.bR(new B.ccg(this),this.d,y.x)}}
B.aUq.prototype={
n(d){return A.bR(new B.d2K(),this.c,y.u)}}
B.a1L.prototype={
B(){return new B.aQ5(null,null,null)}}
B.aQ5.prototype={
T(){var x,w=this
w.bcO()
if(w.e==null){x=w.c
x.toString
w.e=B.a4i(B.ie(x).asM(!0),w.a.c)}},
Cp(){return this.j(new B.cv9(this))},
n(d){var x,w,v,u=this,t=null,s=u.d,r=u.e,q=s?A.a("Size atanm\u0131\u015f aktif g\xf6rev yok.",t):A.a("Tamamlanm\u0131\u015f g\xf6rev yok.",t),p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.aktifGorevler",t),t,t,t,t,t,t,t,t,t)
x=y.Q
w=A.l(d).e
w===$&&A.d()
v=y.y
return new B.FL(r,q,new B.cvb(u),A.kA(!1,D.cmS,new B.cvc(u),A.b([new A.de(!0,t,p,x),new A.de(!1,t,A.c(A.k(w,"tracking.gorevGecmisi",t),t,t,t,t,t,t,t,t,t),x)],y.Y),A.bU([u.d],v),!0,v),new A.e("driver-list-"+s,y.O),y.T)}}
B.awj.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fS(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a0()
v.aF$=w.gdA().cH(new B.dQ_(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aF$
if(x!=null)x.a0()
this.N()}}
B.awo.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fS(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a0()
v.aF$=w.gdA().cH(new B.dQ5(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aF$
if(x!=null)x.a0()
this.N()}}
B.awD.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fS(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a0()
v.aF$=w.gdA().cH(new B.dQf(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aF$
if(x!=null)x.a0()
this.N()}}
B.awM.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fS(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a0()
v.aF$=w.gdA().cH(new B.dQl(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aF$
if(x!=null)x.a0()
this.N()}}
B.ax0.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fS(x)
if(w!==v.aX$){v.aX$=w
x=v.aF$
if(x!=null)x.a0()
v.aF$=w.gdA().cH(new B.dQu(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aF$
if(x!=null)x.a0()
this.N()}}
var z=a.updateTypes(["A<~>()","I7(w)","Os(w)","~()"])
B.dQ_.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bEG.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.b9,new B.dPZ(w))},
$S:24}
B.dQ5.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bD9.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.b9,new B.dQ4(w))},
$S:24}
B.dQf.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bCY.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.b9,new B.dQe(w))},
$S:24}
B.dQl.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bEJ.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.b9,new B.dQk(w))},
$S:24}
B.dQu.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bCi.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.b9,new B.dQt(w))},
$S:24}
B.dPZ.prototype={
$0(){var x=this.a
if(x.c!=null)x.j(x.gVx())},
$S:0}
B.dQ4.prototype={
$0(){var x=this.a
if(x.c!=null)x.jz()},
$S:0}
B.dQe.prototype={
$0(){var x=this.a
if(x.c!=null)x.Cp()},
$S:0}
B.dQk.prototype={
$0(){var x=this.a
if(x.c!=null)x.Cp()},
$S:0}
B.dQt.prototype={
$0(){var x=this.a
if(x.c!=null)x.lQ()},
$S:0}
B.dVO.prototype={
$1(d){return C.b.R(C.h.p(d),2,"0")},
$S:18}
B.e2n.prototype={
$1(d){var x,w=this.a.h(0,d)
A:{if(w==null||""===w||!1===w){x=null
break A}x=A.f(w)
break A}return x},
$S:68}
B.e2m.prototype={
$3(d,e,f){var x,w=this.a
if(w.$1(e)==null)w=null
else{w=A.f(w.$1(e))
x=J.t(this.b.h(0,f),!0)?A.a("asans\xf6r var",null):A.a("asans\xf6r yok",null)
x=d+": "+w+" \xb7 "+x
w=x}return w},
$S:2009}
B.bT2.prototype={
$1(d){return new B.Ks(this.a,null)},
$S:611}
B.bT0.prototype={
$1(d){return D.bSQ},
$S:612}
B.dic.prototype={
$2(d,e){var x,w,v,u=null,t=e.b,s=A.b([],y.p)
if(!(t instanceof A.ar)){x=this.a.f
if(x!=null)s.push(x)}if(t==null)s.push(C.aL)
else if(t instanceof A.G){w=t.a
x=J.b0(w)
v=this.a
if(x.gab(w))s.push(new A.H(C.L,A.c(v.d,D.cpw,u,u,u,u,u,u,u,u),u))
else C.c.v(s,x.dt(w,new B.dib(v,d),y.l))}else{x=s.length===0?0:12
v=B.G1(t)
if(v==null)v=""
s.push(new A.H(new A.az(0,x,0,0),new A.ex(v,C.N,u,u,D.cuf),u))}return A.bt(s,u,u,C.L,u,u,!1,!1)},
$S(){return this.a.$ti.i("ia(w,aU<U<u<1>>>)")}}
B.dib.prototype={
$1(d){return this.a.e.$2(this.b,d)},
$S(){return this.a.$ti.i("r(1)")}}
B.cqh.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ie(w).auB(x.a.c)},
$S:0}
B.cqk.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(A.Y(v.b,!1).aQ(A.c1(new B.cqj(u),!1,null,y.y)),$async$$0)
case 2:if(e===!0)u.Cp()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cqj.prototype={
$1(d){return new B.I7(this.a.a.c,null,null)},
$S:z+1}
B.cql.prototype={
$2(d,e){return B.een(d,e,null,!1,new B.cqi(this.a,d,e))},
$S:341}
B.cqi.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bmQ(v.b,v.c.a,null),$async$$0)
case 2:v.a.Cp()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOt.prototype={
$0(){return this.a.a.c==="courier"?"kucuk_paket":"evden_eve"},
$S:49}
B.cOb.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.t4){w.at=new A.aDr(x.a,x.b)
w.ay=null}else w.ay=A.a("Konum al\u0131namad\u0131; adresi elle yaz\u0131n (konum zorunlu de\u011fil).",null)},
$S:0}
B.cO4.prototype={
$0(){return this.a.ay=A.a("Ta\u015f\u0131nma tarihi se\xe7in.",null)},
$S:0}
B.cO5.prototype={
$0(){var x=this.a
x.ax=!0
x.ay=null},
$S:0}
B.cO6.prototype={
$0(){return this.a.ax=!1},
$S:0}
B.cO7.prototype={
$0(){return this.a.ay=B.G1(this.b)},
$S:0}
B.cOa.prototype={
$1(d){var x
if(!this.a)x=null
else{x=this.b
x=C.b.t(d==null?"":d).length<x?A.a("{label} zorunludur (en az {minLength} karakter).",A.j(["label",this.c,"minLength",x],y.N,y.X)):null}return x},
$S:38}
B.cO9.prototype={
$1(d){var x=this.a
return x.j(new B.cO8(x,this.b,d))},
$S:2}
B.cO8.prototype={
$0(){var x=this.c
this.a.grC().m(0,this.b,x)
return x},
$S:0}
B.cO1.prototype={
$1(d){var x=this.a.grC(),w=this.c?A.wn(d):C.b.t(d)
x.m(0,this.b,w)
return w},
$S:3}
B.cOq.prototype={
$0(){var x=this.a,w=x.aPS()
x=x.ch
x===$&&A.d()
return w!==x},
$S:53}
B.cOn.prototype={
$1(d){var x=this.a
return x.j(new B.cOf(x,d))},
$S:4}
B.cOf.prototype={
$0(){var x=this.b
this.a.grC().m(0,"package_type",x)
return x},
$S:0}
B.cOo.prototype={
$1(d){var x=this.a
return x.j(new B.cOe(x,d))},
$S:4}
B.cOe.prototype={
$0(){var x=this.b
this.a.grC().m(0,"move_type",x)
return x},
$S:0}
B.cOp.prototype={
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
if(u!=null)r.j(new B.cOd(r,u))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOd.prototype={
$0(){return this.a.as=this.b.ao(324e8)},
$S:0}
B.bmS.prototype={
$1(d){return new B.Os(this.a,this.b,null)},
$S:z+2}
B.cNI.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a},
$S:0}
B.cNM.prototype={
$1(d){return this.a.Jr()},
$S:90}
B.cNN.prototype={
$0(){var x=this.b
x=x instanceof A.G?A.a("Konum g\xf6nderildi: {x}",A.j(["x",B.a4s(new A.aw(Date.now(),0,!1))],y.N,y.X)):B.G1(x)
return this.a.w=x},
$S:0}
B.cNO.prototype={
$0(){var x,w=this.b
A:{if(w instanceof A.CO){x=A.a("Konum izni verilmedi; m\xfc\u015fteri konumunuzu G\xd6REMEZ. \u0130zni taray\u0131c\u0131/cihaz ayarlar\u0131ndan verin.",null)
break A}if(w instanceof A.Hk){x=A.a("Bu cihazda konum okunam\u0131yor; m\xfc\u015fteri konumunuzu g\xf6remez.",null)
break A}x=A.a('Konum al\u0131namad\u0131; son g\xf6nderilen konum eskidik\xe7e "g\xfcncel de\u011fil" g\xf6r\xfcn\xfcr.',null)
break A}return this.a.w=x},
$S:0}
B.cN2.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cN3.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cNG.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cNH.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cNP.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).azh(this.b.a)},
$S:14}
B.cNf.prototype={
$1(d){return new A.tV(new B.cNe(this.a,this.b,this.c),null)},
$S:171}
B.cNe.prototype={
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
u.push(new A.au(m.a,!0,A.c(A.a("{name} ({activeJobs} aktif i\u015f)",A.j(["name",m.b,"activeJobs",m.c],q,p)),k,k,k,k,k,k,k,k,k),C.E,k,o))}w=A.bH(v,w,!0,u,D.c0Z,new B.cNa(x,e),q)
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
r=A.y(A.b([w,A.bH(u,v,!0,s,D.bZW,new B.cNb(x,e),r)],t),C.w,k,C.d,C.I,12,C.f)
s=j.c
s.toString
s=A.l(s).e
s===$&&A.d()
s=A.a3(A.c(A.k(s,"tracking.vazgec",k),k,k,k,k,k,k,k,k,k),k,k,k,new B.cNc(d),k,k)
x=x.a==null?k:new B.cNd(d)
j=j.c
j.toString
j=A.l(j).e
j===$&&A.d()
return A.bL(A.b([s,A.ax(!1,A.c(A.k(j,"tracking.ata",k),k,k,k,k,k,k,k,k,k),C.r,k,k,D.csH,k,k,k,x,k,k)],t),r,k,k,!0,i)},
$S:147}
B.cNa.prototype={
$1(d){return this.b.$1(new B.cN9(this.a,d))},
$S:4}
B.cN9.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.cNb.prototype={
$1(d){return this.b.$1(new B.cN8(this.a,d))},
$S:4}
B.cN8.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.cNc.prototype={
$0(){A.Y(this.a,!1).a1(!1)
return null},
$S:0}
B.cNd.prototype={
$0(){A.Y(this.a,!1).a1(!0)
return null},
$S:0}
B.cNg.prototype={
$0(){var x,w,v=this.b.c
v.toString
v=B.ie(v)
x=this.a
w=x.a
w.toString
return v.aT6(this.c.a,w,x.b)},
$S:14}
B.cNt.prototype={
$0(){var x=this.a
return x.lP(new B.cNs(x,this.b),A.a("Teslimi onaylad\u0131n\u0131z.",null))},
$S:0}
B.cNs.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).aUO(this.b.a)},
$S:14}
B.cNu.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.h(t.apC(A.a("Hasar bildir",null),A.a("Hangi e\u015fya, nas\u0131l zarar g\xf6rd\xfc?",null)),$async$$0)
case 3:s=e
if(s==null){x=1
break}x=4
return A.h(t.lP(new B.cNr(t,u.b,s),A.a("Hasar kayd\u0131 i\u015fletmeye iletildi.",null)),$async$$0)
case 4:case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNr.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).KO(this.b.a,this.c)},
$S:14}
B.cNv.prototype={
$0(){return this.a.V0(this.b)},
$S:0}
B.cNy.prototype={
$0(){var x=this.a
return x.lP(new B.cNq(x,this.b),A.a("Konum payla\u015f\u0131m\u0131 durduruldu.",null))},
$S:0}
B.cNq.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).azk(this.b.a)},
$S:14}
B.cNz.prototype={
$0(){return this.a.Ka(this.b)},
$S:0}
B.cNA.prototype={
$0(){var x=this.a
return x.lP(new B.cNp(x,this.b,this.c),A.a("Durum g\xfcncellendi.",null))},
$S:0}
B.cNp.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).b3g(this.b.a,this.c)},
$S:14}
B.cNB.prototype={
$0(){return this.a.GE(this.b)},
$S:0}
B.cNC.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apC("Sorun bildir",A.a("A\xe7\u0131klama",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cNo(u,v.b,t),"Sorun bildirildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNo.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).b1Y(this.b.a,this.c)},
$S:14}
B.cND.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apD("Talebi iptal et",A.a("Neden (iste\u011fe ba\u011fl\u0131)",null),0),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cNn(u,v.b,t),"Talep iptal edildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNn.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).arq(this.b.a,this.c)},
$S:14}
B.cNE.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=4
return A.h(A.Y(v.b,!1).aQ(A.c1(new B.cNm(v.c),!1,null,y.y)),$async$$0)
case 4:x=e===!0?2:3
break
case 2:x=5
return A.h(v.a.lQ(),$async$$0)
case 5:case 3:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNm.prototype={
$1(d){var x=this.a
return new B.I7(x.b,x,null)},
$S:z+1}
B.cNF.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apC(A.a("\u0130\u015fi iptal et",null),A.a("Gerek\xe7e (zorunlu)",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cNl(u,v.b,t),A.a("\u0130\u015f iptal edildi.",null)),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNl.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).arq(this.b.a,this.c)},
$S:14}
B.cNw.prototype={
$1(d){return d.e==="pending"},
$S:2011}
B.cNx.prototype={
$1(d){var x,w,v=null,u=d.a,t=y.O,s=A.c(d.b+" \xb7 "+B.eeB(d.c,d.d),v,v,v,v,v,v,v,v,v),r=A.b([],y.s),q=d.f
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
w=A.a3(A.c(A.k(w,"tracking.reddet",v),v,v,v,v,v,v,v,v,v),new A.e("offer-reject-"+u,t),v,v,new B.cNj(q,d),v,v)
x=A.l(x).e
x===$&&A.d()
q=A.a5(C.x,A.b([w,A.e_(A.c(A.k(x,"tracking.kabulEt",v),v,v,v,v,v,v,v,v,v),new A.e("offer-accept-"+u,t),new B.cNk(q,d))],y.p),C.y,v,0,4)}else q=v
return A.aR(A.aJ(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,r,v,s,v,q,v),v,v,v,new A.e("offer-"+u,t),v,v)},
$S:2012}
B.cNj.prototype={
$0(){var x=this.a
return x.lP(new B.cNi(x,this.b),"Teklif reddedildi.")},
$S:0}
B.cNi.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).avW(this.b.a,!1)},
$S:14}
B.cNk.prototype={
$0(){var x=this.a
return x.lP(new B.cNh(x,this.b),"Teklif kabul edildi.")},
$S:0}
B.cNh.prototype={
$0(){var x=this.a.c
x.toString
return B.ie(x).avW(this.b.a,!0)},
$S:14}
B.dJ9.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
A:{if(o instanceof A.G){x=o.a
w=x
break A}w=p
break A}if(w==null){w=A.x(d).ax
v=w.p3
w=v==null?w.k2:v
v=this.a.c
return A.bB(C.ai,A.c(A.a("S\xfcr\xfcc\xfc konumu: {x}, {x2}",A.j(["x",C.i.ah(v.a,5),"x2",C.i.ah(v.b,5)],y.N,y.X)),p,p,p,p,p,p,p,p,p),C.r,w,p,p,p,p,D.ckP,p,p,p,p,p)}v=A.x(d)
u=this.a
t=u.c
s=t.a
t=t.b
r=A.b([new A.ib("driver",A.a("S\xfcr\xfcc\xfc / kurye",p),s,t,!1,p,p,C.k,C.k)],y.e)
q=u.d
if(q!=null)r.push(new A.ib("target",A.a("Hedef adres",p),q.a,q.b,!1,p,p,C.k,C.k))
C.c.v(r,u.e)
return new A.PY(w,r,v.ax.a===C.aS,"driver",p,new A.Ih(s,t),p,D.c4E)},
$S:487}
B.cfF.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ie(w).YD()},
$S:0}
B.cfx.prototype={
$0(){return this.a.x=A.a("Firma ve takip numaras\u0131 zorunludur.",null)},
$S:0}
B.cfy.prototype={
$0(){var x=this.a,w=this.b,v=w instanceof A.G
x.x=v?null:B.G1(w)
if(v){x.r.bJ(C.aI)
x.w.bJ(C.aI)
w=x.c
w.toString
x.d=B.ie(w).YD()}},
$S:0}
B.cfD.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b
A:{if(k instanceof A.G){x=k.a
w=x
break A}w=D.b1j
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
s.push(new A.au(n,!0,A.c(m?o:A.a("{name} (ba\u011flant\u0131 yok)",A.j(["name",o],q,p)),l,l,l,l,l,l,l,l,l),C.E,l,r))}return A.bH(t,u,!0,s,D.bZT,new B.cfC(v),q)},
$S:2013}
B.cfC.prototype={
$1(d){var x=this.a
return x.j(new B.cfA(x,d))},
$S:4}
B.cfA.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cfE.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.a,l=y.O,k=e.e
k=A.c((k==null?e.b:k)+" \xb7 "+e.c,n,n,n,n,n,n,n,n,n)
x=A.b([],y.s)
w=e.f
if(w!=null){v=B.evO().h(0,w)
x.push(v==null?w:v)}else x.push(A.a("Hen\xfcz olay yok",n))
w=e.r
if(w!=null)x.push(A.a("Son olay: {x}",A.j(["x",B.a4s(w)],y.N,y.X)))
if(!e.d)x.push(A.a("Firma API ba\u011flant\u0131s\u0131 yap\u0131land\u0131r\u0131lmad\u0131; durum otomatik g\xfcncellenmez",n))
w=e.x
if(w!=null)x.push(A.a("Son sorgu hatas\u0131: {lastError}",A.j(["lastError",w],y.N,y.X)))
x=A.c(C.c.D(x," \xb7 "),n,n,n,n,n,n,n,n,n)
w=A.b([],y.p)
for(v=e.y,u=v.length,t=y.m,s=y.v,r=0;r<v.length;v.length===u||(0,A.v)(v),++r){q=v[r]
p=q.a
o=B.evO().h(0,p)
p=A.c(o==null?p:o,n,n,n,n,n,n,n,n,n)
w.push(A.aJ(!1,n,!0,n,!0,n,n,n,!0,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,A.c(new A.d7(A.b([q.c,B.a4s(q.d)],t),s).D(0," \xb7 "),n,n,n,n,n,n,n,n,n),n,p,n,n,n))}v=A.l(d).e
v===$&&A.d()
w.push(A.a3(A.c(A.k(v,"tracking.izlemeyiBirak",n),n,n,n,n,n,n,n,n,n),new A.e("cargo-remove-"+m,l),n,n,new B.cfB(this.a,d,e),n,n))
return A.aR(A.hF(w,n,n,n,!1,n,n,!1,n,n,x,n,k),n,n,n,new A.e("cargo-"+m,l),n,n)},
$S:2014}
B.cfB.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.ie(s).b1E(u.c.a),$async$$0)
case 3:r=e
q=u.a
if(q.c==null){x=1
break}t=B.G1(r)
if(t!=null){s=q.c
s.toString
A.ac(s,t)
x=1
break}q.j(new B.cfz(q,s))
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cfz.prototype={
$0(){this.a.d=B.ie(this.b).YD()},
$S:0}
B.cc7.prototype={
$1(d){var x,w,v,u=this,t=null,s=u.a,r=s.c
r.toString
r=A.l(r).e
r===$&&A.d()
r=A.c(A.k(r,"tracking.teklifVer",t),t,t,t,t,t,t,t,t,t)
x=s.c
x.toString
x=A.l(x).e
x===$&&A.d()
x=A.a_(t,C.k,!1,t,!0,C.n,t,A.a0(),u.b,t,t,t,t,t,2,A.W(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.k(x,"tracking.tutarTry",t),t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.m,!0,t,t,!0,t,!1,t,C.u,t,t,t,M.K2,t,C.b8,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.t,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)
if(u.d.b==="courier")w=A.a("Ko\u015fullar (iste\u011fe ba\u011fl\u0131)",t)
else{w=s.c
w.toString
w=A.l(w).e
w===$&&A.d()
w=A.k(w,"tracking.kosullarPaketlemeMontaj",t)}v=y.p
w=A.y(A.b([x,A.a_(t,C.k,!1,t,!0,C.n,t,A.a0(),u.c,t,t,t,t,t,2,A.W(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,w,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.m,!0,t,t,!0,t,!1,t,C.u,t,t,t,D.czT,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.t,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)],v),C.w,t,C.d,C.I,12,C.f)
x=s.c
x.toString
x=A.l(x).e
x===$&&A.d()
x=A.a3(A.c(A.k(x,"tracking.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.cc5(d),t,t)
s=s.c
s.toString
s=A.l(s).e
s===$&&A.d()
return A.bL(A.b([x,A.ax(!1,A.c(A.k(s,"tracking.gonder",t),t,t,t,t,t,t,t,t,t),C.r,t,t,F.a9P,t,t,t,new B.cc6(d),t,t)],v),w,t,t,!0,r)},
$S:41}
B.cc5.prototype={
$0(){A.Y(this.a,!1).a1(!1)
return null},
$S:0}
B.cc6.prototype={
$0(){A.Y(this.a,!1).a1(!0)
return null},
$S:0}
B.ccg.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.b
A:{if(m instanceof A.G){x=J.eF(m.a,new B.ccc())
x=A.a2(x,x.$ti.i("ae.E"))
break A}x=D.b1h
break A}if(m==null)return C.aL
if(x.length===0)return new A.H(C.L,A.c(A.a('Lojistik yetkisi olan bir i\u015fletmeniz yok. \u0130\u015fletme sahibi ya da "Lojistik i\u015flemleri" yetkili \xe7al\u0131\u015fan bu b\xf6l\xfcm\xfc kullan\u0131r.',n),D.c2A,n,n,n,n,n,n,n,n),n)
w=this.a
if(w.e==null){w.e=C.c.gW(x).a
w.lQ()}v=w.e
u=A.l(d).e
u===$&&A.d()
u=A.W(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.k(u,"tracking.isletme",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
t=A.b([],y.I)
for(s=x.length,r=y.r,q=0;q<x.length;x.length===s||(0,A.v)(x),++q){p=x[q]
t.push(new A.au(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.E,n,r))}x=y.N
t=A.bH(u,v,!0,t,D.cv8,new B.ccd(w),x)
v=A.b([],y.i)
if(w.a.c!=="courier"){u=A.l(d).e
u===$&&A.d()
v.push(new A.de("open_moving",n,A.c(A.k(u,"tracking.nakliyeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}if(w.a.c!=="moving"&&!A.ayI(A.iO(d),"courier",!1)){u=A.l(d).e
u===$&&A.d()
v.push(new A.de("open_courier",n,A.c(A.k(u,"tracking.kuryeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}u=A.l(d).e
u===$&&A.d()
s=y.n
v.push(new A.de("active",n,A.c(A.k(u,"tracking.aktifIsler",n),n,n,n,n,n,n,n,n,n),s))
u=A.l(d).e
u===$&&A.d()
v.push(new A.de("history",n,A.c(A.k(u,"tracking.gecmis",n),n,n,n,n,n,n,n,n,n),s))
x=A.kA(!1,D.cyJ,new B.cce(w),v,A.bU([w.gxQ()],x),!0,x)
v=w.gxQ()
s=w.e
u=w.r
switch(w.gxQ()){case"active":r=A.a("Aktif i\u015f yok.",n)
break
case"history":r=A.a("Ge\xe7mi\u015f i\u015f yok.",n)
break
default:r=A.a("A\xe7\u0131k talep yok.",n)
break}o=w.gxQ()==="active"?new B.aUq(w.r,n):n
return A.y(A.b([new A.H(D.ayr,t,n),new A.H(C.aa,x,n),A.as(new B.FL(u,r,new B.ccf(w),o,new A.e("business-list-"+v+"-"+A.f(s),y.O),y.T),1)],y.p),C.w,n,C.d,C.e,0,C.f)},
$S:2015}
B.ccc.prototype={
$1(d){return d.a!=null},
$S:2016}
B.ccd.prototype={
$1(d){var x=this.a
return x.j(new B.ccb(x,d))},
$S:4}
B.ccb.prototype={
$0(){var x=this.a
x.e=this.b
x.lQ()},
$S:0}
B.cce.prototype={
$1(d){var x=this.a
return x.j(new B.cca(x,d))},
$S:79}
B.cca.prototype={
$0(){var x=this.a,w=this.b
x.f=w.gW(w)
x.lQ()},
$S:0}
B.ccf.prototype={
$2(d,e){var x,w=null,v=this.a,u=C.b.aj(v.gxQ(),"open"),t=v.gxQ()
A:{if("open_moving"===t||"open_courier"===t){x=e.p2
x=A.a3(A.c(x==null?A.a("Teklif ver",w):A.a("Teklifi g\xfcncelle ({x})",A.j(["x",B.eeB(x,e.fr)],y.N,y.X)),w,w,w,w,w,w,w,w,w),new A.e("offer-"+e.a,y.O),w,w,new B.cc8(v,e),w,w)
break A}x=w
break A}return B.een(d,e,x,u,new B.cc9(v,d,e))},
$S:341}
B.cc9.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
if(C.b.aj(t.gxQ(),"open")){x=1
break}x=3
return A.h(B.bmQ(u.b,u.c.a,t.e),$async$$0)
case 3:if(t.c!=null)t.j(t.gVx())
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cc8.prototype={
$0(){return this.a.Vy(this.b)},
$S:0}
B.d2K.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b
A:{if(j instanceof A.G){x=j.a
w=x
break A}w=D.b1i
break A}v=A.b([],y.w)
for(u=J.cZ(w),t=u.gK(w);t.k();){s=t.gu()
r=s.R8
if((r==null?k:r.b)!=null)v.push(s)}q=new A.a7(v,new B.d2I(),y.Z).gG(0)
p=u.dz(w,new B.d2J()).gG(0)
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
l=E.ayZ().h(0,m)
m=l==null?m:l
r=r.R8.b
t.push(new A.ib(o,n+" \xb7 "+m,r.a,r.b,!1,k,k,C.k,C.k))}w.push(new A.aF(k,240,new B.avf(u,k,t,k),k))}w.push(C.o)
return A.y(w,C.l,D.bXa,C.d,C.e,0,C.f)},
$S:2017}
B.d2I.prototype={
$1(d){return d.R8.d},
$S:439}
B.d2J.prototype={
$1(d){return d.c==="issue"},
$S:439}
B.cv9.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.e=B.a4i(B.ie(w).asM(x.d),x.a.c)},
$S:0}
B.cvc.prototype={
$1(d){var x=this.a
x.d=d.gW(d)
x.Cp()},
$S:198}
B.cvb.prototype={
$2(d,e){return B.een(d,e,null,!1,new B.cva(this.a,d,e))},
$S:341}
B.cva.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bmQ(v.b,v.c.a,null),$async$$0)
case 2:v.a.Cp()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1};(function aliases(){var x=B.awj.prototype
x.bch=x.T
x=B.awo.prototype
x.bcm=x.T
x.bcn=x.q
x=B.awD.prototype
x.bcF=x.T
x=B.awM.prototype
x.bcO=x.T
x=B.ax0.prototype
x.bd5=x.T
x.bd6=x.q})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.aox.prototype,"gbYM","a8B",0)
x(w,"gbXa","Vz",0)
x(B.aow.prototype,"gVx","lQ",0)
x(B.al_.prototype,"gbX7","a8o",0)
x(B.akx.prototype,"gVx","lQ",3)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.cX,[B.dQ_,B.dQ5,B.dQf,B.dQl,B.dQu,B.dVO,B.e2n,B.e2m,B.bT2,B.bT0,B.dib,B.cqj,B.cOa,B.cO9,B.cO1,B.cOn,B.cOo,B.bmS,B.cNM,B.cNf,B.cNa,B.cNb,B.cNm,B.cNw,B.cNx,B.cfC,B.cc7,B.ccc,B.ccd,B.cce,B.d2I,B.d2J,B.cvc])
w(A.db,[B.dPZ,B.dQ4,B.dQe,B.dQk,B.dQt,B.cqh,B.cqk,B.cqi,B.cOt,B.cOb,B.cO4,B.cO5,B.cO6,B.cO7,B.cO8,B.cOq,B.cOf,B.cOe,B.cOp,B.cOd,B.cNI,B.cNN,B.cNO,B.cN2,B.cN3,B.cNG,B.cNH,B.cNP,B.cN9,B.cN8,B.cNc,B.cNd,B.cNg,B.cNt,B.cNs,B.cNu,B.cNr,B.cNv,B.cNy,B.cNq,B.cNz,B.cNA,B.cNp,B.cNB,B.cNC,B.cNo,B.cND,B.cNn,B.cNE,B.cNF,B.cNl,B.cNj,B.cNi,B.cNk,B.cNh,B.cfF,B.cfx,B.cfy,B.cfA,B.cfB,B.cfz,B.cc5,B.cc6,B.ccb,B.cca,B.cc9,B.cc8,B.cv9,B.cva])
w(A.O,[B.Ks,B.Kr,B.FL,B.aPy,B.aF_,B.avf,B.aUq])
w(A.e5,[B.dic,B.cql,B.cNe,B.dJ9,B.cfD,B.cfE,B.ccg,B.ccf,B.d2K,B.cvb])
w(A.C,[B.SD,B.I7,B.Os,B.akZ,B.a1p,B.a1L])
w(A.E,[B.awD,B.aox,B.ax0,B.awo,B.awj,B.awM])
v(B.aP2,B.awD)
v(B.aow,B.ax0)
v(B.al_,B.awo)
v(B.akx,B.awj)
v(B.aQ5,B.awM)
x(B.awj,A.fl)
x(B.awo,A.fl)
x(B.awD,A.fl)
x(B.awM,A.fl)
x(B.ax0,A.fl)})()
A.cM(b.typeUniverse,JSON.parse('{"SD":{"C":[],"r":[]},"I7":{"C":[],"r":[]},"Os":{"C":[],"r":[]},"akZ":{"C":[],"r":[]},"a1p":{"C":[],"r":[]},"a1L":{"C":[],"r":[]},"Ks":{"O":[],"r":[]},"Kr":{"O":[],"r":[]},"FL":{"O":[],"r":[]},"aPy":{"O":[],"r":[]},"aP2":{"E":["SD"]},"aox":{"E":["I7"]},"aow":{"E":["Os"]},"aF_":{"O":[],"r":[]},"avf":{"O":[],"r":[]},"al_":{"E":["akZ"]},"akx":{"E":["a1p"]},"aUq":{"O":[],"r":[]},"aQ5":{"E":["a1L"]}}'))
var y=(function rtii(){var x=A.S
return{n:x("de<i>"),Q:x("de<D>"),P:x("aE<i,u<i>>"),M:x("b4<i>"),r:x("au<i>"),d:x("au<i?>"),i:x("z<de<i>>"),Y:x("z<de<D>>"),I:x("z<au<i>>"),b:x("z<au<i?>>"),e:x("z<ib>"),s:x("z<i>"),w:x("z<kF>"),p:x("z<r>"),m:x("z<i?>"),o:x("c6<x4>"),q:x("ho"),W:x("G<u<kF>>"),U:x("U<u<wK>>"),x:x("U<u<mQ>>"),u:x("U<u<kF>>"),A:x("U<ol?>"),N:x("i"),_:x("kF"),t:x("vV"),V:x("aim"),O:x("e<i>"),Z:x("a7<kF>"),v:x("d7<i>"),l:x("r"),R:x("FL<zc>"),T:x("FL<kF>"),y:x("D"),z:x("@"),X:x("R?"),B:x("i?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ayr=new A.az(12,12,12,0)
D.azH=new A.az(8,0,8,8)
D.aFY=new A.V(983401,"MaterialIcons",!1)
D.aGW=new A.aI(D.aFY,null,null,null,null)
D.aDX=new A.V(61842,"MaterialIcons",!1)
D.aHT=new A.aI(D.aDX,null,null,null,null)
D.aIg=new A.aI(C.m4,18,null,null,null)
D.b1j=x([],A.S("z<wK>"))
D.b1h=x([],A.S("z<mQ>"))
D.b2e=x([],y.e)
D.b1i=x([],y.w)
D.b2F=x(["failed"],y.s)
D.b6I=x(["planning"],y.s)
D.bjP={assigned:0,accepted:1,en_route_pickup:2,near_pickup:3,at_pickup:4,picked_up:5,en_route_dropoff:6,at_dropoff:7,delivering:8}
D.b_7=x(["accepted","searching"],y.s)
D.Uq=x(["en_route_pickup"],y.s)
D.FU=x(["at_pickup"],y.s)
D.b2i=x(["en_route_dropoff"],y.s)
D.TX=x(["at_dropoff"],y.s)
D.b0q=x(["delivering","delivered","failed"],y.s)
D.b0p=x(["delivered","failed"],y.s)
D.bcD=new A.aE(D.bjP,[D.b_7,D.Uq,D.FU,D.FU,F.UH,D.b2i,D.TX,D.b0q,D.b0p],y.P)
D.bjL={assigned:0,driver_started:1,en_route_pickup:2,at_pickup:3,loading:4,loaded:5,in_transit:6,at_dropoff:7,unloading:8,unloaded:9}
D.b0A=x(["driver_started","planning"],y.s)
D.b5d=x(["loaded"],y.s)
D.b3N=x(["in_transit"],y.s)
D.b8J=x(["unloading"],y.s)
D.b8I=x(["unloaded"],y.s)
D.bdQ=new A.aE(D.bjL,[D.b0A,D.Uq,D.FU,F.Uy,D.b5d,D.b3N,D.TX,D.b8J,D.b8I,F.FW],y.P)
D.bzz=new A.dK("/nakliye-kurye",null)
D.biC={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2,tracking_events:3}
D.bCi=new A.b4(D.biC,4,y.M)
D.bhz={awaiting_offers:0,offered:1,customer_reviewing:2,searching:3}
D.bCG=new A.b4(D.bhz,4,y.M)
D.bkw={tracking_jobs:0,tracking_job_offers:1}
D.bCY=new A.b4(D.bkw,2,y.M)
D.biR={searching:0,assigned:1,agreed:2,planning:3}
D.bD0=new A.b4(D.biR,4,y.M)
D.bjn={cargo_shipments:0}
D.bD9=new A.b4(D.bjn,1,y.M)
D.bhf={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2}
D.bEG=new A.b4(D.bhf,3,y.M)
D.blE={tracking_jobs:0}
D.bEJ=new A.b4(D.blE,1,y.M)
D.big={offered:0,customer_reviewing:1,agreed:2}
D.bEM=new A.b4(D.big,3,y.M)
D.bj2={assigned:0}
D.bES=new A.b4(D.bj2,1,y.M)
D.cBv=new B.SD("moving",null)
D.cBu=new B.SD("courier",null)
D.aa7=new B.akZ(null)
D.cBc=new B.a1p(null,null)
D.cBD=new B.a1L(null,null)
D.b2Y=x([D.cBv,D.cBu,D.aa7,D.cBc,D.cBD],y.p)
D.bI1=new I.y1(null,D.b2Y,null)
D.bSQ=new B.Kr(null)
D.bUY=new A.e("job-package-type",y.O)
D.bWT=new A.e("job-status",y.O)
D.bXa=new A.e("ops-summary",y.O)
D.bYD=new A.e("job-assign",y.O)
D.bZ2=new A.e("delivery-damage",y.O)
D.bZ5=new A.e("courier-offer-note",y.O)
D.bZQ=new A.e("job-move-type",y.O)
D.bZT=new A.e("cargo-carrier",y.O)
D.bZW=new A.e("assign-vehicle",y.O)
D.c0V=new A.e("delivery-result",y.O)
D.c0Z=new A.e("assign-driver",y.O)
D.c14=new A.e("job-edit",y.O)
D.c2A=new A.e("business-none",y.O)
D.c3T=new A.e("live-not-sharing",y.O)
D.c3X=new A.e("job-form-error",y.O)
D.c4E=new A.e("tracking-map",y.O)
D.c4I=new A.e("package-state",y.O)
D.c5x=new A.e("share-stop",y.O)
D.c7b=new A.e("ask-field",y.O)
D.c8A=new A.e("live-ended",y.O)
D.c9l=new A.e("live-last",y.O)
D.ceT=new A.e("courier-preparing",y.O)
D.cf2=new A.e("live-waiting",y.O)
D.chV=new A.e("job-submit",y.O)
D.ciY=new A.e("job-business-cancel",y.O)
D.cjD=new A.e("live-eta",y.O)
D.ck2=new A.e("cargo-error",y.O)
D.ckP=new A.e("tracking-map-text",y.O)
D.clM=new A.e("delivery-code",y.O)
D.cmS=new A.e("driver-view",y.O)
D.cnu=new A.e("job-date",y.O)
D.coL=new A.e("cargo-label",y.O)
D.cpm=new A.e("cargo-no-gps",y.O)
D.cpw=new A.e("tracking-empty",y.O)
D.cpO=new A.e("job-issue",y.O)
D.cqs=new A.e("cargo-add",y.O)
D.csr=new A.e("job-cancel",y.O)
D.csH=new A.e("assign-ok",y.O)
D.ctI=new A.e("share-start",y.O)
D.cu9=new A.e("live-stale",y.O)
D.cuf=new A.e("tracking-error",y.O)
D.cv0=new A.e("job-use-location",y.O)
D.cv8=new A.e("business-pick",y.O)
D.cvn=new A.e("tracking-hub",y.O)
D.cw5=new A.e("delivery-confirm",y.O)
D.cxs=new A.e("live-panel",y.O)
D.cyJ=new A.e("business-view",y.O)
D.czS=new A.e("cargo-no",y.O)
D.czT=new A.e("offer-note",y.O)})()};
(a=>{a["onb9AHF65jZY1HhBFD8gVGIbTqY="]=a.current})($__dart_deferred_initializers__);