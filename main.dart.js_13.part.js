((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
dTN(d){return new C.DO(d,null)},
dTO(d){var x=A.a((d==null?"":d).split("/"),y.h),w=B.c.fB(x,"fatura")
return w>=0&&w+1<x.length?B.c.gY(x[w+1].split("?")):""},
DO:function DO(d,e){this.c=d
this.a=e},
aKS:function aKS(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
c8D:function c8D(d,e){this.a=d
this.b=e},
c8B:function c8B(d){this.a=d},
c8C:function c8C(d,e){this.a=d
this.b=e},
c8A:function c8A(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[42],C)
D=c[161]
E=c[68]
F=c[54]
G=c[146]
H=c[87]
C.DO.prototype={
B(){return new C.aKS(new A.M(B.y,$.D()))}}
C.aKS.prototype={
a_(){var x,w=this
w.ab()
if(w.d==null){x=w.c
x.toString
w.d=E.k_(x).aO5(w.a.c)}},
n(){var x=this.e
x.J$=$.D()
x.H$=0
this.T()},
p(d){var x=null,w=A.t(d)
return A.c4(A.cI(x,x,!0,x,x,!1,x,x,x,x,x,B.pe,x,x),x,A.eU(!0,A.cy(A.cC(new A.bS(G.Li,A.bX(new C.c8D(this,w),this.d,y.k),x),x,x),x,B.m,x,B.K,x,x,B.a3),!0,B.A,!0,!0),x,x,x)}}
var z=a.updateTypes([])
C.c8D.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.h(d).e
x===$&&A.b()
x=new A.i9(A.f(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.a72){w=r.a
x.a=w
v=A.c("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.h(d).e
u===$&&A.b()
t=y.e
t=A.y(A.a([new F.Ks(w,s),B.w,A.ai(B.zl,A.a([v,A.cD(H.E2,D.ct0,A.c(A.f(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.c8B(x),s)],t),B.ap,s,8,10)],t),B.D,D.c2I,B.d,B.e,0,B.h)
x=t
break A}if(r instanceof A.a73){x=A.c("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.h(d).e
u===$&&A.b()
u=A.Y(s,B.l,!1,s,!0,B.k,s,A.Z(),v.e,s,s,s,s,s,2,A.X(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.f(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.m,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.c2_,s,B.a5,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.h(d).e
t===$&&A.b()
v=A.y(A.a([x,B.ah,u,B.ah,new A.bp(B.aY,s,s,A.au(!1,A.c(A.f(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.p,s,s,D.c8d,s,s,s,new C.c8C(v,d),s,s),s)],y.e),B.D,D.cpa,B.d,B.e,0,B.h)
x=v
break A}x=D.bjJ
break A}return x},
$S:1593}
C.c8B.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.ZF(F.dJY(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.c8C.prototype={
$0(){var x=this.a
return x.j(new C.c8A(x,this.b))},
$S:0}
C.c8A.prototype={
$0(){var x=this.a
x.d=E.k_(this.b).vI(x.a.c,B.b.u(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.DO,A.C)
x(C.aKS,A.F)
x(C.c8D,A.em)
w(A.dJ,[C.c8B,C.c8C,C.c8A])})()
A.dD(b.typeUniverse,JSON.parse('{"DO":{"C":[],"k":[]},"aKS":{"F":["DO"]}}'))
var y={h:A.V("w<j>"),e:A.V("w<k>"),k:A.V("xg"),a:A.V("d<j>")};(function constants(){D.c86=new A.d("public-invoice-missing",y.a)
D.bjJ=new A.bJ(B.ix,"Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",null,D.c86)
D.c2_=new A.d("public-invoice-taxid-field",y.a)
D.c2I=new A.d("public-invoice",y.a)
D.c8d=new A.d("public-invoice-taxid-submit",y.a)
D.cpa=new A.d("public-invoice-taxid",y.a)
D.ct0=new A.d("public-invoice-download",y.a)})()};
(a=>{a["AoaeWac+ifnIwJ7Ubmd4MFlvGEg="]=a.current})($__dart_deferred_initializers__);