((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
euk(d){return new C.GI(d,null)},
eul(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.ex(x,"fatura")
return w>=0&&w+1<x.length?B.c.gW(x[w+1].split("?")):""},
GI:function GI(d,e){this.c=d
this.a=e},
aNu:function aNu(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
cpn:function cpn(d,e){this.a=d
this.b=e},
cpl:function cpl(d){this.a=d},
cpm:function cpm(d,e){this.a=d
this.b=e},
cpk:function cpk(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[56],C)
D=c[229]
E=c[96]
F=c[75]
G=c[219]
H=c[138]
C.GI.prototype={
B(){return new C.aNu(new A.M(B.y,$.H()))}}
C.aNu.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=E.l8(x).aY2(w.a.c)}},
q(){var x=this.e
x.G$=$.H()
x.F$=0
this.P()},
n(d){var x=null,w=A.x(d)
return A.ca(A.UH(x,x,!0,x,x,!1,x,x,x,x,x,B.Bd,x,x,x),x,A.fI(!0,A.cr(A.cC(new A.bN(G.LI,A.bT(new C.cpn(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.K,x,x,B.Z),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.cpn.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.j(d).e
x===$&&A.d()
x=new A.hf(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.ac2){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.j(d).e
u===$&&A.d()
t=y.e
t=A.z(A.b([new F.Nx(w,s),B.w,A.a5(B.jt,A.b([v,A.c9(H.Ex,D.ctj,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.cpl(x),s)],t),B.a9,s,8,10)],t),B.B,D.bXL,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.ac3){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.j(d).e
u===$&&A.d()
u=A.Z(s,B.k,!1,s,!0,B.n,s,A.a_(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.t,s,s,s,D.bX0,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.j(d).e
t===$&&A.d()
v=A.z(A.b([x,B.aj,u,B.aj,new A.b3(B.aX,s,s,A.aC(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.u,s,s,D.c3w,s,s,s,new C.cpm(v,d),s,s),s)],y.e),B.B,D.coC,B.d,B.e,0,B.f)
x=v
break A}x=new A.bt(B.iY,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c3m)
break A}return x},
$S:1815}
C.cpl.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.B3(F.ej9(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.cpm.prototype={
$0(){var x=this.a
return x.j(new C.cpk(x,this.b))},
$S:0}
C.cpk.prototype={
$0(){var x=this.a
x.d=E.l8(this.b).vy(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.GI,A.D)
x(C.aNu,A.F)
x(C.cpn,A.ei)
w(A.dp,[C.cpl,C.cpm,C.cpk])})()
A.cV(b.typeUniverse,JSON.parse('{"GI":{"D":[],"r":[]},"aNu":{"F":["GI"]}}'))
var y={h:A.T("y<k>"),e:A.T("y<r>"),k:A.T("zT"),a:A.T("e<k>")};(function constants(){D.bX0=new A.e("public-invoice-taxid-field",y.a)
D.bXL=new A.e("public-invoice",y.a)
D.c3m=new A.e("public-invoice-missing",y.a)
D.c3w=new A.e("public-invoice-taxid-submit",y.a)
D.coC=new A.e("public-invoice-taxid",y.a)
D.ctj=new A.e("public-invoice-download",y.a)})()};
(a=>{a["vdWTrzy7WCieca+dV3q5Nd+9+nw="]=a.current})($__dart_deferred_initializers__);