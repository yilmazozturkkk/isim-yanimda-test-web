((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,I,K,L,M,N,B={
a4J(d){var x
if(d==null)return"\u2014"
x=new B.dXE()
return A.f(x.$1(A.ah(d)))+"."+A.f(x.$1(A.ac(d)))+"."+A.ae(d)+" "+A.f(x.$1(A.bY(d)))+":"+A.f(x.$1(A.cx(d)))},
eX8(d){var x
if(d==null)return""
x=C.h.aF(new A.ax(Date.now(),0,!1).c_(d).a,1e6)
if(x<60)return A.a("{s} sn \xf6nce",A.i(["s",x],y.N,y.X))
if(x<3600)return A.a("{x} dk \xf6nce",A.i(["x",C.h.aF(x,60)],y.N,y.X))
return A.a("{x} sa \xf6nce",A.i(["x",C.h.aF(x,3600)],y.N,y.X))},
egx(d,e){var x
if(d==null)x="\u2014"
else if(e!=="TRY")x=C.i.ai(d,2)+" "+e
else if(d===C.i.dL(d))x=A.hH(d)
else{x=C.i.ai(d,2)
x=A.at(x,".",",")+" \u20ba"}return x},
ezf(d){var x,w,v=null,u="weight_kg",t=d.ax,s=new B.e4h(t),r=new B.e4g(s,t),q=y.s,p=A.b([],q)
if(d.b==="courier"){x=B.eA6().h(0,t.h(0,"package_type"))
if(x!=null)p.push(x)}else{x=B.ezH().h(0,t.h(0,"move_type"))
if(x!=null)p.push(x)}x=d.as
w=d.at
if(x!=null){q=A.b([B.a4J(x)],q)
if(w!=null)q.push(w)
p.push(C.b.D(q," \xb7 "))}else if(w!=null)p.push(w)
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
Ga(d){var x,w
A:{if(d instanceof A.V){x=d.a
w=x
break A}if(d instanceof A.aW){w=A.a("Bu i\u015flem i\xe7in giri\u015f yap\u0131n.",null)
break A}if(d instanceof A.ar){w=A.a("Bu b\xf6l\xfcm hen\xfcz etkin de\u011fil. A\xe7\u0131ld\u0131\u011f\u0131nda kay\u0131tlar\u0131n\u0131z burada g\xf6r\xfcnecek.",null)
break A}w=null
break A}return w},
eSY(d){return new B.KE(d,null)},
eSZ(d,e){return A.Y(d,!1).aQ(A.c0(new B.bTU(e),!1,new A.dK("/nakliye-kurye/"+e.c,null),y.H))},
eSW(){return new B.KD(null)},
eSX(d){return A.Y(d,!1).aQ(A.c0(new B.bTS(),!1,D.bAt,y.H))},
a4z(d,e){var x=0,w=A.q(y.u),v,u,t,s,r,q
var $async$a4z=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:x=3
return A.h(d,$async$a4z)
case 3:q=g
A:{if(q instanceof A.F){u=q.a
t=e!=null}else{u=null
t=!1}if(t){t=A.b([],y.w)
for(s=J.M(u);s.k();){r=s.gu()
if(r.b===e)t.push(r)}t=new A.F(t,y.W)
break A}t=q
break A}v=t
x=1
break
case 1:return A.o(v,w)}})
return A.p($async$a4z,w)},
egi(d,e,f,g,h){var x,w=null,v=A.x(d),u=e.a,t=y.O,s=e.b==="courier",r=A.aK(s?C.x1:C.rl,w,w,w,w),q=A.c(e.f+" \u2192 "+e.r,w,w,w,w,w,w,w,w,w),p=e.c,o=E.azu().h(0,p)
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
o=A.c(C.b.D(o," \xb7 "),w,w,w,w,w,s.Q,w,w,w)
p=f==null
r=A.b([A.aG(!1,w,w,w,!0,w,w,w,!0,w,w,r,w,w,w,w,h,!1,w,w,w,w,w,o,w,q,w,p?C.c0:w,w)],y.p)
if(g)r.push(new A.H(C.Px,A.c(C.b.D(B.ezf(e),"\n"),new A.e("job-facts-"+u,t),w,w,w,w,s.z,w,w,w),w))
if(!p)r.push(new A.aZ(C.dQ,w,w,new A.H(D.aAr,f,w),w))
return A.aR(A.y(r,C.z,w,C.d,C.e,0,C.f),w,w,w,new A.e("job-"+u,t),C.aG,w)},
bns(d,e,f){var x=y.H
return A.uu(d,A.c0(new B.bnu(e,f),!1,null,x),x)},
dRD:function dRD(d){this.a=d},
dRJ:function dRJ(d){this.a=d},
dRT:function dRT(d){this.a=d},
dRZ:function dRZ(d){this.a=d},
dS7:function dS7(d){this.a=d},
dRC:function dRC(d){this.a=d},
dRI:function dRI(d){this.a=d},
dRS:function dRS(d){this.a=d},
dRY:function dRY(d){this.a=d},
dS6:function dS6(d){this.a=d},
dXE:function dXE(){},
e4h:function e4h(d){this.a=d},
e4g:function e4g(d,e){this.a=d
this.b=e},
KE:function KE(d,e){this.c=d
this.a=e},
bTU:function bTU(d){this.a=d},
KD:function KD(d){this.a=d},
bTS:function bTS(){},
FU:function FU(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.$ti=i},
dju:function dju(d){this.a=d},
djt:function djt(d,e){this.a=d
this.b=e},
aQ2:function aQ2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
SS:function SS(d,e){this.c=d
this.a=e},
aPx:function aPx(d,e,f){var _=this
_.d=null
_.aG$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
crl:function crl(d){this.a=d},
cro:function cro(d,e){this.a=d
this.b=e},
crn:function crn(d){this.a=d},
crp:function crp(d){this.a=d},
crm:function crm(d,e,f){this.a=d
this.b=e
this.c=f},
Ii:function Ii(d,e,f){this.c=d
this.d=e
this.a=f},
aoZ:function aoZ(d){var _=this
_.d=d
_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.at=null
_.ax=!1
_.ay=null
_.ch=$
_.c=_.a=null},
cPI:function cPI(d){this.a=d},
cPq:function cPq(d,e){this.a=d
this.b=e},
cPj:function cPj(d){this.a=d},
cPk:function cPk(d){this.a=d},
cPl:function cPl(d){this.a=d},
cPm:function cPm(d,e){this.a=d
this.b=e},
cPp:function cPp(d,e,f){this.a=d
this.b=e
this.c=f},
cPo:function cPo(d,e){this.a=d
this.b=e},
cPn:function cPn(d,e,f){this.a=d
this.b=e
this.c=f},
cPg:function cPg(d,e,f){this.a=d
this.b=e
this.c=f},
cPF:function cPF(d){this.a=d},
cPC:function cPC(d){this.a=d},
cPu:function cPu(d,e){this.a=d
this.b=e},
cPD:function cPD(d){this.a=d},
cPt:function cPt(d,e){this.a=d
this.b=e},
cPE:function cPE(d,e){this.a=d
this.b=e},
cPs:function cPs(d,e){this.a=d
this.b=e},
OG:function OG(d,e,f){this.c=d
this.d=e
this.a=f},
bnu:function bnu(d,e){this.a=d
this.b=e},
aoY:function aoY(d,e,f){var _=this
_.w=_.r=_.f=_.e=_.d=null
_.x=!1
_.aG$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cOX:function cOX(d,e,f){this.a=d
this.b=e
this.c=f},
cP0:function cP0(d){this.a=d},
cP1:function cP1(d,e){this.a=d
this.b=e},
cP2:function cP2(d,e){this.a=d
this.b=e},
cOh:function cOh(d){this.a=d},
cOi:function cOi(d){this.a=d},
cOV:function cOV(d){this.a=d},
cOW:function cOW(d){this.a=d},
cP3:function cP3(d,e){this.a=d
this.b=e},
cOu:function cOu(d,e,f){this.a=d
this.b=e
this.c=f},
cOt:function cOt(d,e,f){this.a=d
this.b=e
this.c=f},
cOp:function cOp(d,e){this.a=d
this.b=e},
cOo:function cOo(d,e){this.a=d
this.b=e},
cOq:function cOq(d,e){this.a=d
this.b=e},
cOn:function cOn(d,e){this.a=d
this.b=e},
cOr:function cOr(d){this.a=d},
cOs:function cOs(d){this.a=d},
cOv:function cOv(d,e,f){this.a=d
this.b=e
this.c=f},
cOI:function cOI(d,e){this.a=d
this.b=e},
cOH:function cOH(d,e){this.a=d
this.b=e},
cOJ:function cOJ(d,e){this.a=d
this.b=e},
cOG:function cOG(d,e,f){this.a=d
this.b=e
this.c=f},
cOK:function cOK(d,e){this.a=d
this.b=e},
cON:function cON(d,e){this.a=d
this.b=e},
cOF:function cOF(d,e){this.a=d
this.b=e},
cOO:function cOO(d,e){this.a=d
this.b=e},
cOP:function cOP(d,e,f){this.a=d
this.b=e
this.c=f},
cOE:function cOE(d,e,f){this.a=d
this.b=e
this.c=f},
cOQ:function cOQ(d,e){this.a=d
this.b=e},
cOR:function cOR(d,e){this.a=d
this.b=e},
cOD:function cOD(d,e,f){this.a=d
this.b=e
this.c=f},
cOS:function cOS(d,e){this.a=d
this.b=e},
cOC:function cOC(d,e,f){this.a=d
this.b=e
this.c=f},
cOT:function cOT(d,e,f){this.a=d
this.b=e
this.c=f},
cOB:function cOB(d){this.a=d},
cOU:function cOU(d,e){this.a=d
this.b=e},
cOA:function cOA(d,e,f){this.a=d
this.b=e
this.c=f},
cOL:function cOL(){},
cOM:function cOM(d,e,f){this.a=d
this.b=e
this.c=f},
cOy:function cOy(d,e){this.a=d
this.b=e},
cOx:function cOx(d,e){this.a=d
this.b=e},
cOz:function cOz(d,e){this.a=d
this.b=e},
cOw:function cOw(d,e){this.a=d
this.b=e},
aFu:function aFu(d,e){this.c=d
this.a=e},
avK:function avK(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dKN:function dKN(d){this.a=d},
alo:function alo(d){this.a=d},
alp:function alp(d,e,f,g,h){var _=this
_.f=_.e=_.d=null
_.r=d
_.w=e
_.x=null
_.aG$=f
_.aX$=g
_.aH$=h
_.c=_.a=null},
cgG:function cgG(d){this.a=d},
cgy:function cgy(d){this.a=d},
cgz:function cgz(d,e){this.a=d
this.b=e},
cgE:function cgE(d){this.a=d},
cgD:function cgD(d){this.a=d},
cgB:function cgB(d,e){this.a=d
this.b=e},
cgF:function cgF(d){this.a=d},
cgC:function cgC(d,e,f){this.a=d
this.b=e
this.c=f},
cgA:function cgA(d,e){this.a=d
this.b=e},
a1G:function a1G(d,e){this.c=d
this.a=e},
akX:function akX(d,e,f){var _=this
_.e=_.d=null
_.f=$
_.r=null
_.aG$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cd4:function cd4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cd2:function cd2(d){this.a=d},
cd3:function cd3(d){this.a=d},
cdd:function cdd(d){this.a=d},
cd9:function cd9(){},
cda:function cda(d){this.a=d},
cd8:function cd8(d,e){this.a=d
this.b=e},
cdb:function cdb(d){this.a=d},
cd7:function cd7(d,e){this.a=d
this.b=e},
cdc:function cdc(d){this.a=d},
cd6:function cd6(d,e,f){this.a=d
this.b=e
this.c=f},
cd5:function cd5(d,e){this.a=d
this.b=e},
aUV:function aUV(d,e){this.c=d
this.a=e},
d3Z:function d3Z(){},
d3X:function d3X(){},
d3Y:function d3Y(){},
a21:function a21(d,e){this.c=d
this.a=e},
aQA:function aQA(d,e,f){var _=this
_.d=!0
_.e=null
_.aG$=d
_.aX$=e
_.aH$=f
_.c=_.a=null},
cwl:function cwl(d){this.a=d},
cwo:function cwo(d){this.a=d},
cwn:function cwn(d){this.a=d},
cwm:function cwm(d,e,f){this.a=d
this.b=e
this.c=f},
awO:function awO(){},
awT:function awT(){},
ax7:function ax7(){},
axg:function axg(){},
axv:function axv(){},
ezH(){var x=null,w=y.N
return A.i(["evden_eve",A.a("Evden eve",x),"ofis",A.a("Ofis ta\u015f\u0131ma",x),"parca_esya",A.a("Par\xe7a e\u015fya",x),"tek_parca",A.a("Tek par\xe7a ta\u015f\u0131ma",x),"depolama",A.a("Depolama",x)],w,w)},
eA6(){var x=null,w=y.N
return A.i(["evrak",A.a("Evrak",x),"kucuk_paket",A.a("K\xfc\xe7\xfck paket",x),"orta_paket",A.a("Orta paket",x),"buyuk_paket",A.a("B\xfcy\xfck paket",x),"yiyecek",A.a("Yiyecek",x),"diger",A.a("Di\u011fer",x)],w,w)},
exQ(){var x=null,w=y.N
return A.i(["created",A.a("G\xf6nderi olu\u015fturuldu",x),"accepted",A.a("Kargoya verildi",x),"in_transit",A.a("Yolda",x),"at_branch",A.a("\u015eubede",x),"out_for_delivery",A.a("Da\u011f\u0131t\u0131mda",x),"delivered",A.a("Teslim edildi",x),"delivery_failed",A.a("Teslim edilemedi",x),"returned",A.a("\u0130ade",x),"other",A.a("Di\u011fer",x)],w,w)},
f2M(d){var x,w=d.c
if(w==="issue"){w=A.b([],y.s)
x=d.e
if(x!=null)w.push(x)
return w}if(d.b==="moving"){switch(w){case"agreed":w=D.b7w
break
case"unloaded":w=F.Gt
break
default:w=C.k
break}return w}A:{if("at_dropoff"===w||"delivering"===w){w=D.b3t
break A}w=C.k
break A}return w},
fa4(d,e,f){var x,w=null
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
break A}x=E.azu().h(0,f)
if(x==null)x=f
break A}return x},
ig(d){var x=d.V(y.V)
x=x==null?null:x.f
return x==null?C.aso:x}},D,E,O,P,F,Q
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
B.KE.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.d
A:{x=C.a9M===t
if(x){w="tracking.nakliyem"
break A}if(C.Kt===t){w="tracking.kuryeNerede"
break A}if(C.Ks===t){w="tracking.kargomNerede"
break A}if(C.Ku===t||C.Kw===t){w="tracking.isletmeOperasyonu"
break A}if(C.Kr===t||C.Kv===t){w="tracking.gorevlerim"
break A}w=u}v=A.l(d).e
v===$&&A.d()
w=A.cA(u,C.aa,u,u,u,u,!1,u,A.c(A.k(v,w,u),u,u,u,u,u,u,u,u,u),56,1200)
B:{if(x||C.Kt===t){s.toString
x=new B.SS(s,u)
break B}if(C.Ks===t){x=D.aaN
break B}if(C.Ku===t||C.Kw===t){x=new B.a1G(s,u)
break B}if(C.Kr===t||C.Kv===t){x=new B.a21(s,u)
break B}x=u}return new A.bZ(w,new A.cM(x,1200,!0,u),u,new A.e("tracking-"+t.c,y.O))}}
B.KD.prototype={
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
return new H.kw(5,q,new A.bZ(A.cA(r,C.aa,r,r,r,new A.j6(A.b([w,v,u,t,A.e7(r,r,new A.e("tab-driver",x),A.k(s,"tracking.gorevlerim",r))],y.p),r,r,r),!1,r,p,56,1200),new A.cM(D.bJ0,1200,!0,r),r,D.cwE),r)}}
B.FU.prototype={
n(d){return A.bL(new B.dju(this),this.c,this.$ti.i("U<u<1>>"))}}
B.aQ2.prototype={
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
t.push(A.az(!1,A.c(A.a("Teslimi onayla",u),u,u,u,u,u,u,u,u,u),C.r,u,u,D.cxm,u,u,u,r,u,u))}r=v.d?u:v.f
t.push(A.cw(!1,A.c(A.a("Hasar bildir",u),u,u,u,u,u,u,u,u,u),u,u,u,D.c_2,u,u,u,r,u,u))
x.push(A.a5(C.x,t,C.y,u,8,8))}return A.aR(new A.H(C.L,A.y(x,C.l,u,C.d,C.e,8,C.f),u),u,u,u,D.c1X,C.A,u)}}
B.SS.prototype={
B(){return new B.aPx(null,null,null)}}
B.aPx.prototype={
U(){var x,w=this
w.bd6()
if(w.d==null){x=w.c
x.toString
w.d=B.ig(x).auW(w.a.c)}},
Cq(){return this.j(new B.crl(this))},
n(d){var x,w=this,v=null,u=w.a.c==="courier",t=u&&A.azd(A.iS(d),"courier",!1),s=w.d,r=u?A.a("Hen\xfcz kurye talebiniz yok.",v):A.a("Hen\xfcz nakliye talebiniz yok.",v)
if(t){x=A.l(d).e
x===$&&A.d()
x=A.c(A.k(x,"tracking.kuryemHazirlaniyor",v),D.cg_,v,v,v,v,v,v,v,v)}else{x=w.a.c
x=new G.IB(A.cv(C.aC,new A.e("new-"+x,y.O),A.c(u?A.a("Yeni kurye talebi",v):A.a("Yeni nakliye / ta\u015f\u0131nma talebi",v),v,v,v,v,v,v,v,v,v),new B.cro(w,d),v),v)}return new B.FU(s,r,new B.crp(w),new A.H(C.al,x,v),v,y.T)}}
B.Ii.prototype={
B(){return new B.aoZ(new A.c7(null,y.o))}}
B.aoZ.prototype={
ga5O(){var x,w=this.e
if(w===$){x=this.a.d
x=x==null?null:x.f
x=x==null?C.B:new A.al(x,C.D,C.C)
w=this.e=new A.N(x,$.I())}return w},
ga5N(){var x,w=this.f
if(w===$){x=this.a.d
x=x==null?null:x.w
x=x==null?C.B:new A.al(x,C.D,C.C)
w=this.f=new A.N(x,$.I())}return w},
ga2J(){var x,w=this.r
if(w===$){x=this.a.d
x=x==null?null:x.r
x=x==null?C.B:new A.al(x,C.D,C.C)
w=this.r=new A.N(x,$.I())}return w},
ga2I(){var x,w=this.w
if(w===$){x=this.a.d
x=x==null?null:x.x
x=x==null?C.B:new A.al(x,C.D,C.C)
w=this.w=new A.N(x,$.I())}return w},
ga8I(){var x,w=this.x
if(w===$){x=this.a.d
x=x==null?null:x.ay
x=x==null?C.B:new A.al(x,C.D,C.C)
w=this.x=new A.N(x,$.I())}return w},
ga5Y(){var x,w=this.y
if(w===$){x=this.a.d
x=x==null?null:x.Q
x=x==null?C.B:new A.al(x,C.D,C.C)
w=this.y=new A.N(x,$.I())}return w},
ga9d(){var x,w=this.z
if(w===$){x=this.a.d
x=x==null?null:x.at
x=x==null?C.B:new A.al(x,C.D,C.C)
w=this.z=new A.N(x,$.I())}return w},
grC(){var x,w,v=this,u=v.Q
if(u===$){x=A.J(y.N,y.z)
w=v.a.d
w=w==null?null:w.ax
if(w!=null)x.v(0,w)
v.Q!==$&&A.aC()
v.Q=x
u=x}return u},
gKf(){var x,w=this.as
if(w===$){x=this.a.d
w=this.as=x==null?null:x.as}return w},
aQg(){var x,w,v,u,t,s=this,r=[]
for(x=[s.ga5O(),s.ga5N(),s.ga2J(),s.ga2I(),s.ga8I(),s.ga5Y(),s.ga9d()],w=x.length,v=0;v<w;++v)r.push(x[v].a.a)
for(x=s.grC(),x=new A.ak(x,A.K(x).i("ak<1,2>")).gK(0);x.k();){u=x.d
w=u.b
if(w!=null){t=J.np(w)
t=!t.A(w,"")&&!t.A(w,!1)}else t=!1
if(t)r.push(u.a+"="+A.f(w))}r.push(s.gKf())
x=s.at
r.push(x==null?null:x.a)
x=s.at
r.push(x==null?null:x.b)
return C.b.D(r,"\x00")},
ac(){var x,w,v=this
v.an()
x=v.a.d
v.at=x==null?null:x.y
x=v.grC()
w=v.a.c==="courier"?"package_type":"move_type"
x.bT(w,new B.cPI(v))
w=v.aQg()
v.ch!==$&&A.cq()
v.ch=w},
q(){var x,w,v,u,t=this
for(x=[t.ga5O(),t.ga5N(),t.ga2J(),t.ga2I(),t.ga8I(),t.ga5Y(),t.ga9d()],w=x.length,v=0;v<w;++v){u=x[v]
u.H$=$.I()
u.F$=0}t.N()},
a8U(){var x=0,w=A.q(y.H),v,u=this,t
var $async$a8U=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.eiX(),$async$a8U)
case 3:t=e
if(u.c==null){x=1
break}u.j(new B.cPq(u,t))
case 1:return A.o(v,w)}})
return A.p($async$a8U,w)},
VO(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$VO=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(!u.d.gal().el()){x=1
break}if(u.a.c!=="courier"&&u.gKf()==null){u.j(new B.cPj(u))
x=1
break}u.j(new B.cPk(u))
t=C.c.t(u.ga5O().a.a)
s=C.c.t(u.ga5N().a.a)
r=u.at
q=r==null
p=q?null:r.a
r=q?null:r.b
q=C.c.t(u.ga2J().a.a)
o=C.c.t(u.ga2I().a.a)
n=u.gKf()
n=n==null?null:n.aW().bb()
m=C.c.t(u.ga9d().a.a)
l=C.c.t(u.ga8I().a.a)
k=C.c.t(u.ga5Y().a.a)
if(k.length===0)k=null
j=A.i(["pickup_area",t,"pickup_address",s,"pickup_lat",p,"pickup_lng",r,"dropoff_area",q,"dropoff_address",o,"scheduled_at",n,"time_window",m,"note",l,"contact_phone",k,"details",u.grC()],y.N,y.z)
k=u.c
k.toString
i=B.ig(k)
t=u.a
s=t.d
x=s==null?3:5
break
case 3:x=6
return A.h(i.aVY(t.c,j),$async$VO)
case 6:x=4
break
case 5:x=7
return A.h(i.b3Z(s.a,j),$async$VO)
case 7:case 4:h=e
if(u.c==null){x=1
break}u.j(new B.cPl(u))
if(h instanceof A.F){t=u.c
t.toString
A.Y(t,!1).a1(!0)}else u.j(new B.cPm(u,h))
case 1:return A.o(v,w)}})
return A.p($async$VO,w)},
VP(d,e,f,g,h,i,j){var x=null
return new A.H(C.aG,A.eK(x,!1,d,A.X(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,e,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),x,!1,x,x,x,new A.e(f,y.O),g,x,h,x,!1,x,x,x,x,x,x,C.p,C.q,x,new B.cPp(j,i,e)),x)},
aQh(d,e,f){return this.VP(d,e,f,null,1,2,!0)},
aQi(d,e,f,g,h){return this.VP(d,e,f,null,g,h,!0)},
bXW(d,e,f,g){return this.VP(d,e,f,null,1,2,g)},
bXX(d,e,f,g,h){return this.VP(d,e,f,g,1,2,h)},
bXY(d,e,f,g,h){return this.VP(d,e,f,null,g,2,h)},
a8J(d,e){var x=null
return A.cQ(C.A,x,new A.e("job-"+d,y.O),new B.cPo(this,d),x,A.c(e,x,x,x,x,x,x,x,x,x),J.t(this.grC().h(0,d),!0))},
a2P(d,e,f){var x,w=null,v=this.grC().h(0,d)
v=v==null?w:J.ag(v)
x=f?C.a7:w
return new A.H(C.aG,A.eK(w,!1,w,A.X(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),w,!1,w,v,w,new A.e("job-"+d,y.O),x,w,1,w,!1,new B.cPg(this,d,f),w,w,w,w,w,C.p,C.q,w,w),w)},
Hi(d,e){return this.a2P(d,e,!1)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n="\u0130l / il\xe7e",m="A\xe7\u0131k adres",l=p.grC(),k=A.a7(l.h(0,"move_type")),j=p.a
if(j.d!=null)j=A.a("Talebi d\xfczenle",o)
else j=j.c==="courier"?A.a("Kurye talebi",o):A.a("Nakliye / ta\u015f\u0131nma talebi",o)
x=Math.max(16,(A.bf(d,C.b8,y.q).w.a.a-720)/2)
w=y.p
v=A.b([],w)
u=y.I
if(p.a.c==="courier"){l=A.a7(l.h(0,"package_type"))
t=A.l(d).e
t===$&&A.d()
t=A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(t,"tracking.paketTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(s=B.eA6(),s=new A.ak(s,A.K(s).i("ak<1,2>")).gK(0),r=y.r;s.k();){q=s.d
u.push(new A.au(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.E,o,r))}v.push(A.bH(t,l,!0,u,D.bVX,new B.cPC(p),y.N))}else{l=A.l(d).e
l===$&&A.d()
l=A.X(o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.k(l,"tracking.tasimaTuru",o),o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
u=A.b([],u)
for(t=B.ezH(),t=new A.ak(t,A.K(t).i("ak<1,2>")).gK(0),s=y.r;t.k();){q=t.d
u.push(new A.au(q.a,!0,A.c(q.b,o,o,o,o,o,o,o,o,o),C.E,o,s))}v.push(A.bH(l,k,!0,u,D.c_Q,new B.cPD(p),y.N))}v.push(C.v)
v.push(A.c(A.a("Al\u0131nacak adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aQh(p.ga5O(),A.a(n,o),"job-pickup-area"))
v.push(p.aQi(p.ga5N(),A.a(m,o),"job-pickup-address",2,5))
v.push(new A.aZ(C.E,o,o,A.cB(C.FR,D.cwg,A.c(p.at==null?A.a("Al\u0131m noktas\u0131 i\xe7in konumumu kullan (iste\u011fe ba\u011fl\u0131)",o):A.a("Al\u0131m konumu eklendi",o),o,o,o,o,o,o,o,o,o),p.gbZw(),o),o))
v.push(A.c(A.a("Teslim edilecek adres",o),o,o,o,o,o,A.x(d).ok.x,o,o,o))
v.push(C.o)
v.push(p.aQh(p.ga2J(),A.a(n,o),"job-dropoff-area"))
v.push(p.aQi(p.ga2I(),A.a(m,o),"job-dropoff-address",2,5))
if(p.a.c==="courier")C.b.v(v,A.b([p.a2P("weight_kg",A.a("Yakla\u015f\u0131k a\u011f\u0131rl\u0131k (kg)",o),!0),p.Hi("size",A.a("Boyut (\xf6r. ayakkab\u0131 kutusu)",o))],w))
else{l=A.b([],w)
if(k==="evden_eve"||k==="ofis")l.push(p.Hi("rooms",A.a("Oda say\u0131s\u0131 / yakla\u015f\u0131k e\u015fya miktar\u0131",o)))
if(k==="tek_parca"||k==="parca_esya")l.push(p.Hi("item",A.a("Ta\u015f\u0131nacak e\u015fya",o)))
if(k==="depolama")l.push(p.Hi("storage_duration",A.a("Depolama s\xfcresi",o)))
l.push(p.a2P("floor_from",A.a("Al\u0131m kat\u0131",o),!0))
l.push(p.a8J("elevator_from",A.a("Al\u0131m adresinde asans\xf6r var",o)))
l.push(p.a2P("floor_to",A.a("Teslim kat\u0131",o),!0))
l.push(p.a8J("elevator_to",A.a("Teslim adresinde asans\xf6r var",o)))
l.push(p.Hi("access",A.a("Bina / ara\xe7 eri\u015fim notu",o)))
l.push(p.a8J("packing",A.a("Paketleme gerekli",o)))
l.push(p.a8J("assembly",A.a("Montaj / demontaj gerekli",o)))
l.push(p.Hi("fragile",A.a("\xd6zel veya hassas e\u015fya",o)))
C.b.v(v,l)}if(p.gKf()==null)l=p.a.c==="courier"?A.a("Al\u0131m zaman\u0131 (iste\u011fe ba\u011fl\u0131)",o):A.a("Ta\u015f\u0131nma tarihi se\xe7in",o)
else l=B.a4J(p.gKf())
v.push(A.aG(!1,C.A,o,o,!0,o,o,o,!0,o,D.coH,L.dj,o,o,o,o,new B.cPE(p,d),!1,o,o,o,o,o,o,o,A.c(l,o,o,o,o,o,o,o,o,o),o,o,o))
v.push(p.bXW(p.ga9d(),A.a("Tercih edilen saat aral\u0131\u011f\u0131 (\xf6r. 09:00-12:00)",o),"job-window",!1))
v.push(p.bXX(p.ga5Y(),A.a("\u0130leti\u015fim telefonu (+90\u2026; i\u015fletme yaln\u0131zca anla\u015fmadan sonra g\xf6r\xfcr)",o),"job-phone",C.dM,!1))
v.push(p.bXY(p.ga8I(),A.a("A\xe7\u0131klama",o),"job-note",3,!1))
l=p.ay
if(l!=null)v.push(new A.H(C.aG,A.c(l,D.c5_,o,o,o,o,A.cm(o,o,A.x(d).ax.fy,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o))
l=p.ax?o:p.gbXV()
v.push(A.az(!1,A.c(p.a.d==null?A.a("Talebi olu\u015ftur",o):A.a("Kaydet",o),o,o,o,o,o,o,o,o,o),C.r,o,o,D.cj3,o,o,o,l,o,o))
return Q.enP(o,A.pj(o,A.bs(v,o,o,new A.av(x,16,x,16),o,o,!1,!1),p.d),new B.cPF(p),o,1/0,!1,j)}}
B.OG.prototype={
B(){return new B.aoY(null,null,null)}}
B.aoY.prototype={
U(){this.bdx()
if(this.d==null)this.lR()},
q(){var x=this.f
if(x!=null)x.a0()
x=this.r
if(x!=null)x.a0()
this.bdy()},
lR(){return this.bEz()},
bEz(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p
var $async$lR=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
x=3
return A.h(B.ig(q).b3F(u.a.c),$async$lR)
case 3:t=e
if(u.c==null){x=1
break}r.a=null
q=!1
if(t instanceof A.F){s=t.a
if(s.d==="customer")if(s.b==="courier")q=s.c==="searching"&&s.ch==null
else q=D.bFL.l(0,s.c)}x=q?4:5
break
case 4:q=u.c
q.toString
p=r
x=6
return A.h(B.ig(q).qA(u.a.c),$async$lR)
case 6:p.a=e
case 5:if(u.c==null){x=1
break}u.j(new B.cOX(r,u,t))
u.bXU()
case 1:return A.o(v,w)}})
return A.p($async$lR,w)},
bXU(){var x,w,v,u,t=this,s=t.d
A:{if(s instanceof A.F){x=s.a
w=x
break A}w=null
break A}v=t.f
if(v!=null)v.a0()
v=w!=null
if(v){u=w.c
u=!(u==="delivered"||u==="failed"||u==="completed"||u==="cancelled")}else u=!1
if(u)t.f=A.cz(C.jo,t.gVM())
u=!1
if(v)if(w.d==="driver")if(w.p1){w=w.c
w=!(w==="delivered"||w==="failed"||w==="completed"||w==="cancelled")}else w=u
else w=u
else w=u
if(w){if(t.r==null){t.Jv()
t.r=A.yg(C.an,new B.cP0(t))}}else{w=t.r
if(w!=null)w.a0()
t.r=null}},
Jv(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$Jv=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=3
return A.h(A.eiX(),$async$Jv)
case 3:p=e
o=u.c
if(o==null){x=1
break}x=p instanceof A.t9?4:6
break
case 4:t=p.a
s=p.b
r=p.c
x=7
return A.h(B.ig(o).b1C(u.a.c,t,s,r),$async$Jv)
case 7:q=e
if(u.c==null){x=1
break}u.j(new B.cP1(u,q))
x=5
break
case 6:u.j(new B.cP2(u,p))
case 5:case 1:return A.o(v,w)}})
return A.p($async$Jv,w)},
lQ(d,e){return this.bfR(d,e)},
bfR(d,e){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$lQ=A.m(function(f,g){if(f===1)return A.n(g,w)
for(;;)switch(x){case 0:u.j(new B.cOh(u))
x=3
return A.h(d.$0(),$async$lQ)
case 3:t=g
if(u.c==null){x=1
break}u.j(new B.cOi(u))
s=u.c
s.toString
if(t instanceof A.F)r=e
else{r=B.Ga(t)
if(r==null)r=""}A.ab(s,r)
r=u.r
if(r!=null)r.a0()
u.r=null
x=4
return A.h(u.lR(),$async$lQ)
case 4:case 1:return A.o(v,w)}})
return A.p($async$lQ,w)},
apW(d,e,f){var x,w=null,v=this.c
v.toString
x=A.l(v).e
x===$&&A.d()
return A.hd(v,!1,A.k(x,"tracking.onayla",w),!1,D.c8g,w,w,"",e,!1,500,3,w,f,O.aah,d)},
apV(d,e){return this.apW(d,e,5)},
Kg(d){return this.bqy(d)},
bqy(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Kg=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=3
return A.h(u.apW(A.a("Teslim kodu",null),A.a("Al\u0131c\u0131n\u0131n s\xf6yledi\u011fi 6 haneli kod",null),6),$async$Kg)
case 3:n=f
if(n==null||u.c==null){x=1
break}u.j(new B.cOV(u))
t=u.c
t.toString
x=4
return A.h(B.ig(t).aWN(d.a,n),$async$Kg)
case 4:s=f
if(u.c==null){x=1
break}u.j(new B.cOW(u))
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
break A}p=B.Ga(s)
if(p==null)p=""
break A}A.ab(t,p)
x=5
return A.h(u.lR(),$async$Kg)
case 5:case 1:return A.o(v,w)}})
return A.p($async$Kg,w)},
Vf(d){return this.bVa(d)},
bVa(d){var x=0,w=A.q(y.H),v=this,u,t,s,r
var $async$Vf=A.m(function(e,f){if(e===1)return A.n(f,w)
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
return A.h(A.cS(r,null,"share-consent",A.k(s,"tracking.paylasimiBaslat",null),!1,t,u),$async$Vf)
case 4:x=f?2:3
break
case 2:x=5
return A.h(v.lQ(new B.cP3(v,d),A.a("Konum payla\u015f\u0131m\u0131 ba\u015flad\u0131.",null)),$async$Vf)
case 5:case 3:return A.o(null,w)}})
return A.p($async$Vf,w)},
GI(d){return this.bk2(d)},
bk2(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$GI=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:r={}
q=u.c
q.toString
q=B.ig(q)
t=u.a.d
if(t==null){t=d.ch
t.toString}x=3
return A.h(q.b2L(t),$async$GI)
case 3:s=f
q=u.c
if(q==null){x=1
break}if(!(s instanceof A.F)){r=B.Ga(s)
A.ab(q,r==null?"":r)
x=1
break}q=A.ds(s.a.a)
r.a=q==null?null:q.a
r.b=null
q=u.c
q.toString
x=6
return A.h(A.by(!0,new B.cOu(r,u,s),q,y.y),$async$GI)
case 6:x=f===!0&&r.a!=null?4:5
break
case 4:x=7
return A.h(u.lQ(new B.cOv(r,u,d),A.a("Atama yap\u0131ld\u0131.",null)),$async$GI)
case 7:case 5:case 1:return A.o(v,w)}})
return A.p($async$GI,w)},
n(d){var x,w=null,v=this.d,u=this.a.c,t=A.l(d).e
t===$&&A.d()
t=A.cA(w,C.aa,w,w,w,w,!1,w,A.c(A.k(t,"tracking.isAyrintisi",w),w,w,w,w,w,w,w,w,w),56,1200)
A:{if(v==null){x=C.aL
break A}if(v instanceof A.F){x=this.bXT(d,v.a)
break A}x=B.Ga(v)
x=A.bs(A.b([new A.ey(x==null?"":x,C.N,w,w,w)],y.p),w,w,C.L,w,w,!1,!1)
break A}return new A.bZ(t,new A.cM(x,1200,!1,w),w,new A.e("job-detail-"+u,y.O))},
bXT(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.x(d),f=a0.d,e=f==="driver"
if(e){x=a0.b==="courier"?D.bdq:D.beD
x=x.h(0,a0.c)
w=x==null?C.k:x}else w=f==="business"?B.f2M(a0):C.k
x=a0.c
v=E.azu().h(0,x)
if(v==null)v=x
u=g.ok
t=y.p
v=A.b([A.c(v,D.bXS,h,h,h,h,u.f,h,h,h)],t)
s=a0.b
r=s==="courier"
if(r)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q)v.push(new A.H(C.bE,A.c(a0.fx?A.a("Paket teslim al\u0131nd\u0131",h):A.a("Paket hen\xfcz teslim al\u0131nmad\u0131",h),D.c5L,h,h,h,h,h,h,h,h),h))
v.push(C.o)
v.push(A.c(a0.f+" \u2192 "+a0.r,h,h,h,h,h,h,h,h,h))
q=a0.w
if(q!=null)v.push(A.c(A.a("Al\u0131m: {pickupAddress}",A.i(["pickupAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.x
if(q!=null)v.push(A.c(A.a("Teslim: {dropoffAddress}",A.i(["dropoffAddress",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
for(q=B.ezf(a0),p=q.length,o=0;o<q.length;q.length===p||(0,A.v)(q),++o)v.push(A.c(q[o],h,h,h,h,h,h,h,h,h))
q=a0.CW
if(q!=null)v.push(A.c(A.a("\u0130\u015fletme: {businessName}",A.i(["businessName",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dx
if(q!=null||a0.db!=null)v.push(A.c(A.a("Ara\xe7: {x}",A.i(["x",new A.d6(A.b([a0.db,q],y.m),y.v).D(0," \xb7 ")],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.dy
if(q!=null)v.push(A.c(A.a("Anla\u015f\u0131lan \xfccret: {x}",A.i(["x",B.egx(q,a0.fr)],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.id
if(q!=null)v.push(A.c(A.a("\u0130ptal gerek\xe7esi: {cancelReason}",A.i(["cancelReason",q],y.N,y.X)),h,h,h,h,h,h,h,h,h))
q=a0.k4
if(q!=null){q=A.c(A.a("Teslim kodu: {x}",A.i(["x",q],y.N,y.X)),h,h,h,h,h,u.w,h,h,h)
v.push(A.aR(A.aG(!1,h,h,h,!0,h,h,h,!0,h,h,N.Sb,h,h,h,h,h,!1,h,h,h,h,h,A.c(A.a("Bu kodu yaln\u0131zca paketi teslim alacak ki\u015fiye verin. Kurye bu kodu girmeden paketi teslim edilmi\u015f g\xf6steremez.",h),h,h,h,h,h,h,h,h,h),h,q,h,h,h),h,h,h,D.cmY,h,h))}if(!r&&x==="completed")C.b.v(v,A.b([C.G,new B.aQ2(a0,i.x,new B.cOI(i,a0),new B.cOJ(i,a0),h)],t))
v.push(C.G)
v.push(new B.aFu(a0,h))
if(e)q=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else q=!1
if(q){q=A.b([C.o],t)
p=a0.p1
if(!p&&!D.bFR.l(0,x)){n=A.l(d).e
n===$&&A.d()
n=A.c(A.k(n,"tracking.konumPaylasiminiBaslat",h),h,h,h,h,h,h,h,h,h)
q.push(A.cv(D.aHH,D.cuX,n,i.x?h:new B.cOK(i,a0),h))}if(p){p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.konumPaylasiminiDurdur",h),h,h,h,h,h,h,h,h,h)
q.push(A.bV(D.aIE,D.c6B,p,i.x?h:new B.cON(i,a0),h))}p=i.w
if(p!=null)q.push(new A.H(C.bE,A.c(p,K.aaf,h,h,h,h,h,h,h,h),h))
C.b.v(v,q)}if(w.length!==0){q=A.b([],t)
for(p=w.length,n=y.O,o=0;o<w.length;w.length===p||(0,A.v)(w),++o){m=w[o]
if(i.x)l=h
else l=r&&m==="delivered"?new B.cOO(i,a0):new B.cOP(i,a0,m)
q.push(A.e0(A.c(B.fa4(s,x,m),h,h,h,h,h,h,h,h,h),new A.e("step-"+m,n),l))}C.b.v(v,A.b([C.v,A.a5(C.x,q,C.y,h,8,8)],t))}v.push(C.v)
s=A.b([],t)
q=f==="business"
if(q&&D.bDZ.l(0,x)){p=i.x?h:new B.cOQ(i,a0)
s.push(A.cw(!1,A.c(a0.cx?A.a("Atamay\u0131 de\u011fi\u015ftir",h):A.a("S\xfcr\xfcc\xfc / kurye ata",h),h,h,h,h,h,h,h,h,h),h,h,h,D.bZC,h,h,h,p,h,h))}if(e||q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")&&x!=="issue"
else e=!1
if(e){e=i.x?h:new B.cOR(i,a0)
p=A.l(d).e
p===$&&A.d()
s.push(A.cw(!1,A.c(A.k(p,"tracking.sorunGecikmeBildir",h),h,h,h,h,h,h,h,h,h),h,h,h,D.cr1,h,h,h,e,h,h))}e=f==="customer"
if(e&&a0.ok){p=i.x?h:new B.cOS(i,a0)
n=A.l(d).e
n===$&&A.d()
s.push(A.cw(!1,A.c(A.k(n,"tracking.talebiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.ctG,h,h,h,p,h,h))}if(e&&a0.ch==null&&D.bDC.l(0,x)){e=A.l(d).e
e===$&&A.d()
s.push(A.cw(!1,A.c(A.k(e,"tracking.talebiDuzenle",h),h,h,h,h,h,h,h,h,h),h,h,h,D.c26,h,h,h,new B.cOT(i,d,a0),h,h))}if(q)e=!(x==="delivered"||x==="failed"||x==="completed"||x==="cancelled")
else e=!1
if(e){e=i.x?h:new B.cOU(i,a0)
x=A.l(d).e
x===$&&A.d()
s.push(A.cw(!1,A.c(A.k(x,"tracking.isiIptalEt",h),h,h,h,h,h,h,h,h,h),h,h,h,D.ck7,h,h,h,e,h,h))}v.push(A.a5(C.x,s,C.y,h,8,8))
k=i.e
if(k instanceof A.F){j=k.a
e=A.l(d).e
e===$&&A.d()
t=A.b([C.G,A.c(A.k(e,"tracking.teklifler",h),h,h,h,h,h,u.w,h,h,h)],t)
e=J.b_(j)
if(e.gaa(j)){x=A.l(d).e
x===$&&A.d()
t.push(A.c(A.k(x,"tracking.henuzTeklifYok",h),h,h,h,h,h,h,h,h,h))}if(r&&e.a6(j,new B.cOL()))t.push(A.c(A.a("\xdccreti kurye i\u015fletmesi belirler; \xf6demeyi do\u011frudan i\u015fletmeye yapars\u0131n\u0131z. Talebi d\xfczenlerseniz bekleyen teklifler ge\xe7ersiz olur.",h),D.c_5,h,h,h,h,h,h,h,h))
t.push(A.bg(j,new B.cOM(i,a0,d),y.t))
C.b.v(v,t)}v.push(C.G)
e=A.l(d).e
e===$&&A.d()
v.push(A.c(A.k(e,"tracking.durumGecmisi",h),h,h,h,h,h,u.w,h,h,h))
for(e=a0.RG,x=A.a3(e).i("cP<1>"),e=new A.cP(e,x),e=new A.aD(e,e.gE(0),x.i("aD<ai.E>")),x=x.i("ai.E");e.k();){u=e.d
if(u==null)u=x.a(u)
t=u.d
if(t==null){t=u.b
s=E.azu().h(0,t)
t=s==null?t:s}t=A.c(t,h,h,h,h,h,h,h,h,h)
s=B.a4J(u.e)
switch(u.c){case"customer":u=A.a("M\xfc\u015fteri",h)
break
case"business":u=A.a("\u0130\u015fletme",h)
break
case"driver":u=A.a("S\xfcr\xfcc\xfc/kurye",h)
break
default:u=A.a("Sistem",h)
break}v.push(A.aG(!1,C.A,!0,h,!0,h,h,h,!0,h,h,D.aJ1,h,h,h,h,h,!1,h,h,h,h,h,A.c(s+" \xb7 "+u,h,h,h,h,h,h,h,h,h),h,t,h,h,h))}return A.bs(v,h,h,C.L,h,h,!1,!1)}}
B.aFu.prototype={
n(d){var x,w,v,u,t=null,s=A.x(d),r=this.c,q=r.R8,p=r.c
if(p==="delivered"||p==="failed"||p==="completed"||p==="cancelled")return A.c(A.a("\u0130\u015f kapand\u0131; konum payla\u015f\u0131m\u0131 sona erdi.",t),D.c9F,t,t,t,t,t,t,t,t)
if(q==null||!q.a)return A.c(r.b==="courier"?A.a("Kurye g\xf6revi kabul edip konum payla\u015f\u0131m\u0131n\u0131 ba\u015flatt\u0131\u011f\u0131nda kuryenin size do\u011fru geli\u015fini burada g\xf6receksiniz.",t):A.a("S\xfcr\xfcc\xfc g\xf6reve ba\u015flay\u0131p konum payla\u015f\u0131m\u0131n\u0131 a\xe7t\u0131\u011f\u0131nda arac\u0131n konumunu burada g\xf6receksiniz.",t),D.c4W,t,t,t,t,t,t,t,t)
x=q.b
if(x==null)return A.c(A.a("Konum payla\u015f\u0131m\u0131 a\xe7\u0131k; hen\xfcz konum al\u0131nmad\u0131.",t),D.cg9,t,t,t,t,t,t,t,t)
p=q.e==="pickup"
w=p?r.y:r.z
r=q.c
v=y.N
u=y.X
r=A.b([new A.aF(t,260,new B.avK(x,w,D.b34,t),t),C.o,A.c(A.a("Son konum: {x} ({x2})",A.i(["x",B.a4J(r),"x2",B.eX8(r)],v,u)),D.caq,t,t,t,t,t,t,t,t)],y.p)
if(q.d)r.push(A.c(A.a("Konum g\xfcncel de\u011fil: son g\xfcncellemeden bu yana yeni konum gelmedi.",t),D.cvp,t,t,t,t,A.cm(t,t,s.ax.fy,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
r.push(A.c(p?A.a("Hedef: al\u0131m adresi",t):A.a("Hedef: teslimat adresi",t),t,t,t,t,t,t,t,t,t))
p=q.f
if(p!=null)r.push(A.c(A.a("Kalan ku\u015f u\xe7u\u015fu mesafe: {distanceKm} km",A.i(["distanceKm",p],v,u)),t,t,t,t,t,t,t,t,t))
p=q.r
if(p!=null)r.push(A.c(A.a("Tahmini var\u0131\u015f: yakla\u015f\u0131k {etaMinutes} dk (kesin de\u011fildir)",A.i(["etaMinutes",p],v,u)),D.ckO,t,t,t,t,t,t,t,t))
p=q.w
if(p!=null)r.push(A.c(p,t,t,t,t,t,s.ok.Q,t,t,t))
return A.y(r,C.l,D.cyM,C.d,C.e,0,C.f)}}
B.avK.prototype={
n(d){return A.bL(new B.dKN(this),A.bk(d).acO(),y.A)}}
B.alo.prototype={
B(){var x=$.I()
return new B.alp(new A.N(C.B,x),new A.N(C.B,x),null,null,null)}}
B.alp.prototype={
jC(){this.j(new B.cgG(this))},
U(){var x,w=this
w.bcO()
if(w.d==null){x=w.c
x.toString
w.d=B.ig(x).YT()}if(w.e==null){x=w.c
x.toString
w.e=B.ig(x).aUD()}},
q(){var x=this.r,w=$.I()
x.H$=w
x.F$=0
x=this.w
x.H$=w
x.F$=0
this.bcP()},
a8H(){var x=0,w=A.q(y.H),v,u=this,t,s,r
var $async$a8H=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:if(u.f==null||C.c.t(u.r.a.a).length===0){u.j(new B.cgy(u))
x=1
break}t=u.c
t.toString
t=B.ig(t)
s=u.f
s.toString
x=3
return A.h(t.aSo(s,C.c.t(u.r.a.a),C.c.t(u.w.a.a)),$async$a8H)
case 3:r=e
if(u.c==null){x=1
break}u.j(new B.cgz(u,r))
case 1:return A.o(v,w)}})
return A.p($async$a8H,w)},
n(d){var x,w=this,v=null,u=A.x(d),t=w.d,s=A.a("\u0130zledi\u011finiz g\xf6nderi yok.",v),r=A.c(A.a("Kargo firmalar\u0131 canl\u0131 ara\xe7 konumu vermez: burada yaln\u0131zca firman\u0131n tarama olaylar\u0131 (son nokta ve zaman) g\xf6sterilir.",v),D.cqA,v,v,v,v,v,v,v,v),q=A.bL(new B.cgE(w),w.e,y.U),p=A.l(d).e
p===$&&A.d()
p=A.a1(v,C.k,!1,v,!0,C.n,v,A.a2(),w.r,v,v,v,v,v,2,A.X(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.k(p,"tracking.takipNumarasi",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.m,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.cBd,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.t,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)
x=A.l(d).e
x===$&&A.d()
x=A.b([r,C.v,q,C.v,p,C.v,A.a1(v,C.k,!1,v,!0,C.n,v,A.a2(),w.w,v,v,v,v,v,2,A.X(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.k(x,"tracking.adIstegeBagli",v),v,!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.m,!0,v,v,!0,v,!1,v,C.u,v,v,v,D.cpZ,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.t,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.p,v,C.q,v,v,v,v)],y.p)
r=w.x
if(r!=null)x.push(A.c(r,D.cle,v,v,v,v,A.cm(v,v,u.ax.fy,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
x.push(C.o)
r=A.l(d).e
r===$&&A.d()
x.push(A.az(!1,A.c(A.k(r,"tracking.gonderiyiIzle",v),v,v,v,v,v,v,v,v,v),C.r,v,v,D.crG,v,v,v,w.gbXS(),v,v))
return new B.FU(t,s,new B.cgF(w),A.aR(new A.H(C.ab,A.y(x,C.l,v,C.d,C.e,0,C.f),v),v,v,v,v,v,v),v,y.R)}}
B.a1G.prototype={
B(){return new B.akX(null,null,null)}}
B.akX.prototype={
gxU(){var x,w=this.f
if(w===$){x=this.a.c
w=this.f="open_"+(x==null?"moving":x)}return w},
U(){var x,w=this
w.bcJ()
if(w.d==null){x=w.c
x.toString
w.d=P.mV(x).M8()}},
lR(){var x,w,v=this,u=v.e
if(u==null)return
x=v.c
x.toString
w=B.ig(x)
switch(v.gxU()){case"open_moving":x=w.avl(u,"moving")
break
case"open_courier":x=w.avl(u,"courier")
break
case"active":x=B.a4z(w.arz(u,!0),v.a.c)
break
default:x=B.a4z(w.arz(u,!1),v.a.c)
break}v.r=x},
VN(d){return this.bHd(d)},
bHd(d){var x=0,w=A.q(y.H),v,u=this,t,s,r,q,p,o
var $async$VN=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:q=$.I()
p=new A.N(C.B,q)
o=new A.N(C.B,q)
q=u.c
q.toString
x=3
return A.h(A.by(!0,new B.cd4(u,p,o,d),q,y.y),$async$VN)
case 3:if(f!==!0||u.c==null){x=1
break}t=A.iD(p.a.a)
if(t==null||t<=0){q=u.c
q.toString
A.ab(q,A.a("Ge\xe7erli bir tutar yaz\u0131n. \xd6rnek: 1.250,50",null))
x=1
break}q=u.c
q.toString
q=B.ig(q)
s=u.e
s.toString
x=4
return A.h(q.azQ(d.a,s,t/100,C.c.t(o.a.a)),$async$VN)
case 4:r=f
q=u.c
if(q==null){x=1
break}if(r instanceof A.F)s=A.a("Teklif g\xf6nderildi.",null)
else{s=B.Ga(r)
if(s==null)s=""}A.ab(q,s)
u.j(u.gVM())
case 1:return A.o(v,w)}})
return A.p($async$VN,w)},
n(d){return A.bL(new B.cdd(this),this.d,y.x)}}
B.aUV.prototype={
n(d){return A.bL(new B.d3Z(),this.c,y.u)}}
B.a21.prototype={
B(){return new B.aQA(null,null,null)}}
B.aQA.prototype={
U(){var x,w=this
w.bdf()
if(w.e==null){x=w.c
x.toString
w.e=B.a4z(B.ig(x).at5(!0),w.a.c)}},
Cq(){return this.j(new B.cwl(this))},
n(d){var x,w,v,u=this,t=null,s=u.d,r=u.e,q=s?A.a("Size atanm\u0131\u015f aktif g\xf6rev yok.",t):A.a("Tamamlanm\u0131\u015f g\xf6rev yok.",t),p=A.l(d).e
p===$&&A.d()
p=A.c(A.k(p,"tracking.aktifGorevler",t),t,t,t,t,t,t,t,t,t)
x=y.Q
w=A.l(d).e
w===$&&A.d()
v=y.y
return new B.FU(r,q,new B.cwn(u),A.kh(!1,D.co3,new B.cwo(u),A.b([new A.da(!0,t,p,x),new A.da(!1,t,A.c(A.k(w,"tracking.gorevGecmisi",t),t,t,t,t,t,t,t,t,t),x)],y.Y),A.bU([u.d],v),!0,v),new A.e("driver-list-"+s,y.O),y.T)}}
B.awO.prototype={
U(){var x,w,v=this
v.a2()
x=v.c
x.toString
w=A.fT(x)
if(w!==v.aX$){v.aX$=w
x=v.aG$
if(x!=null)x.a0()
v.aG$=w.gdA().cH(new B.dRD(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aG$
if(x!=null)x.a0()
this.N()}}
B.awT.prototype={
U(){var x,w,v=this
v.a2()
x=v.c
x.toString
w=A.fT(x)
if(w!==v.aX$){v.aX$=w
x=v.aG$
if(x!=null)x.a0()
v.aG$=w.gdA().cH(new B.dRJ(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aG$
if(x!=null)x.a0()
this.N()}}
B.ax7.prototype={
U(){var x,w,v=this
v.a2()
x=v.c
x.toString
w=A.fT(x)
if(w!==v.aX$){v.aX$=w
x=v.aG$
if(x!=null)x.a0()
v.aG$=w.gdA().cH(new B.dRT(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aG$
if(x!=null)x.a0()
this.N()}}
B.axg.prototype={
U(){var x,w,v=this
v.a2()
x=v.c
x.toString
w=A.fT(x)
if(w!==v.aX$){v.aX$=w
x=v.aG$
if(x!=null)x.a0()
v.aG$=w.gdA().cH(new B.dRZ(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aG$
if(x!=null)x.a0()
this.N()}}
B.axv.prototype={
U(){var x,w,v=this
v.a2()
x=v.c
x.toString
w=A.fT(x)
if(w!==v.aX$){v.aX$=w
x=v.aG$
if(x!=null)x.a0()
v.aG$=w.gdA().cH(new B.dS7(v))}},
q(){var x=this.aH$
if(x!=null)x.a0()
x=this.aG$
if(x!=null)x.a0()
this.N()}}
var z=a.updateTypes(["A<~>()","Ii(w)","OG(w)","~()"])
B.dRD.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bFF.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.bb,new B.dRC(w))},
$S:24}
B.dRJ.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bE7.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.bb,new B.dRI(w))},
$S:24}
B.dRT.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bDW.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.bb,new B.dRS(w))},
$S:24}
B.dRZ.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bFI.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.bb,new B.dRY(w))},
$S:24}
B.dS7.prototype={
$1(d){var x,w=d.a
if(!(w==="*"||D.bDe.l(0,w)))return
w=this.a
x=w.aH$
if(x!=null)x.a0()
w.aH$=A.cz(C.bb,new B.dS6(w))},
$S:24}
B.dRC.prototype={
$0(){var x=this.a
if(x.c!=null)x.j(x.gVM())},
$S:0}
B.dRI.prototype={
$0(){var x=this.a
if(x.c!=null)x.jC()},
$S:0}
B.dRS.prototype={
$0(){var x=this.a
if(x.c!=null)x.Cq()},
$S:0}
B.dRY.prototype={
$0(){var x=this.a
if(x.c!=null)x.Cq()},
$S:0}
B.dS6.prototype={
$0(){var x=this.a
if(x.c!=null)x.lR()},
$S:0}
B.dXE.prototype={
$1(d){return C.c.P(C.h.p(d),2,"0")},
$S:18}
B.e4h.prototype={
$1(d){var x,w=this.a.h(0,d)
A:{if(w==null||""===w||!1===w){x=null
break A}x=A.f(w)
break A}return x},
$S:66}
B.e4g.prototype={
$3(d,e,f){var x,w=this.a
if(w.$1(e)==null)w=null
else{w=A.f(w.$1(e))
x=J.t(this.b.h(0,f),!0)?A.a("asans\xf6r var",null):A.a("asans\xf6r yok",null)
x=d+": "+w+" \xb7 "+x
w=x}return w},
$S:2017}
B.bTU.prototype={
$1(d){return new B.KE(this.a,null)},
$S:602}
B.bTS.prototype={
$1(d){return D.bTP},
$S:603}
B.dju.prototype={
$2(d,e){var x,w,v,u=null,t=e.b,s=A.b([],y.p)
if(!(t instanceof A.ar)){x=this.a.f
if(x!=null)s.push(x)}if(t==null)s.push(C.aL)
else if(t instanceof A.F){w=t.a
x=J.b_(w)
v=this.a
if(x.gaa(w))s.push(new A.H(C.L,A.c(v.d,D.cqK,u,u,u,u,u,u,u,u),u))
else C.b.v(s,x.dt(w,new B.djt(v,d),y.l))}else{x=s.length===0?0:12
v=B.Ga(t)
if(v==null)v=""
s.push(new A.H(new A.av(0,x,0,0),new A.ey(v,C.N,u,u,D.cvv),u))}return A.bs(s,u,u,C.L,u,u,!1,!1)},
$S(){return this.a.$ti.i("ib(w,aU<U<u<1>>>)")}}
B.djt.prototype={
$1(d){return this.a.e.$2(this.b,d)},
$S(){return this.a.$ti.i("r(1)")}}
B.crl.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ig(w).auW(x.a.c)},
$S:0}
B.cro.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(A.Y(v.b,!1).aQ(A.c0(new B.crn(u),!1,null,y.y)),$async$$0)
case 2:if(e===!0)u.Cq()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.crn.prototype={
$1(d){return new B.Ii(this.a.a.c,null,null)},
$S:z+1}
B.crp.prototype={
$2(d,e){return B.egi(d,e,null,!1,new B.crm(this.a,d,e))},
$S:257}
B.crm.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bns(v.b,v.c.a,null),$async$$0)
case 2:v.a.Cq()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cPI.prototype={
$0(){return this.a.a.c==="courier"?"kucuk_paket":"evden_eve"},
$S:50}
B.cPq.prototype={
$0(){var x=this.b,w=this.a
if(x instanceof A.t9){w.at=new A.aDW(x.a,x.b)
w.ay=null}else w.ay=A.a("Konum al\u0131namad\u0131; adresi elle yaz\u0131n (konum zorunlu de\u011fil).",null)},
$S:0}
B.cPj.prototype={
$0(){return this.a.ay=A.a("Ta\u015f\u0131nma tarihi se\xe7in.",null)},
$S:0}
B.cPk.prototype={
$0(){var x=this.a
x.ax=!0
x.ay=null},
$S:0}
B.cPl.prototype={
$0(){return this.a.ax=!1},
$S:0}
B.cPm.prototype={
$0(){return this.a.ay=B.Ga(this.b)},
$S:0}
B.cPp.prototype={
$1(d){var x
if(!this.a)x=null
else{x=this.b
x=C.c.t(d==null?"":d).length<x?A.a("{label} zorunludur (en az {minLength} karakter).",A.i(["label",this.c,"minLength",x],y.N,y.X)):null}return x},
$S:38}
B.cPo.prototype={
$1(d){var x=this.a
return x.j(new B.cPn(x,this.b,d))},
$S:2}
B.cPn.prototype={
$0(){var x=this.c
this.a.grC().m(0,this.b,x)
return x},
$S:0}
B.cPg.prototype={
$1(d){var x=this.a.grC(),w=this.c?A.wt(d):C.c.t(d)
x.m(0,this.b,w)
return w},
$S:3}
B.cPF.prototype={
$0(){var x=this.a,w=x.aQg()
x=x.ch
x===$&&A.d()
return w!==x},
$S:49}
B.cPC.prototype={
$1(d){var x=this.a
return x.j(new B.cPu(x,d))},
$S:4}
B.cPu.prototype={
$0(){var x=this.b
this.a.grC().m(0,"package_type",x)
return x},
$S:0}
B.cPD.prototype={
$1(d){var x=this.a
return x.j(new B.cPt(x,d))},
$S:4}
B.cPt.prototype={
$0(){var x=this.b
this.a.grC().m(0,"move_type",x)
return x},
$S:0}
B.cPE.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=new A.ax(Date.now(),0,!1)
s=t.ao(31536e9)
r=v.a
q=r.gKf()
if(q==null)q=t.ao(864e8)
x=2
return A.h(A.i7(v.b,t,null,q,s),$async$$0)
case 2:u=e
if(u!=null)r.j(new B.cPs(r,u))
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cPs.prototype={
$0(){return this.a.as=this.b.ao(324e8)},
$S:0}
B.bnu.prototype={
$1(d){return new B.OG(this.a,this.b,null)},
$S:z+2}
B.cOX.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a},
$S:0}
B.cP0.prototype={
$1(d){return this.a.Jv()},
$S:97}
B.cP1.prototype={
$0(){var x=this.b
x=x instanceof A.F?A.a("Konum g\xf6nderildi: {x}",A.i(["x",B.a4J(new A.ax(Date.now(),0,!1))],y.N,y.X)):B.Ga(x)
return this.a.w=x},
$S:0}
B.cP2.prototype={
$0(){var x,w=this.b
A:{if(w instanceof A.CW){x=A.a("Konum izni verilmedi; m\xfc\u015fteri konumunuzu G\xd6REMEZ. \u0130zni taray\u0131c\u0131/cihaz ayarlar\u0131ndan verin.",null)
break A}if(w instanceof A.Hv){x=A.a("Bu cihazda konum okunam\u0131yor; m\xfc\u015fteri konumunuzu g\xf6remez.",null)
break A}x=A.a('Konum al\u0131namad\u0131; son g\xf6nderilen konum eskidik\xe7e "g\xfcncel de\u011fil" g\xf6r\xfcn\xfcr.',null)
break A}return this.a.w=x},
$S:0}
B.cOh.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cOi.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cOV.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cOW.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cP3.prototype={
$0(){var x=this.a.c
x.toString
return B.ig(x).azC(this.b.a)},
$S:14}
B.cOu.prototype={
$1(d){return new A.u_(new B.cOt(this.a,this.b,this.c),null)},
$S:173}
B.cOt.prototype={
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
v=A.X(k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.k(v,"tracking.surucuKurye",k),k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k)
u=A.b([],y.I)
for(t=this.c.a,s=t.a,r=s.length,q=y.N,p=y.X,o=y.r,n=0;n<s.length;s.length===r||(0,A.v)(s),++n){m=s[n]
u.push(new A.au(m.a,!0,A.c(A.a("{name} ({activeJobs} aktif i\u015f)",A.i(["name",m.b,"activeJobs",m.c],q,p)),k,k,k,k,k,k,k,k,k),C.E,k,o))}w=A.bH(v,w,!0,u,D.c20,new B.cOp(x,e),q)
v=x.b
u=j.c
u.toString
u=A.l(u).e
u===$&&A.d()
u=A.X(k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.k(u,"tracking.arac",k),k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k)
s=j.c
s.toString
s=A.l(s).e
s===$&&A.d()
r=y.B
s=A.b([A.dn(A.c(A.k(s,"tracking.aracYok",k),k,k,k,k,k,k,k,k,k),!0,k,r)],y.b)
for(t=t.b,q=t.length,p=y.d,n=0;n<t.length;t.length===q||(0,A.v)(t),++n){l=t[n]
s.push(new A.au(l.a,!0,A.c(l.c+" \xb7 "+l.b,k,k,k,k,k,k,k,k,k),C.E,k,p))}t=y.p
r=A.y(A.b([w,A.bH(u,v,!0,s,D.c_W,new B.cOq(x,e),r)],t),C.w,k,C.d,C.I,12,C.f)
s=j.c
s.toString
s=A.l(s).e
s===$&&A.d()
s=A.a4(A.c(A.k(s,"tracking.vazgec",k),k,k,k,k,k,k,k,k,k),k,k,k,new B.cOr(d),k,k)
x=x.a==null?k:new B.cOs(d)
j=j.c
j.toString
j=A.l(j).e
j===$&&A.d()
return A.bN(A.b([s,A.az(!1,A.c(A.k(j,"tracking.ata",k),k,k,k,k,k,k,k,k,k),C.r,k,k,D.ctW,k,k,k,x,k,k)],t),r,k,k,!0,i)},
$S:164}
B.cOp.prototype={
$1(d){return this.b.$1(new B.cOo(this.a,d))},
$S:4}
B.cOo.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.cOq.prototype={
$1(d){return this.b.$1(new B.cOn(this.a,d))},
$S:4}
B.cOn.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.cOr.prototype={
$0(){A.Y(this.a,!1).a1(!1)
return null},
$S:0}
B.cOs.prototype={
$0(){A.Y(this.a,!1).a1(!0)
return null},
$S:0}
B.cOv.prototype={
$0(){var x,w,v=this.b.c
v.toString
v=B.ig(v)
x=this.a
w=x.a
w.toString
return v.aTw(this.c.a,w,x.b)},
$S:14}
B.cOI.prototype={
$0(){var x=this.a
return x.lQ(new B.cOH(x,this.b),A.a("Teslimi onaylad\u0131n\u0131z.",null))},
$S:0}
B.cOH.prototype={
$0(){var x=this.a.c
x.toString
return B.ig(x).aVe(this.b.a)},
$S:14}
B.cOJ.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.h(t.apV(A.a("Hasar bildir",null),A.a("Hangi e\u015fya, nas\u0131l zarar g\xf6rd\xfc?",null)),$async$$0)
case 3:s=e
if(s==null){x=1
break}x=4
return A.h(t.lQ(new B.cOG(t,u.b,s),A.a("Hasar kayd\u0131 i\u015fletmeye iletildi.",null)),$async$$0)
case 4:case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOG.prototype={
$0(){var x=this.a.c
x.toString
return B.ig(x).KV(this.b.a,this.c)},
$S:14}
B.cOK.prototype={
$0(){return this.a.Vf(this.b)},
$S:0}
B.cON.prototype={
$0(){var x=this.a
return x.lQ(new B.cOF(x,this.b),A.a("Konum payla\u015f\u0131m\u0131 durduruldu.",null))},
$S:0}
B.cOF.prototype={
$0(){var x=this.a.c
x.toString
return B.ig(x).azF(this.b.a)},
$S:14}
B.cOO.prototype={
$0(){return this.a.Kg(this.b)},
$S:0}
B.cOP.prototype={
$0(){var x=this.a
return x.lQ(new B.cOE(x,this.b,this.c),A.a("Durum g\xfcncellendi.",null))},
$S:0}
B.cOE.prototype={
$0(){var x=this.a.c
x.toString
return B.ig(x).b3I(this.b.a,this.c)},
$S:14}
B.cOQ.prototype={
$0(){return this.a.GI(this.b)},
$S:0}
B.cOR.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apV("Sorun bildir",A.a("A\xe7\u0131klama",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lQ(new B.cOD(u,v.b,t),"Sorun bildirildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOD.prototype={
$0(){var x=this.a.c
x.toString
return B.ig(x).b2p(this.b.a,this.c)},
$S:14}
B.cOS.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apW("Talebi iptal et",A.a("Neden (iste\u011fe ba\u011fl\u0131)",null),0),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lQ(new B.cOC(u,v.b,t),"Talep iptal edildi."),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOC.prototype={
$0(){var x=this.a.c
x.toString
return B.ig(x).arJ(this.b.a,this.c)},
$S:14}
B.cOT.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=4
return A.h(A.Y(v.b,!1).aQ(A.c0(new B.cOB(v.c),!1,null,y.y)),$async$$0)
case 4:x=e===!0?2:3
break
case 2:x=5
return A.h(v.a.lR(),$async$$0)
case 5:case 3:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOB.prototype={
$1(d){var x=this.a
return new B.Ii(x.b,x,null)},
$S:z+1}
B.cOU.prototype={
$0(){var x=0,w=A.q(y.H),v=this,u,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.h(u.apV(A.a("\u0130\u015fi iptal et",null),A.a("Gerek\xe7e (zorunlu)",null)),$async$$0)
case 2:t=e
x=t!=null?3:4
break
case 3:x=5
return A.h(u.lQ(new B.cOA(u,v.b,t),A.a("\u0130\u015f iptal edildi.",null)),$async$$0)
case 5:case 4:return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1}
B.cOA.prototype={
$0(){var x=this.a.c
x.toString
return B.ig(x).arJ(this.b.a,this.c)},
$S:14}
B.cOL.prototype={
$1(d){return d.e==="pending"},
$S:2019}
B.cOM.prototype={
$1(d){var x,w,v=null,u=d.a,t=y.O,s=A.c(d.b+" \xb7 "+B.egx(d.c,d.d),v,v,v,v,v,v,v,v,v),r=A.b([],y.s),q=d.f
if(q!=null)r.push(q)
q=d.e
switch(q){case"accepted":x=A.a("Kabul edildi",v)
break
case"rejected":x=A.a("Reddedildi",v)
break
default:x=A.a("Bekliyor",v)
break}r.push(x)
r=A.c(C.b.D(r," \xb7 "),v,v,v,v,v,v,v,v,v)
if(q==="pending"&&this.b.c!=="agreed"){q=this.a
x=this.c
w=A.l(x).e
w===$&&A.d()
w=A.a4(A.c(A.k(w,"tracking.reddet",v),v,v,v,v,v,v,v,v,v),new A.e("offer-reject-"+u,t),v,v,new B.cOy(q,d),v,v)
x=A.l(x).e
x===$&&A.d()
q=A.a5(C.x,A.b([w,A.e0(A.c(A.k(x,"tracking.kabulEt",v),v,v,v,v,v,v,v,v,v),new A.e("offer-accept-"+u,t),new B.cOz(q,d))],y.p),C.y,v,0,4)}else q=v
return A.aR(A.aG(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,r,v,s,v,q,v),v,v,v,new A.e("offer-"+u,t),v,v)},
$S:2020}
B.cOy.prototype={
$0(){var x=this.a
return x.lQ(new B.cOx(x,this.b),"Teklif reddedildi.")},
$S:0}
B.cOx.prototype={
$0(){var x=this.a.c
x.toString
return B.ig(x).awg(this.b.a,!1)},
$S:14}
B.cOz.prototype={
$0(){var x=this.a
return x.lQ(new B.cOw(x,this.b),"Teklif kabul edildi.")},
$S:0}
B.cOw.prototype={
$0(){var x=this.a.c
x.toString
return B.ig(x).awg(this.b.a,!0)},
$S:14}
B.dKN.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
A:{if(o instanceof A.F){x=o.a
w=x
break A}w=p
break A}if(w==null){w=A.x(d).ax
v=w.p3
w=v==null?w.k2:v
v=this.a.c
return A.bC(C.aj,A.c(A.a("S\xfcr\xfcc\xfc konumu: {x}, {x2}",A.i(["x",C.i.ai(v.a,5),"x2",C.i.ai(v.b,5)],y.N,y.X)),p,p,p,p,p,p,p,p,p),C.r,w,p,p,p,p,D.cm0,p,p,p,p,p)}v=A.x(d)
u=this.a
t=u.c
s=t.a
t=t.b
r=A.b([new A.ic("driver",A.a("S\xfcr\xfcc\xfc / kurye",p),s,t,!1,p,p,C.k,C.k)],y.e)
q=u.d
if(q!=null)r.push(new A.ic("target",A.a("Hedef adres",p),q.a,q.b,!1,p,p,C.k,C.k))
C.b.v(r,u.e)
return new A.Qb(w,r,v.ax.a===C.aT,"driver",p,new A.Is(s,t),p,D.c5H)},
$S:412}
B.cgG.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.d=B.ig(w).YT()},
$S:0}
B.cgy.prototype={
$0(){return this.a.x=A.a("Firma ve takip numaras\u0131 zorunludur.",null)},
$S:0}
B.cgz.prototype={
$0(){var x=this.a,w=this.b,v=w instanceof A.F
x.x=v?null:B.Ga(w)
if(v){x.r.bK(C.aI)
x.w.bK(C.aI)
w=x.c
w.toString
x.d=B.ig(w).YT()}},
$S:0}
B.cgE.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b
A:{if(k instanceof A.F){x=k.a
w=x
break A}w=D.b2b
break A}v=this.a
u=v.f
t=A.l(d).e
t===$&&A.d()
t=A.X(l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,A.k(t,"tracking.kargoFirmasi",l),l,!0,!0,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
s=A.b([],y.I)
for(w=J.M(w),r=y.r,q=y.N,p=y.X;w.k();){o=w.gu()
n=o.a
m=o.c
o=o.b
s.push(new A.au(n,!0,A.c(m?o:A.a("{name} (ba\u011flant\u0131 yok)",A.i(["name",o],q,p)),l,l,l,l,l,l,l,l,l),C.E,l,r))}return A.bH(t,u,!0,s,D.c_T,new B.cgD(v),q)},
$S:2021}
B.cgD.prototype={
$1(d){var x=this.a
return x.j(new B.cgB(x,d))},
$S:4}
B.cgB.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cgF.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.a,l=y.O,k=e.e
k=A.c((k==null?e.b:k)+" \xb7 "+e.c,n,n,n,n,n,n,n,n,n)
x=A.b([],y.s)
w=e.f
if(w!=null){v=B.exQ().h(0,w)
x.push(v==null?w:v)}else x.push(A.a("Hen\xfcz olay yok",n))
w=e.r
if(w!=null)x.push(A.a("Son olay: {x}",A.i(["x",B.a4J(w)],y.N,y.X)))
if(!e.d)x.push(A.a("Firma API ba\u011flant\u0131s\u0131 yap\u0131land\u0131r\u0131lmad\u0131; durum otomatik g\xfcncellenmez",n))
w=e.x
if(w!=null)x.push(A.a("Son sorgu hatas\u0131: {lastError}",A.i(["lastError",w],y.N,y.X)))
x=A.c(C.b.D(x," \xb7 "),n,n,n,n,n,n,n,n,n)
w=A.b([],y.p)
for(v=e.y,u=v.length,t=y.m,s=y.v,r=0;r<v.length;v.length===u||(0,A.v)(v),++r){q=v[r]
p=q.a
o=B.exQ().h(0,p)
p=A.c(o==null?p:o,n,n,n,n,n,n,n,n,n)
w.push(A.aG(!1,n,!0,n,!0,n,n,n,!0,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,A.c(new A.d6(A.b([q.c,B.a4J(q.d)],t),s).D(0," \xb7 "),n,n,n,n,n,n,n,n,n),n,p,n,n,n))}v=A.l(d).e
v===$&&A.d()
w.push(A.a4(A.c(A.k(v,"tracking.izlemeyiBirak",n),n,n,n,n,n,n,n,n,n),new A.e("cargo-remove-"+m,l),n,n,new B.cgC(this.a,d,e),n,n))
return A.aR(A.h1(w,n,n,n,!1,n,n,!1,n,n,x,n,k),n,n,n,new A.e("cargo-"+m,l),n,n)},
$S:2022}
B.cgC.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t,s,r,q
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:s=u.b
x=3
return A.h(B.ig(s).b25(u.c.a),$async$$0)
case 3:r=e
q=u.a
if(q.c==null){x=1
break}t=B.Ga(r)
if(t!=null){s=q.c
s.toString
A.ab(s,t)
x=1
break}q.j(new B.cgA(q,s))
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cgA.prototype={
$0(){this.a.d=B.ig(this.b).YT()},
$S:0}
B.cd4.prototype={
$1(d){var x,w,v,u=this,t=null,s=u.a,r=s.c
r.toString
r=A.l(r).e
r===$&&A.d()
r=A.c(A.k(r,"tracking.teklifVer",t),t,t,t,t,t,t,t,t,t)
x=s.c
x.toString
x=A.l(x).e
x===$&&A.d()
x=A.a1(t,C.k,!1,t,!0,C.n,t,A.a2(),u.b,t,t,t,t,t,2,A.X(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.k(x,"tracking.tutarTry",t),t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.m,!0,t,t,!0,t,!1,t,C.u,t,t,t,M.KF,t,C.ba,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.t,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)
if(u.d.b==="courier")w=A.a("Ko\u015fullar (iste\u011fe ba\u011fl\u0131)",t)
else{w=s.c
w.toString
w=A.l(w).e
w===$&&A.d()
w=A.k(w,"tracking.kosullarPaketlemeMontaj",t)}v=y.p
w=A.y(A.b([x,A.a1(t,C.k,!1,t,!0,C.n,t,A.a2(),u.c,t,t,t,t,t,2,A.X(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,w,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.m,!0,t,t,!0,t,!1,t,C.u,t,t,t,D.cBe,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.t,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.p,t,C.q,t,t,t,t)],v),C.w,t,C.d,C.I,12,C.f)
x=s.c
x.toString
x=A.l(x).e
x===$&&A.d()
x=A.a4(A.c(A.k(x,"tracking.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.cd2(d),t,t)
s=s.c
s.toString
s=A.l(s).e
s===$&&A.d()
return A.bN(A.b([x,A.az(!1,A.c(A.k(s,"tracking.gonder",t),t,t,t,t,t,t,t,t,t),C.r,t,t,F.aau,t,t,t,new B.cd3(d),t,t)],v),w,t,t,!0,r)},
$S:42}
B.cd2.prototype={
$0(){A.Y(this.a,!1).a1(!1)
return null},
$S:0}
B.cd3.prototype={
$0(){A.Y(this.a,!1).a1(!0)
return null},
$S:0}
B.cdd.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=e.b
A:{if(m instanceof A.F){x=J.eG(m.a,new B.cd9())
x=A.a0(x,x.$ti.i("ad.E"))
break A}x=D.b28
break A}if(m==null)return C.aL
if(x.length===0)return new A.H(C.L,A.c(A.a('Lojistik yetkisi olan bir i\u015fletmeniz yok. \u0130\u015fletme sahibi ya da "Lojistik i\u015flemleri" yetkili \xe7al\u0131\u015fan bu b\xf6l\xfcm\xfc kullan\u0131r.',n),D.c3D,n,n,n,n,n,n,n,n),n)
w=this.a
if(w.e==null){w.e=C.b.gW(x).a
w.lR()}v=w.e
u=A.l(d).e
u===$&&A.d()
u=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.k(u,"tracking.isletme",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
t=A.b([],y.I)
for(s=x.length,r=y.r,q=0;q<x.length;x.length===s||(0,A.v)(x),++q){p=x[q]
t.push(new A.au(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.E,n,r))}x=y.N
t=A.bH(u,v,!0,t,D.cwp,new B.cda(w),x)
v=A.b([],y.i)
if(w.a.c!=="courier"){u=A.l(d).e
u===$&&A.d()
v.push(new A.da("open_moving",n,A.c(A.k(u,"tracking.nakliyeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}if(w.a.c!=="moving"&&!A.azd(A.iS(d),"courier",!1)){u=A.l(d).e
u===$&&A.d()
v.push(new A.da("open_courier",n,A.c(A.k(u,"tracking.kuryeTalepleri",n),n,n,n,n,n,n,n,n,n),y.n))}u=A.l(d).e
u===$&&A.d()
s=y.n
v.push(new A.da("active",n,A.c(A.k(u,"tracking.aktifIsler",n),n,n,n,n,n,n,n,n,n),s))
u=A.l(d).e
u===$&&A.d()
v.push(new A.da("history",n,A.c(A.k(u,"tracking.gecmis",n),n,n,n,n,n,n,n,n,n),s))
x=A.kh(!1,D.cA4,new B.cdb(w),v,A.bU([w.gxU()],x),!0,x)
v=w.gxU()
s=w.e
u=w.r
switch(w.gxU()){case"active":r=A.a("Aktif i\u015f yok.",n)
break
case"history":r=A.a("Ge\xe7mi\u015f i\u015f yok.",n)
break
default:r=A.a("A\xe7\u0131k talep yok.",n)
break}o=w.gxU()==="active"?new B.aUV(w.r,n):n
return A.y(A.b([new A.H(D.azc,t,n),new A.H(C.ab,x,n),A.as(new B.FU(u,r,new B.cdc(w),o,new A.e("business-list-"+v+"-"+A.f(s),y.O),y.T),1)],y.p),C.w,n,C.d,C.e,0,C.f)},
$S:2023}
B.cd9.prototype={
$1(d){return d.a!=null},
$S:2024}
B.cda.prototype={
$1(d){var x=this.a
return x.j(new B.cd8(x,d))},
$S:4}
B.cd8.prototype={
$0(){var x=this.a
x.e=this.b
x.lR()},
$S:0}
B.cdb.prototype={
$1(d){var x=this.a
return x.j(new B.cd7(x,d))},
$S:78}
B.cd7.prototype={
$0(){var x=this.a,w=this.b
x.f=w.gW(w)
x.lR()},
$S:0}
B.cdc.prototype={
$2(d,e){var x,w=null,v=this.a,u=C.c.aj(v.gxU(),"open"),t=v.gxU()
A:{if("open_moving"===t||"open_courier"===t){x=e.p2
x=A.a4(A.c(x==null?A.a("Teklif ver",w):A.a("Teklifi g\xfcncelle ({x})",A.i(["x",B.egx(x,e.fr)],y.N,y.X)),w,w,w,w,w,w,w,w,w),new A.e("offer-"+e.a,y.O),w,w,new B.cd5(v,e),w,w)
break A}x=w
break A}return B.egi(d,e,x,u,new B.cd6(v,d,e))},
$S:257}
B.cd6.prototype={
$0(){var x=0,w=A.q(y.H),v,u=this,t
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:t=u.a
if(C.c.aj(t.gxU(),"open")){x=1
break}x=3
return A.h(B.bns(u.b,u.c.a,t.e),$async$$0)
case 3:if(t.c!=null)t.j(t.gVM())
case 1:return A.o(v,w)}})
return A.p($async$$0,w)},
$S:1}
B.cd5.prototype={
$0(){return this.a.VN(this.b)},
$S:0}
B.d3Z.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b
A:{if(j instanceof A.F){x=j.a
w=x
break A}w=D.b29
break A}v=A.b([],y.w)
for(u=J.cZ(w),t=u.gK(w);t.k();){s=t.gu()
r=s.R8
if((r==null?k:r.b)!=null)v.push(s)}q=new A.a6(v,new B.d3X(),y.Z).gE(0)
p=u.dz(w,new B.d3Y()).gE(0)
w=A.b([A.c(A.a("Aktif i\u015f: {length} \xb7 Canl\u0131 konum: {length2} \xb7 G\xfcncel olmayan konum: {stale} \xb7 Sorun bildirilen: {issues}",A.i(["length",u.gE(w),"length2",v.length,"stale",q,"issues",p],y.N,y.X)),k,k,k,k,k,k,k,k,k)],y.p)
if(v.length!==0){u=C.b.gW(v).R8.b
u.toString
t=A.b([],y.e)
for(v=A.cu(v,1,k,y._),s=v.$ti,v=new A.aD(v,v.gE(0),s.i("aD<ai.E>")),s=s.i("ai.E");v.k();){r=v.d
if(r==null)r=s.a(r)
o=r.a
n=r.cy
if(n==null)n=A.a("S\xfcr\xfcc\xfc",k)
m=r.c
l=E.azu().h(0,m)
m=l==null?m:l
r=r.R8.b
t.push(new A.ic(o,n+" \xb7 "+m,r.a,r.b,!1,k,k,C.k,C.k))}w.push(new A.aF(k,240,new B.avK(u,k,t,k),k))}w.push(C.o)
return A.y(w,C.l,D.bY9,C.d,C.e,0,C.f)},
$S:2025}
B.d3X.prototype={
$1(d){return d.R8.d},
$S:519}
B.d3Y.prototype={
$1(d){return d.c==="issue"},
$S:519}
B.cwl.prototype={
$0(){var x=this.a,w=x.c
w.toString
x.e=B.a4z(B.ig(w).at5(x.d),x.a.c)},
$S:0}
B.cwo.prototype={
$1(d){var x=this.a
x.d=d.gW(d)
x.Cq()},
$S:167}
B.cwn.prototype={
$2(d,e){return B.egi(d,e,null,!1,new B.cwm(this.a,d,e))},
$S:257}
B.cwm.prototype={
$0(){var x=0,w=A.q(y.H),v=this
var $async$$0=A.m(function(d,e){if(d===1)return A.n(e,w)
for(;;)switch(x){case 0:x=2
return A.h(B.bns(v.b,v.c.a,null),$async$$0)
case 2:v.a.Cq()
return A.o(null,w)}})
return A.p($async$$0,w)},
$S:1};(function aliases(){var x=B.awO.prototype
x.bcJ=x.U
x=B.awT.prototype
x.bcO=x.U
x.bcP=x.q
x=B.ax7.prototype
x.bd6=x.U
x=B.axg.prototype
x.bdf=x.U
x=B.axv.prototype
x.bdx=x.U
x.bdy=x.q})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.aoZ.prototype,"gbZw","a8U",0)
x(w,"gbXV","VO",0)
x(B.aoY.prototype,"gVM","lR",0)
x(B.alp.prototype,"gbXS","a8H",0)
x(B.akX.prototype,"gVM","lR",3)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.cY,[B.dRD,B.dRJ,B.dRT,B.dRZ,B.dS7,B.dXE,B.e4h,B.e4g,B.bTU,B.bTS,B.djt,B.crn,B.cPp,B.cPo,B.cPg,B.cPC,B.cPD,B.bnu,B.cP0,B.cOu,B.cOp,B.cOq,B.cOB,B.cOL,B.cOM,B.cgD,B.cd4,B.cd9,B.cda,B.cdb,B.d3X,B.d3Y,B.cwo])
w(A.dc,[B.dRC,B.dRI,B.dRS,B.dRY,B.dS6,B.crl,B.cro,B.crm,B.cPI,B.cPq,B.cPj,B.cPk,B.cPl,B.cPm,B.cPn,B.cPF,B.cPu,B.cPt,B.cPE,B.cPs,B.cOX,B.cP1,B.cP2,B.cOh,B.cOi,B.cOV,B.cOW,B.cP3,B.cOo,B.cOn,B.cOr,B.cOs,B.cOv,B.cOI,B.cOH,B.cOJ,B.cOG,B.cOK,B.cON,B.cOF,B.cOO,B.cOP,B.cOE,B.cOQ,B.cOR,B.cOD,B.cOS,B.cOC,B.cOT,B.cOU,B.cOA,B.cOy,B.cOx,B.cOz,B.cOw,B.cgG,B.cgy,B.cgz,B.cgB,B.cgC,B.cgA,B.cd2,B.cd3,B.cd8,B.cd7,B.cd6,B.cd5,B.cwl,B.cwm])
w(A.O,[B.KE,B.KD,B.FU,B.aQ2,B.aFu,B.avK,B.aUV])
w(A.e5,[B.dju,B.crp,B.cOt,B.dKN,B.cgE,B.cgF,B.cdd,B.cdc,B.d3Z,B.cwn])
w(A.C,[B.SS,B.Ii,B.OG,B.alo,B.a1G,B.a21])
w(A.G,[B.ax7,B.aoZ,B.axv,B.awT,B.awO,B.axg])
v(B.aPx,B.ax7)
v(B.aoY,B.axv)
v(B.alp,B.awT)
v(B.akX,B.awO)
v(B.aQA,B.axg)
x(B.awO,A.fn)
x(B.awT,A.fn)
x(B.ax7,A.fn)
x(B.axg,A.fn)
x(B.axv,A.fn)})()
A.cR(b.typeUniverse,JSON.parse('{"SS":{"C":[],"r":[]},"Ii":{"C":[],"r":[]},"OG":{"C":[],"r":[]},"alo":{"C":[],"r":[]},"a1G":{"C":[],"r":[]},"a21":{"C":[],"r":[]},"KE":{"O":[],"r":[]},"KD":{"O":[],"r":[]},"FU":{"O":[],"r":[]},"aQ2":{"O":[],"r":[]},"aPx":{"G":["SS"]},"aoZ":{"G":["Ii"]},"aoY":{"G":["OG"]},"aFu":{"O":[],"r":[]},"avK":{"O":[],"r":[]},"alp":{"G":["alo"]},"akX":{"G":["a1G"]},"aUV":{"O":[],"r":[]},"aQA":{"G":["a21"]}}'))
var y=(function rtii(){var x=A.S
return{n:x("da<j>"),Q:x("da<D>"),P:x("aE<j,u<j>>"),M:x("b2<j>"),r:x("au<j>"),d:x("au<j?>"),i:x("z<da<j>>"),Y:x("z<da<D>>"),I:x("z<au<j>>"),b:x("z<au<j?>>"),e:x("z<ic>"),s:x("z<j>"),w:x("z<kL>"),p:x("z<r>"),m:x("z<j?>"),o:x("c7<xb>"),q:x("hs"),W:x("F<u<kL>>"),U:x("U<u<wR>>"),x:x("U<u<mU>>"),u:x("U<u<kL>>"),A:x("U<oq?>"),N:x("j"),_:x("kL"),t:x("w0"),V:x("aiM"),O:x("e<j>"),Z:x("a6<kL>"),v:x("d6<j>"),l:x("r"),R:x("FU<zk>"),T:x("FU<kL>"),y:x("D"),z:x("@"),X:x("R?"),B:x("j?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.azc=new A.av(12,12,12,0)
D.aAr=new A.av(8,0,8,8)
D.aGJ=new A.W(983401,"MaterialIcons",!1)
D.aHH=new A.aI(D.aGJ,null,null,null,null)
D.aEH=new A.W(61842,"MaterialIcons",!1)
D.aIE=new A.aI(D.aEH,null,null,null,null)
D.aJ1=new A.aI(C.mk,18,null,null,null)
D.b2b=x([],A.S("z<wR>"))
D.b28=x([],A.S("z<mU>"))
D.b34=x([],y.e)
D.b29=x([],y.w)
D.b3t=x(["failed"],y.s)
D.b7w=x(["planning"],y.s)
D.bkI={assigned:0,accepted:1,en_route_pickup:2,near_pickup:3,at_pickup:4,picked_up:5,en_route_dropoff:6,at_dropoff:7,delivering:8}
D.b_Y=x(["accepted","searching"],y.s)
D.UZ=x(["en_route_pickup"],y.s)
D.Gr=x(["at_pickup"],y.s)
D.b36=x(["en_route_dropoff"],y.s)
D.Uu=x(["at_dropoff"],y.s)
D.b1g=x(["delivering","delivered","failed"],y.s)
D.b1f=x(["delivered","failed"],y.s)
D.bdq=new A.aE(D.bkI,[D.b_Y,D.UZ,D.Gr,D.Gr,F.Vg,D.b36,D.Uu,D.b1g,D.b1f],y.P)
D.bkE={assigned:0,driver_started:1,en_route_pickup:2,at_pickup:3,loading:4,loaded:5,in_transit:6,at_dropoff:7,unloading:8,unloaded:9}
D.b1q=x(["driver_started","planning"],y.s)
D.b61=x(["loaded"],y.s)
D.b4B=x(["in_transit"],y.s)
D.b9x=x(["unloading"],y.s)
D.b9w=x(["unloaded"],y.s)
D.beD=new A.aE(D.bkE,[D.b1q,D.UZ,D.Gr,F.V6,D.b61,D.b4B,D.Uu,D.b9x,D.b9w,F.Gt],y.P)
D.bAt=new A.dK("/nakliye-kurye",null)
D.bjs={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2,tracking_events:3}
D.bDe=new A.b2(D.bjs,4,y.M)
D.bio={awaiting_offers:0,offered:1,customer_reviewing:2,searching:3}
D.bDC=new A.b2(D.bio,4,y.M)
D.blo={tracking_jobs:0,tracking_job_offers:1}
D.bDW=new A.b2(D.blo,2,y.M)
D.bjH={searching:0,assigned:1,agreed:2,planning:3}
D.bDZ=new A.b2(D.bjH,4,y.M)
D.bkf={cargo_shipments:0}
D.bE7=new A.b2(D.bkf,1,y.M)
D.bi4={tracking_jobs:0,tracking_job_offers:1,tracking_sessions:2}
D.bFF=new A.b2(D.bi4,3,y.M)
D.bmw={tracking_jobs:0}
D.bFI=new A.b2(D.bmw,1,y.M)
D.bj6={offered:0,customer_reviewing:1,agreed:2}
D.bFL=new A.b2(D.bj6,3,y.M)
D.bjT={assigned:0}
D.bFR=new A.b2(D.bjT,1,y.M)
D.cCR=new B.SS("moving",null)
D.cCQ=new B.SS("courier",null)
D.aaN=new B.alo(null)
D.cCy=new B.a1G(null,null)
D.cCZ=new B.a21(null,null)
D.b3M=x([D.cCR,D.cCQ,D.aaN,D.cCy,D.cCZ],y.p)
D.bJ0=new I.y9(null,D.b3M,null)
D.bTP=new B.KD(null)
D.bVX=new A.e("job-package-type",y.O)
D.bXS=new A.e("job-status",y.O)
D.bY9=new A.e("ops-summary",y.O)
D.bZC=new A.e("job-assign",y.O)
D.c_2=new A.e("delivery-damage",y.O)
D.c_5=new A.e("courier-offer-note",y.O)
D.c_Q=new A.e("job-move-type",y.O)
D.c_T=new A.e("cargo-carrier",y.O)
D.c_W=new A.e("assign-vehicle",y.O)
D.c1X=new A.e("delivery-result",y.O)
D.c20=new A.e("assign-driver",y.O)
D.c26=new A.e("job-edit",y.O)
D.c3D=new A.e("business-none",y.O)
D.c4W=new A.e("live-not-sharing",y.O)
D.c5_=new A.e("job-form-error",y.O)
D.c5H=new A.e("tracking-map",y.O)
D.c5L=new A.e("package-state",y.O)
D.c6B=new A.e("share-stop",y.O)
D.c8g=new A.e("ask-field",y.O)
D.c9F=new A.e("live-ended",y.O)
D.caq=new A.e("live-last",y.O)
D.cg_=new A.e("courier-preparing",y.O)
D.cg9=new A.e("live-waiting",y.O)
D.cj3=new A.e("job-submit",y.O)
D.ck7=new A.e("job-business-cancel",y.O)
D.ckO=new A.e("live-eta",y.O)
D.cle=new A.e("cargo-error",y.O)
D.cm0=new A.e("tracking-map-text",y.O)
D.cmY=new A.e("delivery-code",y.O)
D.co3=new A.e("driver-view",y.O)
D.coH=new A.e("job-date",y.O)
D.cpZ=new A.e("cargo-label",y.O)
D.cqA=new A.e("cargo-no-gps",y.O)
D.cqK=new A.e("tracking-empty",y.O)
D.cr1=new A.e("job-issue",y.O)
D.crG=new A.e("cargo-add",y.O)
D.ctG=new A.e("job-cancel",y.O)
D.ctW=new A.e("assign-ok",y.O)
D.cuX=new A.e("share-start",y.O)
D.cvp=new A.e("live-stale",y.O)
D.cvv=new A.e("tracking-error",y.O)
D.cwg=new A.e("job-use-location",y.O)
D.cwp=new A.e("business-pick",y.O)
D.cwE=new A.e("tracking-hub",y.O)
D.cxm=new A.e("delivery-confirm",y.O)
D.cyM=new A.e("live-panel",y.O)
D.cA4=new A.e("business-view",y.O)
D.cBd=new A.e("cargo-no",y.O)
D.cBe=new A.e("offer-note",y.O)})()};
(a=>{a["k2e9fkwDwvQcQmeKcltNEXV1nH4="]=a.current})($__dart_deferred_initializers__);