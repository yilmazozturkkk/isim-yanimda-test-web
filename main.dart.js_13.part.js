((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
dVB(d){return new C.E0(d,null)},
dVC(d){var x=A.a((d==null?"":d).split("/"),y.h),w=B.c.fC(x,"fatura")
return w>=0&&w+1<x.length?B.c.gY(x[w+1].split("?")):""},
E0:function E0(d,e){this.c=d
this.a=e},
aLg:function aLg(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
c9c:function c9c(d,e){this.a=d
this.b=e},
c9a:function c9a(d){this.a=d},
c9b:function c9b(d,e){this.a=d
this.b=e},
c99:function c99(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[42],C)
D=c[161]
E=c[70]
F=c[55]
G=c[146]
H=c[87]
C.E0.prototype={
B(){return new C.aLg(new A.M(B.y,$.D()))}}
C.aLg.prototype={
a_(){var x,w=this
w.ab()
if(w.d==null){x=w.c
x.toString
w.d=E.k5(x).aOb(w.a.c)}},
n(){var x=this.e
x.J$=$.D()
x.H$=0
this.T()},
p(d){var x=null,w=A.t(d)
return A.c6(A.cJ(x,x,!0,x,x,!1,x,x,x,x,x,B.pC,x,x),x,A.eP(!0,A.cv(A.cE(new A.bU(G.LL,A.bY(new C.c9c(this,w),this.d,y.k),x),x,x),x,B.m,x,x,B.K,x,x,B.a3),!0,B.A,!0,!0),x,x,x)}}
var z=a.updateTypes([])
C.c9c.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.h(d).e
x===$&&A.b()
x=new A.ie(A.f(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.a7t){w=r.a
x.a=w
v=A.c("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.h(d).e
u===$&&A.b()
t=y.e
t=A.y(A.a([new F.KJ(w,s),B.w,A.ah(B.A0,A.a([v,A.cD(H.EI,D.ctI,A.c(A.f(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.c9a(x),s)],t),B.ao,s,8,10)],t),B.D,D.c3i,B.d,B.e,0,B.h)
x=t
break A}if(r instanceof A.a7u){x=A.c("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.h(d).e
u===$&&A.b()
u=A.Z(s,B.l,!1,s,!0,B.k,s,A.a_(),v.e,s,s,s,s,s,2,A.X(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.f(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.m,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.c2A,s,B.a5,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.h(d).e
t===$&&A.b()
v=A.y(A.a([x,B.ah,u,B.ah,new A.bp(B.aZ,s,s,A.au(!1,A.c(A.f(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.p,s,s,D.c8N,s,s,s,new C.c9b(v,d),s,s),s)],y.e),B.D,D.cpS,B.d,B.e,0,B.h)
x=v
break A}x=D.bkh
break A}return x},
$S:1599}
C.c9a.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.a_4(F.dLH(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.c9b.prototype={
$0(){var x=this.a
return x.j(new C.c99(x,this.b))},
$S:0}
C.c99.prototype={
$0(){var x=this.a
x.d=E.k5(this.b).vJ(x.a.c,B.b.u(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.E0,A.C)
x(C.aLg,A.F)
x(C.c9c,A.em)
w(A.dJ,[C.c9a,C.c9b,C.c99])})()
A.dD(b.typeUniverse,JSON.parse('{"E0":{"C":[],"k":[]},"aLg":{"F":["E0"]}}'))
var y={h:A.V("w<j>"),e:A.V("w<k>"),k:A.V("xr"),a:A.V("d<j>")};(function constants(){D.c8G=new A.d("public-invoice-missing",y.a)
D.bkh=new A.bJ(B.iI,"Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",null,D.c8G)
D.c2A=new A.d("public-invoice-taxid-field",y.a)
D.c3i=new A.d("public-invoice",y.a)
D.c8N=new A.d("public-invoice-taxid-submit",y.a)
D.cpS=new A.d("public-invoice-taxid",y.a)
D.ctI=new A.d("public-invoice-download",y.a)})()};
(a=>{a["4A+fAZGuNctDmvbYkn+cPD+B5J8="]=a.current})($__dart_deferred_initializers__);