((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
eAg(d){return new C.H4(d,null)},
eAh(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.eA(x,"fatura")
return w>=0&&w+1<x.length?B.c.gX(x[w+1].split("?")):""},
H4:function H4(d,e){this.c=d
this.a=e},
aOK:function aOK(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
csU:function csU(d,e){this.a=d
this.b=e},
csS:function csS(d){this.a=d},
csT:function csT(d,e){this.a=d
this.b=e},
csR:function csR(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[57],C)
D=c[234]
E=c[99]
F=c[77]
G=c[223]
H=c[143]
C.H4.prototype={
B(){return new C.aOK(new A.L(B.y,$.H()))}}
C.aOK.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=E.l9(x).aZz(w.a.c)}},
q(){var x=this.e
x.G$=$.H()
x.F$=0
this.N()},
m(d){var x=null,w=A.x(d)
return new A.c6(A.Vb(x,x,!0,x,x,!1,x,x,x,x,x,B.Bp,x,x,x),A.fM(!0,A.cr(A.cC(new A.bP(G.LZ,A.bS(new C.csU(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.L,x,x,B.a0),!0,B.B,!0,!0),x,x)}}
var z=a.updateTypes([])
C.csU.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.k(d).e
x===$&&A.d()
x=new A.fR(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.acN){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.k(d).e
u===$&&A.d()
t=y.e
t=A.y(A.b([new F.NU(w,s),B.v,A.a4(B.jA,A.b([v,A.c7(H.EM,D.cw0,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.csS(x),s)],t),B.a9,s,8,10)],t),B.A,D.bZC,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.acO){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.k(d).e
u===$&&A.d()
u=A.Z(s,B.j,!1,s,!0,B.n,s,A.a_(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.bYS,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.k(d).e
t===$&&A.d()
v=A.y(A.b([x,B.aj,u,B.aj,new A.b3(B.aZ,s,s,A.aC(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.t,s,s,D.c5A,s,s,s,new C.csT(v,d),s,s),s)],y.e),B.A,D.crd,B.d,B.e,0,B.f)
x=v
break A}x=new A.bp(B.j9,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c5q)
break A}return x},
$S:1854}
C.csS.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.Bj(F.eoR(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.csT.prototype={
$0(){var x=this.a
return x.j(new C.csR(x,this.b))},
$S:0}
C.csR.prototype={
$0(){var x=this.a
x.d=E.l9(this.b).vM(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.H4,A.D)
x(C.aOK,A.F)
x(C.csU,A.el)
w(A.dn,[C.csS,C.csT,C.csR])})()
A.cV(b.typeUniverse,JSON.parse('{"H4":{"D":[],"r":[]},"aOK":{"F":["H4"]}}'))
var y={h:A.T("z<j>"),e:A.T("z<r>"),k:A.T("A7"),a:A.T("e<j>")};(function constants(){D.bYS=new A.e("public-invoice-taxid-field",y.a)
D.bZC=new A.e("public-invoice",y.a)
D.c5q=new A.e("public-invoice-missing",y.a)
D.c5A=new A.e("public-invoice-taxid-submit",y.a)
D.crd=new A.e("public-invoice-taxid",y.a)
D.cw0=new A.e("public-invoice-download",y.a)})()};
(a=>{a["JVKmIKMdLn2H9PN2XxEzEmd23S8="]=a.current})($__dart_deferred_initializers__);