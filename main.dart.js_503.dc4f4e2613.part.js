((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,I,K,L,M,N,B={
a4c(d){var x
if(d==null)return"\u2014"
x=new B.dTT()
return A.f(x.$1(A.ag(d)))+"."+A.f(x.$1(A.aa(d)))+"."+A.ad(d)+" "+A.f(x.$1(A.bY(d)))+":"+A.f(x.$1(A.cx(d)))},
eSO(d){var x
if(d==null)return""
x=C.h.aJ(new A.aw(Date.now(),0,!1).c_(d).a,1e6)
if(x<60)return A.a("{s} sn \xf6nce",A.j(["s",x],y.N,y.X))
if(x<3600)return A.a("{x} dk \xf6nce",A.j(["x",C.h.aJ(x,60)],y.N,y.X))
return A.a("{x} sa \xf6nce",A.j(["x",C.h.aJ(x,3600)],y.N,y.X))},
ecB(d,e){var x
if(d==null)x="\u2014"
else if(e!=="TRY")x=C.i.ai(d,2)+" "+e
else if(d===C.i.eb(d))x=A.jv(d)
else{x=C.i.ai(d,2)
x=A.ap(x,".",",")+" \u20ba"}return x},
ev9(d){var x,w,v=null,u="weight_kg",t=d.ax,s=new B.e0r(t),r=new B.e0q(s,t),q=y.s,p=A.b([],q)
if(d.b==="courier"){x=B.ew0().h(0,t.h(0,"package_type"))
if(x!=null)p.push(x)}else{x=B.evA().h(0,t.h(0,"move_type"))
if(x!=null)p.push(x)}x=d.as
w=d.at
if(x!=null){q=A.b([B.a4c(x)],q)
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
FX(d){var x,w
A:{if(d instanceof A.X){x=d.a
w=x
break A}if(d instanceof A.aV){w=A.a("Bu i\u015flem i\xe7in giri\u015f yap\u0131n.",null)
break A}if(d instanceof A.aq){w=A.a("Bu b\xf6l\xfcm hen\xfcz etkin de\u011fil. A\xe7\u0131ld\u0131\u011f\u0131nda kay\u0131tlar\u0131n\u0131z burada g\xf6r\xfcnecek.",null)
break A}w=null
break A}return w},
eOF(d){return new B.Kl(d,null)},
eOG(d,e){return A.Y(d,!1).aT(A.c5(new B.bSl(e),!1,new A.dI("/nakliye-kurye/"+e.c,null),y.H))},
eOD(){return new B.Kk(null)},
eOE(d){return A.Y(d,!1).aT(A.c5(new B.bSj(),!1,D.byV,y.H))},
a42(d,e){var x=0,w=A.q(y.u),v,u,t,s,r,q
var $async$a42=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:x=3
return A.h(d,$async$a42)
case 3:q=g
A:{if(q instanceof A.H){u=q.a
t=e!=null}else{u=null
t=!1}if(t){t=A.b([],y.w)
for(s=J.N(u);s.k();){r=s.gu()
if(r.b===e)t.push(r)}t=new A.H(t,y.W)
break A}t=q
break A}v=t
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a42,w)},
ecn(d,e,f,g,h){var x,w=null,v=A.x(d),u=e.a,t=y.O,s=e.b==="courier",r=A.aL(s?C.wA:C.r2,w,w,w,w),q=A.c(e.f+" \u2192 "+e.r,w,w,w,w,w,w,w,w,w),p=e.c,o=E.ayD().h(0,p)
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
r=A.b([A.aJ(!1,w,w,w,!0,w,w,w,!0,w,w,r,w,w,w,w,h,!1,w,w,w,w,w,o,w,q,w,p?C.bY:w,w)],y.p)
if(g)r.push(new A.G(C.OL,A.c(C.c.D(B.ev9(e),"\n"),new A.e("job-facts-"+u,t),w,w,w,w,s.z,w,w,w),w))
if(!p)r.push(new A.aZ(C.dI,w,w,new A.G(D.azh,f,w),w))
return A.aR(A.y(r,C.A,w,C.d,C.e,0,C.f),w,w,w,new A.e("job-"+u,t),C.aD,w)},
bmd(d,e,f){var x=y.H
return A.um(d,A.c5(new B.bmf(e,f),!1,null,x),x)},
dO9:function dO9(d){this.a=d},
dOf:function dOf(d){this.a=d},
dOp:function dOp(d){this.a=d},
dOv:function dOv(d){this.a=d},
dOE:function dOE(d){this.a=d},
dO8:function dO8(d){this.a=d},
dOe:function dOe(d){this.a=d},
dOo:function dOo(d){this.a=d},
dOu:function dOu(d){this.a=d},
dOD:function dOD(d){this.a=d},
dTT:function dTT(){},
e0r:function e0r(d){this.a=d},
e0q:function e0q(d,e){this.a=d
this.b=e},
Kl:function Kl(d,e){this.c=d
this.a=e},
bSl:function bSl(d){this.a=d},
Kk:function Kk(d){this.a=d},
bSj:function bSj(){},
FG:function FG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.$ti=i},
dgS:function dgS(d){this.a=d},
dgR:function dgR(d,e){this.a=d
this.b=e},
aPa:function aPa(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Ss:function Ss(d,e){this.c=d
this.a=e},
aOF:function aOF(d,e,f){var _=this
_.d=null
_.aE$=d
_.aX$=e
_.aF$=f
_.c=_.a=null},
cpo:function cpo(d){this.a=d},
cpr:function cpr(d,e){this.a=d
this.b=e},
cpq:function cpq(d){this.a=d},
cps:function cps(d){this.a=d},
cpp:function cpp(d,e,f){this.a=d
this.b=e
this.c=f},
I0:function I0(d,e,f){this.c=d
this.d=e
this.a=f},
aoe:function aoe(d){var _=this
_.d=d
_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.at=null
_.ax=!1
_.ay=null
_.ch=$
_.c=_.a=null},
cNi:function cNi(d){this.a=d},
cN0:function cN0(d,e){this.a=d
this.b=e},
cMU:function cMU(d){this.a=d},
cMV:function cMV(d){this.a=d},
cMW:function cMW(d){this.a=d},
cMX:function cMX(d,e){this.a=d
this.b=e},
cN_:function cN_(d,e,f){this.a=d
this.b=e
this.c=f},
cMZ:function cMZ(d,e){this.a=d
this.b=e},
cMY:function cMY(d,e,f){this.a=d
this.b=e
this.c=f},
cMR:function cMR(d,e,f){this.a=d
this.b=e
this.c=f},
cNf:function cNf(d){this.a=d},
cNc:function cNc(d){this.a=d},
cN4:function cN4(d,e){this.a=d
this.b=e},
cNd:function cNd(d){this.a=d},
cN3:function cN3(d,e){this.a=d
this.b=e},
cNe:function cNe(d,e){this.a=d
this.b=e},
cN2:function cN2(d,e){this.a=d
this.b=e},
Oj:function Oj(d,e,f){this.c=d
this.d=e
this.a=f},
bmf:function bmf(d,e){this.a=d
this.b=e},
aod:function aod(d,e,f){var _=this
_.w=_.r=_.f=_.e=_.d=null
_.x=!1
_.aE$=d
_.aX$=e
_.aF$=f
_.c=_.a=null},
cMx:function cMx(d,e,f){this.a=d
this.b=e
this.c=f},
cMB:function cMB(d){this.a=d},
cMC:function cMC(d,e){this.a=d
this.b=e},
cMD:function cMD(d,e){this.a=d
this.b=e},
cLS:function cLS(d){this.a=d},
cLT:function cLT(d){this.a=d},
cMv:function cMv(d){this.a=d},
cMw:function cMw(d){this.a=d},
cME:function cME(d,e){this.a=d
this.b=e},
cM4:function cM4(d,e,f){this.a=d
this.b=e
this.c=f},
cM3:function cM3(d,e,f){this.a=d
this.b=e
this.c=f},
cM_:function cM_(d,e){this.a=d
this.b=e},
cLZ:function cLZ(d,e){this.a=d
this.b=e},
cM0:function cM0(d,e){this.a=d
this.b=e},
cLY:function cLY(d,e){this.a=d
this.b=e},
cM1:function cM1(d){this.a=d},
cM2:function cM2(d){this.a=d},
cM5:function cM5(d,e,f){this.a=d
this.b=e
this.c=f},
cMi:function cMi(d,e){this.a=d
this.b=e},
cMh:function cMh(d,e){this.a=d
this.b=e},
cMj:function cMj(d,e){this.a=d
this.b=e},
cMg:function cMg(d,e,f){this.a=d
this.b=e
this.c=f},
cMk:function cMk(d,e){this.a=d
this.b=e},
cMn:function cMn(d,e){this.a=d
this.b=e},
cMf:function cMf(d,e){this.a=d
this.b=e},
cMo:function cMo(d,e){this.a=d
this.b=e},
cMp:function cMp(d,e,f){this.a=d
this.b=e
this.c=f},
cMe:function cMe(d,e,f){this.a=d
this.b=e
this.c=f},
cMq:function cMq(d,e){this.a=d
this.b=e},
cMr:function cMr(d,e){this.a=d
this.b=e},
cMd:function cMd(d,e,f){this.a=d
this.b=e
this.c=f},
cMs:function cMs(d,e){this.a=d
this.b=e},
cMc:function cMc(d,e,f){this.a=d
this.b=e
this.c=f},
cMt:function cMt(d,e,f){this.a=d
this.b=e
this.c=f},
cMb:function cMb(d){this.a=d},
cMu:function cMu(d,e){this.a=d
this.b=e},
cMa:function cMa(d,e,f){this.a=d
this.b=e
this.c=f},
cMl:function cMl(){},
cMm:function cMm(d,e,f){this.a=d
this.b=e
this.c=f},
cM8:function cM8(d,e){this.a=d
this.b=e},
cM7:function cM7(d,e){this.a=d
this.b=e},
cM9:function cM9(d,e){this.a=d
this.b=e},
cM6:function cM6(d,e){this.a=d
this.b=e},
aED:function aED(d,e){this.c=d
this.a=e},
auU:function auU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dHu:function dHu(d){this.a=d},
akI:function akI(d){this.a=d},
akJ:function akJ(d,e,f,g,h){var _=this
_.f=_.e=_.d=null
_.r=d
_.w=e
_.x=null
_.aE$=f
_.aX$=g
_.aF$=h
_.c=_.a=null},
ceX:function ceX(d){this.a=d},
ceP:function ceP(d){this.a=d},
ceQ:function ceQ(d,e){this.a=d
this.b=e},
ceV:function ceV(d){this.a=d},
ceU:function ceU(d){this.a=d},
ceS:function ceS(d,e){this.a=d
this.b=e},
ceW:function ceW(d){this.a=d},
ceT:function ceT(d,e,f){this.a=d
this.b=e
this.c=f},
ceR:function ceR(d,e){this.a=d
this.b=e},
a19:function a19(d,e){this.c=d
this.a=e},
akg:function akg(d,e,f){var _=this
_.e=_.d=null
_.f=$
_.r=null
_.aE$=d
_.aX$=e
_.aF$=f
_.c=_.a=null},
cbq:function cbq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cbo:function cbo(d){this.a=d},
cbp:function cbp(d){this.a=d},
cbz:function cbz(d){this.a=d},
cbv:function cbv(){},
cbw:function cbw(d){this.a=d},
cbu:function cbu(d,e){this.a=d
this.b=e},
cbx:function cbx(d){this.a=d},
cbt:function cbt(d,e){this.a=d
this.b=e},
cby:function cby(d){this.a=d},
cbs:function cbs(d,e,f){this.a=d
this.b=e
this.c=f},
cbr:function cbr(d,e){this.a=d
this.b=e},
aU_:function aU_(d,e){this.c=d
this.a=e},
d1y:function d1y(){},
d1w:function d1w(){},
d1x:function d1x(){},
a1v:function a1v(d,e){this.c=d
this.a=e},
aPI:function aPI(d,e,f){var _=this
_.d=!0
_.e=null
_.aE$=d
_.aX$=e
_.aF$=f
_.c=_.a=null},
cud:function cud(d){this.a=d},
cug:function cug(d){this.a=d},
cuf:function cuf(d){this.a=d},
cue:function cue(d,e,f){this.a=d
this.b=e
this.c=f},
avX:function avX(){},
aw1:function aw1(){},
awg:function awg(){},
awp:function awp(){},
awE:function awE(){},
evA(){var x=null,w=y.N
return A.j(["evden_eve",A.a("Evden eve",x),"ofis",A.a("Ofis ta\u015f\u0131ma",x),"parca_esya",A.a("Par\xe7a e\u015fya",x),"tek_parca",A.a("Tek par\xe7a ta\u015f\u0131ma",x),"depolama",A.a("Depolama",x)],w,w)},
ew0(){var x=null,w=y.N
return A.j(["evrak",A.a("Evrak",x),"kucuk_paket",A.a("K\xfc\xe7\xfck paket",x),"orta_paket",A.a("Orta paket",x),"buyuk_paket",A.a("B\xfcy\xfck paket",x),"yiyecek",A.a("Yiyecek",x),"diger",A.a("Di\u011fer",x)],w,w)},
etJ(){var x=null,w=y.N
return A.j(["created",A.a("G\xf6nderi olu\u015fturuldu",x),"accepted",A.a("Kargoya verildi",x),"in_transit",A.a("Yolda",x),"at_branch",A.a("\u015eubede",x),"out_for_delivery",A.a("Da\u011f\u0131t\u0131mda",x),"delivered",A.a("Teslim edildi",x),"delivery_failed",A.a("Teslim edilemedi",x),"returned",A.a("\u0130ade",x),"other",A.a("Di\u011fer",x)],w,w)},
eZ8(d){var x,w=d.c
if(w==="issue"){w=A.b([],y.s)
x=d.e
if(x!=null)w.push(x)
return w}if(d.b==="moving"){switch(w){case"agreed":w=D.b6c
break
case"unloaded":w=F.FO
break
default:w=C.k
break}return w}A:{if("at_dropoff"===w||"delivering"===w){w=D.b29
break A}w=C.k
break A}return w},
f5l(d,e,f){var x,w=null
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
break A}x=E.ayD().h(0,f)
if(x==null)x=f
break A}return x},
ia(d){var x=d.U(y.V)
x=x==null?null:x.f
return x==null?C.ari:x}},D,E,O,P,F,Q
J=c[1]
A=c[0]
C=c[2]
G=c[140]
H=c[147]
I=c[148]
K=c[282]
L=c[191]
M=c[245]
N=c[242]
B=a.updateHolder(c[35],B)
D=c[289]
E=c[74]
O=c[290]
P=c[83]
F=c[246]
Q=c[78]
B.Kl.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.d
A:{x=C.a8T===t
if(x){w="tracking.nakliyem"
break A}if(C.JK===t){w="tracking.kuryeNerede"
break A}if(C.JJ===t){w="tracking.kargomNerede"
break A}if(C.JL===t||C.JN===t){w="tracking.isletmeOperasyonu"
break A}if(C.JI===t||C.JM===t){w="tracking.gorevlerim"
break A}w=u}v=A.l(d).e
v===$&&A.d()
w=A.cF(u,C.ab,u,u,u,u,!1,u,A.c(A.k(v,w,u),u,u,u,u,u,u,u,u,u),56,1200)
B:{if(x||C.JK===t){s.toString
x=new B.Ss(s,u)
break B}if(C.JJ===t){x=D.a9T
break B}if(C.JL===t||C.JN===t){x=new B.a19(s,u)
break B}if(C.JI===t||C.JM===t){x=new B.a1v(s,u)
break B}x=u}return new A.c0(w,new A.cW(x,1200,!0,u),u,new A.e("tracking-"+t.c,y.O))}}
B.Kk.prototype={
n(d){var x,w,v,u,t,s,r=null,q=C.h.bX(0,0,4),p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.nakliyeKuryeVeKargo",r),r,r,r,r,r,r,r,r,r)
x=y.O
w=A.l(d).e
w===$&&A.d()
w=A.e9(r,r,new A.e("tab-moving",x),A.k(w,"tracking.nakliyem",r))
v=A.l(d).e
v===$&&A.d()
v=A.e9(r,r,new A.e("tab-courier",x),A.k(v,"tracking.kuryeNerede",r))
u=A.l(d).e
u===$&&A.d()
u=A.e9(r,r,new A.e("tab-cargo",x),A.k(u,"tracking.kargomNerede",r))
t=A.l(d).e
t===$&&A.d()
t=A.e9(r,r,new A.e("tab-business",x),A.k(t,"tracking.isletmeOperasyonu",r))
s=A.l(d).e
s===$&&A.d()
return new H.kk(5,q,new A.c0(A.cF(r,C.ab,r,r,r,new A.iX(A.b([w,v,u,t,A.e9(r,r,new A.e("tab-driver",x),A.k(s,"tracking.gorevlerim",r))],y.p),r,r,r),!1,r,p,56,1200),new A.cW(D.bHm,1200,!0,r),r,D.cuk),r)}}
B.FG.prototype={
n(d){return A.bT(new B.dgS(this),this.c,this.$ti.i("U<u<1>>"))}}
B.aPa.prototype={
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
t.push(A.ay(!1,A.c(A.a("Teslimi onayla",u),u,u,u,u,u,u,u,u,u),C.t,u,u,D.cv1,u,u,u,r,u,u))}r=v.d?u:v.f
t.push(A.cw(!1,A.c(A.a("Hasar bildir",u),u,u,u,u,u,u,u,u,u),u,u,u,D.bYl,u,u,u,r,u,u))
x.push(A.a5(C.x,t,C.y,u,8,8))}return A.aR(new A.G(C.K,A.y(x,C.m,u,C.d,C.e,8,C.f),u),u,u,u,D.c0a,C.B,u)}}
B.Ss.prototype={
B(){return new B.aOF(null,null,null)}}
B.aOF.prototype={
T(){var x,w=this
w.bbR()
if(w.d==null){x=w.c
x.toString
w.d=B.ia(x).au0(w.a.c)}},
Cj(){return this.j(new B.cpo(this))},
n(d){var x,w=this,v=null,u=w.a.c==="courier",t=u&&A.ayl(A.iJ(d),"courier",!1),s=w.d,r=u?A.a("Hen\xfcz kurye talebiniz yok.",v):A.a("Hen\xfcz nakliye talebiniz yok.",v)
if(t){x=A.l(d).e
x===$&&A.d()
x=A.c(A.k(x,"tracking.kuryemHazirlaniyor",v),D.ce0,v,v,v,v,v,v,v,v)}else{x=w.a.c
x=new G.Ij(A.cv(C.aK,new A.e("new-"+x,y.O),A.c(u?A.a("Yeni kurye talebi",v):A.a("Yeni nakliye / ta\u015f\u0131nma talebi",v),v,v,v,v,v,v,v,v,v),new B.cpr(w,d),v),v)}return new B.FG(s,r,new B.cps(w),new A.G(C.al,x,v),v,y.T)}}
B.I0.prototype={
B(){return new B.aoe(new A.c8(null,y.o))}}
B.aoe.prototype={
ga4Z(){var x,w=this.e
if(w===$){x=this.a.d
x=x==null?null:x.f
x=x==null?C.z:new A.ah(x,C.D,C.C)
w=this.e=new A.M(x,$.I())}return w},
ga4Y(){var x,w=this.f
if(w===$){x=this.a.d
x=x==null?null:x.w
x=x==null?C.z:new A.ah(x,C.D,C.C)
w=this.f=new A.M(x,$.I())}return w},
ga1Y(){var x,w=this.r
if(w===$){x=this.a.d
x=x==null?null:x.r
x=x==null?C.z:new A.ah(x,C.D,C.C)
w=this.r=new A.M(x,$.I())}return w},
ga1X(){var x,w=this.w
if(w===$){x=this.a.d
x=x==null?null:x.x
x=x==null?C.z:new A.ah(x,C.D,C.C)
w=this.w=new A.M(x,$.I())}return w},
ga7S(){var x,w=this.x
if(w===$){x=this.a.d
x=x==null?null:x.ay
x=x==null?C.z:new A.ah(x,C.D,C.C)
w=this.x=new A.M(x,$.I())}return w},
ga58(){var x,w=this.y
if(w===$){x=this.a.d
x=x==null?null:x.Q
x=x==null?C.z:new A.ah(x,C.D,C.C)
w=this.y=new A.M(x,$.I())}return w},
ga8n(){var x,w=this.z
if(w===$){x=this.a.d
x=x==null?null:x.at
x=x==null?C.z:new A.ah(x,C.D,C.C)
w=this.z=new A.M(x,$.I())}return w},
grw(){var x,w,v=this,u=v.Q
if(u===$){x=A.K(y.N,y.z)
w=v.a.d
w=w==null?null:w.ax
if(w!=null)x.v(0,w)
v.Q!==$&&A.aC()
v.Q=x
u=x}return u},
gJY(){var x,w=this.as
if(w===$){x=this.a.d
w=this.as=x==null?null:x.as}return w},
aPa(){var x,w,v,u,t,s=this,r=[]
for(x=[s.ga4Z(),s.ga4Y(),s.ga1Y(),s.ga1X(),s.ga7S(),s.ga58(),s.ga8n()],w=x.length,v=0;v<w;++v)r.push(x[v].a.a)
for(x=s.grw(),x=new A.al(x,A.J(x).i("al<1,2>")).gK(0);x.k();){u=x.d
w=u.b
if(w!=null){t=J.ng(w)
t=!t.A(w,"")&&!t.A(w,!1)}else t=!1
if(t)r.push(u.a+"="+A.f(w))}r.push(s.gJY())
x=s.at
r.push(x==null?null:x.a)
x=s.at
r.push(x==null?null:x.b)
return C.c.D(r,"\x00")},
ac(){var x,w,v=this
v.an()
x=v.a.d
v.at=x==null?null:x.y
x=v.grw()
w=v.a.c==="courier"?"package_type":"move_type"
x.bS(w,new B.cNi(v))
w=v.aPa()
v.ch!==$&&A.cp()
v.ch=w},
q(){var x,w,v,u,t=this
for(x=[t.ga4Z(),t.ga4Y(),t.ga1Y(),t.ga1X(),t.ga7S(),t.ga58(),t.ga8n()],w=x.length,v=0;v<w;++v){u=x[v]
u.F$=$.I()
u.E$=0}t.N()},
a83(){var x=0,w=A.q(y.H),v,u=this,t
var $async$a83=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.ef_(),$async$a83)
case 3:t=e
if(u.c==null){x=1
break}u.j(new B.cN0(u,t))
case 1:return A.o(v,w)}})
return A.p($async$a83,w)},
Va(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Va=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(!u.d.gak().ek()){x=1
break}if(u.a.c!=="courier"&&u.gJY()==null){u.j(new B.cMU(u))
x=1
break}u.j(new B.cMV(u))
t=C.b.t(u.ga4Z().a.a)
s=C.b.t(u.ga4Y().a.a)
r=u.at
q=r==null
p=q?null:r.a
r=q?null:r.b
q=C.b.t(u.ga1Y().a.a)
o=C.b.t(u.ga1X().a.a)
n=u.gJY()
n=n==null?null:n.aW().be()
m=C.b.t(u.ga8n().a.a)
l=C.b.t(u.ga7S().a.a)
k=C.b.t(u.ga58().a.a)
if(k.length===0)k=null
j=A.j(["pickup_area",t,"pickup_address",s,"pickup_lat",p,"pickup_lng",r,"dropoff_area",q,"dropoff_address",o,"scheduled_at",n,"time_window",m,"note",l,"contact_phone",k,"details",u.grw()],y.N,y.z)
k=u.c
k.toString
i=B.ia(k)
t=u.a
s=t.d
x=s==null?3:5
break
case 3:x=6
return A.h(i.aUN(t.c,j),$async$Va)
case 6:x=4
break
case 5:x=7
return A.h(i.b2K(s.a,j),$async$Va)
case 7:case 4:h=e
if(u.c==null){x=1
break}u.j(new B.cMW(u))
if(h instanceof A.H){t=u.c
t.toString
A.Y(t,!1).a0(!0)}else u.j(new B.cMX(u,h))
case 1:return A.o(v,w)}})
return A.p($async$Va,w)},
Vb(d,e,f,g,h,i,j){var x=null
return new A.G(C.aD,A.eT(x,!1,d,A.W(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,e,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),x,!1,x,x,x,new A.e(f,y.O),g,x,h,x,!1,x,x,x,x,x,x,C.p,C.q,x,new B.cN_(j,i,e)),x)},
aPb(d,e,f){return this.Vb(d,e,f,null,1,2,!0)},
aPc(d,e,f,g,h){return this.Vb(d,e,f,null,g,h,!0)},
bVK(d,e,f,g){return this.Vb(d,e,f,null,1,2,g)},
bVL(d,e,f,g,h){return this.Vb(d,e,f,g,1,2,h)},
bVM(d,e,f,g,h){return this.Vb(d,e,f,null,g,2,h)},
a7T(d,e){var x=null
return A.cR(C.B,x,new A.e("job-"+d,y.O),new B.cMZ(this,d),x,A.c(e,x,x,x,x,x,x,x,x,x),J.t(this.grw().h(0,d),!0))},
a23(d,e,f){var x,w=null,v=this.grw().h(0,d)
v=v==null?w:J.aj(v)
x=f?C.a6:w
return new A.G(C.aD,A.eT(w,!1,w,A.W(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,v,w,new A.e("job-"+d,y.O),x,w,1,w,!1,new B.cMR(this,d,f),w,w,w,w,w,C.p,C.q,w,w),w)},
Hb(d,e){return this.a23(d,e,!1)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n="\u0130l / il\xe7e",m="A\xe7\u0131k adres",l=p.grw(),k=A.a6(l.h(0,"move_type")),j=p.a
if(j.d!=null)j=A.a("Talebi d\xfczenle",o)
else j=j.c==="courier"?A.a("Kurye talebi",o):A.a("Nakliye / ta\u015f\u0131nma talebi",o)
x=Math.max(16,(A.bc(d,C.b3,y.q).w.a.a-720)/2)
w=y.p
v=A.b([],w)
u=y.I
if(p.a.c==="courier"){l=A.a6(l.h(0,"package_type"))
t=A.l(d).e
t===$&&A.d()
t=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(t,"tracking.paketTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(s=B.ew0(),s=new A.al(s,A.J(s).i("al<1,2>")).gK(0),r=y.r;s.k();){q=s.d
u.push(new A.au(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.E,o,r))}v.push(A.bE(t,l,!0,u,D.bUi,new B.cNc(p),y.N))}else{l=A.l(d).e
l===$&&A.d()
l=A.W(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(l,"tracking.tasimaTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(t=B.evA(),t=new A.al(t,A.J(t).i("al<1,2>")).gK(0),s=y.r;t.k();){q=t.d
u.push(new A.au(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}v.push(A.bE(l,k,!0,u,D.bZ8,new B.cNd(p),y.N))}v.push(C.w)
v.push(A.c(A.a("Al\u0131nacak adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aPb(p.ga4Z(),A.a(n,o),"job-pickup-area"))
v.push(p.aPc(p.ga4Y(),A.a(m,o),"job-pickup-address",2,5))
v.push(new A.aZ(C.E,o,o,A.cB(C.Fb,D.ctY,A.c(p.at==null?A.a("Al\u0131m noktas\u0131 i\xe7in konumumu kullan (iste\u011fe ba\u011fl\u0131)",o):A.a("Al\u0131m konumu eklendi",o),o,o,o,o,o,o,o,o,o),p.gbXk(),o),o))
v.push(A.c(A.a("Teslim edilecek adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aPb(p.ga1Y(),A.a(n,o),"job-dropoff-area"))
v.push(p.aPc(p.ga1X(),A.a(m,o),"job-dropoff-address",2,5))
if(p.a.c==="courier")C.c.v(v,A.b([p.a23("weight_kg",A.a("Yakla\u015f\u0131k a\u011f\u0131rl\u0131k (kg)",o),!0),p.Hb("size",A.a("Boyut (\xf6r. ayakkab\u0131 kutusu)",o))],w))
else{l=A.b([],w)
if(k==="evden_eve"||k==="ofis")l.push(p.Hb("rooms",A.a("Oda say\u0131s\u0131 / yakla\u015f\u0131k e\u015fya miktar\u0131",o)))
if(k==="tek_parca"||k==="parca_esya")l.push(p.Hb("item",A.a("Ta\u015f\u0131nacak e\u015fya",o)))
if(k==="depolama")l.push(p.Hb("storage_duration",A.a("Depolama s\xfcresi",o)))
l.push(p.a23("floor_from",A.a("Al\u0131m kat\u0131",o),!0))
l.push(p.a7T("elevator_from",A.a("Al\u0131m adresinde asans\xf6r var",o)))
l.push(p.a23("floor_to",A.a("Teslim kat\u0131",o),!0))
l.push(p.a7T("elevator_to",A.a("Teslim adresinde asans\xf6r var",o)))
l.push(p.Hb("access",A.a("Bina / ara\xe7 eri\u015fim notu",o)))
l.push(p.a7T("packing",A.a("Paketleme gerekli",o)))
l.push(p.a7T("assembly",A.a("Montaj / demontaj gerekli",o)))
l.push(p.Hb("fragile",A.a("\xd6zel veya hassas e\u015fya",o)))
C.c.v(v,l)}if(p.gJY()==null)l=p.a.c==="courier"?A.a("Al\u0131m zaman\u0131 (iste\u011fe ba\u011fl\u0131)",o):A.a("Ta\u015f\u0131nma tarihi se\xe7in",o)
else l=B.a4c(p.gJY())
v.push(A.aJ(!1,C.B,o,o,!0,o,o,o,!0,o,D.cmu,L.dc,o,o,o,o,new B.cNe(p,d),!1,o,o,o,o,o,o,o,A.c(l,o,o,o,o,o,o,o,o,o),o,o,o))
v.push(p.bVK(p.ga8n(),A.a("Tercih edilen saat aral\u0131\u011f\u0131 (\xf6r. 09:00-12:00)",o),"job-window",!1))
v.push(p.bVL(p.ga58(),A.a("\u0130leti\u015fim telefonu (+90\u2026; i\u015fletme yaln\u0131zca anla\u015fmadan sonra g\xf6r\xfcr)",o),"job-phone",C.dE,!1))
v.push(p.bVM(p.ga7S(),A.a("A\xe7\u0131klama",o),"job-note",3,!1))
l=p.ay
if(l!=null)v.push(new A.G(C.aD,A.c(l,D.c39,o,o,o,o,A.cj(o,o,A.x(d).ax.fy,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o))
l=p.ax?o:p.gbVJ()
v.push(A.ay(!1,A.c(p.a.d==null?A.a("Talebi olu\u015ftur",o):A.a("Kaydet",o),o,o,o,o,o,o,o,o,o),C.t,o,o,D.ch0,o,o,o,l,o,o))
return Q.ejN(o,A.pc(o,A.bu(v,o,o,new A.aA(x,16,x,16),o,o,!1,!1),p.d),new B.cNf(p),o,1/0,!1,j)}}
B.Oj.prototype={
B(){return new B.aod(null,null,null)}}
B.aod.prototype={
T(){this.bch()
if(this.d==null)this.lQ()},
q(){var x=this.f
if(x!=null)x.a_()
x=this.r
if(x!=null)x.a_()
this.bci()},
lQ(){return this.bCM()},
bCM(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$lQ=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
x=3
return A.h(B.ia(q).b2q(u.a.c),$async$lQ)
case 3:t=e
if(u.c==null){x=1
break}r.a=null
q=!1
if(t instanceof A.H){s=t.a
if(s.d==="customer")if(s.b==="courier")q=s.c==="searching"&&s.ch==null
else q=D.bE7.l(0,s.c)}x=q?4:5
break
case 4:q=u.c
q.toString
p=r
x=6
return A.h(B.ia(q).qz(u.a.c),$async$lQ)
case 6:p.a=e
case 5:if(u.c==null){x=1
break}u.j(new B.cMx(r,u,t))
u.bVI()
case 1:return A.o(v,w)}})
return A.p($async$lQ,w)},
bVI(){var x,w,v,u,t=this,s=t.d
A:{if(s instanceof A.H){x=s.a
w=x
break A}w=null
break A}v=t.f
if(v!=null)v.a_()
v=w!=null
if(v){u=w.c
u=!(u==="delivered"||u==="failed"||u==="completed"||u==="cancelled")}else u=!1
if(u)t.f=A.cz(C.k9,t.gV8())
u=!1
if(v)if(w.d==="driver")if(w.p1){w=w.c
w=!(w==="delivered"||w==="failed"||w==="completed"||w==="cancelled")}else w=u
else w=u
else w=u
if(w){if(t.r==null){t.Jf()
t.r=A.vS(C.ao,new B.cMB(t))}}else{w=t.r
if(w!=null)w.a_()
t.r=null}},
Jf(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Jf=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.ef_(),$async$Jf)
case 3:p=e
o=u.c
if(o==null){x=1
break}x=p instanceof A.t1?4:6
break
case 4:t=p.a
s=p.b
r=p.c
x=7
return A.h(B.ia(o).b0n(u.a.c,t,s,r),$async$Jf)
case 7:q=e
if(u.c==null){x=1
break}u.j(new B.cMC(u,q))
x=5
break
case 6:u.j(new B.cMD(u,p))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Jf,w)},
lP(d,e){return this.beB(d,e)},
beB(d,e){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$lP=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:u.j(new B.cLS(u))
x=3
return A.h(d.$0(),$async$lP)
case 3:t=g
if(u.c==null){x=1
break}u.j(new B.cLT(u))
s=u.c
s.toString
if(t instanceof A.H)r=e
else{r=B.FX(t)
if(r==null)r=""}A.ac(s,r)
r=u.r
if(r!=null)r.a_()
u.r=null
x=4
return A.h(u.lQ(),$async$lP)
case 4:case 1:return A.o(v,w)}})
return A.p($async$lP,w)},
ap0(d,e,f){var x,w=null,v=this.c
v.toString
x=A.l(v).e
x===$&&A.d()
return A.h8(v,!1,A.k(x,"tracking.onayla",w),!1,D.c6n,w,w,"",e,!1,500,3,w,f,O.a9o,d)},
ap_(d,e){return this.ap0(d,e,5)},
JZ(d){return this.bp4(d)},
bp4(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n
var $async$JZ=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(u.ap0(A.a("Teslim kodu",null),A.a("Al\u0131c\u0131n\u0131n s\xf6yledi\u011fi 6 haneli kod",null),6),$async$JZ)
case 3:n=f
if(n==null||u.c==null){x=1
break}u.j(new B.cMv(u))
t=u.c
t.toString
x=4
return A.h(B.ia(t).aVA(d.a,n),$async$JZ)
case 4:s=f
if(u.c==null){x=1
break}u.j(new B.cMw(u))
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
if(r)if(q!=null){o=q==null?A.co(q):q
p=o>0}if(p){p=A.a("Kod yanl\u0131\u015f. Kalan deneme: {n}",A.j(["n",o],y.N,y.X))
break A}if(r){p=A.a("\xc7ok fazla yanl\u0131\u015f deneme yap\u0131ld\u0131. 15 dakika sonra yeniden deneyin.",null)
break A}p=B.FX(s)
if(p==null)p=""
break A}A.ac(t,p)
x=5
return A.h(u.lQ(),$async$JZ)
case 5:case 1:return A.o(v,w)}})
return A.p($async$JZ,w)},
UC(d){return this.bT1(d)},
bT1(d){var x=0,w=A.q(y.H),v=this,u,t,s,r
var $async$UC=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.cY(r,null,"share-consent",A.k(s,"tracking.paylasimiBaslat",null),!1,t,u),$async$UC)
case 4:x=f?2:3
break
case 2:x=5
return A.h(v.lP(new B.cME(v,d),A.a("Konum payla\u015f\u0131m\u0131 ba\u015flad\u0131.",null)),$async$UC)
case 5:case 3:return A.o(null,w)}})
return A.p($async$UC,w)},
Gy(d){return this.biG(d)},
biG(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$Gy=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
q=B.ia(q)
t=u.a.d
if(t==null){t=d.ch
t.toString}x=3
return A.h(q.b1w(t),$async$Gy)
case 3:s=f
q=u.c
if(q==null){x=1
break}if(!(s instanceof A.H)){r=B.FX(s)
A.ac(q,r==null?"":r)
x=1
break}q=A.dA(s.a.a)
r.a=q==null?null:q.a
r.b=null
q=u.c
q.toString
x=6
return A.h(A.bI(!0,new B.cM4(r,u,s),q,y.y),$async$Gy)
case 6:x=f===!0&&r.a!=null?4:5
break
case 4:x=7
return A.h(u.lP(new B.cM5(r,u,d),A.a("Atama yap\u0131ld\u0131.",null)),$async$Gy)
case 7:case 5:case 1:return A.o(v,w)}})
return A.p($async$Gy,w)},
n(d){var x,w=null,v=this.d,u=this.a.c,t=A.l(d).e
t===$&&A.d()
t=A.cF(w,C.ab,w,w,w,w,!1,w,A.c(A.k(t,"tracking.isAyrintisi",w),w,w,w,w,w,w,w,w,w),56,1200)
A:{if(v==null){x=C.aL
break A}if(v instanceof A.H){x=this.bVH(d,v.a)
break A}x=B.FX(v)
x=A.bu(A.b([new A.eA(x==null?"":x,C.N,w,w,w)],y.p),w,w,C.K,w,w,!1,!1)
break A}return new A.c0(t,new A.cW(x,1200,!1,w),w,new A.e("job-detail-"+u,y.O))},
bVH(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.x(d),f=a0.d,e=f==="driver"
if(e){x=a0.b==="courier"?D.bc4:D.bdc
x=x.h(0,a0.c)
w=x==null?C.k:x}else w=f==="business"?B.eZ8(a0):C.k
x=a0.c
v=E.ayD().h(0,x)
if(v==null)v=x
u=g.ok
t=y.p
v=A.b([A.c(v,D.bWc,h,h,h,h,u.f,h,h,h)],t)
s=a0.b
r=s==="courier"
if(r)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q)v.push(new A.G(C.bA,A.c(a0.fx?A.a("Paket teslim al\u0131nd\u0131",h):A.a("Paket hen\xfcz teslim al\u0131nmad\u0131",h),D.c3U,h,h,h,h,h,h,h,h),h))
v.push(C.o)
v.push(A.c(a0.f+" \u2192 "+a0.r,h,h,h,h,h,h,h,h,h))
q=a0.w
if(q!=null)v.push(A.c(A.a("Al\u0131m: {pickupAddress}",A.j(["pickupAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.x
if(q!=null)v.push(A.c(A.a("Teslim: {dropoffAddress}",A.j(["dropoffAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
for(q=B.ev9(a0),p=q.length,o=0;o<q.length;q.length===p||(0,A.w)(q),++o)v.push(A.c(q[o],h,h,h,h,h,h,h,h,h))
q=a0.CW
if(q!=null)v.push(A.c(A.a("\u0130\u015fletme: {businessName}",A.j(["businessName",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dx
if(q!=null||a0.db!=null)v.push(A.c(A.a("Ara\xe7: {x}",A.j(["x",new A.d7(A.b([a0.db,q],y.m),y.v).D(0," \xb7 ")],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dy
if(q!=null)v.push(A.c(A.a("Anla\u015f\u0131lan \xfccret: {x}",A.j(["x",B.ecB(q,a0.fr)],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.id
if(q!=null)v.push(A.c(A.a("\u0130ptal gerek\xe7esi: {cancelReason}",A.j(["cancelReason",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.k4
if(q!=null){q=A.c(A.a("Teslim kodu: {x}",A.j(["x",q],y.N,y.X)),h,h,h,h,h,u.w,h,h,h)
v.push(A.aR(A.aJ(!1,h,h,h,!0,h,h,h,!0,h,h,N.Rq,h,h,h,h,h,!1,h,h,h,h,h,A.c(A.a("Bu kodu yaln\u0131zca paketi teslim alacak ki\u015fiye verin. Kurye bu kodu girmeden paketi teslim edilmi\u015f g\xf6steremez.",h),h,h,h,h,h,h,h,h,h),h,q,h,h,h),h,h,h,D.ckO,h,h))}if(!r&&x==="completed")C.c.v(v,A.b([C.G,new B.aPa(a0,i.x,new B.cMi(i,a0),new B.cMj(i,a0),h)],t))
v.push(C.G)
v.push(new B.aED(a0,h))
if(e)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q){q=A.b([C.o],t)
p=a0.p1
if(!p&&!D.bEd.l(0,x)){n=A.l(d).e
n===$&&A.d()
n=A.c(A.k(n,"tracking.konumPaylasiminiBaslat",h),h,h,h,h,h,h,h,h,h)
q.push(A.cv(D.aGv,D.csG,n,i.x?h:new B.cMk(i,a0),h))}if(p){p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.konumPaylasiminiDurdur",h),h,h,h,h,h,h,h,h,h)
q.push(A.bX(D.aHr,D.c4J,p,i.x?h:new B.cMn(i,a0),h))}p=i.w
if(p!=null)q.push(new A.G(C.bA,A.c(p,K.a9m,h,h,h,h,h,h,h,h),h))
C.c.v(v,q)}if(w.length!==0){q=A.b([],t)
for(p=w.length,n=y.O,o=0;o<w.length;w.length===p||(0,A.w)(w),++o){m=w[o]
if(i.x)l=h
else l=r&&m==="delivered"?new B.cMo(i,a0):new B.cMp(i,a0,m)
q.push(A.e_(A.c(B.f5l(s,x,m),h,h,h,h,h,h,h,h,h),new A.e("step-"+m,n),l))}C.c.v(v,A.b([C.w,A.a5(C.x,q,C.y,h,8,8)],t))}v.push(C.w)
s=A.b([],t)
q=f==="business"
if(q&&D.bCm.l(0,x)){p=i.x?h:new B.cMq(i,a0)
s.push(A.cw(!1,A.c(a0.cx?A.a("Atamay\u0131 de\u011fi\u015ftir",h):A.a("S\xfcr\xfcc\xfc / kurye ata",h),h,h,h,h,h,h,h,h,h),h,h,h,D.bXW,h,h,h,p,h,h))}if(e||q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")&&x!=="issue"
else e=!1
if(e){e=i.x?h:new B.cMr(i,a0)
p=A.l(d).e
p===$&&A.d()
s.push(A.cw(!1,A.c(A.k(p,"tracking.sorunGecikmeBildir",h),h,h,h,h,h,h,h,h,h),h,h,h,D.coN,h,h,h,e,h,h))}e=f==="customer"
if(e&&a0.ok){p=i.x?h:new B.cMs(i,a0)
n=A.l(d).e
n===$&&A.d()
s.push(A.cw(!1,A.c(A.k(n,"tracking.talebiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.cro,h,h,h,p,h,h))}if(e&&a0.ch==null&&D.bC1.l(0,x)){e=A.l(d).e
e===$&&A.d()
s.push(A.cw(!1,A.c(A.k(e,"tracking.talebiDuzenle",h),h,h,h,h,h,h,h,h,h),h,h,h,D.c0k,h,h,h,new B.cMt(i,d,a0),h,h))}if(q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else e=!1
if(e){e=i.x?h:new B.cMu(i,a0)
x=A.l(d).e
x===$&&A.d()
s.push(A.cw(!1,A.c(A.k(x,"tracking.isiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.ci2,h,h,h,e,h,h))}v.push(A.a5(C.x,s,C.y,h,8,8))
k=i.e
if(k instanceof A.H){j=k.a
e=A.l(d).e
e===$&&A.d()
t=A.b([C.G,A.c(A.k(e,"tracking.teklifler",h),h,h,h,h,h,u.w,h,h,h)],t)
e=J.b3(j)
if(e.gab(j)){x=A.l(d).e
x===$&&A.d()
t.push(A.c(A.k(x,"tracking.henuzTeklifYok",h),h,h,h,h,h,h,h,h,h))}if(r&&e.a7(j,new B.cMl()))t.push(A.c(A.a("\xdccreti kurye i\u015fletmesi belirler; \xf6demeyi do\u011frudan i\u015fletmeye yapars\u0131n\u0131z. Talebi d\xfczenlerseniz bekleyen teklifler ge\xe7ersiz olur.",h),D.bYo,h,h,h,h,h,h,h,h))
t.push(A.be(j,new B.cMm(i,a0,d),y.t))
C.c.v(v,t)}v.push(C.G)
e=A.l(d).e
e===$&&A.d()
v.push(A.c(A.k(e,"tracking.durumGecmisi",h),h,h,h,h,h,u.w,h,h,h))
for(e=a0.RG,x=A.a3(e).i("cQ<1>"),e=new A.cQ(e,x),e=new A.aD(e,e.gH(0),x.i("aD<ak.E>")),x=x.i("ak.E");e.k();){u=e.d
if(u==null)u=x.a(u)
t=u.d
if(t==null){t=u.b
s=E.ayD().h(0,t)
t=s==null?t:s}t=A.c(t,h,h,h,h,h,h,h,h,h)
s=B.a4c(u.e)
switch(u.c){case"customer":u=A.a("M\xfc\u015fteri",h)
break
case"business":u=A.a("\u0130\u015fletme",h)
break
case"driver":u=A.a("S\xfcr\xfcc\xfc/kurye",h)
break
default:u=A.a("Sistem",h)
break}v.push(A.aJ(!1,C.B,!0,h,!0,h,h,h,!0,h,h,D.aHP,h,h,h,h,h,!1,h,h,h,h,h,A.c(s+" \xb7 "+u,h,h,h,h,h,h,h,h,h),h,t,h,h,h))}return A.bu(v,h,h,C.K,h,h,!1,!1)}}
B.aED.prototype={
n(d){var x,w,v,u,t=null,s=A.x(d),r=this.c,q=r.R8,p=r.c
if(p==="delivered"||p==="failed"||p==="completed"||p==="cancelled")return A.c(A.a("\u0130\u015f kapand\u0131; konum payla\u015f\u0131m\u0131 sona erdi.",t),D.c7L,t,t,t,t,t,t,t,t)
if(q==null||!q.a)return A.c(r.b==="courier"?A.a("Kurye g\xf6revi kabul edip konum payla\u015f\u0131m\u0131n\u0131 ba\u015flatt\u0131\u011f\u0131nda kuryenin size do\u011fru geli\u015fini burada g\xf6receksiniz.",t):A.a("S\xfcr\xfcc\xfc g\xf6reve ba\u015flay\u0131p konum payla\u015f\u0131m\u0131n\u0131 a\xe7t\u0131\u011f\u0131nda arac\u0131n konumunu burada g\xf6receksiniz.",t),D.c35,t,t,t,t,t,t,t,t)
x=q.b
if(x==null)return A.c(A.a("Konum payla\u015f\u0131m\u0131 a\xe7\u0131k; hen\xfcz konum al\u0131nmad\u0131.",t),D.cea,t,t,t,t,t,t,t,t)
p=q.e==="pickup"
w=p?r.y:r.z
r=q.c
v=y.N
u=y.X
r=A.b([new A.aE(t,260,new B.auU(x,w,D.b1J,t),t),C.o,A.c(A.a("Son konum: {x} ({x2})",A.j(["x",B.a4c(r),"x2",B.eSO(r)],v,u)),D.c8w,t,t,t,t,t,t,t,t)],y.p)
if(q.d)r.push(A.c(A.a("Konum g\xfcncel de\u011fil: son g\xfcncellemeden bu yana yeni konum gelmedi.",t),D.ct6,t,t,t,t,A.cj(t,t,s.ax.fy,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
r.push(A.c(p?A.a("Hedef: al\u0131m adresi",t):A.a("Hedef: teslimat adresi",t),t,t,t,t,t,t,t,t,t))
p=q.f
if(p!=null)r.push(A.c(A.a("Kalan ku\u015f u\xe7u\u015fu mesafe: {distanceKm} km",A.j(["distanceKm",p],v,u)),t,t,t,t,t,t,t,t,t))
p=q.r
if(p!=null)r.push(A.c(A.a("Tahmini var\u0131\u015f: yakla\u015f\u0131k {etaMinutes} dk (kesin de\u011fildir)",A.j(["etaMinutes",p],v,u)),D.ciI,t,t,t,t,t,t,t,t))
p=q.w
if(p!=null)r.push(A.c(p,t,t,t,t,t,s.ok.Q,t,t,t))
return A.y(r,C.m,D.cwl,C.d,C.e,0,C.f)}}
B.auU.prototype={
n(d){return A.bT(new B.dHu(this),A.bq(d).abZ(),y.A)}}
B.akI.prototype={
B(){var x=$.I()
return new B.akJ(new A.M(C.z,x),new A.M(C.z,x),null,null,null)}}
B.akJ.prototype={
jz(){this.j(new B.ceX(this))},
T(){var x,w=this
w.bby()
if(w.d==null){x=w.c
x.toString
w.d=B.ia(x).Yb()}if(w.e==null){x=w.c
x.toString
w.e=B.ia(x).aTt()}},
q(){var x=this.r,w=$.I()
x.F$=w
x.E$=0
x=this.w
x.F$=w
x.E$=0
this.bbz()},
a7R(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a7R=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(u.f==null||C.b.t(u.r.a.a).length===0){u.j(new B.ceP(u))
x=1
break}t=u.c
t.toString
t=B.ia(t)
s=u.f
s.toString
x=3
return A.h(t.aRf(s,C.b.t(u.r.a.a),C.b.t(u.w.a.a)),$async$a7R)
case 3:r=e
if(u.c==null){x=1
break}u.j(new B.ceQ(u,r))
case 1:return A.o(v,w)}})
return A.p($async$a7R,w)},
n(d){var x,w=this,v=null,u=A.x(d),t=w.d,s=A.a("\u0130zledi\u011finiz g\xf6nderi yok.",v),r=A.c(A.a("Kargo firmalar\u0131 canl\u0131 ara\xe7 konumu vermez: burada yaln\u0131zca firman\u0131n tarama olaylar\u0131 (son nokta ve zaman) g\xf6sterilir.",v),D.com,v,v,v,v,v,v,v,v),q=A.bT(new B.ceV(w),w.e,y.U),p=A.l(d).e
p===$&&A.d()
p=A.a_(v,C.k,!1,v,!0,C.n,v,A.a0(),w.r,v,v,v,v,v,2,A.W(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.k(p,"tracking.takipNumarasi",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.l,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.cyK,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.r,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)
x=A.l(d).e
x===$&&A.d()
x=A.b([r,C.w,q,C.w,p,C.w,A.a_(v,C.k,!1,v,!0,C.n,v,A.a0(),w.w,v,v,v,v,v,2,A.W(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.k(x,"tracking.adIstegeBagli",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.l,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.cnL,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.r,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)],y.p)
r=w.x
if(r!=null)x.push(A.c(r,D.cj7,v,v,v,v,A.cj(v,v,u.ax.fy,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
x.push(C.o)
r=A.l(d).e
r===$&&A.d()
x.push(A.ay(!1,A.c(A.k(r,"tracking.gonderiyiIzle",v),v,v,v,v,v,v,v,v,v),C.t,v,v,D.cpr,v,v,v,w.gbVG(),v,v))
return new B.FG(t,s,new B.ceW(w),A.aR(new A.G(C.aa,A.y(x,C.m,v,C.d,C.e,0,C.f),v),v,v,v,v,v,v),v,y.R)}}
B.a19.prototype={
B(){return new B.akg(null,null,null)}}
B.akg.prototype={
gxJ(){var x,w=this.f
if(w===$){x=this.a.c
w=this.f="open_"+(x==null?"moving":x)}return w},
T(){var x,w=this
w.bbt()
if(w.d==null){x=w.c
x.toString
w.d=P.mO(x).LN()}},
lQ(){var x,w,v=this,u=v.e
if(u==null)return
x=v.c
x.toString
w=B.ia(x)
switch(v.gxJ()){case"open_moving":x=w.aup(u,"moving")
break
case"open_courier":x=w.aup(u,"courier")
break
case"active":x=B.a42(w.aqD(u,!0),v.a.c)
break
default:x=B.a42(w.aqD(u,!1),v.a.c)
break}v.r=x},
V9(d){return this.bFn(d)},
bFn(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n
var $async$V9=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:p=$.I()
o=new A.M(C.z,p)
n=new A.M(C.z,p)
p=u.c
p.toString
x=3
return A.h(A.bI(!0,new B.cbq(u,o,n,d),p,y.y),$async$V9)
case 3:t=f
p=o.a.a
s=A.rA(A.ap(p,",","."))
if(t!==!0||s==null||u.c==null){x=1
break}p=u.c
p.toString
p=B.ia(p)
r=u.e
r.toString
x=4
return A.h(p.ayV(d.a,r,s,C.b.t(n.a.a)),$async$V9)
case 4:q=f
p=u.c
if(p==null){x=1
break}if(q instanceof A.H)r=A.a("Teklif g\xf6nderildi.",null)
else{r=B.FX(q)
if(r==null)r=""}A.ac(p,r)
u.j(u.gV8())
case 1:return A.o(v,w)}})
return A.p($async$V9,w)},
n(d){return A.bT(new B.cbz(this),this.d,y.x)}}
B.aU_.prototype={
n(d){return A.bT(new B.d1y(),this.c,y.u)}}
B.a1v.prototype={
B(){return new B.aPI(null,null,null)}}
B.aPI.prototype={
T(){var x,w=this
w.bc_()
if(w.e==null){x=w.c
x.toString
w.e=B.a42(B.ia(x).asb(!0),w.a.c)}},
Cj(){return this.j(new B.cud(this))},
n(d){var x,w,v,u=this,t=null,s=u.d,r=u.e,q=s?A.a("Size atanm\u0131\u015f aktif g\xf6rev yok.",t):A.a("Tamamlanm\u0131\u015f g\xf6rev yok.",t),p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.aktifGorevler",t),t,t,t,t,t,t,t,t,t)
x=y.Q
w=A.l(d).e
w===$&&A.d()
v=y.y
return new B.FG(r,q,new B.cuf(u),A.kv(!1,D.clS,new B.cug(u),A.b([new A.de(!0,t,p,x),new A.de(!1,t,A.c(A.k(w,"tracking.gorevGecmisi",t),t,t,t,t,t,t,t,t,t),x)],y.Y),A.bR([u.d],v),!0,v),new A.e("driver-list-"+s,y.O),y.T)}}
B.avX.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fP(x)
if(w!==v.aX$){v.aX$=w
x=v.aE$
if(x!=null)x.a_()
v.aE$=w.gdz().cH(new B.dO9(v))}},
q(){var x=this.aF$
if(x!=null)x.a_()
x=this.aE$
if(x!=null)x.a_()
this.N()}}
B.aw1.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fP(x)
if(w!==v.aX$){v.aX$=w
x=v.aE$
if(x!=null)x.a_()
v.aE$=w.gdz().cH(new B.dOf(v))}},
q(){var x=this.aF$
if(x!=null)x.a_()
x=this.aE$
if(x!=null)x.a_()
this.N()}}
B.awg.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fP(x)
if(w!==v.aX$){v.aX$=w
x=v.aE$
if(x!=null)x.a_()
v.aE$=w.gdz().cH(new B.dOp(v))}},
q(){var x=this.aF$
if(x!=null)x.a_()
x=this.aE$
if(x!=null)x.a_()
this.N()}}
B.awp.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fP(x)
if(w!==v.aX$){v.aX$=w
x=v.aE$
if(x!=null)x.a_()
v.aE$=w.gdz().cH(new B.dOv(v))}},
q(){var x=this.aF$
if(x!=null)x.a_()
x=this.aE$
if(x!=null)x.a_()
this.N()}}
B.awE.prototype={
T(){var x,w,v=this
v.a3()
x=v.c
x.toString
w=A.fP(x)
if(w!==v.aX$){v.aX$=w
x=v.aE$
if(x!=null)x.a_()
v.aE$=w.gdz().cH(new B.dOE(v))}},
q(){var x=this.aF$
if(x!=null)x.a_()
x=this.aE$
if(x!=null)x.a_()
this.N()}}
var z=a.updateTypes(["A<~>()","I0(v)","Oj(v)","~()"])
B.dO9.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bE1.l(0,w)))return
w=this.a
x=w.aF$
if(x!=null)x.a_()
w.aF$=A.cz(C.b9,new B.dO8(w))},
$S:24}
B.dOf.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bCv.l(0,w)))return
w=this.a
x=w.aF$
if(x!=null)x.a_()
w.aF$=A.cz(C.b9,new B.dOe(w))},
$S:24}
B.dOp.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bCj.l(0,w)))return
w=this.a
x=w.aF$
if(x!=null)x.a_()
w.aF$=A.cz(C.b9,new B.dOo(w))},
$S:24}
B.dOv.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bE4.l(0,w)))return
w=this.a
x=w.aF$
if(x!=null)x.a_()
w.aF$=A.cz(C.b9,new B.dOu(w))},
$S:24}
B.dOE.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bBE.l(0,w)))return
w=this.a
x=w.aF$
if(x!=null)x.a_()
w.aF$=A.cz(C.b9,new B.dOD(w))},
$S:24}
B.dO8.prototype={
$0(){var x=this.a
if(x.c!=null)x.j(x.gV8())},
$S:0}
B.dOe.prototype={
$0(){var x=this.a
if(x.c!=null)x.jz()},
$S:0}
B.dOo.prototype={
$0(){var x=this.a
if(x.c!=null)x.Cj()},
$S:0}
B.dOu.prototype={
$0(){var x=this.a
if(x.c!=null)x.Cj()},
$S:0}
B.dOD.prototype={
$0(){var x=this.a
if(x.c!=null)x.lQ()},
$S:0}
B.dTT.prototype={
$1(d){return C.b.S(C.h.p(d),2,"0")},
$S:18}
B.e0r.prototype={
$1(d){var x,w=this.a.h(0,d)
A:{if(w==null||""===w||!1===w){x=null
break A}x=A.f(w)
break A}return x},
$S:67}
B.e0q.prototype={
$3(d,e,f){var x,w=this.a
if(w.$1(e)==null)w=null
else{w=A.f(w.$1(e))
x=J.t(this.b.h(0,f),!0)?A.a("asans\xf6r var",null):A.a("asans\xf6r yok",null)
x=d+": "+w+" \xb7 "+x
w=x}return w},
$S:1995}
B.bSl.prototype={
$1(d){return new B.Kl(this.a,null)},
$S:596}
B.bSj.prototype={
$1(d){return D.bSa},
$S:597}
B.dgS.prototype={
$2(d,e){var x,w,v,u=null,t=e.b,s=A.b([],y.p)
if(!(t instanceof A.aq)){x=this.a.f
if(x!=null)s.push(x)}if(t==null)s.push(C.aL)
else if(t instanceof A.H){w=t.a
x=J.b3(w)
v=this.a
if(x.gab(w))s.push(new A.G(C.K,A.c(v.d,D.cow,u,u,u,u,u,u,u,u),u))
else C.c.v(s,x.ds(w,new B.dgR(v,d),y.l))}else{x=s.length===0?0:12
v=B.FX(t)
if(v==null)v=""
s.push(new A.G(new A.aA(0,x,0,0),new A.eA(v,C.N,u,u,D.ctc),u))}return A.bu(s,u,u,C.K,u,u,!1,!1)},
$S(){return this.a.$ti.i("i6(v,aU<U<u<1>>>)")}}
B.dgR.prototype={
$1(d){return this.a.e.$2(this.b,d)},
$S(){return this.a.$ti.i("r(1)")}}
B.cpo.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ia(w).au0(x.a.c)},
$S:0}
B.cpr.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(A.Y(v.b,!1).aT(A.c5(new B.cpq(u),!1,null,y.y)),$async$$0)
case 2:if(e===!0)u.Cj()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cpq.prototype={
$1(d){return new B.I0(this.a.a.c,null,null)},
$S:z+1}
B.cps.prototype={
$2(d,e){return B.ecn(d,e,null,!1,new B.cpp(this.a,d,e))},
$S:274}
B.cpp.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bmd(v.b,v.c.a,null),$async$$0)
case 2:v.a.Cj()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cNi.prototype={
$0(){return this.a.a.c==="courier"?"kucuk_paket":"evden_eve"},
$S:50}
B.cN0.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.t1){w.at=new A.aD5(x.a,x.b)
w.ay=null}else w.ay=A.a("Konum al\u0131namad\u0131; adresi elle yaz\u0131n (konum zorunlu de\u011fil).",null)},
$S:0}
B.cMU.prototype={
$0(){return this.a.ay=A.a("Ta\u015f\u0131nma tarihi se\xe7in.",null)},
$S:0}
B.cMV.prototype={
$0(){var x=this.a
x.ax=!0
x.ay=null},
$S:0}
B.cMW.prototype={
$0(){return this.a.ax=!1},
$S:0}
B.cMX.prototype={
$0(){return this.a.ay=B.FX(this.b)},
$S:0}
B.cN_.prototype={
$1(d){var x
if(!this.a)x=null
else{x=this.b
x=C.b.t(d==null?"":d).length<x?A.a("{label} zorunludur (en az {minLength} karakter).",A.j(["label",this.c,"minLength",x],y.N,y.X)):null}return x},
$S:37}
B.cMZ.prototype={
$1(d){var x=this.a
return x.j(new B.cMY(x,this.b,d))},
$S:2}
B.cMY.prototype={
$0(){var x=this.c
this.a.grw().m(0,this.b,x)
return x},
$S:0}
B.cMR.prototype={
$1(d){var x=this.a.grw(),w=this.c?A.rA(d):C.b.t(d)
x.m(0,this.b,w)
return w},
$S:3}
B.cNf.prototype={
$0(){var x=this.a,w=x.aPa()
x=x.ch
x===$&&A.d()
return w!==x},
$S:53}
B.cNc.prototype={
$1(d){var x=this.a
return x.j(new B.cN4(x,d))},
$S:4}
B.cN4.prototype={
$0(){var x=this.b
this.a.grw().m(0,"package_type",x)
return x},
$S:0}
B.cNd.prototype={
$1(d){var x=this.a
return x.j(new B.cN3(x,d))},
$S:4}
B.cN3.prototype={
$0(){var x=this.b
this.a.grw().m(0,"move_type",x)
return x},
$S:0}
B.cNe.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=new A.aw(Date.now(),0,!1)
s=t.ao(31536e9)
r=v.a
q=r.gJY()
if(q==null)q=t.ao(864e8)
x=2
return A.h(A.i3(v.b,t,null,q,s),$async$$0)
case 2:u=e
if(u!=null)r.j(new B.cN2(r,u))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cN2.prototype={
$0(){return this.a.as=this.b.ao(324e8)},
$S:0}
B.bmf.prototype={
$1(d){return new B.Oj(this.a,this.b,null)},
$S:z+2}
B.cMx.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a},
$S:0}
B.cMB.prototype={
$1(d){return this.a.Jf()},
$S:86}
B.cMC.prototype={
$0(){var x=this.b
x=x instanceof A.H?A.a("Konum g\xf6nderildi: {x}",A.j(["x",B.a4c(new A.aw(Date.now(),0,!1))],y.N,y.X)):B.FX(x)
return this.a.w=x},
$S:0}
B.cMD.prototype={
$0(){var x,w=this.b
A:{if(w instanceof A.CJ){x=A.a("Konum izni verilmedi; m\xfc\u015fteri konumunuzu G\xd6REMEZ. \u0130zni taray\u0131c\u0131/cihaz ayarlar\u0131ndan verin.",null)
break A}if(w instanceof A.Hd){x=A.a("Bu cihazda konum okunam\u0131yor; m\xfc\u015fteri konumunuzu g\xf6remez.",null)
break A}x=A.a('Konum al\u0131namad\u0131; son g\xf6nderilen konum eskidik\xe7e "g\xfcncel de\u011fil" g\xf6r\xfcn\xfcr.',null)
break A}return this.a.w=x},
$S:0}
B.cLS.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cLT.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cMv.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cMw.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cME.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).ayH(this.b.a)},
$S:14}
B.cM4.prototype={
$1(d){return new A.tQ(new B.cM3(this.a,this.b,this.c),null)},
$S:178}
B.cM3.prototype={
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
for(t=this.c.a,s=t.a,r=s.length,q=y.N,p=y.X,o=y.r,n=0;n<s.length;s.length===r||(0,A.w)(s),++n){m=s[n]
u.push(new A.au(m.a,!0,A.c(A.a("{name} ({activeJobs} aktif i\u015f)",A.j(["name",m.b,"activeJobs",m.c],q,p)),k,k,k,k,k,k,k,k,k),C.E,k,o))}w=A.bE(v,w,!0,u,D.c0e,new B.cM_(x,e),q)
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
for(t=t.b,q=t.length,p=y.d,n=0;n<t.length;t.length===q||(0,A.w)(t),++n){l=t[n]
s.push(new A.au(l.a,!0,A.c(l.c+" \xb7 "+l.b,k,k,k,k,k,k,k,k,k),C.E,k,p))}t=y.p
r=A.y(A.b([w,A.bE(u,v,!0,s,D.bZe,new B.cM0(x,e),r)],t),C.v,k,C.d,C.H,12,C.f)
s=j.c
s.toString
s=A.l(s).e
s===$&&A.d()
s=A.a4(A.c(A.k(s,"tracking.vazgec",k),k,k,k,k,k,k,k,k,k),k,k,k,new B.cM1(d),k,k)
x=x.a==null?k:new B.cM2(d)
j=j.c
j.toString
j=A.l(j).e
j===$&&A.d()
return A.bK(A.b([s,A.ay(!1,A.c(A.k(j,"tracking.ata",k),k,k,k,k,k,k,k,k,k),C.t,k,k,D.crF,k,k,k,x,k,k)],t),r,k,k,!0,i)},
$S:154}
B.cM_.prototype={
$1(d){return this.b.$1(new B.cLZ(this.a,d))},
$S:4}
B.cLZ.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.cM0.prototype={
$1(d){return this.b.$1(new B.cLY(this.a,d))},
$S:4}
B.cLY.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.cM1.prototype={
$0(){A.Y(this.a,!1).a0(!1)
return null},
$S:0}
B.cM2.prototype={
$0(){A.Y(this.a,!1).a0(!0)
return null},
$S:0}
B.cM5.prototype={
$0(){var x,w,v=this.b.c
v.toString
v=B.ia(v)
x=this.a
w=x.a
w.toString
return v.aSn(this.c.a,w,x.b)},
$S:14}
B.cMi.prototype={
$0(){var x=this.a
return x.lP(new B.cMh(x,this.b),A.a("Teslimi onaylad\u0131n\u0131z.",null))},
$S:0}
B.cMh.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).aU4(this.b.a)},
$S:14}
B.cMj.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.h(t.ap_(A.a("Hasar bildir",null),A.a("Hangi e\u015fya, nas\u0131l zarar g\xf6rd\xfc?",null)),$async$$0)
case 3:s=e
if(s==null){x=1
break}x=4
return A.h(t.lP(new B.cMg(t,u.b,s),A.a("Hasar kayd\u0131 i\u015fletmeye iletildi.",null)),$async$$0)
case 4:case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMg.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).KB(this.b.a,this.c)},
$S:14}
B.cMk.prototype={
$0(){return this.a.UC(this.b)},
$S:0}
B.cMn.prototype={
$0(){var x=this.a
return x.lP(new B.cMf(x,this.b),A.a("Konum payla\u015f\u0131m\u0131 durduruldu.",null))},
$S:0}
B.cMf.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).ayK(this.b.a)},
$S:14}
B.cMo.prototype={
$0(){return this.a.JZ(this.b)},
$S:0}
B.cMp.prototype={
$0(){var x=this.a
return x.lP(new B.cMe(x,this.b,this.c),A.a("Durum g\xfcncellendi.",null))},
$S:0}
B.cMe.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).b2t(this.b.a,this.c)},
$S:14}
B.cMq.prototype={
$0(){return this.a.Gy(this.b)},
$S:0}
B.cMr.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.ap_("Sorun bildir",A.a("A\xe7\u0131klama",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cMd(u,v.b,t),"Sorun bildirildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMd.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).b1a(this.b.a,this.c)},
$S:14}
B.cMs.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.ap0("Talebi iptal et",A.a("Neden (iste\u011fe ba\u011fl\u0131)",null),0),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cMc(u,v.b,t),"Talep iptal edildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMc.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).aqN(this.b.a,this.c)},
$S:14}
B.cMt.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=4
return A.h(A.Y(v.b,!1).aT(A.c5(new B.cMb(v.c),!1,null,y.y)),$async$$0)
case 4:x=e===!0?2:3
break
case 2:x=5
return A.h(v.a.lQ(),$async$$0)
case 5:case 3:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMb.prototype={
$1(d){var x=this.a
return new B.I0(x.b,x,null)},
$S:z+1}
B.cMu.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.ap_(A.a("\u0130\u015fi iptal et",null),A.a("Gerek\xe7e (zorunlu)",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lP(new B.cMa(u,v.b,t),A.a("\u0130\u015f iptal edildi.",null)),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cMa.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).aqN(this.b.a,this.c)},
$S:14}
B.cMl.prototype={
$1(d){return d.e==="pending"},
$S:1997}
B.cMm.prototype={
$1(d){var x,w,v=null,u=d.a,t=y.O,s=A.c(d.b+" \xb7 "+B.ecB(d.c,d.d),v,v,v,v,v,v,v,v,v),r=A.b([],y.s),q=d.f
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
w=A.a4(A.c(A.k(w,"tracking.reddet",v),v,v,v,v,v,v,v,v,v),new A.e("offer-reject-"+u,t),v,v,new B.cM8(q,d),v,v)
x=A.l(x).e
x===$&&A.d()
q=A.a5(C.x,A.b([w,A.e_(A.c(A.k(x,"tracking.kabulEt",v),v,v,v,v,v,v,v,v,v),new A.e("offer-accept-"+u,t),new B.cM9(q,d))],y.p),C.y,v,0,4)}else q=v
return A.aR(A.aJ(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,r,v,s,v,q,v),v,v,v,new A.e("offer-"+u,t),v,v)},
$S:1998}
B.cM8.prototype={
$0(){var x=this.a
return x.lP(new B.cM7(x,this.b),"Teklif reddedildi.")},
$S:0}
B.cM7.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).avl(this.b.a,!1)},
$S:14}
B.cM9.prototype={
$0(){var x=this.a
return x.lP(new B.cM6(x,this.b),"Teklif kabul edildi.")},
$S:0}
B.cM6.prototype={
$0(){var x=this.a.c
x.toString
return B.ia(x).avl(this.b.a,!0)},
$S:14}
B.dHu.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
A:{if(o instanceof A.H){x=o.a
w=x
break A}w=p
break A}if(w==null){w=A.x(d).ax
v=w.p3
w=v==null?w.k2:v
v=this.a.c
return A.bD(C.ai,A.c(A.a("S\xfcr\xfcc\xfc konumu: {x}, {x2}",A.j(["x",C.i.ai(v.a,5),"x2",C.i.ai(v.b,5)],y.N,y.X)),p,p,p,p,p,p,p,p,p),C.t,w,p,p,p,p,D.cjS,p,p,p,p,p)}v=A.x(d)
u=this.a
t=u.c
s=t.a
t=t.b
r=A.b([new A.i7("driver",A.a("S\xfcr\xfcc\xfc / kurye",p),s,t,!1,p,p,C.k,C.k)],y.e)
q=u.d
if(q!=null)r.push(new A.i7("target",A.a("Hedef adres",p),q.a,q.b,!1,p,p,C.k,C.k))
C.c.v(r,u.e)
return new A.PP(w,r,v.ax.a===C.aU,"driver",p,new A.Ia(s,t),p,D.c3Q)},
$S:365}
B.ceX.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ia(w).Yb()},
$S:0}
B.ceP.prototype={
$0(){return this.a.x=A.a("Firma ve takip numaras\u0131 zorunludur.",null)},
$S:0}
B.ceQ.prototype={
$0(){var x=this.a,w=this.b,v=w instanceof A.H
x.x=v?null:B.FX(w)
if(v){x.r.bH(C.aG)
x.w.bH(C.aG)
w=x.c
w.toString
x.d=B.ia(w).Yb()}},
$S:0}
B.ceV.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b
A:{if(k instanceof A.H){x=k.a
w=x
break A}w=D.b0O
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
s.push(new A.au(n,!0,A.c(m?o:A.a("{name} (ba\u011flant\u0131 yok)",A.j(["name",o],q,p)),l,l,l,l,l,l,l,l,l),C.E,l,r))}return A.bE(t,u,!0,s,D.bZb,new B.ceU(v),q)},
$S:1999}
B.ceU.prototype={
$1(d){var x=this.a
return x.j(new B.ceS(x,d))},
$S:4}
B.ceS.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.ceW.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.a,l=y.O,k=e.e
k=A.c((k==null?e.b:k)+" \xb7 "+e.c,n,n,n,n,n,n,n,n,n)
x=A.b([],y.s)
w=e.f
if(w!=null){v=B.etJ().h(0,w)
x.push(v==null?w:v)}else x.push(A.a("Hen\xfcz olay yok",n))
w=e.r
if(w!=null)x.push(A.a("Son olay: {x}",A.j(["x",B.a4c(w)],y.N,y.X)))
if(!e.d)x.push(A.a("Firma API ba\u011flant\u0131s\u0131 yap\u0131land\u0131r\u0131lmad\u0131; durum otomatik g\xfcncellenmez",n))
w=e.x
if(w!=null)x.push(A.a("Son sorgu hatas\u0131: {lastError}",A.j(["lastError",w],y.N,y.X)))
x=A.c(C.c.D(x," \xb7 "),n,n,n,n,n,n,n,n,n)
w=A.b([],y.p)
for(v=e.y,u=v.length,t=y.m,s=y.v,r=0;r<v.length;v.length===u||(0,A.w)(v),++r){q=v[r]
p=q.a
o=B.etJ().h(0,p)
p=A.c(o==null?p:o,n,n,n,n,n,n,n,n,n)
w.push(A.aJ(!1,n,!0,n,!0,n,n,n,!0,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,A.c(new A.d7(A.b([q.c,B.a4c(q.d)],t),s).D(0," \xb7 "),n,n,n,n,n,n,n,n,n),n,p,n,n,n))}v=A.l(d).e
v===$&&A.d()
w.push(A.a4(A.c(A.k(v,"tracking.izlemeyiBirak",n),n,n,n,n,n,n,n,n,n),new A.e("cargo-remove-"+m,l),n,n,new B.ceT(this.a,d,e),n,n))
return A.aR(A.hN(w,n,n,n,!1,n,n,!1,n,n,x,n,k),n,n,n,new A.e("cargo-"+m,l),n,n)},
$S:2000}
B.ceT.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.ia(s).b0R(u.c.a),$async$$0)
case 3:r=e
q=u.a
if(q.c==null){x=1
break}t=B.FX(r)
if(t!=null){s=q.c
s.toString
A.ac(s,t)
x=1
break}q.j(new B.ceR(q,s))
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.ceR.prototype={
$0(){this.a.d=B.ia(this.b).Yb()},
$S:0}
B.cbq.prototype={
$1(d){var x,w,v,u=this,t=null,s=u.a,r=s.c
r.toString
r=A.l(r).e
r===$&&A.d()
r=A.c(A.k(r,"tracking.teklifVer",t),t,t,t,t,t,t,t,t,t)
x=s.c
x.toString
x=A.l(x).e
x===$&&A.d()
x=A.a_(t,C.k,!1,t,!0,C.n,t,A.a0(),u.b,t,t,t,t,t,2,A.W(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.k(x,"tracking.tutarTry",t),t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.l,!0,t,t,!0,t,!1,t,C.u,t,t,t,M.JW,t,C.b8,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.r,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)
if(u.d.b==="courier")w=A.a("Ko\u015fullar (iste\u011fe ba\u011fl\u0131)",t)
else{w=s.c
w.toString
w=A.l(w).e
w===$&&A.d()
w=A.k(w,"tracking.kosullarPaketlemeMontaj",t)}v=y.p
w=A.y(A.b([x,A.a_(t,C.k,!1,t,!0,C.n,t,A.a0(),u.c,t,t,t,t,t,2,A.W(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,w,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.l,!0,t,t,!0,t,!1,t,C.u,t,t,t,D.cyL,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.r,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)],v),C.v,t,C.d,C.H,12,C.f)
x=s.c
x.toString
x=A.l(x).e
x===$&&A.d()
x=A.a4(A.c(A.k(x,"tracking.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.cbo(d),t,t)
s=s.c
s.toString
s=A.l(s).e
s===$&&A.d()
return A.bK(A.b([x,A.ay(!1,A.c(A.k(s,"tracking.gonder",t),t,t,t,t,t,t,t,t,t),C.t,t,t,F.a9B,t,t,t,new B.cbp(d),t,t)],v),w,t,t,!0,r)},
$S:41}
B.cbo.prototype={
$0(){A.Y(this.a,!1).a0(!1)
return null},
$S:0}
B.cbp.prototype={
$0(){A.Y(this.a,!1).a0(!0)
return null},
$S:0}
B.cbz.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.b
A:{if(m instanceof A.H){x=J.eF(m.a,new B.cbv())
x=A.a1(x,x.$ti.i("ae.E"))
break A}x=D.b0M
break A}if(m==null)return C.aL
if(x.length===0)return new A.G(C.K,A.c(A.a('Lojistik yetkisi olan bir i\u015fletmeniz yok. \u0130\u015fletme sahibi ya da "Lojistik i\u015flemleri" yetkili \xe7al\u0131\u015fan bu b\xf6l\xfcm\xfc kullan\u0131r.',n),D.c1O,n,n,n,n,n,n,n,n),n)
w=this.a
if(w.e==null){w.e=C.c.gW(x).a
w.lQ()}v=w.e
u=A.l(d).e
u===$&&A.d()
u=A.W(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.k(u,"tracking.isletme",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
t=A.b([],y.I)
for(s=x.length,r=y.r,q=0;q<x.length;x.length===s||(0,A.w)(x),++q){p=x[q]
t.push(new A.au(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.E,n,r))}x=y.N
t=A.bE(u,v,!0,t,D.cu5,new B.cbw(w),x)
v=A.b([],y.i)
if(w.a.c!=="courier"){u=A.l(d).e
u===$&&A.d()
v.push(new A.de("open_moving",n,A.c(A.k(u,"tracking.nakliyeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}if(w.a.c!=="moving"&&!A.ayl(A.iJ(d),"courier",!1)){u=A.l(d).e
u===$&&A.d()
v.push(new A.de("open_courier",n,A.c(A.k(u,"tracking.kuryeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}u=A.l(d).e
u===$&&A.d()
s=y.n
v.push(new A.de("active",n,A.c(A.k(u,"tracking.aktifIsler",n),n,n,n,n,n,n,n,n,n),s))
u=A.l(d).e
u===$&&A.d()
v.push(new A.de("history",n,A.c(A.k(u,"tracking.gecmis",n),n,n,n,n,n,n,n,n,n),s))
x=A.kv(!1,D.cxC,new B.cbx(w),v,A.bR([w.gxJ()],x),!0,x)
v=w.gxJ()
s=w.e
u=w.r
switch(w.gxJ()){case"active":r=A.a("Aktif i\u015f yok.",n)
break
case"history":r=A.a("Ge\xe7mi\u015f i\u015f yok.",n)
break
default:r=A.a("A\xe7\u0131k talep yok.",n)
break}o=w.gxJ()==="active"?new B.aU_(w.r,n):n
return A.y(A.b([new A.G(D.ay1,t,n),new A.G(C.aa,x,n),A.at(new B.FG(u,r,new B.cby(w),o,new A.e("business-list-"+v+"-"+A.f(s),y.O),y.T),1)],y.p),C.v,n,C.d,C.e,0,C.f)},
$S:2001}
B.cbv.prototype={
$1(d){return d.a!=null},
$S:2002}
B.cbw.prototype={
$1(d){var x=this.a
return x.j(new B.cbu(x,d))},
$S:4}
B.cbu.prototype={
$0(){var x=this.a
x.e=this.b
x.lQ()},
$S:0}
B.cbx.prototype={
$1(d){var x=this.a
return x.j(new B.cbt(x,d))},
$S:74}
B.cbt.prototype={
$0(){var x=this.a,w=this.b
x.f=w.gW(w)
x.lQ()},
$S:0}
B.cby.prototype={
$2(d,e){var x,w=null,v=this.a,u=C.b.aj(v.gxJ(),"open"),t=v.gxJ()
A:{if("open_moving"===t||"open_courier"===t){x=e.p2
x=A.a4(A.c(x==null?A.a("Teklif ver",w):A.a("Teklifi g\xfcncelle ({x})",A.j(["x",B.ecB(x,e.fr)],y.N,y.X)),w,w,w,w,w,w,w,w,w),new A.e("offer-"+e.a,y.O),w,w,new B.cbr(v,e),w,w)
break A}x=w
break A}return B.ecn(d,e,x,u,new B.cbs(v,d,e))},
$S:274}
B.cbs.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
if(C.b.aj(t.gxJ(),"open")){x=1
break}x=3
return A.h(B.bmd(u.b,u.c.a,t.e),$async$$0)
case 3:if(t.c!=null)t.j(t.gV8())
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cbr.prototype={
$0(){return this.a.V9(this.b)},
$S:0}
B.d1y.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b
A:{if(j instanceof A.H){x=j.a
w=x
break A}w=D.b0N
break A}v=A.b([],y.w)
for(u=J.d_(w),t=u.gK(w);t.k();){s=t.gu()
r=s.R8
if((r==null?k:r.b)!=null)v.push(s)}q=new A.a7(v,new B.d1w(),y.Z).gH(0)
p=u.dw(w,new B.d1x()).gH(0)
w=A.b([A.c(A.a("Aktif i\u015f: {length} \xb7 Canl\u0131 konum: {length2} \xb7 G\xfcncel olmayan konum: {stale} \xb7 Sorun bildirilen: {issues}",A.j(["length",u.gH(w),"length2",v.length,"stale",q,"issues",p],y.N,y.X)),k,k,k,k,k,k,k,k,k)],y.p)
if(v.length!==0){u=C.c.gW(v).R8.b
u.toString
t=A.b([],y.e)
for(v=A.cy(v,1,k,y._),s=v.$ti,v=new A.aD(v,v.gH(0),s.i("aD<ak.E>")),s=s.i("ak.E");v.k();){r=v.d
if(r==null)r=s.a(r)
o=r.a
n=r.cy
if(n==null)n=A.a("S\xfcr\xfcc\xfc",k)
m=r.c
l=E.ayD().h(0,m)
m=l==null?m:l
r=r.R8.b
t.push(new A.i7(o,n+" \xb7 "+m,r.a,r.b,!1,k,k,C.k,C.k))}w.push(new A.aE(k,240,new B.auU(u,k,t,k),k))}w.push(C.o)
return A.y(w,C.m,D.bWt,C.d,C.e,0,C.f)},
$S:2003}
B.d1w.prototype={
$1(d){return d.R8.d},
$S:384}
B.d1x.prototype={
$1(d){return d.c==="issue"},
$S:384}
B.cud.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.e=B.a42(B.ia(w).asb(x.d),x.a.c)},
$S:0}
B.cug.prototype={
$1(d){var x=this.a
x.d=d.gW(d)
x.Cj()},
$S:216}
B.cuf.prototype={
$2(d,e){return B.ecn(d,e,null,!1,new B.cue(this.a,d,e))},
$S:274}
B.cue.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bmd(v.b,v.c.a,null),$async$$0)
case 2:v.a.Cj()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1};(function aliases(){var x=B.avX.prototype
x.bbt=x.T
x=B.aw1.prototype
x.bby=x.T
x.bbz=x.q
x=B.awg.prototype
x.bbR=x.T
x=B.awp.prototype
x.bc_=x.T
x=B.awE.prototype
x.bch=x.T
x.bci=x.q})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.aoe.prototype,"gbXk","a83",0)
x(w,"gbVJ","Va",0)
x(B.aod.prototype,"gV8","lQ",0)
x(B.akJ.prototype,"gbVG","a7R",0)
x(B.akg.prototype,"gV8","lQ",3)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.cT,[B.dO9,B.dOf,B.dOp,B.dOv,B.dOE,B.dTT,B.e0r,B.e0q,B.bSl,B.bSj,B.dgR,B.cpq,B.cN_,B.cMZ,B.cMR,B.cNc,B.cNd,B.bmf,B.cMB,B.cM4,B.cM_,B.cM0,B.cMb,B.cMl,B.cMm,B.ceU,B.cbq,B.cbv,B.cbw,B.cbx,B.d1w,B.d1x,B.cug])
w(A.db,[B.dO8,B.dOe,B.dOo,B.dOu,B.dOD,B.cpo,B.cpr,B.cpp,B.cNi,B.cN0,B.cMU,B.cMV,B.cMW,B.cMX,B.cMY,B.cNf,B.cN4,B.cN3,B.cNe,B.cN2,B.cMx,B.cMC,B.cMD,B.cLS,B.cLT,B.cMv,B.cMw,B.cME,B.cLZ,B.cLY,B.cM1,B.cM2,B.cM5,B.cMi,B.cMh,B.cMj,B.cMg,B.cMk,B.cMn,B.cMf,B.cMo,B.cMp,B.cMe,B.cMq,B.cMr,B.cMd,B.cMs,B.cMc,B.cMt,B.cMu,B.cMa,B.cM8,B.cM7,B.cM9,B.cM6,B.ceX,B.ceP,B.ceQ,B.ceS,B.ceT,B.ceR,B.cbo,B.cbp,B.cbu,B.cbt,B.cbs,B.cbr,B.cud,B.cue])
w(A.O,[B.Kl,B.Kk,B.FG,B.aPa,B.aED,B.auU,B.aU_])
w(A.e5,[B.dgS,B.cps,B.cM3,B.dHu,B.ceV,B.ceW,B.cbz,B.cby,B.d1y,B.cuf])
w(A.C,[B.Ss,B.I0,B.Oj,B.akI,B.a19,B.a1v])
w(A.E,[B.awg,B.aoe,B.awE,B.aw1,B.avX,B.awp])
v(B.aOF,B.awg)
v(B.aod,B.awE)
v(B.akJ,B.aw1)
v(B.akg,B.avX)
v(B.aPI,B.awp)
x(B.avX,A.fj)
x(B.aw1,A.fj)
x(B.awg,A.fj)
x(B.awp,A.fj)
x(B.awE,A.fj)})()
A.cN(b.typeUniverse,JSON.parse('{"Ss":{"C":[],"r":[]},"I0":{"C":[],"r":[]},"Oj":{"C":[],"r":[]},"akI":{"C":[],"r":[]},"a19":{"C":[],"r":[]},"a1v":{"C":[],"r":[]},"Kl":{"O":[],"r":[]},"Kk":{"O":[],"r":[]},"FG":{"O":[],"r":[]},"aPa":{"O":[],"r":[]},"aOF":{"E":["Ss"]},"aoe":{"E":["I0"]},"aod":{"E":["Oj"]},"aED":{"O":[],"r":[]},"auU":{"O":[],"r":[]},"akJ":{"E":["akI"]},"akg":{"E":["a19"]},"aU_":{"O":[],"r":[]},"aPI":{"E":["a1v"]}}'))
var y=(function rtii(){var x=A.S
return{n:x("de<i>"),Q:x("de<D>"),P:x("aF<i,u<i>>"),M:x("b2<i>"),r:x("au<i>"),d:x("au<i?>"),i:x("z<de<i>>"),Y:x("z<de<D>>"),I:x("z<au<i>>"),b:x("z<au<i?>>"),e:x("z<i7>"),s:x("z<i>"),w:x("z<kB>"),p:x("z<r>"),m:x("z<i?>"),o:x("c8<x2>"),q:x("hn"),W:x("H<u<kB>>"),U:x("U<u<wH>>"),x:x("U<u<mN>>"),u:x("U<u<kB>>"),A:x("U<oj?>"),N:x("i"),_:x("kB"),t:x("vT"),V:x("ai5"),O:x("e<i>"),Z:x("a7<kB>"),v:x("d7<i>"),l:x("r"),R:x("FG<z7>"),T:x("FG<kB>"),y:x("D"),z:x("@"),X:x("R?"),B:x("i?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ay1=new A.aA(12,12,12,0)
D.azh=new A.aA(8,0,8,8)
D.aFw=new A.V(983401,"MaterialIcons",!1)
D.aGv=new A.aH(D.aFw,null,null,null,null)
D.aDv=new A.V(61842,"MaterialIcons",!1)
D.aHr=new A.aH(D.aDv,null,null,null,null)
D.aHP=new A.aH(C.m1,18,null,null,null)
D.b0O=x([],A.S("z<wH>"))
D.b0M=x([],A.S("z<mN>"))
D.b1J=x([],y.e)
D.b0N=x([],y.w)
D.b29=x(["failed"],y.s)
D.b6c=x(["planning"],y.s)
D.bjd={assigned:0,accepted:1,en_route_pickup:2,near_pickup:3,at_pickup:4,picked_up:5,en_route_dropoff:6,at_dropoff:7,delivering:8}
D.aZC=x(["accepted","searching"],y.s)
D.Ud=x(["en_route_pickup"],y.s)
D.FM=x(["at_pickup"],y.s)
D.b1N=x(["en_route_dropoff"],y.s)
D.TI=x(["at_dropoff"],y.s)
D.b_V=x(["delivering","delivered","failed"],y.s)
D.b_U=x(["delivered","failed"],y.s)
D.bc4=new A.aF(D.bjd,[D.aZC,D.Ud,D.FM,D.FM,F.Uu,D.b1N,D.TI,D.b_V,D.b_U],y.P)
D.bj9={assigned:0,driver_started:1,en_route_pickup:2,at_pickup:3,loading:4,loaded:5,in_transit:6,at_dropoff:7,unloading:8,unloaded:9}
D.b04=x(["driver_started","planning"],y.s)
D.b4I=x(["loaded"],y.s)
D.b3h=x(["in_transit"],y.s)
D.b8d=x(["unloading"],y.s)
D.b8c=x(["unloaded"],y.s)
D.bdc=new A.aF(D.bj9,[D.b04,D.Ud,D.FM,F.Ul,D.b4I,D.b3h,D.TI,D.b8d,D.b8c,F.FO],y.P)
D.byV=new A.dI("/nakliye-kurye",null)
D.bi1={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2,tracking_events:3}
D.bBE=new A.b2(D.bi1,4,y.M)
D.bh_={awaiting_offers:0,offered:1,customer_reviewing:2,searching:3}
D.bC1=new A.b2(D.bh_,4,y.M)
D.bjT={tracking_jobs:0,tracking_job_offers:1}
D.bCj=new A.b2(D.bjT,2,y.M)
D.big={searching:0,assigned:1,agreed:2,planning:3}
D.bCm=new A.b2(D.big,4,y.M)
D.biM={cargo_shipments:0}
D.bCv=new A.b2(D.biM,1,y.M)
D.bgG={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2}
D.bE1=new A.b2(D.bgG,3,y.M)
D.bl1={tracking_jobs:0}
D.bE4=new A.b2(D.bl1,1,y.M)
D.bhH={offered:0,customer_reviewing:1,agreed:2}
D.bE7=new A.b2(D.bhH,3,y.M)
D.bis={assigned:0}
D.bEd=new A.b2(D.bis,1,y.M)
D.cAn=new B.Ss("moving",null)
D.cAm=new B.Ss("courier",null)
D.a9T=new B.akI(null)
D.cA4=new B.a19(null,null)
D.cAv=new B.a1v(null,null)
D.b2s=x([D.cAn,D.cAm,D.a9T,D.cA4,D.cAv],y.p)
D.bHm=new I.xZ(null,D.b2s,null)
D.bSa=new B.Kk(null)
D.bUi=new A.e("job-package-type",y.O)
D.bWc=new A.e("job-status",y.O)
D.bWt=new A.e("ops-summary",y.O)
D.bXW=new A.e("job-assign",y.O)
D.bYl=new A.e("delivery-damage",y.O)
D.bYo=new A.e("courier-offer-note",y.O)
D.bZ8=new A.e("job-move-type",y.O)
D.bZb=new A.e("cargo-carrier",y.O)
D.bZe=new A.e("assign-vehicle",y.O)
D.c0a=new A.e("delivery-result",y.O)
D.c0e=new A.e("assign-driver",y.O)
D.c0k=new A.e("job-edit",y.O)
D.c1O=new A.e("business-none",y.O)
D.c35=new A.e("live-not-sharing",y.O)
D.c39=new A.e("job-form-error",y.O)
D.c3Q=new A.e("tracking-map",y.O)
D.c3U=new A.e("package-state",y.O)
D.c4J=new A.e("share-stop",y.O)
D.c6n=new A.e("ask-field",y.O)
D.c7L=new A.e("live-ended",y.O)
D.c8w=new A.e("live-last",y.O)
D.ce0=new A.e("courier-preparing",y.O)
D.cea=new A.e("live-waiting",y.O)
D.ch0=new A.e("job-submit",y.O)
D.ci2=new A.e("job-business-cancel",y.O)
D.ciI=new A.e("live-eta",y.O)
D.cj7=new A.e("cargo-error",y.O)
D.cjS=new A.e("tracking-map-text",y.O)
D.ckO=new A.e("delivery-code",y.O)
D.clS=new A.e("driver-view",y.O)
D.cmu=new A.e("job-date",y.O)
D.cnL=new A.e("cargo-label",y.O)
D.com=new A.e("cargo-no-gps",y.O)
D.cow=new A.e("tracking-empty",y.O)
D.coN=new A.e("job-issue",y.O)
D.cpr=new A.e("cargo-add",y.O)
D.cro=new A.e("job-cancel",y.O)
D.crF=new A.e("assign-ok",y.O)
D.csG=new A.e("share-start",y.O)
D.ct6=new A.e("live-stale",y.O)
D.ctc=new A.e("tracking-error",y.O)
D.ctY=new A.e("job-use-location",y.O)
D.cu5=new A.e("business-pick",y.O)
D.cuk=new A.e("tracking-hub",y.O)
D.cv1=new A.e("delivery-confirm",y.O)
D.cwl=new A.e("live-panel",y.O)
D.cxC=new A.e("business-view",y.O)
D.cyK=new A.e("cargo-no",y.O)
D.cyL=new A.e("offer-note",y.O)})()};
(a=>{a["N4crMQKWUASB8dQ6D9o1Dbm4+6o="]=a.current})($__dart_deferred_initializers__);