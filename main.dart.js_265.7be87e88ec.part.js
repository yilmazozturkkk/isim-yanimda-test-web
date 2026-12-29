((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
eyy(d){return new C.H1(d,null)},
eyz(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.ey(x,"fatura")
return w>=0&&w+1<x.length?B.c.gX(x[w+1].split("?")):""},
H1:function H1(d,e){this.c=d
this.a=e},
aOm:function aOm(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
crU:function crU(d,e){this.a=d
this.b=e},
crS:function crS(d){this.a=d},
crT:function crT(d,e){this.a=d
this.b=e},
crR:function crR(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[56],C)
D=c[230]
E=c[96]
F=c[75]
G=c[220]
H=c[140]
C.H1.prototype={
B(){return new C.aOm(new A.L(B.y,$.H()))}}
C.aOm.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=E.l9(x).aZ5(w.a.c)}},
q(){var x=this.e
x.G$=$.H()
x.F$=0
this.N()},
n(d){var x=null,w=A.x(d)
return new A.c6(A.V3(x,x,!0,x,x,!1,x,x,x,x,x,B.Bm,x,x,x),A.fL(!0,A.cr(A.cC(new A.bP(G.LV,A.bS(new C.crU(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.K,x,x,B.a_),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.crU.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.j(d).e
x===$&&A.d()
x=new A.fQ(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.acA){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.j(d).e
u===$&&A.d()
t=y.e
t=A.y(A.b([new F.NS(w,s),B.v,A.a4(B.jy,A.b([v,A.c8(H.EJ,D.cvq,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.crS(x),s)],t),B.a9,s,8,10)],t),B.B,D.bZb,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.acB){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.j(d).e
u===$&&A.d()
u=A.Z(s,B.j,!1,s,!0,B.n,s,A.a_(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.t,s,s,s,D.bYr,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.j(d).e
t===$&&A.d()
v=A.y(A.b([x,B.aj,u,B.aj,new A.b4(B.aY,s,s,A.aC(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.u,s,s,D.c58,s,s,s,new C.crT(v,d),s,s),s)],y.e),B.B,D.cqF,B.d,B.e,0,B.f)
x=v
break A}x=new A.bp(B.j5,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c4Z)
break A}return x},
$S:1849}
C.crS.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.Bh(F.ena(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.crT.prototype={
$0(){var x=this.a
return x.j(new C.crR(x,this.b))},
$S:0}
C.crR.prototype={
$0(){var x=this.a
x.d=E.l9(this.b).vJ(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.H1,A.D)
x(C.aOm,A.F)
x(C.crU,A.ek)
w(A.dq,[C.crS,C.crT,C.crR])})()
A.cV(b.typeUniverse,JSON.parse('{"H1":{"D":[],"r":[]},"aOm":{"F":["H1"]}}'))
var y={h:A.T("z<k>"),e:A.T("z<r>"),k:A.T("A3"),a:A.T("e<k>")};(function constants(){D.bYr=new A.e("public-invoice-taxid-field",y.a)
D.bZb=new A.e("public-invoice",y.a)
D.c4Z=new A.e("public-invoice-missing",y.a)
D.c58=new A.e("public-invoice-taxid-submit",y.a)
D.cqF=new A.e("public-invoice-taxid",y.a)
D.cvq=new A.e("public-invoice-download",y.a)})()};
(a=>{a["UuAPQV6SRZMz02I94TEONpf44MI="]=a.current})($__dart_deferred_initializers__);